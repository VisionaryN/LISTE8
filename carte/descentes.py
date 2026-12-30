"""Les deux descentes en dalles sombres striées et la rose des vents, dalle par dalle. Relevé sur les photos à 360° de septembre 2019 et l'aérienne de 2012.
exec() dans l'espace de noms de scene_fontaine.py, puis descentes()."""
from shapely.ops import unary_union
def ardoise(nom, tons, stries=True, rug=.62):
    """Pierre sombre : une teinte par dalle (attribut ton), mouchetures, usure claire au passage, et de fines rainures en travers (attribut long = mètres le long de la pente)."""
    s = Mat(nom); at = s.n('ShaderNodeAttribute', attribute_name='ton').outputs['Fac']; rp = s.n('ShaderNodeValToRGB'); s.l(at, rp.inputs[0]); e = rp.color_ramp.elements; e[0].position = 0; e[0].color = (*tons[0], 1); e[1].position = 1; e[1].color = (*tons[-1], 1)
    for k, c in enumerate(tons[1:-1], 1): q = e.new(k / (len(tons) - 1)); q.color = (*c, 1)
    c = rp.outputs[0]; g = s.bruit(2.6, 6, .6); f = s.bruit(38, 6, .7); m = s.vor(95); c = s.mix(s.op('MULTIPLY', s.pente(g, .40, .66), .40), c, (.235, .222, .215)); c = s.mix(s.op('MULTIPLY', s.pente(f, .52, .70), .38), c, (.055, .050, .050)); c = s.mix(s.op('MULTIPLY', s.pente(m, .22, .08), .45), c, (.30, .285, .27))
    c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(.45, 5, .6), .50, .70), .32), c, (.33, .305, .275)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((1.1, 1.1, 1.1), 6, .65), .58, .70), .5), c, (.045, .040, .038)); h = s.op('ADD', s.op('MULTIPLY', f, .35), s.op('MULTIPLY', g, .3))
    if stries:
        lg = s.n('ShaderNodeAttribute', attribute_name='long').outputs['Fac']; fr = s.op('FRACT', s.op('DIVIDE', lg, .034)); r = s.op('MULTIPLY', s.pente(fr, .04, .16), s.pente(fr, .50, .38)); us = s.pente(s.bruit(1.7, 4), .30, .55, .55, 1); r = s.op('MULTIPLY', r, us); c = s.mix(s.op('MULTIPLY', r, .72), c, (.020, .018, .018)); h = s.op('SUBTRACT', h, s.op('MULTIPLY', r, 1.4))
    s.relief(h, .0035); return s.fin(c, s.op('ADD', rug, s.op('MULTIPLY', s.op('SUBTRACT', f, .5), .35)), Specular_IOR_Level=.42)
class Dalles:
    """Dalles à bord abattu posées sur une surface P(s, w) -> (x, y, z)."""
    def __init__(d): d.V, d.F, d.T, d.L = [], [], [], []
    def pose(d, P, s0, s1, w0, w1, ton, e=.007, ch=.006, s_long=None):
        q = [(s0, w0), (s1, w0), (s1, w1), (s0, w1)]; i = [(s0 + ch, w0 + ch), (s1 - ch, w0 + ch), (s1 - ch, w1 - ch), (s0 + ch, w1 - ch)]; o = len(d.V)
        for L, z in ((q, -.012), (q, e - ch * .7), (i, e)):
            for s, w in L: x, y, h = P(s, w); d.V.append((x, y, h + z)); d.T.append(ton); d.L.append(s)
        F = [(8, 9, 10, 11)] + [(j * 4 + k, j * 4 + (k + 1) % 4, (j + 1) * 4 + (k + 1) % 4, (j + 1) * 4 + k) for j in (0, 1) for k in range(4)]; a, b, c = (Vector(d.V[o + k]) for k in (8, 9, 10)); F = F if (b - a).cross(c - b).z > 0 else [f[::-1] for f in F]; d.F += [tuple(o + k for k in f) for f in F]
    def obj(d, nom, mat):
        if not d.V: return
        o = objet(nom, d.V, d.F, mat)
        for a, v in (('ton', d.T), ('long', d.L)): o.data.attributes.new(a, 'FLOAT', 'POINT').data.foreach_set('value', v)
        return o
SOMBRES = [(.080, .072, .074), (.128, .116, .120), (.175, .162, .164), (.108, .090, .082), (.215, .200, .196), (.150, .138, .146)]
def descentes():
    r = random.Random(31); som = MX['ardoise'] = ardoise('F_ardoise_striee', SOMBRES); lis = MX['ardoise_lisse'] = ardoise('F_ardoise_lisse', [(.105, .100, .100), (.150, .143, .142), (.190, .180, .176), (.128, .118, .116)], False, .5); cla = MX['clair_desc'] = ardoise('F_dalle_claire', [(.50, .44, .365), (.58, .515, .43), (.43, .375, .31), (.54, .48, .41)], False, .55)
    D = T.DESCENTE_PLAGE; M = LineString(T.ESP_MER); sD = D['s1']
    def P(s, w):
        p, a, b = M.interpolate(s), M.interpolate(max(0, s - 1.2)), M.interpolate(s + 1.2); l = math.hypot(b.x - a.x, b.y - a.y); return p.x + (b.y - a.y) / l * w, p.y - (b.x - a.x) / l * w, ZE - (ZE - T.Z_BASSE) * min(1, max(0, (s - .3) / (sD - .3)))
    # paquets de lames claires en travers (3 à 7 rangs, 1 à 2 m)
    paq = []; s = 1.5
    while s < sD - 1: n = r.randrange(3, 8); w = r.uniform(.5, 2.9); [paq.append((s + k * .62 + r.uniform(-.1, .1), w + r.uniform(-.5, .5), r.uniform(1.0, 2.1))) for k in range(n)]; s += n * .62 + r.uniform(.8, 3.2)
    a, b = Dalles(), Dalles(); s = .32; k = 0; W1 = D['l'] - .02
    while s < sD - .05:
        e = min(sD, s + r.choice((.30, .30, .30, .34))); iv = next(((w, min(W1, w + l)) for q, w, l in paq if s <= q < e), None); w = .36 - r.uniform(0, .5); m = []
        while w < W1: l = r.choice((.60, .72, .80, .92)); m.append((max(.36, w), min(W1, w + l))); w += l
        for w0, w1 in m:
            for q0, q1, clair in (((w0, min(w1, iv[0]), 0), (max(w0, iv[1]), w1, 0)) if iv else ((w0, w1, 0),)):
                if q1 - q0 > .05: a.pose(P, s + .003, e - .003, q0 + .003, q1 - .003, r.random(), .006 + r.uniform(0, .003))
        if iv: b.pose(P, s + .003, e - .003, iv[0] + .003, iv[1] - .003, r.random(), .008)
        s = e; k += 1
    a.obj('F_desc_plage', som); b.obj('F_desc_plage_clair', cla); print('DESCENTE', len(a.F) // 9, 'dalles', len(b.F) // 9, 'claires', flush=True)
    # la petite, à l'ouest des marches : grandes dalles lisses, grille d'égout au pied
    A = [Vector(p) for p in T.DESCENTE_MARCHES['p']]; W = (A[1] - A[0]).length; Lg = ((A[2] + A[3]) / 2 - (A[0] + A[1]) / 2).length
    def Q(s, w): u, v = s / Lg, w / W; p = (A[0] * (1 - v) + A[1] * v) * (1 - u) + (A[3] * (1 - v) + A[2] * v) * u; h, b = (abs((q.x - o.x) * (p.y - o.y) - (q.y - o.y) * (p.x - o.x)) / (q - o).length for o, q in ((A[0], A[1]), (A[3], A[2]))); return p.x, p.y, T.Z_ROND - (T.Z_ROND - ZE) * h / (h + b)
    d = Dalles(); s = 0
    while s < Lg - .42:
        e = min(Lg - .36, s + r.choice((.58, .62, .66))); w = -r.uniform(0, 1.0)
        while w < W - .05: l = r.choice((.95, 1.15, 1.35, 1.5)); w0, w1 = max(.02, w), min(W - .02, w + l); w1 - w0 > .08 and d.pose(Q, s + .004, e - .004, w0 + .004, w1 - .004, r.random(), .006 + r.uniform(0, .003)); w += l
        s = e
    d.pose(Q, Lg - .09, Lg - .005, .02, W - .02, .5); d.obj('F_desc_marches', lis); g, no = Tas(), Tas(); u = (A[2] - A[3]).normalized()
    for w in np.arange(.06, W - .04, .046): x, y, z = Q(Lg - .225, w); g.boite((x, y), u, .026, .235, z - .010, z + .006)
    for q in (-.120, .120): x, y, z = Q(Lg - .225 + q, W / 2); g.boite((x, y), u, W - .06, .018, z - .012, z + .007)
    x, y, z = Q(Lg - .225, W / 2); no.boite((x, y), u, W - .04, .26, z - .03, z - .012); g.obj('F_desc_grille', MX['noir']); no.obj('F_desc_grille_fond', MX['noir'])
    # potelets et double rang de briques, en haut
    po, br = Tas(), Tas(); n = (A[1] - A[0]).normalized()
    for q in (-.62, -1.62):
        for w in np.arange(.06, W, .222): x, y, z = Q(0, w); d_ = (A[0] + A[1] - A[2] - A[3]).normalized(); br.boite((x + d_.x * -q, y + d_.y * -q), n, .214, .105, z - .02, z + .008, .001)
    for w in np.linspace(.7, W - .7, 5): x, y, z = Q(0, w); d_ = (A[0] + A[1] - A[2] - A[3]).normalized(); c = (x + d_.x * 1.12, y + d_.y * 1.12); po.tourne(c, [(.052, z - .02), (.052, z + .90), (.046, z + .935), (.03, z + .955), (.001, z + .96)][::-1], 18); obstacle(c, (1, 0), .11, .11, z, z + .95)
    po.obj('F_desc_potelets', MX['inox'], lisse=True); br.obj('F_desc_briques', simple('F_brique', (.34, .115, .062), .8))
    # sens interdit pour les voitures de service, de chaque côté du haut de la grande descente
    ta, pl, ro, bl = Tas(), Tas(), Tas(), Tas(); a_, b_ = P(0, 0), P(0, 4.55); dv = Vector((a_[0] - P(1, 0)[0], a_[1] - P(1, 0)[1])).normalized(); tr = Vector((-dv.y, dv.x))
    for (x, y, z), pn in ((P(-.0 + .0, -.62), 0), ((*[P(0, 5.05)[i] + dv[i] * .35 for i in (0, 1)], ZE), 1)):
        ta.tube([(x, y, ZE - .02), (x, y, ZE + 2.75)], .030, 12); c = Vector((x, y, ZE + 2.42)) + Vector((dv.x, dv.y, 0)) * .045
        def disque(t, r_, e, zc, m=36): V = [tuple(c + Vector((tr.x * r_ * math.cos(q), tr.y * r_ * math.cos(q), r_ * math.sin(q) + zc)) + Vector((dv.x, dv.y, 0)) * k) for k in (0, e) for q in np.linspace(0, 6.2832, m, endpoint=False)]; t.add(V, [tuple(range(m, 2 * m)), tuple(range(m))[::-1]] + [(q, (q + 1) % m, m + (q + 1) % m, m + q) for q in range(m)])
        disque(ro, .30, .012, 0); bl.boite(tuple((c + Vector((dv.x, dv.y, 0)) * .013)[:2]), tr, .42, .006, c.z - .045, c.z + .045)
        if pn: pl.boite(tuple(c[:2]), tr, .50, .014, c.z - .72, c.z - .40)
        obstacle((x, y), (1, 0), .08, .08, ZE, ZE + 2.7)
    ta.obj('F_desc_mats', MX['inox'], lisse=True); ro.obj('F_desc_disques', MX['rouge']); bl.obj('F_desc_barres', MX['blanc']); pl.obj('F_desc_panonceau', MX['vert']); rose_des_vents(r); rampes()
def rampes():
    """Les blocs collés au mur : longue rampe en dalles sombres striées comme la grande descente, palier en dalles lisses, marches de pierre claire à nez arrondi."""
    r = random.Random(47); a, b, c, e_ = Dalles(), Dalles(), Dalles(), Dalles()
    for h in json.load(open(CARTE + '/donnees/mur.json'))['blocs']:
        B = rampe.Bloc(h, h['zt'], ZE); W = h['l']; H = B.zt - ZE; g = h['esc'] / B.nb; s0_ = g * (B.nb - 1); pal = h['pal']; bord = .16      # une lisière claire le long du parapet
        P = lambda s, w: (*B.P(s, w), B.zt - H * min(1, max(0, (s - pal) / (B.L - pal)))); s = pal; paq = []; q = pal + 1.0
        while q < B.L - 1: n = r.randrange(2, 6); w = r.uniform(.1, W - .9); [paq.append((q + k * .31, w + r.uniform(-.3, .3), r.uniform(.7, 1.5))) for k in range(n)]; q += n * .31 + r.uniform(1.2, 3.4)
        while s < B.L - .03:
            e = min(B.L - .004, s + r.choice((.30, .30, .30, .34))); e = B.L - .004 if B.L - e < .12 else e; iv = next(((w, w + l) for q, w, l in paq if s <= q < e), None); w = -r.uniform(0, .6)
            while w < W - bord - .02:
                l = r.choice((.60, .72, .80, .92)); w0, w1 = max(.006, w), min(W - bord, w + l); w += l
                if W - bord - w1 < .10: w1 = W - bord; w = W
                if w1 - w0 < .05: continue
                (b if iv and iv[0] < (w0 + w1) / 2 < iv[1] else a).pose(P, s + .003, e - .003, w0 + .003, w1 - .003, r.random(), .006 + r.uniform(0, .003))
            s = e
        s = s0_ + .002
        while s < pal - .02:                                             # le palier
            e = min(pal, s + r.choice((.58, .62, .66))); e = pal if pal - e < .2 else e; w = -r.uniform(0, .8)
            while w < W - bord - .02:
                l = r.choice((.80, .95, 1.15, 1.30)); w0, w1 = max(.006, w), min(W - bord, w + l); w += l
                if W - bord - w1 < .15: w1 = W - bord; w = W
                if w1 - w0 > .05: c.pose(P, s + .004, e - .004, w0 + .004, w1 - .004, r.random(), .006 + r.uniform(0, .003))
            s = e
        s = s0_
        while s < B.L - .05: e = min(B.L, s + 1.02); e = B.L if B.L - e < .3 else e; e_.pose(P, s + .003, e - .003, W - bord + .003, W - .003, r.random(), .008); s = e
        if h['ouv']:                                                     # le seuil, sous l'ouverture du mur
            s, fin = h['ouv']
            while s < fin - .05: e = min(fin, s + 1.17); e = fin if fin - e < .3 else e; e_.pose(lambda s, w: (*B.P(s, w), B.zt + .012), s + .004, e - .004, -.50, .0, r.random(), .008); s = e
        for k in range(B.nb - 1):                                        # une marche : deux ou trois dalles, le nez dépasse un peu
            m = r.uniform(.38, .62) * W; Q = lambda s, w, z=ZE + H * (k + 1) / B.nb: (*B.P(s, w), z)
            for w0, w1 in ((.006, m), (m, W - .006)): e_.pose(Q, g * k - .022, g * (k + 1) + .002, w0 + .002, w1 - .002, r.random(), .012, .009)
    a.obj('F_desc_rampe', MX['ardoise']); b.obj('F_desc_rampe_claire', MX['clair_desc']); c.obj('F_desc_palier', MX['ardoise_lisse']); e_.obj('F_desc_escalier', MX['clair_desc']); print('RAMPES', len(a.F) // 9, 'dalles', flush=True)
def rose_des_vents(r):
    c = T.ROSE['c']; som = MX['rose_sombre'] = ardoise('F_rose_sombre', [(.055, .046, .044), (.092, .076, .076), (.135, .120, .118), (.070, .058, .062), (.180, .165, .158)], False, .5); cla = MX['clair_desc']; bon = Polygon(T.PLACE_ROSE).buffer(-.45).difference(unary_union([Point(T.ROND['c']).buffer(6.75), Polygon(T.BAC_MARCHES).buffer(.3), Polygon(T.PENTE_EST).buffer(.1), LineString(T.BANC_SUD).buffer(.75)])); a, b = Dalles(), Dalles()
    for k in range(16):
        t = 2 * math.pi * k / 16 + .02; dx, dy = math.cos(t), math.sin(t); R1 = (11.6, 7.2, 9.6, 6.4)[k % 4] * r.uniform(.94, 1.06); P = lambda s, w: (c[0] + dx * s - dy * w, c[1] + dy * s + dx * w, ZE)
        for j, w in enumerate((-.86, -.43, 0, .43, .86) if k % 2 == 0 else (-.62, -.21, .21, .62)):
            sombre = j % 2 == 0 if k % 2 == 0 else j % 2 == 1; s = max(1.75, (abs(w) + .20) / .196) + r.uniform(0, .5); fin = R1 * (1 - abs(w) * .20) - r.uniform(0, 1.1)
            while s < fin:
                l = r.uniform(.50, .64); q = [P(s, w - .19), P(s + l, w - .19), P(s + l, w + .19), P(s, w + .19)]
                if bon.contains(Polygon([p[:2] for p in q])): (a if sombre else b).pose(P, s + .004, s + l - .004, w - .19, w + .19, r.random(), .005 + r.uniform(0, .002), .004)
                s += l
    for k in range(10):                                                  # le disque clair du centre, joints rayonnants
        P = lambda s, w: (c[0] + math.cos(w) * s, c[1] + math.sin(w) * s, ZE); t0, t1 = 6.2832 * k / 10, 6.2832 * (k + 1) / 10; m = 6; A_ = np.linspace(t0 + .004, t1 - .004, m); o = len(b.V); tn = r.random()
        for z, ra, rb in ((-.01, .03, 1.30), (.005, .035, 1.295)):
            for ra_ in (ra, rb):
                for t in A_: b.V.append((c[0] + math.cos(t) * ra_, c[1] + math.sin(t) * ra_, ZE + z)); b.T.append(tn); b.L.append(0)
        b.F += [(o + 2 * m + i, o + 3 * m + i, o + 3 * m + i + 1, o + 2 * m + i + 1) for i in range(m - 1)] + [(o + m + i, o + m + i + 1, o + 3 * m + i + 1, o + 3 * m + i) for i in range(m - 1)]
    a.obj('F_rose_dalles', som); b.obj('F_rose_dalles_claires', cla); j = Tas(); j.tourne(c, [(12.05, ZE + .0035), (12.02, ZE + .0035)], 160); o = j.obj('F_rose_cercle', MX['noir'])
    # les huit vents, gravés par syllabes, lisibles depuis le centre
    v = Tas()
    for nom, t in (('TRA MUN TA NA', 90), ('GRE GA LI', 45), ('LE VAN TE', 0), ('SCI RO CU', -45), ('ME ZU GIOR NU', -90), ('LE BEC CIU', -135), ('PU NEN TE', 180), ('MAIS TRA LI', 135)):
        t = math.radians(t + 22.5 + 1.1); u = (math.sin(t), -math.cos(t)); L = nom.split(); R0 = 7.75
        for k, sy in enumerate(L):
            q = R0 + (len(L) - 1 - k) * .34; p = (c[0] + math.cos(t) * q, c[1] + math.sin(t) * q)
            if bon.contains(Point(p)): lettres(v, sy, p, u, (math.cos(t), math.sin(t)), .30, ZE + .0045)
    v.obj('F_rose_lettres', MX['noir'])
def lettres(t, txt, p, u, h, taille, z, police=None, incl=0, ep=0, n=None):
    """Lettres en vraie géométrie. Au sol si n est absent : u = sens de lecture, h = haut des lettres. Debout si n (normale) est donnée : h vertical, relief ep."""
    c = bpy.data.curves.new('t', 'FONT'); c.body = txt; c.size = taille; c.align_x = 'CENTER'; c.shear = incl; c.resolution_u = 3
    if police:
        for f in police:
            if os.path.exists(f): c.font = bpy.data.fonts.load(f, check_existing=True); break
    if n is not None: c.extrude = ep / 2
    o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); m = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    if n is None: V = [(p[0] + u[0] * q.co.x + h[0] * q.co.y, p[1] + u[1] * q.co.x + h[1] * q.co.y, z) for q in m.vertices]; F = [tuple(f.vertices) for f in m.polygons]; a, b, d = (Vector(V[F[0][k]]) for k in (0, 1, 2)); F = F if (b - a).cross(d - b).z > 0 else [f[::-1] for f in F]
    else: V = [(p[0] + u[0] * q.co.x + n[0] * (q.co.z + ep / 2), p[1] + u[1] * q.co.x + n[1] * (q.co.z + ep / 2), z + q.co.y) for q in m.vertices]; F = [tuple(f.vertices) for f in m.polygons]
    t.add(V, F); bpy.data.meshes.remove(m)
OBST = []                                                              # volumes simples pour les chocs du jeu : [x, y, ux, uy, lx, ly, z0, z1]
def obstacle(c, u, lx, ly, z0, z1): l = math.hypot(u[0], u[1]); OBST.append([round(float(v), 3) for v in (c[0], c[1], u[0] / l, u[1] / l, lx, ly, z0, z1)])
