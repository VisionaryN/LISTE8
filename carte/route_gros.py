# Suite de construire.py (même espace de noms) : la route fermée. Mur de pierre rose à banquette grise, bande de terre et sa bordure, haies taillées. Photos à 360° de 2019.
# Les pierres, la clôture en lattes et les plantes sont montées pièce par pièce dans jardin.py.
ZL = _R['z']; LRd = densifie(LR, 3.0) + [LR[-1]]
prisme('jeu_murs', 'mur_rose', P_murR, ZE - .4, ZL - .56)
suite('jeu_murs', 'beton_clair', [(*p, ZL - .44) for p in decale(LRd, .18)], .54, .12)                  # la tête du mur
suite('jeu_murs', 'beton_clair', [(*p, ZL) for p in decale(LRd, .05)], .42, .16); suite('jeu_murs', 'inox', [(*p, ZL + .42) for p in decale(LRd, .05)], .06, .06); rail([(*p, ZL) for p in decale(LR, .05)], 'ledge')
for a, b in zip(LR, LR[1:]):                                         # consoles et montants, pan par pan
    l = math.dist(a, b); n_ = max(2, round(l / 2.6) + 1); u = ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
    for q in np.linspace(.45, l - .45, n_): x, y = a[0] + u[0] * q, a[1] + u[1] * q; boite('jeu_murs', 'beton', (x - u[1] * .05, y + u[0] * .05), u, .32, .36, ZL - .46, ZL - .14); poutre('jeu_murs', 'inox', (x - u[1] * .05, y + u[0] * .05, ZL - .05), (x - u[1] * .05, y + u[0] * .05, ZL + .38), .05, .05)
muret([(*p, ZL) for p in decale(LR[_R['bande'] + 1:-1], -.15)])         # au-dessus du palier du petit bloc, l'arête de la banquette se glisse
# la terre monte doucement de la bordure au mur ; bordure de pierre claire au bord de la place
BD = _R['bord']; _lb, _lm = LineString(BD), LineString(LR[:_R['bande'] + 2])
def zT_(x, y):
    p = shp_points(np.atleast_1d(np.asarray(x, float)), np.atleast_1d(np.asarray(y, float))); a, b = distance(p, _lb), distance(p, _lm); z = ZE + .13 + .50 * a / np.maximum(a + b, 1e-6); return z if len(z) > 1 else float(z[0])
zone('jeu_sol', 'terre', P_bande, zT_, 1.4); BK = BD[:8]; prisme('jeu_murs', 'beton_clair', Polygon(BK + decale(BK, -.32)[::-1]).buffer(0), ZE - .2, ZE + .19); muret([(*p, ZE + .19) for p in decale(BK, -.03)])
# les haies : bacs alignés ou haie au sol dans sa bordure
HAIES_ = [dict(t=h['t'], p=[[*p, ZR] for p in h['p']]) for h in T.HAIES]; _b = lambda s, t: _bp.P(s, t); _d = T.POCHE['prof'] - .42
HAIES_.append(dict(t='haie', p=[[*q, zg(*q)] for q in (_b(_q0 + .40, -.62), _b(_q0 + .40, -_d), _b(_q1 - .40, -_d), _b(_q1 - .40, -.62))]))
for h in HAIES_:
    L = [tuple(p[:2]) for p in h['p']]; z = min(p[2] for p in h['p'])
    if h['t'] == 'haie': prisme('jeu_murs', 'beton_clair', LineString(L).buffer(.36, cap_style=2, join_style=2), z - .4, z + .16); prisme('jeu_murs', 'haie', LineString(L).buffer(.10, cap_style=2, join_style=2), z + .1, z + .98)
    else:
        l = math.dist(*L); u = ((L[1][0] - L[0][0]) / l, (L[1][1] - L[0][1]) / l); n_ = max(1, round(l / 2.35)); h['bacs'] = []
        for k in range(n_):
            q = l * (k + .5) / n_; c = (L[0][0] + u[0] * q, L[0][1] + u[1] * q); lb = l / n_ - .28; h['bacs'].append([*c, *u, lb]); boite('jeu_murs', 'beton_clair', c, u, lb, .66, z - .02, z + .50); boite('jeu_murs', 'haie', c, u, lb - .34, .20, z + .45, z + 1.08)
