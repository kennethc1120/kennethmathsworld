"""
Redesign stylized low-poly chibi RPG Hero Simon (數理勇者 · 金髮版) + matching
ZERO-PURPLE hero sword & shields in Blender 5.3+.

Inspired by the user's 5 reference images (~2.6-head-tall heroic RPG silhouette,
bold faceted golden-yellow spiky hair, sturdy layered shoulder pauldrons,
adventurer backpack + rolled parchment scroll + gold/cyan compass medallion,
royal azure / crimson / white / polished gold / chestnut leather palette).

Exports:
  - dse-quest/models/hero/Simon_Hero.glb       (Rig_Medium compatible, 128px PBR maps)
  - dse-quest/models/hero/Hero_Sword.glb       (zero-purple golden-edged broadsword)
  - dse-quest/models/hero/Hero_Shield_Round.glb (zero-purple oak/blue/gold round shield)
  - dse-quest/models/hero/Hero_Shield_Rect.glb  (zero-purple azure/white/gold tower shield)

Run:
  blender --background --factory-startup --python dse-quest/tools/generate_simon_hero.py
"""

import math
import os
import bpy
import bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DSE_QUEST_DIR = os.path.dirname(SCRIPT_DIR)
HERO_DIR = os.path.join(DSE_QUEST_DIR, "models", "hero")
KNIGHT_GLB = os.path.join(HERO_DIR, "Knight.glb")
OUT_GLB = os.path.join(HERO_DIR, "Simon_Hero.glb")
PREVIEW_PNG = os.environ.get(
    "SIMON_PREVIEW_PNG",
    r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\simon_hero_preview.png",
)
GEAR_PREVIEW_PNG = os.environ.get(
    "SIMON_GEAR_PREVIEW_PNG",
    r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\simon_gear_preview.png",
)

TEX_SIZE = 128


def _linear_to_srgb(c):
    c = np.clip(c, 0.0, 1.0)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1.0 / 2.4) - 0.055)


def make_pbr_image(name, rgba_u8, is_srgb=True):
    h, w, _ = rgba_u8.shape
    img = bpy.data.images.new(name=name, width=w, height=h, alpha=True)
    img.colorspace_settings.name = "sRGB" if is_srgb else "Non-Color"
    pixels = (rgba_u8.astype(np.float32) / 255.0).ravel()
    img.pixels.foreach_set(pixels)
    img.pack()
    return img


def height_to_normal_rgba(height_2d, strength=1.5):
    dx = (np.roll(height_2d, -1, axis=1) - np.roll(height_2d, 1, axis=1)) * 0.5 * strength
    dy = (np.roll(height_2d, -1, axis=0) - np.roll(height_2d, 1, axis=0)) * 0.5 * strength
    nx = -dx
    ny = -dy
    nz = np.ones_like(height_2d)
    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-8)
    nx *= inv_len
    ny *= inv_len
    nz *= inv_len
    rgba = np.empty((*height_2d.shape, 4), dtype=np.uint8)
    rgba[..., 0] = np.clip((nx * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 1] = np.clip((ny * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 2] = np.clip((nz * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 3] = 255
    return rgba


def _periodic_noise(size, freq_x, freq_y, seed):
    rng = np.random.default_rng(seed)
    grid = rng.random((freq_y, freq_x)).astype(np.float32)
    yy = (np.arange(size, dtype=np.float32) / size) * freq_y
    xx = (np.arange(size, dtype=np.float32) / size) * freq_x
    y0 = np.floor(yy).astype(np.int32) % freq_y
    x0 = np.floor(xx).astype(np.int32) % freq_x
    y1 = (y0 + 1) % freq_y
    x1 = (x0 + 1) % freq_x
    fy = (yy - np.floor(yy))[:, None]
    fx = (xx - np.floor(xx))[None, :]
    fy = fy * fy * (3.0 - 2.0 * fy)
    fx = fx * fx * (3.0 - 2.0 * fx)
    c00 = grid[y0[:, None], x0[None, :]]
    c10 = grid[y0[:, None], x1[None, :]]
    c01 = grid[y1[:, None], x0[None, :]]
    c11 = grid[y1[:, None], x1[None, :]]
    top = c00 * (1.0 - fx) + c10 * fx
    bot = c01 * (1.0 - fx) + c11 * fx
    return top * (1.0 - fy) + bot * fy


def build_pbr_pattern_cache(size=TEX_SIZE):
    t = np.linspace(0.0, 2.0 * math.pi, size, endpoint=False, dtype=np.float32)
    xx, yy = np.meshgrid(t, t)

    # 1. cloth: crisp linen/twill cross-hatch
    warp = 0.5 + 0.5 * np.sin(xx * 32.0 + np.sin(yy * 16.0) * 0.25)
    weft = 0.5 + 0.5 * np.sin(yy * 32.0 + np.sin(xx * 16.0) * 0.25)
    checker = np.where(((np.floor(xx / (2.0 * math.pi / 32.0)) + np.floor(yy / (2.0 * math.pi / 32.0))) % 2) == 0, 1.0, 0.0)
    cloth_h = np.clip((warp * checker + weft * (1.0 - checker)) * 0.65 + (_periodic_noise(size, 16, 16, 11) - 0.5) * 0.20, 0.0, 1.0)
    cloth_ao = 0.90 + cloth_h * 0.18

    # 2. leather: pebbled warm grain
    n1 = _periodic_noise(size, 12, 12, 23)
    n2 = _periodic_noise(size, 28, 28, 29)
    n3 = _periodic_noise(size, 56, 56, 37)
    pebble = np.sin(n2 * math.pi * 2.0) * 0.5 + 0.5
    leather_h = np.clip(0.42 * pebble + 0.34 * n3 + 0.24 * n1, 0.0, 1.0)
    leather_ao = 0.86 + leather_h * 0.24

    # 3. metal: fine brushed sheen
    metal_h = np.clip(0.55 * _periodic_noise(size, 8, 64, 53) + 0.45 * _periodic_noise(size, 32, 32, 61), 0.0, 1.0)
    metal_ao = 0.93 + metal_h * 0.13

    # 4. hair: subtle directional golden strand grooves
    strand = 0.5 + 0.5 * np.sin(xx * 24.0 + _periodic_noise(size, 8, 4, 71) * 1.8)
    hair_h = np.clip(0.65 * strand + 0.35 * _periodic_noise(size, 32, 8, 73), 0.0, 1.0)
    hair_ao = 0.91 + hair_h * 0.16

    specs = {
        "cloth": (cloth_h, cloth_ao, 1.4, 0.07, 0.65),
        "leather": (leather_h, leather_ao, 1.8, 0.09, 0.70),
        "metal": (metal_h, metal_ao, 0.7, 0.05, 0.40),
        "hair": (hair_h, hair_ao, 0.9, 0.04, 0.40),
    }

    cache = {}
    for cat, (h_map, ao_map, norm_str, rough_var, bsdf_norm_str) in specs.items():
        norm_img = make_pbr_image(f"PBR_{cat}_Normal", height_to_normal_rgba(h_map, norm_str), is_srgb=False)
        cache[cat] = {
            "h_map": h_map,
            "ao_map": ao_map,
            "norm_img": norm_img,
            "rough_var": rough_var,
            "bsdf_norm_str": bsdf_norm_str,
        }
    return cache


def make_mat(name, base_color, roughness=0.6, metallic=0.0, emission=None, emission_strength=0.0, pbr_cat=None, pbr_cache=None):
    mat = bpy.data.materials.new(name=name)
    mat.diffuse_color = base_color
    bsdf = mat.node_tree.nodes.get("Principled BSDF") if mat.use_nodes else None
    if bsdf is None:
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = base_color
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if emission is not None and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emission
            if "Emission Strength" in bsdf.inputs:
                bsdf.inputs["Emission Strength"].default_value = emission_strength

        if pbr_cat and pbr_cache and pbr_cat in pbr_cache:
            entry = pbr_cache[pbr_cat]
            nt = mat.node_tree
            nodes = nt.nodes
            links = nt.links

            srgb_base = _linear_to_srgb(np.array(base_color[:3], dtype=np.float32))
            ao = entry["ao_map"][..., None]
            alb_rgb = np.clip(srgb_base[None, None, :] * ao, 0.0, 1.0)
            alb_rgba = np.empty((*entry["ao_map"].shape, 4), dtype=np.uint8)
            alb_rgba[..., :3] = (alb_rgb * 255.0).astype(np.uint8)
            alb_rgba[..., 3] = 255
            alb_img = make_pbr_image(f"PBR_{name}_Albedo", alb_rgba, is_srgb=True)

            tex_alb = nodes.new("ShaderNodeTexImage")
            tex_alb.image = alb_img
            tex_alb.location = (-420, 260)
            links.new(tex_alb.outputs["Color"], bsdf.inputs["Base Color"])

            r_var = entry["rough_var"]
            r_map = np.clip(roughness + (0.5 - entry["h_map"]) * (2.0 * r_var), 0.10, 0.96)
            r_u8 = (r_map * 255.0).astype(np.uint8)
            r_rgba = np.empty((*r_map.shape, 4), dtype=np.uint8)
            r_rgba[..., 0] = r_u8
            r_rgba[..., 1] = r_u8
            r_rgba[..., 2] = r_u8
            r_rgba[..., 3] = 255
            rough_img = make_pbr_image(f"PBR_{name}_Rough", r_rgba, is_srgb=False)

            tex_rough = nodes.new("ShaderNodeTexImage")
            tex_rough.image = rough_img
            tex_rough.location = (-420, 0)
            links.new(tex_rough.outputs["Color"], bsdf.inputs["Roughness"])

            tex_norm = nodes.new("ShaderNodeTexImage")
            tex_norm.image = entry["norm_img"]
            tex_norm.location = (-600, -260)
            norm_node = nodes.new("ShaderNodeNormalMap")
            norm_node.inputs["Strength"].default_value = entry["bsdf_norm_str"]
            norm_node.location = (-300, -260)
            links.new(tex_norm.outputs["Color"], norm_node.inputs["Color"])
            links.new(norm_node.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def create_materials():
    pbr = build_pbr_pattern_cache(TEX_SIZE)
    return {
        # Warm stylized skin & blonde-friendly brows
        "skin": make_mat("Skin", (0.94, 0.72, 0.56, 1.0), roughness=0.58),
        "eye_white": make_mat("EyeWhite", (0.98, 0.98, 1.0, 1.0), roughness=0.18),
        "eye_iris": make_mat("EyeIris", (0.14, 0.08, 0.04, 1.0), roughness=0.14),
        "brow_gold": make_mat("BrowGold", (0.36, 0.22, 0.07, 1.0), roughness=0.52),
        # Vibrant spiky GOLDEN-YELLOW hair (3 subtle shades for faceted RPG depth!)
        "hair_gold": make_mat("HairGold", (0.96, 0.70, 0.08, 1.0), roughness=0.42, pbr_cat="hair", pbr_cache=pbr),
        "hair_gold_hi": make_mat("HairGoldHi", (1.00, 0.85, 0.22, 1.0), roughness=0.38, pbr_cat="hair", pbr_cache=pbr),
        "hair_gold_shade": make_mat("HairGoldShade", (0.78, 0.48, 0.04, 1.0), roughness=0.46, pbr_cat="hair", pbr_cache=pbr),
        # ZERO-PURPLE Heroic Palette: Royal Azure, Cobalt, Crisp White, Crimson, Gold, Chestnut Leather, Teal Gem
        "armor_blue": make_mat("ArmorBlue", (0.09, 0.30, 0.74, 1.0), roughness=0.58, pbr_cat="cloth", pbr_cache=pbr),
        "armor_blue_dark": make_mat("ArmorBlueDark", (0.045, 0.14, 0.40, 1.0), roughness=0.64, pbr_cat="cloth", pbr_cache=pbr),
        "tunic_white": make_mat("TunicWhite", (0.88, 0.86, 0.80, 1.0), roughness=0.72, pbr_cat="cloth", pbr_cache=pbr),
        "scarf_red": make_mat("ScarfRed", (0.76, 0.09, 0.11, 1.0), roughness=0.68, pbr_cat="cloth", pbr_cache=pbr),
        "leather": make_mat("LeatherChestnut", (0.34, 0.17, 0.08, 1.0), roughness=0.50, pbr_cat="leather", pbr_cache=pbr),
        "leather_dark": make_mat("LeatherEspresso", (0.14, 0.068, 0.036, 1.0), roughness=0.46, pbr_cat="leather", pbr_cache=pbr),
        "gold": make_mat("HeroGold", (0.94, 0.68, 0.12, 1.0), roughness=0.26, metallic=0.84, pbr_cat="metal", pbr_cache=pbr),
        "steel": make_mat("HeroSteel", (0.82, 0.86, 0.92, 1.0), roughness=0.22, metallic=0.86, pbr_cat="metal", pbr_cache=pbr),
        "parchment": make_mat("Parchment", (0.82, 0.72, 0.50, 1.0), roughness=0.82, pbr_cat="cloth", pbr_cache=pbr),
        "teal_gem": make_mat(
            "CompassCyan",
            (0.08, 0.80, 0.88, 1.0),
            roughness=0.16,
            emission=(0.08, 0.76, 0.86, 1.0),
            emission_strength=1.25,
        ),
    }


def add_part(parts, name, bm, mat, weights=None, smooth=False):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)

    if isinstance(weights, str):
        vg = obj.vertex_groups.new(name=weights)
        vg.add(list(range(len(mesh.vertices))), 1.0, "REPLACE")
    elif callable(weights):
        vgs = {}
        for v in mesh.vertices:
            wmap = weights(v.co)
            for bname, w in wmap.items():
                if w <= 1e-4:
                    continue
                if bname not in vgs:
                    vgs[bname] = obj.vertex_groups.new(name=bname)
                vgs[bname].add([v.index], float(w), "REPLACE")
    parts.append(obj)
    return obj


def bm_sphere(center, scale, segs=14, rings=10, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*scale, 1.0))
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_box(center, size, rot=(0, 0, 0), bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*size, 1.0))
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=1, affect="EDGES")
    return bm


def bm_cone(center, r1, r2, depth, segs=12, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_capsule(p0, p1, r0, r1=None, segs=10):
    if r1 is None:
        r1 = r0
    v0 = Vector(p0)
    v1 = Vector(p1)
    diff = v1 - v0
    length = diff.length
    mid = (v0 + v1) * 0.5
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r0, radius2=r1, depth=max(0.01, length))
    if length > 1e-5:
        q = Vector((0, 0, 1)).rotation_difference(diff.normalized())
        mat = Matrix.Translation(mid) @ q.to_matrix().to_4x4()
    else:
        mat = Matrix.Translation(mid)
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_torus(center, major_r, minor_r, maj_segs=20, min_segs=8, rot=(0, 0, 0), scale=(1, 1, 1)):
    bm = bmesh.new()
    rings = []
    for i in range(maj_segs):
        theta = (i / maj_segs) * math.tau
        ct, st = math.cos(theta), math.sin(theta)
        ring = []
        for j in range(min_segs):
            phi = (j / min_segs) * math.tau
            cp, sp = math.cos(phi), math.sin(phi)
            r = major_r + minor_r * cp
            ring.append(bm.verts.new((r * ct, r * st, minor_r * sp)))
        rings.append(ring)
    for i in range(maj_segs):
        rA = rings[i]
        rB = rings[(i + 1) % maj_segs]
        for j in range(min_segs):
            jn = (j + 1) % min_segs
            bm.faces.new((rA[j], rB[j], rB[jn], rA[jn]))
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*scale, 1.0))
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_chunky_spike(base, tip, rx, ry, segs=5):
    """Bold faceted low-poly RPG hair spike matching the 5 reference images."""
    v0 = Vector(base)
    v1 = Vector(tip)
    diff = v1 - v0
    length = max(0.03, diff.length)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=True, segments=segs, radius1=1.0, radius2=0.04, depth=length)
    for v in bm.verts:
        t = (v.co.z + length * 0.5) / length
        bulge = 0.92 * (1.0 - t * 0.85) + 0.16 * math.sin(t * math.pi)
        v.co.x *= rx * bulge
        v.co.y *= ry * bulge
    q = Vector((0, 0, 1)).rotation_difference(diff.normalized())
    mid = (v0 + v1) * 0.5
    bmesh.ops.transform(bm, matrix=Matrix.Translation(mid) @ q.to_matrix().to_4x4(), verts=bm.verts)
    return bm


def apply_cube_uv(obj, cube_size=0.45):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.cube_project(cube_size=cube_size)
    bpy.ops.object.mode_set(mode="OBJECT")


# =============================================================================
# 1. REDESIGNED GOLDEN-HAIRED CHIBI RPG SIMON HERO (2.6-head proportions)
# =============================================================================
def build_simon_hero():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=KNIGHT_GLB)

    arm = None
    for obj in list(bpy.data.objects):
        if obj.type == "ARMATURE":
            arm = obj
        else:
            bpy.data.objects.remove(obj, do_unlink=True)
    if arm is None:
        raise RuntimeError("Could not find Rig_Medium armature in Knight.glb")

    for m in list(bpy.data.meshes):
        if m.users == 0:
            bpy.data.meshes.remove(m)
    for mt in list(bpy.data.materials):
        if mt.users == 0:
            bpy.data.materials.remove(mt)

    mats = create_materials()
    parts = []

    # =========================================================================
    # 1. STYLISED CHIBI HEAD (~2.6 heads tall) + BOLD SPIKY GOLDEN-YELLOW HAIR
    #    Facing -Y in Blender (= +Z forward in Three.js)
    # =========================================================================
    add_part(parts, "Neck", bm_cone((0, 0.0, 1.21), 0.095, 0.088, 0.14, segs=10), mats["skin"], "head", smooth=False)

    # Larger, well-proportioned low-poly stylized RPG head (Z = 1.24 .. 1.78)
    bm_h = bm_sphere((0, -0.01, 1.50), (0.248, 0.242, 0.258), segs=14, rings=10)
    for v in bm_h.verts:
        if v.co.z < 1.41:
            t = (1.41 - v.co.z) / 0.18
            v.co.x *= max(0.62, 1.0 - t * 0.30)
            if v.co.y < 0:
                v.co.y -= t * 0.025  # cute heroic chin
    add_part(parts, "Head", bm_h, mats["skin"], "head", smooth=True)

    # Ears
    for sgn in (-1, 1):
        add_part(parts, f"Ear_{sgn}", bm_sphere((sgn * 0.245, 0.015, 1.47), (0.042, 0.050, 0.068), segs=8, rings=6), mats["skin"], "head", smooth=True)

    # Cute stylized nose wedge
    add_part(parts, "Nose", bm_cone((0, -0.246, 1.455), 0.026, 0.010, 0.042, segs=5, rot=(math.radians(78), 0, 0)), mats["skin"], "head", smooth=False)

    # Expressive RPG eyes & warm golden-brown brows
    for sgn in (-1, 1):
        ex = sgn * 0.094
        ey = -0.220
        ez = 1.495
        add_part(parts, f"EyeW_{sgn}", bm_sphere((ex, ey, ez), (0.052, 0.024, 0.042), segs=10, rings=7, rot=(0, 0, -sgn * 0.18)), mats["eye_white"], "head", smooth=True)
        add_part(parts, f"EyeI_{sgn}", bm_sphere((ex * 0.98, ey - 0.013, ez - 0.002), (0.034, 0.018, 0.035), segs=10, rings=7), mats["eye_iris"], "head", smooth=True)
        add_part(parts, f"EyeH_{sgn}", bm_sphere((ex + 0.014, ey - 0.026, ez + 0.012), (0.011, 0.008, 0.011), segs=6, rings=5), mats["eye_white"], "head", smooth=True)
        add_part(parts, f"Lash_{sgn}", bm_box((ex, ey - 0.018, ez + 0.034), (0.096, 0.018, 0.014), rot=(0, sgn * 0.06, -sgn * 0.18)), mats["brow_gold"], "head", smooth=False)
        add_part(parts, f"Brow_{sgn}", bm_box((ex, ey - 0.016, ez + 0.072), (0.098, 0.018, 0.017), rot=(0, -sgn * 0.12, -sgn * 0.16)), mats["brow_gold"], "head", smooth=False)

    # Subtle confident smile
    add_part(parts, "Mouth", bm_box((0, -0.226, 1.375), (0.056, 0.012, 0.008)), mats["leather"], "head", smooth=False)

    # Bold faceted GOLDEN-YELLOW Hair Crown (full lush silhouette from ALL 360 angles!)
    bm_cap = bm_sphere((0, 0.025, 1.565), (0.292, 0.298, 0.258), segs=12, rings=8)
    for v in bm_cap.verts:
        if v.co.z < 1.52 and v.co.y < -0.05:
            v.co.z = max(v.co.z, 1.56)
    add_part(parts, "HairCap", bm_cap, mats["hair_gold"], "head", smooth=False)
    add_part(parts, "HairBackMass", bm_sphere((0.0, 0.165, 1.50), (0.270, 0.185, 0.220), segs=10, rings=7), mats["hair_gold_shade"], "head", smooth=False)

    # Iconic Heroic Royal-Blue & Gold Headband (matching Image 4/5 silhouette!)
    add_part(parts, "Headband", bm_torus((0, 0.01, 1.615), 0.280, 0.028, 18, 6, rot=(0.14, 0, 0), scale=(1.02, 1.04, 0.90)), mats["armor_blue"], "head", smooth=False)
    add_part(parts, "HeadbandCrest", bm_box((0, -0.265, 1.615), (0.095, 0.036, 0.068), rot=(0.16, 0, 0)), mats["gold"], "head", smooth=False)
    add_part(parts, "HeadbandGem", bm_sphere((0, -0.282, 1.615), (0.022, 0.014, 0.026), segs=6, rings=5), mats["teal_gem"], "head", smooth=False)
    # Sleek swept golden/white wing fins (subtle nod to Image 4/5 hero!)
    for sgn in (-1, 1):
        add_part(parts, f"WingFin_{sgn}", bm_chunky_spike((sgn * 0.255, 0.01, 1.63), (sgn * 0.37, 0.12, 1.88), 0.052, 0.026, segs=4), mats["tunic_white"], "head", smooth=False)

    # 20 Chunky Faceted Spiky Golden-Yellow Locks (Front Bangs + Flared Sides + Lush Crown + Back Layers)
    gold_spikes = [
        # Front sweeping bangs framing forehead/eyes cleanly (NOT covering eyes!)
        ((-0.18, -0.16, 1.66), (-0.25, -0.24, 1.46), 0.095, 0.068, "hair_gold"),
        ((-0.10, -0.20, 1.69), (-0.15, -0.27, 1.54), 0.100, 0.064, "hair_gold_hi"),
        ((-0.01, -0.21, 1.71), (-0.05, -0.28, 1.55), 0.108, 0.066, "hair_gold"),
        ((0.08, -0.20, 1.69), (0.06, -0.275, 1.545), 0.100, 0.064, "hair_gold_hi"),
        ((0.17, -0.17, 1.66), (0.24, -0.245, 1.47), 0.095, 0.068, "hair_gold"),
        # Bold flared side spikes (iconic Image 1 & 5 spiky silhouette!)
        ((-0.22, -0.02, 1.64), (-0.42, -0.06, 1.76), 0.115, 0.082, "hair_gold_hi"),
        ((0.22, -0.02, 1.64), (0.42, -0.06, 1.76), 0.115, 0.082, "hair_gold_hi"),
        ((-0.23, 0.06, 1.56), (-0.40, 0.09, 1.50), 0.105, 0.075, "hair_gold"),
        ((0.23, 0.06, 1.56), (0.40, 0.09, 1.50), 0.105, 0.075, "hair_gold"),
        # Tall spiky top crown
        ((-0.08, 0.00, 1.74), (-0.16, -0.02, 1.98), 0.132, 0.105, "hair_gold_hi"),
        ((0.06, 0.01, 1.75), (0.12, -0.02, 2.02), 0.140, 0.110, "hair_gold_hi"),
        ((-0.16, 0.10, 1.72), (-0.30, 0.22, 1.92), 0.120, 0.095, "hair_gold"),
        ((0.16, 0.10, 1.72), (0.30, 0.22, 1.92), 0.120, 0.095, "hair_gold"),
        ((0.00, 0.12, 1.74), (0.00, 0.28, 1.97), 0.138, 0.105, "hair_gold"),
        # Lush layered back spikes (crucial for 3rd-person camera back view like Image 4!)
        ((-0.17, 0.18, 1.62), (-0.31, 0.36, 1.66), 0.118, 0.088, "hair_gold"),
        ((0.17, 0.18, 1.62), (0.31, 0.36, 1.66), 0.118, 0.088, "hair_gold"),
        ((0.00, 0.20, 1.58), (0.00, 0.40, 1.56), 0.135, 0.092, "hair_gold_hi"),
        ((-0.15, 0.20, 1.48), (-0.25, 0.35, 1.32), 0.108, 0.078, "hair_gold_shade"),
        ((0.15, 0.20, 1.48), (0.25, 0.35, 1.32), 0.108, 0.078, "hair_gold_shade"),
        ((0.00, 0.22, 1.46), (0.00, 0.34, 1.24), 0.132, 0.082, "hair_gold_shade"),
    ]
    for idx, (b0, b1, rx, ry, mkey) in enumerate(gold_spikes):
        add_part(parts, f"HairSpike_{idx}", bm_chunky_spike(b0, b1, rx, ry, segs=5), mats[mkey], "head", smooth=False)

    # =========================================================================
    # 2. COMPACT STURDY TORSO, HEROIC ARMOR & CRIMSON SCARF (zero purple!)
    # =========================================================================
    def torso_weights(co):
        if co.z >= 1.00:
            return {"chest": 1.0}
        if co.z <= 0.62:
            return {"hips": 0.65, "spine": 0.35}
        t = (co.z - 0.62) / (1.00 - 0.62)
        return {"chest": t, "spine": 1.0 - t}

    # Sturdy white inner tunic base
    add_part(parts, "InnerTunic", bm_cone((0, -0.01, 0.89), 0.215, 0.255, 0.62, segs=12), mats["tunic_white"], torso_weights, smooth=False)
    # Royal Azure armored surcoat vest (broader heroic silhouette!)
    bm_vest = bm_cone((0, 0.005, 0.90), 0.232, 0.285, 0.58, segs=12)
    for v in bm_vest.verts:
        v.co.y *= 0.86
    add_part(parts, "ArmorVest", bm_vest, mats["armor_blue"], torso_weights, smooth=False)
    # Crisp white chest plate stripe & gold trim (cleanly layered without Z-fighting!)
    add_part(parts, "ChestVPanel", bm_box((0, -0.185, 0.92), (0.175, 0.048, 0.38), bevel=0.012), mats["tunic_white"], torso_weights, smooth=False)
    add_part(parts, "ChestGoldTrim", bm_box((0, -0.222, 1.06), (0.30, 0.036, 0.048), bevel=0.008), mats["gold"], "chest", smooth=False)
    add_part(parts, "CompassEmblem", bm_sphere((0, -0.232, 0.96), (0.048, 0.022, 0.048), segs=8, rings=6), mats["gold"], "chest", smooth=False)
    add_part(parts, "CompassGem", bm_sphere((0, -0.248, 0.96), (0.024, 0.014, 0.024), segs=6, rings=5), mats["teal_gem"], "chest", smooth=False)

    # Clean diagonal warm chestnut leather shoulder strap across front chest
    add_part(parts, "CrossStrap", bm_box((0.0, -0.214, 0.89), (0.052, 0.028, 0.54), rot=(0.0, 0.48, 0.0)), mats["leather"], torso_weights, smooth=False)

    # Vibrant Crimson Heroic Scarf Collar (NO purple!)
    add_part(parts, "ScarfCollar", bm_torus((0, 0.0, 1.185), 0.205, 0.062, 16, 8, rot=(0.12, 0, 0), scale=(1.12, 0.96, 0.85)), mats["scarf_red"], "chest", smooth=False)
    add_part(parts, "ScarfKnot", bm_sphere((-0.10, -0.205, 1.15), (0.064, 0.050, 0.056), segs=8, rings=6), mats["scarf_red"], "chest", smooth=False)
    # Short neat crimson tail peeking from collar under backpack
    add_part(parts, "ScarfTip", bm_box((-0.16, 0.24, 1.07), (0.12, 0.036, 0.22), rot=(-0.35, -0.25, 0.2)), mats["scarf_red"], "chest", smooth=False)

    # =========================================================================
    # 3. ICONIC ADVENTURER BACKPACK + ROLLED SCROLL + COMPASS (like Image 4!)
    # =========================================================================
    add_part(parts, "PackBody", bm_box((0.0, 0.245, 0.88), (0.34, 0.19, 0.36), bevel=0.025), mats["leather"], "chest", smooth=False)
    add_part(parts, "PackFlap", bm_box((0.0, 0.265, 1.01), (0.355, 0.18, 0.14), rot=(0.08, 0, 0), bevel=0.020), mats["leather_dark"], "chest", smooth=False)
    # Twin vertical pack straps + gold buckles
    for sgn in (-1, 1):
        add_part(parts, f"PackStrap_{sgn}", bm_box((sgn * 0.105, 0.348, 0.88), (0.045, 0.022, 0.32)), mats["leather_dark"], "chest", smooth=False)
        add_part(parts, f"PackBuckle_{sgn}", bm_box((sgn * 0.105, 0.358, 0.92), (0.062, 0.024, 0.048)), mats["gold"], "chest", smooth=False)
        # Side pouch
        add_part(parts, f"PackPouch_{sgn}", bm_box((sgn * 0.20, 0.245, 0.82), (0.08, 0.12, 0.16), bevel=0.015), mats["leather_dark"], "chest", smooth=False)
    # Horizontal Rolled Cream Parchment Bedroll / Math Scroll across top (Image 4 detail!)
    add_part(parts, "TopScroll", bm_cone((0.0, 0.255, 1.115), 0.072, 0.072, 0.42, segs=10, rot=(0, math.pi / 2, 0)), mats["parchment"], "chest", smooth=False)
    for sx in (-0.11, 0.11):
        add_part(parts, f"ScrollTie_{sx}", bm_torus((sx, 0.255, 1.115), 0.074, 0.014, 12, 6, rot=(0, math.pi / 2, 0)), mats["leather_dark"], "chest", smooth=False)
    # Simon's Signature Gold & Cyan Compass Medallion centered on back of pack!
    add_part(parts, "BackCompassRim", bm_torus((0.0, 0.355, 0.84), 0.092, 0.016, 16, 6, rot=(math.pi / 2, 0, 0)), mats["gold"], "chest", smooth=False)
    add_part(parts, "BackCompassFace", bm_cone((0.0, 0.350, 0.84), 0.086, 0.086, 0.018, segs=14, rot=(math.pi / 2, 0, 0)), mats["armor_blue_dark"], "chest", smooth=False)
    add_part(parts, "BackCompassGem", bm_sphere((0.0, 0.365, 0.84), (0.036, 0.018, 0.036), segs=8, rings=6), mats["teal_gem"], "chest", smooth=False)

    # =========================================================================
    # 4. WIDE BELT, GOLD BUCKLE & FLARED TUNIC SKIRT PANELS (hips / upperlegs)
    # =========================================================================
    add_part(parts, "Belt", bm_torus((0, 0.0, 0.62), 0.235, 0.044, 16, 8, scale=(1.08, 0.90, 1.18)), mats["leather_dark"], "hips", smooth=False)
    add_part(parts, "BeltBuckle", bm_box((0, -0.235, 0.62), (0.125, 0.038, 0.095), bevel=0.010), mats["gold"], "hips", smooth=False)
    add_part(parts, "BeltBuckleIn", bm_box((0, -0.252, 0.62), (0.068, 0.018, 0.052)), mats["leather_dark"], "hips", smooth=False)

    def skirt_w(side_bone):
        def _w(co):
            if co.z >= 0.54:
                return {"hips": 0.9, side_bone: 0.1}
            t = max(0.0, min(1.0, (0.54 - co.z) / 0.22))
            return {"hips": 1.0 - 0.55 * t, side_bone: 0.55 * t}
        return _w

    for sgn, bname in ((-1, "upperleg.r"), (1, "upperleg.l")):
        add_part(parts, f"SkirtSide_{sgn}", bm_box((sgn * 0.245, 0.0, 0.45), (0.065, 0.30, 0.28), rot=(0, -sgn * 0.24, 0), bevel=0.010), mats["armor_blue"], skirt_w(bname), smooth=False)
        add_part(parts, f"SkirtTrim_{sgn}", bm_box((sgn * 0.278, 0.0, 0.33), (0.068, 0.308, 0.052), rot=(0, -sgn * 0.24, 0)), mats["tunic_white"], skirt_w(bname), smooth=False)
    add_part(parts, "SkirtFront", bm_box((0.0, -0.215, 0.46), (0.28, 0.055, 0.25), rot=(0.20, 0, 0), bevel=0.010), mats["armor_blue"], "hips", smooth=False)
    add_part(parts, "SkirtFrontTrim", bm_box((0.0, -0.242, 0.34), (0.285, 0.058, 0.048), rot=(0.20, 0, 0)), mats["gold"], "hips", smooth=False)
    add_part(parts, "SkirtBack", bm_box((0.0, 0.205, 0.46), (0.34, 0.058, 0.26), rot=(-0.22, 0, 0), bevel=0.010), mats["armor_blue"], "hips", smooth=False)
    add_part(parts, "SkirtBackTrim", bm_box((0.0, 0.236, 0.34), (0.345, 0.062, 0.050), rot=(-0.22, 0, 0)), mats["tunic_white"], "hips", smooth=False)

    # =========================================================================
    # 5. CHUNKY LAYERED SHOULDER PAULDRONS, ARMS & GAUNTLETS (T-pose ±X)
    # =========================================================================
    for side, sgn in (("l", 1), ("r", -1)):
        ub = f"upperarm.{side}"
        lb = f"lowerarm.{side}"
        wb = f"wrist.{side}"
        hb = f"hand.{side}"
        # Heroic layered shoulder pauldron (matches Images 1, 4 & 5!)
        add_part(parts, f"Pauldron_{side}", bm_sphere((sgn * 0.285, 0.0, 1.135), (0.142, 0.135, 0.125), segs=10, rings=7, rot=(0, -sgn * 0.28, 0)), mats["armor_blue"], ub, smooth=False)
        add_part(parts, f"PauldronRim_{side}", bm_torus((sgn * 0.315, 0.0, 1.075), 0.118, 0.022, 12, 6, rot=(0, sgn * 0.52, 0)), mats["gold"], ub, smooth=False)
        # Sturdy arm sleeves
        add_part(parts, f"UpperArm_{side}", bm_capsule((sgn * 0.24, 0, 1.105), (sgn * 0.45, 0.008, 1.105), 0.105, 0.095), mats["armor_blue"], ub, smooth=False)
        # Crimson heroic elbow band
        add_part(parts, f"ElbowBand_{side}", bm_capsule((sgn * 0.42, 0.008, 1.105), (sgn * 0.495, 0.010, 1.105), 0.106, 0.108), mats["scarf_red"], ub, smooth=False)
        # Chunky chestnut armored forearm gauntlet
        add_part(parts, f"Gauntlet_{side}", bm_capsule((sgn * 0.485, 0.010, 1.105), (sgn * 0.725, 0.0, 1.105), 0.096, 0.082), mats["leather"], lb, smooth=False)
        add_part(parts, f"GauntletGold_{side}", bm_capsule((sgn * 0.505, 0.009, 1.105), (sgn * 0.538, 0.008, 1.105), 0.104, 0.102), mats["gold"], lb, smooth=False)
        # Wrist cuff + chunky gloved hand
        add_part(parts, f"Wrist_{side}", bm_capsule((sgn * 0.71, 0.0, 1.105), (sgn * 0.79, 0.0, 1.105), 0.078, 0.074), mats["leather_dark"], wb, smooth=False)
        add_part(parts, f"Hand_{side}", bm_sphere((sgn * 0.85, 0.0, 1.100), (0.082, 0.068, 0.056), segs=10, rings=7), mats["leather_dark"], hb, smooth=False)

    # =========================================================================
    # 6. STURDY SHORT CHIBI LEGS & CHUNKY FLARED HERO BOOTS (Z = 0.0 grounded!)
    # =========================================================================
    add_part(parts, "Pelvis", bm_sphere((0, 0.0, 0.52), (0.225, 0.185, 0.135), segs=10, rings=8), mats["armor_blue_dark"], "hips", smooth=False)

    for side, sgn in (("l", 1), ("r", -1)):
        lx = sgn * 0.175
        ul = f"upperleg.{side}"
        ll = f"lowerleg.{side}"
        ft = f"foot.{side}"
        to = f"toes.{side}"
        # Dark cobalt breeches thigh
        add_part(parts, f"Thigh_{side}", bm_capsule((lx, 0.0, 0.535), (lx, -0.008, 0.285), 0.118, 0.104), mats["armor_blue_dark"], ul, smooth=False)
        # Crisp white turned boot cuff
        add_part(parts, f"BootCuff_{side}", bm_capsule((lx, -0.004, 0.315), (lx, 0.004, 0.245), 0.122, 0.114), mats["tunic_white"], ll, smooth=False)
        add_part(parts, f"BootGoldRim_{side}", bm_capsule((lx, -0.002, 0.248), (lx, 0.006, 0.220), 0.118, 0.112), mats["gold"], ll, smooth=False)
        # Chunky chestnut leather boot shaft
        add_part(parts, f"BootShin_{side}", bm_capsule((lx, 0.004, 0.230), (lx, 0.012, 0.105), 0.108, 0.098), mats["leather"], ll, smooth=False)
        # Heavy flared foot & toe grounded right at Z = 0.0
        add_part(parts, f"BootHeel_{side}", bm_box((lx, 0.005, 0.068), (0.182, 0.178, 0.136), bevel=0.025), mats["leather"], ft, smooth=False)
        add_part(parts, f"BootToe_{side}", bm_sphere((lx, -0.128, 0.060), (0.094, 0.122, 0.064), segs=10, rings=7), mats["leather"], to, smooth=False)
        add_part(parts, f"BootSole_{side}", bm_box((lx, -0.056, 0.020), (0.190, 0.312, 0.040), bevel=0.008), mats["leather_dark"], ft, smooth=False)

    # Join all parts into one clean skinned mesh
    bpy.ops.object.select_all(action="DESELECT")
    for obj in parts:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    hero_mesh = bpy.context.view_layer.objects.active
    hero_mesh.name = "Simon_Hero_Mesh"

    bpy.ops.object.vertex_group_normalize_all(group_select_mode="ALL", lock_active=False)
    apply_cube_uv(hero_mesh, cube_size=0.45)

    hero_mesh.parent = arm
    mod = hero_mesh.modifiers.new(name="Armature", type="ARMATURE")
    mod.object = arm

    bpy.ops.object.select_all(action="DESELECT")
    arm.select_set(True)
    hero_mesh.select_set(True)
    bpy.context.view_layer.objects.active = arm

    os.makedirs(HERO_DIR, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_skins=True,
        export_materials="EXPORT",
        export_animations=False,
    )
    print(f"EXPORTED: {OUT_GLB} ({os.path.getsize(OUT_GLB)/1024.0:.1f} KB, verts={len(hero_mesh.data.vertices)}, polys={len(hero_mesh.data.polygons)})")

    # 3-view turntable preview (3/4 front, straight front, 3rd-person back)
    try:
        scene = bpy.context.scene
        scene.render.engine = "BLENDER_WORKBENCH"
        scene.display.shading.light = "STUDIO"
        try:
            scene.display.shading.color_type = "TEXTURE"
        except Exception:
            scene.display.shading.color_type = "MATERIAL"
        scene.render.resolution_x = 960
        scene.render.resolution_y = 640
        scene.world = bpy.data.worlds.new("PreviewWorld")
        scene.world.color = (0.14, 0.22, 0.42)

        def make_copy(ox, rz):
            dup = hero_mesh.copy()
            dup.data = hero_mesh.data
            dup.modifiers.clear()
            dup.parent = None
            dup.location = (ox, 0.0, 0.0)
            dup.rotation_euler = (0.0, 0.0, rz)
            bpy.context.collection.objects.link(dup)

        make_copy(-1.55, math.radians(-35))
        make_copy(1.55, math.radians(155))

        cam_data = bpy.data.cameras.new("PreviewCam")
        cam_data.lens = 42
        cam = bpy.data.objects.new("PreviewCam", cam_data)
        bpy.context.collection.objects.link(cam)
        cam.location = (0.0, -5.4, 1.15)
        direction = Vector((0.0, 0.0, 0.98)) - cam.location
        cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.camera = cam

        os.makedirs(os.path.dirname(PREVIEW_PNG), exist_ok=True)
        scene.render.filepath = PREVIEW_PNG
        bpy.ops.render.render(write_still=True)
        print(f"PREVIEW RENDERED: {PREVIEW_PNG}")
    except Exception as exc:
        print(f"PREVIEW WARNING: {exc}")


# =============================================================================
# 2. ZERO-PURPLE HERO GEAR (matching exact local bounding boxes of old gear!)
# =============================================================================
def _export_static_parts(parts, obj_name, filename):
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = obj_name
    out_path = os.path.join(HERO_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_materials="EXPORT",
        export_animations=False,
    )
    print(f"EXPORTED: {out_path} ({os.path.getsize(out_path)/1024.0:.1f} KB, polys={len(obj.data.polygons)})")
    return out_path


def build_hero_sword():
    """Golden-edged broadsword (matching weapon-sword.glb axes: blade along +Z [-0.10..+0.44])."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    steel = make_mat("SwordSteel", (0.86, 0.90, 0.96, 1.0), roughness=0.20, metallic=0.88)
    gold = make_mat("SwordGold", (0.96, 0.70, 0.14, 1.0), roughness=0.24, metallic=0.86)
    azure = make_mat("SwordAzure", (0.10, 0.34, 0.80, 1.0), roughness=0.58)
    gem = make_mat("SwordGem", (0.10, 0.86, 0.92, 1.0), roughness=0.14, emission=(0.10, 0.82, 0.90, 1.0), emission_strength=1.4)
    parts = []

    # Pommel & royal-blue wrapped grip (Z = -0.10 .. +0.05)
    add_part(parts, "Pommel", bm_sphere((0, 0, -0.092), (0.028, 0.024, 0.026), segs=8, rings=6), gold)
    add_part(parts, "Grip", bm_cone((0, 0, -0.022), 0.017, 0.020, 0.13, segs=8), azure)
    # Sculpted winged gold crossguard (X = -0.125 .. +0.125)
    add_part(parts, "GuardCenter", bm_box((0, 0, 0.052), (0.10, 0.048, 0.036), bevel=0.006), gold)
    for sgn in (-1, 1):
        add_part(parts, f"GuardWing_{sgn}", bm_box((sgn * 0.082, 0, 0.068), (0.095, 0.036, 0.028), rot=(0, -sgn * 0.36, 0)), gold)
    add_part(parts, "GuardGem", bm_sphere((0, -0.025, 0.052), (0.018, 0.012, 0.018), segs=6, rings=5), gem)
    # Gleaming broadsword blade (Z = 0.06 .. 0.43) with golden central ridge
    add_part(parts, "BladeBody", bm_box((0, 0, 0.215), (0.084, 0.020, 0.30)), steel)
    add_part(parts, "BladeTip", bm_cone((0, 0, 0.402), 0.056, 0.006, 0.088, segs=4, rot=(0, 0, math.pi / 4)), steel)
    add_part(parts, "BladeGoldRidge", bm_box((0, 0, 0.218), (0.024, 0.028, 0.295)), gold)
    for sgn in (-1, 1):
        add_part(parts, f"BladeEdge_{sgn}", bm_box((sgn * 0.040, 0, 0.215), (0.012, 0.014, 0.295)), gold)

    return _export_static_parts(parts, "Hero_Sword", "Hero_Sword.glb")


def build_hero_shield_round():
    """Oak/Royal-Blue/Gold round shield (matching shield-round.glb axes: radius ~0.19, face -Y -> +Z)."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    oak = make_mat("ShieldOak", (0.48, 0.24, 0.10, 1.0), roughness=0.72)
    azure = make_mat("ShieldAzure", (0.10, 0.34, 0.78, 1.0), roughness=0.62)
    white = make_mat("ShieldWhite", (0.92, 0.90, 0.85, 1.0), roughness=0.66)
    gold = make_mat("ShieldGold", (0.95, 0.70, 0.14, 1.0), roughness=0.26, metallic=0.84)
    parts = []

    rot_face = (math.pi / 2, 0, 0)
    # Main wooden/blue backing disc
    add_part(parts, "DiscBack", bm_cone((0, 0.012, 0), 0.184, 0.184, 0.032, segs=16, rot=rot_face), oak)
    add_part(parts, "DiscAzure", bm_cone((0, -0.008, 0), 0.158, 0.158, 0.022, segs=16, rot=rot_face), azure)
    # Crisp white inner ring & golden cross bands (matching Image 5 center hero shield!)
    add_part(parts, "InnerWhite", bm_torus((0, -0.020, 0), 0.118, 0.018, 18, 6, rot=rot_face), white)
    for k in range(4):
        ang = k * (math.pi / 2) + math.pi / 4
        add_part(parts, f"Cross_{k}", bm_box((0, -0.016, 0), (0.33, 0.018, 0.034), rot=(0, ang, 0)), oak)
    # Polished gold outer rim + bold central dome boss
    add_part(parts, "OuterRim", bm_torus((0, -0.005, 0), 0.182, 0.022, 18, 8, rot=rot_face), gold)
    add_part(parts, "Boss", bm_sphere((0, -0.024, 0), (0.056, 0.032, 0.056), segs=10, rings=7), gold)
    # Rear leather grip
    add_part(parts, "Handle", bm_box((0, 0.042, 0), (0.028, 0.028, 0.14)), oak)

    return _export_static_parts(parts, "Hero_Shield_Round", "Hero_Shield_Round.glb")


def build_hero_shield_rect():
    """Azure/White/Gold royal tower shield (matching shield-rectangle.glb axes: X [-0.14..+0.14], Z [-0.03..+0.30])."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    azure = make_mat("RectAzure", (0.10, 0.34, 0.78, 1.0), roughness=0.60)
    white = make_mat("RectWhite", (0.92, 0.90, 0.85, 1.0), roughness=0.66)
    crimson = make_mat("RectCrimson", (0.80, 0.12, 0.14, 1.0), roughness=0.62)
    gold = make_mat("RectGold", (0.95, 0.70, 0.14, 1.0), roughness=0.26, metallic=0.84)
    parts = []

    # Sculpted shield body (face facing -Y -> +Z in glTF)
    add_part(parts, "Body", bm_box((0, 0.0, 0.145), (0.258, 0.034, 0.285), bevel=0.012), azure)
    bm_pt = bm_cone((0, 0.0, -0.022), 0.128, 0.020, 0.088, segs=4, rot=(math.pi, 0, math.pi / 4))
    for v in bm_pt.verts:
        v.co.y *= 0.24
    add_part(parts, "LowerPoint", bm_pt, azure)
    # Crisp vertical white heraldic stripes (Image 1/3/5 style!)
    for sx in (-0.068, 0.068):
        add_part(parts, f"Stripe_{sx}", bm_box((sx, -0.018, 0.148), (0.044, 0.010, 0.255)), white)
    # Gold outer border frame
    add_part(parts, "TopBar", bm_box((0, -0.010, 0.292), (0.285, 0.044, 0.032)), gold)
    for sx in (-0.134, 0.134):
        add_part(parts, f"SideBar_{sx}", bm_box((sx, -0.010, 0.148), (0.028, 0.042, 0.295)), gold)
    # Central crimson diamond crest + gold emblem
    add_part(parts, "Crest", bm_cone((0, -0.024, 0.155), 0.062, 0.014, 0.024, segs=4, rot=(math.pi / 2, math.pi / 4, 0)), crimson)
    add_part(parts, "CrestBoss", bm_sphere((0, -0.034, 0.155), (0.026, 0.016, 0.026), segs=8, rings=6), gold)
    add_part(parts, "Handle", bm_box((0, 0.036, 0.145), (0.028, 0.028, 0.14)), crimson)

    return _export_static_parts(parts, "Hero_Shield_Rect", "Hero_Shield_Rect.glb")


def render_gear_preview(paths):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 420
    scene.world = bpy.data.worlds.new("GW")
    scene.world.color = (0.14, 0.22, 0.42)

    xs = [-0.55, 0.0, 0.55]
    for fp, gx in zip(paths, xs):
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=fp)
        added = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
        if not added:
            continue
        obj = added[0]
        for mat in obj.data.materials:
            if mat and mat.use_nodes:
                bsdf = mat.node_tree.nodes.get("Principled BSDF")
                if bsdf:
                    col = bsdf.inputs["Base Color"].default_value
                    mat.diffuse_color = (col[0], col[1], col[2], 1.0)
        obj.location = (gx, 0.0, 0.0)
        obj.rotation_euler = (0.0, 0.0, math.radians(-18))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = 1.65
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -2.5, 0.14)
    cam.rotation_euler = (math.radians(90), 0.0, 0.0)
    scene.camera = cam

    os.makedirs(os.path.dirname(GEAR_PREVIEW_PNG), exist_ok=True)
    scene.render.filepath = GEAR_PREVIEW_PNG
    bpy.ops.render.render(write_still=True)
    print(f"GEAR PREVIEW RENDERED: {GEAR_PREVIEW_PNG}")


if __name__ == "__main__":
    build_simon_hero()
    p_sword = build_hero_sword()
    p_round = build_hero_shield_round()
    p_rect = build_hero_shield_rect()
    render_gear_preview([p_sword, p_round, p_rect])
