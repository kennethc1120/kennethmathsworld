"""Fix weapon alignment on NPC_Explorer_Anne.glb (智敏) & NPC_Bard_Henry.glb (Kenny),
and raise the iron portcullis bars on RTS_CastleGate.glb so the archway is visually open.
"""
import math
import os
import bpy
import mathutils

ROOT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest"
HERO_DIR = os.path.join(ROOT, "models", "hero")
RTS_DIR = os.path.join(ROOT, "models", "env", "rts")
PREVIEW_OUT = r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\fix_npc_gate_preview.png"


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_idle_action(arm):
    if not arm or not bpy.data.actions:
        return None
    idle = next((a for a in bpy.data.actions if "idle" in a.name.lower()), bpy.data.actions[0])
    if not arm.animation_data:
        arm.animation_data_create()
    for tr in list(arm.animation_data.nla_tracks):
        tr.mute = True
    arm.animation_data.action = idle
    if hasattr(arm.animation_data, "action_slot") and hasattr(idle, "slots") and len(idle.slots) > 0:
        arm.animation_data.action_slot = idle.slots[0]
    bpy.context.scene.frame_set(12)
    bpy.context.view_layer.update()
    return idle


def place_weapon_in_hand(
    glb_name,
    weapon_name,
    bone_name,
    grip_local_offset,
    desired_weapon_neg_z_world_dir,
    desired_weapon_x_hint,
    scale_factor,
):
    """Orient a BONE-parented weapon so its -Z axis (blade/body) points along
    `desired_weapon_neg_z_world_dir` in Idle frame 12, and its grip sits cleanly at the fist."""
    path = os.path.join(HERO_DIR, glb_name)
    reset_scene()
    bpy.ops.import_scene.gltf(filepath=path)

    # Strip Blender bone-shape widget meshes if present
    for o in list(bpy.data.objects):
        if o.type == "MESH" and (o.name.startswith("Icosphere") or o.name == "Cube.001"):
            bpy.data.objects.remove(o, do_unlink=True)

    arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    wep = bpy.data.objects[weapon_name]
    set_idle_action(arm)

    pb = arm.pose.bones[bone_name]
    # Note: Blender BONE parent attaches child origin at the bone's TAIL!
    bone_world = arm.matrix_world @ pb.matrix
    bone_head = arm.matrix_world @ pb.head
    bone_tail = arm.matrix_world @ pb.tail
    fist_world = bone_head.lerp(bone_tail, 0.35)

    # Build desired world-space rotation matrix for weapon:
    # weapon local -Z -> desired_weapon_neg_z_world_dir (so local +Z = -dir)
    w_z = (-mathutils.Vector(desired_weapon_neg_z_world_dir)).normalized()
    x_hint = mathutils.Vector(desired_weapon_x_hint).normalized()
    w_y = w_z.cross(x_hint).normalized()
    w_x = w_y.cross(w_z).normalized()
    w_rot_world = mathutils.Matrix((
        (w_x.x, w_y.x, w_z.x),
        (w_x.y, w_y.y, w_z.y),
        (w_x.z, w_y.z, w_z.z),
    )).to_4x4()

    # Scale weapon mesh around origin and compute desired world transform
    w_scale_mat = mathutils.Matrix.Scale(scale_factor, 4)
    grip_vec = mathutils.Vector(grip_local_offset) * scale_factor
    w_origin_world = fist_world - (w_rot_world.to_3x3() @ grip_vec)
    w_world = mathutils.Matrix.Translation(w_origin_world) @ w_rot_world @ w_scale_mat

    # For parent_type='BONE' with matrix_parent_inverse=Identity:
    # child_world = arm.matrix_world @ pb.matrix @ Translation(0, pb.length, 0) @ local_mat
    bone_parent_world = bone_world @ mathutils.Matrix.Translation((0.0, pb.length, 0.0))
    local_mat = bone_parent_world.inverted() @ w_world

    wep.parent = arm
    wep.parent_type = "BONE"
    wep.parent_bone = bone_name
    wep.matrix_parent_inverse = mathutils.Matrix.Identity(4)
    wep.matrix_basis = local_mat
    bpy.context.view_layer.update()

    # Verify evaluated world-space bounds at Idle frame 12
    deps = bpy.context.evaluated_depsgraph_get()
    w_ev = wep.evaluated_get(deps)
    wpts = [w_ev.matrix_world @ v.co for v in wep.data.vertices]
    zs = [p.z for p in wpts]
    xs = [p.x for p in wpts]
    ys = [p.y for p in wpts]
    print(
        f"FIXED {glb_name} ({weapon_name}): "
        f"world X=({min(xs):.3f}..{max(xs):.3f}) Y=({min(ys):.3f}..{max(ys):.3f}) Z=({min(zs):.3f}..{max(zs):.3f}) "
        f"fist=({fist_world.x:.3f},{fist_world.y:.3f},{fist_world.z:.3f}) "
        f"actions={[a.name for a in bpy.data.actions]}"
    )

    bpy.ops.object.select_all(action="DESELECT")
    arm.select_set(True)
    for o in bpy.data.objects:
        if o.type == "MESH":
            o.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_skins=True,
        export_animations=True,
        export_animation_mode="ACTIONS",
        export_materials="EXPORT",
    )
    print(f"  EXPORTED {path} ({os.path.getsize(path)/1024:.1f} KB)")


def open_castle_gate():
    path = os.path.join(RTS_DIR, "RTS_CastleGate.glb")
    reset_scene()
    bpy.ops.import_scene.gltf(filepath=path)
    obj = next(o for o in bpy.data.objects if o.type == "MESH")
    mesh = obj.data

    # Identify all vertices used exclusively by 'Metal' polygons (the vertical portcullis bars)
    metal_idx = next((i for i, m in enumerate(mesh.materials) if m and m.name == "Metal"), None)
    if metal_idx is None:
        raise RuntimeError("Metal material not found in RTS_CastleGate.glb")

    metal_verts = set()
    other_verts = set()
    for poly in mesh.polygons:
        target = metal_verts if poly.material_index == metal_idx else other_verts
        for vi in poly.vertices:
            target.add(vi)

    shared = metal_verts & other_verts
    if shared:
        print(f"  WARNING: {len(shared)} shared verts between Metal and other mats")

    pure_metal = metal_verts - other_verts
    mw = obj.matrix_world
    mwi = mw.inverted()
    z_vals = [(mw @ mesh.vertices[vi].co).z for vi in pure_metal]
    z_min, z_max = min(z_vals), max(z_vals)
    target_z_min = 2.75  # Clear doorway headroom above 2.05m player height
    moved = 0
    for vi in pure_metal:
        wp = mw @ mesh.vertices[vi].co
        if wp.z < z_max - 0.01:
            t = (wp.z - z_min) / max(1e-5, z_max - z_min)
            wp.z = target_z_min + t * (z_max - target_z_min)
            mesh.vertices[vi].co = mwi @ wp
            moved += 1
    mesh.update()

    # Check if any Wood polygon blocks the inner doorway |x| < 1.65, z < 2.75
    wood_idx = next((i for i, m in enumerate(mesh.materials) if m and m.name == "Wood"), None)
    blocking_wood = 0
    if wood_idx is not None:
        for poly in mesh.polygons:
            if poly.material_index != wood_idx:
                continue
            pts = [mw @ mesh.vertices[vi].co for vi in poly.vertices]
            if all(abs(p.x) < 1.65 and p.z < 2.75 for p in pts):
                blocking_wood += 1
    print(f"GATE OPENED: raised {moved} Metal portcullis verts from Z={z_min:.2f}..{z_max:.2f} -> {target_z_min:.2f}..{z_max:.2f}; blocking_wood_faces={blocking_wood}")

    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
    )
    print(f"  EXPORTED {path} ({os.path.getsize(path)/1024:.1f} KB)")


def render_preview():
    reset_scene()
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "TEXTURE"
    scene.display.shading.show_object_outline = True
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 650
    scene.render.filepath = PREVIEW_OUT

    def place_char(fn, px, pz, rot_z=0.0):
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=os.path.join(HERO_DIR, fn))
        added = [o for o in bpy.data.objects if o not in before]
        arm = next((o for o in added if o.type == "ARMATURE"), None)
        if arm:
            set_idle_action(arm)
            arm.location = (px, 0.0, pz)
            arm.rotation_euler = (0.0, 0.0, rot_z)

    # Top-left: Anne front, Anne 3/4; Top-right: Henry front, Henry 3/4
    place_char("NPC_Explorer_Anne.glb", -4.4, 0.6, math.radians(0))
    place_char("NPC_Explorer_Anne.glb", -2.3, 0.6, math.radians(-55))
    place_char("NPC_Bard_Henry.glb", 0.2, 0.6, math.radians(0))
    place_char("NPC_Bard_Henry.glb", 2.3, 0.6, math.radians(-55))

    # Right: Open Castle Gate (scaled down to fit cleanly beside characters)
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(RTS_DIR, "RTS_CastleGate.glb"))
    added = [o for o in bpy.data.objects if o not in before]
    gate = next(o for o in added if o.type == "MESH")
    gate.scale = (0.30, 0.30, 0.30)
    gate.location = (5.4, 0.0, 0.2)

    # Ground strip for visual grounding check
    bpy.ops.mesh.primitive_plane_add(size=18.0, location=(0.5, 0.0, 0.2))
    gnd = bpy.context.active_object
    gnd.scale = (1.2, 0.5, 1.0)
    mat = bpy.data.materials.new("GroundMat")
    mat.diffuse_color = (0.32, 0.36, 0.42, 1.0)
    gnd.data.materials.append(mat)

    cam_data = bpy.data.cameras.new("Cam")
    cam = bpy.data.objects.new("Cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.location = (0.6, -11.5, 1.8)
    cam.rotation_euler = (math.radians(85), 0.0, 0.0)
    cam_data.lens = 36
    bpy.ops.render.render(write_still=True)
    print(f"PREVIEW SAVED: {PREVIEW_OUT}")


if __name__ == "__main__":
    # Anne (智敏): DoubleAxe blade is at local -Z (-0.717..-0.213), handle grip at local Z = +0.05.
    # Hold upright with blade pointing UP & slightly forward/outward so it clears her torso & head.
    place_weapon_in_hand(
        glb_name="NPC_Explorer_Anne.glb",
        weapon_name="Weapon_DoubleAxe",
        bone_name="Middle1.L",
        grip_local_offset=(0.0, 0.0, 0.04),
        desired_weapon_neg_z_world_dir=(0.24, -0.18, 0.95),
        desired_weapon_x_hint=(1.0, 0.2, 0.0),
        scale_factor=0.84,
    )

    # Henry (特效師Kenny): Lute body is at local -Z (-0.930..-0.280), narrow neck at local Z = +0.05..+0.35.
    # Grip the neck in left fist with the round lute body rising cleanly beside/in front of his left side.
    place_weapon_in_hand(
        glb_name="NPC_Bard_Henry.glb",
        weapon_name="Weapon_Lute",
        bone_name="Middle1.L",
        grip_local_offset=(0.0, 0.0, 0.10),
        desired_weapon_neg_z_world_dir=(0.28, -0.30, 0.91),
        desired_weapon_x_hint=(1.0, 0.0, 0.0),
        scale_factor=0.80,
    )

    open_castle_gate()
    render_preview()
