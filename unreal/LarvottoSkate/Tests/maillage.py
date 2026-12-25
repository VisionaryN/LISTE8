"""GLB exportés -> Tests/collision.bin (triangles en mètres, repère x est / y nord / z haut) pour tester la physique sans Unreal."""
import json, struct, sys, os, numpy as np
SOL = {'plage': 1, 'fond_marin': 3}; out = []; G = sys.argv[1]
for n in ('jeu_sol', 'jeu_murs', 'jeu_mobilier', 'plage', 'fond_marin', 'plage_batis', 'digues', 'terrain'):
    b = open(f'{G}/{n}.glb', 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); d = b[28 + l:]
    for p in j['meshes'][0]['primitives']:
        def acc(i): a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; k = dict(SCALAR=1, VEC3=3)[a['type']]; t = {5123: 'u2', 5125: 'u4', 5126: 'f4'}[a['componentType']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); return np.frombuffer(d, t, a['count'] * k, o).reshape(-1, k)
        m = j['materials'][p['material']]['name']; P = acc(p['attributes']['POSITION']); T = P[acc(p['indices']).reshape(-1, 3)]; T = np.stack([T[..., 0], -T[..., 2], T[..., 1]], -1).reshape(-1, 9)
        out.append(np.c_[T, np.full(len(T), SOL.get(n, 2 if m == 'herbe' else 0))].astype('f4'))
o = np.concatenate(out); o.tofile(sys.argv[2]); print(len(o), 'triangles de collision')
