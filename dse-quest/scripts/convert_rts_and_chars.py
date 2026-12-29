import bpy
import os
import math
import mathutils

RTS_SRC = r"C:\Users\user\Desktop\Models\Ultimate Fantasy RTS-glb"
CHAR_SRC = r"C:\Users\user\Desktop\Models"
RTS_OUT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\env\rts"
MON_OUT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\monsters"
HERO_OUT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\hero"
PREVIEW_OUT = r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\plan_bc_preview.png"

os.makedirs(RTS_OUT, exist_ok=True)
os.makedirs(MON_OUT, exist_ok=True)
os.makedirs(HERO_OUT, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def world_bbox(meshes):
    mn = mathutils.Vector((1e9, 1e9, 1e9))
    mx = mathutils.Vector((-1e9, -1e9, -1e9))
    for obj in meshes:
        for corner in obj.bound_box:
            w = obj.matrix_world @ mathutils.Vector(corner)
            mn.x = min(mn.x, w.x)
            mn.y = min(mn.y, w.y)
            mn.z = min(mn.z, w.z)
            mx.x = max(mx.x, w.x)
            mx.y = max(mx.y, w.y)
            mx.z = max(mx.z, w.z)
    return mn, mx


def convert_rts(src_name, out_name, target_height):
    reset_scene()
    src_path = os.path.join(RTS_SRC, src_name)
    out_path = os.path.join(RTS_OUT, out_name)
    bpy.ops.import_scene.gltf(filepath=src_path)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    if not meshes:
        raise RuntimeError(f"No meshes in {src_name}")

    bpy.ops.object.select_all(action='DESELECT')
    for m in meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    for o in list(bpy.data.objects):
        if o != obj:
            bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    mn, mx = world_bbox([obj])
    h = max(mx.z - mn.z, 1e-5)
    s = target_height / h
    obj.scale = (s, s, s)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    mn, mx = world_bbox([obj])
    cx = (mn.x + mx.x) * 0.5
    cy = (mn.y + mx.y) * 0.5
    obj.location = (-cx, -cy, -mn.z)
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)

    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials='EXPORT',
    )
    mn, mx = world_bbox([obj])
    kb = os.path.getsize(out_path) / 1024.0
    print(f"RTS {out_name} | {kb:.1f} KB | polys={len(obj.data.polygons)} | "
          f"dims=[{mx.x-mn.x:.2f}, {mx.y-mn.y:.2f}, {mx.z-mn.z:.2f}] | minZ={mn.z:.3f}")


def action_has_keyframes(act):
    # Compatible with Blender 5.3 layered actions (slots/channelbags) and legacy fcurves
    if hasattr(act, "layers") and len(act.layers) > 0:
        for layer in act.layers:
            for strip in layer.strips:
                if hasattr(strip, "channelbags"):
                    for bag in strip.channelbags:
                        if len(bag.fcurves) > 0:
                            return True
    if hasattr(act, "fcurves") and len(act.fcurves) > 0:
        return True
    return False


def action_keyframe_span(act):
    mn, mx = 1e9, -1e9
    if hasattr(act, "layers") and len(act.layers) > 0:
        for layer in act.layers:
            for strip in layer.strips:
                if hasattr(strip, "channelbags"):
                    for bag in strip.channelbags:
                        for fc in bag.fcurves:
                            r = fc.range()
                            mn = min(mn, r[0])
                            mx = max(mx, r[1])
    elif hasattr(act, "fcurves"):
        for fc in act.fcurves:
            r = fc.range()
            mn = min(mn, r[0])
            mx = max(mx, r[1])
    return (mn, mx) if mx >= mn else (0, 0)


def normalize_clip_token(name):
    # Extract the meaningful clip name from Quaternius pipe-separated names
    parts = [p for p in name.split("|") if p and p != "CharacterArmature"]
    return parts[0] if parts else name


def prune_actions_keep(keep_map):
    """
    keep_map: list of (target_name, match_candidates) in priority order.
    Keeps only actions with real keyframes matching each target_name, preferring
    'CharacterArmature|*' prefixed actions when duplicates exist.
    """
    all_acts = list(bpy.data.actions)
    chosen = {}
    for target, candidates in keep_map:
        matches = []
        for a in all_acts:
            tok = normalize_clip_token(a.name).lower()
            if tok in [c.lower() for c in candidates] and action_has_keyframes(a):
                # Prefer CharacterArmature| prefixed & longer keyframe span
                pref = 1 if a.name.startswith("CharacterArmature|") else 0
                span = action_keyframe_span(a)
                matches.append((pref, span[1] - span[0], a))
        if matches:
            matches.sort(key=lambda x: (x[0], x[1]), reverse=True)
            chosen[target] = matches[0][2]

    kept_set = set(chosen.values())
    for a in all_acts:
        if a not in kept_set:
            a.use_fake_user = False
            bpy.data.actions.remove(a, do_unlink=True)

    # Clear all NLA tracks and set the Idle action (with slot) directly on the armature
    # so Blender 5.3's glTF exporter in ACTIONS mode preserves every keyframe cleanly.
    arm = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
    if arm:
        if not arm.animation_data:
            arm.animation_data_create()
        for tr in list(arm.animation_data.nla_tracks):
            arm.animation_data.nla_tracks.remove(tr)

    for target, act in chosen.items():
        act.name = target
        act.use_fake_user = True

    if arm:
        idle_act = chosen.get("Idle") or chosen.get("CharacterArmature|Idle") or next(iter(chosen.values()), None)
        arm.animation_data.action = idle_act
        if idle_act and hasattr(arm.animation_data, "action_slot") and hasattr(idle_act, "slots") and len(idle_act.slots) > 0:
            arm.animation_data.action_slot = idle_act.slots[0]

    return list(chosen.keys())


def snap_weapons_to_hand(arm, weapon_infos, pose_tweaks=None):
    """
    Re-parents weapon meshes back to their bone (e.g. Middle1.L) with clean
    bone-local coordinates so the grip sits literally inside the fist instead
    of floating 0.5m away on the chest.
    """
    for w_obj, pbone_name in weapon_infos:
        if w_obj.name not in bpy.data.objects:
            continue
        w_obj.parent = arm
        w_obj.parent_type = 'BONE'
        w_obj.parent_bone = pbone_name
        w_obj.matrix_parent_inverse = mathutils.Matrix.Identity(4)
        w_obj.rotation_mode = 'XYZ'
        tweak = (pose_tweaks or {}).get(w_obj.name, {})
        w_obj.location = mathutils.Vector(tweak.get('loc', (0.0, 0.0, 0.0)))
        rot_deg = tweak.get('rot_deg', (0.0, 0.0, 0.0))
        w_obj.rotation_euler = (math.radians(rot_deg[0]), math.radians(rot_deg[1]), math.radians(rot_deg[2]))
        sc = tweak.get('scale', None)
        if sc is not None:
            w_obj.scale = (sc, sc, sc)


def ensure_idle_arms(arm, act, arm_quats):
    """
    Some Quaternius GLBs (e.g. Skeleton, Zombie, Anne, Henry) omit UpperArm/LowerArm
    F-curves in their Idle clip and rely on leftover pose-bone state, causing T-pose
    in Three.js after switching clips or resetting pose. Bake explicit constant
    arm-down (or zombie-reach) keyframes into the action if missing.
    """
    if not act or not arm:
        return
    if not arm.animation_data:
        arm.animation_data_create()
    prev_act = arm.animation_data.action
    prev_slot = getattr(arm.animation_data, 'action_slot', None)
    arm.animation_data.action = act
    if hasattr(arm.animation_data, 'action_slot') and hasattr(act, 'slots') and len(act.slots) > 0:
        arm.animation_data.action_slot = act.slots[0]

    # Gather existing data paths in Blender 5.3 layered actions or legacy fcurves
    existing = set()
    if hasattr(act, 'layers'):
        for layer in act.layers:
            for strip in getattr(layer, 'strips', []):
                for bag in getattr(strip, 'channelbags', []):
                    for fc in getattr(bag, 'fcurves', []):
                        existing.add(fc.data_path)
    elif hasattr(act, 'fcurves'):
        for fc in act.fcurves:
            existing.add(fc.data_path)

    f0, f1 = int(round(act.frame_range[0])), int(round(act.frame_range[1]))
    if f1 <= f0:
        f1 = f0 + 24
    for bname, quat in arm_quats.items():
        pb = arm.pose.bones.get(bname)
        if not pb:
            continue
        dp = f'pose.bones["{bname}"].rotation_quaternion'
        if dp in existing:
            continue
        pb.rotation_mode = 'QUATERNION'
        pb.rotation_quaternion = mathutils.Quaternion(quat)
        pb.keyframe_insert(data_path='rotation_quaternion', frame=f0)
        pb.keyframe_insert(data_path='rotation_quaternion', frame=f1)

    arm.animation_data.action = prev_act
    if hasattr(arm.animation_data, 'action_slot') and prev_slot is not None:
        arm.animation_data.action_slot = prev_slot


def convert_char(src_name, out_path, keep_map, remove_extra_meshes=None, weapon_tweaks=None, fallback_arm_quats=None):
    reset_scene()
    src_path = os.path.join(CHAR_SRC, src_name)
    bpy.ops.import_scene.gltf(filepath=src_path)

    # Remove cameras, lights, stray curves/named extras, and Blender bone-shape widget meshes (Icosphere etc.)
    for o in list(bpy.data.objects):
        if o.type in ('CAMERA', 'LIGHT'):
            bpy.data.objects.remove(o, do_unlink=True)
            continue
        if o.type == 'MESH':
            nm = o.name
            has_arm_mod = any(m.type == 'ARMATURE' for m in o.modifiers)
            is_extra = bool(remove_extra_meshes and nm in remove_extra_meshes)
            is_widget = nm.startswith('Icosphere') or nm == 'Cube.001' or (o.parent is None and not has_arm_mod)
            if is_extra or is_widget:
                print(f"  STRIP MESH: {nm} (verts={len(o.data.vertices)})")
                bpy.data.objects.remove(o, do_unlink=True)

    arm = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
    if arm is None:
        raise RuntimeError(f"No armature found in {src_name}")

    # Record & temporarily unparent BONE-parented weapons so scale normalization doesn't drift them
    weapon_infos = []
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and o.parent == arm and o.parent_type == 'BONE' and o.parent_bone:
            weapon_infos.append((o, o.parent_bone))
            bpy.ops.object.select_all(action='DESELECT')
            o.select_set(True)
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
            print(f"  DETACH WEAPON: {o.name} (bone={weapon_infos[-1][1]})")

    # Detach armature from any wrapper RootNode (e.g. 0.01 scale FBX wrapper) while keeping world transform
    if arm.parent is not None:
        old_parent = arm.parent
        bpy.ops.object.select_all(action='DESELECT')
        arm.select_set(True)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
        if old_parent.type == 'EMPTY' and len(old_parent.children) == 0:
            bpy.data.objects.remove(old_parent, do_unlink=True)

    def iter_action_fcurves(act):
        if hasattr(act, 'fcurves') and len(act.fcurves) > 0:
            return list(act.fcurves)
        out = []
        if hasattr(act, 'layers'):
            for layer in act.layers:
                for strip in getattr(layer, 'strips', []):
                    for bag in getattr(strip, 'channelbags', []):
                        out.extend(getattr(bag, 'fcurves', []))
        return out

    kept_names = prune_actions_keep(keep_map)

    skinned_meshes = [o for o in bpy.data.objects if o.type == 'MESH' and o not in [w[0] for w in weapon_infos]]

    # Normalize armature scale (e.g. 100x -> 1x) and rescale location F-curves to match
    if abs(arm.scale.x - 1.0) > 0.01 or abs(arm.scale.y - 1.0) > 0.01 or abs(arm.scale.z - 1.0) > 0.01:
        sx, sy, sz = float(arm.scale.x), float(arm.scale.y), float(arm.scale.z)
        print(f"  NORMALIZE ARM SCALE: ({sx:.3f}, {sy:.3f}, {sz:.3f}) -> (1, 1, 1)")
        bpy.ops.object.select_all(action='DESELECT')
        arm.select_set(True)
        for obj in skinned_meshes:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        axis_s = (sx, sy, sz)
        for act in list(bpy.data.actions):
            for fc in iter_action_fcurves(act):
                if fc.data_path.endswith('.location') or fc.data_path == 'location':
                    mult = axis_s[fc.array_index] if fc.array_index < 3 else sx
                    for kp in fc.keyframe_points:
                        kp.co[1] *= mult
                        kp.handle_left[1] *= mult
                        kp.handle_right[1] *= mult
                    fc.update()

    # Apply scale on detached weapons so their local coordinates are real meters
    for w_obj, _ in weapon_infos:
        bpy.ops.object.select_all(action='DESELECT')
        w_obj.select_set(True)
        bpy.context.view_layer.objects.active = w_obj
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    # Re-attach weapons directly into their hand bone palm
    if weapon_infos:
        snap_weapons_to_hand(arm, weapon_infos, weapon_tweaks)

    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    mn, mx = world_bbox(skinned_meshes)
    cur_h = max(mx.z - mn.z, 1e-5)
    print(f"  PRE-EXPORT BBOX H={cur_h:.3f}, minZ={mn.z:.3f}, maxZ={mx.z:.3f}")
    if cur_h < 0.2 or cur_h > 10.0:
        mult = 2.2 / cur_h
        print(f"  RESCALE MODEL TO 2.2m (x{mult:.4f})")
        bpy.ops.object.select_all(action='DESELECT')
        arm.select_set(True)
        for obj in meshes:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = arm
        arm.scale = (arm.scale.x * mult, arm.scale.y * mult, arm.scale.z * mult)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        for act in list(bpy.data.actions):
            for fc in iter_action_fcurves(act):
                if fc.data_path.endswith('.location') or fc.data_path == 'location':
                    for kp in fc.keyframe_points:
                        kp.co[1] *= mult
                        kp.handle_left[1] *= mult
                        kp.handle_right[1] *= mult
                    fc.update()

    # Bake explicit arm pose into Idle/Walk clips that omit UpperArm/LowerArm F-curves
    if fallback_arm_quats:
        for act in list(bpy.data.actions):
            if any(k in act.name.lower() for k in ('idle',)):
                ensure_idle_arms(arm, act, fallback_arm_quats)

    polys = sum(len(m.data.polygons) for m in meshes)
    # Export ONLY armature + real skinned meshes + attached weapons
    bpy.ops.object.select_all(action='DESELECT')
    arm.select_set(True)
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        use_selection=True,
        export_yup=True,
        export_skins=True,
        export_animations=True,
        export_animation_mode='ACTIONS',
        export_materials='EXPORT',
    )
    kb = os.path.getsize(out_path) / 1024.0

    # Re-import verification
    reset_scene()
    bpy.ops.import_scene.gltf(filepath=out_path)
    va = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
    vm = [o for o in bpy.data.objects if o.type == 'MESH']
    vmn, vmx = world_bbox(vm)
    idle_q = None
    w_dist = None
    if va and va.animation_data:
        idle_act = next((a for a in bpy.data.actions if 'idle' in a.name.lower()), None)
        if idle_act:
            va.animation_data.action = idle_act
            if hasattr(va.animation_data, 'action_slot') and hasattr(idle_act, 'slots') and len(idle_act.slots) > 0:
                va.animation_data.action_slot = idle_act.slots[0]
            for tr in va.animation_data.nla_tracks:
                tr.mute = True
            bpy.context.scene.frame_set(12)
            for bname in ('UpperArm.L', 'Arm.L', 'LeftUpperArm', 'Shoulder.L'):
                pb = va.pose.bones.get(bname)
                if pb:
                    idle_q = (bname, tuple(round(x, 3) for x in pb.rotation_quaternion))
                    break
            deps = bpy.context.evaluated_depsgraph_get()
            va_ev = va.evaluated_get(deps)
            for w in vm:
                if w.parent_type == 'BONE' and w.parent_bone:
                    pb = va_ev.pose.bones.get(w.parent_bone)
                    if pb:
                        hp = va_ev.matrix_world @ pb.head
                        wev = w.evaluated_get(deps)
                        worg = wev.matrix_world.translation
                        w_dist = (w.name, round((worg - hp).length, 3))
    print(f"CHAR {os.path.basename(out_path)} | {kb:.1f} KB | polys={polys} | "
          f"arm_scale={[round(x,3) for x in va.scale]} | parent={va.parent.name if va.parent else None} | "
          f"idle_f12={idle_q} | w_grip_dist={w_dist} | kept={kept_names}")


def render_preview():
    reset_scene()
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'TEXTURE'
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 700
    scene.render.filepath = PREVIEW_OUT

    # Top row: 3 exported characters normalized to height ~2.2
    chars = [
        (os.path.join(MON_OUT, "Forest_Bandit.glb"), -3.5, 0.0, 2.2),
        (os.path.join(HERO_OUT, "NPC_Explorer_Anne.glb"), 0.0, 0.0, 2.2),
        (os.path.join(HERO_OUT, "NPC_Bard_Henry.glb"), 3.5, 0.0, 2.2),
    ]
    for path, px, py, th in chars:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        added = [o for o in bpy.data.objects if o not in before]
        meshes = [o for o in added if o.type == 'MESH']
        mn, mx = world_bbox(meshes)
        s = th / max(mx.z - mn.z, 0.01)
        for o in added:
            if o.parent is None:
                o.scale = (o.scale.x * s, o.scale.y * s, o.scale.z * s)
                o.location = (px, py, -mn.z * s + 1.8)

    # Bottom row: 4 sample RTS buildings normalized to height ~2.4
    blds = [
        (os.path.join(RTS_OUT, "RTS_Windmill.glb"), -5.4, 0.0, 2.8),
        (os.path.join(RTS_OUT, "RTS_MarketStalls.glb"), -1.8, 0.0, 1.8),
        (os.path.join(RTS_OUT, "RTS_Temple.glb"), 1.8, 0.0, 2.8),
        (os.path.join(RTS_OUT, "RTS_CastleGate.glb"), 5.4, 0.0, 2.3),
    ]
    for path, px, py, th in blds:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        added = [o for o in bpy.data.objects if o not in before]
        meshes = [o for o in added if o.type == 'MESH']
        mn, mx = world_bbox(meshes)
        s = th / max(mx.z - mn.z, 0.01)
        for o in added:
            if o.parent is None:
                o.scale = (o.scale.x * s, o.scale.y * s, o.scale.z * s)
                o.location = (px, py, -mn.z * s - 2.0)

    cam_data = bpy.data.cameras.new('Cam')
    cam = bpy.data.objects.new('Cam', cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.location = (0, -16.5, 0.5)
    cam.rotation_euler = (math.radians(88), 0, 0)
    cam_data.lens = 40
    bpy.ops.render.render(write_still=True)
    print(f"PREVIEW SAVED: {PREVIEW_OUT}")


def main():
    print("=== PART B: EXPORTING 9 RTS BUILDINGS ===")
    convert_rts("Windmill.glb", "RTS_Windmill.glb", 11.5)
    convert_rts("Market Stalls.glb", "RTS_MarketStalls.glb", 3.6)
    convert_rts("Farm.glb", "RTS_Farm.glb", 5.8)
    convert_rts("Watch Tower.glb", "RTS_WatchTower.glb", 8.8)
    convert_rts("Temple.glb", "RTS_Temple.glb", 10.5)
    convert_rts("Mine.glb", "RTS_Mine.glb", 6.8)
    convert_rts("Gold Rocks.glb", "RTS_GoldRocks.glb", 2.4)
    convert_rts("Castle Gate.glb", "RTS_CastleGate.glb", 8.5)
    convert_rts("Stone Tower.glb", "RTS_StoneTower.glb", 12.0)

    print("=== PART C: EXPORTING 3 ANIMATED CHARACTERS ===")
    convert_char(
        "Character Animated by Quaternius - DgOCW9ZCRJ.glb",
        os.path.join(MON_OUT, "Forest_Bandit.glb"),
        keep_map=[
            ("CharacterArmature|Idle", ["Idle", "Attacking_Idle"]),
            ("CharacterArmature|Walk", ["Walk"]),
            ("CharacterArmature|Run", ["Run"]),
            ("CharacterArmature|Punch", ["Dagger_Attack", "Dagger_Attack2"]),
            ("CharacterArmature|HitReact", ["RecieveHit", "RecieveHit_Attacking"]),
            ("CharacterArmature|Death", ["Death"]),
        ],
        remove_extra_meshes={"NurbsPath.001"},
    )
    convert_char(
        "Anne by Quaternius - tZYaOQ4l94.glb",
        os.path.join(HERO_OUT, "NPC_Explorer_Anne.glb"),
        keep_map=[
            ("Idle", ["Idle"]),
            ("Wave", ["Wave"]),
        ],
    )
    convert_char(
        "Henry by Quaternius - yEdSk8tRKc.glb",
        os.path.join(HERO_OUT, "NPC_Bard_Henry.glb"),
        keep_map=[
            ("Idle", ["Idle"]),
            ("Wave", ["Wave"]),
        ],
    )

    render_preview()


if __name__ == "__main__":
    main()
