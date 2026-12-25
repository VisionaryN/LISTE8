"""La planche (mètres) ; le corps du skateur est dans corps.py. Exécuté par construire_modeles.py."""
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
