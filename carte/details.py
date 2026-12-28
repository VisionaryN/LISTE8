# Suite de construire_ville.py : commerces d'époque, terrasses, rue, plage, jardins, bateaux. (même espace de noms)
rd = random.Random(77); U = rd.uniform
def suivant(a, b): l = math.dist(a, b); return ((b[0] - a[0]) / l, (b[1] - a[1]) / l), l
def sol(x, y): return float(ZN([x], [y])[0])
def plaque(o, m, a, b, z0, z1, e=.05, dec=0.0):                       # panneau vertical entre deux points
    u, l = suivant(a, b); n = (u[1], -u[0]); boite(o, m, ((a[0] + b[0]) / 2 + n[0] * dec, (a[1] + b[1]) / 2 + n[1] * dec), u, l, e, z0, z1)
def store(o, m, a, b, z, prof, chute=.5, lamb=.22):                   # store banne, a->b vu de la rue de gauche à droite
    u, l = suivant(a, b); n = (u[1], -u[0]); q = [(*a, z), (*b, z), (b[0] + n[0] * prof, b[1] + n[1] * prof, z - chute), (a[0] + n[0] * prof, a[1] + n[1] * prof, z - chute)]; q += [(q[3][0], q[3][1], q[3][2] - lamb), (q[2][0], q[2][1], q[2][2] - lamb)]
    tri(o, m, q, [(0, 3, 2, 1), (0, 1, 2, 3), (3, 4, 5, 2), (2, 5, 4, 3)])
def bac(x, y, u, l, z, haut=1.15, plante='haie'):                     # jardinière garnie
    boite('details', 'beton_clair', (x, y), u, l, .46, z, z + .48)
    if plante == 'haie':
        for k in np.arange(-l / 2 + .25, l / 2, .42): inst('buis', x + u[0] * k, y + u[1] * k, z + .42, U(0, 6), U(.85, 1.1) * haut)
    else:
        for k in np.arange(-l / 2 + .2, l / 2, .26): inst(rd.choice(plante), x + u[0] * k + U(-.06, .06), y + u[1] * k + U(-.06, .06), z + .44, U(0, 6), U(.9, 1.4))
def tables(poly, z, pas=2.5, modele='table_bistrot', p_table=.9, para=None):
    x0, y0, x1, y1 = poly.bounds; k = 0
    for x in np.arange(x0 + .9, x1, pas):
        for y in np.arange(y0 + .9, y1, pas):
            p = Point(x + U(-.15, .15), y + U(-.15, .15))
            if poly.buffer(-.85).contains(p) and rd.random() < p_table:
                r = U(-.2, .2) + rd.choice((0, 1.57)); inst(modele, p.x, p.y, z, r, 1.0); k += 1
                if para and k % 2 == 0: inst('parasol_' + para, p.x, p.y, z, 0, 1.05)
                if rd.random() < .35: a = r + 1.57; inst('perso_assis_%d' % rd.randrange(3), p.x + math.cos(a) * .62, p.y + math.sin(a) * .62, z, a + math.pi, 1)

# ---------- kiosque à journaux près de la rose des vents ----------
K = T.KIOSQUE_PRESSE; c, u, n = K['c'], K['u'], (K['u'][1], -K['u'][0]); q = rect(c, u, K['l'], K['p']); prisme('details', 'metal_vert', q, ZE, ZE + K['h'] - .1); prisme('details', 'toile_blanc', Polygon(q).buffer(.55, join_style=2), ZE + K['h'] - .1, ZE + K['h'] + .12, dessous=True); prisme('details', 'toile_blanc', rect(c, u, 2.0, 1.4), ZE + K['h'] + .1, ZE + K['h'] + .5)
f0 = (c[0] + n[0] * (K['p'] / 2 + .03), c[1] + n[1] * (K['p'] / 2 + .03)); boite('details', 'plastique_noir', f0, u, 3.6, .06, ZE + 1.0, ZE + 2.15); boite('details', 'inox', (f0[0] + n[0] * .2, f0[1] + n[1] * .2), u, 3.7, .45, ZE + .92, ZE + 1.0)
for sx in (-1, 1): a_ = (f0[0] + u[0] * sx * 1.9, f0[1] + u[1] * sx * 1.9)
for k in range(9):                                                    # revues et cartes postales
    for r_ in range(4): boite('details', ('serviette_bleu', 'serviette_rose', 'serviette_jaune', 'carton', 'panneau_rouge', 'serviette_vert')[rd.randrange(6)], (f0[0] + u[0] * (k - 4) * .38 + n[0] * .06, f0[1] + u[1] * (k - 4) * .38 + n[1] * .06), u, .24, .02, ZE + .08 + r_ * .21, ZE + .26 + r_ * .21)
texte('PRESSE  TABACS', 'enseigne', (f0[0] + n[0] * .56, f0[1] + n[1] * .56, ZE + K['h'] - .08), (u[0], u[1]), .22); 
for s_ in (-1.4, 1.2):                                                # tourniquets de cartes
    x, y = f0[0] + u[0] * s_ + n[0] * 1.1, f0[1] + u[1] * s_ + n[1] * 1.1; tube('details', 'inox', [(x, y, ZE), (x, y, ZE + 1.75)], .025, 6)
    for r_ in range(5):
        for a_ in range(6): t = a_ * 1.047; boite('details', ('carton', 'serviette_bleu', 'serviette_jaune')[(a_ + r_) % 3], (x + math.cos(t) * .2, y + math.sin(t) * .2), (-math.sin(t), math.cos(t)), .16, .01, ZE + .5 + r_ * .25, ZE + .68 + r_ * .25)

# ---------- Da Caterina, sur la promenade haute ----------
D = T.DA_CATERINA; ha, hb = D['haie']; u, L_ = suivant(ha, hb); n = (-u[1], u[0]); P_ = lambda s, t: (ha[0] + u[0] * s + n[0] * t, ha[1] + u[1] * s + n[1] * t)       # t : vers le mur
prof_ = min(6.6, LineString([ha, hb]).distance(MR) - 1.2); pt_ = Polygon([P_(0, .4), P_(L_, .4), P_(L_, prof_), P_(0, prof_)]); prisme('details', 'tapis_rouge', pt_, ZE, ZE + .015)
for s in np.arange(.8, L_, 1.75):
    if not 9 < s < 11: bac(*P_(s, 0), u, 1.5, ZE)
for s in np.arange(1.7, L_, 3.4):                                     # grandes toiles vert pâle sur mâts
    for t in ((prof_ - .4) * .32, (prof_ - .4) * .8): inst('voile', *P_(s, t + .3), ZE, math.atan2(u[1], u[0]), 1.0)
tables(pt_, ZE + .015, 2.05); q = D['kiosque']; g = Polygon(q); prisme('details', 'enduit_creme', g.buffer(-.4, join_style=2), ZE, ZE + 2.7); prisme('details', 'toile_vert_pale', g.buffer(.3, join_style=2), ZE + 2.7, ZE + 2.9, dessous=True)
u, l = suivant(q[0], q[1]); n = (u[1], -u[0]); m_ = lambda s, t: (q[0][0] + u[0] * s + n[0] * t, q[0][1] + u[1] * s + n[1] * t); boite('details', 'bois', m_(l / 2, -.36), u, l - 1.6, .16, ZE, ZE + 1.08); boite('details', 'verre_auto', m_(l / 2, -.38), u, l - 1.8, .06, ZE + 1.1, ZE + 2.3); store('details', 'toile_vert_pale', m_(.2, -.1), m_(l - .2, -.1), ZE + 2.65, 1.5); texte('DA CATERINA', 'enseigne', (*m_(l / 2, 0.32), ZE + 2.7), u, .34); inst('ardoise', *m_(l + .9, .5), ZE, math.atan2(n[1], n[0]) + 1.57); 
for s in np.arange(.8, l - .5, .75): x, y = m_(s, .25); tube('details', 'inox', [(x, y, ZE), (x, y, ZE + .72)], .025, 6); boite('details', 'bois', (x, y), u, .34, .34, ZE + .72, ZE + .77)
CAT = unary_union([pt_, g]).buffer(1.2)
# ---------- terrasse couverte du restaurant, entre l'esplanade et la rose des vents (aériennes 2012 et 2017) ----------
TE = [(-121.6, -125.2), (-117.4, -127.8), (-127.4, -144.6), (-131.8, -142.4)]; gT = Polygon(TE); prisme('details', 'toile_vert_pale', gT.buffer(.25, join_style=2), ZE + 2.75, ZE + 2.87, dessous=True); prisme('details', 'pont_teck', gT, ZE - .05, ZE + .02)
for a, b in zip(TE, TE[1:] + TE[:1]):
    for x, y, ux, uy, s in le_long([a, b], 3.4, .1): poutre('details', 'metal_blanc', (x, y, ZE), (x, y, ZE + 2.75), .09, .09)
    poutre('details', 'metal_blanc', (*a, ZE + 2.76), (*b, ZE + 2.76), .10, .16)
tables(gT, ZE + .02, 2.3); u, l = suivant(TE[1], TE[2])
for s in np.arange(1.0, l, 2.1): bac(TE[1][0] + u[0] * s + .5, TE[1][1] + u[1] * s - .3, u, 1.5, ZE)

# ---------- cellules sous l'esplanade : enseignes et marchandises ----------
ks = -1; LC = list(le_long(T.ESP_MER, 4.6, 52)); cel = []
for x, y, ux, uy, s in LC:
    if any(-1.5 < s - t < 8.5 for t in trous): continue
    cel.append((x + ux * 2.3, y + uy * 2.3, ux, uy, s))
for k, (x, y, ux, uy, s) in enumerate(cel):
    n = (uy, -ux); Q = lambda a, t: (x + ux * a + n[0] * t, y + uy * a + n[1] * t); nom = T.CELLULES.get(k)
    if not nom and rd.random() < .55: continue
    if nom: texte(nom, ('enseigne', 'enseigne_bleu')[k % 2], (*Q(0, .12), ZB + 2.31), (ux, uy), min(.30, 5.4 / len(nom)))
    store('details', ('toile_bleu', 'toile_blanc', 'toile_rayee', 'toile_vert')[k % 4], Q(-1.75, .06), Q(1.75, .06), ZB + 2.75, 1.3)
    if nom and ('MAILLOT' in nom or 'LICORNE' in nom or 'SOUV' in nom):
        for a in (-1.3, -.4, .9):                                     # portants, serviettes, bouées, ballons
            tube('details', 'inox', [(*Q(a - .35, 1.5), ZB), (*Q(a - .35, 1.5), ZB + 1.5), (*Q(a + .35, 1.5), ZB + 1.5), (*Q(a + .35, 1.5), ZB)], .018, 6)
            for j in range(9): boite('details', rd.choice(('serviette_bleu', 'serviette_rose', 'serviette_jaune', 'serviette_vert', 'maillot_rouge', 'maillot_noir', 'serviette_blanc')), Q(a - .3 + j * .075, 1.5), n, .32, .035, ZB + U(.75, .95), ZB + 1.46)
        for j in range(5): inst('bouee_plage', *Q(-1.5 + j * .75, .28), ZB + 1.9, math.atan2(uy, ux), U(.9, 1.1))
        for j in range(6): boite('details', rd.choice(('serviette_bleu', 'serviette_rose', 'serviette_jaune', 'serviette_vert')), Q(-1.4 + j * .5, .10), (ux, uy), .42, .03, ZB + .5, ZB + 1.6)

# ---------- Glacier Mullot, restaurants de plage : terrasses garnies ----------
for p in T.PAVILLONS:
    g = Polygon(p['p']); z0 = ZB if BASSE.intersection(g).area > .3 * g.area else T.Z_SABLE + .12
    if p['toit'] == 'gris':
        for x, y, ux, uy, s in le_long([p['p'][3], p['p'][2]], 3.6, 1): inst('table_bistrot', x + uy * 1.6, y - ux * 1.6, ZB, U(0, 3), 1)
        continue
    tables(g, z0 + .06, 2.3); e = list(g.exterior.coords)
    for a, b in zip(e, e[1:]):                                       # paravents vitrés bas et jardinières
        u, l = suivant(a, b)
        if l < 5 or MER.distance(LineString([a, b]).centroid) < MER.distance(g.centroid): continue
        boite('plage_batis_verre', 'verriere', ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), u, l - 1.8, .03, z0 + .1, z0 + 1.15); tube('details', 'metal_blanc', [(a[0] + u[0] * .9, a[1] + u[1] * .9, z0 + 1.16), (b[0] - u[0] * .9, b[1] - u[1] * .9, z0 + 1.16)], .02, 6)
        for t in (.45, l - .45): inst('pot_fleuri', a[0] + u[0] * t, a[1] + u[1] * t, z0 + .06, U(0, 6), U(.8, 1.05))
    if p['nom']: x, y = g.centroid.coords[0]; inst('ardoise', e[0][0], e[0][1], z0, U(0, 6), 1)

# ---------- côté avenue : Avenue 31, Maya Bay, Café Llorca, Petit Casino ----------
def facade_proche(pt, nom):                                          # arête d'immeuble la plus proche d'un point
    b = min((b for b in BAT if b['n'] == nom), key=lambda b: Polygon(b['parts'][0]['p']).distance(Point(pt))); g = Polygon(b['parts'][0]['p']).buffer(0); e = list(g.exterior.coords); e = e if g.exterior.is_ccw else e[::-1]; a, c = min(((a, c) for a, c in zip(e, e[1:]) if math.dist(a, c) > 9), key=lambda s: LineString(s).distance(Point(pt))); return a, c, b['sol2']
def devanture(pt, imm, nom, m_store, m_ens, long=12.0, terr=4.2, para='creme'):
    a, b, z = facade_proche(pt, imm); u, l = suivant(a, b); n = (u[1], -u[0]); s = min(max(LineString([a, b]).project(Point(pt)), long / 2 + .3), max(l - long / 2 - .3, long / 2)); W_ = min(long, l - .6); Q = lambda t, d: (a[0] + u[0] * (s + t) + n[0] * d, a[1] + u[1] * (s + t) + n[1] * d); z = max(z, sol(*Q(0, 2)))
    plaque('details', 'verre_auto', Q(-W_ / 2, 1.62), Q(W_ / 2, 1.62), z + .1, z + 2.7); store('details', m_store, Q(-W_ / 2, 1.65), Q(W_ / 2, 1.65), z + 3.0, 2.0); plaque('details', 'enduit_blanc', Q(-W_ / 2, 1.66), Q(W_ / 2, 1.66), z + 3.0, z + 3.6, .1); texte(nom, m_ens, (*Q(0, 1.78), z + 3.12), u, .4)
    for t in np.arange(-W_ / 2, W_ / 2 + .1, 2.0): boite('details', 'metal_sombre', Q(t, 1.66), u, .07, .08, z, z + 2.8)
    g = Polygon([Q(-W_ / 2, 2.0), Q(W_ / 2, 2.0), Q(W_ / 2, 2 + terr), Q(-W_ / 2, 2 + terr)]).difference(ROUT.buffer(.4)); zt_ = max(sol(*c_) for c_ in list(polys(g)[0].exterior.coords)) + .06 if polys(g) else z
    if polys(g) and g.area > 12: prisme('details', 'pont_teck', g, zt_ - .8, zt_); tables(polys(g)[0], zt_, 2.2, para=para); [bac(*Q(t, 2 + terr), u, 1.5, zt_ - .1) for t in np.arange(-W_ / 2 + 1, W_ / 2, 2.1) if g.buffer(.4).contains(Point(Q(t, 2 + terr - .2)))]
devanture(T.AVENUE_31, "L'Estoril", 'AVENUE 31', 'toile_blanc', 'metal_sombre'); devanture(T.MAYA_BAY, 'Le Roccabella', 'MAYA BAY', 'toile_rouge', 'enseigne', 10); devanture(T.PETIT_CASINO, min((b for b in BAT if b['n'] and Polygon(b['parts'][0]['p']).distance(Point(T.PETIT_CASINO)) < 25), key=lambda b: Polygon(b['parts'][0]['p']).distance(Point(T.PETIT_CASINO)), default=dict(n="L'Estoril"))['n'], 'PETIT CASINO', 'toile_vert', 'enseigne', 9, 0.1)
x, y = T.CAFE_LLORCA; g = Polygon(rect((x + 3.5, y - 3), (.68, .73), 15, 9)).intersection(Polygon(GF_BLANC).buffer(-.8)); prisme('details', 'pont_teck', g, 13.0, 13.06); [tables(p_, 13.06, 2.3, para='blanc') for p_ in polys(g)]; texte('CAFE LLORCA', 'metal_sombre', (x + 9, y - 13.4, 11.4), (.68, .73), .9)

# ---------- Alang Beach Bar et plage du Méridien ----------
A_ = T.ALANG; x, y, rx, ry = A_['paillote']; z = sol(x, y)
def paillote(x, y, rx, ry, z, h=2.5, rot=.5):
    m = 26; ca, sa = math.cos(rot), math.sin(rot); R_ = lambda a, k: (x + ca * rx * k * math.cos(a) - sa * ry * k * math.sin(a), y + sa * rx * k * math.cos(a) + ca * ry * k * math.sin(a))
    p, uv = [], []
    for k, (r_, zz) in enumerate(((1.08, h - .25), (1.02, h), (.62, h + 1.0), (.12, h + 2.0))):
        for j in range(m): a = 6.2832 * j / m; p.append((*R_(a, r_ * (1 + .02 * math.sin(j * 5))), z + zz)); uv.append((j / m * 14, k * 1.3))
    f = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(3) for j in range(m)]; tri('details', 'paille', p, f + [q[::-1] for q in f], uv=uv)
    for a in np.arange(0, 6.28, .785): tube('details', 'bois_sombre', [(*R_(a, .9), z), (*R_(a, .9), z + h + .2)], .08, 7)
    pr = [R_(a, .55) for a in np.linspace(.4, 5.2, 16)]
    for a, b in zip(pr, pr[1:]): u, l = suivant(a, b); boite('details', 'bois', ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), u, l + .02, .12, z, z + 1.02); boite('details', 'pont_teck', ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), u, l + .04, .5, z + 1.02, z + 1.08)
paillote(x, y, rx, ry, z); texte('ALANG BEACH BAR', 'enseigne', (x + 2.6, y - 3.7, z + 2.45), (.8, .6), .38); z = max(sol(*p) for p in A_['pont']); prisme('details', 'pont_teck', A_['pont'], z - 1, z + .12); prisme('details', 'toile_creme', Polygon(A_['pont']).buffer(.2, join_style=2), z + 2.7, z + 2.8, dessous=True); [poutre('details', 'bois_sombre', (*p, z), (*p, z + 2.7), .1, .1) for p in A_['pont']]; tables(Polygon(A_['pont']), z + .12, 2.2)
z = max(sol(*p) for p in A_['gris']); prisme('details', 'enduit_blanc', A_['gris'], z - 1, z + 2.7, 'toit_gris')

# ---------- sculptures, jardins, haies ----------
zp = lambda x, y: zp1(x, y) if PROM.contains(Point(x, y)) else sol(x, y)
xd, yd = MR.interpolate(66).x, MR.interpolate(66).y; ud = MR.interpolate(68); u, _ = suivant((xd, yd), (ud.x, ud.y)); n = (-u[1], u[0]); xd, yd = xd + n[0] * 8, yd + n[1] * 8; z = zp(xd, yd)      # « la dormeuse » sur son socle de galets (photo 2009)
prisme('details', 'beton', Polygon(rect((xd, yd), u, 2.5, .95)).buffer(.12), z - .2, z + .36)
for _ in range(210): t = U(0, 6.2832); cx_, cy_ = math.cos(t), math.sin(t); e_ = max(abs(cx_) / 1.36, abs(cy_) / .60); a, b = cx_ / e_, cy_ / e_; boule('details', 'galet', (xd + u[0] * a + n[0] * b, yd + u[1] * a + n[1] * b, z + U(.03, .36)), U(.07, .12), U(.05, .09), rd, 7, 4, .1)
inst('dormeuse', xd, yd, z + .38, math.atan2(u[1], u[0]), 1.0)
verts = polys(VERT.intersection(unary_union([PROM, AVU, AUT]).buffer(2)).intersection(box(-190, -270, 115, 90))); fl = ['gazania_0', 'gazania_1', 'gazania_2', 'ursinia', 'pervenche_0', 'pervenche_1']
def dans(g, n_, marge=.3):
    g = g.buffer(-marge); x0, y0, x1, y1 = g.bounds if not g.is_empty else (0, 0, 0, 0); X = np.random.default_rng(int(abs(x0 * 7 + y0) * 10) % 9973).uniform((x0, y0), (x1, y1), (n_, 2)); return X[contains_xy(g, X[:, 0], X[:, 1])] if not g.is_empty else X[:0]
cal = lambda X: [zp(*p) for p in X]; nt_ = 0
for g in verts:                                                      # pelouse en vrais brins, massifs fleuris, arbustes
    A0 = g.area; bb = g.bounds; rec = max(1, (bb[2] - bb[0]) * (bb[3] - bb[1])); X = dans(g, int(rec * 7.5), .08); zx = np.where(contains_xy(PROM, X[:, 0], X[:, 1]), Zprom(X[:, 0], X[:, 1]), ZN(X[:, 0], X[:, 1])) if len(X) else []
    for (x, y), z in zip(X, zx): inst('touffe_%d' % (nt_ % 3), x, y, z + .0, U(0, 6.28), U(.8, 1.35)); nt_ += 1
    if A0 < 25: continue
    for _ in range(int(A0 / 55) + 1):                                # massif : fleurs denses au centre d'un arbuste
        c_ = dans(g, 40, 1.4)
        if not len(c_): break
        x, y = c_[rd.randrange(len(c_))]; z = zp(x, y); t = rd.random(); r_ = U(1.0, 1.9)
        if t < .5: inst(rd.choice(('laurier_rose', 'laurier_rose', 'chamaerops', 'agave', 'boule_buis')), x, y, z, U(0, 6), U(.8, 1.2))
        elif t < .62: inst('exotique_%d' % rd.randrange(2), x, y, z, U(0, 6), U(1.1, 1.7))
        f_ = rd.choice(fl)
        for _ in range(int(26 * r_)): a, q_ = U(0, 6.28), r_ * math.sqrt(rd.random()); p = (x + math.cos(a) * q_, y + math.sin(a) * q_); (g.contains(Point(p)) and inst(f_, *p, zp(*p), U(0, 6), U(1.0, 1.7)))
for d_ in (1.35,):                                                    # haie basse taillée le long de la promenade haute
    for x, y, ux, uy, s in le_long(decale(T.ESP_MUR[3:], d_), .5, 0):
        if VERT.buffer(.6).contains(Point(x, y)) and int(s / 9) % 4 != 3: inst('buis', x, y, zp(x, y) - .05, U(0, 6), U(.9, 1.15))
for x, y, ux, uy, s in le_long(decale(T.ESP_MUR[4:], 5.2), 27, 12):   # groupes de palmiers de Chine et washingtonias (photo avenue 2009)
    if ROUT.buffer(.5).contains(Point(x, y)): continue
    for k in range(3): a = k * 2.1; inst('chamaerops', x + math.cos(a) * 1.0, y + math.sin(a) * 1.0, zp(x, y), U(0, 6), U(1.0, 1.7))
    inst('washingtonia', x + 2.2, y + 1.2, zp(x, y), U(0, 6), U(1.0, 1.35), U(1.3, 1.9))
for s in np.arange(6, MR.length, 1.4):                               # bougainvilliers qui retombent sur le mur rose
    if math.sin(s * .13) + math.sin(s * .047 + 2) < 1.05: continue
    p = MR.interpolate(s); 
    if any(LineString([h['a'], h['b']]).distance(p) < 4.5 for h in T.HUBBAS): continue
    inst('bougainvillier', p.x, p.y, ztop(p.x, p.y) + .1, U(0, 6), U(.8, 1.25))
hl = [(fx + 6.4 + 3.2 * math.cos(t), fy - 5.6 + 1.0 * math.sin(t)) for t in np.linspace(0, 6.2, 8)]
for x, y, ux, uy, s in le_long([(84.6, 41.0), (80.6, 37.5), (76.4, 34.0)], .48, .3): inst('buis', x, y, ZE - .05, U(0, 6), 1.5)      # haie derrière la fontaine (photo 2014)
for x, y in ((86.5, 43.6), (80.5, 36.2), (73.2, 31.6)): bx_ = (x + .4, y - .4); inst('pin_%d' % rd.randrange(3), *bx_, ZE - 3.2 if BASSE.contains(Point(bx_)) else ZE, U(0, 6), 1.1)

# ---------- mobilier de l'esplanade ----------
for s in np.arange(60, LM - 8, 31):
    p = decale(sous_ligne(T.ESP_MER, s, s + 1), 1.15)[0]
    if min(abs(s - t) for t in trous) > 3 and not CAT.contains(Point(p)): inst('poubelle_ville', *p, ZE, U(0, 6), 1)
for t_ in (.12, .3, .47, .66, .83): p = axe.interpolate(t_, True) if False else axe.interpolate(t_ * axe.length); inst('plaque_egout', p.x + U(-1, 1), p.y + U(-1, 1), ZE - .06, U(0, 6), 1)
for r_ in RAILS:                                                      # arêtes noircies par la cire et les trucks
    if r_['t'] not in ('ledge', 'hubba') or R() < .25: continue
    L = r_['p']; l = sum(math.dist(a, b) for a, b in zip(L, L[1:])); s0 = U(0, max(0, l * .4)); L2 = LineString([p[:2] for p in L]); z_ = lambda s: np.interp(s, np.r_[0, np.cumsum([math.dist(a[:2], b[:2]) for a, b in zip(L, L[1:])])], [p[2] for p in L]); s1 = min(L2.length, s0 + U(2.5, 7)); ps = [s0 + (s1 - s0) * k / 8 for k in range(9)]; q = [L2.interpolate(s) for s in ps]
    for k in range(8):
        a, b = q[k], q[k + 1]; u, l_ = suivant((a.x, a.y), (b.x, b.y)) if a.distance(b) > 1e-6 else ((1, 0), 0); n = (-u[1] * .03 * math.sin(3.14 * (k + .5) / 8), u[0] * .03 * math.sin(3.14 * (k + .5) / 8)); za, zb__ = z_(ps[k]) + .003, z_(ps[k + 1]) + .003; tri('details', 'cire', [(a.x - n[0], a.y - n[1], za), (b.x - n[0], b.y - n[1], zb__), (b.x + n[0], b.y + n[1], zb__), (a.x + n[0], a.y + n[1], za)], [(0, 1, 2, 3)])
for k, (x, y) in enumerate(((fx - 13, fy - 9), (28, 14), (-6, -14.5), (-88, -86), (-128, -150), (-140, -186), (60, 32), (-100, -104))): inst(('perso_debout_%d', 'perso_marche_%d')[k % 2] % (k % 4), x, y, ZE, U(0, 6), U(.96, 1.04))
for x, y, r_ in ((36.5, 12.8, .6), (-19.5, -31.5, 3.9)): inst('perso_assis_%d' % rd.randrange(3), x, y, ZE + .02, r_, 1)

# ---------- avenue Princesse Grace : circulation, stationnement, signalisation ----------
from mathutils.bvhtree import BVHTree
_v, _f = [], []
for (_o, _m), _q in M.items():
    if _m == 'asphalte': _b = len(_v); _v += _q.v; _f += [tuple(_b + i for i in f_) for f_ in _q.f]
BV = BVHTree.FromPolygons(_v, _f)
def zr(x, y):                                                         # hauteur exacte de la chaussée
    h_ = BV.ray_cast((x, y, 200), (0, 0, -1))[0]; return h_[2] if h_ else sol(x, y) - .115
occ = []
for v in AVN:
    L = v['p']; long_ = LineString(L).length
    if long_ < 14: continue
    for x, y, ux, uy, s in le_long(L, 17 + U(0, 8), 6):
        if not(-260 < x < 230) or rd.random() < .25: continue
        off = 0 if v['u'] else -1.7; p = (x - uy * off, y + ux * off)
        if all(math.dist(p, q) > 7 for q in occ) and ROUT.buffer(-.8).contains(Point(p)):
            occ.append(p); k = 6.2832 / 4; u_ = np.array((ux, uy)); za, zb_2 = zr(x + ux * 2, y + uy * 2), zr(x - ux * 2, y - uy * 2); (inst('bus', *p, (za + zb_2) / 2, math.atan2(uy, ux)) if rd.random() < .06 else inst('auto_%d' % rd.randrange(7), *p, (za + zb_2) / 2, math.atan2(uy, ux), 1))
b_ = [l for l in getattr(ROUT.boundary, 'geoms', [ROUT.boundary])]
for l in b_:                                                          # scooters garés le long des trottoirs
    for s in np.arange(5, l.length, 1.15):
        if math.sin(s * .08) < .86: continue
        p = l.interpolate(s); q = l.interpolate(s + .4)
        if not(-200 < p.x < 100 and -240 < p.y < 90) or p.distance(q) < .1: continue
        u, _ = suivant((p.x, p.y), (q.x, q.y)); n = (-u[1], u[0]); t = (p.x + n[0] * 1.1, p.y + n[1] * 1.1); t = t if ROUT.contains(Point(t)) else (p.x - n[0] * 1.1, p.y - n[1] * 1.1)
        if ROUT.contains(Point(t)) and all(math.dist(t, o_) > 4.5 for o_ in occ): inst('scooter_%d' % rd.randrange(3), *t, zr(*t), math.atan2(n[1], n[0]) + U(-.12, .12), 1)
for v in AVN:                                                         # passages piétons
    for x, y, ux, uy, s in le_long(v['p'], 78, 30):
        if not(-250 < x < 200): continue
        for k in np.arange(-8, 8, 1.0):
            c_ = (x - uy * k, y + ux * k)
            if ROUT.buffer(-.35).contains(Point(c_)): 
                p = [(c_[0] + ux * a - uy * b, c_[1] + uy * a + ux * b) for a in np.linspace(-1.6, 1.6, 9) for b in (-.25, 0, .25)]; tri('details', 'marquage', [(*q, zr(*q) + .012) for q in p], [(i * 3 + j, (i + 1) * 3 + j, (i + 1) * 3 + j + 1, i * 3 + j + 1) for i in range(8) for j in (0, 1)])
        for sg in (-1, 1):
            for k in np.arange(3, 12, .5):
                c_ = (x - uy * k * sg + ux * 2.1, y + ux * k * sg + uy * 2.1)
                if not ROUT.buffer(.45).contains(Point(c_)): inst('panneau_pieton', *c_, sol(*c_), math.atan2(uy, ux) + (3.14 if sg > 0 else 0)); break
for k, (x, y) in enumerate(((-92, -80), (12, 12))):                   # abribus
    s = MR.project(Point(x, y)); p = MR.interpolate(s); q = MR.interpolate(s + 1); u, _ = suivant((p.x, p.y), (q.x, q.y)); n = (-u[1], u[0]); o_ = (p.x + n[0] * 9.5, p.y + n[1] * 9.5); z = zp(*o_)
    if ROUT.buffer(.3).contains(Point(o_)): continue
    boite('details', 'metal_sombre', o_, u, 4.2, 1.6, z + 2.4, z + 2.5); boite('details', 'verriere', (o_[0] - n[0] * .7, o_[1] - n[1] * .7), u, 4.0, .03, z + .2, z + 2.3); boite('details', 'bois', (o_[0] - n[0] * .4, o_[1] - n[1] * .4), u, 2.4, .35, z + .42, z + .47)
    for a in (-2, 2): boite('details', 'metal_sombre', (o_[0] + u[0] * a - n[0] * .7, o_[1] + u[1] * a - n[1] * .7), u, .08, .08, z, z + 2.4)
    texte('LARVOTTO', 'plaque', (*o_, z + 2.52), (-u[0], -u[1]), .22)
for x, y, ux, uy, s in le_long(decale(T.ESP_MUR[4:], 2.2), 46, 20): z = zp(x, y); tube('details', 'metal_sombre', [(x, y, z), (x, y, z + 1.05)], .05, 8); inst('poubelle_ville', x + ux * .8, y + uy * .8, z, U(0, 6), 1)

# ---------- plage : baigneurs, serviettes, jeux, pédalos ----------
libre = SABLE.intersection(Polygon(T.BASSE_MER + T.RIVAGE_N[::-1] + T.RIVAGE_S[::-1]).buffer(0)).buffer(-3.2).difference(unary_union([Polygon(p['p']).buffer(2) for p in T.PAVILLONS] + [Polygon(T.VOLLEY).buffer(1)] + [Polygon(b['p']).buffer(1.5) for b in T.BOSQUETS])); pr_o = [(x, y) for k in INST if k.startswith('parasol') for (x, y, *_) in INST[k]]
from scipy.spatial import cKDTree
kd = cKDTree(pr_o); x0, y0, x1, y1 = libre.bounds; nb_ = 0; pose_ = []
for _ in range(5200):
    x, y = U(x0, x1), U(y0, y1)
    if nb_ > 170 or not libre.contains(Point(x, y)) or kd.query((x, y))[0] < 2.6 or any(math.dist((x, y), p) < 2.5 for p in pose_): continue
    z = float(ZS([x], [y])[0]); pose_.append((x, y)); nb_ += 1; r_ = U(0, 6.28)
    if z < .5: continue
    inst('serviette_%d' % rd.randrange(5), x, y, z + .015, r_); t = rd.random()
    if t < .42: inst('perso_couche_%d' % rd.randrange(4), x, y, z + .03, r_)
    elif t < .62: inst('perso_sable_%d' % rd.randrange(3), x, y, z + .03, r_)
    elif t < .72: inst('perso_debout_%d' % rd.choice((4, 5)), x + 1.1, y, z, U(0, 6))
    if rd.random() < .4: inst('parasol_' + rd.choice(('bleu', 'rayee', 'jaune', 'vert', 'rose')), x + math.cos(r_ + 1.6) * .8, y + math.sin(r_ + 1.6) * .8, z, U(0, 6), .85)
    if rd.random() < .25: inst('sac_plage', x + .7, y + .5, z, U(0, 6))
for _ in range(16):                                                   # baigneurs dans l'eau
    s = U(20, 150); p = rivs[rd.randrange(2)].interpolate(s); q = (p.x + U(3, 16), p.y - U(3, 14)); z = float(ZS([q[0]], [q[1]])[0]); (z < -.5 and not contains_xy(terre1, *q)) and inst('perso_debout_%d' % rd.choice((4, 5)), *q, max(z, -1.25), U(0, 6))
q = T.VOLLEY; m1 = ((q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2); m2 = ((q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2); z = T.Z_SABLE + .05       # filet de beach-volley
for m_ in (m1, m2): tube('details', 'metal_vert', [(*m_, z), (*m_, z + 2.5)], .05, 8)
for h_ in np.arange(1.45, 2.45, .1): tube('details', 'corde', [(*m1, z + h_), (*m2, z + h_)], .006, 4)
u, l = suivant(m1, m2); [tube('details', 'corde', [(m1[0] + u[0] * t, m1[1] + u[1] * t, z + 1.45), (m1[0] + u[0] * t, m1[1] + u[1] * t, z + 2.4)], .005, 4) for t in np.arange(0, l, .14)]; inst('perso_marche_4', m1[0] + 3, m1[1] - 3, z, 1); inst('perso_debout_5', m2[0] - 4, m2[1] + 3, z, 4)
a, b = T.PASSERELLE; u, _ = suivant(a, b)
for k in range(5): inst('pedalo', a[0] - u[0] * (4 + k * 2.1) - u[1] * 4.2, a[1] - u[1] * (4 + k * 2.1) + u[0] * 4.2 * -1 + 1.0, .12, math.atan2(u[1], u[0]) + 1.57 + U(-.06, .06))
for L in ([(-40, -112), (-75, -165), (-98, -205)], [(45, -112), (75, -72), (118, -40)]):       # ligne d'eau de la zone de baignade
    ls_ = LineString(L)
    for s in np.arange(0, ls_.length, 1.6): p = ls_.interpolate(s); (float(ZS([p.x], [p.y])[0]) < -.4) and inst('flotteur', p.x, p.y, .12, 0)
g = Polygon(T.AIRE_JEUX); z = 1.78 if BASSE.intersection(g).area > .5 * g.area else sol(*g.centroid.coords[0]) + .05; zone('details', 'tapis_rouge', g, z, 20); cx_, cy_ = g.centroid.coords[0]     # aire de jeux
for dx, m_ in ((-4, 'panneau_bleu'), (-1.6, 'panneau_jaune')):
    for a, b in ((-.6, -.6), (.6, -.6), (.6, .6), (-.6, .6)): poutre('details', m_, (cx_ + dx + a, cy_ + b, z), (cx_ + dx + a, cy_ + b, z + 2.4), .09, .09)
    boite('details', 'bois', (cx_ + dx, cy_), (1, 0), 1.3, 1.3, z + 1.2, z + 1.27); p = [(cx_ + dx + a, cy_ + b, z + 2.4) for a, b in ((-.75, -.75), (.75, -.75), (.75, .75), (-.75, .75))] + [(cx_ + dx, cy_, z + 3.2)]; tri('details', 'panneau_rouge', p, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)])
tri('details', 'panneau_jaune', [(cx_ - .9, cy_ - .3, z + 1.25), (cx_ - .9, cy_ + .3, z + 1.25), (cx_ + 1.8, cy_ + .3, z + .15), (cx_ + 1.8, cy_ - .3, z + .15)], [(0, 1, 2, 3), (3, 2, 1, 0)]); tube('details', 'metal_vert', [(cx_ + 3.2, cy_ - 1.6, z), (cx_ + 3.2, cy_ - 1.6, z + 2.2), (cx_ + 3.2, cy_ + 1.6, z + 2.2), (cx_ + 3.2, cy_ + 1.6, z)], .05, 8)
for d_ in (-.7, .7): tube('details', 'corde', [(cx_ + 3.2, cy_ + d_ - .22, z + 2.2), (cx_ + 3.2, cy_ + d_ - .22, z + .5), (cx_ + 3.2, cy_ + d_ + .22, z + .5), (cx_ + 3.2, cy_ + d_ + .22, z + 2.2)], .012, 5)
for t_ in (.2, .5, .8):                                                # douches de plage
    p = LineString(T.BASSE_MER).interpolate(t_, normalized=True); x, y = p.x, p.y; tube('details', 'inox', [(x, y, ZB - .3), (x, y, ZB + 2.2), (x + .3, y - .2, ZB + 2.3)], .035, 8); prisme('details', 'beton', Point(x, y).buffer(.8, 8), ZB - .3, ZB + .02)
for k, (x, y, r_) in enumerate(((60, -330, .4), (210, -470, 2.2), (-40, -520, 1.0), (420, -300, 2.9))): inst('yacht', x, y, .1, r_, (1.0, 1.35, .8, 1.6)[k])
for k in range(9): inst('voilier', U(100, 900), U(-1100, -420), .1, U(0, 6), U(.9, 1.4))
for k in range(5): inst('derive', 118 + k * 3.1, 2 - k * 1.6, float(ZS([118 + k * 3.1], [2 - k * 1.6])[0]) if False else 1.2, 2.2, 1)
print('détails posés :', {k: len(v) for k, v in INST.items() if len(v) > 60 and not k.startswith('feuillu')}, flush=True)
