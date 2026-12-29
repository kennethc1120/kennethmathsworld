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

SRC_DIR = r"C:\Users\user\Desktop\Models"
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

    # Remove non-mesh/armature clutter (cameras, lights) and stray Blender bone-shape widget meshes
    for obj in list(bpy.data.objects):
        if obj.type in ("CAMERA", "LIGHT"):
            bpy.data.objects.remove(obj, do_unlink=True)
            continue
        if obj.type == "MESH":
            nm = obj.name
            has_arm_mod = any(m.type == "ARMATURE" for m in obj.modifiers)
            is_widget = nm.startswith("Icosphere") or nm == "Cube.001" or (obj.parent is None and not has_arm_mod)
            if is_widget:
                print(f"  STRIP WIDGET MESH: {nm} (verts={len(obj.data.vertices)})")
                bpy.data.objects.remove(obj, do_unlink=True)

    arm = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    if arm is None:
        raise RuntimeError(f"No armature found in {job['src']}")

    def iter_action_fcurves(act):
        if hasattr(act, "fcurves") and len(act.fcurves) > 0:
            return list(act.fcurves)
        out = []
        if hasattr(act, "layers"):
            for layer in act.layers:
                for strip in getattr(layer, "strips", []):
                    for bag in getattr(strip, "channelbags", []):
                        out.extend(getattr(bag, "fcurves", []))
        return out

    # Match and rename the 5 core animations, strip all unused clips to save bandwidth
    kept = []
    for target_name, patterns in job["clip_map"].items():
        act = find_action(patterns)
        if act is None:
            raise RuntimeError(f"Could not match clip {target_name} ({patterns}) in {job['src']}")
        kept.append((act, target_name))

    kept_set = {a for a, _ in kept}
    # Record & detach BONE-parented weapons before armature scale normalization
    import mathutils
    weapon_infos = []
    is_fbx = src_path.lower().endswith(".fbx")
    for obj in list(bpy.data.objects):
        if obj.type == "MESH" and obj.parent == arm and obj.parent_type == "BONE" and obj.parent_bone:
            weapon_infos.append((obj, obj.parent_bone))
            if not is_fbx:
                bpy.ops.object.select_all(action="DESELECT")
                obj.select_set(True)
                bpy.context.view_layer.objects.active = obj
                bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
                print(f"  DETACH WEAPON: {obj.name} (bone={weapon_infos[-1][1]})")

    # Detach armature from any wrapper RootNode while keeping world transform
    if arm.parent is not None:
        old_p = arm.parent
        bpy.ops.object.select_all(action="DESELECT")
        arm.select_set(True)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
        if old_p.type == "EMPTY" and len(old_p.children) == 0:
            bpy.data.objects.remove(old_p, do_unlink=True)

    # Clear NLA tracks so unused actions aren't retained by NLA strips
    if arm.animation_data:
        arm.animation_data.action = None
        for tr in list(arm.animation_data.nla_tracks):
            arm.animation_data.nla_tracks.remove(tr)

    for act in list(bpy.data.actions):
        if act not in kept_set:
            bpy.data.actions.remove(act, do_unlink=True)

    # Rename kept actions cleanly & bind Idle (with slot) BEFORE transform_apply so Blender 5.3 evaluates keyframes
    if not arm.animation_data:
        arm.animation_data_create()
    idle_act = None
    for act, target_name in kept:
        act.name = target_name
        act.use_fake_user = True
        if target_name == "CharacterArmature|Idle":
            idle_act = act
    arm.animation_data.action = idle_act or (kept[0][0] if kept else None)
    if arm.animation_data.action and hasattr(arm.animation_data, "action_slot") and hasattr(arm.animation_data.action, "slots") and len(arm.animation_data.action.slots) > 0:
        arm.animation_data.action_slot = arm.animation_data.action.slots[0]

    skinned_meshes = [o for o in bpy.data.objects if o.type == "MESH" and o not in [w[0] for w in weapon_infos]]

    # Normalize 100x FBX/glTF armature scale to (1, 1, 1) and scale location F-curves to match
    if abs(arm.scale.x - 1.0) > 0.01 or abs(arm.scale.y - 1.0) > 0.01 or abs(arm.scale.z - 1.0) > 0.01:
        sx, sy, sz = float(arm.scale.x), float(arm.scale.y), float(arm.scale.z)
        print(f"  NORMALIZE ARM SCALE: ({sx:.3f}, {sy:.3f}, {sz:.3f}) -> (1, 1, 1)")
        bpy.ops.object.select_all(action="DESELECT")
        arm.select_set(True)
        for obj in skinned_meshes:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        axis_s = (sx, sy, sz)
        for act, _ in kept:
            for fc in iter_action_fcurves(act):
                if fc.data_path.endswith(".location") or fc.data_path == "location":
                    mult = axis_s[fc.array_index] if fc.array_index < 3 else sx
                    for kp in fc.keyframe_points:
                        kp.co[1] *= mult
                        kp.handle_left[1] *= mult
                        kp.handle_right[1] *= mult
                    fc.update()

    # For glTF sources (Skeleton), re-attach weapon directly into Middle1.L palm at (0,0,0)
    if not is_fbx and weapon_infos:
        for w_obj, pbone_name in weapon_infos:
            bpy.ops.object.select_all(action="DESELECT")
            w_obj.select_set(True)
            bpy.context.view_layer.objects.active = w_obj
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            w_obj.parent = arm
            w_obj.parent_type = "BONE"
            w_obj.parent_bone = pbone_name
            w_obj.matrix_parent_inverse = mathutils.Matrix.Identity(4)
            w_obj.location = mathutils.Vector((0.0, 0.0, 0.0))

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

    # Export optimized GLB (keep only armature + real skinned meshes)
    bpy.ops.object.select_all(action="DESELECT")
    arm.select_set(True)
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            obj.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_skins=True,
        export_materials="EXPORT",
        export_animations=True,
        export_animation_mode="ACTIONS",
    )

    in_kb = os.path.getsize(src_path) / 1024.0
    out_kb = os.path.getsize(out_path) / 1024.0

    # Verify re-imported GLB scale, height & absence of widget meshes
    from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=out_path)
    v_arm = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    v_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    zs = []
    for m in v_meshes:
        for c in m.bound_box:
            zs.append((m.matrix_world @ Vector(c)).z)
    h = (max(zs) - min(zs)) if zs else 0.0
    v_scale = tuple(round(x, 3) for x in v_arm.scale) if v_arm else (0, 0, 0)
    print(f"OK: {job['out']} | {in_kb:.0f}KB -> {out_kb:.0f}KB | scale={v_scale} | H={h:.2f} | meshes={[m.name for m in v_meshes]} | clips={[n for _, n in kept]}")


for j in JOBS:
    process_job(j)
