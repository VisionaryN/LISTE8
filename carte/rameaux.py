# Exécuté par construire_modeles.py : les arbres proches du spot reçoivent de vrais rameaux scannés, posés un à un sur leur charpente.
TILT = {'pin': (.12, .55, 1.0), 'feuillu': (.25, .85, 1.5)}
def penche(nom, src, a, ech):                                          # variante inclinée vers +x d'un rameau
    d = np.load(f'{ICI}/scans/{src}.npz'); v = d['v'] * ech; v = v @ np.array(((math.cos(a), 0, -math.sin(a)), (0, 1, 0), (math.sin(a), 0, math.cos(a))))
    for k, m in enumerate(d['mats']):
        s = d['m'] == k; t = d['f'][s]
        if len(t): u, i = np.unique(t, return_inverse=True); q = tri('A:' + nom, str(m), v[u].tolist(), i.reshape(-1, 3).tolist(), uv=None) if False else tri('A:' + nom, str(m), v[t].reshape(-1, 3).tolist(), np.arange(len(t) * 3).reshape(-1, 3).tolist(), uv=d['uv'][s].reshape(-1, 2).tolist())
for ess in TILT:
    for j, a in enumerate(TILT[ess]):
        for k in range(2): [M.pop(q) for q in list(M) if q[0] == f'A:rameau_{ess}_{k}'] if j == 0 else None; penche(f'rameau_{ess}_{j}{k}', f'rameau_{ess}_{k}', a, (1.45 if ess == 'pin' else 1.15) if k == 0 else (1.5 if ess == 'pin' else 1.35))
for i in range(2):                                                     # charpente d'arbre feuillu
    r = random.Random(70 + i); ob = f'A:arbre_{i}'; tube(ob, 'ecorce', [(0, 0, 0), (.1, 0, 1.2), (0, .1, 2.4)], [.19, .15, .12], 9); LB = []
    for k in range(6): a = k * 1.047 + r.uniform(-.3, .3); l = r.uniform(.8, 1.5); e = (math.cos(a) * l, math.sin(a) * l, 3.7 + r.uniform(-.5, 1.0)); tube(ob, 'ecorce', [(0, .1, 2.2), tuple(v * .55 + q for v, q in zip(e, (0, .05, 1.3))), e], [.09, .06, .025], 6); LB.append((e, 1.05, .85))
    LB.append(((0, 0, 5.1), 1.15, .9)); LOBES[ob] = LB
    for e, rx, rz in LB: boule(ob, 'haie', e, rx * .72, rz * .72, r, 10, 6)
PRES = LineString([(T.ESP_MER[0]), *T.ESP_MER, T.ESP_MER[-1]]).buffer(95); r = random.Random(5)
for i in range(2):                                                     # feuillus proches -> arbres détaillés
    L_ = INST.get(f'feuillu_{i}', []); INST[f'feuillu_{i}'] = [q for q in L_ if not PRES.contains(Point(q[:2]))]; [INST[f'arbre_{(i + n) % 2}'].append((x, y, z, ro, e * .95, ez * .95)) for n, (x, y, z, ro, e, ez) in enumerate(q for q in L_ if PRES.contains(Point(q[:2])))]
def garnit(nom, ess, dens):
    for x, y, z, ro, e, ez in list(INST.get(nom, [])):
        loin = PRES.distance(Point(x, y)); d_ = dens if loin < 1 else dens * .45; co, si = math.cos(ro), math.sin(ro)
        for c, rx, rz in LOBES['A:' + nom]:
            for _ in range(max(3, int(d_ * r.uniform(.85, 1.15)))):
                a = r.uniform(0, 6.2832); q = math.sqrt(r.random()); h_ = math.sqrt(1 - q * q * .96); s_ = 1 if (ess == 'pin' or r.random() < .72) else -.6; lx, ly, lz = c[0] + rx * q * math.cos(a) * .86, c[1] + rx * q * math.sin(a) * .86, c[2] + rz * h_ * s_ * .55 - (.55 if ess == 'pin' else .35)
                j = 0 if q < .45 else 1 if q < .8 else 2; j = 2 if s_ < 0 else j; inst(f'rameau_{ess}_{j}{r.randrange(2)}', x + (lx * co - ly * si) * e, y + (lx * si + ly * co) * e, z + lz * ez, a + ro + r.uniform(-.5, .5), e * r.uniform(.8, 1.2) * (1.0 if loin < 1 else 1.5))
for i in range(3): garnit(f'pin_{i}', 'pin', 44)
for i in range(2): garnit(f'arbre_{i}', 'feuillu', 22)
d = np.load(ICI + '/scans/rameau_feuillu_1.npz')                       # haies et boules taillées : la même plante, en réduction
for ob, L_ in (('A:buis', [(0, 0, -.02, .95, 0), (.06, .05, 0, .8, 2.1), (-.05, -.04, 0, .85, 4.0)]), ('A:boule_buis', [(math.cos(k * 2.4) * .36, math.sin(k * 2.4) * .36, .02 + .30 * (k % 3) * .6, .95, k * 2.4) for k in range(9)] + [(0, 0, .45, 1.0, 1)])):
    [M.pop(q) for q in list(M) if q[0] == ob and q[1] != 'haie']
    for x, y, z, e, a in L_:
        v = d['v'] * e @ np.array(((math.cos(a), math.sin(a), 0), (-math.sin(a), math.cos(a), 0), (0, 0, 1))) + (x, y, z)
        for k, m in enumerate(d['mats']): t = d['f'][d['m'] == k]; len(t) and tri(ob, str(m), v[t].reshape(-1, 3).tolist(), np.arange(len(t) * 3).reshape(-1, 3).tolist(), uv=d['uv'][d['m'] == k].reshape(-1, 2).tolist())
print('rameaux posés :', sum(len(v) for k, v in INST.items() if k.startswith('rameau')))
