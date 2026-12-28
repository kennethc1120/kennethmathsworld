"""
Generate Phase 2 & Phase 3 Zelda-inspired Environment Landmarks for DSE Quest in Blender 5.3+:
  Phase 2 (Zone 3 — Trigonometry Peaks):
    1. Snow_Pine.glb              - Layered blue-green alpine spruce with thick snow caps
    2. Snow_WatchTower.glb        - Tall polar observation tower with beacon crystal
    3. Snow_ExposedCliff.glb      - Dark slate-blue alpine rock outcrop with snow shelf
  Phase 3 (Zone 4 — Probability Volcano & Zone 5 — 5** Citadel):
    4. Volcano_RuinedGate.glb     - Wide open obsidian ruined Gothic archway with magma seams
    5. Volcano_AltarSpire.glb     - Jagged obsidian volcanic spire with glowing lava rings
    6. Citadel_CathedralRuins.glb - Symmetric Gothic ruined cathedral (Temple of Time inspired)
    7. Citadel_BridgeArch.glb     - Overhead weathered Gothic bridge arch (wide open span)

Run:
  blender --background --factory-startup --python dse-quest/tools/generate_phase2_3_assets.py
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
PREVIEW_PNG = r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\phase2_3_assets_preview.png"
os.makedirs(OUT_DIR, exist_ok=True)


def _s2l(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb_to_linear(col):
    if len(col) == 4:
        return (_s2l(col[0]), _s2l(col[1]), _s2l(col[2]), col[3])
    return (_s2l(col[0]), _s2l(col[1]), _s2l(col[2]), 1.0)


def make_mat(name, color, roughness=0.78, metallic=0.0, emission=None, emission_strength=0.0):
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


def bm_cone(center, r1, r2, depth, segs=10, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    mat = Matrix.Translation(center) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
    return bm


def bm_sphere(center, scale, segs=12, rings=8, rot=(0, 0, 0)):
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
# 1. Snow_Pine.glb (Cold-Teal Spruce with Thick Snow Caps)
# ---------------------------------------------------------------------------
def build_snow_pine():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bark = make_mat("BarkDark", (0.24, 0.17, 0.14, 1.0), roughness=0.92)
    needle = make_mat("SpruceBlueGreen", (0.11, 0.27, 0.29, 1.0), roughness=0.82)
    snow = make_mat("SnowCap", (0.88, 0.93, 0.98, 1.0), roughness=0.72)
    parts = []

    add_bm(parts, "Trunk", bm_cone((0, 0, 1.15), 0.34, 0.22, 2.3, segs=8), bark)
    tiers = [
        (2.4, 2.05, 0.55, 1.85),
        (3.55, 1.65, 0.42, 1.65),
        (4.6, 1.25, 0.30, 1.45),
        (5.55, 0.85, 0.10, 1.25),
    ]
    for i, (z, r1, r2, h) in enumerate(tiers):
        rot = (0, 0, i * 0.45)
        add_bm(parts, f"Foliage_{i}", bm_cone((0, 0, z), r1, r2, h, segs=7, rot=rot), needle)
        add_bm(parts, f"Snow_{i}", bm_cone((0, 0, z + h * 0.14), r1 * 0.92, max(0.06, r2 * 0.95), h * 0.78, segs=7, rot=rot), snow)

    join_and_export(parts, "Snow_Pine", "Snow_Pine.glb")


# ---------------------------------------------------------------------------
# 2. Snow_WatchTower.glb (Alpine Observation Tower with Beacon Crystal)
# ---------------------------------------------------------------------------
def build_snow_watchtower():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    stone = make_mat("TowerStone", (0.34, 0.42, 0.54, 1.0), roughness=0.86)
    timber = make_mat("TowerTimber", (0.28, 0.21, 0.18, 1.0), roughness=0.88)
    metal = make_mat("TowerMetal", (0.58, 0.68, 0.78, 1.0), roughness=0.35, metallic=0.72)
    snow = make_mat("TowerSnow", (0.88, 0.94, 0.99, 1.0), roughness=0.72)
    beacon = make_mat("BeaconCyan", (0.36, 0.90, 1.0, 1.0), roughness=0.18, emission=(0.24, 0.82, 1.0, 1.0), emission_strength=2.2)
    parts = []

    add_bm(parts, "BasePedestal", bm_cone((0, 0, 1.3), 2.55, 1.85, 2.6, segs=8), stone)
    add_bm(parts, "BaseSnow", bm_cone((0, 0, 2.65), 1.95, 1.75, 0.35, segs=8), snow)
    # 4 tapered corner lattice pillars
    for sx in (-1, 1):
        for sy in (-1, 1):
            add_bm(parts, f"Leg_{sx}_{sy}", bm_box((sx * 0.92, sy * 0.92, 6.8), (0.34, 0.34, 8.8), rot=(sy * 0.04, -sx * 0.04, 0)), timber)
    # Horizontal ring braces
    for bz, bw in ((4.8, 2.25), (7.6, 2.05), (10.2, 1.95)):
        add_bm(parts, f"Brace_{bz}", bm_box((0, 0, bz), (bw, bw, 0.28)), metal)
    # Flared lookout deck + snow-capped roof
    add_bm(parts, "Deck", bm_cone((0, 0, 11.4), 1.8, 2.65, 1.15, segs=8), stone)
    add_bm(parts, "DeckRail", bm_cone((0, 0, 12.15), 2.7, 2.8, 0.45, segs=8), metal)
    for sx in (-1.45, 1.45):
        for sy in (-1.45, 1.45):
            add_bm(parts, f"TopPost_{sx}_{sy}", bm_box((sx, sy, 13.7), (0.24, 0.24, 2.8)), timber)
    add_bm(parts, "Roof", bm_cone((0, 0, 15.6), 3.15, 0.28, 2.2, segs=8), stone)
    add_bm(parts, "RoofSnow", bm_cone((0, 0, 15.95), 2.95, 0.22, 1.65, segs=8), snow)
    # Glowing Sheikah-inspired crystal beacon
    add_bm(parts, "BeaconCore", bm_sphere((0, 0, 13.45), (0.68, 0.68, 1.05), segs=10, rings=8), beacon, smooth=True)
    add_bm(parts, "Spire", bm_cone((0, 0, 17.6), 0.14, 0.03, 2.2, segs=6), metal)

    join_and_export(parts, "Snow_WatchTower", "Snow_WatchTower.glb")


# ---------------------------------------------------------------------------
# 3. Snow_ExposedCliff.glb (Dark Slate-Blue Alpine Cliff + Snow Shelf)
# ---------------------------------------------------------------------------
def build_snow_cliff():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rock = make_mat("CliffSlate", (0.26, 0.34, 0.46, 1.0), roughness=0.90)
    snow = make_mat("CliffSnow", (0.90, 0.94, 0.99, 1.0), roughness=0.72)
    parts = []

    rng = random.Random(77)
    bm_r = bm_cone((0, 0, 2.1), 3.4, 2.25, 4.2, segs=9)
    for v in bm_r.verts:
        v.co.x += (rng.random() - 0.5) * 0.65
        v.co.y += (rng.random() - 0.5) * 0.55
    add_bm(parts, "RockMass", bm_r, rock)

    bm_s = bm_cone((0.1, -0.1, 4.15), 2.45, 1.55, 0.85, segs=9)
    for v in bm_s.verts:
        v.co.x += (rng.random() - 0.5) * 0.35
        v.co.y += (rng.random() - 0.5) * 0.35
    add_bm(parts, "SnowShelf", bm_s, snow)

    # Secondary jagged boulder buttress
    add_bm(parts, "Buttress", bm_cone((-2.1, 0.6, 1.3), 1.65, 0.85, 2.6, segs=7, rot=(0.12, 0.18, 0.4)), rock)
    add_bm(parts, "ButtressSnow", bm_cone((-2.0, 0.6, 2.62), 1.05, 0.55, 0.42, segs=7), snow)

    join_and_export(parts, "Snow_ExposedCliff", "Snow_ExposedCliff.glb")


# ---------------------------------------------------------------------------
# 4. Volcano_RuinedGate.glb (Wide Open Gothic Obsidian Ruined Archway)
# ---------------------------------------------------------------------------
def build_volcano_gate():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    basalt = make_mat("BasaltDark", (0.16, 0.13, 0.15, 1.0), roughness=0.88)
    ash = make_mat("BasaltTrim", (0.28, 0.22, 0.24, 1.0), roughness=0.82)
    magma = make_mat("MagmaSeam", (1.0, 0.36, 0.08, 1.0), roughness=0.25, emission=(1.0, 0.30, 0.05, 1.0), emission_strength=2.2)
    parts = []

    # Twin massive Gothic gate piers (open central clearance ~8.4m wide!)
    for sgn in (-1, 1):
        px = sgn * 5.2
        add_bm(parts, f"Pier_{sgn}", bm_box((px, 0, 4.2), (2.2, 2.4, 8.4), bevel=0.08), basalt)
        add_bm(parts, f"PierBase_{sgn}", bm_box((px, 0, 0.7), (2.8, 3.0, 1.4), bevel=0.06), ash)
        add_bm(parts, f"Seam_{sgn}", bm_box((px - sgn * 1.02, 0, 4.1), (0.18, 0.42, 6.2)), magma)
        # Broken jagged upper turret crown
        add_bm(parts, f"Turret_{sgn}", bm_cone((px, 0, 9.5 + (0.6 if sgn > 0 else 0.0)), 1.4, 0.35, 2.8 if sgn > 0 else 1.8, segs=6), basalt)
        # Cracked inward arch shoulder
        add_bm(parts, f"ArchArm_{sgn}", bm_box((sgn * 3.1, 0, 7.6), (2.8, 1.8, 1.3), rot=(0, -sgn * 0.42, 0)), ash)

    # Solidly anchored broken Gothic lintel pieces resting on the arch shoulders
    add_bm(parts, "LintelLeft", bm_box((-2.85, 0, 8.22), (3.4, 1.85, 1.15), rot=(0, 0.14, 0)), basalt)
    add_bm(parts, "LintelRight", bm_box((3.05, 0, 8.35), (2.8, 1.85, 1.05), rot=(0, -0.22, 0)), basalt)
    add_bm(parts, "MagmaCrown", bm_box((-2.75, -0.88, 8.18), (1.9, 0.14, 0.20), rot=(0, 0.14, 0)), magma)

    join_and_export(parts, "Volcano_RuinedGate", "Volcano_RuinedGate.glb")


# ---------------------------------------------------------------------------
# 5. Volcano_AltarSpire.glb (Jagged Obsidian Spire + Magma Fissure Rings)
# ---------------------------------------------------------------------------
def build_volcano_spire():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    obs = make_mat("Obsidian", (0.13, 0.10, 0.13, 1.0), roughness=0.45, metallic=0.22)
    basalt = make_mat("SpireBasalt", (0.24, 0.19, 0.21, 1.0), roughness=0.86)
    magma = make_mat("SpireMagma", (1.0, 0.34, 0.06, 1.0), roughness=0.20, emission=(1.0, 0.28, 0.04, 1.0), emission_strength=2.5)
    parts = []

    add_bm(parts, "AltarBase", bm_cone((0, 0, 1.1), 3.6, 2.5, 2.2, segs=7), basalt)
    add_bm(parts, "MainSpire", bm_cone((0, 0, 6.4), 1.9, 0.22, 10.6, segs=6, rot=(0.04, -0.03, 0.2)), obs)
    for idx, (ang, r_off, h, tilt) in enumerate(((0.2, 1.9, 5.2, 0.22), (2.3, 1.8, 4.4, 0.26), (4.4, 2.0, 5.6, -0.20))):
        add_bm(parts, f"Shard_{idx}", bm_cone((math.cos(ang) * r_off, math.sin(ang) * r_off, h * 0.48), 0.78, 0.12, h, segs=5, rot=(tilt, 0.12, ang)), obs)
    # Glowing magma rings wrapping the obsidian spire
    for rz, rr in ((3.2, 1.72), (5.8, 1.32), (8.2, 0.92)):
        add_bm(parts, f"LavaRing_{rz}", bm_cone((0, 0, rz), rr, rr * 0.96, 0.28, segs=12), magma)

    join_and_export(parts, "Volcano_AltarSpire", "Volcano_AltarSpire.glb")


# ---------------------------------------------------------------------------
# 6. Citadel_CathedralRuins.glb (Gothic Ruined Cathedral — Temple of Time Inspired)
# ---------------------------------------------------------------------------
def build_citadel_cathedral():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    stone = make_mat("CathStone", (0.38, 0.36, 0.44, 1.0), roughness=0.86)
    stone_dark = make_mat("CathDark", (0.23, 0.21, 0.29, 1.0), roughness=0.88)
    roof = make_mat("CathRoof", (0.36, 0.22, 0.32, 1.0), roughness=0.72)
    stained = make_mat("StainedGlow", (0.68, 0.38, 0.95, 1.0), roughness=0.22, emission=(0.62, 0.30, 0.92, 1.0), emission_strength=1.55)
    gold_trim = make_mat("CathGold", (0.86, 0.68, 0.26, 1.0), roughness=0.30, metallic=0.80)
    vine = make_mat("DarkVine", (0.22, 0.38, 0.26, 1.0), roughness=0.88)
    parts = []

    # Wide stepped cathedral podium
    add_bm(parts, "Podium", bm_box((0, 0, 1.1), (22.0, 9.0, 2.2), bevel=0.08), stone_dark)
    # Central tall nave & Gothic bell tower
    add_bm(parts, "CentralTower", bm_box((0, 0.5, 10.5), (6.2, 6.2, 17.5), bevel=0.08), stone)
    add_bm(parts, "CentralSpire", bm_cone((0, 0.5, 22.8), 3.7, 0.16, 7.6, segs=4, rot=(0, 0, math.pi / 4)), roof)
    # Gothic pointed lancet rose-window glow
    add_bm(parts, "RoseWindow", bm_cone((0, -2.65, 11.4), 1.45, 1.45, 0.35, segs=16, rot=(math.pi / 2, 0, 0)), stained)
    add_bm(parts, "RoseTrim", bm_cone((0, -2.55, 11.4), 1.72, 1.72, 0.22, segs=16, rot=(math.pi / 2, 0, 0)), gold_trim)
    # Grand pointed central portal recess
    add_bm(parts, "MainPortal", bm_box((0, -2.68, 4.9), (3.2, 0.55, 5.2)), stone_dark)
    add_bm(parts, "MainPortalArch", bm_cone((0, -2.68, 7.6), 1.65, 1.65, 0.58, segs=12, rot=(math.pi / 2, 0, 0)), stained)

    # Flanking Gothic wing walls, broken buttresses & side spire
    for sgn in (-1, 1):
        add_bm(parts, f"WingWall_{sgn}", bm_box((sgn * 6.8, -0.5, 6.2), (6.6, 4.0, 9.5), bevel=0.08), stone)
        # Tall pointed lancet window on each wing
        add_bm(parts, f"WingWin_{sgn}", bm_box((sgn * 6.8, -2.55, 5.9), (1.75, 0.28, 5.2)), stained)
        add_bm(parts, f"WingFrame_{sgn}", bm_box((sgn * 6.8, -2.42, 5.9), (2.25, 0.22, 5.8)), stone_dark)
        # Heavy corner buttress turret (right one taller like Fig 1 asymmetry!)
        bt_h = 13.8 if sgn > 0 else 10.6
        add_bm(parts, f"Buttress_{sgn}", bm_box((sgn * 10.2, -1.2, bt_h * 0.5), (2.8, 3.2, bt_h), bevel=0.08), stone)
        if sgn > 0:
            add_bm(parts, "SideSpire", bm_cone((sgn * 10.2, -1.2, bt_h + 2.6), 1.85, 0.14, 5.2, segs=4, rot=(0, 0, math.pi / 4)), roof)
        else:
            # Ruined broken crenellation on left tower
            add_bm(parts, "BrokenTop", bm_box((sgn * 10.2, -1.2, bt_h + 0.55), (2.9, 3.3, 0.9)), stone_dark)
        # Hanging vine/moss drapery (Fig 1 detail)
        add_bm(parts, f"Vine_{sgn}", bm_box((sgn * 4.2, -2.62, 8.2), (0.95, 0.22, 4.2), rot=(0, sgn * 0.08, 0)), vine)
        add_bm(parts, f"Vine2_{sgn}", bm_box((sgn * 8.9, -2.8, 6.2), (0.85, 0.22, 3.6)), vine)

    join_and_export(parts, "Citadel_CathedralRuins", "Citadel_CathedralRuins.glb")


# ---------------------------------------------------------------------------
# 7. Citadel_BridgeArch.glb (Wide Overhead Gothic Stone Bridge Arch)
# ---------------------------------------------------------------------------
def build_citadel_bridge_arch():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    stone = make_mat("ArchStone", (0.36, 0.34, 0.42, 1.0), roughness=0.86)
    dark = make_mat("ArchDark", (0.22, 0.20, 0.28, 1.0), roughness=0.88)
    glow = make_mat("ArchGlow", (0.72, 0.42, 0.96, 1.0), roughness=0.25, emission=(0.66, 0.32, 0.94, 1.0), emission_strength=1.4)
    parts = []

    # Wide bridge piers (open clearance ~10.8m wide!)
    for sgn in (-1, 1):
        add_bm(parts, f"Pier_{sgn}", bm_box((sgn * 6.4, 0, 3.9), (1.8, 2.0, 7.8), bevel=0.06), stone)
        add_bm(parts, f"Pinnacle_{sgn}", bm_cone((sgn * 6.4, 0, 9.2), 1.05, 0.14, 2.8, segs=4, rot=(0, 0, math.pi / 4)), dark)
        add_bm(parts, f"Rune_{sgn}", bm_box((sgn * 5.45, 0, 4.2), (0.14, 0.38, 3.2)), glow)
        # Pointed Gothic upper arch halves meeting at crown
        add_bm(parts, f"Rib_{sgn}", bm_box((sgn * 3.1, 0, 7.85), (5.8, 1.5, 1.05), rot=(0, -sgn * 0.26, 0)), stone)

    add_bm(parts, "Keystone", bm_box((0, 0, 8.7), (1.45, 1.75, 1.45)), dark)
    add_bm(parts, "KeyGlow", bm_sphere((0, -0.85, 8.7), (0.32, 0.18, 0.42), segs=8, rings=6), glow, smooth=True)

    join_and_export(parts, "Citadel_BridgeArch", "Citadel_BridgeArch.glb")


def render_preview_sheet():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 640
    scene.world = bpy.data.worlds.new("W")
    scene.world.color = (0.14, 0.18, 0.28)

    items = [
        ("Snow_Pine.glb", -5.2, 2.2),
        ("Snow_WatchTower.glb", -3.4, 3.0),
        ("Snow_ExposedCliff.glb", -1.4, 1.8),
        ("Volcano_RuinedGate.glb", 0.9, 2.4),
        ("Volcano_AltarSpire.glb", 3.1, 2.6),
        ("Citadel_CathedralRuins.glb", 5.6, 3.0),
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
        obj.rotation_euler = (0.0, 0.0, math.radians(-14))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = 14.5
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -16.0, 1.6)
    cam.rotation_euler = (math.radians(87), 0.0, 0.0)
    scene.camera = cam

    os.makedirs(os.path.dirname(PREVIEW_PNG), exist_ok=True)
    scene.render.filepath = PREVIEW_PNG
    bpy.ops.render.render(write_still=True)
    print("PREVIEW RENDERED:", PREVIEW_PNG)


if __name__ == "__main__":
    build_snow_pine()
    build_snow_watchtower()
    build_snow_cliff()
    build_volcano_gate()
    build_volcano_spire()
    build_citadel_cathedral()
    build_citadel_bridge_arch()
    render_preview_sheet()
