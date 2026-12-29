import bpy
import os
import math
import mathutils

SRC_DIR = r"C:\Users\user\Desktop\Models\Ultimate RPG Items Bundle-glb"
HERO_OUT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\hero"
PROP_OUT = r"C:\Users\user\Documents\GitHub\kennethmathsworld\dse-quest\models\props"
PREVIEW_OUT = r"C:\Users\user\.gemini\antigravity\brain\57c3ef02-740e-4c90-aab3-a61d9f93f3a7\scratch\rpg_pack_preview.png"

os.makedirs(HERO_OUT, exist_ok=True)
os.makedirs(PROP_OUT, exist_ok=True)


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


def join_and_apply(meshes):
    bpy.ops.object.select_all(action='DESELECT')
    for m in meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    # Remove any non-mesh leftovers (empties, lights, cameras)
    for o in list(bpy.data.objects):
        if o != obj:
            bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return obj


def check_no_purple(obj, label):
    for mat in obj.data.materials:
        if not mat:
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if mat.node_tree else None
        if bsdf:
            c = bsdf.inputs['Base Color'].default_value
            r, g, b = c[0], c[1], c[2]
            if r > 0.25 and b > 0.25 and g < min(r, b) * 0.65:
                print(f"  [WARN] Potential purple in {label}/{mat.name}: ({r:.2f},{g:.2f},{b:.2f})")


def convert_item(src_name, out_path, scale_mode, target_val, align_mode, rot_euler=(0, 0, 0), mat_override=None, is_hero=False):
    reset_scene()
    src_path = os.path.join(SRC_DIR, src_name)
    if not os.path.exists(src_path):
        raise FileNotFoundError(f"Missing source file: {src_path}")
    bpy.ops.import_scene.gltf(filepath=src_path)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    if not meshes:
        raise RuntimeError(f"No meshes in {src_name}")

    obj = join_and_apply(meshes)

    if any(abs(a) > 1e-6 for a in rot_euler):
        obj.rotation_mode = 'XYZ'
        obj.rotation_euler = rot_euler
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)

    mn, mx = world_bbox([obj])
    dims = mx - mn
    if scale_mode == 'height':
        denom = max(dims.z, 1e-5)
    elif scale_mode == 'max':
        denom = max(dims.x, dims.y, dims.z, 1e-5)
    else:
        raise ValueError(scale_mode)
    s = target_val / denom
    obj.scale = (s, s, s)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    mn, mx = world_bbox([obj])
    cx = (mn.x + mx.x) * 0.5
    cy = (mn.y + mx.y) * 0.5
    if align_mode == 'ground':
        obj.location = (-cx, -cy, -mn.z)
    elif align_mode == 'center':
        cz = (mn.z + mx.z) * 0.5
        obj.location = (-cx, -cy, -cz)
    elif isinstance(align_mode, tuple) and align_mode[0] == 'grip_z':
        # Place min.z at align_mode[1] (negative = pommel/butt below hand grip at Z=0)
        obj.location = (-cx, -cy, align_mode[1] - mn.z)
    else:
        raise ValueError(align_mode)
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)

    if mat_override:
        mat_override(obj)

    if is_hero:
        check_no_purple(obj, os.path.basename(out_path))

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
    print(f"EXPORTED {os.path.basename(out_path)} | {kb:.1f} KB | polys={len(obj.data.polygons)} | "
          f"dims=[{mx.x-mn.x:.3f}, {mx.y-mn.y:.3f}, {mx.z-mn.z:.3f}] | "
          f"min=[{mn.x:.3f}, {mn.y:.3f}, {mn.z:.3f}] max=[{mx.x:.3f}, {mx.y:.3f}, {mx.z:.3f}]")


def tint_potion_ruby(obj):
    for mat in obj.data.materials:
        if not mat or not mat.node_tree:
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf:
            continue
        if 'glass' in mat.name.lower():
            # Vibrant ruby-red filled HP potion tint (linear sRGB)
            bsdf.inputs['Base Color'].default_value = (0.82, 0.10, 0.16, 1.0)
            bsdf.inputs['Roughness'].default_value = 0.18
            if 'Metallic' in bsdf.inputs:
                bsdf.inputs['Metallic'].default_value = 0.08
            if 'Emission Color' in bsdf.inputs:
                bsdf.inputs['Emission Color'].default_value = (0.75, 0.08, 0.14, 1.0)
            if 'Emission Strength' in bsdf.inputs:
                bsdf.inputs['Emission Strength'].default_value = 0.25


def boost_claymore_warm_gold(obj):
    # Ensure Claymore has zero purple and warm gold-steel-crimson polish
    for mat in obj.data.materials:
        if not mat or not mat.node_tree:
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf:
            continue
        if mat.name.lower() == 'lightred':
            bsdf.inputs['Base Color'].default_value = (0.72, 0.16, 0.10, 1.0)
            bsdf.inputs['Roughness'].default_value = 0.35
        elif mat.name.lower() == 'red':
            bsdf.inputs['Base Color'].default_value = (0.55, 0.06, 0.06, 1.0)
            bsdf.inputs['Roughness'].default_value = 0.38
        elif mat.name.lower() == 'darksteel':
            bsdf.inputs['Base Color'].default_value = (0.36, 0.38, 0.42, 1.0)
            bsdf.inputs['Metallic'].default_value = 0.62
            bsdf.inputs['Roughness'].default_value = 0.30


def main():
    print("=== EXPORTING 5 HERO GEAR GLBs ===")
    # Spear: shaft along Z, total height 0.72m, butt at -0.18, tip at +0.54
    convert_item("Spear.glb", os.path.join(HERO_OUT, "Hero_Spear.glb"),
                 'height', 0.72, ('grip_z', -0.18), is_hero=True)
    # Bow: rotate +90deg around Z so bow belly faces -Y (+Z forward in Three.js) and string faces +Y (toward hero)
    convert_item("Wooden Bow.glb", os.path.join(HERO_OUT, "Hero_Bow.glb"),
                 'height', 0.48, 'center', rot_euler=(0, 0, math.radians(90)), is_hero=True)
    # Double Axe: along Z, blades on X, height 0.58m, handle butt at -0.14
    convert_item("Axe Double.glb", os.path.join(HERO_OUT, "Hero_Axe.glb"),
                 'height', 0.58, ('grip_z', -0.14), is_hero=True)
    # Claymore: along Z, crossguard on X, height 0.68m, pommel at -0.12
    convert_item("Claymore.glb", os.path.join(HERO_OUT, "Hero_Claymore.glb"),
                 'height', 0.68, ('grip_z', -0.12), mat_override=boost_claymore_warm_gold, is_hero=True)
    # Shield Celtic Golden: centered at (0,0,0), height 0.42m
    convert_item("Shield Celtic Golden.glb", os.path.join(HERO_OUT, "Hero_Shield_Golden.glb"),
                 'height', 0.42, 'center', is_hero=True)

    print("=== EXPORTING 5 WORLD PROP GLBs ===")
    convert_item("Potion Bottle.glb", os.path.join(PROP_OUT, "Prop_Potion.glb"),
                 'height', 0.48, 'ground', mat_override=tint_potion_ruby)
    convert_item("Scroll.glb", os.path.join(PROP_OUT, "Prop_Scroll.glb"),
                 'max', 0.62, 'ground')
    convert_item("Open Book.glb", os.path.join(PROP_OUT, "Prop_OpenBook.glb"),
                 'max', 0.68, 'ground')
    convert_item("Coin Pouch.glb", os.path.join(PROP_OUT, "Prop_CoinPouch.glb"),
                 'height', 0.42, 'ground')
    convert_item("Doublesided Hammer.glb", os.path.join(PROP_OUT, "Prop_Hammer.glb"),
                 'height', 0.95, 'ground')

    # Render contact sheet preview of all 10 exported GLBs
    reset_scene()
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'MATERIAL'
    scene.render.resolution_x = 1500
    scene.render.resolution_y = 760
    scene.render.filepath = PREVIEW_OUT

    items = [
        (os.path.join(HERO_OUT, "Hero_Spear.glb"), -4.4, 1.35, 0),
        (os.path.join(HERO_OUT, "Hero_Bow.glb"), -2.2, 1.35, 90),  # side-view so curve is visible
        (os.path.join(HERO_OUT, "Hero_Axe.glb"), 0.0, 1.35, 0),
        (os.path.join(HERO_OUT, "Hero_Claymore.glb"), 2.2, 1.35, 0),
        (os.path.join(HERO_OUT, "Hero_Shield_Golden.glb"), 4.4, 1.35, 0),
        (os.path.join(PROP_OUT, "Prop_Potion.glb"), -4.4, -1.6, 0),
        (os.path.join(PROP_OUT, "Prop_Scroll.glb"), -2.2, -1.6, 0),
        (os.path.join(PROP_OUT, "Prop_OpenBook.glb"), 0.0, -1.6, 0),
        (os.path.join(PROP_OUT, "Prop_CoinPouch.glb"), 2.2, -1.6, 0),
        (os.path.join(PROP_OUT, "Prop_Hammer.glb"), 4.4, -1.6, 0),
    ]
    for path, px, pz, rz in items:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        for o in bpy.data.objects:
            if o not in before and o.parent is None:
                o.rotation_mode = 'XYZ'
                o.rotation_euler = (0, 0, math.radians(rz))
                o.scale = (2.0, 2.0, 2.0)
                o.location = (px, 0, pz)

    cam_data = bpy.data.cameras.new('Cam')
    cam = bpy.data.objects.new('Cam', cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.location = (0, -15.5, 0.4)
    cam.rotation_euler = (math.radians(88), 0, 0)
    cam_data.lens = 42
    bpy.ops.render.render(write_still=True)
    print(f"PREVIEW SAVED: {PREVIEW_OUT}")


if __name__ == "__main__":
    main()
