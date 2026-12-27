"""
DSE 討伐戰 (Legend of DSE) — Blender 批次優化 .glb / .gltf 腳本
用法（在 PowerShell / CMD 執行，不會覆蓋原檔）：
    blender --background --python dse-quest/tools/blender_optimize_glb.py -- ^
        --input dse-quest/models/hero ^
        --output dse-quest/models_optimized/hero ^
        --max-tex 1024 --decimate 1.0 --draco

參數說明：
    --input      來源模型資料夾（支援 .glb / .gltf，遞迴搜尋）
    --output     輸出資料夾（會保留相對子目錄結構，不覆蓋原檔）
    --max-tex    貼圖最大邊長（預設 1024px；手機版可改 512）
    --decimate   網格面數保留比例（0.2–1.0；預設 1.0 不減面，建議建築用 0.7–0.85）
    --draco      啟用 Draco 幾何壓縮（需確保遊戲端有載入 DRACOLoader 才能使用；預設關閉最安全）
    --webp       將匯出貼圖轉為 WebP（Blender 3.6+/4.x 支援，體積更小）
"""

import argparse
import os
import sys
from pathlib import Path

import bpy


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []

    p = argparse.ArgumentParser(description="Batch optimize GLB/GLTF models in Blender")
    p.add_argument("--input", required=True, help="Input directory containing .glb/.gltf files")
    p.add_argument("--output", required=True, help="Output directory (safe copy, never overwrites)")
    p.add_argument("--max-tex", type=int, default=1024, help="Max texture dimension (default: 1024)")
    p.add_argument("--decimate", type=float, default=1.0, help="Decimate ratio 0.2..1.0 (default: 1.0)")
    p.add_argument("--draco", action="store_true", help="Enable Draco compression on export")
    p.add_argument("--webp", action="store_true", help="Use WebP image format on export (Blender 3.6+/4.x)")
    return p.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def resize_images(max_size: int):
    resized = 0
    for img in bpy.data.images:
        if not img or not img.has_data:
            continue
        w, h = img.size[0], img.size[1]
        if w <= 0 or h <= 0:
            continue
        if max(w, h) > max_size:
            scale = max_size / float(max(w, h))
            nw = max(4, int(round(w * scale)))
            nh = max(4, int(round(h * scale)))
            try:
                img.scale(nw, nh)
                img.pack()
                resized += 1
            except Exception as e:
                print(f"  [WARN] resize failed for {img.name}: {e}")
    return resized


def apply_decimate(ratio: float):
    if ratio >= 0.999:
        return 0
    ratio = max(0.2, min(1.0, ratio))
    count = 0
    for obj in list(bpy.data.objects):
        if obj.type != "MESH" or not obj.data:
            continue
        # 跳過有骨骼動畫蒙皮的網格，以免破壞骨架權重
        if any(m.type == "ARMATURE" for m in obj.modifiers):
            continue
        mod = obj.modifiers.new(name="DQ_Decimate", type="DECIMATE")
        mod.ratio = ratio
        bpy.context.view_layer.objects.active = obj
        try:
            bpy.ops.object.modifier_apply(modifier=mod.name)
            count += 1
        except Exception as e:
            print(f"  [WARN] decimate failed for {obj.name}: {e}")
    return count


def optimize_file(src: Path, dst: Path, args):
    clear_scene()
    ext = src.suffix.lower()
    if ext in (".glb", ".gltf"):
        bpy.ops.import_scene.gltf(filepath=str(src))
    else:
        return None

    resized = resize_images(args.max_tex)
    decimated = apply_decimate(args.decimate)

    dst.parent.mkdir(parents=True, exist_ok=True)
    export_kwargs = {
        "filepath": str(dst.with_suffix(".glb")),
        "export_format": "GLB",
        "export_yup": True,
        "export_apply": False,
        "export_materials": "EXPORT",
        "export_texcoords": True,
        "export_normals": True,
    }
    if args.webp:
        export_kwargs["export_image_format"] = "WEBP"
    if args.draco:
        export_kwargs["export_draco_mesh_compression_enable"] = True
        export_kwargs["export_draco_mesh_compression_level"] = 6

    bpy.ops.export_scene.gltf(**export_kwargs)

    out_path = dst.with_suffix(".glb")
    orig_kb = src.stat().st_size / 1024.0
    new_kb = out_path.stat().st_size / 1024.0 if out_path.exists() else 0.0
    print(
        f"[OK] {src.name}: {orig_kb:.1f} KB -> {new_kb:.1f} KB "
        f"(resized={resized}, decimated={decimated})"
    )
    return orig_kb, new_kb


def main():
    args = parse_args()
    in_dir = Path(args.input).resolve()
    out_dir = Path(args.output).resolve()

    if not in_dir.exists():
        print(f"[ERROR] Input directory not found: {in_dir}")
        sys.exit(1)

    files = sorted(
        p for p in in_dir.rglob("*") if p.is_file() and p.suffix.lower() in (".glb", ".gltf")
    )
    if not files:
        print(f"[INFO] No .glb/.gltf files found in {in_dir}")
        return

    print(f"Found {len(files)} model(s) in {in_dir}")
    total_orig = 0.0
    total_new = 0.0
    done = 0

    for src in files:
        rel = src.relative_to(in_dir)
        dst = out_dir / rel
        res = optimize_file(src, dst, args)
        if res:
            total_orig += res[0]
            total_new += res[1]
            done += 1

    saved_pct = ((total_orig - total_new) / total_orig * 100.0) if total_orig > 0 else 0.0
    print(
        f"\n=== DONE: {done} model(s) | "
        f"{total_orig:.1f} KB -> {total_new:.1f} KB (saved {saved_pct:.1f}%) ==="
    )


if __name__ == "__main__":
    main()
