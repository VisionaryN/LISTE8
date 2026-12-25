"""Place le skateur dans une scène d'après une posture de la physique (mêmes règles que Skater.cpp dans Unreal)."""
import json, numpy as np, bpy
from mathutils import Matrix
u = lambda v: np.array(v, float) / (np.linalg.norm(v) or 1)
def repere(z, devant): z = u(z); y = -np.array(devant, float); y = u(y - z * y.dot(z)); return np.c_[np.cross(y, z), y, z]
def pose(fichier, nom):
    q = json.load(open(fichier))[nom]; c, s = np.cos(q['cap']), np.sin(q['cap']); n = u(q['n']); av = np.array((c, s, 0)); av = u(av - n * av.dot(n)); B = np.c_[av, np.cross(n, av), n]; O = np.array(q['pos'])
    def met(m, p, R): 
        o = bpy.data.objects.new(m, bpy.data.meshes['A:sk_' + m]); M_ = np.eye(4); M_[:3, :3] = B @ R; M_[:3, 3] = O + B @ np.array(p, float); o.matrix_world = Matrix(M_.tolist()); bpy.context.scene.collection.objects.link(o)
    P = {k: np.array(v) for k, v in q.items() if isinstance(v, list)}; face = np.array((.12, -1, 0)); buste = P['buste'] - P['hanche']
    met('buste', P['hanche'], repere(buste, face)); met('bassin', P['hanche'], repere(buste * .4 + np.array((0, 0, .5)), face)); met('tete', P['tete'] - np.array((0, 0, .1)), repere((0, 0, 1), (.9, -.55, -.08)))
    for k in 'gd':
        met('cuisse', P['hanche'] + np.array((.085 if k == 'g' else -.085, 0, -.03)), repere(P['genou' + k] - P['hanche'] - np.array((.085 if k == 'g' else -.085, 0, -.03)), face)); met('mollet', P['genou' + k], repere(P['pied' + k] - P['genou' + k], face)); met('chaussure', P['pied' + k], repere((0, 0, 1), (.45 if k == 'g' else -.1, -1, 0)))
        met('bras', P['epaule' + k], repere(P['coude' + k] - P['epaule' + k], face)); met('avant_bras', P['coude' + k], repere(P['main' + k] - P['coude' + k], face))
    a, b = q['lacet'], q['roulis']; Rz = np.array(((np.cos(a), -np.sin(a), 0), (np.sin(a), np.cos(a), 0), (0, 0, 1))); Rx = np.array(((1, 0, 0), (0, np.cos(b), -np.sin(b)), (0, np.sin(b), np.cos(b)))); met('planche', (0, 0, .0705), Rz @ Rx)
