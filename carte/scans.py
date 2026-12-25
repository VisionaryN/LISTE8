"""Prépare les modèles scannés Poly Haven (CC0) : allègement + textures. Usage : python scans.py <dossier des gltf téléchargés>"""
import bpy, sys, os, shutil, numpy as np
from PIL import Image
ICI = os.path.dirname(os.path.abspath(__file__)); PH = sys.argv[1]
# nom final : (modèle, objets, triangles voulus, textures {matière gltf: préfixe})
L = {'rocher_0': ('namaqualand_boulder_03', None, 2600), 'rocher_1': ('namaqualand_boulder_04', None, 2600), 'rocher_2': ('boulder_01', None, 2600), 'rocher_3': ('namaqualand_boulder_05', None, 2200),
     'gazania_0': ('flower_gazania', ['flower_gazania_f_LOD0'], 0), 'gazania_1': ('flower_gazania', ['flower_gazania_h_LOD0'], 0), 'gazania_2': ('flower_gazania', ['flower_gazania_e_LOD0'], 0),
     'pervenche_0': ('periwinkle_plant', ['periwinkle_plant_03_LOD0'], 0), 'pervenche_1': ('periwinkle_plant', ['periwinkle_plant_04_LOD0'], 0), 'ursinia': ('flower_ursinia', ['flower_ursinia_b_LOD0'], 0),
     'exotique_0': ('anthurium_botany_01', ['anthurium_botany_01_a'], 5000), 'exotique_1': ('anthurium_botany_01', ['anthurium_botany_01_b'], 5000), 'pachira': ('pachira_aquatica_01', ['pachira_aquatica_01_leaves_c', 'pachira_aquatica_01_bark_c'], 0),
     'pot_fleuri': ('potted_plant_01', None, 16000), 'table_bistrot': ('outdoor_table_chair_set_01', None, 5000), 'chaise_plastique': ('plastic_monobloc_chair_01', None, 1500), 'plaque_egout': ('water_manhole_cover', None, 1200), 'poubelle': ('metal_trash_can', ['metal_trash_can'], 3000), 'ardoise': ('standing_chalkboard_01', None, 1500), 'jardiniere': ('planter_box_02', None, 2500)}
faits = {}
for nom, (n, obs, cible) in L.items():
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{PH}/{n}/{n}.gltf'); K = [o for o in bpy.data.objects if o.type == 'MESH' and (obs is None or o.name in obs)]
    if not K: K = [o for o in bpy.data.objects if o.type == 'MESH'][:1]; print('  objets :', [o.name for o in bpy.data.objects])
    tot = sum(len(o.data.polygons) for o in K); V, F, UV, MI, mats = [], [], [], [], []
    for o in K:
        if cible and tot > cible: w = o.modifiers.new('w', 'WELD'); w.merge_threshold = .0005; d = o.modifiers.new('d', 'DECIMATE'); d.ratio = cible / tot
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    for o in K:
        e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); W = np.array(o.matrix_world); P = np.array([v.co[:] for v in me.vertices]); P = P @ W[:3, :3].T + W[:3, 3]; uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); b = sum(len(x) for x in V); V.append(P); T = np.array([t.vertices[:] for t in me.loop_triangles]); F.append(T + b); UV.append(uv[np.array([t.loops[:] for t in me.loop_triangles])])
        lut = []
        for m in o.data.materials:
            pre = 'scan_' + m.name.split('.')[0]; lut.append(pre)
            if pre in faits: continue
            faits[pre] = 1; b_ = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED')
            for x in m.node_tree.nodes:
                if x.type != 'TEX_IMAGE': continue
                f = bpy.path.abspath(x.image.filepath) or None; src = None; base = x.image.name.lower()
                a = np.zeros(x.image.size[0] * x.image.size[1] * 4, 'f4'); x.image.pixels.foreach_get(a); A = (a.reshape(x.image.size[1], x.image.size[0], 4)[::-1] * 255).clip(0, 255).astype('uint8')
                if 'diff' in base or 'col' in base:
                    if n in ('anthurium_botany_01', 'pachira_aquatica_01') and A[..., 3].min() == 255: A = A.copy(); A[..., 3] = np.where(A[..., :3].max(-1) < 14, 0, 255)
                    al = A[..., 3].min() < 200; im = Image.fromarray(A if al else A[..., :3]); im = im.resize((1024, 1024)) if im.width > 1024 else im; im.save(f'{ICI}/textures/{pre}_diff.' + ('png' if al else 'jpg'), quality=88)
                elif 'nor' in base: Image.fromarray(A[..., :3]).resize((1024, 1024)).save(f'{ICI}/textures/{pre}_nor.jpg', quality=88)
                elif 'rough' in base or 'arm' in base: Image.fromarray(np.repeat(A[..., 1:2], 3, 2)).resize((512, 512)).save(f'{ICI}/textures/{pre}_rough.jpg', quality=85)
        mi = np.array([t.material_index for t in me.loop_triangles]); idx = []
        for p in lut:
            if p not in mats: mats.append(p)
            idx.append(mats.index(p))
        MI.append(np.array(idx)[mi])
    P = np.concatenate(V); c = (P.min(0) + P.max(0)) / 2; P -= (c[0], c[1], 0 if not nom.startswith('rocher') else c[2]) if nom not in () else 0
    if nom.startswith('rocher'): P *= 2.1 / np.ptp(P, 0).max()
    np.savez_compressed(f'{ICI}/scans/{nom}.npz', v=P.astype('f4'), f=np.concatenate(F).astype('i4'), uv=np.concatenate(UV).astype('f4'), m=np.concatenate(MI).astype('i1'), mats=np.array(mats)); print(nom, sum(map(len, F)), np.ptp(P, 0).round(2), mats, flush=True)
