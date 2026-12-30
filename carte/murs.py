"""Mur de pierre rose monté bloc par bloc, les 4 marches, les dalles grises. exec() dans l'espace de noms de scene_fontaine.py."""
import json, rampe
from shapely.geometry import box as _box
def _matpierre(nom, tons, rug=.86, rel=.012):
    s = Mat(nom); at = s.n('ShaderNodeAttribute', attribute_name='ton').outputs['Fac']; rp = s.n('ShaderNodeValToRGB'); s.l(at, rp.inputs[0]); e = rp.color_ramp.elements; e[0].position = 0; e[0].color = (*tons[0], 1); e[1].position = 1; e[1].color = (*tons[-1], 1)
    for k, c in enumerate(tons[1:-1], 1): q = e.new(k / (len(tons) - 1)); q.color = (*c, 1)
    c = rp.outputs[0]; g = s.bruit(3.2, 7, .62); f = s.bruit(22, 8, .68); c = s.mix(s.op('MULTIPLY', s.pente(g, .38, .66), .45), c, (.62, .435, .285)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(6.5, 5, .6, .6), .52, .70), .5), c, (.38, .185, .105)); c = s.mix(s.op('MULTIPLY', s.pente(f, .55, .72), .4), c, (.30, .20, .145))
    z = s.comp(2); c = s.mix(s.op('MULTIPLY', s.op('MULTIPLY', s.pente(s.bruit((4, 4, .3), 6, .62), .50, .68), s.pente(z, ZE + .2, ZE + 1.9)), .5), c, (.19, .145, .11)); c = s.mix(s.op('MULTIPLY', s.pente(z, ZE + .22, ZE), s.pente(s.bruit(3.5, 5), .32, .6)), c, (.17, .135, .105)); e_ = s.arete(.02); c = s.mix(s.op('MULTIPLY', e_, .35), c, (.68, .51, .37))
    s.relief(s.op('ADD', s.op('MULTIPLY', g, .8), s.op('ADD', s.op('MULTIPLY', f, .55), s.op('MULTIPLY', s.vor(16), .5))), rel); return s.fin(c, rug, Specular_IOR_Level=.3)
def pierres(nom, faces, mat, rang=.30, saillie=(.012, .034), joint=.015, graine=5):
    """faces : (P(s, t) -> x, y, région shapely en (s, z), t du nu du mur). Des blocs taillés, chacun sa longueur, sa teinte, sa saillie."""
    rg = random.Random(graine); V, F, TON = [], [], []
    for P, reg, t0 in faces:
        x0, z0, x1, z1 = reg.bounds; z = z0; k = 0
        while z < z1 - .03:
            h = rang * rg.uniform(.93, 1.07); s = x0 - rg.uniform(0, .9)
            while s < x1:
                l = rg.choice((.42, .62, .8, .95, 1.1, 1.3, 1.55)) * rg.uniform(.92, 1.08); g = _box(s + joint / 2, z + joint / 2, s + l - joint / 2, z + h - joint / 2).intersection(reg); s += l
                for q in (g.geoms if hasattr(g, 'geoms') else [g]):
                    if q.geom_type != 'Polygon' or q.area < .003: continue
                    q = Polygon(q.exterior).simplify(.002); i_ = q.buffer(-.013, join_style=2)
                    if i_.geom_type != 'Polygon' or i_.is_empty: continue
                    a, b = list(q.exterior.coords)[:-1], list(i_.exterior.coords)[:-1]; a = a if q.exterior.is_ccw else a[::-1]; b = b if i_.exterior.is_ccw else b[::-1]
                    if len(a) != len(b): b = a
                    else: r = min(range(len(b)), key=lambda r: math.dist(a[0], b[r])); b = b[r:] + b[:r]
                    d = rg.uniform(*saillie); m = len(a); o = len(V); V += [(*P(x, t0 - .004), y) for x, y in a] + [(*P(x, t0 + d * .55), y) for x, y in a] + [(*P(x, t0 + d), y) for x, y in b]
                    Pt = [Vector(v) for v in V[-m:]]; fl = (Pt[1] - Pt[0]).cross(Pt[2] - Pt[1]); w_ = Vector((*P(0, 1), 0)) - Vector((*P(0, 0), 0)); inv = fl.dot(w_) < 0; G = [tuple(o + 2 * m + i for i in range(m))] + [(o + j * m + i, o + j * m + (i + 1) % m, o + (j + 1) * m + (i + 1) % m, o + (j + 1) * m + i) for j in (0, 1) for i in range(m)]; F += [f[::-1] for f in G] if inv else G; TON += [rg.random()] * (3 * m)
            z += h; k += 1
    o = objet(nom, V, F, mat); o.data.attributes.new('ton', 'FLOAT', 'POINT').data.foreach_set('value', TON); print('PIERRES', nom, len(F), 'faces', flush=True); return o
def murs():
    js = json.load(open(CARTE + '/donnees/mur.json')); rose = MX['rose'] = _matpierre('F_pierre_rose', [(.40, .235, .145), (.50, .315, .195), (.56, .385, .25), (.46, .27, .165), (.60, .44, .30), (.52, .46, .385)])
    faces = []; G = LineString(js['murL']); D = [G.project(Point(p)) for p in js['murL']]; Z = js['zt']
    for (p, q), d0, d1, z0, z1 in zip(zip(js['murL'], js['murL'][1:]), D, D[1:], Z, Z[1:]):
        if p[0] < -80 or d1 - d0 < .05: continue
        l = math.dist(p, q); ux, uy = (q[0] - p[0]) / l, (q[1] - p[1]) / l; P = lambda s, t, p=p, ux=ux, uy=uy, d0=d0: (p[0] + ux * (s - d0) + uy * t, p[1] + uy * (s - d0) - ux * t); faces.append((P, Polygon([(d0, ZE), (d1, ZE), (d1, z1 - .03), (d0, z0 - .03)]), 0))
    # les rangs filent d'un pan à l'autre : on fusionne les pans alignés
    for h in js['blocs']:
        b = rampe.Bloc(h, h['zt'], ZE); tr = [_box(q[0] - .01, ZE + q[2] - (.07 if q[4] == 'grille' else 0), q[1] + .01, ZE + q[3]) for q in h['baies']]; reg = b.region(.17, 0).intersection(_box(-.09, 0, b.L + .15, 50))
        for t in tr: reg = reg.difference(t)
        faces.append((b.P, reg, b.ext))
    pierres('F_pierres_mur', faces, rose); ma = MX['bloc_clair'] = pierre('F_beton_margelle', (.63, .59, .52), (.53, .49, .43), .62, .25, .55)
    for o in ('jeu_murs', 'jeu_mobilier'):                               # béton de la margelle et des bancs : vraie matière usée
        for sl in bpy.data.objects[o].material_slots:
            n_ = sl.material.name.split('.')[0]
            if n_ in ('beton_clair', 'beton'): sl.material = ma if n_ == 'beton_clair' else MX['bloc']
    h = js['blocs'][0]; b = rampe.Bloc(h, h['zt'], ZE); s0, s1 = h['banc']; t = b.ext + 1.35; dalle('F_banc_bloc', [b.P(s0, t), b.P(s1, t)], .56, ZE + .37, ZE + .53, MX['banc'], cote=1 if b.dir else -1, pas=3.03); q = Tas()   # le grand banc devant la porte
    for s in (s0 + .17, s1 - .17): q.boite(b.P(s, t), b.u, .34, .555, ZE - .02, ZE + .371)
    for k in (1, 2, 3): q.boite(b.P(s0 + (s1 - s0) * k / 4, t), b.u, .44, .42, ZE - .02, ZE + .371)
    q.obj('F_des_bloc', MX['bloc'], biseau=.010)
    # dalles remplacées, plus grises, posées par paquets (vidéo de 2013 vue de haut) et le grand rectangle au pied du bloc
    g = simple('F_dalles_grises', (.235, .206, .178), .6); t = Tas(); r = random.Random(8); M = LineString(T.ESP_MER); U_ = LineString(T.ESP_MUR)
    def dalle_(c, u, l, w): t.boite(c, u, l, w, ZE - .03, ZE + .0025)
    h = js['blocs'][0]; b = rampe.Bloc(h, h['zt'], ZE); [dalle_(b.P(1.2 + k * 1.18, b.ext + 1.9), b.n, 1.98, 1.172) for k in range(6)]
    for _ in range(22):
        s = r.uniform(.12, .97); p, q = M.interpolate(s, True), U_.interpolate(s, True); d = Vector((q.x - p.x, q.y - p.y)); L_ = d.length; d.normalize(); k = r.uniform(.18, .8); c = Vector((p.x, p.y)) + d * L_ * k; v = Vector((-d.y, d.x))
        for i in range(r.randrange(1, 4)): dalle_(tuple(c + v * .30 * i + d * r.uniform(-.8, .8)), d, 2.69, .297)
    t.obj('F_rapiecages', g); marches4()
def marches4():
    """Les 4 marches de la rose des vents : arcs de pierre appareillés, nez arrondi, contremarche en retrait, bordure et massifs aux deux bouts."""
    c = T.ROND['c']; r0 = T.ROND['r']; g = T.MARCHES_ROSE['giron']; n = T.MARCHES_ROSE['n']; h = (T.Z_ROND - ZE) / n; mt = pierre('F_marches', (.68, .60, .49), (.56, .48, .385), .5, .6, .6, cire=False); rs = random.Random(4); V, F, TO = [], [], []
    def secteur(ra, rb, a0, a1, z0, z1, nez=.018):
        k = max(2, int((a1 - a0) * rb / .18)); A = np.linspace(a0, a1, k + 1); pr = [(ra, z1), (rb - nez, z1), (rb - nez * .3, z1 - nez * .3), (rb, z1 - nez), (rb, z1 - .055), (rb - .022, z1 - .062), (rb - .022, z0), (ra, z0)]; m = len(pr); o = len(V)
        for a in A: V.extend((c[0] + r * math.cos(a), c[1] + r * math.sin(a), z) for r, z in pr)
        F.extend((o + i * m + j, o + (i + 1) * m + j, o + (i + 1) * m + (j + 1) % m, o + i * m + (j + 1) % m) for i in range(k) for j in range(m)); F.extend([tuple(o + j for j in range(m)), tuple(o + k * m + j for j in range(m))[::-1]])
    dep, fin = math.radians(8), math.radians(128)
    for q in range(n):                                                   # q = 0 : la plus haute, au ras de la place ronde
        rb = r0 + g * q; ra = rb - g - .10; z1 = T.Z_ROND - h * q + .012; a = dep
        while a < fin - .01: l = rs.uniform(.95, 1.35) / rb; b = fin if fin - a - l < .5 / rb else a + l; secteur(ra, rb, a + .0035 / rb, b - .0035 / rb, z1 - h - .02, z1); a = b
    o = objet('F_marches4', V, F, mt); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    # dallage rayonnant de la place ronde et ses deux cercles sombres, bordures des massifs
    V, F = [], []; som = pierre('F_pierre_sombre', (.17, .155, .14), (.115, .105, .095), .5, .4, .4); cl = Tas(); so = Tas()
    for (ra, rb), nb in (((1.95, 3.04), 12), ((3.16, 4.24), 18), ((4.36, r0 - g - .11), 24)):
        for k in range(nb): a0, a1 = 6.2832 * k / nb + .003 / ra, 6.2832 * (k + 1) / nb - .003 / ra; A = np.linspace(a0, a1, 6); cl.add([(c[0] + r * math.cos(a), c[1] + r * math.sin(a), T.Z_ROND + z) for z in (-.03, .013) for r in (ra, rb) for a in A], [(12 + i, 18 + i, 19 + i, 13 + i) for i in range(5)])
    for ra, rb in ((3.05, 3.15), (4.25, 4.35)): so.tourne(c, [(ra, T.Z_ROND + .013), (rb, T.Z_ROND + .013)][::-1], 72)
    cl.obj('F_ronde_dalles', mt); so.obj('F_ronde_cercles', som); b = Tas(); ter = Tas()
    Q = Polygon([(-141.0, -201.2), (-138.0, -202.6), (-137.6, -208.4), (-140.3, -207.6)]); e = list(Q.buffer(.15).exterior.coords); rg = random.Random(77)      # le petit massif de l'est : strélitzias serrés
    for p, q in zip(e, e[1:]):
        d = Vector(q) - Vector(p)
        if d.length > .02: b.boite(tuple((Vector(p) + Vector(q)) / 2), d, d.length + .02, .26, ZE - .05, T.Z_ROND + .10)
    ter.add([(x, y, T.Z_ROND + .04) for x, y in (Q if Q.exterior.is_ccw else Polygon(list(Q.exterior.coords)[::-1])).exterior.coords[:-1]], [(0, 1, 2, 3)]); _strelitzia('F_strelitzia_est', (-139.3, -204.8, T.Z_ROND + .04), rg, 9)
    # le grand bac entre les marches et la petite descente : son muret est dans descentes_gros.py
    B = Polygon(T.BAC_MARCHES).buffer(-.18, join_style=2); B = B if B.exterior.is_ccw else Polygon(list(B.exterior.coords)[::-1]); k = list(B.exterior.coords)[:-1]; ter.add([(x, y, T.Z_ROND + .24) for x, y in k], [tuple(range(len(k)))]); x0, y0, x1, y1 = B.bounds; m = 0; coeur = B.buffer(-.35)
    while m < 46:
        x, y = U(x0, x1), U(y0, y1)
        if coeur.contains(Point(x, y)): m += 1; planter(RD.choice(('buis', 'buis', 'boule_buis', 'gazania_1', 'pervenche_0')), (x, y, T.Z_ROND + .22), U(0, 6), U(.8, 1.4))
    for k, (x, y) in enumerate(((-152.9, -206.7), (-150.7, -202.1))): planter('chamaerops_touffe_%d' % k, (x, y, T.Z_ROND + .22), 2.0 * k, .95)
    planter('phenix_trapu', (-151.9, -204.5, T.Z_ROND + .20), .5, .78); _strelitzia('F_strelitzia_bac', (-150.2, -201.3, T.Z_ROND + .22), rg, 8)
    b.obj('F_bordure_massifs', MX['trav']); te = simple('F_terreau', (.085, .058, .038), .95); ter.obj('F_terre_massifs', te)
