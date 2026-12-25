"""Place le skateur dans une scène d'après une posture de la physique (mêmes règles que Skater.cpp dans Unreal)."""
import json, numpy as np, bpy
from mathutils import Matrix
u = lambda v: np.array(v, float) / (np.linalg.norm(v) or 1)
def repere(z, devant): z = u(z); y = -np.array(devant, float); y = u(y - z * y.dot(z)); return np.c_[np.cross(y, z), y, z]
def pose(fichier, nom):
    q = json.load(open(fichier))[nom]; c, s = np.cos(q['cap']), np.sin(q['cap']); n = u(q['n']); av = np.array((c, s, 0)); av = u(av - n * av.dot(n)); B = np.c_[av, np.cross(n, av), n]; O = np.array(q['pos'])
    import corps as CO
    P = {k: np.array(v, float) for k, v in q.items() if isinstance(v, list)}; face = (.12, -1, 0); J = dict(hanche=P['hanche'], buste=P['buste'], tete=P['tete'])
    for i, k in ((0, 'g'), (1, 'd')): J.update({f'genou{i}': P['genou' + k], f'pied{i}': P['pied' + k], f'coude{i}': P['coude' + k], f'main{i}': P['main' + k]})
    J = CO.complete(J, face); R1 = CO.reperes(J, face, (.9, -.55, -.08), dir_pied=((.45, -1, 0), (-.1, -1, 0))); rm = dict(peau='peau', levres='levres', oeil='oeil', iris='iris', cheveux='cheveux', coiffe='casquette', haut='tshirt', bas='jean', chaussure='chaussure', semelle='semelle'); M_ = np.eye(4); M_[:3, :3] = B; M_[:3, 3] = O
    for r, V, F, W in CO.habille(False, SKATEUR, True):
        me = bpy.data.meshes.new('sk_' + r); me.from_pydata(CO.pose(V, W, CO.REPOS[False], R1).tolist(), [], F.tolist()); me.materials.append(bpy.data.materials[rm[r]]); me.shade_smooth(); uv = me.uv_layers.new(name='UVMap'); uv.data.foreach_set('uv', uv_boite(V, F).ravel()); o = bpy.data.objects.new('sk_' + r, me); o.matrix_world = Matrix(M_.tolist()); bpy.context.scene.collection.objects.link(o)
    a, b = q['lacet'], q['roulis']; Rz = np.array(((np.cos(a), -np.sin(a), 0), (np.sin(a), np.cos(a), 0), (0, 0, 1))); Rx = np.array(((1, 0, 0), (0, np.cos(b), -np.sin(b)), (0, np.sin(b), np.cos(b)))); o = bpy.data.objects.new('planche', bpy.data.meshes['A:sk_planche']); M_[:3, :3] = B @ Rz @ Rx; M_[:3, 3] = O + B @ np.array((0, 0, .0705)); o.matrix_world = Matrix(M_.tolist()); bpy.context.scene.collection.objects.link(o)
SKATEUR = dict(haut='tshirt', bas='jean', pieds='chaussure', tete='casquette')
def uv_boite(V, F, t=.45):                                             # projection boîte sur la pose de repos : le tissu ne glisse pas quand le corps bouge
    P = V[F]; n = np.abs(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])); k = n.argmax(1)[:, None]; return np.stack([np.where(k == 0, P[..., 1], P[..., 0]), np.where(k == 2, P[..., 1], P[..., 2])], -1).astype('f4') / t
