"""Corps humains sculptés par champs de distance (anatomie + vêtements), puis habillés d'un squelette à os plats.
Repère : z haut, -y devant, +x = côté 0. Mêmes articulations que la physique (Skate.h) : hanche, genou, pied, buste, épaule, coude, main, tête."""
import numpy as np
A_ = lambda *v: np.array(v, 'f4')
def ell(P, c, r): c, r = A_(*c), A_(*r); q = (P - c) / r; k0 = np.sqrt((q * q).sum(-1)); k1 = np.sqrt(((q / r) ** 2).sum(-1)); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def cone(P, a, b, ra, rb): a, b = A_(*a), A_(*b); d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.sqrt(((P - a - t[..., None] * d) ** 2).sum(-1)) - (ra + (rb - ra) * t)
def su(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def ss(a, b, k): return -su(-a, b, k)
def reseau(f, lo, hi, h):                                              # surface nets : champ -> quads lissés
    n = [int((hi[i] - lo[i]) / h) + 2 for i in range(3)]; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]; P = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype('f4'); D = f(P); D[0], D[-1], D[:, 0], D[:, -1] = (np.maximum(x, 1e-3) for x in (D[0], D[-1], D[:, 0], D[:, -1])); D[..., 0] = np.maximum(D[..., 0], 1e-3); D[..., -1] = np.maximum(D[..., -1], 1e-3); I = D < 0
    s = np.zeros(tuple(k - 1 for k in n) + (3,), 'f4'); c = np.zeros(s.shape[:3], 'i4'); sl = lambda o, ax_: tuple(slice(o[i], n[i] - 1 + o[i]) for i in range(3))
    for a in range(3):
        for u in (0, 1):
            for v in (0, 1):
                o0 = [0, 0, 0]; b1, b2 = [i for i in range(3) if i != a]; o0[b1], o0[b2] = u, v; o1 = list(o0); o1[a] = 1; d0, d1 = D[sl(o0, a)], D[sl(o1, a)]; x = I[sl(o0, a)] != I[sl(o1, a)]; t = np.where(x, d0 / np.where(x, d0 - d1, 1), 0); q = np.zeros(s.shape, 'f4'); q[..., b1], q[..., b2], q[..., a] = u, v, t; s += q * x[..., None]; c += x
    ok = c > 0; idx = np.full(c.shape, -1); idx[ok] = np.arange(ok.sum()); V = (np.argwhere(ok) + s[ok] / c[ok][:, None]) * h + A_(*lo); F = []
    for a in range(3):
        b1, b2 = (a + 1) % 3, (a + 2) % 3; e0 = [slice(None)] * 3; e1 = [slice(None)] * 3; e0[a], e1[a] = slice(0, -1), slice(1, None); x = I[tuple(e0)] != I[tuple(e1)]; E = np.argwhere(x); E = E[(E[:, b1] > 0) & (E[:, b2] > 0) & (E[:, b1] < n[b1] - 1) & (E[:, b2] < n[b2] - 1)]; q = []
        for u, v in ((1, 1), (0, 1), (0, 0), (1, 0)): e = E.copy(); e[:, b1] -= u; e[:, b2] -= v; q.append(idx[tuple(e.T)])
        q = np.stack(q, 1); inv = ~I[tuple(E.T)]; q[inv] = q[inv][:, ::-1]; F.append(q)
    return V, np.concatenate(F)

def squelette(fem=False):
    e, h = (.150, .092) if fem else (.176, .088); d = np.array((np.cos(np.radians(52)), 0, -np.sin(np.radians(52)))); J = dict(hanche=(0, 0, .97), buste=(0, 0, 1.47), tete=(0, -.02, 1.70))
    for i, s in ((0, 1), (1, -1)): m = np.array((s, 1, 1)); E = np.array((s * e, .012, 1.452)); C = E + d * m * .285; J.update({f'hanche{i}': (s * h, 0, .945), f'genou{i}': (s * (h + .012), -.008, .52), f'pied{i}': (s * (h + .02), .018, .105), f'epaule{i}': tuple(E), f'coude{i}': tuple(C), f'main{i}': tuple(C + d * m * .255 + np.array((0, -.03, 0)))})
    return {k: np.array(v, float) for k, v in J.items()}
def corps(P, J, fem):                                                  # peau, sans la tête
    F = 1.0 if fem else 0.0; m = 1 - .12 * F; X = P.copy(); X[..., 0] = np.abs(X[..., 0]); j = lambda k: J[k + '0']
    d = ell(P, (0, .004, 1.29), (.158 * m, .112 * m, .21)); d = su(d, ell(P, (0, -.002, 1.10), (.140 - .018 * F, .098 - .008 * F, .17)), .06); d = su(d, ell(P, (0, .006, .965), (.158 + .016 * F, .112, .125)), .06); d = su(d, ell(X, (.072, .055, .925), (.088, .083, .092)), .05)
    d = su(d, ell(X, (.074, -.075, 1.335) if not fem else (.072, -.092, 1.305), (.088, .040, .070) if not fem else (.066, .058, .066)), .04); d = su(d, cone(X, (.02, .022, 1.525), (j('epaule')[0] - .02, .014, 1.468), .046, .050), .05); d = su(d, cone(P, (0, .012, 1.47), (0, .004, 1.61), .060 - .010 * F, .054 - .010 * F), .035)
    e, c, w = j('epaule'), j('coude'), j('main'); u = (c - e) / np.linalg.norm(c - e); v = (w - c) / np.linalg.norm(w - c); d = su(d, ell(X, e + u * .02, (.053 * m, .052 * m, .062)), .045); a = cone(X, e, c, .043 * m, .034 * m); a = su(a, ell(X, e + u * .15 + np.array((0, -.013, 0)), (.036 * m, .036 * m, .070)), .03); a = su(a, cone(X, c, c + v * .10, .034 * m, .037 * m), .02); a = su(a, cone(X, c + v * .10, w, .037 * m, .0235 * m), .03)
    n = np.array((0, -1.0, 0)); lat = np.cross(v, n); lat /= np.linalg.norm(lat); lat *= np.sign(-lat[1] - 1e-9) or 1; p = w + v * .045; T_ = np.stack([v, n - v * (n @ v), lat]); T_[1] /= np.linalg.norm(T_[1]); T_[2] = np.cross(T_[0], T_[1]); Q = (X - p) @ T_.T.astype('f4')
    a = su(a, ell(Q, (0, 0, 0), (.050, .036, .0155)), .02)
    for k, (y, l) in enumerate(((.027, .066), (.009, .076), (-.009, .070), (-.026, .055))): q0 = (.040, y, 0); q1 = (.040 + l * .5, y * 1.12, -.006 if 1 else 0); q2 = (.040 + l * .92, y * 1.15, -.022); f = np.minimum(cone(Q, q0, q1, .0092, .0085), cone(Q, q1, q2, .0085, .0068)); a = su(a, f, .007)
    a = su(a, np.minimum(cone(Q, (-.020, .030, -.004), (.018, .054, -.012), .013, .0105), cone(Q, (.018, .054, -.012), (.046, .060, -.018), .0105, .008)), .012); d = su(d, a, .03)
    h, g, p = j('hanche'), j('genou'), j('pied'); l = cone(X, h + np.array((0, .004, -.02)), g, .090 + .004 * F, .054 - .003 * F); l = su(l, ell(X, h * .55 + g * .45 + np.array((0, -.022, 0)), (.066, .058, .15)), .04); l = su(l, ell(X, g + np.array((0, -.022, .006)), (.036, .030, .042)), .03); l = su(l, cone(X, g, p, .050 - .004 * F, .035 - .003 * F), .03); l = su(l, ell(X, g * .68 + p * .32 + np.array((0, .030, 0)), (.047, .044, .105)), .04)
    f = cone(X, p + np.array((0, .030, -.065)), p + np.array((.006, -.10, -.082)), .034, .030); f = su(f, ell(X, p + np.array((.006, -.115, -.084)), (.044, .062, .022)), .03); f = np.maximum(su(f, cone(X, p, p + np.array((0, -.03, -.05)), .036, .036), .04), .0 - P[..., 2]); return su(d, su(l, f, .03), .045)
def tete(P, fem):
    F = 1.0 if fem else 0.0; X = P.copy(); X[..., 0] = np.abs(X[..., 0]); d = ell(P, (0, .012, 1.735), (.076 - .003 * F, .096 - .004 * F, .088)); d = su(d, ell(P, (0, -.028, 1.676), (.058 - .003 * F, .067, .084)), .035); d = su(d, cone(X, (.043 - .004 * F, .002, 1.645), (.010, -.070, 1.600 + .004 * F), .021 - .003 * F, .017), .03); d = su(d, ell(X, (.040, -.062, 1.676), (.020, .017, .015)), .03)
    d = su(d, cone(X, (.012, -.088, 1.7125), (.050, -.068, 1.713), .0085 - .003 * F, .0075), .014); d = ss(d, ell(X, (.0315, -.103, 1.6955), (.0185, .016, .0115)), .012); d = su(d, np.minimum(cone(P, (0, -.088, 1.704), (0, -.112, 1.666), .0065, .0100 - .0015 * F), 1), .012); d = su(d, ell(X, (.0105, -.101, 1.662), (.0085, .011, .0075)), .006)
    d = su(d, ell(P, (0, -.0885, 1.6385), (.0205, .0085, .0046)), .006); d = su(d, ell(P, (0, -.0860, 1.6285), (.0175, .0092, .0054)), .006); d = ss(d, ell(P, (0, -.099, 1.6335), (.021, .008, .0010)), .003)
    d = su(d, ell(P, (0, -.076, 1.599), (.018, .014, .013)), .02); y = ell(X, (.0315, -.0770, 1.6950), (.0145, .0145, .0145)); d = su(d, np.maximum(y, .0040 - np.abs(P[..., 2] - 1.6953) - .13 * np.maximum(0, np.abs(X[..., 0] - .0315) - .004)), .003)
    Q = X.copy(); Q[..., 1] += (P[..., 2] - 1.685) * -.25; o = ell(Q, (.0775, .014, 1.686), (.0085, .0195, .0315)); o = ss(o, ell(Q, (.086, .009, 1.688), (.0055, .011, .020)), .006); return su(d, o, .008)
def plis(P, a, k=1.0): x, y, z = P[..., 0], P[..., 1], P[..., 2]; w = np.sin(x * 21 + z * 13) * 1.3 + np.sin(y * 27 - z * 9 + 1) * 1.1; return a * (np.sin(z * 58 * k + 2.2 * w) * .5 + np.sin(z * 31 * k + x * 40 - 1.7 * w + 2) * .5) ** 1
OS = ['bassin', 'buste', 'tete'] + [n + s for s in '01' for n in ('cuisse', 'mollet', 'pied', 'bras', 'avant_bras')]
def segments(J):
    d = dict(bassin=(J['hanche'] - (0, 0, .06), J['hanche'] + (0, 0, .06), .12), buste=(J['hanche'] + (0, 0, .20), J['buste'] - (0, 0, .03), .13), tete=((0, 0, 1.60), (0, -.01, 1.80), .07))
    for i in '01': w = J['main' + i]; c = J['coude' + i]; p = J['pied' + i]; d.update({'cuisse' + i: (J['hanche' + i] - (0, 0, .06), J['genou' + i], .07), 'mollet' + i: (J['genou' + i], p + (0, 0, .03), .045), 'pied' + i: (p - (0, 0, .03), p + (0, -.1, -.08), .04), 'bras' + i: (J['epaule' + i], c, .045), 'avant_bras' + i: (c, w + (w - c) * .6, .035)})
    return d
def poids(V, J):
    sg = segments(J); D = np.stack([cone(V, *sg[o][:2], sg[o][2], sg[o][2]) for o in OS], 1); x = V[:, 0]
    for k, o in enumerate(OS):
        if o[-1] in '01': s = 1 if o[-1] == '0' else -1; D[:, k] += np.maximum(0, -s * x) * 3
    W = np.exp(-(D - D.min(1, keepdims=True)) / .020); t = np.sort(W, 1)[:, -4][:, None]; W = np.where(W >= t, W, 0); return (W / W.sum(1, keepdims=True)).astype('f4')
def repere(z, dv): z = np.array(z, float); z /= np.linalg.norm(z); y = -np.array(dv, float); y -= z * y.dot(z); y /= np.linalg.norm(y); return np.c_[np.cross(y, z), y, z]
def reperes(J, face, regard=None, axe_tete=(0, 0, 1), axe_pied=(0, 0, 1), dir_pied=None):
    """origine + repère (colonnes, z étiré selon la longueur) de chaque os pour une posture. Même calcul que dans Unreal."""
    face = np.array(face, float); b = J['buste'] - J['hanche']; R = repere(b, face); t = np.array(axe_tete, float); t /= np.linalg.norm(t); o = {}; Lb = np.linalg.norm(b)
    o['buste'] = (J['hanche'], R, Lb); o['bassin'] = (J['hanche'], repere(b / Lb * .45 + np.array(J.get('axe_bassin', (0, 0, 1))) * .55 if 'axe_bassin' in J else b, face), Lb); o['tete'] = (J['tete'] - t * .1, repere(t, face if regard is None else regard), .1); dp = dir_pied if dir_pied is not None else (face, face)
    for i in '01': h, g, p, e, c, m = (J[k + i] for k in ('hanche', 'genou', 'pied', 'epaule', 'coude', 'main')); o['cuisse' + i] = (h, repere(g - h, face), np.linalg.norm(g - h)); o['mollet' + i] = (g, repere(p - g, face), np.linalg.norm(p - g)); o['pied' + i] = (p, repere(axe_pied, dp[int(i)]), .1); ar = J.get('arriere_bras', -face); o['bras' + i] = (e, repere(c - e, face), np.linalg.norm(c - e)); o['avant_bras' + i] = (c, repere(m - c, face), np.linalg.norm(m - c))
    return o
def complete(J, face):                                                 # hanches et épaules déduites du buste
    J = {k: np.array(v, float) for k, v in J.items()}; b = J['buste'] - J['hanche']; R = repere(b, face)
    for i, s in ((0, 1), (1, -1)): J.setdefault(f'hanche{i}', J['hanche'] + R[:, 0] * s * .088 - R[:, 2] * .025); J.setdefault(f'epaule{i}', J['buste'] + R[:, 0] * s * .183 - R[:, 2] * .018)
    return J
def pose(V, W, r0, r1):
    o = np.zeros_like(V, float)
    for k, n in enumerate(OS): a, A, l = r0[n]; b, B, m = r1[n]; w = W[:, k:k + 1]; i = w[:, 0] > 0; L = (V[i] - a) @ A; L[:, 2] *= m / l if n not in ('tete',) and n[:4] != 'pied' else 1; o[i] += w[i] * (L @ B.T + b)
    return o

CACHE = {}
def habille(fem, tenue, fin=False):
    """tenue : dict haut (tshirt/debardeur/None), bas (jean/short/bikini/maillot), tete (casquette/cheveux/long), pieds (chaussure/None) -> [(rôle, V, F, W)] en pose de repos"""
    cle = (fem, tuple(sorted(tenue.items())), fin)
    if cle in CACHE: return CACHE[cle]
    J = squelette(fem); hb, hh = (.0085, .0040) if fin else (.0135, .0062); B = lambda P: corps(P, J, fem); out = []; z = lambda P: P[..., 2]; X = lambda P: np.abs(P[..., 0]); e, c = J['epaule0'], J['coude0']; ub = (c - e) / np.linalg.norm(c - e); 
    def tb(P): q = np.stack([X(P), P[..., 1], z(P)], -1) - e; t = q @ ub; return np.where(np.sqrt(((q - t[..., None] * ub) ** 2).sum(-1)) < .125, t, 0)       # position le long du bras
    haut, bas = tenue.get('haut'), tenue.get('bas', 'jean'); L_ = {}
    if haut == 'tshirt': L_['haut'] = (lambda P: np.maximum.reduce([B(P) - (.010 + .030 * np.clip((1.36 - z(P)) / .4, 0, 1) * (X(P) < .25) + .010 * np.clip(tb(P) / .19, 0, 1)) - plis(P, .0050), .905 - z(P), tb(P) - .19, z(P) - 1.532 - .15 * P[..., 1]]), (-.45, -.24, .86), (.45, .24, 1.60))
    if haut == 'debardeur': L_['haut'] = (lambda P: np.maximum.reduce([B(P) - (.008 + .016 * np.clip((1.36 - z(P)) / .4, 0, 1)) - plis(P, .003), .92 - z(P), X(P) - e[0] + .005 - .2 * np.maximum(0, 1.36 - z(P)), z(P) - 1.50 - .3 * P[..., 1]]), (-.26, -.24, .86), (.26, .24, 1.60))
    if bas == 'jean': L_['bas'] = (lambda P: np.maximum.reduce([B(P) - (.010 + .018 * np.clip((.95 - z(P)) / .5, 0, 1) + .002 * np.clip((.28 - z(P)) / .2, 0, 1)) - plis(P, .0045 + .004 * np.clip((.35 - z(P)) / .3, 0, 1)), z(P) - 1.03, .055 - z(P), -.10 * (z(P) < .16) * 1.0 + .0 - P[..., 1] - .075 * (z(P) < .16) if 0 else -1 + 0 * z(P)]), (-.26, -.24, .02), (.26, .24, 1.08))
    if bas == 'short': L_['bas'] = (lambda P: np.maximum.reduce([B(P) - (.009 + .030 * np.clip((.92 - z(P)) / .4, 0, 1)) - plis(P, .004), z(P) - 1.02, .555 - z(P)]), (-.27, -.24, .50), (.27, .24, 1.08))
    if bas == 'maillot': L_['bas'] = (lambda P: np.maximum.reduce([B(P) - (.006 + .016 * np.clip((.95 - z(P)) / .25, 0, 1)) - plis(P, .003), z(P) - 1.00, .70 - z(P)]), (-.26, -.24, .66), (.26, .24, 1.05))
    if bas == 'bikini':
        L_['bas'] = (lambda P: np.maximum.reduce([B(P) - .0045, z(P) - 1.00, .875 + .75 * X(P) - z(P)]), (-.26, -.24, .82), (.26, .24, 1.05)); L_['haut'] = (lambda P: np.maximum.reduce([B(P) - .0045, np.minimum(np.abs(z(P) - 1.265) - .016, np.maximum(np.abs(z(P) - 1.30 - .0) - .052, P[..., 1] + .055)), X(P) - .19]), (-.22, -.24, 1.20), (.22, .24, 1.40))
    fp = (lambda P: corps(P, J, fem)); vet = []
    for role, (f, lo, hi) in L_.items(): V, F = reseau(f, lo, hi, hb * .9); out.append((role, V, F)); vet.append(lambda P, f=f, lo=lo, hi=hi: np.where(((P > A_(*lo)) & (P < A_(*hi))).all(-1), f(P), 1.0))
    ch = tenue.get('pieds') == 'chaussure'; p = J['pied0']
    if ch:
        def pied(P): Q = np.stack([X(P) - p[0], P[..., 1] - p[1], z(P)], -1); a = cone(Q, (0, .045, .052), (.004, -.120, .040), .040, .037); a = su(a, ell(Q, (.004, -.105, .036), (.050, .072, .036)), .03); a = su(a, cone(Q, (0, .010, .06), (0, .018, .118), .044, .046), .04); a = ss(a, cone(Q, (0, .014, .10), (0, .022, .2), .036, .044), .008); return a
        out.append(('chaussure', *reseau(lambda P: np.maximum(pied(P) - .003 + .0022 * (np.abs(((-P[..., 1] + p[1]) * 60) % 1 - .5) < .22) * (z(P) > .07) * (X(P) > p[0] - .02) * (X(P) < p[0] + .025), .024 - z(P)), (-.20, -.24, 0), (.20, .14, .15), .0062))); out.append(('semelle', *reseau(lambda P: np.maximum(pied(P) - .010 - .003 * (z(P) < .012), np.maximum(z(P) - .030, .001 - z(P))), (-.21, -.25, -.01), (.21, .15, .05), .0065))); vet.append(lambda P: np.where(z(P) < .10, pied(P), 1.0))
    w = J['main0']; uw = (w - c) / np.linalg.norm(w - c); poing = lambda P: (np.stack([X(P), P[..., 1], z(P)], -1) - w) @ uw                              # main : maillage plus fin, à partir du poignet
    T = lambda P: su(tete(P, fem), corps(P, J, fem), .03); V, F = reseau(lambda P: np.maximum.reduce([np.where(z(P) > 1.44, T(P), B(P)), z(P) - 1.565, np.where((X(P) > .36) & (z(P) > .6), poing(P) - .012, -1)]), (-.72, -.26, -.01), (.72, .22, 1.60), hb)
    for sg in (-1, 1): m0 = w * (sg, 1, 1); q = m0 + uw * (sg, 1, 1) * .08; V_, F_ = reseau(lambda P: np.maximum(B(P), -.004 - poing(P)), q - .115, q + .115, .0042 if fin else .0056); out.append(('peau', V_, F_))
    cache = np.zeros(len(V), bool)
    for f in vet: cache |= f(V[:, None, :].astype('f4'))[:, 0] < -.0085      # peau cachée par les vêtements
    F = F[~cache[F].all(1)]; out.append(('peau', V, F)); cr = lambda P, k: ell(P, (0, .012, 1.735), (.076 + k, .096 + k, .088 + k))
    V, F = reseau(lambda P: np.maximum(su(tete(P, fem), corps(P, J, fem), .03), 1.555 - z(P)), (-.11, -.14, 1.54), (.11, .13, 1.85), hh); lev = np.minimum(ell(V, (0, -.0885, 1.6385), (.0205, .0085, .0046)), ell(V, (0, -.0860, 1.6285), (.0175, .0092, .0054))) < .0012; lf = lev[F].all(1) & (V[F][:, :, 1].mean(1) < -.09); out.append(('peau', V, F[~lf])); out.append(('levres', V, F[lf]))
    u, v = np.meshgrid(np.linspace(0, np.pi, 13), np.linspace(0, 2 * np.pi, 21)); sph = np.stack([np.sin(u) * np.cos(v), -np.cos(u), np.sin(u) * np.sin(v)], -1).reshape(-1, 3); q = [(i * 13 + j, (i + 1) * 13 + j, (i + 1) * 13 + j + 1, i * 13 + j + 1) for i in range(20) for j in range(12)]; q = np.array(q)
    for s in (-1, 1): V = sph * .0132 + (s * .0315, -.0772, 1.6952); ir = np.array([(k % 12) < 2 for k in range(240)]); out += [('oeil', V, q[~ir]), ('iris', V, q[ir])]
    sc = lambda P: cone(np.stack([X(P), P[..., 1], z(P) * 1.0], -1), (.014, -.0965, 1.7165), (.049, -.0770, 1.7185), .0034, .0022); out.append(('cheveux', *reseau(sc, (-.06, -.11, 1.70), (.06, -.06, 1.735), .0026))); t = tenue.get('tete', 'cheveux'); st = lambda P: .0035 * np.sin(P[..., 0] * 260 + 4 * np.sin(z(P) * 60)) * np.sin(P[..., 1] * 90 + P[..., 0] * 70)
    ras = lambda P: np.maximum(cr(P, .009) + st(P), 1.700 - .80 * P[..., 1] + .010 * np.sin(P[..., 0] * 90) - z(P))
    if t == 'long': g = lambda P: np.minimum(ras(P), np.maximum(su(cr(P, .013), ell(P, (0, .062, 1.61), (.088, .050, .150)), .04) + st(P), np.maximum(-P[..., 1] - .004 + .25 * np.maximum(0, 1.72 - z(P)) * 0, z(P) - 1.85))); out.append(('cheveux', *reseau(g, (-.13, -.14, 1.42), (.13, .16, 1.86), .0062)))
    else: out.append(('cheveux', *reseau((lambda P: np.maximum(ras(P), z(P) - 1.765)) if t in ('casquette', 'chapeau') else ras, (-.12, -.13, 1.60), (.12, .14, 1.87), .0058)))
    if t == 'casquette': out.append(('coiffe', *reseau(lambda P: np.maximum(cr(P, .0135) - .0015 * (np.abs(np.sin(np.arctan2(P[..., 1], P[..., 0]) * 3)) < .06), 1.742 + .10 * P[..., 1] - z(P)), (-.12, -.13, 1.70), (.12, .14, 1.86), .0058))); out.append(('coiffe', *reseau(lambda P: np.maximum(ell(P, (0, -.095, 1.748), (.076, .092, .5)), np.maximum(np.abs(z(P) - 1.752 + 3.2 * P[..., 0] ** 2 - .10 * (P[..., 1] + .09)) - .0036, P[..., 1] + .06)), (-.10, -.20, 1.70), (.10, -.03, 1.78), .0036)))
    if t == 'chapeau': out.append(('coiffe', *reseau(lambda P: np.minimum(np.maximum(cr(P, .016), 1.745 - z(P)), np.maximum(ell(P, (0, .0, 1.75), (.165, .175, .5)), np.abs(z(P) - 1.752 + 1.6 * P[..., 0] ** 2) - .0035)), (-.18, -.19, 1.68), (.18, .19, 1.87), .0065)))
    CACHE[cle] = []
    for r, V, F in out:                                                 # sans sommets inutiles
        if len(F): u, i = np.unique(F, return_inverse=True); V = V[u].astype(float); CACHE[cle].append((r, V, i.reshape(F.shape), poids(V, J)))
    return CACHE[cle]
REPOS = {f: reperes(squelette(f), (0, -1, 0)) for f in (False, True)}
if __name__ == '__main__':
    import sys, time; t = time.time(); H = habille(False, dict(haut='tshirt', bas='jean', pieds='chaussure', tete='casquette'), True); print([(r, len(V), len(F)) for r, V, F, W in H], round(time.time() - t, 1))
