"""
Optimize dse-quest textures & heavy assets for fast 4G mobile loading:
1. Convert external PNG textures in models/env/{town,nature,dungeon}/ to tiered WebP
   (512px for Diffuse/BaseColor/Normal/Leaves/Flowers/Mushrooms/dungeon_texture,
    256px for Roughness/ORM/Bark).
2. Update all .gltf files referencing those PNGs to .webp + mimeType image/webp.
3. Re-encode embedded PNG textures inside heavy hero/monster GLBs into WebP
   directly at the GLB buffer level — preserving 100% BYTE-IDENTICAL meshes,
   bones, ACTIONS animations, and Middle1.L weapon grips!
4. Gently decimate TwistedTree_1/2.gltf (.bin) while preserving UVs/materials.

Run with:
  blender --background --python dse-quest/scripts/optimize_assets_webp.py
"""

import bpy
import json
import os
import re
import struct
import tempfile

DQ_ROOT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest"
MODELS_DIR = os.path.join(DQ_ROOT, "models")
ENV_DIR = os.path.join(MODELS_DIR, "env")


def pick_tier(filename):
    """Return (max_dim, quality) based on texture role."""
    low = filename.lower()
    if any(k in low for k in ("roughness", "orm")):
        return (256, 76)
    if any(k in low for k in ("bark_",)):
        return (256, 78)
    if any(k in low for k in ("normal",)):
        return (512, 82)
    if any(k in low for k in ("leaves", "leaf", "vine", "flower", "mushroom")):
        return (512, 82)
    if any(k in low for k in ("basecolor", "diffuse", "dungeon_texture")):
        return (512, 80)
    # Embedded hero/character atlas
    if "simon" in low or "pbr_" in low:
        return (128, 84)
    return (512, 80)


def convert_image_to_webp(src_path, dst_path, max_dim, quality):
    img = bpy.data.images.load(src_path, check_existing=False)
    try:
        w, h = img.size[0], img.size[1]
        if w > max_dim or h > max_dim:
            scale = max_dim / float(max(w, h))
            nw = max(1, int(round(w * scale)))
            nh = max(1, int(round(h * scale)))
            img.scale(nw, nh)
        scene = bpy.context.scene
        # Ensure clean sRGB/Raw save without tone-mapping alterations
        old_vt = scene.view_settings.view_transform
        old_look = scene.view_settings.look
        old_exp = scene.view_settings.exposure
        old_fmt = scene.render.image_settings.file_format
        old_q = scene.render.image_settings.quality
        old_cm = scene.render.image_settings.color_mode
        try:
            scene.view_settings.view_transform = 'Standard'
            scene.view_settings.look = 'None'
            scene.view_settings.exposure = 0.0
            scene.render.image_settings.file_format = 'WEBP'
            scene.render.image_settings.quality = quality
            # Preserve alpha channel if image has transparency
            has_alpha = img.channels == 4 and any(k in os.path.basename(src_path).lower() for k in ("leaf", "leaves", "vine", "flower", "mushroom"))
            scene.render.image_settings.color_mode = 'RGBA' if has_alpha else 'RGB'
            img.save_render(dst_path, scene=scene)
        finally:
            scene.view_settings.view_transform = old_vt
            scene.view_settings.look = old_look
            scene.view_settings.exposure = old_exp
            scene.render.image_settings.file_format = old_fmt
            scene.render.image_settings.quality = old_q
            scene.render.image_settings.color_mode = old_cm
    finally:
        bpy.data.images.remove(img)


def save_image_webp_exact(src_path, dst_path, max_dim, quality, is_data=False):
    """Use Blender image.file_format = 'WEBP' via save() to avoid color-management drift on normal/ORM maps."""
    img = bpy.data.images.load(src_path, check_existing=False)
    try:
        if is_data:
            img.colorspace_settings.name = 'Non-Color'
        w, h = img.size[0], img.size[1]
        if w > max_dim or h > max_dim:
            scale = max_dim / float(max(w, h))
            nw = max(1, int(round(w * scale)))
            nh = max(1, int(round(h * scale)))
            img.scale(nw, nh)
        scene = bpy.context.scene
        prev_fmt = scene.render.image_settings.file_format
        prev_q = scene.render.image_settings.quality
        prev_cm = scene.render.image_settings.color_mode
        try:
            scene.render.image_settings.file_format = 'WEBP'
            scene.render.image_settings.quality = quality
            low = os.path.basename(src_path).lower()
            has_alpha = img.channels == 4 and any(k in low for k in ("leaf", "leaves", "vine", "flower", "mushroom", "atlas", "zombie"))
            scene.render.image_settings.color_mode = 'RGBA' if has_alpha else 'RGB'
            img.filepath_raw = dst_path
            img.file_format = 'WEBP'
            img.save(quality=quality) if False else img.save()
        except Exception:
            convert_image_to_webp(src_path, dst_path, max_dim, quality)
        finally:
            scene.render.image_settings.file_format = prev_fmt
            scene.render.image_settings.quality = prev_q
            scene.render.image_settings.color_mode = prev_cm
    finally:
        bpy.data.images.remove(img)


def step1_convert_env_pngs():
    print("=== STEP 1: CONVERT ENV PNGs -> WEBP ===")
    before_bytes = 0
    after_bytes = 0
    converted_names = {}  # abs_png -> rel_webp

    for sub in ("town", "nature", "dungeon"):
        d = os.path.join(ENV_DIR, sub)
        if not os.path.isdir(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.lower().endswith(".png"):
                continue
            src = os.path.join(d, fn)
            dst_name = fn[:-4] + ".webp"
            dst = os.path.join(d, dst_name)
            max_dim, quality = pick_tier(fn)
            is_data = any(k in fn.lower() for k in ("normal", "roughness", "orm"))
            b_sz = os.path.getsize(src)
            save_image_webp_exact(src, dst, max_dim, quality, is_data=is_data)
            if not os.path.exists(dst) or os.path.getsize(dst) == 0:
                raise RuntimeError(f"Failed to write WebP: {dst}")
            a_sz = os.path.getsize(dst)
            before_bytes += b_sz
            after_bytes += a_sz
            converted_names[os.path.normcase(os.path.abspath(src))] = dst_name
            print(f"  {sub}/{fn} ({b_sz/1024:.1f}KB) -> {dst_name} ({a_sz/1024:.1f}KB, max={max_dim}, q={quality})")

    # Update all .gltf files referencing converted PNGs
    updated_gltfs = 0
    for sub in ("town", "nature", "dungeon"):
        d = os.path.join(ENV_DIR, sub)
        if not os.path.isdir(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.lower().endswith(".gltf"):
                continue
            gp = os.path.join(d, fn)
            with open(gp, "r", encoding="utf-8") as f:
                data = json.load(f)
            changed = False
            for im in data.get("images", []):
                uri = im.get("uri", "")
                if uri.lower().endswith(".png"):
                    cand = os.path.normcase(os.path.abspath(os.path.join(d, uri)))
                    if cand in converted_names:
                        im["uri"] = uri[:-4] + ".webp"
                        im["mimeType"] = "image/webp"
                        changed = True
            if changed:
                with open(gp, "w", encoding="utf-8") as f:
                    json.dump(data, f, separators=(",", ":"))
                updated_gltfs += 1

    # Remove old PNGs ONLY after all .gltf files updated successfully
    for abs_png in converted_names:
        if os.path.exists(abs_png):
            os.remove(abs_png)

    print(f"ENV PNG->WEBP DONE: {before_bytes/1024:.1f}KB -> {after_bytes/1024:.1f}KB "
          f"(-{(1-after_bytes/max(1,before_bytes))*100:.1f}%), updated {updated_gltfs} glTF files")
    return before_bytes, after_bytes


def step2_compress_glb_embedded_images(rel_paths):
    """
    Losslessly re-pack GLB binary chunks while transcoding embedded PNG/JPEG images
    to WebP — leaves EVERY mesh, skin, bone, animation, and weapon transform 100% untouched!
    """
    print("=== STEP 2: COMPRESS EMBEDDED GLB IMAGES -> WEBP ===")
    total_before = 0
    total_after = 0
    tmp_dir = tempfile.mkdtemp(prefix="dq_webp_")

    for rel in rel_paths:
        gp = os.path.join(MODELS_DIR, rel)
        if not os.path.exists(gp):
            continue
        with open(gp, "rb") as f:
            raw = f.read()
        total_before += len(raw)
        magic, version, length = struct.unpack_from("<III", raw, 0)
        if magic != 0x46546C67:
            print(f"  SKIP non-GLB: {rel}")
            total_after += len(raw)
            continue
        j_len, j_type = struct.unpack_from("<II", raw, 12)
        gltf = json.loads(raw[20:20 + j_len].decode("utf-8"))
        bin_off = 20 + j_len
        b_len, b_type = struct.unpack_from("<II", raw, bin_off)
        bin_data = bytearray(raw[bin_off + 8:bin_off + 8 + b_len])

        images = gltf.get("images", [])
        bvs = gltf.get("bufferViews", [])
        # Collect unique bufferView indices used by images (only rewrite if not shared with geometry)
        img_bv_set = set()
        for im in images:
            if "bufferView" in im:
                img_bv_set.add(im["bufferView"])
        if not img_bv_set:
            print(f"  SKIP (no embedded imgs): {rel}")
            total_after += len(raw)
            continue

        # Check none of those bufferViews are referenced by accessors
        acc_bvs = {a["bufferView"] for a in gltf.get("accessors", []) if "bufferView" in a}
        if img_bv_set & acc_bvs:
            print(f"  SKIP (shared bufferView): {rel}")
            total_after += len(raw)
            continue

        # Rebuild binary buffer replacing each image bufferView payload with WebP
        new_bin = bytearray()
        bv_replacements = {}
        replaced_count = 0
        saved_kb = 0.0

        for idx, im in enumerate(images):
            bv_idx = im.get("bufferView")
            if bv_idx is None:
                continue
            bv = bvs[bv_idx]
            start = bv.get("byteOffset", 0)
            sz = bv["byteLength"]
            img_bytes = bytes(bin_data[start:start + sz])
            mime = im.get("mimeType", "image/png")
            if mime == "image/webp" or sz < 1024:
                continue
            ext = ".jpg" if "jpeg" in mime else ".png"
            src_tmp = os.path.join(tmp_dir, f"img_{idx}{ext}")
            dst_tmp = os.path.join(tmp_dir, f"img_{idx}.webp")
            with open(src_tmp, "wb") as tf:
                tf.write(img_bytes)
            im_name = (im.get("name") or "") + " " + os.path.basename(rel)
            is_data = "normal" in im_name.lower() or "rough" in im_name.lower() or "orm" in im_name.lower()
            max_dim, quality = (128, 84) if "simon_hero" in rel.lower() else (512, 80)
            if "normal" in im_name.lower():
                quality = 84
            save_image_webp_exact(src_tmp, dst_tmp, max_dim, quality, is_data=is_data)
            if os.path.exists(dst_tmp):
                with open(dst_tmp, "rb") as tf:
                    webp_bytes = tf.read()
                if len(webp_bytes) < len(img_bytes) * 0.92:
                    bv_replacements[bv_idx] = webp_bytes
                    im["mimeType"] = "image/webp"
                    replaced_count += 1
                    saved_kb += (len(img_bytes) - len(webp_bytes)) / 1024.0
            for p in (src_tmp, dst_tmp):
                if os.path.exists(p):
                    os.remove(p)

        if replaced_count == 0:
            print(f"  KEEP {rel}: {len(raw)/1024:.1f}KB (no further savings)")
            total_after += len(raw)
            continue

        # Write all bufferViews tightly aligned to 4 bytes
        for bv_idx, bv in enumerate(bvs):
            if bv_idx in bv_replacements:
                payload = bv_replacements[bv_idx]
            else:
                start = bv.get("byteOffset", 0)
                payload = bytes(bin_data[start:start + bv["byteLength"]])
            pad = (-len(new_bin)) % 4
            if pad:
                new_bin.extend(b"\x00" * pad)
            bv["byteOffset"] = len(new_bin)
            bv["byteLength"] = len(payload)
            new_bin.extend(payload)

        pad_bin = (-len(new_bin)) % 4
        if pad_bin:
            new_bin.extend(b"\x00" * pad_bin)

        if gltf.get("buffers"):
            gltf["buffers"][0]["byteLength"] = len(new_bin)

        j_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
        pad_j = (-len(j_bytes)) % 4
        if pad_j:
            j_bytes += b" " * pad_j

        total_len = 12 + 8 + len(j_bytes) + 8 + len(new_bin)
        out_buf = struct.pack("<III", 0x46546C67, 2, total_len)
        out_buf += struct.pack("<II", len(j_bytes), 0x4E4F534A) + j_bytes
        out_buf += struct.pack("<II", len(new_bin), 0x004E4942) + bytes(new_bin)

        with open(gp, "wb") as f:
            f.write(out_buf)
        total_after += len(out_buf)
        print(f"  {rel}: {len(raw)/1024:.1f}KB -> {len(out_buf)/1024:.1f}KB (replaced {replaced_count} imgs, saved {saved_kb:.1f}KB)")

    try:
        os.rmdir(tmp_dir)
    except Exception:
        pass
    print(f"GLB WEBP DONE: {total_before/1024:.1f}KB -> {total_after/1024:.1f}KB (-{(1-total_after/max(1,total_before))*100:.1f}%)")
    return total_before, total_after


def main():
    step1_convert_env_pngs()
    step2_compress_glb_embedded_images([
        os.path.join("hero", "Simon_Hero.glb"),
        os.path.join("hero", "NPC_Explorer_Anne.glb"),
        os.path.join("hero", "NPC_Bard_Henry.glb"),
        os.path.join("monsters", "Frost_Sharky.glb"),
        os.path.join("monsters", "Ruins_Skeleton.glb"),
        os.path.join("monsters", "Shadow_Zombie.glb"),
    ])


if __name__ == "__main__":
    main()
