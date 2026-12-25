"""Pièces du skateur et de la planche (mètres). Os : z = de l'articulation haute vers la basse/suivante, -y = devant du corps. Exécuté par construire_modeles.py."""
def tour(ob, mat, prof, n=20, plis=0.0, graine=0, ferme=True):         # prof : (z, rx, ry, dx, dy)
    p = []; rr = random.Random(graine); ph = [rr.uniform(0, 6.28) for _ in range(6)]
    for z, rx, ry, dx, dy in prof:
        for k in range(n): a = 6.2832 * k / n; q = 1 + plis * (math.sin(z * 62 + 2 * math.sin(a + ph[0]) + ph[1]) * .6 + math.sin(z * 31 - 3 * a + ph[2]) * .4); p.append((dx + rx * q * math.cos(a), dy + ry * q * math.sin(a), z))
    m = len(prof); f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    if prof[0][0] > prof[-1][0]: f = [q[::-1] for q in f]
    if ferme: a_, b_ = tuple(range(n)), tuple(range((m - 1) * n, m * n)); f += [a_[::-1], b_] if prof[0][0] < prof[-1][0] else [a_, b_[::-1]]
    tri(ob, mat, p, f)
def courbe(cles, n):                                                   # interpolation douce entre des sections clés
    k = np.array(cles, float); t = np.linspace(0, len(k) - 1, n); i = np.minimum(t.astype(int), len(k) - 2); u = (t - i)[:, None]; u = u * u * (3 - 2 * u); r = k[i] * (1 - u) + k[i + 1] * u; r[:, 0] = np.interp(t, range(len(k)), k[:, 0]); return r.tolist()
K = 'A:sk_'
# buste : de la hanche (0) à la base du cou (0,5) — t-shirt ample, puis cou
tour(K + 'buste', 'tshirt', courbe([(-.13, .168, .135, 0, .0), (-.04, .172, .135, 0, 0), (.14, .170, .125, 0, 0), (.32, .192, .125, 0, -.005), (.43, .185, .112, 0, .005), (.49, .115, .085, 0, .01), (.52, .068, .066, 0, .005)], 34), 28, .022, 1)
tour(K + 'buste', 'peau', courbe([(.47, .060, .062, 0, .0), (.60, .054, .058, 0, -.012), (.64, .052, .056, 0, -.02)], 6), 16)
tour(K + 'bassin', 'jean', courbe([(-.16, .120, .110, 0, .01), (-.08, .168, .130, 0, .012), (.02, .165, .125, 0, .005), (.07, .155, .118, 0, 0)], 12), 24, .012, 2)
tour(K + 'cuisse', 'jean', courbe([(-.05, .080, .088, 0, 0), (.06, .098, .102, 0, 0), (.25, .086, .090, 0, 0), (.40, .078, .080, 0, 0), (.50, .072, .074, 0, 0)], 26), 18, .03, 3)
tour(K + 'mollet', 'jean', courbe([(-.04, .070, .072, 0, 0), (.10, .076, .080, 0, .008), (.28, .072, .074, 0, .004), (.40, .076, .080, 0, 0), (.455, .080, .088, 0, -.008)], 28), 18, .045, 4)
tour(K + 'bras', 'peau', courbe([(0, .045, .048, 0, 0), (.15, .046, .050, 0, 0), (.30, .038, .040, 0, 0)], 10), 14); tour(K + 'bras', 'tshirt', courbe([(-.055, .052, .052, 0, 0), (0, .074, .072, 0, 0), (.10, .072, .072, 0, 0), (.21, .074, .076, 0, 0)], 16), 18, .035, 5)
tour(K + 'avant_bras', 'peau', courbe([(-.02, .038, .038, 0, 0), (.06, .044, .042, 0, 0), (.18, .034, .032, 0, 0), (.27, .026, .021, 0, 0)], 12), 14)
tour(K + 'avant_bras', 'peau', courbe([(.255, .026, .020, 0, 0), (.30, .040, .019, 0, -.004), (.35, .042, .018, 0, -.012), (.40, .034, .015, 0, -.030), (.44, .018, .010, 0, -.050)], 12), 14); tour(K + 'avant_bras', 'peau', courbe([(.29, .013, .013, .032, -.01), (.33, .013, .013, .050, -.022), (.365, .009, .009, .054, -.036)], 7), 8)
# tête : origine à la base du crâne
T_ = K + 'tete'; p = []; n_, m_ = 28, 22
for i in range(m_ + 1):
    a = math.pi * i / m_; z = .118 * math.cos(a); r_ = math.sin(a)
    for k in range(n_):
        b = 6.2832 * k / n_; x, y = math.cos(b) * r_, math.sin(b) * r_; bas = max(0, -z / .118); w = .077 * (1 - .26 * bas ** 1.4); d = .098 * (1 - .14 * bas) if y < 0 else .100 * (1 - .34 * bas)
        yy = y * d; f = max(0, -y); nez = .022 * math.exp(-((x * w / .011) ** 2) - ((z + .022) / .020) ** 2) * f; arc = .006 * math.exp(-((z - .018) / .010) ** 2) * f; orb = -.009 * math.exp(-(((abs(x) * w - .030) / .015) ** 2) - ((z - .002) / .012) ** 2) * f; lev = .005 * math.exp(-((x * w / .022) ** 2) - ((z + .062) / .008) ** 2) * f; men = .008 * math.exp(-((x * w / .024) ** 2) - ((z + .100) / .016) ** 2) * f
        p.append((x * w, yy - nez - arc - orb - lev - men, z + .12))
tri(T_, 'peau', p, [(i * n_ + k, (i + 1) * n_ + k, (i + 1) * n_ + (k + 1) % n_, i * n_ + (k + 1) % n_) for i in range(m_) for k in range(n_)])
for s in (-1, 1): boule(T_, 'peau', (s * .077, .012, .115), .012, .032, random.Random(3), 8, 6, 0); boule(T_, 'semelle', (s * .029, -.080, .123), .0125, .0105, random.Random(3), 10, 6, 0); boule(T_, 'cheveux', (s * .029, -.0915, .123), .0052, .0055, random.Random(3), 8, 5, 0)
tour(T_, 'cheveux', courbe([(.085, .066, .060, 0, .042), (.13, .079, .074, 0, .034), (.165, .082, .088, 0, .018)], 8), 20, .02, 6)
tour(T_, 'casquette', courbe([(.148, .085, .108, 0, .002), (.18, .086, .108, 0, .004), (.222, .070, .088, 0, .006), (.246, .034, .045, 0, .006), (.250, .006, .008, 0, .006)], 18), 26)
v = [];                                                                # visière
for j, l in enumerate((0, .025, .05, .072)):
    for k in range(13): a = math.pi * (1.0 + k / 12); rx = .082 - j * .004; v.append((math.cos(a) * rx, -.012 + math.sin(a) * (.090 + l), .157 - .010 * j - .012 * abs(math.cos(a)) ** 2))
f = [(j * 13 + k, j * 13 + k + 1, (j + 1) * 13 + k + 1, (j + 1) * 13 + k) for j in range(3) for k in range(12)]; tri(T_, 'casquette', v, f + [q[::-1] for q in f])
# chaussure : origine à la cheville, -y = pointe
def semelle(y): t = (y + .19) / .28; return .036 + .014 * math.sin(math.pi * min(1, max(0, 1.15 - t))) + (-.012 * max(0, (t - .75) * 4) ** 2)
ys = np.linspace(-.185, .085, 22)
def coque(mat, zf0, zf1, el):
    p = []; n = 12
    for y in ys:
        e = max(.12, 1 - max(0, (-.135 - y) / .055) ** 2.2 * .9) * max(.25, 1 - max(0, (y - .055) / .035) ** 2 * .75); w = semelle(y) * e * el; z0, z1 = zf0(y), zf1(y)
        for k in range(n): a = 6.2832 * k / n; c, s = math.cos(a), math.sin(a); p.append((w * math.copysign(abs(c) ** .6, c), y, (z0 + z1) / 2 + (z1 - z0) / 2 * math.copysign(abs(s) ** .7, s)))
    m = len(ys); tri(K + 'chaussure', mat, p, [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)] + [tuple(range(n))[::-1], tuple(range((m - 1) * n, m * n))])
coque('semelle', lambda y: -.125, lambda y: -.098, 1.06); coque('chaussure', lambda y: -.115, lambda y: -.055 + .062 / (1 + math.exp(-(y + .055) / .018)), 1.0)
for k in range(4): boite(K + 'chaussure', 'semelle', (0, -.045 - k * .017), (1, 0), .046, .006, -.030 - k * .0085, -.018 - k * .0085)
# planche : axe x = avant, z = 0 au milieu du plateau
def plateau(ob, mat, dz, inv, haut=False):
    p = []; L, W, nx, ny = .405, .103, 40, 10
    for i in range(nx + 1):
        x = -L + 2 * L * i / nx; q = abs(x); bout = max(0, (q - .285) / (L - .285)); w = W * math.sqrt(max(0, 1 - max(0, (q - (L - W)) / W) ** 2)) if q > L - W else W
        for j in range(ny + 1): y = -w + 2 * w * j / ny; p.append((x, y, .062 * bout ** 1.35 + .010 * (y / W) ** 2 * (1 - bout * .7) + dz))
    f = [(i * (ny + 1) + j, (i + 1) * (ny + 1) + j, (i + 1) * (ny + 1) + j + 1, i * (ny + 1) + j + 1) for i in range(nx) for j in range(ny)]; tri(ob, mat, p, [q[::-1] for q in f] if inv else f); return p, nx, ny
Pb = K + 'planche'; hautp, nx, ny = plateau(Pb, 'grip', .0055, False); basp, _, _ = plateau(Pb, 'dessous_planche', -.0055, True)
for j, s in ((0, 1), (ny, -1)):
    for i in range(nx): a, b, c, d = basp[i * (ny + 1) + j], basp[(i + 1) * (ny + 1) + j], hautp[(i + 1) * (ny + 1) + j], hautp[i * (ny + 1) + j]; tri(Pb, 'erable', [a, b, c, d], [(0, 1, 2, 3) if s > 0 else (3, 2, 1, 0)])
for x in (-.215, .215):
    boite(Pb, 'inox', (x, 0), (1, 0), .080, .054, -.018, -.0055); poutre(Pb, 'inox', (x, 0, -.045), (x, 0, -.016), .034, .034); tube(Pb, 'inox', [(x, -.100, -.044), (x, .100, -.044)], .0075, 10); tube(Pb, 'inox', [(x, -.060, -.042), (x, .060, -.042)], .014, 10)
    for y in (-.092, .092): disque_ = [(x + math.cos(k * .3927) * r_, y + e, -.044 + math.sin(k * .3927) * r_) for e, r_ in ((-.017, .021), (-.013, .0265), (.013, .0265), (.017, .021)) for k in range(16)]; tri(Pb, 'roue', disque_, [(i * 16 + k, (i + 1) * 16 + k, (i + 1) * 16 + (k + 1) % 16, i * 16 + (k + 1) % 16) for i in range(3) for k in range(16)] + [tuple(range(16)), tuple(range(48, 64))[::-1]])
