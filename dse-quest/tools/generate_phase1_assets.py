"""
Generate Phase 1 Zelda-inspired Environment Landmarks for DSE Quest in Blender 5.3+:
  1. Ruins_OasisPalace.glb    - Stepped Gerudo-style Sun Temple with twin waterfall towers
  2. Ruins_PalmTree.glb       - Lush curved desert oasis palm tree
  3. Ruins_MarketTent.glb     - Colorful bazaar cloth awning stall with sandstone base
  4. Ruins_MushroomRock.glb   - Iconic desert mushroom sandstone pillar with hanging banners
  5. Skyline_MountainRing.glb - Low-poly 360-degree distant mountain horizon ring

Run:
  blender --background --factory-startup --python dse-quest/tools/generate_phase1_assets.py
"""

import math
import os
import random
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DSE_QUEST_DIR = os.path.dirname(SCRIPT_DIR)
OUT_DIR = os.path.join(DSE_QUEST_DIR, "models", "env", "landmarks")
PREVIEW_PNG = r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\phase1_assets_preview.png"
os.makedirs(OUT_DIR, exist_ok=True)


def _s2l(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb_to_linear(col):
    if len(col) == 4:
        return (_s2l(col[0]), _s2l(col[1]), _s2l(col[2]), col[3])
    return (_s2l(col[0]), _s2l(col[1]), _s2l(col[2]), 1.0)


def make_mat(name, color, roughness=0.75, metallic=0.0, emission=None, emission_strength=0.0):
    lin_col = srgb_to_linear(color)
    mat = bpy.data.materials.new(name=name)
    mat.diffuse_color = lin_col
    bsdf = mat.node_tree.nodes.get("Principled BSDF") if mat.use_nodes else None
    if bsdf is None:
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = lin_col
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if emission is not None and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = srgb_to_linear(emission)
            if "Emission Strength" in bsdf.inputs:
                bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_bm(parts, name, bm, mat, smooth=False):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for p in mesh.polygons:
            p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    parts.append(obj)
    return obj


def bm_box(center, size, rot=(0, 0, 0), bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*size, 1.0))
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect="EDGES")
    return bm


def bm_cone(center, r1, r2, depth, segs=12, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_sphere(center, scale, segs=14, rings=10, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ Matrix.Diagonal((*scale, 1.0))
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def join_and_export(parts, name, out_filename):
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = name

    # Ground min Z exactly at 0
    min_z = min((obj.matrix_world @ v.co).z for v in obj.data.vertices)
    if abs(min_z) > 1e-4:
        for v in obj.data.vertices:
            v.co.z -= min_z
        obj.data.update()

    out_path = os.path.join(OUT_DIR, out_filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_materials="EXPORT",
        export_animations=False,
    )
    kb = os.path.getsize(out_path) / 1024.0
    print(f"EXPORTED: {out_filename} ({kb:.1f} KB, verts={len(obj.data.vertices)}, polys={len(obj.data.polygons)})")
    return out_path


# ---------------------------------------------------------------------------
# 1. Ruins_OasisPalace.glb (Stepped Gerudo Sun Temple + Twin Waterfall Towers)
# ---------------------------------------------------------------------------
def build_oasis_palace():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sand_main = make_mat("SandstoneMain", (0.76, 0.61, 0.40, 1.0), roughness=0.86)
    sand_dark = make_mat("SandstoneTrim", (0.58, 0.44, 0.28, 1.0), roughness=0.88)
    sand_light = make_mat("SandstoneLight", (0.84, 0.71, 0.50, 1.0), roughness=0.82)
    teal_tile = make_mat("AquaTile", (0.12, 0.66, 0.68, 1.0), roughness=0.42)
    gold_crest = make_mat("GoldCrest", (0.88, 0.68, 0.22, 1.0), roughness=0.28, metallic=0.82)
    banner_red = make_mat("BannerRed", (0.76, 0.22, 0.20, 1.0), roughness=0.78)
    parts = []

    # Wide stepped sandstone foundation terrace
    add_bm(parts, "BaseTerrace1", bm_box((0, 0.5, 0.6), (14.5, 8.0, 1.2), bevel=0.06), sand_main)
    add_bm(parts, "BaseTerrace2", bm_box((0, 1.4, 1.8), (11.6, 6.2, 1.2), bevel=0.06), sand_light)
    # Broad central stone staircase facing -Y
    for i in range(6):
        add_bm(parts, f"Step_{i}", bm_box((0, -3.9 + i * 0.48, 0.18 + i * 0.36), (4.6, 0.65, 0.38)), sand_light)
    # Flanking turquoise aqueduct stair rails
    for sgn in (-1, 1):
        add_bm(parts, f"RailWall_{sgn}", bm_box((sgn * 2.65, -2.6, 1.2), (0.65, 3.2, 2.2), rot=(0.35, 0, 0)), sand_dark)
        add_bm(parts, f"RailAqua_{sgn}", bm_box((sgn * 2.65, -2.65, 1.38), (0.34, 3.1, 0.14), rot=(0.35, 0, 0)), teal_tile)

    # Upper Palace Sanctuary Hall with 3 arched niches
    add_bm(parts, "MainHall", bm_box((0, 2.2, 4.2), (8.4, 4.4, 3.8), bevel=0.08), sand_main)
    add_bm(parts, "HallCornice", bm_box((0, 2.2, 6.25), (9.0, 4.9, 0.45), bevel=0.05), sand_light)
    add_bm(parts, "HallTealBand", bm_box((0, 2.2, 5.85), (8.65, 4.65, 0.22)), teal_tile)
    # Front sanctuary pillars
    for px in (-3.2, -1.3, 1.3, 3.2):
        add_bm(parts, f"Pillar_{px}", bm_cone((px, -0.15, 4.1), 0.34, 0.28, 3.6, segs=10), sand_light)
        add_bm(parts, f"Cap_{px}", bm_box((px, -0.15, 5.95), (0.82, 0.82, 0.32)), sand_dark)
    # Dark recessed portal archway
    add_bm(parts, "Portal", bm_box((0, 0.05, 3.65), (2.1, 0.35, 2.7)), sand_dark)
    add_bm(parts, "PortalArch", bm_cone((0, 0.05, 5.0), 1.05, 1.05, 0.36, segs=14, rot=(math.pi / 2, 0, 0)), sand_dark)

    # Monumental Sun-Compass Crown Statue on top of Palace
    add_bm(parts, "CrownBase", bm_box((0, 2.0, 7.1), (3.8, 2.6, 1.3), bevel=0.06), sand_main)
    add_bm(parts, "SunRing", bm_cone((0, 1.7, 8.9), 1.35, 1.35, 0.34, segs=18, rot=(math.pi / 2, 0, 0)), gold_crest, smooth=True)
    add_bm(parts, "SunCore", bm_sphere((0, 1.7, 8.9), (0.65, 0.38, 0.65), segs=12, rings=8), teal_tile, smooth=True)

    # Twin Flanking Waterfall Watchtowers (inspired by Gerudo Town twin towers!)
    for sgn in (-1, 1):
        tx = sgn * 6.2
        add_bm(parts, f"TowerBase_{sgn}", bm_box((tx, 1.6, 3.8), (2.7, 2.7, 7.6), bevel=0.08), sand_main)
        add_bm(parts, f"TowerTop_{sgn}", bm_box((tx, 1.6, 8.1), (3.3, 3.3, 1.2), bevel=0.08), sand_light)
        add_bm(parts, f"TowerPool_{sgn}", bm_box((tx, 1.6, 8.72), (2.6, 2.6, 0.14)), teal_tile)
        # Waterfall spout channel facing -Y
        add_bm(parts, f"Spout_{sgn}", bm_box((tx, 0.1, 7.8), (0.85, 0.9, 0.35)), sand_dark)
        # Hanging red tapestry banner on outer tower wall
        add_bm(parts, f"TowerBanner_{sgn}", bm_box((tx, 0.22, 4.6), (1.05, 0.08, 3.0)), banner_red)
        add_bm(parts, f"BannerTrim_{sgn}", bm_box((tx, 0.20, 3.15), (1.12, 0.10, 0.22)), gold_crest)

    join_and_export(parts, "Ruins_OasisPalace", "Ruins_OasisPalace.glb")


# ---------------------------------------------------------------------------
# 2. Ruins_PalmTree.glb (Lush Curved Desert Oasis Palm Tree)
# ---------------------------------------------------------------------------
def build_palm_tree():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    trunk_mat = make_mat("PalmTrunk", (0.48, 0.34, 0.20, 1.0), roughness=0.90)
    trunk_ring = make_mat("PalmRing", (0.38, 0.26, 0.15, 1.0), roughness=0.92)
    leaf_main = make_mat("PalmLeaf", (0.14, 0.46, 0.20, 1.0), roughness=0.68)
    leaf_light = make_mat("PalmLeafSun", (0.24, 0.58, 0.24, 1.0), roughness=0.64)
    coco_mat = make_mat("Coconut", (0.34, 0.21, 0.11, 1.0), roughness=0.78)
    parts = []

    # Segmented gently curving trunk
    segs = 7
    prev = Vector((0, 0, 0))
    for i in range(segs):
        t = (i + 1) / segs
        nx = math.sin(t * 1.15) * 0.48
        ny = math.cos(t * 0.8) * 0.12 - 0.12
        nz = t * 5.6
        nxt = Vector((nx, ny, nz))
        mid = (prev + nxt) * 0.5
        diff = nxt - prev
        q = Vector((0, 0, 1)).rotation_difference(diff.normalized())
        r1 = 0.32 * (1.0 - (i / segs) * 0.42)
        r2 = 0.32 * (1.0 - ((i + 1) / segs) * 0.42)
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=8, radius1=r1, radius2=r2, depth=diff.length * 1.08)
        bmesh.ops.transform(bm, matrix=Matrix.Translation(mid) @ q.to_matrix().to_4x4(), verts=bm.verts)
        add_bm(parts, f"Trunk_{i}", bm, trunk_mat if i % 2 == 0 else trunk_ring, smooth=False)
        prev = nxt

    crown = prev
    # Coconuts nestled under fronds
    for k in range(4):
        ang = (k / 4) * math.tau + 0.4
        add_bm(parts, f"Coco_{k}", bm_sphere(crown + Vector((math.cos(ang) * 0.22, math.sin(ang) * 0.22, -0.18)), (0.15, 0.15, 0.18), segs=8, rings=6), coco_mat, smooth=True)

    # 11 arching lush palm fronds (2 tiers)
    for tier, (count, lift, length, width, mat_use) in enumerate([
        (6, 0.25, 2.55, 0.56, leaf_main),
        (5, 0.68, 2.05, 0.46, leaf_light),
    ]):
        for i in range(count):
            ang = (i / count) * math.tau + tier * 0.52
            bm = bmesh.new()
            n_seg = 4
            ring_verts = []
            for s in range(n_seg + 1):
                u = s / n_seg
                dist = u * length
                arch_z = math.sin(u * math.pi * 0.78) * 0.62 - u * u * 0.85 + u * lift
                w = math.sin(max(0.08, min(0.95, u)) * math.pi) * width
                droop = -w * 0.28
                v_l = bm.verts.new((dist, -w, arch_z + droop))
                v_m = bm.verts.new((dist, 0.0, arch_z + 0.06))
                v_r = bm.verts.new((dist, w, arch_z + droop))
                ring_verts.append((v_l, v_m, v_r))
            for s in range(n_seg):
                a0, a1, a2 = ring_verts[s]
                b0, b1, b2 = ring_verts[s + 1]
                bm.faces.new((a0, b0, b1, a1))
                bm.faces.new((a1, b1, b2, a2))
            rot_m = Matrix.Translation(crown) @ Euler((0, 0, ang), "XYZ").to_matrix().to_4x4()
            bmesh.ops.transform(bm, matrix=rot_m, verts=bm.verts)
            add_bm(parts, f"Frond_{tier}_{i}", bm, mat_use, smooth=True)

    join_and_export(parts, "Ruins_PalmTree", "Ruins_PalmTree.glb")


# ---------------------------------------------------------------------------
# 3. Ruins_MarketTent.glb (Colorful Gerudo Bazaar Awning Stall)
# ---------------------------------------------------------------------------
def build_market_tent():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sand = make_mat("TentSand", (0.74, 0.59, 0.39, 1.0), roughness=0.86)
    wood = make_mat("TentWood", (0.42, 0.26, 0.14, 1.0), roughness=0.84)
    cloth_red = make_mat("TentCrimson", (0.70, 0.16, 0.18, 1.0), roughness=0.76)
    cloth_teal = make_mat("TentTeal", (0.09, 0.48, 0.52, 1.0), roughness=0.74)
    cloth_cream = make_mat("TentCream", (0.86, 0.78, 0.62, 1.0), roughness=0.78)
    gold = make_mat("TentGold", (0.88, 0.68, 0.22, 1.0), roughness=0.30, metallic=0.80)
    parts = []

    # Sandstone bazaar counter & rug
    add_bm(parts, "Counter", bm_box((0, 0.45, 0.52), (3.4, 1.15, 1.04), bevel=0.05), sand)
    add_bm(parts, "Rug", bm_box((0, -0.55, 0.03), (3.2, 1.4, 0.05)), cloth_teal)
    # 4 wooden posts
    for sx in (-1.65, 1.65):
        for sy, h in ((-1.05, 2.55), (1.05, 3.05)):
            add_bm(parts, f"Post_{sx}_{sy}", bm_cone((sx, sy, h * 0.5), 0.09, 0.075, h, segs=8), wood)
    # Sloped striped cloth awning canopy (5 alternating stripes)
    for i in range(5):
        cx = -1.44 + i * 0.72
        m = cloth_red if i % 2 == 0 else cloth_cream
        add_bm(parts, f"Stripe_{i}", bm_box((cx, 0.0, 2.82), (0.74, 2.65, 0.09), rot=(0.22, 0, 0)), m)
    # Decorative teal front valance & gold finials
    add_bm(parts, "Valance", bm_box((0, -1.28, 2.42), (3.65, 0.08, 0.28)), cloth_teal)
    for sx in (-1.65, 1.65):
        add_bm(parts, f"Finial_{sx}", bm_sphere((sx, -1.05, 2.68), (0.14, 0.14, 0.18), segs=10, rings=8), gold, smooth=True)
    # Display ceramic pots on counter
    for idx, (px, col) in enumerate(((-0.9, cloth_teal), (-0.35, cloth_red), (0.85, gold))):
        add_bm(parts, f"Pot_{idx}", bm_sphere((px, 0.35, 1.24), (0.22, 0.22, 0.26), segs=10, rings=8), col, smooth=True)

    join_and_export(parts, "Ruins_MarketTent", "Ruins_MarketTent.glb")


# ---------------------------------------------------------------------------
# 4. Ruins_MushroomRock.glb (Iconic Desert Sandstone Pillar + Hanging Banners)
# ---------------------------------------------------------------------------
def build_mushroom_rock():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rock_a = make_mat("RockWarm", (0.68, 0.52, 0.34, 1.0), roughness=0.90)
    rock_b = make_mat("RockCap", (0.77, 0.62, 0.42, 1.0), roughness=0.88)
    banner_a = make_mat("FlagCream", (0.86, 0.79, 0.64, 1.0), roughness=0.78)
    banner_b = make_mat("FlagTeal", (0.14, 0.56, 0.58, 1.0), roughness=0.76)
    banner_c = make_mat("FlagRust", (0.74, 0.28, 0.22, 1.0), roughness=0.78)
    parts = []

    # Tapered sandstone base & stem
    add_bm(parts, "BaseMound", bm_cone((0, 0, 1.1), 2.35, 1.45, 2.2, segs=9), rock_a)
    add_bm(parts, "Stem", bm_cone((0, 0, 3.0), 1.35, 1.05, 2.4, segs=8), rock_a)
    # Sculpted overhanging mushroom rock cap
    bm_cap = bm_sphere((0, 0, 4.95), (2.55, 2.15, 1.25), segs=12, rings=8)
    rng = random.Random(42)
    for v in bm_cap.verts:
        v.co.x += (rng.random() - 0.5) * 0.22
        v.co.y += (rng.random() - 0.5) * 0.22
        if v.co.z < 4.5:
            v.co.z = 4.35 + (v.co.z - 4.35) * 0.45
    add_bm(parts, "Cap", bm_cap, rock_b)

    # 3 hanging cloth banners under the mushroom overhang
    add_bm(parts, "FlagMain", bm_box((0.0, -1.65, 3.15), (1.35, 0.06, 1.75), rot=(0.06, 0, 0)), banner_a)
    add_bm(parts, "FlagLeft", bm_box((-1.35, -1.25, 3.25), (0.78, 0.06, 1.45), rot=(0.05, 0, 0.35)), banner_b)
    add_bm(parts, "FlagRight", bm_box((1.35, -1.25, 3.30), (0.78, 0.06, 1.38), rot=(0.05, 0, -0.35)), banner_c)

    join_and_export(parts, "Ruins_MushroomRock", "Ruins_MushroomRock.glb")


# ---------------------------------------------------------------------------
# 5. Skyline_MountainRing.glb (Low-poly 360-degree Distant Horizon Mountain Ring)
# ---------------------------------------------------------------------------
def build_skyline_ring():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mtn_mat = make_mat("SkylineMountain", (0.94, 0.96, 0.98, 1.0), roughness=0.95)
    parts = []

    rng = random.Random(2026)
    bm = bmesh.new()
    segs = 72
    inner_r = 112.0
    ridge_r = 136.0
    outer_r = 162.0

    ring_in = []
    ring_mid = []
    ring_out = []
    for i in range(segs):
        ang = (i / segs) * math.tau
        ca, sa = math.cos(ang), math.sin(ang)
        h = (
            18.0
            + math.sin(ang * 5.0 + 0.4) * 9.5
            + math.cos(ang * 9.0 - 0.8) * 6.5
            + math.sin(ang * 17.0) * 3.8
            + rng.uniform(-1.8, 2.8)
        )
        h = max(8.5, h)
        if abs(ang - 1.1) < 0.25 or abs(ang - 4.2) < 0.25:
            h += 11.0
        ring_in.append(bm.verts.new((ca * inner_r, sa * inner_r, -3.0)))
        ring_mid.append(bm.verts.new((ca * ridge_r, sa * ridge_r, h)))
        ring_out.append(bm.verts.new((ca * outer_r, sa * outer_r, -4.0)))

    for i in range(segs):
        inext = (i + 1) % segs
        bm.faces.new((ring_in[i], ring_in[inext], ring_mid[inext], ring_mid[i]))
        bm.faces.new((ring_mid[i], ring_mid[inext], ring_out[inext], ring_out[i]))

    add_bm(parts, "SkylineRing", bm, mtn_mat, smooth=False)
    join_and_export(parts, "Skyline_MountainRing", "Skyline_MountainRing.glb")


def render_preview_sheet():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 640
    scene.world = bpy.data.worlds.new("W")
    scene.world.color = (0.16, 0.26, 0.30)

    items = [
        ("Ruins_OasisPalace.glb", -4.2, 2.6),
        ("Ruins_PalmTree.glb", -1.2, 2.4),
        ("Ruins_MarketTent.glb", 1.5, 1.8),
        ("Ruins_MushroomRock.glb", 4.2, 2.3),
    ]
    for fn, gx, target_h in items:
        fp = os.path.join(OUT_DIR, fn)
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
        zs = [(obj.matrix_world @ Vector(c)).z for c in obj.bound_box]
        h = max(0.01, max(zs) - min(zs))
        s = target_h / h
        obj.scale = (s, s, s)
        obj.location = (gx, 0.0, -min(zs) * s)
        obj.rotation_euler = (0.0, 0.0, math.radians(-18))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = 11.8
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -14.0, 1.5)
    cam.rotation_euler = (math.radians(86), 0.0, 0.0)
    scene.camera = cam

    os.makedirs(os.path.dirname(PREVIEW_PNG), exist_ok=True)
    scene.render.filepath = PREVIEW_PNG
    bpy.ops.render.render(write_still=True)
    print("PREVIEW RENDERED:", PREVIEW_PNG)


if __name__ == "__main__":
    build_oasis_palace()
    build_palm_tree()
    build_market_tent()
    build_mushroom_rock()
    build_skyline_ring()
    render_preview_sheet()
