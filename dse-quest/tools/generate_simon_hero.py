"""
Generate stylized anime DSE Maths Hero (Simon / 柏霖 · 數理勇者) GLB in Blender 5.3+
Inherits Knight.glb's exact Rig_Medium armature so all procedural animations and
handslot.r / handslot.l weapon & shield sockets in DSE Quest work out of the box.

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
KNIGHT_GLB = os.path.join(DSE_QUEST_DIR, "models", "hero", "Knight.glb")
OUT_GLB = os.path.join(DSE_QUEST_DIR, "models", "hero", "Simon_Hero.glb")
PREVIEW_PNG = os.environ.get(
    "SIMON_PREVIEW_PNG",
    r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\simon_hero_preview.png",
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

    # 1. cloth: woven twill / linen cross-hatch + subtle thread noise
    warp = 0.5 + 0.5 * np.sin(xx * 32.0 + np.sin(yy * 16.0) * 0.25)
    weft = 0.5 + 0.5 * np.sin(yy * 32.0 + np.sin(xx * 16.0) * 0.25)
    checker = np.where(((np.floor(xx / (2.0 * math.pi / 32.0)) + np.floor(yy / (2.0 * math.pi / 32.0))) % 2) == 0, 1.0, 0.0)
    cloth_h = (warp * checker + weft * (1.0 - checker)) * 0.65
    cloth_h += (_periodic_noise(size, 16, 16, 11) - 0.5) * 0.22
    cloth_h += (_periodic_noise(size, 64, 64, 17) - 0.5) * 0.14
    cloth_h = np.clip(cloth_h, 0.0, 1.0)
    cloth_ao = 0.88 + cloth_h * 0.22

    # 2. leather: organic pebbled grain + soft crease octaves
    n1 = _periodic_noise(size, 12, 12, 23)
    n2 = _periodic_noise(size, 28, 28, 29)
    n3 = _periodic_noise(size, 56, 56, 37)
    pebble = np.sin(n2 * math.pi * 2.0 + xx * 0.0) * 0.5 + 0.5
    crease = np.abs(_periodic_noise(size, 8, 8, 41) - 0.5) * 2.0
    leather_h = np.clip(0.38 * pebble + 0.32 * n3 + 0.20 * n1 + 0.10 * crease, 0.0, 1.0)
    leather_ao = 0.84 + leather_h * 0.28

    # 3. metal: fine anisotropic brushed streaks + micro speckle
    streak_y = _periodic_noise(size, 8, 64, 53)
    streak_fine = _periodic_noise(size, 16, 128, 59)
    speck = _periodic_noise(size, 64, 64, 61)
    metal_h = np.clip(0.50 * streak_y + 0.35 * streak_fine + 0.15 * speck, 0.0, 1.0)
    metal_ao = 0.91 + metal_h * 0.16

    # 4. hair: vertical directional hair-strand grooves
    strand = 0.5 + 0.5 * np.sin(xx * 28.0 + _periodic_noise(size, 8, 4, 71) * 2.4)
    strand2 = 0.5 + 0.5 * np.sin(xx * 56.0 + np.sin(yy * 4.0) * 0.6)
    h_noise = _periodic_noise(size, 32, 8, 73)
    hair_h = np.clip(0.52 * strand + 0.28 * strand2 + 0.20 * h_noise, 0.0, 1.0)
    hair_ao = 0.86 + hair_h * 0.24

    specs = {
        "cloth": (cloth_h, cloth_ao, 1.6, 0.08, 0.75),
        "leather": (leather_h, leather_ao, 2.0, 0.10, 0.75),
        "metal": (metal_h, metal_ao, 0.8, 0.06, 0.45),
        "hair": (hair_h, hair_ao, 1.1, 0.05, 0.45),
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

            # Tinted sRGB Albedo image from material's linear base color + pattern AO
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

            # Non-Color Roughness image centered on base roughness
            r_var = entry["rough_var"]
            r_map = np.clip(roughness + (0.5 - entry["h_map"]) * (2.0 * r_var), 0.08, 0.96)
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

            # Shared Non-Color Normal map -> ShaderNodeNormalMap -> Principled BSDF Normal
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
        "skin": make_mat("Skin", (0.94, 0.74, 0.60, 1.0), roughness=0.58),
        "hair_dark": make_mat("HairDark", (0.04, 0.05, 0.11, 1.0), roughness=0.40, pbr_cat="hair", pbr_cache=pbr),
        "hair_hi": make_mat("HairHighlight", (0.11, 0.18, 0.38, 1.0), roughness=0.36, pbr_cat="hair", pbr_cache=pbr),
        "eye_white": make_mat("EyeWhite", (0.98, 0.98, 1.0, 1.0), roughness=0.18),
        "eye_iris": make_mat("EyeIris", (0.12, 0.06, 0.04, 1.0), roughness=0.14),
        "coat_navy": make_mat("CoatNavy", (0.055, 0.125, 0.28, 1.0), roughness=0.66, pbr_cat="cloth", pbr_cache=pbr),
        "coat_teal": make_mat("CoatTeal", (0.075, 0.45, 0.49, 1.0), roughness=0.56, pbr_cat="cloth", pbr_cache=pbr),
        "scarf_red": make_mat("ScarfRed", (0.76, 0.085, 0.13, 1.0), roughness=0.72, pbr_cat="cloth", pbr_cache=pbr),
        "tunic": make_mat("TunicCream", (0.85, 0.81, 0.73, 1.0), roughness=0.74, pbr_cat="cloth", pbr_cache=pbr),
        "pants": make_mat("PantsCream", (0.77, 0.72, 0.63, 1.0), roughness=0.78, pbr_cat="cloth", pbr_cache=pbr),
        "leather": make_mat("LeatherBrown", (0.28, 0.15, 0.08, 1.0), roughness=0.50, pbr_cat="leather", pbr_cache=pbr),
        "leather_dark": make_mat("LeatherDark", (0.14, 0.075, 0.045, 1.0), roughness=0.46, pbr_cat="leather", pbr_cache=pbr),
        "gold": make_mat("BrassGold", (0.84, 0.66, 0.25, 1.0), roughness=0.26, metallic=0.86, pbr_cat="metal", pbr_cache=pbr),
        "silver": make_mat("SilverMetal", (0.80, 0.86, 0.92, 1.0), roughness=0.22, metallic=0.88, pbr_cat="metal", pbr_cache=pbr),
        "parchment": make_mat("Parchment", (0.78, 0.68, 0.49, 1.0), roughness=0.85, pbr_cat="cloth", pbr_cache=pbr),
        "calc_body": make_mat("CalcBody", (0.15, 0.17, 0.22, 1.0), roughness=0.35, metallic=0.32),
        "calc_lcd": make_mat("CalcLCD", (0.50, 0.58, 0.48, 1.0), roughness=0.22),
        "potion_glow": make_mat(
            "PotionGlow",
            (0.10, 0.82, 0.92, 1.0),
            roughness=0.14,
            emission=(0.10, 0.80, 0.92, 1.0),
            emission_strength=1.4,
        ),
        "disc_face": make_mat("ProtractorFace", (0.06, 0.21, 0.34, 1.0), roughness=0.38, metallic=0.25, pbr_cat="metal", pbr_cache=pbr),
        "disc_line": make_mat(
            "ProtractorLine",
            (0.45, 0.92, 0.96, 1.0),
            roughness=0.25,
            emission=(0.35, 0.85, 0.92, 1.0),
            emission_strength=0.95,
        ),
    }


def add_part(parts, name, bm, mat, weights, smooth=True):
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


def bm_sphere(center, scale, segs=16, rings=12, rot=(0, 0, 0)):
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
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect="EDGES")
    return bm


def bm_cone(center, r1, r2, depth, segs=16, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_capsule(p0, p1, r0, r1=None, segs=14):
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


def bm_torus(center, major_r, minor_r, maj_segs=24, min_segs=10, rot=(0, 0, 0), scale=(1, 1, 1)):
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
            x = r * ct
            y = r * st
            z = minor_r * sp
            ring.append(bm.verts.new((x, y, z)))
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


def bm_hair_spike(base, tip, rx, ry, segs=6):
    """Sculpted tapered anime hair lock from base to tip."""
    v0 = Vector(base)
    v1 = Vector(tip)
    diff = v1 - v0
    length = max(0.02, diff.length)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=True, segments=segs, radius1=1.0, radius2=0.06, depth=length)
    # Taper slightly at base too
    for v in bm.verts:
        t = (v.co.z + length * 0.5) / length
        bulge = math.sin(max(0.05, min(0.95, t)) * math.pi) * 0.35 + (1.0 - t) * 0.72
        v.co.x *= rx * bulge
        v.co.y *= ry * bulge
    q = Vector((0, 0, 1)).rotation_difference(diff.normalized())
    mid = (v0 + v1) * 0.5
    bmesh.ops.transform(bm, matrix=Matrix.Translation(mid) @ q.to_matrix().to_4x4(), verts=bm.verts)
    return bm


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

    # Purge unused orphan meshes/materials from Knight.glb
    for m in list(bpy.data.meshes):
        if m.users == 0:
            bpy.data.meshes.remove(m)
    for mt in list(bpy.data.materials):
        if mt.users == 0:
            bpy.data.materials.remove(mt)

    mats = create_materials()
    parts = []

    # =========================================================================
    # 1. HEAD, ANIME FACE & SPIKY DARK NAVY HAIR (bone: head, head Z=1.24..1.86)
    #    Facing -Y in Blender (= +Z forward in Three.js)
    # =========================================================================
    # Neck
    add_part(parts, "Neck", bm_cone((0, 0.0, 1.255), 0.072, 0.064, 0.13, segs=12), mats["skin"], "head")
    # Cream high shirt collar around neck
    add_part(parts, "ShirtCollar", bm_cone((0, 0.0, 1.245), 0.095, 0.086, 0.11, segs=14), mats["tunic"], "chest")

    # Sculpted Anime Head (slightly tapered jaw at bottom-front)
    bm_h = bm_sphere((0, 0.0, 1.50), (0.205, 0.215, 0.235), segs=22, rings=16)
    for v in bm_h.verts:
        if v.co.z < 1.44:
            t = (1.44 - v.co.z) / 0.20
            v.co.x *= max(0.58, 1.0 - t * 0.36)
            if v.co.y < 0:
                v.co.y -= t * 0.028  # gentle chin forward
    add_part(parts, "Head", bm_h, mats["skin"], "head")

    # Ears
    for sgn in (-1, 1):
        add_part(parts, f"Ear_{sgn}", bm_sphere((sgn * 0.205, 0.015, 1.485), (0.032, 0.042, 0.058), segs=10, rings=8, rot=(0, 0, sgn * 0.22)), mats["skin"], "head")

    # Subtle Anime Nose
    add_part(parts, "Nose", bm_cone((0, -0.212, 1.465), 0.018, 0.008, 0.032, segs=8, rot=(math.radians(78), 0, 0)), mats["skin"], "head")

    # Expressive Anime Eyes (left & right at Y ~ -0.195)
    for sgn in (-1, 1):
        ex = sgn * 0.078
        ey = -0.188
        ez = 1.505
        # Sclera
        add_part(parts, f"EyeW_{sgn}", bm_sphere((ex, ey, ez), (0.046, 0.022, 0.036), segs=12, rings=8, rot=(0, 0, -sgn * 0.22)), mats["eye_white"], "head")
        # Dark brown iris
        add_part(parts, f"EyeI_{sgn}", bm_sphere((ex * 0.98, ey - 0.012, ez - 0.002), (0.030, 0.018, 0.031), segs=12, rings=8, rot=(0, 0, -sgn * 0.22)), mats["eye_iris"], "head")
        # Specular catchlight
        add_part(parts, f"EyeH_{sgn}", bm_sphere((ex + 0.012, ey - 0.024, ez + 0.011), (0.009, 0.007, 0.009), segs=8, rings=6), mats["eye_white"], "head")
        # Upper lash line
        add_part(parts, f"Lash_{sgn}", bm_box((ex, ey - 0.016, ez + 0.029), (0.088, 0.018, 0.013), rot=(0, sgn * 0.08, -sgn * 0.22)), mats["hair_dark"], "head")
        # Confident anime eyebrow
        add_part(parts, f"Brow_{sgn}", bm_box((ex, ey - 0.014, ez + 0.064), (0.086, 0.016, 0.014), rot=(0, -sgn * 0.14, -sgn * 0.20)), mats["hair_dark"], "head")

    # Subtle mouth line
    add_part(parts, "Mouth", bm_box((0, -0.198, 1.395), (0.046, 0.010, 0.007)), mats["leather"], "head")

    # Spiky Layered Dark Navy-Black Anime Hair (full swept anime silhouette, not radial sea-urchin spikes)
    bm_cap = bm_sphere((0, 0.025, 1.565), (0.242, 0.252, 0.236), segs=22, rings=16)
    for v in bm_cap.verts:
        if v.co.z < 1.53 and v.co.y < -0.04:
            v.co.z = max(v.co.z, 1.555)
        if v.co.z > 1.66:
            v.co.z += 0.028 * math.cos(v.co.x * 7.0)  # subtle sculpted crown volume
    add_part(parts, "HairCap", bm_cap, mats["hair_dark"], "head")

    # Secondary upper-back volume puff so hair silhouette looks lush and natural
    add_part(parts, "HairVolumeTop", bm_sphere((0.01, 0.04, 1.66), (0.225, 0.225, 0.145), segs=18, rings=12), mats["hair_dark"], "head")
    add_part(parts, "HairVolumeBack", bm_sphere((0.0, 0.14, 1.52), (0.215, 0.145, 0.185), segs=16, rings=12), mats["hair_dark"], "head")

    # Sweeping layered front bangs & side locks hugging the forehead/cheeks
    bang_specs = [
        ((-0.15, -0.13, 1.66), (-0.19, -0.19, 1.49), 0.068, 0.042, "hair_dark"),
        ((-0.08, -0.16, 1.69), (-0.12, -0.225, 1.525), 0.072, 0.040, "hair_dark"),
        ((-0.01, -0.17, 1.70), (-0.04, -0.235, 1.535), 0.076, 0.042, "hair_dark"),
        ((0.06, -0.165, 1.69), (0.04, -0.232, 1.530), 0.072, 0.040, "hair_hi"),
        ((0.13, -0.14, 1.66), (0.16, -0.20, 1.495), 0.068, 0.042, "hair_dark"),
        # Cheek-framing sideburns
        ((-0.195, -0.05, 1.58), (-0.218, -0.105, 1.38), 0.052, 0.046, "hair_hi"),
        ((0.195, -0.05, 1.58), (0.218, -0.105, 1.38), 0.052, 0.046, "hair_dark"),
    ]
    for idx, (b0, b1, rx, ry, mkey) in enumerate(bang_specs):
        add_part(parts, f"Bang_{idx}", bm_hair_spike(b0, b1, rx, ry, segs=8), mats[mkey], "head")

    # Swept anime top/side/nape feather locks (angled organically along hair flow!)
    crown_specs = [
        ((-0.03, -0.02, 1.75), (0.06, -0.08, 1.85), 0.105, 0.085, "hair_dark"),
        ((-0.11, 0.01, 1.73), (-0.22, -0.04, 1.77), 0.088, 0.072, "hair_hi"),
        ((0.11, 0.01, 1.73), (0.23, -0.03, 1.76), 0.088, 0.072, "hair_dark"),
        ((-0.17, 0.07, 1.63), (-0.26, 0.05, 1.52), 0.072, 0.062, "hair_dark"),
        ((0.17, 0.07, 1.63), (0.26, 0.05, 1.52), 0.072, 0.062, "hair_hi"),
        ((0.00, 0.14, 1.72), (0.02, 0.25, 1.75), 0.115, 0.082, "hair_dark"),
        ((-0.11, 0.16, 1.60), (-0.18, 0.24, 1.46), 0.086, 0.068, "hair_hi"),
        ((0.11, 0.16, 1.60), (0.18, 0.24, 1.46), 0.086, 0.068, "hair_dark"),
        ((0.00, 0.18, 1.50), (0.00, 0.24, 1.33), 0.120, 0.070, "hair_dark"),
        ((-0.10, 0.16, 1.46), (-0.15, 0.21, 1.32), 0.082, 0.058, "hair_dark"),
        ((0.10, 0.16, 1.46), (0.15, 0.21, 1.32), 0.082, 0.058, "hair_dark"),
    ]
    for idx, (b0, b1, rx, ry, mkey) in enumerate(crown_specs):
        add_part(parts, f"Crown_{idx}", bm_hair_spike(b0, b1, rx, ry, segs=8), mats[mkey], "head")

    # =========================================================================
    # 2. TORSO, INNER CREAM TUNIC, DEEP NAVY COAT & TEAL LAPELS (spine / chest)
    # =========================================================================
    def torso_weights(co):
        if co.z >= 1.02:
            return {"chest": 1.0}
        if co.z <= 0.64:
            return {"hips": 0.65, "spine": 0.35}
        t = (co.z - 0.64) / (1.02 - 0.64)
        return {"chest": t, "spine": 1.0 - t}

    # Cream inner tunic core
    add_part(parts, "InnerTunic", bm_cone((0, -0.015, 0.89), 0.165, 0.205, 0.62, segs=18), mats["tunic"], torso_weights)

    # Navy adventure coat torso (slightly wider than tunic, open V at front)
    bm_coat = bm_cone((0, 0.008, 0.90), 0.195, 0.245, 0.60, segs=20)
    for v in bm_coat.verts:
        v.co.y *= 0.86
        # Carve front opening so cream tunic shows in center-front
        if v.co.y < -0.10 and abs(v.co.x) < 0.075:
            v.co.y = -0.125
    add_part(parts, "CoatTorso", bm_coat, mats["coat_navy"], torso_weights)

    # Wide Teal-Cyan Lapels smoothly flanking the front V-opening
    for sgn in (-1, 1):
        add_part(
            parts,
            f"Lapel_{sgn}",
            bm_box((sgn * 0.108, -0.160, 0.94), (0.088, 0.036, 0.44), rot=(0.04, sgn * 0.16, -sgn * 0.24), bevel=0.012),
            mats["coat_teal"],
            torso_weights,
        )

    # Silver Compass-Star Chest Emblem on left chest (+X in Blender = character's left!)
    add_part(parts, "EmblemRing", bm_torus((0.125, -0.205, 1.06), 0.046, 0.008, 16, 8, rot=(math.radians(82), 0, -0.22)), mats["silver"], "chest")
    add_part(parts, "EmblemNeedle", bm_cone((0.125, -0.212, 1.06), 0.020, 0.004, 0.095, segs=4, rot=(0, 0.15, 0)), mats["silver"], "chest")
    add_part(parts, "EmblemCore", bm_sphere((0.125, -0.214, 1.06), (0.014, 0.010, 0.014), segs=8, rings=6), mats["potion_glow"], "chest")

    # Brown leather cross-chest harness strap
    add_part(parts, "ChestStrap", bm_box((0.0, -0.178, 0.94), (0.045, 0.024, 0.56), rot=(0.05, 0.52, 0.0)), mats["leather"], torso_weights)

    # =========================================================================
    # 3. VIBRANT CRIMSON SCARF + FLOWING BACK TAILS (chest / spine)
    # =========================================================================
    # Multi-wrap crimson scarf collar
    add_part(parts, "ScarfWrap1", bm_torus((0, -0.005, 1.215), 0.165, 0.055, 22, 10, rot=(0.14, 0, 0), scale=(1.08, 0.96, 0.85)), mats["scarf_red"], "chest")
    add_part(parts, "ScarfWrap2", bm_torus((0, -0.015, 1.165), 0.185, 0.048, 22, 10, rot=(0.24, 0.06, 0), scale=(1.12, 0.95, 0.82)), mats["scarf_red"], "chest")
    # Front knot & short lapel tuck
    add_part(parts, "ScarfKnot", bm_sphere((-0.09, -0.185, 1.155), (0.058, 0.046, 0.052), segs=12, rings=8), mats["scarf_red"], "chest")
    add_part(parts, "ScarfFrontTip", bm_hair_spike((-0.11, -0.19, 1.15), (-0.17, -0.21, 0.98), 0.045, 0.022, segs=6), mats["scarf_red"], "chest")

    # Two dynamic flowing red scarf tails sweeping back-right (+Y, -X)
    def scarf_tail_w(co):
        if co.z >= 0.96:
            return {"chest": 0.85, "spine": 0.15}
        return {"chest": 0.35, "spine": 0.65}

    add_part(
        parts,
        "ScarfTail1",
        bm_box((-0.15, 0.25, 0.96), (0.14, 0.032, 0.48), rot=(-0.44, -0.35, 0.22), bevel=0.010),
        mats["scarf_red"],
        scarf_tail_w,
    )
    add_part(
        parts,
        "ScarfTail2",
        bm_box((-0.04, 0.23, 0.90), (0.11, 0.028, 0.42), rot=(-0.38, -0.18, 0.12), bevel=0.008),
        mats["scarf_red"],
        scarf_tail_w,
    )

    # =========================================================================
    # 4. UTILITY BELT, SCROLL, DSE CALCULATOR, POTION FLASK & SPLIT COAT-TAILS
    # =========================================================================
    # Crimson sash under belt
    add_part(parts, "RedSash", bm_torus((0, 0.0, 0.605), 0.195, 0.038, 20, 8, scale=(1.05, 0.88, 1.0)), mats["scarf_red"], "hips")
    # Dark brown leather utility belt
    add_part(parts, "Belt", bm_torus((0, 0.0, 0.635), 0.205, 0.036, 20, 8, scale=(1.06, 0.90, 1.15)), mats["leather_dark"], "hips")
    # Brass compass belt buckle
    add_part(parts, "BeltBuckle", bm_box((0, -0.205, 0.635), (0.095, 0.030, 0.075), bevel=0.008), mats["gold"], "hips")
    add_part(parts, "BeltBuckleIn", bm_box((0, -0.218, 0.635), (0.048, 0.014, 0.040)), mats["leather_dark"], "hips")

    # Rolled Parchment Math Scroll on right hip (-X, front-side)
    add_part(parts, "MathScroll", bm_cone((-0.215, -0.145, 0.50), 0.056, 0.056, 0.34, segs=14, rot=(0.25, -0.45, 0.30)), mats["parchment"], "hips")
    add_part(parts, "ScrollStrap", bm_torus((-0.215, -0.145, 0.50), 0.058, 0.012, 14, 6, rot=(0.25, -0.45, 0.30)), mats["leather_dark"], "hips")

    # Mini DSE Scientific Calculator hanging at front-left waist (+X, -Y)
    add_part(parts, "CalcBody", bm_box((0.125, -0.215, 0.48), (0.092, 0.026, 0.145), rot=(0.08, 0.04, -0.18), bevel=0.006), mats["calc_body"], "hips")
    add_part(parts, "CalcFrame", bm_box((0.125, -0.220, 0.48), (0.084, 0.020, 0.136), rot=(0.08, 0.04, -0.18)), mats["silver"], "hips")
    add_part(parts, "CalcLCD", bm_box((0.125, -0.229, 0.52), (0.068, 0.008, 0.032), rot=(0.08, 0.04, -0.18)), mats["calc_lcd"], "hips")
    # Tiny calculator button rows
    for row in range(3):
        add_part(
            parts,
            f"CalcBtns_{row}",
            bm_box((0.125, -0.228, 0.482 - row * 0.024), (0.064, 0.008, 0.014), rot=(0.08, 0.04, -0.18)),
            mats["calc_body"],
            "hips",
        )

    # Glowing Cyan Math Potion Flask on left hip (+X)
    add_part(parts, "PotionBody", bm_sphere((0.255, -0.055, 0.485), (0.072, 0.072, 0.074), segs=14, rings=10), mats["potion_glow"], "hips")
    add_part(parts, "PotionNeck", bm_cone((0.255, -0.055, 0.568), 0.026, 0.022, 0.045, segs=10), mats["silver"], "hips")
    add_part(parts, "PotionCork", bm_cone((0.255, -0.055, 0.598), 0.020, 0.024, 0.030, segs=10), mats["parchment"], "hips")
    add_part(parts, "PotionBand", bm_torus((0.255, -0.055, 0.485), 0.074, 0.011, 14, 6, rot=(0.2, 0.2, 0)), mats["leather"], "hips")

    # Split Navy Coat-Tails with Teal Bottom Trim (left, right, back panels weighted cleanly to hips/upperlegs)
    def coattail_w(side_bone):
        def _w(co):
            if co.z >= 0.52:
                return {"hips": 0.9, side_bone: 0.1}
            t = max(0.0, min(1.0, (0.52 - co.z) / 0.24))
            return {"hips": 1.0 - 0.55 * t, side_bone: 0.55 * t}
        return _w

    for sgn, bname in ((-1, "upperleg.r"), (1, "upperleg.l")):
        add_part(
            parts,
            f"CoatFlap_{sgn}",
            bm_box((sgn * 0.215, 0.02, 0.415), (0.055, 0.29, 0.37), rot=(0, -sgn * 0.18, sgn * 0.14), bevel=0.008),
            mats["coat_navy"],
            coattail_w(bname),
        )
        add_part(
            parts,
            f"CoatFlapTrim_{sgn}",
            bm_box((sgn * 0.248, 0.02, 0.245), (0.058, 0.295, 0.048), rot=(0, -sgn * 0.18, sgn * 0.14), bevel=0.005),
            mats["coat_teal"],
            coattail_w(bname),
        )
    # Back coat panel
    add_part(parts, "CoatBack", bm_box((0.0, 0.185, 0.425), (0.34, 0.052, 0.36), rot=(-0.18, 0, 0), bevel=0.008), mats["coat_navy"], "hips")
    add_part(parts, "CoatBackTrim", bm_box((0.0, 0.218, 0.255), (0.345, 0.055, 0.048), rot=(-0.18, 0, 0), bevel=0.005), mats["coat_teal"], "hips")

    # =========================================================================
    # 5. GEOMETRIC PROTRACTOR / ASTROLABE BACK DISC (chest bone, upper-left back)
    # =========================================================================
    disc_center = Vector((0.20, 0.255, 1.05))
    disc_rot = (math.radians(82), math.radians(-14), math.radians(-16))
    disc_normal = (Euler(disc_rot, "XYZ").to_matrix() @ Vector((0, 0, 1))).normalized()
    add_part(parts, "BackDiscFace", bm_cone(disc_center, 0.30, 0.30, 0.034, segs=28, rot=disc_rot), mats["disc_face"], "chest")
    add_part(parts, "BackDiscRim", bm_torus(disc_center, 0.305, 0.020, 28, 10, rot=disc_rot), mats["silver"], "chest")
    # Glowing cyan coordinate axes & inner circle flush on BOTH sides of the back disc (so 3rd-person camera sees the grid!)
    for side_idx, sgn_f in enumerate((1.0, -1.0)):
        face_off = disc_normal * (0.020 * sgn_f)
        add_part(parts, f"BackDiscRing_{side_idx}", bm_torus(disc_center + face_off, 0.19, 0.008, 24, 6, rot=disc_rot), mats["disc_line"], "chest")
        add_part(parts, f"BackDiscAxisX_{side_idx}", bm_box(disc_center + face_off, (0.48, 0.015, 0.010), rot=disc_rot), mats["disc_line"], "chest")
        add_part(parts, f"BackDiscAxisY_{side_idx}", bm_box(disc_center + face_off, (0.015, 0.48, 0.010), rot=disc_rot), mats["disc_line"], "chest")

    # =========================================================================
    # 6. ARMS, ROLLED TEAL CUFFS, BROWN LEATHER BRACERS & GLOVES (T-pose ±X)
    #    upperarm: ±0.212..±0.454, lowerarm: ±0.454..±0.713, hand: ±0.787..±0.899
    # =========================================================================
    for side, sgn in (("l", 1), ("r", -1)):
        ub = f"upperarm.{side}"
        lb = f"lowerarm.{side}"
        wb = f"wrist.{side}"
        hb = f"hand.{side}"
        # Shoulder pad / navy sleeve cap
        add_part(parts, f"Shoulder_{side}", bm_sphere((sgn * 0.235, 0.0, 1.115), (0.098, 0.095, 0.098), segs=14, rings=10), mats["coat_navy"], ub)
        # Upper arm navy sleeve
        add_part(parts, f"UpperSleeve_{side}", bm_capsule((sgn * 0.22, 0, 1.107), (sgn * 0.43, 0.010, 1.107), 0.088, 0.078), mats["coat_navy"], ub)
        # Rolled teal cuff near elbow
        add_part(parts, f"TealCuff_{side}", bm_capsule((sgn * 0.405, 0.008, 1.107), (sgn * 0.475, 0.012, 1.107), 0.092, 0.094), mats["coat_teal"], ub)
        # Cream inner elbow sleeve peeking out
        add_part(parts, f"InnerArm_{side}", bm_capsule((sgn * 0.46, 0.012, 1.107), (sgn * 0.54, 0.008, 1.107), 0.068, 0.064), mats["tunic"], lb)
        # Ornate brown leather forearm bracer
        add_part(parts, f"Bracer_{side}", bm_capsule((sgn * 0.52, 0.008, 1.107), (sgn * 0.725, 0.0, 1.107), 0.074, 0.062), mats["leather"], lb)
        # Gold trim band on bracer
        add_part(parts, f"BracerTrim_{side}", bm_capsule((sgn * 0.535, 0.007, 1.107), (sgn * 0.558, 0.006, 1.107), 0.078, 0.077), mats["gold"], lb)
        # Wrist cuff
        add_part(parts, f"Wrist_{side}", bm_capsule((sgn * 0.715, 0.0, 1.107), (sgn * 0.79, 0.0, 1.107), 0.058, 0.056), mats["leather_dark"], wb)
        # Gloved hand + thumb
        add_part(parts, f"Hand_{side}", bm_sphere((sgn * 0.845, 0.0, 1.102), (0.068, 0.052, 0.044), segs=12, rings=8), mats["leather_dark"], hb)
        add_part(parts, f"Thumb_{side}", bm_capsule((sgn * 0.81, -0.032, 1.095), (sgn * 0.855, -0.068, 1.088), 0.022, 0.016), mats["leather_dark"], hb)

    # =========================================================================
    # 7. CREAM TROUSERS & TALL BROWN ADVENTURE BOOTS WITH TEAL CUFFS
    #    upperleg: ±0.171, Z=0.519..0.292; lowerleg: Z=0.292..0.145; foot: Z=0.145..0.026
    # =========================================================================
    # Pelvis / trousers top
    add_part(parts, "Pelvis", bm_sphere((0, 0.0, 0.53), (0.20, 0.165, 0.125), segs=16, rings=10), mats["pants"], "hips")

    for side, sgn in (("l", 1), ("r", -1)):
        lx = sgn * 0.171
        ul = f"upperleg.{side}"
        ll = f"lowerleg.{side}"
        ft = f"foot.{side}"
        to = f"toes.{side}"
        # Cream trouser thigh
        add_part(parts, f"Thigh_{side}", bm_capsule((lx, 0.0, 0.535), (lx, -0.008, 0.285), 0.102, 0.088), mats["pants"], ul)
        # Teal boot knee cuff
        add_part(parts, f"BootCuff_{side}", bm_capsule((lx, -0.005, 0.315), (lx, 0.005, 0.245), 0.098, 0.094), mats["coat_teal"], ll)
        # Tall brown leather boot shaft
        add_part(parts, f"BootShin_{side}", bm_capsule((lx, 0.004, 0.255), (lx, 0.015, 0.115), 0.088, 0.078), mats["leather"], ll)
        # Ankle strap + brass buckle
        add_part(parts, f"BootStrap_{side}", bm_capsule((lx, 0.012, 0.155), (lx, 0.014, 0.125), 0.085, 0.084), mats["leather_dark"], ll)
        add_part(parts, f"BootBuckle_{side}", bm_box((lx + sgn * 0.078, -0.005, 0.140), (0.022, 0.032, 0.028)), mats["gold"], ll)
        # Boot foot & toe grounded right at Z = 0.0
        add_part(parts, f"BootHeel_{side}", bm_box((lx, 0.005, 0.058), (0.142, 0.150, 0.116), bevel=0.024), mats["leather"], ft)
        add_part(parts, f"BootToe_{side}", bm_sphere((lx, -0.115, 0.052), (0.072, 0.105, 0.052), segs=12, rings=8), mats["leather"], to)
        add_part(parts, f"BootSole_{side}", bm_box((lx, -0.055, 0.016), (0.148, 0.275, 0.032), bevel=0.008), mats["leather_dark"], ft)

    # =========================================================================
    # 8. JOIN ALL PARTS INTO ONE CLEAN SKINNED MESH & BIND TO Rig_Medium
    # =========================================================================
    bpy.ops.object.select_all(action="DESELECT")
    for obj in parts:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    hero_mesh = bpy.context.view_layer.objects.active
    hero_mesh.name = "Simon_Hero_Mesh"

    # Normalize vertex weights so every vertex sums cleanly to 1.0
    bpy.ops.object.vertex_group_normalize_all(group_select_mode="ALL", lock_active=False)

    # Generate uniform cube-projected UVs so procedural PBR maps tile seamlessly across all parts
    bpy.ops.object.select_all(action="DESELECT")
    hero_mesh.select_set(True)
    bpy.context.view_layer.objects.active = hero_mesh
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.cube_project(cube_size=0.45)
    bpy.ops.object.mode_set(mode="OBJECT")

    # Parent to Rig_Medium & add Armature modifier
    hero_mesh.parent = arm
    mod = hero_mesh.modifiers.new(name="Armature", type="ARMATURE")
    mod.object = arm

    # =========================================================================
    # 9. EXPORT GLB
    # =========================================================================
    bpy.ops.object.select_all(action="DESELECT")
    arm.select_set(True)
    hero_mesh.select_set(True)
    bpy.context.view_layer.objects.active = arm

    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_skins=True,
        export_materials="EXPORT",
        export_animations=False,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"EXPORTED: {OUT_GLB} ({size_kb:.1f} KB, verts={len(hero_mesh.data.vertices)}, polys={len(hero_mesh.data.polygons)})")

    # =========================================================================
    # 10. RENDER FRONT + 3/4 + BACK PREVIEW SHEET FOR VISUAL VERIFICATION
    # =========================================================================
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
        scene.render.film_transparent = False
        scene.world = bpy.data.worlds.new("PreviewWorld")
        scene.world.color = (0.12, 0.16, 0.24)

        # Duplicate hero twice (left: 3/4 front, center: straight front, right: back view)
        def make_turntable_copy(offset_x, rot_z):
            dup = hero_mesh.copy()
            dup.data = hero_mesh.data
            dup.modifiers.clear()
            dup.parent = None
            dup.location = (offset_x, 0.0, 0.0)
            dup.rotation_euler = (0.0, 0.0, rot_z)
            bpy.context.collection.objects.link(dup)
            return dup

        # Center stays at x=0 facing -Y (front), left at x=-1.35 turned 3/4, right at x=+1.35 facing back (+Y)
        make_turntable_copy(-1.45, math.radians(-35))
        make_turntable_copy(1.45, math.radians(155))

        cam_data = bpy.data.cameras.new("PreviewCam")
        cam_data.lens = 45
        cam = bpy.data.objects.new("PreviewCam", cam_data)
        bpy.context.collection.objects.link(cam)
        cam.location = (0.0, -5.2, 1.15)
        direction = Vector((0.0, 0.0, 0.96)) - cam.location
        cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.camera = cam

        os.makedirs(os.path.dirname(PREVIEW_PNG), exist_ok=True)
        scene.render.filepath = PREVIEW_PNG
        bpy.ops.render.render(write_still=True)
        print(f"PREVIEW RENDERED: {PREVIEW_PNG}")
    except Exception as exc:
        print(f"PREVIEW WARNING (non-fatal): {exc}")


if __name__ == "__main__":
    build_simon_hero()
