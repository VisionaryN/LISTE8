# Suite de construire.py (même espace de noms) : terrain, avenue, immeubles, Grimaldi Forum, arbres, montagne, eau, puis scène Blender.
voies = json.load(open(DON + 'voirie.json')); BAT = json.load(open(DON + 'immeubles.json')); arb = json.load(open(DON + 'arbres_lidar.json'))
# ================= Grimaldi Forum (contours relevés sur LiDAR + photo 2012) =================
GF_CORPS = [(-192, -288), (-182, -283), (-142, -298), (-130, -306), (-129, -314), (-142, -350), (-144, -364), (-162, -383), (-176, -400), (-195, -407), (-208, -380), (-218, -358), (-216, -334), (-204, -324)]
GF_NORD = [(-168, -266), (-150, -265), (-132, -274), (-128, -290), (-131, -302), (-142, -298), (-172, -287)]
GF_TERR = [(-182, -252), (-164, -254), (-152, -262), (-150, -265.5), (-168, -266), (-172, -287), (-182, -283.2), (-192, -288), (-192, -278)]
GF_PROUE = [(-217, -376), (-227, -394), (-218, -412), (-196, -419), (-195, -407), (-208, -380), (-218, -358)]
GF_BLANC = [(-195, -407), (-196, -419), (-182, -419), (-162, -396), (-160, -386), (-162, -383), (-176, -400)]
o = 'grimaldi_forum'; solgf = 4.0
prisme(o, 'gf_vert', GF_CORPS, solgf, 20.6, 'gf_toit'); prisme(o, 'gf_vert', GF_NORD, solgf, 16.2, 'gf_toit'); prisme(o, 'gf_vert', GF_TERR, solgf, 13.7, 'gf_vert')
for p, z in ((GF_CORPS, 20.6), (GF_NORD, 16.2), (GF_TERR, 13.7)):
    g = Polygon(p); prisme(o, 'metal_blanc', g.buffer(.15, join_style=2).difference(g.buffer(-.45, join_style=2)), z - .5, z + .7)
    e = p if Polygon(p).exterior.is_ccw else p[::-1]
    for a, b in zip(e, e[1:] + e[:1]):                                 # joints verticaux et bandeaux vitrés
        for x, y, ux, uy, s in le_long([a, b], 3.2, 1.6): boite(o, 'cadre', (x + uy * .05, y - ux * .05), (ux, uy), .10, .16, solgf, z - .5)
        l = math.dist(a, b); uu = ((b[0] - a[0]) / l, (b[1] - a[1]) / l); c = ((a[0] + b[0]) / 2 + uu[1] * .04, (a[1] + b[1]) / 2 - uu[0] * .04)
        for h_ in (5.9, 11.2): 
            if h_ + 3 < z and l > 4: boite(o, 'vitre', c, uu, l - 1.2, .08, h_, h_ + 2.6)
def rect(c, u, lx, ly): n = (-u[1], u[0]); return [(c[0] + u[0] * i * lx / 2 + n[0] * j * ly / 2, c[1] + u[1] * i * lx / 2 + n[1] * j * ly / 2) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
ug = (.42, .907)
for dx in (-5.2, 5.2): prisme(o, 'verriere', rect((-167.5 + dx * ug[1], -322 - dx * ug[0]), ug, 27, 9), 20.6, 21.9)
for c in ((-203, -341), (-157, -360), (-186, -383)): prisme(o, 'verriere', rect(c, ug, 9.5, 9.5), 20.6, 22.0)
prisme(o, 'metal_blanc', [(-206, -354), (-188, -347), (-170, -355), (-164, -374), (-176, -378), (-184, -366), (-203, -370)], 20.6, 21.9)
bas = [(*p, 8.6) for p in GF_PROUE[:4]]; hau = [(-215.5, -376, 17.0), (-214, -391, 17.0), (-208, -402, 17.0), (-197.5, -407, 17.0)]   # la verrière en proue
for i in range(3):
    q = [bas[i], bas[i + 1], hau[i + 1], hau[i]]; tri(o, 'verriere', q, [(0, 1, 2, 3)]); n_ = max(3, int(math.dist(bas[i][:2], bas[i + 1][:2]) / 2.2))
    for k in range(n_ + 1): t = k / n_; poutre(o, 'metal_blanc', [bas[i][j] * (1 - t) + bas[i + 1][j] * t for j in range(3)], [hau[i][j] * (1 - t) + hau[i + 1][j] * t for j in range(3)], .14, .2)
    for r_ in (0, .33, .66, 1): poutre(o, 'metal_blanc', [bas[i][j] * (1 - r_) + hau[i][j] * r_ for j in range(3)], [bas[i + 1][j] * (1 - r_) + hau[i + 1][j] * r_ for j in range(3)], .12, .16)
mur(o, 'verriere', [p[:2] for p in bas], 6.0, 8.6); prisme(o, 'verriere', [h_[:2] for h_ in hau] + [(-195, -407), (-208, -380)], 16.8, 17.0)
top = (-211, -388, 21.5); tri(o, 'verriere', [hau[0], hau[1], hau[2], hau[3], (-208, -380, 17), top], [(0, 1, 5), (1, 2, 5), (2, 3, 5), (3, 4, 5), (4, 0, 5)])
prisme(o, 'enduit_blanc', GF_BLANC, solgf, 13.0, 'pierre_claire')
for k in range(5): t = k / 5; prisme(o, 'enduit_blanc', rect((-187 + 24 * t, -414 + 26 * t), (.68, .73), 3.2, 5.5), 13, 14.5 + 1.2 * k)
for k in range(9): x, y = -226.5 + k * 1.2, -350 - k * 5.0; tube(o, 'metal_blanc', [(x - 6, y, 5), (x - 6, y, 17)], .07); boite(o, ('drapeau_rouge', 'drapeau_blanc')[k % 2], (x - 5.0, y), (.95, .3), 1.9, .04, 14.6, 16.8)
a, b = (-218, -358), (-208, -380); l = math.dist(a, b); texte('GRIMALDI FORUM', 'metal_sombre', (-214.5, -349.5, 17.2), (.06, -.998), 2.0, o)
GF_ALL = unary_union([Polygon(p).buffer(.3) for p in (GF_CORPS, GF_NORD, GF_TERR, GF_PROUE, GF_BLANC)])

# ================= voirie et terrain proche =================
AVN = [v for v in voies if 'Princesse Grace' in v['n'] and v['t'] not in ('footway', 'steps')]
ROUT = unary_union([LineString(v['p']).buffer(v['l'] / 2 + .2, cap_style=2, join_style=1) for v in voies if v['t'] not in ('footway', 'pedestrian', 'steps') and v['z'] >= 0]).buffer(1.2).buffer(-1.2)
BATU = unary_union([Polygon(b['parts'][0]['p']).buffer(0) for b in BAT if b['n'] != 'Grimaldi Forum'] + [GF_ALL])
ROUT = ROUT.difference(JEU.buffer(.3)).difference(BATU.buffer(.4)).intersection(box(-585, -585, 585, 585)).simplify(.15)
AVU = unary_union([LineString(v['p']).buffer(7.5) for v in AVN]); PROM = Polygon(T.ESP_MUR + decale(T.ESP_MUR, 24)[::-1]).buffer(0); AUT = Polygon([(-139, -152), (-131, -139), (-122, -123), (-134, -108), (-172, -196), (-158, -205), (-151, -182)])
PIET = unary_union([AVU, PROM, AUT, Polygon([(60, 39), (66, 44.5), (69.5, 50), (79, 57), (92, 78), (70, 80), (46, 44)])]).difference(ROUT).difference(JEU.buffer(.02)).difference(BATU)
vd = np.load(DON + 'verdure.npz')['v']; ii, jj = np.nonzero(vd); cc = [(j - 600 + .5, 600 - i - .5) for i, j in zip(ii, jj)]; Zi = PIET.buffer(2)
import shapely; sel = contains_xy(Zi, [c[0] for c in cc], [c[1] for c in cc]); VERT = unary_union([box(x - .5, y - .5, x + .5, y + .5) for (x, y), k in zip(cc, sel) if k]).buffer(1.0).buffer(-1.4).buffer(.5).simplify(.35)
VERT = unary_union([p for p in polys(VERT.intersection(PIET.buffer(-.35)))if p.area > 9]).difference(unary_union([MR.buffer(1.6), P_poche.buffer(.4)])); TAL = Polygon([(-133.8, -230), (-130, -230), (-125.5, -249), (-121, -260.5), (-117, -269), (-121.5, -278), (-128, -262), (-131.8, -250)]); VERT = unary_union([VERT, TAL.difference(JEU)]); PIET = PIET.difference(VERT)
# terre-plein central et passages : ce qui reste entre les deux chaussées est déjà dans PIET
TOUT = box(-592, -592, 592, 592).difference(JEU); RESTE = TOUT.difference(unary_union([ROUT, PIET, VERT]))
# autour de la zone de jeu, la photo aérienne étirée est remplacée par de vraies matières : pelouse ou dalles
PRES = box(-262, -432, 135, 128); sel = contains_xy(PRES.buffer(3), [c[0] for c in cc], [c[1] for c in cc]); HP = unary_union([box(x - .5, y - .5, x + .5, y + .5) for (x, y), k in zip(cc, sel) if k]).buffer(1.2).buffer(-1.5).buffer(.4).simplify(.45)
VP = unary_union([p for p in polys(RESTE.intersection(PRES).intersection(HP)) if p.area > 6]); DP = RESTE.intersection(PRES).difference(VP); RESTE = RESTE.difference(PRES); VERT = unary_union([VERT, VP])
gx, gy = np.meshgrid(np.arange(-590, 591, 3.0), np.arange(-590, 591, 3.0)); pt = np.c_[gx.ravel(), gy.ravel()]; pr_ = (pt[:, 0] > -270) & (pt[:, 0] < 240) & (pt[:, 1] > -440) & (pt[:, 1] < 190); gr = (np.round(pt / 3).astype(int) % 3 == 0).all(1); pt = pt[pr_ | gr] + np.random.default_rng(0).uniform(-.4, .4, (int((pr_ | gr).sum()), 2))
print('triangulation du terrain...', flush=True); P, F, lab = cdt([RESTE, ROUT, PIET, VERT, DP], 3.0, pt)
zb_ = np.where(contains_xy(PROM.buffer(3), P[:, 0], P[:, 1]), Zprom(P[:, 0], P[:, 1]), ZN(P[:, 0], P[:, 1]))
dm = distance(shp_points(P[:, 0], P[:, 1]), MR); 
for i in np.flatnonzero(((dm < .3) & (P[:, 1] > -151)) | contains_xy(P_poche.buffer(.6), P[:, 0], P[:, 1])): zb_[i] = zg(*P[i])
sec = zb_[F].max(1) > .15; F, lab = F[sec], lab[sec]; mats = ['ortho', 'asphalte', 'brique', 'herbe', 'dallage']; dzl = [0, -.13, 0, 0, 0]
uvo = lambda p: ((p[0] + 600) / 1200, (p[1] + 600) / 1200)
for k, m in enumerate(mats):
    f = F[lab == k]; u_, r_ = np.unique(f, return_inverse=True); q = P[u_]; tri('terrain', m, np.c_[q, zb_[u_] + dzl[k]].tolist(), r_.reshape(-1, 3).tolist(), uv=[uvo(p) for p in q] if m == 'ortho' else None)
uvo_xy = lambda x, y: uvo((x, y))
bcote = collections.Counter()
for t in F:
    for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): bcote[(min(a, b), max(a, b))] += 1
JB = JEU.buffer(.35)                                                 # jupe : ferme le raccord entre le terrain et les dalles de la plage
for (a, b), k in bcote.items():
    if k == 1 and JB.contains(Point(*((P[a] + P[b]) / 2))): q = [(*P[a], -.5), (*P[b], -.5), (*P[b], zb_[b]), (*P[a], zb_[a])]; tri('terrain', 'mur_rose', q, [(0, 1, 2, 3), (3, 2, 1, 0)])
ed = {}
for t, l in zip(F, lab):
    for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): ed[(a, b)] = l
bord = []
for (a, b), l in ed.items():
    l2 = ed.get((b, a))
    if l == 1 and l2 is not None and l2 != 1:
        za, zb2 = zb_[a], zb_[b]; bord.append((a, b)); tri('terrain', 'bordure', [(*P[a], za - .16), (*P[b], zb2 - .16), (*P[b], zb2 + .02), (*P[a], za + .02)], [(3, 2, 1, 0)])
        e = P[b] - P[a]; l_ = np.linalg.norm(e)
        if l_ > .05: nn = np.array((e[1], -e[0])) / l_ * .2; tri('terrain', 'bordure', [(*P[a], za + .02), (*P[b], zb2 + .02), (*(P[b] + nn), zb2 + .015), (*(P[a] + nn), za + .015)], [(0, 1, 2, 3), (3, 2, 1, 0)])
# jardin en damier pelouse / dalles claires, devant le Grimaldi Forum
JD = Polygon(T.JARDIN_DAMIER).buffer(0).difference(JEU.buffer(.1)).difference(BATU); pas = 2.4; ca, sa = math.cos(.45), math.sin(.45); cx0, cy0 = JD.centroid.coords[0]; lots = {'herbe': [], 'pierre_claire': []}
for i in range(-22, 22):
    for j in range(-22, 22):
        g = Polygon([(cx0 + (i + a) * pas * ca - (j + b) * pas * sa, cy0 + (i + a) * pas * sa + (j + b) * pas * ca) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))]).intersection(JD)
        if g.area > .2: lots[('herbe', 'pierre_claire')[(i + j) % 2]].append(g)
for m, L in lots.items():
    for g in L:
        for q in polys(g): zone('terrain', m, q, lambda x, y: ZN(x, y) + .07, 1.3)
# marquage au sol
for v in AVN:
    L = v['p']
    if LineString(L).length < 8: continue
    for x, y, ux, uy, s in le_long(L, 4.5 if not v['u'] else 6.5, 2):
        if ROUT.contains(Point(x, y)):
            z = [float(ZN([x + ux * t], [y + uy * t])[0]) - .115 for t in (-1.2, 1.2)]; n = (-uy, ux); p = [(x + ux * t + n[0] * w, y + uy * t + n[1] * w, zz_) for t, w, zz_ in ((-1.2, -.07, z[0]), (1.2, -.07, z[1]), (1.2, .07, z[1]), (-1.2, .07, z[0]))]; tri('terrain', 'marquage', p, [(0, 1, 2, 3)])

# ================= immeubles =================
STY = {'Sea Club Conference Center': ('im_creme', None, 'im_creme', [], 0, 0),  # nom : (mur, garde-corps, couleur garde-corps, couleurs de stores, densité de stores, épaisseur balcon)
    "L'Estoril": ('im_gris', 'plein', 'im_gris', ['toile_orange', 'toile_rouge', 'toile_orange'], .34, 1.5), 'Le Formentor': ('im_rose', 'plein', 'im_rose', ['toile_orange', 'toile_rouge'], .25, 1.4), 'Le Bahia': ('im_bahia', 'plein', 'im_beige', ['toile_creme', 'toile_blanc', 'toile_creme'], .20, 1.6),
    'Château Périgord': ('im_blanc', 'plein', 'im_blanc', ['toile_blanc'], .15, 1.3), 'Residence Saint Georges': ('im_blanc', 'plein', 'im_blanc', ['toile_blanc'], .15, 1.3), 'Château Périgord 2': ('im_blanc', 'plein', 'im_blanc', ['toile_blanc'], .1, 1.0), 'Palais de la Plage': ('im_blanc', None, 'im_blanc', ['toile_blanc'], .3, 0),
    "L'Annonciade": ('im_sombre', 'plein', 'im_gris', [], 0, 1.2), 'Le Roccabella': ('im_jaune', 'plein', 'im_jaune', ['toile_creme'], .1, 1.1), 'Tour Giroflées': ('im_brun', 'plein', 'im_brun', [], 0, 1.0), 'Floridian': ('im_sombre', 'verre', 'garde_corps', [], 0, 1.3), 'Tour du Larvotto': ('im_blanc', 'plein', 'im_sombre', [], 0, 1.2),
    "Saint John's Court": ('im_creme', 'plein', 'im_creme', ['toile_creme'], .2, 1.2), 'Le Vallespir': ('im_ocre', 'plein', 'im_ocre', ['toile_orange'], .1, 1.0), 'Château Amiral': ('im_blanc', 'plein', 'im_blanc', ['toile_blanc', 'toile_orange'], .2, 1.5), "Château d'Azur": ('im_blanc', 'verre', 'garde_corps', ['toile_blanc'], .2, 1.5), 'Palais Belvédère': ('im_ocre', None, 'im_ocre', ['toile_creme'], .2, 0),
    'Le 21': ('im_blanc', 'verre', 'garde_corps', ['toile_blanc'], .1, 1.5), 'Le Méridien Beach Plaza': ('im_creme', 'bleu', 'im_creme', [], 0, .8), 'Le Casabianca': ('im_blanc', 'plein', 'im_blanc', ['toile_orange'], .2, 1.2), 'Monte Carlo Sporting Club and Casino': ('im_rose', None, 'im_rose', [], 0, 0)}
MURS = ['im_blanc', 'im_creme', 'im_ocre', 'im_rose', 'im_creme', 'im_blanc', 'im_gris', 'im_ocre']; FAC = dict(im_blanc='fac_blanc', im_creme='fac_blanc', im_ocre='fac_ocre', im_jaune='fac_ocre', im_rose='fac_rose', im_gris='fac_gris', im_brun='fac_rose', im_bahia='fac_gris', im_beige='fac_blanc', im_sombre='fac_gris')
CORR = {'Palais de la Plage': 27.0, 'Sea Club Conference Center': 9.5}                                 # surélevé après 2019 : hauteur d'avant
def facade(ob, a, b, z0, z1, st, rr):
    L = math.dist(a, b); u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); n = (u[1], -u[0]); murm, gc, gcm, sto, dens, ep = st
    H = z1 - z0; nf = max(1, round(H / 3.05)); hf = H / nf; nb = max(1, round(L / 3.7)); lb = L / nb; Q = lambda s, t: (a[0] + u[0] * s + n[0] * t, a[1] + u[1] * s + n[1] * t)
    V, FV, VR, FR, CA, FC = [], [], [], [], [], []
    def quad(V_, F_, s0, s1, t, za, zb_): o_ = len(V_); V_ += [(*Q(s0, t), za), (*Q(s1, t), za), (*Q(s1, t), zb_), (*Q(s0, t), zb_)]; F_.append((o_, o_ + 1, o_ + 2, o_ + 3))
    if L < 1.6: return
    vill = gc is None
    for f in range(nf):
        z = z0 + f * hf
        for k in range(nb):
            s0, s1 = k * lb, (k + 1) * lb; w = .30 * lb if vill else .42 * lb; c = (s0 + s1) / 2; za, zb_ = z + (.75 if vill else .12), z + hf - (.55 if vill else .45)
            quad(CA, FC, c - w - .07, c + w + .07, .03, za - .06, zb_ + .07); (quad(V, FV, c - w, c + w, .06, za, zb_) if rr.random() < .8 else quad(VR, FR, c - w, c + w, .06, za, zb_)); quad(CA, FC, c - .035, c + .035, .08, za, zb_)
            if sto and rr.random() < dens and f > 0:
                d = max(1.0, ep + .1); q = [(*Q(c - w - .1, .1), z + hf - .3), (*Q(c + w + .1, .1), z + hf - .3), (*Q(c + w + .1, d), z + hf - 1.0), (*Q(c - w - .1, d), z + hf - 1.0), (*Q(c - w - .1, d), z + hf - 1.25), (*Q(c + w + .1, d), z + hf - 1.25)]; tri(ob, sto[rr.randrange(len(sto))], q, [(0, 3, 2, 1), (0, 1, 2, 3), (3, 4, 5, 2), (2, 5, 4, 3)])
        if ep and f > 0 and L > 3.2:
            c = Q(L / 2, ep / 2); boite(ob, murm, c, u, L - .3, ep, z - .2, z + .02)
            if gc == 'plein': boite(ob, gcm, Q(L / 2, ep - .06), u, L - .3, .12, z, z + .92)
            else: boite(ob, 'garde_corps', Q(L / 2, ep - .04), u, L - .3, .04, z + .08, z + 1.0)
            if nb > 2:
                for k in range(0, nb + 1, 3): boite(ob, murm, Q(min(max(k * lb, .25), L - .25), ep / 2), u, .16, ep - .1, z, z + hf - .2)
        elif vill and f % 2: boite(ob, murm, Q(L / 2, .12), u, L, .24, z - .12, z + .1)
        if gc == 'bleu' and L > 14:                                  # avancées vitrées bleues du Méridien
            for s in np.arange(7, L - 5, 17): boite(ob, 'vitre_bleue', Q(s, .9), u, 5.5, 1.8, z + .05, z + hf - .05); boite(ob, 'cadre', Q(s, .92), u, 5.6, 1.9, z - .1, z + .05)
    for V_, F_, m in ((V, FV, 'vitre_bleue' if gc == 'bleu' and False else 'vitre'), (VR, FR, 'vitre_rideau'), (CA, FC, 'cadre')):
        if V_: tri(ob, m, V_, F_)
nd_ = 0
for i, b in enumerate(BAT):
    if b['n'] == 'Grimaldi Forum' or b['n'] == 'Muse Restaurant': continue
    c = Polygon(b['parts'][0]['p']).centroid
    if GF_ALL.buffer(2).contains(c): continue
    rr = random.Random(i * 7 + 1); st = STY.get(b['n']); base = b['sol'] - 1.0; pres = b['d'] < 330 and c.y < 340
    if st is None: m = MURS[rr.randrange(8)]; h_ = b['parts'][-1]['z'] - b['sol']; st = (m, None if h_ < 16 else ('plein', 'plein', 'verre')[rr.randrange(3)], m, [['toile_creme'], ['toile_orange'], ['toile_blanc'], []][rr.randrange(4)], .15, 0 if h_ < 16 else 1.2)
    ob = 'immeubles_proches' if pres else 'immeubles_loin'; prev = base; parts = [dict(p) for p in b['parts']]
    if b['n'] in CORR: parts = [dict(p=parts[0]['p'], z=CORR[b['n']])]
    zs = sorted({p['z'] for p in parts})
    for p in parts:
        k = zs.index(p['z']); z0 = base if k == 0 or p is parts[0] else zs[k - 1]; g = Polygon(p['p']).buffer(0).simplify(.3)
        if b['n'].startswith('Sea Club'):                              # dégage la place de la fontaine et le mur à arcades
            g = g.difference(DEGAGE_FONTAINE)
        for q in polys(g):
            e = list(q.exterior.coords)[:-1]; e = e if q.exterior.is_ccw else e[::-1]; toit = 'toit_tuile' if (p['z'] - b['sol'] < 15 and b['a'] < 350 and rr.random() < .7) else 'toit_plat'
            if pres:
                prisme(ob, st[0], q, z0, p['z'] - (.02 if b['n'].startswith('Sea Club') else 0), toit); nd_ += 1
                if b['n'].startswith('Sea Club'): zone(ob, 'ortho', q, p['z'], 60, uvo_xy)
                if p['z'] - z0 > 2.4:
                    deb = max(z0, b['sol2'] if p is parts[0] else z0)
                    for a_, b_ in zip(e, e[1:] + e[:1]):
                        if LineString([a_, b_]).centroid.distance(LineString(T.MUR_ARCADES)) < 1.2: continue
                        if p['z'] - deb > 2.2: facade(ob, a_, b_, deb, p['z'] - .15, st, rr)
                if q.area > 60: prisme(ob, st[0], q.buffer(.05).difference(q.buffer(-.3)), p['z'] - .1, p['z'] + .95)
            else:
                s = 0; m = FAC[st[0]]
                for a_, b_ in zip(e, e[1:] + e[:1]):
                    l = math.dist(a_, b_); s1 = max(1, round(l / 3.6)) * 3.6; k_ = 12 / 14.4; zt_ = round((p['z'] - z0) / 3) * 3 or 3
                    tri(ob, m, [(*a_, z0), (*b_, z0), (*b_, p['z']), (*a_, p['z'])], [(0, 1, 2, 3)], uv=[(0, 0), (s1 * k_, 0), (s1 * k_, zt_), (0, zt_)])
                zone(ob, toit, q, p['z'], 60)
print('immeubles détaillés', nd_, flush=True)

# ================= arbres =================
BOSQ = unary_union([PROM, AUT, AVU]); np_ = 0; INTER = unary_union([ESP, P_haut, BASSE, SABLE, BATU.buffer(.6)] + marches)
for (x, y, z, h, ex, r_, g_, b_) in arb:
    p = Point(x, y)
    if INTER.contains(p) or z < .8: continue
    if ROUT.contains(p) and h < 5: continue
    rz = R() * 6.28; av = BOSQ.contains(p); q = R()
    if av and MR.distance(p) < 34: continue                          # remplacés par les arbres de la photo 2012
    if h > 15 and not av: continue
    if av:
        z = zp1(x, y) if PROM.contains(p) else z
        if h < 3.6: inst('arbuste', x, y, z, rz, h / 2.2 * .8)
        elif q < .68 or h > 11: inst('pin_%d' % (np_ % 3), x, y, z, rz, 1.0 + (min(h, 13) - 8) * .05, min(h, 13) / 8.0); np_ += 1
        else: inst(('phenix', 'washingtonia')[q > .84], x, y, z, rz, min(h, 11) / 7.0)
    elif h < 3.4: inst('arbuste', x, y, z, rz, h / 2.2)
    elif abs(x) < 330 and -430 < y < 330 and q < .16: inst('pin_%d' % (np_ % 3), x, y, z, rz, h / 8.0); np_ += 1
    elif q < .22: inst('cypres', x, y, z, rz, h / 9.0)
    elif q < .27: inst('phenix', x, y, z, rz, min(h, 10) / 7.0)
    else: inst('feuillu_%d' % (int(q * 100) % 2), x, y, z, rz, min(1.45, h / 7.0))
ar12 = json.load(open(DON + 'arbres_2012.json'))
for x, y, e in ar12:
    p = Point(x, y)
    if ESP.buffer(.8).contains(p) or P_haut.contains(p) or BASSE.contains(p) or ROUT.buffer(-1.2).contains(p): continue
    z = zp1(x, y) if PROM.contains(p) else float(ZN([x], [y])[0]); q = R(); k = e / 2.6
    if e < 1.6 and q < .5: inst('arbuste', x, y, z, R() * 6, .9 + R() * .4)
    elif q < .74: inst('pin_%d' % (np_ % 3), x, y, z, R() * 6.28, max(.78, min(1.3, k * 1.1)), random.uniform(.92, 1.2)); np_ += 1
    elif q < .93: inst('phenix', x, y, z, R() * 6.28, random.uniform(.75, 1.05))
    else: inst('washingtonia', x, y, z, R() * 6.28, random.uniform(.9, 1.4))
for L_, d_ in ((decale(T.ESP_MUR[4:], 3.0), 24),):                    # lampadaires de la promenade haute
    for x, y, ux, uy, s in le_long(L_, d_, 6): inst('lampadaire', x, y, zp1(x, y), math.atan2(uy, ux) - 1.57)
for v in AVN:
    for x, y, ux, uy, s in le_long(v['p'], 32, 9):
        q = (x - uy * 5.2, y + ux * 5.2)
        if -300 < x < 200 and not ROUT.contains(Point(q)) and not INTER.contains(Point(q)): inst('lampadaire', *q, float(ZN(*[[t] for t in q])[0]), math.atan2(uy, ux) - 1.57)
# damier du jardin près de la rose des vents
for _ in range(60):
    x, y = random.uniform(-168, -141), random.uniform(-248, -213)
    if Polygon(T.JARDIN_DAMIER).buffer(-1).contains(Point(x, y)): inst('arbuste', x, y, float(ZN([x], [y])[0]), R() * 6, random.uniform(.5, .9))

# ================= ville lointaine et montagne =================
sv = np.load(DON + 'surface_ville.npz')['z'].astype('f4'); rl = np.load(DON + 'relief_large.npz')['z'].astype('f4'); X0, Y0, X1, Y1 = -3600, -3200, 3000, 4400
def grille(obj, pas, dom, trou, src, res, bas=0):
    xs = np.arange(dom[0], dom[2] + 1, pas); ys = np.arange(dom[1], dom[3] + 1, pas); gx, gy = np.meshgrid(xs, ys)
    i = np.clip(((Y1 - gy) / res).astype(int), 0, src.shape[0] - 1); j = np.clip(((gx - X0) / res).astype(int), 0, src.shape[1] - 1); z = src[i, j]; w = len(xs); n = gx.size; id_ = np.arange(n).reshape(gx.shape)
    q = np.stack([id_[:-1, :-1], id_[:-1, 1:], id_[1:, 1:], id_[1:, :-1]], -1).reshape(-1, 4); zq = z.ravel()[q]; cx_ = gx.ravel()[q].mean(1); cy_ = gy.ravel()[q].mean(1)
    ok = np.isfinite(zq).all(1) & (np.nan_to_num(zq).max(1) > .6) & ~((cx_ > trou[0]) & (cx_ < trou[2]) & (cy_ > trou[1]) & (cy_ < trou[3])); q = q[ok]; u_, r_ = np.unique(q, return_inverse=True)
    pts = np.c_[gx.ravel()[u_], gy.ravel()[u_], z.ravel()[u_] - bas]; tri(obj, 'ortho_loin', pts.tolist(), r_.reshape(-1, 4).tolist(), uv=[((p[0] - X0) / (X1 - X0), (p[1] - Y0) / (Y1 - Y0)) for p in pts])
sv2 = np.where(np.isfinite(sv), sv, 0); big = np.repeat(np.repeat(rl, 2, 0), 2, 1)[:sv.shape[0], :sv.shape[1]]; sv2 = np.where(np.isfinite(sv), sv, big)
grille('ville_lointaine', 8, (-1800, -1800, 1800, 1800), (-588, -588, 588, 588), sv2, 4); grille('montagne', 24, (-3576, -3176, 2976, 4376), (-1788, -1788, 1788, 1788), rl, 8, 1.0)
# ================= eau : grille colorée selon la profondeur =================
gx, gy = np.meshgrid(np.arange(-140, 251, 4.0), np.arange(-330, 121, 4.0)); z = ZS(gx.ravel(), gy.ravel()); n = gx.shape; id_ = np.arange(gx.size).reshape(n); q = np.stack([id_[:-1, :-1], id_[:-1, 1:], id_[1:, 1:], id_[1:, :-1]], -1).reshape(-1, 4)
prof = np.clip(-z / 6, 0, 1); col = [(float(p), float(p), float(p), 1.0) for p in prof]; k = z[q].min(1) < .1; tri('mer', 'eau', np.c_[gx.ravel(), gy.ravel(), np.full(gx.size, .12)].tolist(), q[k].tolist(), col=col)
for (a0, b0, a1, b1) in ((-4000, -9000, 9000, -330), (250, -330, 9000, 4400), (-4000, -330, -140, -262)): tri('mer', 'eau', [(a0, b0, .12), (a1, b0, .12), (a1, b1, .12), (a0, b1, .12)], [(0, 1, 2, 3)], col=[(1, 1, 1, 1)] * 4)

exec(open(ICI + '/formes.py').read()); exec(compile(open(ICI + '/details.py').read(), 'details.py', 'exec'))
exec(open(ICI + '/construire_modeles.py').read())
