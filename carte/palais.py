"""Le Palais de la Plage, 37 avenue Princesse-Grace (Charles Brico, 1928-1931, démoli en 2015), modelé d'après les photos d'époque.
exec() dans l'espace de noms de scene_fontaine.py. s = le long de la façade depuis la gauche, z = au-dessus du trottoir, t = vers la rue."""
def _repere(o, u, n, z0): return lambda s, z, t=0: Vector((o[0] + u[0] * s + n[0] * t, o[1] + u[1] * s + n[1] * t, z0 + z))
def _bte(T_, A, s0, s1, z0, z1, t0, t1): T_.add([A(s, z, t) for z in (z0, z1) for s, t in ((s0, t0), (s1, t0), (s1, t1), (s0, t1))], [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)])
def _profil(T_, A, s0, s1, pr):                                          # moulure (t, z) tirée de s0 à s1
    m = len(pr); T_.add([A(s, z, t) for s in (s0, s1) for t, z in pr], [(i, m + i, m + (i + 1) % m, (i + 1) % m) for i in range(m)] + [tuple(range(m)), tuple(range(m, 2 * m))[::-1]])
def _contour(b, dz=0, e=0):                                              # baie = (s, demi-largeur, bas, haut, cintre)
    s, w, z0, z1, arc = b[:5]; w += e; z1 += e; z0 -= dz
    if not arc: return [(s - w, z0), (s - w, z1), (s + w, z1), (s + w, z0)]
    zc = z1 - w; return [(s - w, z0)] + [(s - w * math.cos(k), zc + w * math.sin(k)) for k in np.linspace(0, math.pi, 13)] + [(s + w, z0)]
def _perce(nom, A, s0, s1, z0, z1, baies, mat):
    Vv, Ee = [], []
    def bou(P): i = len(Vv); Vv.extend(Vector(p) for p in P); Ee.extend((i + k, i + (k + 1) % len(P)) for k in range(len(P)))
    bou([(s0, z0), (s1, z0), (s1, z1), (s0, z1)]); C = [_contour(b) for b in baies]; [bou(c) for c in C]; v, _, f, *_ = delaunay_2d_cdt(Vv, Ee, [], 0, 1e-5); G = [Polygon(c) for c in C]
    F = [q for q in f if not any(g.contains(Point(sum((v[i] for i in q), Vector((0, 0))) / len(q))) for g in G)]; o = objet(nom, [A(p.x, p.y) for p in v], F, mat); l = o.data.uv_layers.new(name='UV'); [setattr(l.data[q.index], 'uv', v[q.vertex_index]) for q in o.data.loops]; return o
def palais():
    a, b = Vector((-38.8, 10.4)), Vector((-9.0, 34.2)); L = (b - a).length; u = (b - a) / L; n = Vector((u.y, -u.x)); Z0 = 6.9; A = _repere(a, u, n, Z0)
    o = bpy.data.objects.get('immeubles_proches')                       # retire la version simplifiée
    if o:
        P0 = Polygon([A(-3, 0, 2.2)[:2], A(L + 1.2, 0, 2.2)[:2], A(L + 1.2, 0, -26)[:2], A(-16, 0, -26)[:2]]); bm = bmesh.new(); bm.from_mesh(o.data); X = [f for f in bm.faces if P0.contains(Point(*f.calc_center_median()[:2]))]; print('PALAIS retire', len(X)); bmesh.ops.delete(bm, geom=X, context='FACES'); bm.to_mesh(o.data); bm.free()
    crem = simple('F_pal_enduit', (.74, .615, .43), .85); s = Mat('F_pal_mur'); c = s.mix(s.pente(s.bruit(.8, 6), .35, .65), (.75, .62, .435), (.66, .53, .36)); z = s.comp(2); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((5, 5, .25), 6, .65), .50, .68), .38), c, (.36, .29, .20)); s.relief(s.bruit(55, 6), .003); crem2 = s.fin(c, .88)
    sculp = simple('F_pal_sculpte', (.80, .70, .53), .8); pied = pierre('F_pal_socle', (.56, .47, .36), (.44, .36, .27), .7, .5, .7, pied=Z0); vol = simple('F_pal_volets', (.115, .062, .052), .55); fer = simple('F_pal_fer', (.018, .018, .02), .45); toile = simple('F_pal_store', (.78, .75, .68), .85); tuile_ = simple('F_pal_tuile', (.46, .19, .095), .85); garage = simple('F_pal_rideau', (.40, .37, .33), .5); vit = bpy.data.materials.get('vitre') or MX['vitre']
    N, O = (L - 2.4 - 4 * 4.9) / 5, 4.9; tr = []; q = 1.2
    for k in range(9): w = O if k % 2 else N; tr.append((q + w / 2, w, k % 2)); q += w
    H = [4.3, 7.9, 11.4, 14.9, 18.4]; scu, volt, ferr, st, cad, vi, soc, bal, tu, gar = (Tas() for _ in range(10)); baies = []
    def fenetre(A_, b, volets=True, ferme=0.0, stop=False):             # ébrasement, huisserie, vitre, chambranle, volets
        s, w, z0, z1, arc = b[:5]; P = _contour(b); m = len(P); scu.add([A_(x, z, t) for t in (0, -.26) for x, z in P], [(i, m + i, m + (i + 1) % m, (i + 1) % m) for i in range(m)]); vi.add([A_(x, z, -.23) for x, z in P], [tuple(range(m))[::-1]])
        E_, I_ = _contour(b, .0, .11), P; scu.add([A_(x, z, t) for Q_, t in ((E_, 0), (E_, .05), (I_, .05), (I_, 0)) for x, z in Q_], [(k * m + i, k * m + i + 1, (k + 1) * m + i + 1, (k + 1) * m + i) for k in range(3) for i in range(m - 1)])
        for x0, x1, a0, a1 in ((s - w, s - w + .06, z0, z1 - (w if arc else 0)), (s + w - .06, s + w, z0, z1 - (w if arc else 0)), (s - .035, s + .035, z0, z1), (s - w, s + w, z0 + (z1 - z0) * .66, z0 + (z1 - z0) * .66 + .05), (s - w, s + w, z0, z0 + .08)): _bte(cad, A_, x0, x1, a0, a1, -.23, -.17)
        if ferme: _bte(volt, A_, s - w + .02, s + w - .02, z1 - (z1 - z0) * ferme, z1 - .02, -.16, -.13); [_bte(volt, A_, s - w + .02, s + w - .02, zz, zz + .012, -.135, -.122) for zz in np.arange(z1 - (z1 - z0) * ferme, z1 - .05, .055)]
        if volets:
            hz = z1 - (w * .55 if arc else 0)
            for sg in (-1, 1):
                x0, x1 = sorted((s + sg * (w + .03), s + sg * (w * 1.92))); _bte(volt, A_, x0, x1, z0, hz, .02, .06); [_bte(volt, A_, x0 + .05, x1 - .05, zz, zz + .03, .06, .075) for zz in np.arange(z0 + .08, hz - .08, .075)]
    def console(A_, s, z, d=.55, h=.62, w=.24):                          # console sculptée en volute
        pr = [(0, z), (d, z), (d, z - .10), (d * .86, z - .20), (d * .55, z - .30), (d * .34, z - .44), (d * .26, z - h * .92), (0, z - h)]; m = len(pr); scu.add([A_(x, zz, t) for x in (s - w / 2, s + w / 2) for t, zz in pr], [(i, m + i, m + (i + 1) % m, (i + 1) % m) for i in range(m)] + [tuple(range(m)), tuple(range(m, 2 * m))[::-1]])
        for zz, r in ((z - .15, .085), (z - h * .82, .06)): scu.tube([A_(s - w / 2 - .02, zz, d * (.80 if r > .07 else .24)), A_(s + w / 2 + .02, zz, d * (.80 if r > .07 else .24))], r, 10)
    def balustres(A_, s0, s1, z, t, h=.86):                              # balustrade de pierre
        _bte(scu, A_, s0, s1, z, z + .10, t - .10, t + .10); _profil(scu, A_, s0, s1, [(t - .12, z + h - .13), (t + .12, z + h - .13), (t + .14, z + h - .05), (t + .10, z + h), (t - .10, z + h), (t - .14, z + h - .05)])
        k = max(1, round((s1 - s0) / .21))
        for i in range(k):
            c = A_(s0 + (s1 - s0) * (i + .5) / k, 0, t); bal.tourne((c.x, c.y), [(r, Z0 + z + zz * (h - .13)) for r, zz in ((.050, .12), (.028, .20), (.068, .40), (.052, .55), (.026, .74), (.030, .86), (.052, .92), (.052, 1))], 8)
    def feronnerie(A_, pts, z, h=.92):                                   # garde-corps en fer forgé, galbé
        W = [A_(s, 0, t) for s, t in pts]; G = [Vector((p.x, p.y, 0)) for p in W]; cen = sum(G, Vector((0, 0, 0))) / len(G)
        for zz, r in ((z + .06, .014), (z + h - .16, .010), (z + h, .022)): ferr.tube([p + Vector((0, 0, Z0 + zz)) for p in G], r, 6)
        D = np.cumsum([0] + [(q - p).length for p, q in zip(G, G[1:])]); 
        for x in np.arange(.05, D[-1], .115):
            i = min(len(D) - 2, int(np.searchsorted(D, x) - 1)); f = (x - D[i]) / max(D[i + 1] - D[i], 1e-6); p = G[i].lerp(G[i + 1], f); e_ = (G[i + 1] - G[i]).normalized(); no = Vector((e_.y, -e_.x, 0)); no = no if no.dot(Vector((n.x, n.y, 0))) > -.2 else -no
            ferr.tube([p + no * g + Vector((0, 0, Z0 + z + zz)) for g, zz in ((0, .06), (.075, .22), (.09, .36), (.03, .58), (0, h))], .0075, 4, bout=False)
            if int(x / .115) % 3 == 1: c = p + Vector((0, 0, Z0 + z + h - .08)); ferr.tube([c + e_ * .045 * math.cos(k) + Vector((0, 0, .055 * math.sin(k))) for k in np.linspace(0, 6.283, 9)], .006, 4)
    # --- rez-de-chaussée : garages, boutiques, porche à auvent de tuiles
    rdc = []
    for k, (c, w, o_) in enumerate(tr):
        if k == 4: rdc.append((c, .85, 0, 3.0, True)); continue
        rdc.append((c, 1.45 if o_ else .72, 0 if o_ else .9, 2.75 if o_ else 2.6, False))
    _perce('F_pal_rdc', A, 0, L, 0, H[0] - .35, rdc, pied)
    for k, b_ in enumerate(rdc):
        c, w = b_[0], b_[1]
        if k == 4: fenetre(A, b_, False); continue
        if tr[k][2]:
            P = _contour(b_); scu.add([A(x, z, t) for t in (0, -.30) for x, z in P], [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)]); _bte(gar, A, c - w, c + w, 0, b_[3], -.30, -.26); [_bte(gar, A, c - w, c + w, zz, zz + .045, -.262, -.235) for zz in np.arange(.03, b_[3], .09)]
        else: fenetre(A, b_, False, ferme=RD.choice((0, .5, 0))); [_bte(ferr, A, x - .010, x + .010, .9, 2.6, -.05, -.03) for x in np.arange(c - w + .1, c + w, .14)]
    for zz in np.arange(.55, H[0] - .5, .55): pass
    c = tr[4][0]                                                        # auvent cintré du porche
    for i in range(15): x0, x1 = c - 1.5 + i * .2, c - 1.5 + (i + 1) * .2; tu.tube([A((x0 + x1) / 2, 3.95, .02), A((x0 + x1) / 2, 3.42, 1.0)], .105, 8)
    _bte(scu, A, c - 1.55, c + 1.55, 3.28, 3.36, 0, 1.0); [console(A, c + sg * 1.3, 3.28, .8, .75) for sg in (-1, 1)]
    _profil(scu, A, -.1, L + .1, [(0, H[0] - .40), (.08, H[0] - .40), (.14, H[0] - .28), (.14, H[0] - .16), (.30, H[0] - .08), (.30, H[0]), (0, H[0])])
    # --- étages courants : fenêtres des travées étroites et du premier étage
    for f in range(4):
        z0 = H[f]
        for k, (c, w, o_) in enumerate(tr):
            if o_ and f: continue
            haut = z0 + 2.85; arc = f in (0, 3); 
            if o_: [baies.append((c + dx, .52, z0 + .12, haut, True)) for dx in (-1.35, 0, 1.35)]
            else: baies.append((c, .60, z0 + .12, haut, arc))
    _perce('F_pal_mur', A, 0, L, H[0], H[4] + 1.0, baies, crem2)
    for b_ in baies: large = b_[1] > .55; fenetre(A, b_, large, ferme=RD.choice((0, 0, .35, .6, 1.0)))
    for f in range(4):                                                   # petits balcons galbés, fer et pierre en alternance
        for k, (c, w, o_) in enumerate(tr):
            if o_: continue
            z = H[f]; r = 1.18; pts = [(c + r * math.sin(q_), .10 + .62 * max(0, math.cos(q_)) ** .55) for q_ in np.linspace(-math.pi / 2, math.pi / 2, 13)]; V = [A(x, z + dz, t) for dz in (-.16, 0) for x, t in pts]; m = len(pts); scu.add(V, [tuple(range(m)), tuple(range(m, 2 * m))[::-1]] + [(i, m + i, m + i + 1, i + 1) for i in range(m - 1)]); [console(A, c + sg * .72, z - .16, .50, .50, .18) for sg in (-1, 1)]
            if (f + k // 2) % 2: feronnerie(A, pts, z)
            else:
                balustres(A, c - 1.0, c + 1.0, z, .60); 
                for sg in (-1, 1): _bte(scu, A, *sorted((c + sg * 1.0, c + sg * 1.18)), z, z + .95, .50, .70); _bte(scu, A, *sorted((c + sg * 1.04, c + sg * 1.14)), z + .1, z + .80, 0, .5)
            if f and RD.random() < .55: q_ = [A(c - 1.05, z + 3.0, .05), A(c + 1.05, z + 3.0, .05), A(c + 1.05, z + 2.35, .95), A(c - 1.05, z + 2.35, .95), A(c + 1.05, z + 2.15, .95), A(c - 1.05, z + 2.15, .95)]; st.add(q_, [(0, 3, 2, 1), (3, 5, 4, 2)])
    # --- les quatre oriels, sur trois étages, portés par des consoles sculptées
    for c, w, o_ in tr:
        if not o_: continue
        d, e_, r = 1.15, .95, 2.35; zb, zt_ = H[1], H[4]; pl = [(c - r, 0), (c - r + e_, d), (c + r - e_, d), (c + r, 0)]
        for (s0, t0), (s1, t1) in zip(pl, pl[1:]):
            p0, p1 = A(s0, 0, t0), A(s1, 0, t1); uu = Vector((p1.x - p0.x, p1.y - p0.y)); l = uu.length; uu /= l; B = _repere(p0, uu, Vector((uu.y, -uu.x)), Z0); B_ = []
            for f in (1, 2, 3):
                for x in ((l / 2 - .80, l / 2 + .80) if l > 2 else (l / 2,)): B_.append((x, .50 if l > 2 else .36, H[f] + .75, H[f] + 2.80, f == 3))
                if f > 1: _profil(scu, B, -.05, l + .05, [(0, H[f] - .12), (.07, H[f] - .12), (.10, H[f]), (.07, H[f] + .10), (0, H[f] + .10)])
                _bte(scu, B, l / 2 - (1.35 if l > 2 else .45), l / 2 + (1.35 if l > 2 else .45), H[f] + .22, H[f] + .60, 0, .035); _bte(scu, B, l / 2 - (1.45 if l > 2 else .5), l / 2 + (1.45 if l > 2 else .5), H[f] + .66, H[f] + .75, 0, .12)
            _perce('F_pal_oriel', B, 0, l, zb, zt_ + .4, B_, crem2); [fenetre(B, b_, False, ferme=RD.choice((0, 0, .3, .55, 1.0))) for b_ in B_]
            _profil(scu, B, -.08, l + .08, [(0, zb - .16), (.12, zb - .16), (.18, zb - .02), (.12, zb + .10), (0, zb + .10)])
        scu.add([A(s, z, t) for z in (zb - .16, zb) for s, t in pl], [(0, 1, 2, 3)]); scu.add([A(s, zb - .16 - (.65 if t == 0 else 0), t * .999) for s, t in pl], [(0, 3, 2, 1)]); [console(A, c + x, zb - .16, .98, 1.05, .30) for x in (-1.45, -.48, .48, 1.45)]
        _profil(scu, A, c - r - .1, c + r + .1, [(0, zt_ + .30), (d + .05, zt_ + .30), (d + .30, zt_ + .46), (d + .30, zt_ + .58), (0, zt_ + .58)])
        # fronton sculpté au-dessus de l'oriel
        F_ = [(c - 1.9, 0)] + [(c + 1.9 * math.sin(k), .55 + 1.05 * math.cos(k)) for k in np.linspace(-1.25, 1.25, 15)] + [(c + 1.9, 0)]; zf = H[4] + 1.35; m = len(F_); scu.add([A(x, zf + z, t) for t in (.34, .04) for x, z in F_], [tuple(range(m))[::-1], tuple(range(m, 2 * m))] + [(i, i + 1, m + i + 1, m + i) for i in range(m - 1)]); scu.tube([A(x, zf + z + .04, .30) for x, z in F_[1:-1]], .085, 8)
        cen = A(c, zf + .72, .36); scu.tourne((cen.x, cen.y), [(.001, cen.z - .36), (.20, cen.z - .30), (.33, cen.z), (.20, cen.z + .30), (.001, cen.z + .36)], 14)
        for sg in (-1, 1): scu.tube([A(c + sg * (.40 + .16 * k), zf + .55 - .30 * math.sin(k * .7) , .38) for k in range(7)], [.11, .13, .12, .13, .11, .10, .07], 8)
    # --- frise de guirlandes, denticules, corniche, balustrade de toit
    zf = H[4]; _profil(scu, A, -.05, L + .05, [(0, zf - .12), (.10, zf - .12), (.13, zf), (.08, zf + .10), (0, zf + .10)])
    for c, w, o_ in tr:
        if o_: continue
        for g in (-.72, .72):
            P = [A(c + g + x, zf + .72 - .34 * math.cos(x / .62 * math.pi / 2), .06) for x in np.linspace(-.62, .62, 11)]; scu.tube(P, [.05 + .05 * math.cos((k - 5) / 5 * 1.4) for k in range(11)], 7)
        for g in (-1.38, 0, 1.38): e0 = A(c + g, zf + .74, .07); scu.tourne((e0.x, e0.y), [(.001, e0.z - .12), (.11, e0.z), (.001, e0.z + .12)], 8)
    zc = zf + 1.0
    for x in np.arange(0, L, .30): _bte(scu, A, x, x + .16, zc - .02, zc + .14, 0, .30)
    _profil(scu, A, -.45, L + .45, [(-.4, zc + .14), (.34, zc + .14), (.42, zc + .24), (.58, zc + .30), (.62, zc + .42), (-.4, zc + .42)])
    for k, (c, w, o_) in enumerate(tr):
        if not o_: balustres(A, c - w / 2 + .1, c + w / 2 - .1, zc + .42, .12, .95)
        for sg in (-1, 1): _bte(scu, A, *sorted((c + sg * (w / 2 - .17), c + sg * (w / 2 + .17))), zc + .42, zc + 1.52, -.06, .32)
    # --- corps du bâtiment, pignons, toit, souches
    D_ = 19; cor = Tas(); cor.add([A(s, z, t) for z in (-1.5, zc + .42) for s, t in ((0, -.02), (L, -.02), (L, -D_), (0, -D_))], [(0, 4, 5, 1)][:0] + [(1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0), (4, 7, 6, 5)]); cor.add([A(0, -1.5, 0), A(L, -1.5, 0), A(L, 0, 0), A(0, 0, 0)], [(0, 1, 2, 3)]); cor.obj('F_pal_corps', crem2)
    fond = Tas(); fond.add([A(0, 0, -.45), A(L, 0, -.45), A(L, zc, -.45), A(0, zc, -.45)], [(0, 1, 2, 3)]); fond.obj('F_pal_noir', MX['noir'])
    for p0, uu in ((A(0, 0, -D_), n), ):                                 # pignon sud-ouest : quelques fenêtres
        B = _repere(p0, uu, -u, Z0)
        for f in range(4):
            for x in (4.5, 9.5, 14.5): b_ = (x, .55, H[f] + .7, H[f] + 2.6, False); P = _contour(b_, 0, 0); vi.add([B(x_, z, .03) for x_, z in P], [(3, 2, 1, 0)]); _bte(scu, B, x - .7, x + .7, H[f] + .58, H[f] + .70, 0, .12); _bte(cad, B, x - .03, x + .03, H[f] + .7, H[f] + 2.6, .03, .06); [_bte(volt, B, *sorted((x + sg * .57, x + sg * 1.08)), H[f] + .7, H[f] + 2.6, .02, .06) for sg in (-1, 1)]
    for s_, t_ in ((7, -7), (16, -11), (27, -6), (33, -12)): _bte(scu, A, s_, s_ + 1.4, zc + .4, zc + 2.3, t_, t_ + .8)
    for t_, nm, m_, bz in ((scu, 'F_pal_sculptures', sculp, 0), (volt, 'F_pal_volets', vol, 0), (ferr, 'F_pal_ferronnerie', fer, 0), (st, 'F_pal_stores', toile, 0), (cad, 'F_pal_huisseries', MX['blanc'], 0), (vi, 'F_pal_vitres', vit, 0), (bal, 'F_pal_balustres', sculp, 0), (tu, 'F_pal_tuiles', tuile_, 0), (gar, 'F_pal_garages', garage, 0)): t_.obj(nm, m_, lisse=nm.endswith('balustres'))
    for nm in ('F_pal_sculptures', 'F_pal_volets', 'F_pal_huisseries', 'F_pal_garages', 'F_pal_ferronnerie'):
        o = bpy.data.objects.get(nm); 
        if o: bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    print('PALAIS', sum(len(o.data.polygons) for o in bpy.data.objects if o.name.startswith('F_pal')), 'faces', flush=True)
