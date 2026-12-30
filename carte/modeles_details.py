# Suite de construire_modeles.py : modèles scannés, plantes composées, personnages, véhicules, bateaux.
import glob
for f in sorted(glob.glob(ICI + '/scans/*.npz')):
    d = np.load(f); nom = os.path.basename(f)[:-4]; [M.pop(k) for k in list(M) if k[0] == 'A:' + nom]; mats_ = [str(x) for x in d['mats']]
    for k, m in enumerate(mats_): t = d['f'][d['m'] == k]; uv = d['uv'][d['m'] == k]; tri('A:' + nom, m, d['v'][t].reshape(-1, 3).tolist(), np.arange(len(t) * 3).reshape(-1, 3).tolist(), uv=uv.reshape(-1, 2).tolist())
r = random.Random(9)
def dresse(ob, mat, x, y, z, h, l, a, inc=0.0):                        # carte plantée debout, inclinée vers l'extérieur
    d = np.array((math.cos(a), math.sin(a), 0)); u = (-math.sin(a), math.cos(a), 0); v = np.array((0, 0, math.cos(inc))) + d * math.sin(inc); c = np.array((x, y, z)) + v * h / 2; i0 = len(M[(ob, mat)].v); carte(ob, mat, tuple(c), u, tuple(v), l, h); vers_dehors(ob, mat, i0, (0, 0, -.1 if z >= 0 else z - .3))
ob = 'A:buis'; boule(ob, 'haie', (0, 0, .30), .24, .30, r, 8, 5)
for k in range(26): d = dirh(r); d[2] = abs(d[2]) * .9; dresse(ob, 'feuilles', d[0] * .17, d[1] * .17, .06 + d[2] * .26, .42, .42, r.uniform(0, 6.28), r.uniform(.1, .9))
ob = 'A:boule_buis'; boule(ob, 'haie', (0, 0, .55), .55, .52, r, 12, 8, .05); couronne(ob, 'feuilles', (0, 0, .55), .60, .57, 90, .42, r, 0, .92)
ob = 'A:laurier_rose'
for k in range(30): dresse(ob, 'feuilles', r.gauss(0, .28), r.gauss(0, .28), 0, r.uniform(1.0, 1.7), r.uniform(.8, 1.2), r.uniform(0, 6.28), r.uniform(0, .45))
for k in range(26): dresse(ob, 'fleur', r.gauss(0, .35), r.gauss(0, .35), r.uniform(.4, .9), r.uniform(.7, 1.0), .75, r.uniform(0, 6.28), r.uniform(.1, .7))
ob = 'A:bougainvillier'
for k in range(26): dresse(ob, 'feuilles', r.uniform(-.8, .8), r.uniform(-.25, .2), r.uniform(-.2, .3), .75, .75, r.uniform(0, 6.28), r.uniform(.3, 2.3))
for k in range(44): dresse(ob, 'bractee', r.uniform(-.95, .95), r.uniform(-.35, .25), r.uniform(-.6, .4), .62, .62, r.uniform(0, 6.28), r.uniform(.3, 2.6))
ob = 'A:chamaerops'; tube(ob, 'tronc_palmier', [(0, 0, 0), (.05, 0, .55), (.03, .04, 1.15)], [.13, .11, .12], 8)
for k in range(30):                                                    # palmes en éventail
    a = k * 2.39996; el = 1.35 - 1.7 * k / 30; b = np.array((.03, .04, 1.15)); d = np.array((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); e = b + d * r.uniform(.35, .55); tube(ob, 'brin', [tuple(b), tuple(e)], .012, 4); s_ = np.array((-math.sin(a), math.cos(a), 0)); up = np.cross(d, s_); n_ = 15; p = [tuple(e)]
    for j in range(n_):
        t = -1.25 + 2.5 * j / (n_ - 1); q = e + (d * math.cos(t) + s_ * math.sin(t)) * .50 * (1 - .12 * abs(t)) - np.array((0, 0, .10 * abs(t))); w = (d * math.cos(t + 1.57) + s_ * math.sin(t + 1.57)) * .032; m_ = e + (q - e) * .45; p += [tuple(m_ - w), tuple(q), tuple(m_ + w)]
    f = [q for j in range(n_) for q in ((0, 1 + j * 3, 3 + j * 3), (1 + j * 3, 2 + j * 3, 3 + j * 3))]; tri(ob, 'brin', p, f + [q[::-1] for q in f])
# Palmiers nains en touffe, comme en 2013 : plusieurs troncs épais et rugueux qui partent du même pied et penchent, éventails raides et serrés, vieilles palmes sèches dessous.
def eventail(ob, mat, b, a, el, pet, l, r, n_=13, ouv=1.42, tombe=.10):
    d = np.array((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); s_ = np.array((-math.sin(a), math.cos(a), 0)); up = np.cross(d, s_); up = up if up[2] > 0 else -up; e = b + d * pet - np.array((0, 0, .06 * pet)); w = s_ * .011
    tri(ob, mat, [tuple(b - w), tuple(b + w), tuple(e + w * .6), tuple(e - w * .6)], [(0, 1, 2, 3)]); p = [tuple(e)]; inc = r.uniform(-.25, .25)
    for j in range(n_):
        t = -ouv + 2 * ouv * j / (n_ - 1); v = d * math.cos(t) + s_ * math.sin(t); q = e + v * l * (1 - .10 * abs(t)) * r.uniform(.93, 1.05) + up * (.10 * math.cos(2 * t) + inc * math.sin(t)) * l - np.array((0, 0, tombe * l * (.5 + abs(t) * .5))); k = np.cross(v, up); k = k / np.linalg.norm(k) * l * .062; m_ = e + (q - e) * .46 + up * l * .035; p += [tuple(m_ - k), tuple(q), tuple(m_ + k)]
    tri(ob, mat, p, [q for j in range(n_) for q in ((0, 1 + j * 3, 3 + j * 3), (1 + j * 3, 2 + j * 3, 3 + j * 3))])
rg_ = random.Random(61)
for i_, troncs in enumerate((((.05, 0, .10, .55, 1.55, .17), (.22, 1.3, .55, .35, 1.05, .15), (.24, 2.7, .75, .30, .80, .14), (.22, 4.0, .60, .45, 1.25, .16), (.26, 5.3, .95, .25, .60, .13)),
                              ((.08, .5, .25, .60, 1.95, .17), (.24, 2.2, .85, .40, 1.10, .15), (.25, 3.9, .45, .40, 1.35, .15), (.28, 5.4, 1.0, .20, .55, .13)),
                              ((.10, 0, .75, .45, 1.45, .16), (.20, 1.9, .30, .35, .85, .15), (.24, 3.3, .90, .30, .70, .14), (.24, 4.7, .50, .35, 1.0, .15), (.30, 5.8, 1.05, .15, .40, .12), (.12, 2.6, .15, .30, .60, .13)))):
    ob = f'A:chamaerops_touffe_{i_}'                                    # tronc : écart du pied, direction, penchant, courbure, longueur, rayon
    for ec, az, pe, co, lt, ra in troncs:
        dh = np.array((math.cos(az), math.sin(az), 0)); o_ = dh * ec; P_ = []; pos = o_ - np.array((0, 0, .12)); n_ = 7
        for k in range(n_ + 1): P_.append(tuple(pos)); an = pe * (1 - co * k / n_); pos = pos + (dh * math.sin(an) + np.array((0, 0, math.cos(an)))) * (lt + .12) / n_
        tube(ob, 'tronc_palmier', P_, [ra * (1.18 if k == 0 else 1.0 + .16 * (k % 2) + (.10 if k == n_ else 0)) for k in range(n_ + 1)], 8); b = np.array(P_[-1]); nf = 17 + int(lt * 5)
        for k in range(nf):
            el = 1.42 - 1.75 * (k + .5) / nf + rg_.uniform(-.08, .08); eventail(ob, 'brin' if rg_.random() < .62 else 'brin_bleu' if rg_.random() < .6 else 'brin_clair', b + np.array((0, 0, .05 - .10 * k / nf)), az + k * 2.39996 + rg_.uniform(-.15, .15), el, rg_.uniform(.26, .42) * (.8 + .25 * min(1.2, lt)), rg_.uniform(.44, .56), rg_)
        for k in range(4): eventail(ob, 'brin_sec', b - np.array((0, 0, .10)), az + k * 1.7 + rg_.uniform(-.3, .3), -.85 + rg_.uniform(-.2, .15), .26, .40, rg_, 9, 1.0, .2)
# Le dattier trapu : tronc très large et court, couvert de moignons de palmes, longues palmes arquées qui retombent presque au sol
ob = 'A:phenix_trapu'; tube(ob, 'tronc_palmier', [(0, 0, -.15), (0, 0, .15), (.02, 0, .55), (0, .02, .95), (0, 0, 1.3)], [.74, .70, .60, .56, .50], 14); boule(ob, 'tronc_palmier', (0, 0, 1.32), .52, .34, rg_, 10, 5)
for k in range(90):                                                    # moignons taillés, en spirale
    a = k * 2.39996; z = .02 + 1.30 * k / 90; q = np.interp(z, (0, .55, .95, 1.3), (.72, .60, .56, .52)); d = np.array((math.cos(a), math.sin(a), 0)); s_ = np.array((-math.sin(a), math.cos(a), 0)) * .075; c_ = d * (q - .05) + np.array((0, 0, z)); f_ = d * (q + .085) + np.array((0, 0, z + .13)); tri(ob, 'tronc_palmier', [tuple(c_ - s_), tuple(c_ + s_), tuple(f_ + s_ * .62), tuple(f_ - s_ * .62), tuple(f_ - d * .12)], [(0, 1, 2, 3), (3, 2, 4), (1, 4, 2), (0, 3, 4)])
for k in range(76): palme(ob, (0, 0, 1.45), k * 2.39996, 1.40 - .95 * k / 76, rg_.uniform(2.0, 2.5), .56, rg_, rg_.uniform(.65, .95))
# Le palmier ananas, celui qui crève les ballons : tronc court et très large en écailles (moignons de palmes taillées, chacun en volume), palmes raides à folioles pointues, épines à la base. Rien ne retombe devant le tronc.
def palme_raide(ob, mat, b, a, el, L, r, courb, n_=15):
    s_ = np.array((-math.sin(a), math.cos(a), 0)); P_, D_ = [np.array(b, float)], []; q = el
    for k in range(6): d = np.array((math.cos(a) * math.cos(q), math.sin(a) * math.cos(q), math.sin(q))); D_.append(d); P_.append(P_[-1] + d * L / 6); q -= courb / 6
    D_.append(D_[-1]); w = [.034, .024, .019, .015, .011, .007, .003]; tri(ob, 'brin_clair', [tuple(p + s_ * e * w_) for p, w_ in zip(P_, w) for e in (-1, 1)], [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(6)]); p, ep = [], []
    for j in range(n_ + 4):
        t = .05 + .035 * j if j < 4 else .20 + .78 * ((j - 4) / (n_ - 1)) ** .92; i = min(5, int(t * 6)); f = t * 6 - i; c = P_[i] * (1 - f) + P_[i + 1] * f; d = D_[i] * (1 - f) + D_[i + 1] * f; h = np.cross(d, s_); h = h if h[2] > 0 or abs(d[2]) > .98 else -h; av = .95 - .55 * t; l = L * .30 * math.sin(math.pi * min(1, .16 + .80 * t)) ** .7 if j >= 4 else .10
        for e in (-1, 1): v = d * math.sin(av) + (s_ * e * .86 + h * .5) * math.cos(av); v = v / np.linalg.norm(v) * l * r.uniform(.9, 1.1); (p if j >= 4 else ep).extend([tuple(c - d * (.018 if j >= 4 else .008)), tuple(c + d * (.018 if j >= 4 else .008)), tuple(c + v)])
    tri(ob, mat, p, [(k, k + 1, k + 2) for k in range(0, len(p), 3)]); tri(ob, 'brin_sec', ep, [(k, k + 1, k + 2) for k in range(0, len(ep), 3)])
rp_ = random.Random(73)
for i_, (H_, dx_) in enumerate(((1.25, .03), (1.42, -.05), (1.10, .02))):
    ob = f'A:phenix_ananas_{i_}'; RZ = lambda z: float(np.interp(z / H_, (-.1, 0, .22, .5, .8, 1), (.50, .47, .475, .45, .40, .34))); ax_ = lambda z: np.array((dx_ * z * z, 0, z))
    tube(ob, 'tronc_palmier', [tuple(ax_(z)) for z in (-.12, 0, .25 * H_, .5 * H_, .78 * H_, H_, H_ + .10)], [RZ(-.1) - .03, RZ(0) - .03, RZ(.25 * H_) - .03, RZ(.5 * H_) - .03, RZ(.78 * H_) - .03, RZ(H_) - .03, .16], 14); ne = int(150 * H_)
    for k in range(ne):                                                # une écaille : losange qui sort du tronc, face coupée claire tournée vers le haut
        a = k * 2.39996; z = -.02 + (H_ + .03) * k / ne; q = RZ(z); d = np.array((math.cos(a), math.sin(a), 0)); s_ = np.array((-math.sin(a), math.cos(a), 0)); u_ = np.array((0, 0, 1.)); fr = z / H_; w = .092 * (1 - .25 * fr) * rp_.uniform(.9, 1.1); sa = (.070 + .05 * max(0, fr - .75) / .25) * rp_.uniform(.8, 1.2); mo = .045 + .10 * max(0, fr - .7) / .3; o_ = ax_(z)
        p = [o_ + d * (q - .035) - u_ * .078, o_ + d * (q - .02) - s_ * w, o_ + d * (q - .02) + s_ * w, o_ + d * (q + sa) - s_ * w * .56 + u_ * mo, o_ + d * (q + sa) + s_ * w * .56 + u_ * mo, o_ + d * (q - .015) - s_ * w * .66 + u_ * (mo + .062), o_ + d * (q - .015) + s_ * w * .66 + u_ * (mo + .062)]
        tri(ob, 'tronc_palmier', [tuple(x) for x in p], [(0, 4, 3), (0, 2, 4), (0, 3, 1), (2, 6, 4), (1, 3, 5)]); tri(ob, 'brin_clair' if fr > .93 else 'brin_sec' if rp_.random() < .30 + .5 * fr else 'tronc_palmier', [tuple(x) for x in p[3:]], [(0, 1, 3, 2)])
    nf = 46
    for k in range(nf): a = k * 2.39996; f = k / nf; b = ax_(H_) + np.array((math.cos(a) * (.05 + .17 * f), math.sin(a) * (.05 + .17 * f), .12 - .10 * f)); palme_raide(ob, 'brin_bleu' if rp_.random() < .45 else 'brin', tuple(b), a, 1.45 - .88 * f, rp_.uniform(1.45, 1.70) - .38 * f, rp_, rp_.uniform(.25, .50))
ob = 'A:agave'
for k in range(34):
    a = k * 2.39996; el = 1.35 - 1.15 * k / 34; L = .45 + .35 * k / 34; d = np.array((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); s_ = np.array((-math.sin(a), math.cos(a), 0)); up = np.cross(d, s_); p = []
    for t, w in ((0, .05), (.35, .075), (.75, .045), (1, .003)): c_ = d * L * t + np.array((0, 0, .08 + .10 * t * t)); p += [tuple(c_ - s_ * w + up * w * .5), tuple(c_ - up * .01), tuple(c_ + s_ * w + up * w * .5)]
    f = [(i * 3 + j, i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3) for i in range(3) for j in (0, 1)]; tri(ob, 'agave', p, f + [q[::-1] for q in f])
for i in range(3):                                                     # touffe de gazon : vrais brins
    ob = f'A:touffe_{i}'
    for k in range(34):
        x, y = r.uniform(-.21, .21), r.uniform(-.21, .21); a = r.uniform(0, 6.28); h = r.uniform(.045, .105); w = r.uniform(.0028, .0048); bx_, by_ = math.cos(a) * h * r.uniform(.2, .8), math.sin(a) * h * r.uniform(.2, .8); s_ = (-math.sin(a) * w, math.cos(a) * w)
        tri(ob, 'brin' if r.random() < .7 else 'brin_clair', [(x - s_[0], y - s_[1], -.02), (x + s_[0], y + s_[1], -.02), (x + bx_ * .4 + s_[0] * .8, y + by_ * .4 + s_[1] * .8, h * .62), (x + bx_ * .4 - s_[0] * .8, y + by_ * .4 - s_[1] * .8, h * .62), (x + bx_, y + by_, h)], [(0, 1, 2, 3), (3, 2, 4)])

# ---------- personnages (pièces du skateur) ----------
sys.path.insert(0, ICI); import corps as CO
def allege(V, F, cible):                                               # décimation d'une pièce de vêtement ou de peau
    if len(F) * 2 <= cible: return V, [tuple(f) for f in F]
    me = bpy.data.meshes.new('t'); me.from_pydata(V.tolist(), [], F.tolist()); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = cible / (len(F) * 2); bpy.context.view_layer.update(); q = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); v = np.array([x.co[:] for x in q.vertices]); f = [tuple(p.vertices) for p in q.polygons]; bpy.data.objects.remove(o); return v, f
LEGER = {}
def perso(nom, J, face, regard, k, taille=1.0, bronze=False):          # J : hanche, buste, tete, genou/pied/coude/main ×2
    fem, ten, hab = tenue(k); cle = (fem, tuple(ten.items())); ax = np.array(J.pop('axe_tete', (0, 0, 1.)), float); ap = np.array(J.pop('axe_pied', (0, 0, 1.)), float); dp = J.pop('dir_pied', None); J = CO.complete(J, face); JR = CO.squelette(fem)
    if cle not in LEGER: H = CO.habille(fem, ten); tot = sum(len(F) for _, V, F, W in H) * 2; LEGER[cle] = [(r_, *allege(V, F, max(60, int(9000 * len(F) * 2 / tot * (1.7 if V[:, 2].min() > 1.5 else 1))))) for r_, V, F, W in H]
    for r_, V, F in LEGER[cle]: P = CO.pose(V, CO.poids(V.astype('f4'), JR), CO.REPOS[fem], CO.reperes(J, face, regard, ax, ap, None if dp is None else (dp, dp))); tri('A:perso_' + nom, 'bronze' if bronze else hab[r_], (P * taille).tolist(), F)
def tenue(k):                                                          # 0-3 : habillés ; 4-9 : plage
    pe = ('peau', 'peau_3', 'peau_2')[(k * 2 + k // 3) % 3]; fem = k % 2 == 1; hab = dict(peau=pe, levres='levres', oeil='oeil', iris='iris', cheveux=('cheveux', 'cheveux_2', 'cheveux')[k % 3], coiffe='toile_paille' if k % 4 == 2 else 'casquette', semelle='semelle', chaussure=('chaussure', 'semelle')[k % 2])
    if k < 4: ten = dict(haut=('tshirt', 'debardeur', 'tshirt', 'tshirt')[k], bas=('jean', 'short', 'short', 'jean')[k], pieds='chaussure', tete=('casquette', 'long', 'chapeau', 'long')[k]); hab.update(haut=('tissu_blanc', 'tissu_corail', 'tissu_bleu', 'tissu_noir')[k], bas=('jean', 'tissu_carton', 'tissu_carton', 'jean_clair')[k])
    else: ten = dict(bas='bikini' if fem else 'maillot', tete='long' if fem else ('cheveux', 'chapeau')[k % 4 // 2]); m_ = ('maillot_bleu', 'maillot_noir', 'maillot_rouge', 'maillot_vert')[k % 4]; hab.update(bas=m_, haut=m_)
    return fem, ten, hab
for k in range(6):                                                     # debout, face à -y
    s = 1 if k % 2 else -1; perso(f'debout_{k}', dict(hanche=(0, 0, .97), buste=(.01 * s, -.02, 1.47), tete=(.01, -.05, 1.70), genou0=(.10, -.03, .52), pied0=(.12, .01, .105), genou1=(-.12, -.05 - .03 * s, .52), pied1=(-.15, .02, .105), coude0=(.27, .04, 1.21), main0=(.22, -.12 - .08 * (k % 3), 1.00 + .16 * (k % 3)), coude1=(-.28, .05, 1.21), main1=(-.25, -.05, .95)), (0, -1, 0), (.3 * s, -1, -.05), k, (1, .95, 1.03, .97, 1.02, .93)[k])
for k in range(5):
    perso(f'marche_{k}', dict(hanche=(0, 0, .95), buste=(0, -.05, 1.45), tete=(0, -.09, 1.68), genou0=(.09, -.22, .55), pied0=(.09, -.36, .16), genou1=(-.09, .02, .49), pied1=(-.09, .34, .20), coude0=(.25, .12, 1.21), main0=(.23, .16, .95), coude1=(-.25, -.08, 1.20), main1=(-.22, -.28, 1.02)), (0, -1, 0), (.05, -1, -.05), k if k < 4 else 4, (1.01, .96, 1, .94, 1.0)[k])
for k in range(3):                                                     # assis sur une chaise, face à +x
    perso(f'assis_{k}', dict(hanche=(-.08, 0, .52), buste=(-.16, 0, 1.0), tete=(-.13, 0, 1.24), genou0=(.36, -.10, .55), pied0=(.40, -.12, .105), genou1=(.36, .10, .55), pied1=(.30, .12, .105), coude0=(-.04, -.27, .78), main0=(.20, -.16, .78), coude1=(-.05, .27, .78), main1=(.18, .10, .80 + .1 * k)), (1, 0, 0), (1, .25 * (k - 1), -.1), k + 1)
for k in range(4):                                                     # allongé sur la serviette, tête vers +x
    dos = k % 2 == 0; f_ = (0, 0, 1) if dos else (0, 0, -1); s = 1 if dos else -1
    perso(f'couche_{k}', dict(hanche=(0, 0, .13), buste=(.50, 0, .13), tete=(.72, 0, .13), axe_tete=(1, 0, .02), genou0=(-.45, .10, .17 if not dos else .13 + .22 * (k // 2)), pied0=(-.89 + .1 * (k // 2), .12, .10), genou1=(-.45, -.10, .13), pied1=(-.90, -.13, .10), axe_pied=(1, 0, .25 * s), dir_pied=(0, 0, 1) if dos else (-1, 0, -.4), coude0=(.32, .33, .08), main0=(.58, .36, .07) if not dos else (.08, .30, .08), coude1=(.34, -.33, .08), main1=(.60, -.30, .07) if not dos else (.10, -.32, .08)), f_, (.05, .35 * (1 if k < 2 else -1), s), 4 + k, .97)
for k in range(3):                                                     # assis sur le sable
    perso(f'sable_{k}', dict(hanche=(0, 0, .13), buste=(-.18, 0, .58), tete=(-.17, 0, .82), genou0=(.34, .11, .45), pied0=(.62, .12, .11), genou1=(.40, -.11, .30 + .12 * (k % 2)), pied1=(.72, -.13, .11), axe_pied=(-.2, 0, 1), coude0=(-.30, .28, .34), main0=(-.42, .26, .07), coude1=(-.04, -.28, .40), main1=(.20, -.18, .42)), (1, 0, .1), (1, .3 * (k - 1), -.05), 4 + k, .97)
perso('x', dict(hanche=(-.1, 0, .16), buste=(.40, 0, .17), tete=(.60, .04, .22), axe_tete=(1, .1, .1), genou0=(-.55, .09, .12), pied0=(-.98, .10, .10), genou1=(-.54, -.10, .12), pied1=(-.98, -.08, .10), axe_pied=(1, 0, -.2), dir_pied=(-1, 0, -.3), coude0=(.62, .30, .08), main0=(.80, .10, .10), coude1=(.62, -.30, .08), main1=(.80, -.06, .10)), (0, 0, -1), (0, .8, .5), 5, 1.25, True)
for (ob_, mat) in [k for k in M if k[0] == 'A:perso_x']: M[('A:dormeuse', mat)] = M.pop((ob_, mat))

# ---------- véhicules ----------
exec(compile(open(ICI + '/vehicules.py').read(), 'vehicules.py', 'exec'))
G_ = [('carro_noir', 'berline'), ('carro_blanc', 'citadine'), ('carro_gris', 'suv'), ('carro_rouge', 'sport'), ('carro_bleu', 'berline'), ('carro_blanc', 'taxi'), ('carro_noir', 'suv')]
for i, (c_, t) in enumerate(G_):
    o_ = f'A:auto_{i}'
    auto(o_, c_, **FORMES['berline' if t == 'taxi' else t])
    if t == 'taxi': boite(o_, 'neon', (-.3, 0), (0, 1), .5, .16, 1.46, 1.60)
o_ = 'A:bus'; boite(o_, 'coque', (0, 0), (1, 0), 11.8, 2.5, .34, 1.15); boite(o_, 'verre_auto', (0, 0), (1, 0), 11.74, 2.44, 1.15, 2.45); boite(o_, 'coque', (0, 0), (1, 0), 11.8, 2.5, 2.45, 3.0); boite(o_, 'panneau_rouge', (0, 0), (1, 0), 11.82, 2.52, .85, 1.02); boite(o_, 'neon', (5.9, 0), (1, 0), .06, 1.5, 2.55, 2.85)
for x in np.arange(-5.6, 5.7, 1.4): boite(o_, 'coque', (x, 0), (1, 0), .10, 2.49, 1.1, 2.5)
for x in (3.3, -3.3):
    for s in (-1, 1): p = [(x + math.cos(k * .2856) * .5, s * (1.12 + t * .14), .5 + math.sin(k * .2856) * .5) for t in (0, 1) for k in range(22)]; tri(o_, 'pneu', p, [(k, (k + 1) % 22, 22 + (k + 1) % 22, 22 + k) for k in range(22)] + [tuple(range(22, 44)), tuple(range(22, 44))[::-1]])
for i, c_ in enumerate(('carro_blanc', 'carro_noir', 'carro_rouge')):  # scooter, avant vers +x
    o_ = f'A:scooter_{i}'
    for x in (.66, -.62): p = [(x + math.cos(k * .3491) * r_, y, .25 + math.sin(k * .3491) * r_) for y in (-.055, .055) for r_ in (.25,) for k in range(18)]; tri(o_, 'pneu', p, [(k, 18 + k, 18 + (k + 1) % 18, (k + 1) % 18) for k in range(18)] + [tuple(range(18)), tuple(range(18, 36))[::-1]]); disque_ = 0
    pr = [(-.98, .62, .10), (-.80, .74, .17), (-.45, .76, .19), (-.12, .70, .17), (-.05, .42, .16), (.10, .30, .17), (.34, .30, .16)]; v = []
    for x, z, w in pr:
        for j in range(8): a = j * math.pi / 7; v.append((x, math.cos(a) * w, z - .22 + math.sin(a) * .22 if x < -.1 else z - .1 + math.sin(a) * .1))
    f = [(a * 8 + j, (a + 1) * 8 + j, (a + 1) * 8 + j + 1, a * 8 + j + 1) for a in range(len(pr) - 1) for j in range(7)]; tri(o_, c_, v, f + [q[::-1] for q in f]); boule(o_, 'plastique_noir', (-.52, 0, .78), .42, .075, r, 12, 6, 0); poutre(o_, c_, (.36, 0, .28), (.52, 0, .98), .36, .09); poutre(o_, c_, (.62, 0, .52), (.78, 0, .46), .14, .06); tube(o_, 'metal_sombre', [(.66, 0, .25), (.50, 0, 1.0)], .028, 7); tube(o_, 'plastique_noir', [(.44, -.34, 1.04), (.50, 0, 1.0), (.44, .34, 1.04)], .02, 7); boule(o_, 'phare', (.56, 0, .92), .07, .07, r, 8, 6, 0); boite(o_, 'feu_rouge', (-.98, 0), (1, 0), .04, .16, .56, .64); poutre(o_, 'verre_auto', (.54, 0, 1.02), (.42, 0, 1.36), .38, .012); boite(o_, 'plaque', (-1.0, 0), (1, 0), .02, .18, .36, .48); boite(o_, c_, (-.92, 0), (1, 0), .34, .36, .80, 1.10)
# ---------- mobilier, plage, bateaux ----------
o_ = 'A:voile'; m_ = 'toile_vert_pale'; [tube(o_, 'metal_blanc', [(x, y, 0), (x, y, 2.45)], .03, 6) for x in (-1.55, 1.55) for y in (-1.2, 1.2)]; p = [(x, y, 2.45 + .55 * (1 - (x / 1.65) ** 2) * (1 - .3 * (y / 1.3) ** 2)) for x in np.linspace(-1.65, 1.65, 9) for y in np.linspace(-1.3, 1.3, 7)]; f = [(i * 7 + j, (i + 1) * 7 + j, (i + 1) * 7 + j + 1, i * 7 + j + 1) for i in range(8) for j in range(6)]; tri(o_, m_, p, f + [q[::-1] for q in f])
o_ = 'A:poubelle_ville'; tube(o_, 'metal_vert', [(0, 0, 0), (0, 0, .82)], .23, 16); tube(o_, 'inox', [(0, 0, .82), (0, 0, .88)], .24, 16); tube(o_, 'metal_vert', [(0, 0, 1.08), (0, 0, 1.16)], [.25, .10], 16); [tube(o_, 'metal_vert', [(math.cos(a) * .2, math.sin(a) * .2, .85), (math.cos(a) * .2, math.sin(a) * .2, 1.1)], .015, 5) for a in (0, 2.1, 4.2)]
o_ = 'A:panneau_pieton'; tube(o_, 'metal_sombre', [(0, 0, 0), (0, 0, 2.95)], .035, 8); boite(o_, 'panneau_bleu', (.04, 0), (0, 1), .6, .03, 2.3, 2.9); tri(o_, 'plaque', [(.057, -.22, 2.36), (.057, .22, 2.36), (.057, 0, 2.82)], [(0, 1, 2)]); boite(o_, 'plastique_noir', (.062, 0), (0, 1), .06, .006, 2.42, 2.64)
for i, c_ in enumerate(('bleu', 'rose', 'jaune', 'vert', 'blanc')):
    o_ = f'A:serviette_{i}'; n_ = 12; p = [(x, y, .012 * math.sin(x * 5 + i) * math.cos(y * 7)) for x in np.linspace(-.95, .95, n_) for y in np.linspace(-.45, .45, 7)]
    for k in range(n_ - 1): tri(o_, 'serviette_' + (c_ if k % 3 else ('blanc', 'jaune', 'bleu', 'blanc', 'rose')[i]), p[k * 7:(k + 2) * 7], [(j, 7 + j, 8 + j, j + 1) for j in range(6)])
def tore(o_, m1, m2, R0, r0, c=(0, 0, 0), plan='xz'):
    n1, n2 = 24, 10; P = []
    for i in range(n1):
        for j in range(n2): a, b = 6.2832 * i / n1, 6.2832 * j / n2; q = (R0 + r0 * math.cos(b)); u_, v_, w_ = q * math.cos(a), q * math.sin(a), r0 * math.sin(b); P.append((c[0] + u_, c[1] + (w_ if plan == 'xz' else v_), c[2] + (v_ if plan == 'xz' else w_)))
    for i in range(n1): tri(o_, m1 if (i // 3) % 2 else m2, [P[i * n2 + j] for j in range(n2)] + [P[((i + 1) % n1) * n2 + j] for j in range(n2)], [(j, (j + 1) % n2, n2 + (j + 1) % n2, n2 + j) if plan == 'xz' else (j, n2 + j, n2 + (j + 1) % n2, (j + 1) % n2) for j in range(n2)])
tore('A:bouee_plage', 'serviette_rose', 'serviette_blanc', .26, .085); boule('A:flotteur', 'corde_bouee', (0, 0, 0), .11, .11, r, 9, 6, 0)
o_ = 'A:sac_plage'; tour(o_, 'paille', [(0, .20, .11, 0, 0), (.05, .23, .13, 0, 0), (.30, .26, .12, 0, 0)], 16, .03, 2); tube(o_, 'corde', [(-.15, 0, .3), (-.1, 0, .5), (.1, 0, .5), (.15, 0, .3)], .012, 5)
def coque_b(o_, m, L, W, zq, zl, nez=1.0, tab=.75):                     # coque de bateau, étrave vers +x
    nx, ny = 26, 9; p = []
    for i in range(nx):
        t = i / (nx - 1); x = -L / 2 + L * t; w = W / 2 * (min(1, tab + (1 - tab) * t * 3) if t < .33 else (1 - max(0, (t - .45) / .55) ** 2.4)); zz = zl * (1 + .25 * t * t * nez)
        for j in range(ny): q = -1 + 2 * j / (ny - 1); p.append((x + (abs(q)) * .06 * L * t ** 4 * nez, w * math.copysign(abs(q) ** .6, q), zq + (zz - zq) * abs(q) ** 2.2))
    f = [(i * ny + j, i * ny + j + 1, (i + 1) * ny + j + 1, (i + 1) * ny + j) for i in range(nx - 1) for j in range(ny - 1)]; tri(o_, m, p, f + [q[::-1] for q in f] + [tuple(range(ny)), tuple(range(ny))[::-1]]); b = [p[i * ny] for i in range(nx)] + [p[i * ny + ny - 1] for i in range(nx)]; tri(o_, 'pont_teck' if L > 6 else m, b, [(i, nx + i, nx + i + 1, i + 1) for i in range(nx - 1)] + [(i, i + 1, nx + i + 1, nx + i) for i in range(nx - 1)])
o_ = 'A:pedalo'
for s in (-1, 1): m_ = [(k, tuple(v)) for k, v in ()]; av = {k: len(M[k].v) for k in M if k[0] == o_}; coque_b(o_, 'coque', 3.3, .55, -.18, .28, .8, .6); [M[k].v.__setitem__(slice(av.get(k, 0), None), [(x, y + s * .52, z) for x, y, z in M[k].v[av.get(k, 0):]]) for k in M if k[0] == o_]
boite(o_, 'coque', (-.1, 0), (1, 0), 1.7, 1.3, .24, .32)
for s in (-.32, .32): boite(o_, 'serviette_bleu', (-.45, s), (1, 0), .5, .5, .32, .62); boite(o_, 'serviette_bleu', (-.76, s), (1, 0), .1, .5, .6, 1.12)
o_ = 'A:yacht'; coque_b(o_, 'coque', 38, 7.8, -1.2, 3.0)
for x0_, x1_, w, z0_, z1_ in ((-13, 9, 6.2, 3.0, 5.5), (-10, 5, 5.2, 5.5, 7.8), (-6, 1, 3.6, 7.8, 8.6)): prisme(o_, 'coque', Polygon([(x0_, -w / 2), (x1_ - 3, -w / 2), (x1_, -w / 4), (x1_, w / 4), (x1_ - 3, w / 2), (x0_, w / 2)]), z0_, z1_); prisme(o_, 'verre_auto', Polygon([(x0_ + 2, -w / 2 - .05), (x1_ - 3, -w / 2 - .05), (x1_ + .08, -w / 4), (x1_ + .08, w / 4), (x1_ - 3, w / 2 + .05), (x0_ + 2, w / 2 + .05)]), z0_ + .9, z1_ - .55)
prisme(o_, 'coque', Polygon(rect((-5, 0), (1, 0), 15, 5.6)), 7.8, 8.0); tube(o_, 'metal_blanc', [(-3, 0, 8.6), (-4.5, 0, 12)], .12, 8); [tube(o_, 'inox', [(x, s * 3.4 * (1 if x < 8 else .55), 3.1), (x, s * 3.4 * (1 if x < 8 else .55), 4.0)], .03, 5) for x in range(10, 17) for s in (-1, 1)]
o_ = 'A:voilier'; coque_b(o_, 'coque', 11, 3.4, -.6, 1.15); boite(o_, 'coque', (.6, 0), (1, 0), 4.2, 1.9, 1.1, 1.65); tube(o_, 'inox', [(.9, 0, 1.1), (.9, 0, 15.5)], .08, 7); p = [(.8, 0, 2.4), (-4.2, .5, 2.5), (.8, 0, 15.0)]; tri(o_, 'toile_blanc', p, [(0, 1, 2), (2, 1, 0)]); p = [(5.3, 0, 1.6), (1.2, .6, 2.2), (1.0, 0, 13.6)]; tri(o_, 'toile_blanc', p, [(0, 1, 2), (2, 1, 0)])
o_ = 'A:derive'; coque_b(o_, 'coque', 4.3, 1.5, -.1, .45); tube(o_, 'inox', [(.7, 0, .3), (.7, 0, 6.4)], .035, 6); tube(o_, 'inox', [(.7, 0, 1.0), (-1.8, 0, 1.0)], .03, 6); boite(o_, 'toile_bleu', (-.6, 0), (1, 0), 2.3, .22, 1.0, 1.24)
