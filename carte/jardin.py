"""Le jardin des palmiers piquants entre le grand bloc et la fontaine, la bande plantée qui ferme la route, les haies taillées.
Photos de 2013 (jardin, clôture basse en lattes vertes) et photos à 360° de 2019 (mur de la route, clôture en lattes brunes). exec() dans l'espace de noms de scene_fontaine.py, après descentes.py ; à lancer avant restaurants()."""
from shapely.ops import unary_union, substring
from mathutils.bvhtree import BVHTree
PIQUANTS = []                                                          # [x, y, rayon, hauteur] : les palmiers bas où le ballon crève
def bois_lattes(nom, tons, rug=.8):
    s = Mat(nom); at = s.n('ShaderNodeAttribute', attribute_name='ton').outputs['Fac']; rp = s.n('ShaderNodeValToRGB'); s.l(at, rp.inputs[0]); e = rp.color_ramp.elements; e[0].position = 0; e[0].color = (*tons[0], 1); e[1].position = 1; e[1].color = (*tons[-1], 1)
    for k, c in enumerate(tons[1:-1], 1): q = e.new(k / (len(tons) - 1)); q.color = (*c, 1)
    c = rp.outputs[0]; f = s.bruit((60, 60, 3.5), 5, .65); c = s.mix(s.op('MULTIPLY', s.pente(f, .45, .68), .5), c, tuple(x * .45 for x in tons[0])); s.relief(f, .0012); return s.fin(c, rug, Specular_IOR_Level=.3)
def lattes(nom, L, mat, z, haut, larg, pas, ep=.016, rond=False, jeu=0, rg=None):
    """Une clôture de lattes verticales le long d'une ligne : chaque latte a son ton, sa hauteur, son léger penchant."""
    G = LineString(L); V, F, TO = [], [], []; rg = rg or random.Random(3)
    for s in np.arange(pas / 2, G.length, pas):
        p, q = G.interpolate(s), G.interpolate(min(G.length, s + .02)); o_ = G.interpolate(max(0, s - .02)); d = Vector((q.x - o_.x, q.y - o_.y)).normalized(); n = Vector((-d.y, d.x)); h = haut * (1 + rg.uniform(-jeu, jeu)); pe = rg.uniform(-1, 1) * jeu * .35; w = larg / 2 * rg.uniform(.92, 1.06)
        z0 = z(p.x, p.y) if callable(z) else z; pr = [(-w, 0), (w, 0), (w, h - w * (.9 if rond else .25)), (w * .5, h - w * .14), (-w * .5, h - w * .14), (-w, h - w * (.9 if rond else .25))] if rond else [(-w, 0), (w, 0), (w, h - rg.uniform(0, .02)), (-w, h - rg.uniform(0, .02))]; m = len(pr); i = len(V)
        for t in (-ep / 2, ep / 2): V += [(p.x + d.x * (x + pe * y) + n.x * t, p.y + d.y * (x + pe * y) + n.y * t, z0 + y) for x, y in pr]
        F += [tuple(i + k for k in range(m)), tuple(i + m + k for k in range(m))[::-1]] + [(i + k, i + m + k, i + m + (k + 1) % m, i + (k + 1) % m) for k in range(1, m)]; TO += [rg.random()] * (2 * m)
    o = objet(nom, V, F, mat); o.data.attributes.new('ton', 'FLOAT', 'POINT').data.foreach_set('value', TO); return o
def morceaux(L, trous):                                                 # la clôture s'arrête de part et d'autre de chaque gros tronc : trous = (x, y, demi-largeur)
    g = LineString(L); C = sorted((g.project(Point(x, y)), w) for x, y, w in trous); s, o = 0, []
    for c, w in C: o.append((s, c - w)); s = c + w
    return [list(substring(g, a, b).coords) for a, b in o + [(s, g.length)] if b - a > .25]
def cloture_choc(L, z0, z1, ep=.10):
    for a, b in zip(L, L[1:]): l = math.dist(a, b); l > .05 and obstacle(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), (b[0] - a[0], b[1] - a[1]), l + ep * .6, ep, z0, z1)
def planter_vrai(nom, p, rot, e, ez=None):                              # gardé en vrais triangles dans le jeu : l'objet porte le nom du modèle
    o = planter(nom, p, rot, e, ez); o.name = nom; return o
def piquant(nom, x, y, z, rot, e, ez=None, choc=True, pose=True):
    pose and planter_vrai(nom, (x, y, z), rot, e, ez); m = modele(nom); v = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('co', v); v = v.reshape(-1, 3); r_ = float(np.quantile(np.hypot(v[:, 0], v[:, 1]), .93)) * e; PIQUANTS.append([round(x, 2), round(y, 2), round(r_ * .92, 2), round(float(v[:, 2].max()) * (ez or e), 2)])
    if choc and 'ananas' in nom:                                         # le tronc, à huit pans
        for u in ((1, 0), (.7071, .7071)): obstacle((x, y), u, .90 * e, .90 * e, z - .1, z + 1.35 * e)
    elif choc: q = (1.25 if 'trapu' in nom else .62) * e; obstacle((x, y), (1, 0), q, q, z - .1, z + 1.15 * e)
def terre(nom):
    s = Mat(nom); g = s.bruit(3.2, 7, .65); f = s.bruit(34, 6, .7); c = s.mix(s.pente(g, .35, .65), (.060, .041, .027), (.128, .090, .060)); c = s.mix(s.op('MULTIPLY', s.pente(f, .52, .68), .55), c, (.200, .150, .100)); c = s.mix(s.op('MULTIPLY', s.pente(s.vor(14), .20, .08), s.pente(s.bruit(2.0, 4), .45, .6)), c, (.24, .165, .085)); s.relief(s.op('ADD', f, s.op('MULTIPLY', s.vor(17), .6)), .02); return s.fin(c, .95)
def jardin():
    r = random.Random(23); G = [(41.6, 24.9), (43.1, 24.0), (46.2, 26.8), (50.0, 30.0), (56.8, 35.2), (62.2, 39.6), (65.6, 44.2), (68.0, 49.6), (71.5, 53.6)]; g = LineString(G); M = LineString(T.ESP_MUR); global BORD; BORD = g; MX['terre'] = terre('F_terre_jardin')
    # clôture basse en lattes vert foncé, haut arrondi, posée sur la bordure (2013)
    ve = bois_lattes('F_jardin_lattes', [(.012, .034, .020), (.018, .050, .030), (.026, .064, .040)], .5); R = decal(G, .03); t = Tas()
    def ou(x, d): q = LineString(decal(G, d)); p = q.interpolate(min(q.length, x * q.length / g.length)); return p.x, p.y
    GROS = [(*ou(x, .60), e) for x, e in ((6.5, .95), (9.4, .88), (12.2, .98), (16.6, .90), (20.6, .97), (25.0, .92))]; TR = [(44.0, 25.75, .80)] + [(x, y, .47 * e + .17) for x, y, e in GROS]
    for i, q_ in enumerate(morceaux(R, TR)):
        lattes('F_jardin_cloture', q_, ve, ZE + .19, .46, .072, .118, .018, True, .02, random.Random(3 + i)); gl = LineString(q_)
        for z in (.30, .55): t.tube([(*gl.interpolate(x).coords[0], ZE + z) for x in (*np.arange(0, gl.length - .1, .6), gl.length)], .012, 5)
        for x in (.03, gl.length - .03): p, q = gl.interpolate(max(0, x - .03)), gl.interpolate(min(gl.length, x + .03)); t.boite(((p.x + q.x) / 2, (p.y + q.y) / 2), (q.x - p.x, q.y - p.y), .065, .065, ZE + .1, ZE + .68)
        cloture_choc(q_, ZE, ZE + .65, .08)
    L2 = decal(G, .055); gl = LineString(L2)
    for x in np.arange(.05, gl.length, 1.75):
        if any(math.dist(gl.interpolate(x).coords[0], c[:2]) < c[2] + .75 for c in TR): continue
        p, q = gl.interpolate(x), gl.interpolate(min(gl.length, x + .05)); t.boite((p.x, p.y), (q.x - p.x + 1e-6, q.y - p.y), .05, .035, ZE + .1, ZE + .60)
    t.obj('F_jardin_lisses', MX['vert'])
    # la terre, du pied du mur à la bordure
    a = decal(G, .15); w = [M.interpolate(M.project(Point(p))).coords[0] for p in a if M.project(Point(p)) < M.length - .05]; P = Polygon(a[:len(w)] + w[::-1]).buffer(0); V, F = [], []
    for q in (P.geoms if hasattr(P, 'geoms') else [P]):
        c = [Vector((x, y)) for x, y in q.exterior.coords[:-1]]; v, _, f, *_ = delaunay_2d_cdt(c, [], [list(range(len(c)))], 1, 1e-4); i = len(V); V += [(p.x, p.y, ZE + .13) for p in v]; F += [tuple(i + k for k in (f_ if (v[f_[1]] - v[f_[0]]).cross(v[f_[2]] - v[f_[1]]) > 0 else f_[::-1])) for f_ in f]
    objet('F_jardin_terre', V, F, MX['terre'])
    # les palmiers piquants : le gros dattier au bout de l'escalier, les ananas au ras de la bordure, des touffes derrière jusqu'à la fontaine
    te = bpy.data.objects['terrain'].data; po = [tuple(p.vertices) for p in te.polygons if 54 < p.center.x < 78 and 34 < p.center.y < 60]; ix = {v: k for k, v in enumerate(sorted({v for p in po for v in p}))}; bv = BVHTree.FromPolygons([te.vertices[v].co for v in ix], [tuple(ix[v] for v in p) for p in po])
    def pied(x, y): h = bv.ray_cast((x, y, 30), (0, 0, -1))[0]; return max(ZE + .08, h.z - .04) if h else ZE + .08      # près de la fontaine, le jardin monte en talus
    piquant('phenix_trapu', 44.0, 25.75, ZE + .05, .4, .92)
    for k, (x, d, e) in enumerate(((8.0, 1.25, .80), (10.8, 1.25, .78), (14.4, 1.25, 1.05), (18.6, 1.3, 1.0), (22.8, 1.35, 1.0), (27.0, 1.3, 1.05), (31.9, 1.2, .95), (36.4, 1.4, 1.0), (41.6, 1.3, 1.0))): p = ou(x, d); piquant('chamaerops_touffe_%d' % (k % 3), *p, pied(*p), k * 2.4, e)
    for k, (x, y, e) in enumerate(GROS): piquant('phenix_ananas_%d' % (k % 3), x, y, pied(x, y) - .02, k * 1.3 + .4, e)
    for k, (x, d, e) in enumerate(((29.5, 1.25, .95), (34.2, 1.3, 1.0), (39.0, 1.2, .92))): p = ou(x, d); piquant('phenix_ananas_%d' % ((k + 1) % 3), *p, pied(*p) - .03, k * 1.7, e); GROS.append((*p, e))
    for d in (.45, .95, 1.7, 2.4):                                       # bas, serré, au pied des palmes
        q = LineString(decal(G, d))
        for x in np.arange(.3, q.length, .80 if d < 1 else .62):
            p = q.interpolate(x + r.uniform(-.2, .2)); p = (p.x + r.uniform(-.12, .12), p.y + r.uniform(-.12, .12))
            if P.buffer(-.12).contains(Point(p)) and all(math.dist(p, c[:2]) > .85 for c in GROS): planter(r.choice(('buis', 'buis', 'pervenche_0', 'gazania_1', 'pervenche_0') if d < 1 else ('buis', 'buis', 'buis', 'boule_buis')), (*p, ZE + .08), r.uniform(0, 6), r.uniform(.6, .95) if d < 1 else r.uniform(.8, 1.35))
def route():
    r = random.Random(29); Rm = T.MURET_ROUTE; LR = Rm['p']; ZL = Rm['z']; nb = Rm['bande']; BD = Rm['bord']; js = json.load(open(CARTE + '/donnees/mur.json')); h = js['blocs'][-1]; B = rampe.Bloc(h, h['zt'], ZE); haut = ZL - .575; faces = []
    for i, (a, b) in enumerate(zip(LR, LR[1:])):                         # le mur, pierre par pierre, côté place
        l = math.dist(a, b); ux, uy = (b[0] - a[0]) / l, (b[1] - a[1]) / l; P = lambda s, t, a=a, ux=ux, uy=uy: (a[0] + ux * s + uy * t, a[1] + uy * s - ux * t)
        if i == nb + 1: s_ = lambda q, a=a, ux=ux, uy=uy: (B.P(q, 0)[0] - a[0]) * ux + (B.P(q, 0)[1] - a[1]) * uy; bas = [(0, ZE), (s_(B.L), ZE), (s_(h['pal']), B.zt), (s_(h['esc']), B.zt), (s_(0), ZE), (l, ZE)]
        else: z0 = ZE + (.45 if i <= nb else 0); bas = [(0, z0), (l, z0)]
        faces.append((P, Polygon(bas + [(l, haut), (0, haut)]), 0))
    a, b = LR[:2]; l = math.dist(a, b); ux, uy = (b[0] - a[0]) / l, (b[1] - a[1]) / l; faces.append((lambda s, t: (a[0] + ux * s - uy * t, a[1] + uy * s + ux * t), Polygon([(0, T.Z_ROND - .05), (l, T.Z_ROND - .05), (l, haut), (0, haut)]), .40))
    pierres('F_route_pierres', faces, MX['rose'], graine=9)
    for sl in bpy.data.objects['jeu_sol'].material_slots:
        if sl.material.name.split('.')[0] == 'terre': sl.material = MX['terre']
    # la clôture en lattes brunes, juste derrière la bordure
    def off(L, d):                                                       # vers la route
        g = LineString(L).parallel_offset(d, 'right', join_style=2); c = list(g.coords); return c if math.dist(c[0], L[0]) < math.dist(c[-1], L[0]) else c[::-1]
    BK = BD[:8]; Lc = off(BK, .42); mu = bois_lattes('F_route_lattes', [(.075, .036, .020), (.130, .064, .034), (.185, .100, .055), (.240, .150, .092), (.105, .055, .032)]); t = Tas(); GR = T.ANANAS_ROUTE; TR = [(x, y, .47 * e + .17) for x, y, e in GR]
    for q_ in morceaux(Lc, TR):
        lattes('F_route_cloture', q_, mu, ZE + .12, .80, .046, .084, .014, False, .035, r); gl = LineString(q_)
        for dz in (.24, .62): t.tube([(*gl.interpolate(x).coords[0], ZE + .12 + dz) for x in (*np.arange(0, gl.length - .1, .7), gl.length)], .007, 4)
        for x in (0, gl.length): p = gl.interpolate(x); t.tube([(p.x, p.y, ZE), (p.x, p.y, ZE + 1.02)], .034, 7)
        cloture_choc(q_, ZE, ZE + 1.05, .12)
    gp = LineString(off(BK, .455))
    for x in np.arange(.1, gp.length, 1.7):
        p = gp.interpolate(x)
        if all(math.dist((p.x, p.y), c[:2]) > c[2] + .62 for c in TR): t.tube([(p.x, p.y, ZE), (p.x + r.uniform(-.01, .01), p.y + r.uniform(-.01, .01), ZE + 1.0 + r.uniform(-.03, .03))], .032, 7)
    t.obj('F_route_pieux', simple('F_route_pieux', (.115, .066, .040), .85))
    # la plantation : touffes piquantes, washingtonias, cyprès taillés, boules, fleurs basses ; les pins sont déjà là
    Pb = Polygon(BD + LR[1:nb + 1]).buffer(0); lb, lm = LineString(BD), LineString(LR[:nb + 2]); zs = lambda x, y: ZE + .13 + .50 * lb.distance(Point(x, y)) / max(1e-6, lb.distance(Point(x, y)) + lm.distance(Point(x, y))); pins_ = [o.location.xy.copy() for o in bpy.data.objects if o.name.startswith('pin_') and Pb.contains(Point(o.location.xy))]; pris = []
    for o in bpy.data.objects:                                           # les quatre premiers sont posés dans details.py
        if o.name.startswith(('chamaerops_touffe', 'phenix_trapu')) and Pb.contains(Point(o.location.xy)): e = o.scale[0]; pris.append((o.location.x, o.location.y, 1.0 * e)); PIQUANTS.append([round(o.location.x, 2), round(o.location.y, 2), round((2.2 if 'trapu' in o.name else 1.15) * e, 2), round((2.6 if 'trapu' in o.name else 2.4) * e, 2)])
    for k, (x, y, e) in enumerate(GR): piquant('phenix_ananas_%d' % (k % 3), x, y, zs(x, y) - .05, k * 1.1, e, pose=k > 2); pris.append((x, y, 1.3))
    for k, (x, y, e) in enumerate(((-147.55, -160.0, 1.22), (-147.0, -164.9, .95), (-148.6, -170.9, 1.1), (-149.4, -174.0, .9), (-154.0, -183.3, 1.15), (-155.2, -186.0, .95))):
        if any(math.dist((x, y), c[:2]) < 1.5 for c in GR): continue
        piquant('chamaerops_touffe_%d' % (k % 3), x, y, zs(x, y) - .05, k * 1.9, e, choc=False); pris.append((x, y, 1.0 * e))
    no = Tas()
    for x, y, nom, e, ez in ((-148.9, -166.3, 'washingtonia', .62, .60), (-153.3, -179.6, 'washingtonia', .66, .72), (-162.6, -201.3, 'washingtonia', .6, .55), (-149.9, -169.2, None, .30, 4.3), (-151.2, -173.6, None, .27, 3.7), (-156.4, -188.4, None, .32, 4.6), (-160.8, -198.6, None, .28, 3.9)):
        if nom is None:                                                  # cyprès taillé en colonne : un cœur sombre et des feuilles serrées
            z = zs(x, y); no.tourne((x, y), [(e * .55, z), (e * .72, z + .5), (e * .66, z + ez * .6), (.03, z + ez * .97)][::-1], 10); pris.append((x, y, .6))
            for q in np.arange(.12, ez - .15, .20):
                k = max(1, round(5 * (1 - (q / ez) ** 2.2) + .4)); rq = e * .62 * (1 - (q / ez) ** 3)
                for j in range(k): t_ = q * 9 + j * 6.2832 / k; planter('buis', (x + rq * math.cos(t_), y + rq * math.sin(t_), z + q - .08), r.uniform(0, 6), r.uniform(.72, .88), r.uniform(.80, 1.0))
            continue
        planter_vrai(nom, (x, y, zs(x, y) - .05), r.uniform(0, 6), e, ez); pris.append((x, y, .5))
    no.obj('F_route_noyaux', bpy.data.materials.get('haie') or simple('F_noyau_haie', (.012, .020, .008), .95)); x0, y0, x1, y1 = Pb.bounds; coeur = Pb.buffer(-.62); m = n = 0
    while m < 150 and n < 6000:
        n += 1; x, y = r.uniform(x0, x1), r.uniform(y0, y1); p = Point(x, y)
        if not coeur.contains(p) or any(math.dist((x, y), q[:2]) < q[2] * .55 + .18 for q in pris) or any((Vector((x, y)) - q).length < .5 for q in pins_): continue
        av = lb.distance(p) < 1.5; nom = r.choice(('buis', 'gazania_1', 'pervenche_0', 'buis', 'agave') if av else ('buis', 'exotique_0', 'boule_buis', 'buis', 'boule_buis', 'exotique_1')); e = r.uniform(.7, 1.15); (planter_vrai if nom == 'agave' else planter)(nom, (x, y, zs(x, y) - .05), r.uniform(0, 6), e); pris.append((x, y, .55 * e)); m += 1
    # les haies taillées : le volume est dans route_gros.py, ici les feuilles
    n = 0
    for h in json.load(open(CARTE + '/donnees/murets.json'))['haies']:
        S = [((b_[0] - b_[2] * (b_[4] / 2 - .12), b_[1] - b_[3] * (b_[4] / 2 - .12)), (b_[0] + b_[2] * (b_[4] / 2 - .12), b_[1] + b_[3] * (b_[4] / 2 - .12)), .46, 1.22) for b_ in h['bacs']] if h['t'] == 'bac' else [(p[:2], q[:2], .12, 1.12) for p, q in zip(h['p'], h['p'][1:])]; z = min(p[2] for p in h['p'])
        for a, b, z0, z1 in S:
            l = math.dist(a, b); u = ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
            obstacle(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), u, l + .2, .50, z, z + z1 + .06)
            for s in np.arange(.06, l, .21):
                for t_ in (-.14, .14):
                    for dz in np.arange(z0, z1 - .30, .27): planter('buis', (a[0] + u[0] * (s + r.uniform(-.05, .05)) - u[1] * t_, a[1] + u[1] * (s + r.uniform(-.05, .05)) + u[0] * t_, z + dz), r.uniform(0, 6), r.uniform(.92, 1.08), r.uniform(.74, .86)); n += 1
    print('ROUTE', m, 'plantes', n, 'feuilles de haie', len(pins_), 'pins', len(PIQUANTS), 'piquants', flush=True)
def jardins():
    jardin(); route(); PIQUANTS.extend([[-152.9, -206.7, 1.05, 2.4], [-150.7, -202.1, 1.05, 2.4], [-151.9, -204.5, 1.6, 2.2]])
    for q in PIQUANTS:                                                   # les palmes du bas débordent un peu, jamais jusque dans le terrain des petits
        if q[0] > 0: q[2] = round(min(q[2], BORD.distance(Point(q[:2])) + .3), 2)
    json.dump(PIQUANTS, open(CARTE + '/donnees/piquants.json', 'w'))
