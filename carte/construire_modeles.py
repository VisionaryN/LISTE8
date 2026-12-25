# Suite de construire_ville.py : modèles répétés (arbres, parasols, rochers...), matières Blender, scène, export.
LOBES = {}
for i in range(3):                                                   # pin parasol, 8 m
    r = random.Random(20 + i); ob = f'A:pin_{i}'; b = r.uniform(-.7, .7), r.uniform(-.7, .7); tr = [(b[0] * t * t, b[1] * t * t, 5.0 * t) for t in np.linspace(0, 1, 6)]; tube(ob, 'ecorce', tr, [.27, .23, .20, .18, .16, .14], 8); lobes = []
    for k in range(6): a = k * 1.047 + r.uniform(-.3, .3); l = r.uniform(1.5, 2.5); e = (tr[-1][0] + math.cos(a) * l, tr[-1][1] + math.sin(a) * l, 6.4 + r.uniform(-.2, .35)); s = tr[3 + k % 3]; tube(ob, 'ecorce', [s, tuple((s[j] + e[j]) / 2 + (0, 0, -.15)[j] for j in range(3)), e], [.10, .08, .04], 6); lobes.append(e)
    lobes.append((tr[-1][0], tr[-1][1], 7.0))
    LOBES[ob] = [((e[0], e[1], e[2] + .05), 1.65, .55) for e in lobes]
def palme(ob, base, a, el, l, w, r, courb):
    p, uvs = [], []; pos = np.array(base, float); el_ = el; n = 6; s = np.array((-math.sin(a), math.cos(a), 0))
    for k in range(n + 1):
        t = k / n; ww = w * (.35 + .65 * math.sin(math.pi * min(1, t * .9 + .12)))
        for q in (-1, 0, 1): p.append(tuple(pos + s * q * ww / 2 + np.array((0, 0, -abs(q) * ww * .22)))); uvs.append((.5 + q * .5, t))
        d = np.array((math.cos(a) * math.cos(el_), math.sin(a) * math.cos(el_), math.sin(el_))); pos = pos + d * l / n; el_ -= courb / n
    tri(ob, 'palme', p, [(k * 3 + q, k * 3 + q + 1, k * 3 + q + 4, k * 3 + q + 3) for k in range(n) for q in (0, 1)], uv=uvs)
r = random.Random(4); ob = 'A:phenix'; tube(ob, 'tronc_palmier', [(0, 0, 0), (.05, 0, 1.5), (0, .05, 3), (0, 0, 4.4)], [.42, .34, .33, .40], 10); boule(ob, 'tronc_palmier', (0, 0, 4.5), .5, .5, r, 8, 5)
for k in range(64): palme(ob, (0, 0, 4.7), k * 2.39996, 1.35 - 1.75 * k / 64, r.uniform(2.9, 3.5), .75, r, r.uniform(1.0, 1.5))
ob = 'A:washingtonia'; tube(ob, 'tronc_palmier', [(0, 0, 0), (.1, 0, 3), (.05, .1, 6.2)], [.24, .17, .15], 8)
for k in range(40): palme(ob, (.05, .1, 6.2), k * 2.39996, 1.4 - 2.2 * k / 40, r.uniform(1.4, 1.8), 1.1, r, r.uniform(1.1, 1.7))
for i in range(2):
    r = random.Random(40 + i); ob = f'A:feuillu_{i}'; tube(ob, 'ecorce', [(0, 0, 0), (.1, 0, 1.4), (0, .1, 3)], [.2, .16, .1], 7)
    for k in range(5): a = k * 1.257; e = (math.cos(a) * r.uniform(.7, 1.3), math.sin(a) * r.uniform(.7, 1.3), r.uniform(3.4, 5.3)); boule(ob, 'haie', e, 1.2, 1.05, r, 9, 6, .3); couronne(ob, 'feuilles', e, 1.6, 1.4, 150, 1.0, r, 0, .6)
r = random.Random(60); ob = 'A:cypres'; tube(ob, 'ecorce', [(0, 0, 0), (0, 0, 2)], .15, 6)
for k in range(7): z = 1.1 + k * 1.15; w = .95 * math.sin(math.pi * (.22 + .78 * (1 - k / 7) * .9)); boule(ob, 'haie', (0, 0, z), w * .8, .8, r, 7, 5); couronne(ob, 'feuilles', (0, 0, z), w, .85, 34, .6, r, 0, .7)
ob = 'A:arbuste'; boule(ob, 'haie', (0, 0, .8), 1.05, .85, r, 9, 5); couronne(ob, 'feuilles', (0, 0, .9), 1.3, 1.1, 90, .6, r, 0, .7)
for coul in ('rouge', 'blanc', 'creme', 'jaune', 'rose', 'paille', 'bleu', 'rayee', 'vert'):  # parasol carré 2 m, 2,3 m de haut
    ob = 'A:parasol_' + coul; tube(ob, 'metal_blanc', [(0, 0, -.3), (0, 0, 2.35)], .025, 6); m = 'toile_' + coul; nb = 4 if coul != 'paille' else 12; q = [(1.38 * math.cos((k + .5) * 6.2832 / nb), 1.38 * math.sin((k + .5) * 6.2832 / nb)) for k in range(nb)]
    p = [(x, y, 1.98) for x, y in q] + [(0, 0, 2.42)] + [(x, y, 1.82) for x, y in q]; tri(ob, m, p, [f for k in range(nb) for f in ((k, (k + 1) % nb, nb), (nb, (k + 1) % nb, k), (nb + 1 + k, nb + 1 + (k + 1) % nb, (k + 1) % nb, k), (k, (k + 1) % nb, nb + 1 + (k + 1) % nb, nb + 1 + k))])
ob = 'A:transat'; boite(ob, 'toile_blanc', (.25, 0), (1, 0), 1.3, .6, .30, .38); boite(ob, 'toile_blanc', (-.65, 0), (-1, 0), .62, .6, .30, .38, .35)
for x in (-.35, .8): boite(ob, 'metal_blanc', (x, 0), (1, 0), .05, .56, 0, .30)
ob = 'A:lampadaire'; tube(ob, 'metal_blanc', [(0, 0, 0), (0, 0, 5.5), (.25, 0, 7.4), (1.0, 0, 8.6), (2.0, 0, 9.0)], [.10, .075, .06, .05, .045], 8); tube(ob, 'metal_blanc', [(0, 0, 5.5), (-.2, 0, 7.0), (-.8, 0, 7.9), (-1.5, 0, 8.1)], [.07, .06, .05, .04], 8)
for x, z in ((2.2, 8.98), (-1.7, 8.08)): boite(ob, 'metal_blanc', (x, 0), (1, 0), .7, .26, z, z + .1)
for i in range(4):                                                   # rochers anguleux d'enrochement
    r = random.Random(80 + i); bm = __import__('bmesh').new(); __import__('bmesh').ops.create_icosphere(bm, subdivisions=3, radius=1.0); pl = [(dirh(r), r.uniform(.55, .85)) for _ in range(13)]; P_ = []
    for v in bm.verts:
        q = np.array(v.co); 
        for d, h_ in pl: e = q.dot(d) - h_; q = q - d * e if e > 0 else q
        P_.append(tuple(q * (1.15, .95, .8) * (1 + .05 * noise.noise(tuple(q * 3 + i)))))
    tri(f'A:rocher_{i}', 'roche', P_, [tuple(v.index for v in f.verts) for f in bm.faces]); bm.free()
exec(open(ICI + '/skateur.py').read())
boule('A:bouee', 'toile_jaune', (0, 0, .2), .45, .45, r, 10, 6, 0)

exec(compile(open(ICI + '/modeles_details.py').read(), 'modeles_details.py', 'exec'))
exec(compile(open(ICI + '/rameaux.py').read(), 'rameaux.py', 'exec'))

# ================= matières Blender =================
def srgb(c): return tuple(((v / 255) / 12.92 if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4) for v in c)
def image(f, nc=False):
    i = bpy.data.images.load(f, check_existing=True)
    if nc: i.colorspace_settings.name = 'Non-Color'
    return i
def teinte_finale(nom):                                             # n=1 : « c » est la couleur moyenne voulue, la texture est normalisée
    d = MATS[nom]; c = [v * d.get('k', 1) for v in srgb(d.get('c', (255, 255, 255)))]
    if 'tex' in d and d['tex'] in NORMALISE:
        a = np.asarray(Image.open(TEX + d['tex'] + '_diff.jpg').convert('RGB').resize((64, 64))).astype(float) / 255; a = np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).reshape(-1, 3).mean(0); c = [x / m for x, m in zip(srgb(d.get('c', (255, 255, 255))), a)]
    d['mul'] = [round(x, 4) for x in c]; return c
NORMALISE = ('denim', 'jersey', 'enduit', 'beton', 'sable', 'roche', 'bois', 'ecorce', 'tronc_palmier', 'herbe', 'asphalte')
def ombre_douce(d, N_, L_, b, tx):                                  # relief et lumière traversante des feuilles
    f = TEX + d['masque'] + '_nor.jpg'
    if os.path.exists(f): n = N_.new('ShaderNodeNormalMap'); n.inputs[0].default_value = .6; L_.new(tx(f, True).outputs['Color'], n.inputs['Color']); L_.new(n.outputs[0], b.inputs['Normal'])
    b.inputs['Transmission Weight'].default_value = 0; b.inputs['Subsurface Weight'].default_value = 0
def traverse(d, m, b, t, c):                                         # feuille mince : lumière qui passe au travers + découpe
    nt = m.node_tree; N_, L_ = nt.nodes, nt.links; out = next(n for n in N_ if n.type == 'OUTPUT_MATERIAL'); tl = N_.new('ShaderNodeBsdfTranslucent'); mu = N_.new('ShaderNodeVectorMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = (c[0] * 1.25, c[1] * 1.35, c[2] * .7); L_.new(t.outputs['Color'], mu.inputs[0]); L_.new(mu.outputs[0], tl.inputs['Color']); m1 = N_.new('ShaderNodeMixShader'); m1.inputs[0].default_value = .38; L_.new(b.outputs[0], m1.inputs[1]); L_.new(tl.outputs[0], m1.inputs[2]); tr = N_.new('ShaderNodeBsdfTransparent'); m2 = N_.new('ShaderNodeMixShader'); L_.new(t.outputs['Alpha'], m2.inputs[0]); L_.new(tr.outputs[0], m2.inputs[1]); L_.new(m1.outputs[0], m2.inputs[2]); L_.new(m2.outputs[0], out.inputs[0])
def patine(N_, L_, coul, nom):                                       # salissures et variations : rien n'est uniforme dehors
    g = N_.new('ShaderNodeNewGeometry'); mur_ = nom.startswith(('enduit', 'beton', 'pierre')); mp = N_.new('ShaderNodeVectorMath'); mp.operation = 'MULTIPLY'; mp.inputs[1].default_value = (1, 1, .22) if mur_ else (1, 1, 1); L_.new(g.outputs['Position'], mp.inputs[0]); s = coul
    for sc, a, b_, lo, hi in ((.22, .35, .65, .86, 1.07), (1.7, .38, .70, .87, 1.04), (9.0, .45, .75, .94, 1.03)):
        n = N_.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 7; n.inputs['Roughness'].default_value = .62; L_.new(mp.outputs[0], n.inputs['Vector']); r_ = N_.new('ShaderNodeMapRange'); r_.inputs[1].default_value, r_.inputs[2].default_value, r_.inputs[3].default_value, r_.inputs[4].default_value = a, b_, hi, lo; L_.new(n.outputs[0], r_.inputs[0]); q = N_.new('ShaderNodeVectorMath'); q.operation = 'SCALE'; L_.new(s, q.inputs[0]); L_.new(r_.outputs[0], q.inputs['Scale']); s = q.outputs[0]
    return s
def matiere(nom):
    d = MATS[nom]; m = bpy.data.materials.new(nom); m.use_nodes = True; nt = m.node_tree; N_, L_ = nt.nodes, nt.links; b = next(n for n in N_ if n.type == 'BSDF_PRINCIPLED'); c = teinte_finale(nom)
    b.inputs['Roughness'].default_value = d['r']; b.inputs['Metallic'].default_value = d.get('m', 0); b.inputs['Base Color'].default_value = (*c, 1); m.diffuse_color = (*[min(1, v) for v in c], 1)
    def tx(f, nc=False): t = N_.new('ShaderNodeTexImage'); t.image = image(f, nc); return t
    def teinte(t):
        if 'gris' in d: h = N_.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = 1 - d['gris']; L_.new(t.outputs['Color'], h.inputs['Color']); src = h.outputs[0]
        else: src = t.outputs['Color']
        x = N_.new('ShaderNodeVectorMath'); x.operation = 'MULTIPLY'; x.inputs[1].default_value = c; L_.new(src, x.inputs[0])
        if d.get('ortho') or 'masque' in d or nom.startswith(('scan_', 'jean', 'tissu', 'tshirt')): return x.outputs[0]
        return patine(N_, L_, x.outputs[0], nom)
    if 'tex' in d:
        p = TEX + d['tex']; L_.new(teinte(tx(p + '_diff.jpg')), b.inputs['Base Color'])
        if os.path.exists(p + '_nor.jpg'): n = N_.new('ShaderNodeNormalMap'); L_.new(tx(p + '_nor.jpg', True).outputs['Color'], n.inputs['Color']); L_.new(n.outputs[0], b.inputs['Normal'])
        if os.path.exists(p + '_rough.jpg'): L_.new(tx(p + '_rough.jpg', True).outputs['Color'], b.inputs['Roughness'])
    if 'ortho' in d: L_.new(teinte(tx(DON + d['ortho'] + '.jpg')), b.inputs['Base Color'])
    if 'masque' in d: t = tx(TEX + d['masque'] + ('_diff.png' if d['masque'].startswith('scan_') else '.png')); L_.new(teinte(t), b.inputs['Base Color']); ombre_douce(d, N_, L_, b, tx); traverse(d, m, b, t, c)
    if 'e' in d: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = d['e']
    if 'a' in d and 'eau' not in d: b.inputs['Alpha'].default_value = d['a']
    if d.get('eau'):
        at = N_.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; r1 = N_.new('ShaderNodeValToRGB'); L_.new(at.outputs['Fac'], r1.inputs[0]); e = r1.color_ramp.elements; e[0].color = (.13, .36, .32, 1); e[1].color = (.003, .032, .055, 1); x = e.new(.45); x.color = (.012, .13, .135, 1); L_.new(r1.outputs[0], b.inputs['Base Color'])
        r2 = N_.new('ShaderNodeMapRange'); r2.inputs[1].default_value = 0; r2.inputs[2].default_value = .6; r2.inputs[3].default_value = .12; r2.inputs[4].default_value = .97; L_.new(at.outputs['Fac'], r2.inputs[0]); L_.new(r2.outputs[0], b.inputs['Alpha'])
        g = N_.new('ShaderNodeNewGeometry'); bp = N_.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .35; bp.inputs['Distance'].default_value = .25; s = None
        for sc, k in ((.35, 1), (1.6, .35)):
            n = N_.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 5; L_.new(g.outputs['Position'], n.inputs['Vector']); q = N_.new('ShaderNodeMath'); q.operation = 'MULTIPLY_ADD'; L_.new(n.outputs[0], q.inputs[0]); q.inputs[1].default_value = k; q.inputs[2].default_value = 0
            if s: L_.new(s.outputs[0], q.inputs[2])
            s = q
        L_.new(s.outputs[0], bp.inputs['Height']); L_.new(bp.outputs[0], b.inputs['Normal'])
    return m
for o_ in list(bpy.data.objects): bpy.data.objects.remove(o_)
def finition(me, ob, L_):                                             # arêtes vives des objets manufacturés, normales imposées du feuillage
    if ob.startswith(('A:auto', 'A:scooter', 'A:bus', 'A:table', 'A:chaise', 'A:pot_')): me.set_sharp_from_angle(angle=math.radians(38))
    o_ = 0; N0 = None
    for mat, m in L_:
        q = NORM.get((ob, mat))
        if q:
            if N0 is None: N0 = np.array([v.normal[:] for v in me.vertices])
            for i, n in q.items(): N0[o_ + i] = n
        o_ += len(m.v)
    if N0 is not None: me.normals_split_custom_set_from_vertices(N0.tolist())
MAT = {x: matiere(x) for x in ('tshirt', 'jean', 'casquette', 'peau', 'cheveux', 'levres', 'oeil', 'iris', 'chaussure', 'semelle')}; [setattr(q, 'use_fake_user', True) for q in MAT.values()]; objs = collections.defaultdict(list)
for (ob, mat), m in M.items(): objs[ob].append((mat, m))
scn = bpy.context.scene; mesh_ = {}; ntri = 0
LISSE = ('A:rameau', 'A:arbre', 'A:sk_', 'A:perso', 'A:dormeuse', 'A:gazania', 'A:pervenche', 'A:ursinia', 'A:exotique', 'A:pachira', 'A:pot_', 'A:table_b', 'A:chaise', 'A:auto', 'A:laurier', 'A:boug', 'A:buis', 'A:boule_b', 'A:bouee_p', 'A:serviette', 'A:flott', 'A:rocher', 'A:pin', 'A:feuillu', 'A:phenix', 'A:washing', 'A:arbuste', 'A:cypres')
for ob, L_ in objs.items():
    V, F_, UV, CO, MI, mats_ = [], [], [], [], [], []
    for k, (mat, m) in enumerate(L_):
        o_ = len(V); V += m.v; F_ += [tuple(o_ + i for i in f) for f in m.f]; UV += m.uv; CO += m.c; MI += [k] * len(m.f)
        if mat not in MAT: MAT[mat] = matiere(mat)
        mats_.append(MAT[mat])
    me = bpy.data.meshes.new(ob); me.from_pydata(V, [], F_); [me.materials.append(x) for x in mats_]; me.polygons.foreach_set('material_index', MI); uvl = me.uv_layers.new(name='UVMap'); uvl.data.foreach_set('uv', np.array(UV, 'f4').ravel())
    if len(CO) == len(UV): ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER'); ca.data.foreach_set('color', np.array(CO, 'f4').ravel())
    if ob in ('ville_lointaine', 'montagne', 'terrain', 'plage', 'fond_marin', 'mer') or ob.startswith(LISSE): me.polygons.foreach_set('use_smooth', [True] * len(F_))
    me.update(); finition(me, ob, L_); t = sum(len(f) - 2 for f in F_); ntri += t; print(f'{ob:22} {t:8} triangles', flush=True); mesh_[ob] = me
    if ob.startswith('A:sk_'): me.use_fake_user = True
    if not ob.startswith('A:'): scn.collection.objects.link(bpy.data.objects.new(ob, me))
ci = bpy.data.collections.new('instances'); scn.collection.children.link(ci)
for nom, L_ in INST.items():
    if len(L_) > 5000:                                                  # gazon : duplication par faces, bien plus légère
        a_ = np.array(L_, float); c_, s_ = np.cos(a_[:, 3]) * a_[:, 4] / 2, np.sin(a_[:, 3]) * a_[:, 4] / 2; q = np.stack([a_[:, :3] + np.c_[x * c_ - y * s_, x * s_ + y * c_, 0 * c_] for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 1).reshape(-1, 3); me_ = bpy.data.meshes.new('p_' + nom); me_.from_pydata(q.tolist(), [], np.arange(len(q)).reshape(-1, 4).tolist()); pa = bpy.data.objects.new('p_' + nom, me_); ci.objects.link(pa); pa.instance_type = 'FACES'; pa.use_instance_faces_scale = True; pa.show_instancer_for_render = False; ch = bpy.data.objects.new(nom, mesh_['A:' + nom]); ch.parent = pa; ci.objects.link(ch); continue
    for x, y, z, ro, e, ez in L_: o_ = bpy.data.objects.new(nom, mesh_['A:' + nom]); o_.location = (x, y, z); o_.rotation_euler = (0, 0, ro); o_.scale = (e, e, ez); ci.objects.link(o_)
print('total', ntri, 'triangles ;', {k: len(v) for k, v in INST.items()})
json.dump(RAILS, open(DON + 'rails.json', 'w'), separators=(',', ':')); json.dump({k: v for k, v in INST.items()}, open(DON + 'instances.json', 'w'), separators=(',', ':')); json.dump(MATS, open(DON + 'matieres.json', 'w'), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(sys.argv[1]), compress=False)
if len(sys.argv) > 2:                                                # export pour Unreal : un GLB par objet, matières transparentes à part (Nanite ne les gère pas)
    out = sys.argv[2]; os.makedirs(out, exist_ok=True); man = {}
    transp = {k for k, d in MATS.items() if 'a' in d}
    for ob in objs:
        for suff, L_ in (('', [x for x in objs[ob] if x[0] not in transp]), ('_verre', [x for x in objs[ob] if x[0] in transp])):
            if not L_: continue
            nom = ob.replace('A:', 'modele_') + suff; V, F_, UV, CO, MI = [], [], [], [], []
            for k, (mat, m) in enumerate(L_): o_ = len(V); V += m.v; F_ += [tuple(o_ + i for i in f) for f in m.f]; UV += m.uv; CO += m.c; MI += [k] * len(m.f)
            me = bpy.data.meshes.new(nom); me.from_pydata(V, [], F_); [me.materials.append(MAT[x[0]]) for x in L_]; me.polygons.foreach_set('material_index', MI); me.uv_layers.new(name='UVMap').data.foreach_set('uv', np.array(UV, 'f4').ravel())
            if ob == 'mer': me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER').data.foreach_set('color', np.array(CO, 'f4').ravel())
            if ob in ('ville_lointaine', 'montagne', 'terrain', 'plage', 'fond_marin', 'mer') or ob.startswith(LISSE): me.polygons.foreach_set('use_smooth', [True] * len(F_))
            me.update(); finition(me, ob, L_); a_ = np.array(V); man[nom] = dict(min=a_.min(0).round(2).tolist(), max=a_.max(0).round(2).tolist(), triangles=sum(len(f) - 2 for f in F_), matieres=[x[0] for x in L_])
            o_ = bpy.data.objects.new(nom, me); scn.collection.objects.link(o_); bpy.ops.object.select_all(action='DESELECT'); o_.select_set(True); bpy.context.view_layer.objects.active = o_
            bpy.ops.export_scene.gltf(filepath=f'{out}/{nom}.glb', use_selection=True, export_format='GLB', export_image_format='NONE', export_yup=True, export_animations=False, export_vertex_color='ACTIVE' if ob == 'mer' else 'NONE', export_all_vertex_colors=False); bpy.data.objects.remove(o_)
    json.dump(man, open(out + '/manifeste.json', 'w'), indent=1)
