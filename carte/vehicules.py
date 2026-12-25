# Exécuté par modeles_details.py : voitures d'inspiration générique (aucune marque), carrosserie d'un seul tenant, arches découpées.
def booleen(ob, mats_, V, F, MI, cyl):                                 # découpe des passages de roue dans Blender, puis retour en listes
    me = bpy.data.meshes.new('t'); me.from_pydata(V, [], F); [me.materials.append(bpy.data.materials.get('_' + m) or bpy.data.materials.new('_' + m)) for m in mats_]; me.polygons.foreach_set('material_index', MI); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); sup = [o]
    for x, z, r_ in cyl:
        bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=r_, depth=4, location=(x, 0, z), rotation=(math.pi / 2, 0, 0)); c = bpy.context.object; c.data.materials.append(bpy.data.materials.get('_plastique_noir') or bpy.data.materials.new('_plastique_noir')); sup.append(c); b = o.modifiers.new('b', 'BOOLEAN'); b.operation = 'DIFFERENCE'; b.object = c; b.solver = 'EXACT'; b.material_mode = 'TRANSFER'
    bpy.context.view_layer.update(); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); q = e.to_mesh(); v = [tuple(x.co) for x in q.vertices]; ms = [m.name[1:] for m in q.materials]
    for k, m in enumerate(ms):
        f = [tuple(p.vertices) for p in q.polygons if p.material_index == k]
        if f: u = sorted({i for g in f for i in g}); lut = {a: b for b, a in enumerate(u)}; tri(ob, m, [v[i] for i in u], [tuple(lut[i] for i in g) for g in f])
    for x in sup: bpy.data.objects.remove(x)
def roue(ob, x, y, s, R_, l=.215, branches=5):                         # pneu bombé, jante à rayons, disque
    def lathe(mat, prof, n=28):
        p = [(x + math.cos(k * 6.2832 / n) * r_, y + s * d, R_ + math.sin(k * 6.2832 / n) * r_) for r_, d in prof for k in range(n)]; f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(prof) - 1) for k in range(n)]; tri(ob, mat, p, [q if s > 0 else q[::-1] for q in f])
    h = l / 2; lathe('pneu', [(R_ * .60, -h), (R_ * .93, -h), (R_, -h * .75), (R_, h * .75), (R_ * .95, h), (R_ * .72, h * 1.02), (R_ * .69, h * .9)]); lathe('jante', [(R_ * .70, h * .9), (R_ * .69, h * 1.0), (R_ * .64, h * .92), (R_ * .62, h * .1)]); lathe('plastique_noir', [(R_ * .63, h * .15), (.001, h * .1)]); lathe('metal_sombre', [(R_ * .42, h * .25), (.001, h * .25)], 20)
    for k in range(branches):
        a = 6.2832 * k / branches; d = (math.cos(a), math.sin(a)); t = (-d[1], d[0]); p = []
        for r_, w, dd in ((R_ * .10, .030, .78), (R_ * .40, .022, .72), (R_ * .66, .034, .88)): p += [(x + d[0] * r_ + t[0] * w * q, y + s * h * (dd - (.0 if e else .35)), R_ + d[1] * r_ + t[1] * w * q) for q in (-1, 1) for e in (1, 0)]
        f = [(0, 4, 6, 2), (4, 8, 10, 6), (1, 0, 2, 3), (0, 1, 5, 4), (4, 5, 9, 8), (2, 6, 7, 3), (6, 10, 11, 7)]; tri(ob, 'jante', p, f + [q[::-1] for q in f])
    lathe('jante', [(R_ * .15, h * .5), (R_ * .14, h * .84), (.001, h * .88)], 14)
def auto(ob, peinture, L, W, H, bas, epaule, capot, serre, R_, essieux, nez=.55, cul=.72):
    """bas/epaule/capot : profils (x,z) du bas de caisse, de l'arête d'épaule, du milieu ; serre : (pare-brise bas, toit av., toit arr., lunette bas)"""
    i_ = lambda x, p: float(np.interp(x, *zip(*p))); xs = np.unique(np.r_[np.linspace(-L / 2, -L / 2 + .35, 9), np.linspace(-L / 2 + .35, L / 2 - .45, 30), np.linspace(L / 2 - .45, L / 2, 11)]); nn = 25
    def larg(x): t = max(0, (x - (L / 2 - nez)) / nez); q = max(0, (-(L / 2 - cul) - x) / cul); return W / 2 * (1 - .30 * t ** 2.6) * (1 - .16 * q ** 2.6)
    prof = lambda P: np.array([(np.interp(a, np.linspace(-L / 2, L / 2, 60), np.convolve(np.pad([i_(x, P) for x in np.linspace(-L / 2, L / 2, 60)], 3, 'edge'), np.ones(7) / 7, 'valid'))) for a in xs]); zb, ze, zc = prof(bas), prof(epaule), prof(capot)
    def section(k, extr=1.0):                                          # demi-section lissée (dessous -> épaule -> milieu)
        w = larg(xs[k]); b, e, c = zb[k], ze[k], zc[k]; m = (b + e) / 2; K_ = np.array([(0, b), (w * .80, b), (w * .955, b + .05), (w * .985, b + .16), (w * 1.0, m), (w * .985, e - .10), (w * .955, e - .02), (w * .86, e + .012), (w * .55, c - .012), (0, c)]); t = np.r_[0, np.cumsum(np.hypot(*np.diff(K_, axis=0).T))]; from scipy.interpolate import PchipInterpolator as PI; u = np.linspace(0, t[-1], 80); q = np.c_[PI(t, K_[:, 0])(u), PI(t, K_[:, 1])(u)]; return q
    S_ = [section(k) for k in range(len(xs))]; pr = np.r_[0, np.linspace(.18, 1, nn - 1)]; V, F, MI = [], [], []; demi = [np.c_[np.interp(pr * 79, range(80), q[:, 0]), np.interp(pr * 79, range(80), q[:, 1])] for q in S_]; N = 2 * nn - 2
    for k, x in enumerate(xs):
        e_ = min(k, len(xs) - 1 - k); r_ = 1 - .16 * max(0, 1 - e_ / 3) ** 2; mid = (zb[k] + ze[k]) / 2; ring = [(y, z) for y, z in demi[k]] + [(-y, z) for y, z in demi[k][-2:0:-1]]; V += [(x, y * r_, mid + (z - mid) * r_) for y, z in ring]
    F = [(k * N + j, k * N + (j + 1) % N, (k + 1) * N + (j + 1) % N, (k + 1) * N + j) for k in range(len(xs) - 1) for j in range(N)]; F += [tuple(range(N))[::-1], tuple(range((len(xs) - 1) * N, len(xs) * N))]; F = [f[::-1] for f in F]; booleen(ob, [peinture], V, F, [0] * len(F), [(x, R_ + .01, R_ + .055) for x in essieux])
    cote = lambda x, z: float(np.interp(x, xs, [np.interp(z, q[5:60, 1], q[5:60, 0]) if (np.diff(q[5:60, 1]) > -1e-9).all() else larg(x) for q in S_])); haut_ = lambda x: float(np.interp(x, xs, zc))
    # habitacle : anneaux superelliptiques de la ceinture au toit
    xf, xtf, xtb, xb = serre; zt = H; nz = 9; na = 48; ex = 5.0; zce = min(haut_(xf), haut_(xb)) - .05; wb = W / 2 * .90; wt = W / 2 * .665
    def anneau(t): a_, b_ = xb + (xtb - xb) * t, xf + (xtf - xf) * t; bom = .045 * math.sin(math.pi * t); return (a_ + b_) / 2, (b_ - a_) / 2 + bom * .6, wb + (wt - wb) * t + bom * .55, zce + (zt - .055 - zce) * t
    V, F = [], []
    for i in range(nz): c_, a_, w, z = anneau(i / (nz - 1)); V += [(c_ + a_ * math.copysign(abs(math.cos(u)) ** (2 / ex), math.cos(u)), w * math.copysign(abs(math.sin(u)) ** (2 / ex), math.sin(u)), z) for u in np.linspace(0, 6.2832, na, endpoint=False)]
    c_, a_, w, z = anneau(1)
    for q, dz in ((.96, .022), (.86, .038), (.6, .050), (.3, .055)): V += [(c_ + a_ * q * math.copysign(abs(math.cos(u)) ** (2 / ex), math.cos(u)), w * q * math.copysign(abs(math.sin(u)) ** (2 / ex), math.sin(u)), z + dz) for u in np.linspace(0, 6.2832, na, endpoint=False)]
    m = nz + 4; tri(ob, peinture, V, [(i * na + j, i * na + (j + 1) % na, (i + 1) * na + (j + 1) % na, (i + 1) * na + j) for i in range(m - 1) for j in range(na)] + [tuple(range((m - 1) * na, m * na))])
    def vitre(coins, plan, off=.007, n1=8, n2=6, mat='verre_auto'):    # panneau vitré qui épouse la surface ; plan 'x' : avant/arrière, 'y' : côtés ; coins (s0,t0)..(s1,t1)
        P = []; (a0, a1), (b0, b1), (t0, t1), sg = coins
        for i in range(n2):
            t = t0 + (t1 - t0) * i / (n2 - 1); c_, a_, w, z = anneau(t); k0, k1 = a0 + (b0 - a0) * i / (n2 - 1), a1 + (b1 - a1) * i / (n2 - 1)
            for j in range(n1):
                s_ = k0 + (k1 - k0) * j / (n1 - 1)
                if plan == 'x': P.append((c_ + sg * ((a_ * (1 - abs(s_) ** ex) ** (1 / ex)) + off), w * s_, z + off * .5))
                else: P.append((c_ + a_ * s_, sg * (w * (1 - abs(s_) ** ex) ** (1 / ex) + off), z + off * .3))
        f = [(i * n1 + j, i * n1 + j + 1, (i + 1) * n1 + j + 1, (i + 1) * n1 + j) for i in range(n2 - 1) for j in range(n1 - 1)]; tri(ob, mat, P, f + [q[::-1] for q in f])
    vitre(((-.86, .86), (-.84, .84), (.16, .93), 1), 'x', n1=12); vitre(((-.82, .82), (-.78, .78), (.22, .90), -1), 'x', n1=12)
    for s in (-1, 1): vitre(((.02, .80), (.02, .76), (.17, .90), s), 'y'); vitre(((-.80, -.05), (-.72, -.05), (.17, .90), s), 'y')
    xm = (xf + xb) / 2
    for s in (-1, 1):                                                  # joints de portes, poignées, rétroviseurs, feux
        for xj in (xf - .02, xm + .10, xb + .42):
            zz = np.linspace(i_(xj, bas) + .13, i_(xj, epaule) - .015, 8); y = [cote(xj, z) + .0025 for z in zz]; tri(ob, 'plastique_noir', [(xj + d, s * a, z) for a, z in zip(y, zz) for d in (-.0035, .0035)], [q for k in range(7) for q in ((k * 2, k * 2 + 1, k * 2 + 3, k * 2 + 2), (k * 2 + 2, k * 2 + 3, k * 2 + 1, k * 2))])
        for xj in (xm + .26, xb + .56): z = i_(xj, epaule) - .13; boite(ob, peinture, (xj, s * (cote(xj, z) + .012)), (1, 0), .17, .022, z - .012, z + .012)
        ym = wb * .95; poutre(ob, 'plastique_noir', (xf - .30, s * ym, zce + .12), (xf - .28, s * (ym + .10), zce + .14), .05, .03); boule(ob, peinture, (xf - .30, s * (ym + .15), zce + .16), .085, .065, r, 12, 8, 0)
        for sx, m_, dz, rx_ in ((1, 'phare', -.10, .16), (-1, 'feu_rouge', -.13, .15)):
            xq = sx * (L / 2 - (.17 if sx > 0 else .09)); z = i_(xq, epaule) + dz; yq = larg(xq) * .80; b0 = len(M[(ob, m_)].v); boule(ob, m_, (0, 0, 0), 1, 1, r, 14, 9, 0); M[(ob, m_)].v[b0:] = [(xq + a * rx_, s * (yq + b * .17), z + c_ * .058) for a, b, c_ in M[(ob, m_)].v[b0:]]
        for x in essieux: roue(ob, x, s * (W / 2 - .125), s, R_)
    xg = L / 2; zg = i_(xg, bas); boite(ob, 'plastique_noir', (xg - .055, 0), (1, 0), .10, W * .56, zg + .05, zg + .17); boite(ob, 'plastique_noir', (xg - .06, 0), (1, 0), .10, W * .42, zg + .25, zg + .33); boite(ob, 'plastique_noir', (-L / 2 + .06, 0), (1, 0), .12, W * .66, i_(-L / 2, bas) + .02, i_(-L / 2, bas) + .13)
    boite(ob, 'plaque', (xg + .0, 0), (1, 0), .02, .50, zg + .17, zg + .27); boite(ob, 'plaque', (-xg - .0, 0), (1, 0), .02, .50, i_(-xg, epaule) - .36, i_(-xg, epaule) - .25)
FORMES = dict(
    berline=dict(L=4.85, W=1.86, H=1.45, bas=[(-2.42, .34), (-1.9, .21), (1.9, .19), (2.42, .24)], epaule=[(-2.42, .88), (-1.6, .95), (0, .93), (1.4, .86), (2.42, .66)], capot=[(-2.42, .93), (-1.7, 1.02), (0, 1.0), (1.2, .97), (2.0, .85), (2.42, .70)], serre=(1.28, .38, -.85, -1.78), R_=.335, essieux=(1.45, -1.42)),
    citadine=dict(L=3.75, W=1.70, H=1.50, bas=[(-1.87, .32), (-1.4, .20), (1.4, .19), (1.87, .24)], epaule=[(-1.87, .95), (0, .93), (1.1, .87), (1.87, .68)], capot=[(-1.87, .98), (-1, .99), (.9, .99), (1.5, .87), (1.87, .73)], serre=(1.12, .42, -1.35, -1.80), R_=.30, essieux=(1.20, -1.18), nez=.5, cul=.5),
    suv=dict(L=4.78, W=1.97, H=1.72, bas=[(-2.39, .42), (-1.8, .28), (1.8, .28), (2.39, .36)], epaule=[(-2.39, 1.03), (0, 1.07), (1.3, 1.03), (2.39, .84)], capot=[(-2.39, 1.08), (-1, 1.12), (.9, 1.13), (1.9, 1.05), (2.39, .89)], serre=(1.22, .48, -1.70, -2.28), R_=.385, essieux=(1.42, -1.40), nez=.5, cul=.5),
    sport=dict(L=4.55, W=1.96, H=1.20, bas=[(-2.27, .28), (-1.8, .14), (1.8, .12), (2.27, .15)], epaule=[(-2.27, .82), (-1.3, .86), (0, .74), (1.3, .78), (2.27, .46)], capot=[(-2.27, .85), (-1.4, .90), (-.2, .84), (1.0, .74), (1.8, .62), (2.27, .48)], serre=(1.10, .15, -.45, -1.70), R_=.35, essieux=(1.33, -1.28), nez=.9, cul=.6))
