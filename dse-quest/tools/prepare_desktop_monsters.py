"""
Convert, clean, rename animations, optimize materials, and export the 3 best-matching
stylized fantasy monster models from Desktop into dse-quest/models/monsters/:
  1. Skeleton by Quaternius -> Ruins_Skeleton.glb (Zone 2: Geometry Ruins)
  2. Characters_Sharky.fbx  -> Frost_Sharky.glb   (Zone 3: Trigonometry Peaks)
  3. Zombie by Quaternius   -> Shadow_Zombie.glb  (Zone 4: Probability Volcano)

All 3 models are standardized to the exact 5 animation clips expected by combat.js:
  CharacterArmature|Idle, CharacterArmature|Walk, CharacterArmature|Punch,
  CharacterArmature|HitReact, CharacterArmature|Death
"""

import os
import bpy

SRC_DIR = r"C:\Users\user\Desktop\新增資料夾 (3)"
OUT_DIR = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\monsters"
os.makedirs(OUT_DIR, exist_ok=True)

JOBS = [
    {
        "src": "Skeleton by Quaternius - 1XZD9GK6Kj.glb",
        "out": "Ruins_Skeleton.glb",
        "clip_map": {
            "CharacterArmature|Idle":     ["|Idle|"],
            "CharacterArmature|Walk":     ["|Walk|"],
            "CharacterArmature|Punch":    ["|Sword|", "|Punch|"],
            "CharacterArmature|HitReact": ["|HitReact|"],
            "CharacterArmature|Death":    ["|Death|"],
        },
        "roughness_floor": 0.55,
    },
    {
        "src": "Characters_Sharky.fbx",
        "out": "Frost_Sharky.glb",
        "clip_map": {
            "CharacterArmature|Idle":     ["I_1d1a346"],
            "CharacterArmature|Walk":     ["W_e549cf4"],
            "CharacterArmature|Punch":    ["S_9897684", "P_0697c77"],
            "CharacterArmature|HitReact": ["H_f802c39"],
            "CharacterArmature|Death":    ["D_a78a476"],
        },
        "roughness_floor": 0.48,
    },
    {
        "src": "Zombie by Quaternius - 22K0aSZkHV.glb",
        "out": "Shadow_Zombie.glb",
        "clip_map": {
            "CharacterArmature|Idle":     ["CharacterArmature|Idle"],
            "CharacterArmature|Walk":     ["CharacterArmature|Walk"],
            "CharacterArmature|Punch":    ["CharacterArmature|Punch", "CharacterArmature|Idle_Attack"],
            "CharacterArmature|HitReact": ["CharacterArmature|HitReact"],
            "CharacterArmature|Death":    ["CharacterArmature|Death"],
        },
        "roughness_floor": 0.52,
    },
]


def find_action(patterns, exact_first=True):
    actions = list(bpy.data.actions)
    for pat in patterns:
        if exact_first:
            for a in actions:
                if a.name == pat:
                    return a
        for a in actions:
            if pat in a.name:
                return a
    return None


def process_job(job):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    src_path = os.path.join(SRC_DIR, job["src"])
    out_path = os.path.join(OUT_DIR, job["out"])

    if src_path.lower().endswith(".fbx"):
        bpy.ops.import_scene.fbx(filepath=src_path)
    else:
        bpy.ops.import_scene.gltf(filepath=src_path)

    # Remove non-mesh/armature clutter (cameras, lights, empties without children)
    for obj in list(bpy.data.objects):
        if obj.type in ("CAMERA", "LIGHT"):
            bpy.data.objects.remove(obj, do_unlink=True)

    arm = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    if arm is None:
        raise RuntimeError(f"No armature found in {job['src']}")

    # Match and rename the 5 core animations, strip all unused clips to save bandwidth
    kept = []
    for target_name, patterns in job["clip_map"].items():
        act = find_action(patterns)
        if act is None:
            raise RuntimeError(f"Could not match clip {target_name} ({patterns}) in {job['src']}")
        kept.append((act, target_name))

    kept_set = {a for a, _ in kept}
    # Clear NLA tracks so unused actions aren't retained by NLA strips
    if arm.animation_data:
        arm.animation_data.action = None
        for tr in list(arm.animation_data.nla_tracks):
            arm.animation_data.nla_tracks.remove(tr)

    for act in list(bpy.data.actions):
        if act not in kept_set:
            bpy.data.actions.remove(act, do_unlink=True)

    # Rename kept actions cleanly & push each onto its own NLA track so glTF exporter exports all 5
    if not arm.animation_data:
        arm.animation_data_create()
    for act, target_name in kept:
        act.name = target_name
        act.use_fake_user = True
        tr = arm.animation_data.nla_tracks.new()
        tr.name = target_name
        tr.strips.new(target_name, int(act.frame_range[0]), act)

    # Smooth shade & tune material roughness for stylized cel-shading consistency
    r_floor = job.get("roughness_floor", 0.5)
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        for poly in obj.data.polygons:
            poly.use_smooth = True
        for mat in obj.data.materials:
            if not mat:
                continue
            bsdf = mat.node_tree.nodes.get("Principled BSDF") if mat.use_nodes else None
            if bsdf and "Roughness" in bsdf.inputs:
                inp = bsdf.inputs["Roughness"]
                if not inp.is_linked:
                    inp.default_value = max(r_floor, float(inp.default_value))

    # Export optimized GLB
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_yup=True,
        export_skins=True,
        export_materials="EXPORT",
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
    )

    in_kb = os.path.getsize(src_path) / 1024.0
    out_kb = os.path.getsize(out_path) / 1024.0
    print(f"OK: {job['out']} | {in_kb:.0f}KB -> {out_kb:.0f}KB | clips={[n for _, n in kept]}")


for j in JOBS:
    process_job(j)
