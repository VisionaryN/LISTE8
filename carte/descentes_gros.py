# Suite de construire.py (même espace de noms) : murs et garde-corps des descentes, rampe et mur en pente à côté de Da Caterina, escaliers de passage souterrain, emprise des deux restaurants.
# Les dalles striées, la rose des vents et les restaurants eux-mêmes sont montés pièce par pièce dans descentes.py et restaurants.py.
def ligne_z(L, f): return [(p[0], p[1], f(p[0], p[1])) for p in L]
def suite(obj, mat, P, l, h):                                        # une margelle continue le long d'une ligne 3D
    for a, b in zip(P, P[1:]): poutre(obj, mat, a, b, l, h)
# ---- la grande descente : le mur de l'esplanade d'un côté (son dessus porte le banc), le parapet de l'autre ----
s_d = lambda L: [p for p in L if MER.project(Point(p)) >= T.BANC_DEBUT - 1e-6]
LDb = densifie(sous_ligne(T.ESP_MER, T.BANC_DEBUT, sD), 1.6) + [LD[-1]]
prisme('jeu_murs', 'enduit_creme', Polygon(LDb + decale(LDb, -.34)[::-1]).buffer(0), ZB - .1, ZE + .30); suite('jeu_murs', 'beton_clair', [(*p, ZE + .47) for p in decale(LDb, -.20)], .46, .17)
for (a, b), (c, d), p, q in zip(zip(bD, bD[1:]), zip(mD, mD[1:]), LD, LD[1:]):
    za, zb = zB_(*p) + _D['h'] - .08, zB_(*q) + _D['h'] - .08; v = [(*a, ZB - .1), (*b, ZB - .1), (*b, zb), (*a, za), (*c, ZB - .1), (*d, ZB - .1), (*d, zb), (*c, za)]
    tri('jeu_murs', 'enduit_creme', v, [(0, 1, 2, 3)[::-1], (4, 5, 6, 7), (3, 2, 6, 7)])
for k, z in ((0, zB_(*LD[0])), (-1, ZB)): a, b = bD[k], mD[k]; v = [(*a, ZB - .1), (*b, ZB - .1), (*b, z + _D['h'] - .08), (*a, z + _D['h'] - .08)]; tri('jeu_murs', 'enduit_creme', v, [(0, 1, 2, 3), (3, 2, 1, 0)])
mi = decale(LD, -_D['l'] - _D['mur'] / 2); zc = [zB_(*p) + _D['h'] for p in LD]; suite('jeu_murs', 'beton_clair', [(*p, z) for p, z in zip(mi, zc)], .46, .09)
muret([(*p, z) for p, z in zip(decale(LD, -_D['l'] + .05), zc)])
mc = decale(LD, -_D['l'] - _D['mur'] / 2 - .13); tube('jeu_mobilier', 'inox', [(*p, z + .36) for p, z in zip(mc, zc)], .028, 8); ZC = LineString(mc)
for x, y, ux, uy, s in le_long(mc, 2.2, .35): z = float(np.interp(s, [ZC.project(Point(p)) for p in mc], zc)); poutre('jeu_mobilier', 'inox', (x, y, z - .02), (x, y, z + .35), .05, .05)
# ---- la petite descente : muret de pierre rose à l'ouest ----
m0, m1 = T.DESCENTE_MARCHES['mur']; zm = T.DESCENTE_MARCHES['zmur']; prisme('jeu_murs', 'mur_rose', LineString([m0, m1]).buffer(.17, cap_style=2), ZE - .4, zm - .10); suite('jeu_murs', 'beton_clair', [(*m0, zm), (*m1, zm)], .52, .13)
um = ((m1[0] - m0[0]) / math.dist(m0, m1), (m1[1] - m0[1]) / math.dist(m0, m1)); nm = (um[1], -um[0]); nm = nm if (P_descA.centroid.x - m0[0]) * nm[0] + (P_descA.centroid.y - m0[1]) * nm[1] > 0 else (-nm[0], -nm[1]); muret([(p[0] + nm[0] * .24, p[1] + nm[1] * .24, zm) for p in (m0, m1)])
# entre le muret et la bande dallée : une lisière de pierre
prisme('jeu_sol', 'marche', Polygon([T.DESCENTE_MARCHES['p'][3], T.DESCENTE_MARCHES['p'][0], m1, m0]).buffer(.05).difference(P_descA), ZE - .3, lambda x, y: zA_(x, y) + .02)
# ---- le bac de plantes entre les marches et la petite descente ----
prisme('jeu_murs', 'enduit_creme', P_bac.difference(P_bac.buffer(-.20, join_style=2)), ZE - .3, ZR + .36, 'beton_clair'); e_ = list(P_bac.exterior.coords); e_ = e_ if P_bac.exterior.is_ccw else e_[::-1]; muret([(*p, ZR + .36) for p in e_ if math.dist(p, T.ROND['c']) < 5.6 or p[0] > -150])
# ---- à côté de Da Caterina : rampe derrière le mur en pente ----
zR2 = lambda x, y: ZE + (ZK - ZE) * np.clip((np.array([MR.project(Point(a, b)) for a, b in zip(np.atleast_1d(x), np.atleast_1d(y))]) - sF) / (sK - sF), 0, 1)
zone('jeu_sol', 'dalle_basse', P_rampe2, zR2, 1.5); fond_ = decale(sous_ligne(T.ESP_MUR, sX, sK), _M['l'] + .26); zf = lambda x, y: max(zg(x, y), float(zR2(x, y)[0])) + .32
mur('jeu_murs', 'mur_rose', densifie(fond_, 2.0) + [fond_[-1]], ZE - .1, zf); suite('jeu_murs', 'beton_clair', ligne_z(decale(densifie(fond_, 2.0) + [fond_[-1]], .12), lambda x, y: zf(x, y) + .1), .42, .12)
a, b = MR.interpolate(sX).coords[0], fond_[0]; mur('jeu_murs', 'mur_rose', [a, b], ZE - .1, lambda x, y: zg(x, y) + .3); suite('jeu_murs', 'beton_clair', [(*a, zg(*a) + .4), (*b, zg(*b) + .4)], .42, .12)
prof2 = [v for v in _ss if sF - .001 <= v <= sC + .001]; L2 = [tuple(MR.interpolate(v).coords[0]) for v in prof2]; Z2 = [ZE + _M['bout'] + (ZK - ZE) * min(1, (v - sF) / (sK - sF)) for v in prof2]
i2 = decale(L2, .26); mur('jeu_murs', 'mur_rose', i2[::-1], ZE - .1, lambda x, y: float(np.interp(MR.project(Point(x, y)), prof2, Z2))); a, b = L2[0], i2[0]; tri('jeu_murs', 'beton_clair', [(*a, ZE), (*b, ZE), (*b, Z2[0]), (*a, Z2[0])], [(0, 1, 2, 3), (3, 2, 1, 0)])
suite('jeu_murs', 'beton_clair', [(*p, z + .14) for p, z in zip(decale(L2, .11), Z2)], .52, .14); muret([(*p, z + .14) for p, z in zip(decale(L2, -.13), Z2)], t='Hubba')
# ---- les escaliers de passage souterrain, leur muret bas en L ----
for t in T.TREMIES:
    f0, f1, d1, d0 = (np.array(p, float) for p in t['p']); zf_ = ZE - 3.0; n_ = 18; L_ = np.linalg.norm((d1 + d0) / 2 - (f1 + f0) / 2); g_ = .34 / L_; h_ = 3.0 / n_
    for k in range(n_):                                              # du dallage vers le fond
        a, b = 1 - g_ * k, 1 - g_ * (k + 1); q = [f0 + (d0 - f0) * a, f1 + (d1 - f1) * a, f1 + (d1 - f1) * b, f0 + (d0 - f0) * b]; prisme('jeu_sol', 'marche', [tuple(p) for p in q], zf_ - .1, ZE - h_ * (k + 1))
    b = 1 - g_ * n_; prisme('jeu_sol', 'dalle_basse', [tuple(p) for p in (f0, f1, f1 + (d1 - f1) * b, f0 + (d0 - f0) * b)], zf_ - .2, zf_)
    for p, q in ((f1, f0), (d1, f1), (f0, d0)): mur('jeu_murs', 'mur_rose', [tuple(q), tuple(p)], zf_ - .1, ZE)      # les parois, vues de l'intérieur
    ul = (d0 - f0) / np.linalg.norm(d0 - f0); nl = np.array([ul[1], -ul[0]]); c = f0 + ul * t['porte'] + nl * .03; boite('jeu_murs', 'plastique_noir', tuple(c), tuple(ul), 1.9, .05, zf_, zf_ + 2.15); boite('jeu_murs', 'beton_clair', tuple(c), tuple(ul), 2.2, .10, zf_ + 2.15, zf_ + 2.32)
    ol = (d1 - f1) / np.linalg.norm(d1 - f1); no = np.array([ol[1], -ol[0]]); of = (f1 - f0) / np.linalg.norm(f1 - f0); L3 = [tuple(f0 - ol * .22), tuple(f1 - ol * .22 + no * .22), tuple(d1 + no * .22 + ol * .10)]
    suite('jeu_murs', 'beton_clair', [(*p, ZE + .56) for p in L3], .50, .14); boite('jeu_murs', 'beton_clair', L3[1], tuple(ol), .50, .50, ZE + .421, ZE + .561)
    for (a, b), ex in ((L3[:2], 1), (L3[1:], 0)):
        u_, l_ = np.subtract(b, a) / math.dist(a, b), math.dist(a, b)
        for q in np.linspace(.22, l_ - .22, max(2, round(l_ / 1.75) + 1))[ex and 0:]: boite('jeu_murs', 'beton', tuple(np.add(a, u_ * q)), tuple(u_), .34, .38, ZE - .02, ZE + .43)
    w_ = decale(L3, -.24); muret([(*p, ZE + .56) for p in w_])
# muret de fond entre l'escalier du Baobab et le mur de la promenade haute
q = T.TREMIES[1]['p']; a, b = q[0], q[3]; g = Polygon([a, b] + [tuple(MR.interpolate(MR.project(Point(p))).coords[0]) for p in (b, a)]).buffer(0); prisme('jeu_murs', 'mur_rose', g, ZE - .1, ZE + 1.02); prisme('jeu_murs', 'beton_clair', g.buffer(.07, join_style=2), ZE + 1.02, ZE + 1.14, dessous=True)
# ---- emprise des deux restaurants ----
_C = T.DA_CATERINA; _ua = np.subtract(_C['b'], _C['a']); _ua = _ua / np.linalg.norm(_ua); _na = np.array([-_ua[1], _ua[0]]); BAT_CAT = Polygon([_C['a'], _C['b'], tuple(np.add(_C['b'], _na * _C['prof'])), tuple(np.add(_C['a'], _na * _C['prof']))]); BAT_BAO = Polygon(T.BAOBAB['p'])
VIDE = unary_union([BAT_CAT, BAT_BAO, P_descA, P_descB, P_bac, P_rampe2, P_palier, P_mur2, P_pente] + TREM).buffer(.35)      # rien n'y pousse, rien n'y est posé par les passes générales
