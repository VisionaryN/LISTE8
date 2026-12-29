"""Da Caterina, Le Baobab, le kiosque à journaux et la petite terrasse de l'est, pièce par pièce. Relevé sur les photos à 360° de septembre 2019, des photos plus anciennes et l'aérienne de 2012.
exec() dans l'espace de noms de scene_fontaine.py après descentes.py, puis restaurants()."""
class Lot(dict):                                                       # un tas de géométrie par matière
    def __missing__(s, k): s[k] = Tas(); return s[k]
    def pose(s, g, p, rot=0, e=1, ch=None):
        c, q = math.cos(rot) * e, math.sin(rot) * e
        for m, t in g.items(): s[(ch or {}).get(m, m)].add([(p[0] + x * c - y * q, p[1] + x * q + y * c, p[2] + z * e) for x, y, z in t.V], t.F)
    def finir(s, pre, lisses=()): [t.obj(pre + '_' + m, MX[m], lisse=m in lisses) for m, t in s.items()]
class Rep:                                                             # repère s (le long), t (vers l'extérieur), z
    def __init__(r, a, b, dehors): r.a = Vector(a); d = Vector(b) - r.a; r.L = d.length; r.u = d.normalized(); n = Vector((r.u.y, -r.u.x)); r.n = n if n.dot(Vector(dehors)) > 0 else -n
    def __call__(r, s, t, z=0): return (r.a.x + r.u.x * s + r.n.x * t, r.a.y + r.u.y * s + r.n.y * t, ZE + z)
    def rot(r): return math.atan2(r.u.y, r.u.x)
    def bte(r, T_, s0, s1, t0, t1, z0, z1): T_.boite(r((s0 + s1) / 2, (t0 + t1) / 2)[:2], r.u, abs(s1 - s0), abs(t1 - t0), ZE + z0, ZE + z1)
    def quad(r, T_, *q): T_.add([r(*p) for p in q], [tuple(range(len(q)))])
def toile(nom, c, tr=.32):                                             # toile tendue : le soleil passe un peu au travers
    s = Mat(nom); f = s.bruit(3.2, 5, .6); w = s.bruit((160, 160, 160), 2); cc = s.mix(s.op('MULTIPLY', s.pente(f, .42, .70), .30), c, tuple(x * .70 for x in c)); s.relief(w, .0008); s.fin(cc, .85, Specular_IOR_Level=.2)
    o = next(n for n in s.t.nodes if n.type == 'OUTPUT_MATERIAL'); t, m = s.n('ShaderNodeBsdfTranslucent'), s.n('ShaderNodeMixShader'); s.l(cc, t.inputs[0]); m.inputs[0].default_value = tr; s.l(s.b.outputs[0], m.inputs[1]); s.l(t.outputs[0], m.inputs[2]); s.l(m.outputs[0], o.inputs[0]); return s.m
def mat_restos():
    for k, c in dict(t_vert=(.012, .105, .060), t_pomme=(.330, .500, .120), t_gris=(.105, .150, .120), t_menthe=(.640, .710, .560), t_orange=(.720, .205, .030), t_creme=(.740, .690, .590), t_blanc=(.780, .770, .740), t_lavande=(.340, .340, .430), t_rouge=(.420, .028, .030)).items(): MX[k] = toile('F_toile_' + k[2:], c)
    for k, c, r in (('r_blanc', (.74, .73, .69), .55), ('r_beige', (.46, .385, .285), .55), ('r_brun', (.105, .036, .028), .45), ('r_vert', (.010, .080, .045), .38), ('r_bois', (.235, .120, .058), .42), ('r_terre', (.430, .165, .085), .8), ('r_turq', (.030, .290, .300), .35), ('r_ardoise', (.095, .135, .185), .5), ('r_osier', (.052, .034, .024), .75), ('r_rouge', (.40, .022, .020), .4), ('r_bleu', (.030, .085, .330), .4), ('r_papier', (.70, .67, .58), .7), ('r_jaune', (.68, .43, .040), .6), ('r_marron', (.120, .066, .042), .7), ('r_gris', (.200, .205, .210), .6), ('r_encre', (.020, .020, .022), .7)): MX[k] = simple('F_resto_' + k[2:], c, r)
    MX['r_dore'] = metal('F_resto_dore', (.50, .345, .165), .36, .8); s = Mat('F_resto_vitre'); g = s.bruit((.9, .9, .5), 4, .55, .6); c = s.mix(s.pente(g, .40, .66), (.012, .030, .032), (.060, .105, .105)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((2.6, 2.6, 1.1), 3), .56, .66), .45), c, (.20, .165, .11)); MX['r_vitre'] = s.fin(c, .07, Specular_IOR_Level=.75)
# ---------- le mobilier, une fois pour toutes : posé à l'origine
def gabarits():
    G = {}
    def parasol(r, h, nb=8, tombe=.17):
        g = Lot(); t = g['toile']; A = [(k + .5) * 6.2832 / nb for k in range(nb)]; zt = h + r * .27; P = [(math.cos(a) * r, math.sin(a) * r) for a in A]
        for k in range(nb):
            p, q = P[k], P[(k + 1) % nb]; m = ((p[0] + q[0]) / 2 * .60, (p[1] + q[1]) / 2 * .60, h + (zt - h) * .345); t.add([(0, 0, zt), (*p, h), (*q, h), m], [(0, 1, 3), (0, 3, 2), (3, 1, 2)]); n = 12
            bas = [(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, h - tombe * (.58 + .42 * math.sin(math.pi * (i % 4) / 4))) for i in range(n + 1)]; t.add([(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, h) for i in range(n + 1)] + bas, [(i, n + 1 + i, n + 2 + i, i + 1) for i in range(n)])
            g['inox'].tube([(0, 0, zt - .05), (p[0] * .98, p[1] * .98, h + .0)], .008, 4, bout=False)
        g['inox'].tube([(0, 0, 0), (0, 0, zt + .08)], .024, 8); g['r_gris'].boite((0, 0), (1, 0), .46, .46, 0, .075); return g
    G['parasol'] = parasol(1.42, 2.28); G['parasol_vert'] = parasol(1.27, 2.20, tombe=.20)
    g = Lot(); m = g['r_encre']                                          # chaise de bistrot en métal noir
    for x in (-.17, .17): m.tube([(x, .19, 0), (x * .94, .17, .45)], .011, 5); m.tube([(x * 1.05, -.23, 0), (x, -.17, .45), (x * .92, -.22, .84)], .011, 5)
    m.tube([(.156, -.22, .84), (.08, -.235, .885), (-.08, -.235, .885), (-.156, -.22, .84)], .011, 5); m.boite((0, 0), (1, 0), .39, .39, .445, .463); [m.tube([(x, -.175, .47), (x, -.228, .87)], .006, 4) for x in (-.08, 0, .08)]; G['chaise'] = g
    g = Lot(); m = g['r_vert']                                           # fauteuil de jardin en plastique vert
    m.add([(-.23, .23, .43), (.23, .23, .43), (.21, -.18, .40), (-.21, -.18, .40), (-.23, .23, .40), (.23, .23, .40), (.21, -.18, .37), (-.21, -.18, .37)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    for x in (-.255, .255): m.tube([(x * 1.06, .25, 0), (x, .20, .62), (x, -.05, .645), (x * .92, -.24, .62)], [.019, .021, .024, .022], 6, .8); m.tube([(x * 1.02, -.32, 0), (x * .92, -.22, .42), (x * .80, -.31, .82)], [.018, .022, .018], 6)
    m.tube([(-.204, -.31, .82), (-.1, -.335, .885), (.1, -.335, .885), (.204, -.31, .82)], .021, 6)
    for x in (-.135, -.0675, 0, .0675, .135): m.boite((x, -.268), (1, 0), .042, .012, .40, .87); m.V[-8:] = [(a, b + (-.055 if c > .6 else .055), c) for a, b, c in m.V[-8:]]
    G['fauteuil'] = g; g = Lot(); m = g['r_osier']                       # fauteuil d'osier du Baobab
    m.boite((0, .02), (1, 0), .54, .52, .20, .43); m.boite((0, -.25), (1, 0), .56, .07, .18, .80); [m.boite((x, .0), (0, 1), .54, .075, .18, .62) for x in (-.265, .265)]; [m.boite((x, y), (1, 0), .05, .05, 0, .20) for x in (-.24, .24) for y in (-.24, .24)]; g['t_creme'].boite((0, .03), (1, 0), .44, .46, .43, .485); G['osier'] = g
    g = Lot(); g['r_bois'].tourne((0, 0), [(.001, .755), (.34, .755), (.35, .748), (.35, .725), (.001, .72)], 20); g['r_encre'].tube([(0, 0, .02), (0, 0, .73)], .032, 8); g['r_encre'].tourne((0, 0), [(.025, .055), (.20, .02), (.21, 0)], 14); G['table_ronde'] = g
    for nom, mt in (('table_bleue', 'r_ardoise'), ('table_beige', 'r_beige')): g = Lot(); g[mt].boite((0, 0), (1, 0), .72, .72, .715, .745); g['t_orange'].boite((0, 0), (1, 0), .26, .735, .60, .7485); g['r_encre'].tube([(0, 0, .02), (0, 0, .715)], .03, 8); g['r_encre'].boite((0, 0), (1, 1), .56, .06, 0, .03); g['r_encre'].boite((0, 0), (1, -1), .56, .06, 0, .03); G[nom] = g
    g = Lot()                                                            # couvert : verres, cendrier, carte
    for x, y in ((.13, .16), (-.12, -.17)): g['r_papier'].boite((x, y), (1, .2), .17, .12, .757, .760); g['r_vitre'].tourne((x * -1.2, y * .7), [(.026, .85), (.028, .758), (.001, .758)], 8)
    g['r_rouge'].boite((-.02, .02), (1, .4), .07, .07, .757, .79); g['r_papier'].boite((.05, -.03), (1, -.5), .10, .012, .757, .91); G['couvert'] = g
    def bac(lx, ly, h, mt): g = Lot(); t = g[mt]; [t.boite((x, y), u, l, .035, 0, h) for x, y, u, l in ((0, ly / 2, (1, 0), lx), (0, -ly / 2, (1, 0), lx), (lx / 2, 0, (0, 1), ly), (-lx / 2, 0, (0, 1), ly))]; [t.boite((x, y), u, l, .075, h - .07, h) for x, y, u, l in ((0, ly / 2, (1, 0), lx + .07), (0, -ly / 2, (1, 0), lx + .07), (lx / 2, 0, (0, 1), ly + .07), (-lx / 2, 0, (0, 1), ly + .07))]; g['terre_pot'].boite((0, 0), (1, 0), lx - .03, ly - .03, .02, h - .06); return g
    MX['terre_pot'] = simple('F_terre_pot', (.060, .040, .027), .95); G['bac_terre'] = bac(1.05, .42, .46, 'r_terre'); G['bac_vert'] = bac(1.10, .40, .50, 'r_vert'); G['bac_brun'] = bac(1.0, .45, .55, 'r_marron'); G['bac_rouge'] = bac(.95, .38, .42, 'r_rouge')
    def pot(r, h, mt): g = Lot(); g[mt].tourne((0, 0), [(r * .86, h - .05), (r * .90, h), (r * 1.06, h), (r * 1.06, h - .06), (r * .97, h - .07), (r * .70, 0), (.001, 0)], 16); g['terre_pot'].tourne((0, 0), [(.001, h - .05), (r * .88, h - .05)][::-1], 16); return g
    G['pot_terre'] = pot(.24, .42, 'r_terre'); G['pot_turq'] = pot(.15, .26, 'r_turq')
    g = Lot(); [g['r_bois'].tube([(x, 0, 0), (x * .82, .14, 1.28)], .017, 5) for x in (-.33, .33)]; g['r_bois'].tube([(0, .52, 0), (0, .15, 1.2)], .015, 5)   # chevalet ardoise
    g['r_encre'].add([(-.30, .035, .34), (.30, .035, .34), (.27, .125, 1.20), (-.27, .125, 1.20)], [(0, 1, 2, 3)]); g['r_encre'].add([(-.30, .045, .34), (.30, .045, .34), (.27, .135, 1.20), (-.27, .135, 1.20)], [(3, 2, 1, 0)])
    for k in range(7): z = .48 + k * .092; w = .20 - .05 * ((k * 7) % 3); y = .035 + (z - .34) * .1047 - .003; g['r_papier'].add([(-w, y, z), (w * .7, y, z), (w * .7, y + .003, z + .026), (-w, y + .003, z + .026)], [(0, 1, 2, 3)])
    G['chevalet'] = g; return G
def store(L, R, s0, s1, t0, z0, t1, z1, raies, pas=.235, lamb=.25, barre='r_dore', arc=0):
    """Store banne rayé : toile en pente (ou bombée si arc), lambrequin festonné, barre de charge."""
    n = max(2, round((s1 - s0) / pas)); w = (s1 - s0) / n; m = 7 if arc else 3
    pr = [(t0 + (t1 - t0) * math.sin(math.pi / 2 * i / m), z1 + (z0 - z1) * math.cos(math.pi / 2 * i / m)) if arc else (t0 + (t1 - t0) * i / m, z0 + (z1 - z0) * i / m - .035 * math.sin(math.pi * i / m)) for i in range(m + 1)]
    for k in range(n):
        T_ = L[raies[k % len(raies)]]; a, b = s0 + k * w, s0 + (k + 1) * w; T_.add([R(s, t, z) for t, z in pr for s in (a, b)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(m)]); f = [(a + w * i / 5, z1 - lamb * (.62 + .38 * math.sin(math.pi * i / 5))) for i in range(6)]; T_.add([R(a, t1 + .012, z1 - .03), R(b, t1 + .012, z1 - .03)] + [R(s, t1 + .012, z) for s, z in f[::-1]], [tuple(range(8))])
        if raies[k % len(raies)] == 't_menthe' and not arc: q = (a + b) / 2; L['t_orange'].add([R(s, t, z + .003) for t, z in pr for s in (q - .009, q + .009)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(m)])
    if arc:
        for s in (s0, s1): L[raies[0]].add([R(s, t0, z1)] + [R(s, t, z) for t, z in pr], [tuple(range(m + 2))])
    R.bte(L[barre], s0 - .02, s1 + .02, t1 - .035, t1 + .008, z1 - .045, z1 + .02)
def fronton(L, R, s0, s1, t, z0, z1, mt, ep=.10, creux=.28, ray=.28, pil=.35):
    """Bandeau dont le bas est découpé d'un arc plat par travée."""
    a, b = s0 + pil / 2, s1 - pil / 2; A = [(a + ray * (1 - math.cos(q)), z0 + creux * math.sin(q)) for q in np.linspace(0, math.pi / 2, 6)]; B = [(b - (x - a), z) for x, z in A[::-1]]; P = [(s0, z0)] + A + B + [(s1, z0), (s1, z1), (s0, z1)]; n = len(P); V = [R(s, t, z) for s, z in P] + [R(s, t - ep, z) for s, z in P]; L[mt].add(V, [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)])
def facade_vitree(L, R, s0, s1, t, zb, zv, zh, nb, cadre, base, porte=()):
    """Soubassement, montants, vitres et imposte entre s0 et s1 ; porte : travées vitrées jusqu'au sol."""
    w = (s1 - s0) / nb
    for k in range(nb):
        a, b = s0 + k * w, s0 + (k + 1) * w; z = .06 if k in porte else zb; R.bte(L[base], a, b, t - .10, t, 0, z); R.bte(L['r_vitre'], a, b, t - .09, t - .055, z, zv); R.bte(L[cadre], a - .035, a + .035, t - .11, t + .012, z, zh); R.bte(L[cadre], a, b, t - .10, t + .008, z, z + .06); R.bte(L[cadre], a, b, t - .10, t + .008, zv - .03, zv + .04); R.bte(L['r_vitre'], a, b, t - .09, t - .055, zv + .04, zh)
        if k in porte: R.bte(L[cadre], (a + b) / 2 - .03, (a + b) / 2 + .03, t - .10, t + .010, z, zv); [L['r_dore'].tube([R((a + b) / 2 + q, t + .05, .85), R((a + b) / 2 + q, t + .05, 1.25)], .012, 6) for q in (-.09, .09)]
        else: R.bte(L[cadre], a, b, t - .10, t + .004, z + (zv - z) * .60, z + (zv - z) * .60 + .035)
    R.bte(L[cadre], s1 - .035, s1 + .035, t - .11, t + .012, 0, zh)
def enseigne(L, R, mt, txt, s, t, z, h, pol, incl=0, ep=.02): lettres(L[mt], txt, R(s, t)[:2], tuple(R.u if R.n.dot(Vector((R.u.y, -R.u.x))) > 0 else -R.u), None, h, ZE + z, pol, incl, ep, tuple(R.n))
ITAL = ('/System/Library/Fonts/Supplemental/Brush Script.ttf', '/System/Library/Fonts/Supplemental/Times New Roman Bold Italic.ttf'); GRAS = ('/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf'); ROND_ = ('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf',) + GRAS
def tablee(L, G, p, rot, table, chaise, n, r, ecart=.66, couvert=True):
    """Une table et ses n chaises tournées vers elle ; les chocs du jeu : la table et chaque dossier."""
    L.pose(G[table], p, rot); couvert and L.pose(G['couvert'], p, rot + r.uniform(-.4, .4)); obstacle(p, (math.cos(rot), math.sin(rot)), .62, .62, p[2], p[2] + .75)
    for k in range(n):
        a = rot + 6.2832 * k / n + r.uniform(-.09, .09); d = ecart + r.uniform(-.03, .10); q = (p[0] + math.cos(a) * d, p[1] + math.sin(a) * d, p[2]); L.pose(G[chaise], q, a + math.pi / 2 + r.uniform(-.22, .22)); obstacle(q, (math.cos(a), math.sin(a)), .46, .46, p[2], p[2] + .80)
def fleurir(p, rot, l, h, r, quoi=('buis',), e=(.55, .8), n=3):
    for k in range(n): d = l * ((k + .5) / n - .5); planter(r.choice(quoi), (p[0] + math.cos(rot) * d, p[1] + math.sin(rot) * d, p[2] + h - .08), r.uniform(0, 6), r.uniform(*e))
def caterina(G):
    D = T.DA_CATERINA; L = Lot(); r = random.Random(5); u = Vector(D['u']).normalized(); n = Vector((-u.y, u.x)); o = Vector(D['o']); P = Rep(D['o'], tuple(o + u * 40), n); R = Rep(D['a'], D['b'], -n); LB, pr, H = R.L, D['prof'], D['h']
    # le bâtiment : façade vitrée côté passage, bandeau brun, toit plat
    facade_vitree(L, R, 0, LB, 0, .75, 2.25, 2.46, 8, 'r_dore', 'r_beige', porte=(3,)); R.bte(L['r_encre'], .1, LB - .1, -pr + .05, -.12, 0, 2.6); R.bte(L['r_brun'], -.12, LB + .12, -pr, .14, 2.45, H); [R.bte(L['r_encre'], -.13, LB + .13, .138, .146, z, z + .012) for z in (2.75, 3.05)]; R.bte(L['r_blanc'], LB + .12, LB + .19, -pr, .16, 2.40, H + .04); R.bte(L['r_gris'], -.05, LB + .05, -pr + .1, .04, H, H + .03)
    R.bte(L['r_beige'], LB - .02, LB + .06, -pr, 0, 0, 2.46); R.bte(L['inox'], 3.0, 4.1, -2.6, -1.6, H + .03, H + .62); L['inox'].tube([R(8.5, -2.4, H), R(8.5, -2.4, H + .9)], .11, 10)
    E = Rep(D['a'], tuple(Vector(D['a']) - R.n * pr), -R.u)                             # le pignon tourné vers le Baobab : enseigne, guichet, porte des glaces
    for a, b in ((0, .12), (2.42, 2.56), (pr - .12, pr)): E.bte(L['r_dore'], a, b, -.12, .012, 0, 2.46)
    E.bte(L['r_beige'], .12, 2.42, -.10, 0, 0, .95); E.bte(L['r_vitre'], .12, 2.42, -.09, -.05, .95, 2.1); [E.bte(L['r_dore'], a, a + .06, -.10, .01, .95, 2.1) for a in (.12, 1.24, 2.36)]; E.bte(L['r_dore'], .12, 2.42, -.10, .05, .93, .99); E.bte(L['r_beige'], 0, pr, -.10, 0, 2.1, 2.46); E.bte(L['r_vitre'], 2.56, pr - .12, -.09, -.05, .06, 2.1); E.bte(L['r_dore'], 3.14, 3.20, -.10, .01, .06, 2.1)
    E.bte(L['r_papier'], 2.62, 3.10, -.055, -.045, 1.45, 1.95); enseigne(L, E, 'r_bleu', 'Glaces', 2.86, -.04, 1.74, .15, ITAL, 0, .006); enseigne(L, E, 'r_rouge', 'Ice-Cream', 2.86, -.04, 1.54, .12, ITAL, 0, .006)
    E.bte(L['r_blanc'], .25, pr - .25, .145, .20, 2.52, 3.92); E.bte(L['r_bleu'], .22, pr - .22, .15, .192, 2.49, 3.95); enseigne(L, E, 'r_bleu', 'Da Caterina', pr / 2 + .02, .20, 3.225, .62, ITAL, .1, .010); enseigne(L, E, 'r_rouge', 'Da Caterina', pr / 2 - .012, .205, 3.25, .62, ITAL, .1, .022); enseigne(L, E, 'r_bleu', 'SNACK BAR', pr / 2, .20, 2.70, .30, ROND_, 0, .02)
    VERT = ['t_pomme', 't_gris', 't_pomme', 't_menthe']; store(L, E, .15, 2.40, 0, 2.42, .85, 2.14, VERT, .20, .16)
    for s in (.65, 1.85): p = E(s, .62); L.pose(G['bac_brun'], p, E.rot()); fleurir(p, E.rot(), .7, .55, r, ('chamaerops', 'buis'), (.45, .7), 2); obstacle(p, E.u, 1.05, .5, ZE, ZE + .75)
    # les stores : trois grands tendus, un uni vert sombre, la capote ronde au bout
    for a, b, rs in ((.05, 4.55, VERT), (4.62, 5.55, ['t_vert']), (5.62, 10.4, VERT)): store(L, R, a, b, .15, 2.95, 2.72, 2.26, rs); [L['r_encre'].tube([R(s, .15, 2.62), R(s + .55, 1.35, 2.47), R(s, 2.66, 2.27)], .018, 5) for s in (a + .35, b - .9) if b - a > 2]
    store(L, R, 10.55, LB - .05, .15, 2.98, 1.35, 2.22, VERT, .235, .22, arc=1)
    # la partie sur poteaux, devant le talus, avec ses bacs
    store(L, P, 2.0, 7.55, 6.1, 2.92, 3.42, 2.26, VERT); store(L, P, 7.65, 13.05, 6.1, 2.92, 3.42, 2.26, VERT)
    for s in (2.05, 4.8, 7.6, 10.3, 13.0): L['r_dore'].tube([P(s, 6.08, 0), P(s, 6.08, 2.93)], .035, 8); obstacle(P(s, 6.08), u, .1, .1, ZE, ZE + 2.9)
    for s in (2.05, 7.6, 13.0): L['r_dore'].tube([P(s, 3.46, 0), P(s, 3.46, 2.24)], .030, 8); obstacle(P(s, 3.46), u, .1, .1, ZE, ZE + 2.2)
    P.bte(L['r_dore'], 2.0, 13.05, 6.05, 6.12, 2.88, 2.95); k = 0
    for s in np.arange(2.7, 12.9, 1.28): p = P(s, 6.0); L.pose(G['bac_vert' if k % 3 else 'bac_rouge'], p, P.rot()); fleurir(p, P.rot(), .85, .48, r, ('buis', 'buis', 'gazania_1', 'laurier_rose'), (.5, .75), 3); obstacle(p, u, 1.15, .45, ZE, ZE + .8); k += 1
    # la grande terrasse : la rangée de parasols verts le long du parapet, les tables sous les stores
    k = 0
    for s in np.arange(6.2, 32.0, 2.86):
        p = P(s, 1.42); L.pose(G['parasol_vert'], p, P.rot() + r.uniform(-.1, .1), 1, dict(toile='t_vert')); obstacle(p, u, .46, .46, ZE, ZE + .10); obstacle(p, u, .07, .07, ZE, ZE + 2.2)
        for d in (-.86, .86): tablee(L, G, P(s + d, 1.30 + r.uniform(-.05, .05)), P.rot() + math.pi / 2 * 0, 'table_ronde', 'fauteuil', 2, r, .60)
        k += 1
    for s in (3.3, 5.6, 8.6, 11.2, 14.9, 17.2, 20.9, 23.2, 25.9): tablee(L, G, P(s, 5.05), P.rot() + r.uniform(-.1, .1), 'table_ronde', 'fauteuil', 3 if s > 13 else 4, r, .62)
    for s in (13.35, 27.0, 28.9): p = P(s, 5.45); L.pose(G['pot_terre'], p); planter('agave', (p[0], p[1], p[2] + .34), r.uniform(0, 6), .55); obstacle(p, u, .5, .5, ZE, ZE + .7)
    # les cartes : panneaux à cadre rouge, chevalet, « Crêpes », tourniquet de cartes postales
    for s in (1.86, 7.40, 9.26): R.bte(L['r_rouge'], s - .26, s + .26, .02, .05, 1.02, 1.78); R.bte(L['r_papier'], s - .22, s + .22, .048, .056, 1.06, 1.74); [R.bte(L['r_encre'], s - .17, s + .17 - .06 * (k % 3), .055, .058, 1.12 + k * .062, 1.135 + k * .062) for k in range(9)]
    p = P(12.4, 3.75); L.pose(G['chevalet'], p, P.rot() + 2.9); obstacle(p, u, .6, .5, ZE, ZE + 1.2); p = P(29.6, 5.2); rot = P.rot() + .15; q = Rep(p[:2], (p[0] + math.cos(rot), p[1] + math.sin(rot)), -n); q.bte(L['r_blanc'], -.35, .35, -.02, .02, .25, 1.35); enseigne(L, q, 'r_rouge', 'Crêpes', 0, .022, .98, .24, ITAL, 0, .008); q.bte(L['r_jaune'], -.26, .26, .018, .026, .42, .84); [L['r_encre'].tube([q(a, 0, 0), q(a, 0, 1.36)], .014, 5) for a in (-.35, .35)]; obstacle(p, u, .75, .2, ZE, ZE + 1.35)
    p = P(28.0, 3.95); L['r_encre'].tube([(*p[:2], ZE), (*p[:2], ZE + 1.72)], .018, 6); L['r_encre'].tourne(p, [(.02, ZE + .05), (.24, ZE)], 12); C_ = ('r_bleu', 'r_turq', 'r_jaune', 'r_papier', 'r_rouge', 't_orange')
    for a in range(6):
        t = 6.2832 * a / 6; d = Vector((math.cos(t), math.sin(t))); [L[r.choice(C_)].boite((p[0] + d.x * .19, p[1] + d.y * .19), (-d.y, d.x), .105, .006, ZE + .50 + z * .20, ZE + .66 + z * .20) for z in range(6)]
    obstacle(p, u, .42, .42, ZE, ZE + 1.7); L.finir('F_cat', ('r_osier',)); print('DA CATERINA', sum(len(t.F) for t in L.values()), 'faces', flush=True)
def baobab(G):
    p0, p1, p2, p3 = (Vector(p) for p in T.BAOBAB['p']); H = T.BAOBAB['h']; L = Lot(); r = random.Random(9); R = Rep(p2, p1, p2 - p3); S_ = Rep(p3, p2, p2 - p1); N_ = Rep(p1, p0, p1 - p2); LB = R.L
    corps = Polygon(T.BAOBAB['p']); av = list(corps.buffer(.40, join_style=2).exterior.coords)[:-1]; nu = list(corps.buffer(-.12, join_style=2).exterior.coords)[:-1]
    def prisme_(T_, P, z0, z1): P = P if Polygon(P).exterior.is_ccw else P[::-1]; n = len(P); T_.add([(*p, ZE + z) for z in (z0, z1) for p in P], [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    prisme_(L['r_encre'], nu, 0, 2.7); prisme_(L['r_blanc'], av, 2.78, H - .02); prisme_(L['r_gris'], list(corps.buffer(.28, join_style=2).exterior.coords)[:-1], H - .02, H + .005)
    facade_vitree(L, R, 0, LB, 0, .42, 2.20, 2.78, 7, 'r_dore', 'r_beige', porte=(2, 5)); facade_vitree(L, S_, 0, S_.L, 0, .42, 2.20, 2.78, 4, 'r_dore', 'r_beige'); facade_vitree(L, N_, 0, N_.L, 0, .42, 2.20, 2.78, 4, 'r_dore', 'r_beige'); w = S_.L / 4; S_.bte(L['r_blanc'], .06, w - .05, -.05, .015, .02, 2.2); L['inox'].tube([S_(w - .16, .06, .95), S_(w - .16, .06, 1.12)], .012, 6)
    for Q, nb in ((R, 7), (S_, 4), (N_, 4)):                               # le bandeau blanc, un arc plat par travée ; les coins se ferment d'eux-mêmes
        l = Q.L + .90; w = l / nb; [fronton(L, Q, -.45 + k * w, -.45 + (k + 1) * w, .45, 2.45, H + .02, 'r_blanc') for k in range(nb)]
    w = LB / 7
    for k in range(7): a, b = k * w + .10, (k + 1) * w - .10; L['t_orange'].tube([R(a, .24, 2.60), R(b, .24, 2.60)], .085, 10); store(L, R, a, b, .22, 2.58, .30, 2.52, ['t_orange', 't_orange', 't_creme'], .16, .27, 'r_blanc')
    S_.bte(L['r_blanc'], 1.35, 4.05, .30, .38, H + .02, H + .70); S_.bte(L['t_orange'], 1.32, 4.08, .31, .37, H, H + .73); enseigne(L, S_, 'r_brun', 'LE BAOBAB', 2.70, .38, H + .33, .34, ROND_, 0, .02); enseigne(L, S_, 'r_brun', 'BAR  RESTAURANT', 2.70, .38, H + .11, .165, GRAS, 0, .015)
    R.bte(L['inox'], 4, 5.2, -3.6, -2.5, H, H + .7); L['inox'].tube([R(14, -3, H), R(14, -3, H + 1.0)], .13, 10)
    # la terrasse : parasols le long du parapet, jardinières de terre cuite, tables bleues et beiges, fauteuils d'osier ; entre elle et la façade, un grand passage libre
    M = LineString(T.ESP_MER); s0, s1 = M.project(Point(-128.6, -155.4)), M.project(Point(-111.4, -125.6)); k = 0; cen = Polygon(T.BAOBAB['tremie']).buffer(.8)
    def cadre(s, w): p, a, b = M.interpolate(s), M.interpolate(s - .8), M.interpolate(s + .8); d = Vector((b.x - a.x, b.y - a.y)).normalized(); return (p.x - d.y * w, p.y + d.x * w, ZE), math.atan2(d.y, d.x)
    for s in np.arange(s0, s1, 3.12):
        p, a = cadre(s, 2.0); c = ('t_orange', 't_orange', 't_blanc', 't_orange', 't_creme', 't_lavande')[k % 6] if k else 't_lavande'; L.pose(G['parasol'], p, a + r.uniform(-.15, .15), 1, dict(toile=c)); obstacle(p, (1, 0), .46, .46, ZE, ZE + .10); obstacle(p, (1, 0), .07, .07, ZE, ZE + 2.2)
        for d, tb, ch in ((-.80, 'table_bleue', 'osier'), (.80, 'table_beige', 'chaise')) if k % 2 else ((-.80, 'table_beige', 'chaise'), (.80, 'table_bleue', 'chaise')): q, _ = cadre(s + d, 1.84 + r.uniform(-.05, .05)); tablee(L, G, q, a + math.pi / 2, tb, ch, 2, r, .70 if ch == 'osier' else .62)
        q, a = cadre(s + 1.56, 2.16); L.pose(G['bac_terre'], q, a + math.pi / 2); fleurir(q, a + math.pi / 2, .8, .46, r, ('buis', 'laurier_rose', 'buis'), (.6, .95), 3); obstacle(q, (-math.sin(a), math.cos(a)), 1.1, .47, ZE, ZE + .85); k += 1
    for s in np.arange(s0 + 2.0, s1, 6.24): p, a = cadre(s, .20); L.pose(G['pot_turq'], (p[0], p[1], BANC_Z)); planter('gazania_1', (p[0], p[1], BANC_Z + .20), r.uniform(0, 6), .8)
    for (x, y), c in (((-133.0, -151.7), 't_orange'), ((-131.2, -148.6), 't_blanc')):
        x += .75; y -= .35; L.pose(G['parasol'], (x, y, ZE), r.uniform(0, 1), 1, dict(toile=c)); obstacle((x, y), (1, 0), .46, .46, ZE, ZE + .10); obstacle((x, y), (1, 0), .07, .07, ZE, ZE + 2.2); tablee(L, G, (x + .55, y - .45, ZE), .9, 'table_bleue', 'osier', 3, r, .72)
    for s in (1.1, 4.4, 10.3, 13.3, 19.6): p = R(s, .42); L.pose(G['pot_terre'], p); planter('chamaerops' if s > 5 else 'buis', (p[0], p[1], p[2] + .34), r.uniform(0, 6), .5); obstacle(p, R.u, .5, .5, ZE, ZE + .8)
    p = R(7.6, .20); L.pose(G['chevalet'], p, R.rot() + .08); obstacle(R(7.6, .42), R.u, .6, .5, ZE, ZE + 1.2); p = S_(4.9, 1.0); L.pose(G['chevalet'], p, S_.rot() + .1); obstacle(p, S_.u, .6, .5, ZE, ZE + 1.2); L.finir('F_bao'); print('BAOBAB', sum(len(t.F) for t in L.values()), 'faces', flush=True)
def murs_pleins():
    """Les volumes simples des deux bâtiments, pour les chocs du jeu."""
    D = T.DA_CATERINA; o = Vector(D['o']); u = Vector(D['u']).normalized(); R = Rep(D['a'], D['b'], (u.y, -u.x)); obstacle(R(R.L / 2, -D['prof'] / 2)[:2], R.u, R.L, D['prof'], ZE, ZE + D['h']); p0, p1, p2, p3 = (Vector(p) for p in T.BAOBAB['p']); H = T.BAOBAB['h']
    for a, b, n in ((p2, p1, p2 - p3), (p3, p2, p2 - p1), (p1, p0, p1 - p2)): Q = Rep(a, b, n); obstacle(Q(Q.L / 2, -.4)[:2], Q.u, Q.L, .8, ZE, ZE + H); obstacle(Q(Q.L / 2, 0)[:2], Q.u, Q.L + .5, .9, ZE + 2.45, ZE + H)
def kiosque():
    """Le kiosque à journaux : noir, corniche et dôme à écailles comme à Paris, auvent vert."""
    K = T.KIOSQUE_PRESSE; L = Lot(); r = random.Random(3); u = Vector(K['u']).normalized(); c = Vector(K['c']); lx, ly = 3.5, 2.3; F = Rep(c - u * lx / 2 + Vector((u.y, -u.x)) * ly / 2, c + u * lx / 2 + Vector((u.y, -u.x)) * ly / 2, (u.y, -u.x)); noir = L['r_kiosque']; MX['r_kiosque'] = simple('F_kiosque', (.014, .020, .019), .32)
    F.bte(noir, 0, lx, -ly, 0, 0, .16); [F.bte(noir, a, a + .16, t0, t0 + .16, 0, 2.5) for a in (0, lx - .16) for t0 in (-ly, -.16)]; F.bte(noir, .1, lx - .1, -ly + .05, -.55, .1, 2.5); F.bte(noir, -.10, lx + .10, -ly - .10, .10, 2.46, 2.60); F.bte(noir, -.02, lx + .02, -ly - .02, .02, 2.60, 2.92); F.bte(noir, -.20, lx + .20, -ly - .20, .20, 2.92, 3.02); F.bte(L['r_dore'], -.03, lx + .03, -ly - .03, .03, 2.63, 2.645); F.bte(L['r_dore'], -.03, lx + .03, -ly - .03, .03, 2.875, 2.89)
    enseigne(L, F, 'r_dore', 'PRESSE  ·  TABACS  ·  SOUVENIRS', lx / 2, .025, 2.70, .15, GRAS, 0, .01); m = 24; n = 7; V = []
    for i in range(n + 1): q = math.pi / 2 * i / n; f = math.cos(q) * .97 + .03; V += [F(lx / 2 + (lx / 2 + .05) * f * math.copysign(abs(math.cos(a)) ** .55, math.cos(a)), -ly / 2 + (ly / 2 + .05) * f * math.copysign(abs(math.sin(a)) ** .55, math.sin(a)), 3.02 + .85 * math.sin(q)) for a in np.linspace(0, 6.2832, m, endpoint=False)]
    noir.add(V, [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(n) for j in range(m)]); cc = F(lx / 2, -ly / 2); noir.tourne(cc, [(.001, ZE + 4.42), (.03, ZE + 4.25), (.09, ZE + 4.12), (.05, ZE + 4.02), (.16, ZE + 3.90), (.18, ZE + 3.84)], 12); store(L, F, .05, lx - .05, .02, 2.42, 1.15, 2.12, ['r_vert'], .30, .18, 'r_encre')
    C_ = ('r_bleu', 'r_turq', 'r_jaune', 'r_papier', 'r_rouge', 't_orange', 'r_blanc', 't_menthe', 't_lavande')                      # couvertures inventées : des aplats, un bandeau
    for z in range(5):
        for s in np.arange(.30, lx - .28, .245): h, t = .27 + r.uniform(-.02, .02), -.53 + (4 - z) * .085; a = r.choice(C_); F.bte(L[a], s - .10, s + .10, t, t + .008, .55 + z * .36, .55 + z * .36 + h); F.bte(L[r.choice(C_)], s - .085, s + .085, t + .007, t + .011, .55 + z * .36 + h - .075, .55 + z * .36 + h - .025)
    F.bte(noir, .16, lx - .16, -.55, -.08, .16, .52); obstacle(F(lx / 2, -ly / 2)[:2], u, lx + .1, ly + .1, ZE, ZE + 4.0); L.finir('F_kio')
def terrasse_est(G):
    L = Lot(); r = random.Random(12); y0 = lambda x: np.interp(x, [T.PENTE_EST[0][0], T.PENTE_EST[1][0]], [T.PENTE_EST[0][1], T.PENTE_EST[1][1]])
    for x, y, pa in ((-133.0, -206.9, 1), (-134.9, -207.7, 0), (-136.4, -206.6, 0)):
        z = ZE + (T.Z_ROND - ZE) * max(0, min(1, (y0(x) - y) / (y0(x) - T.PENTE_EST[-1][1]))); tablee(L, G, (x, y, z), r.uniform(0, 1), 'table_beige', 'chaise', 2, r)
        if pa: L['r_encre'].tube([(x + .7, y - .4, z), (x + .7, y - .4, z + 2.7)], .022, 8); L['t_rouge'].tourne((x + .7, y - .4), [(.03, z + 2.72), (.10, z + 2.2), (.14, z + 1.35), (.09, z + 1.20)], 10); L['r_gris'].boite((x + .7, y - .4), (1, 0), .45, .45, z, z + .08); obstacle((x + .7, y - .4), (1, 0), .45, .45, z, z + 2.6)
    L.finir('F_est')
def alentours():
    """Autour des descentes : corbeilles, bacs de tri, barrières empilées, panneau d'affichage inventé."""
    L = Lot(); A = [Vector(p) for p in T.DESCENTE_MARCHES['p']]; d = ((A[2] + A[3]) / 2 - (A[0] + A[1]) / 2).normalized(); w = (A[1] - A[0]).normalized(); p = A[2] + w * 1.05 + d * .6
    for k in range(5):                                                   # barrières grises, rangées l'une contre l'autre
        q = p + d * k * .085; e = Vector((*w, 0)); b = Vector((*q, ZE)); L['r_gris'].tube([b + e * -1.05 + Vector((0, 0, z)) for z in (0, 1.05)] + [b + e * 1.05 + Vector((0, 0, z)) for z in (1.05, 0)], .019, 6); L['r_gris'].tube([b + e * -1.05 + Vector((0, 0, .22)), b + e * 1.05 + Vector((0, 0, .22))], .014, 5); [L['r_gris'].tube([b + e * s + Vector((0, 0, .22)), b + e * s + Vector((0, 0, 1.05))], .007, 4, bout=False) for s in np.linspace(-.95, .95, 14)]
    obstacle(tuple(p + d * .17), tuple(w), 2.2, .5, ZE, ZE + 1.05); m0, m1 = (Vector(q) for q in T.DESCENTE_MARCHES['mur']); q = m1 + (m1 - m0).normalized() * 1.3 - w * .4; z = T.Z_ROND
    L['r_encre'].tourne(q, [(.001, z + .95), (.24, z + .95), (.26, z + .90), (.26, z + .06), (.22, z)], 18); obstacle(tuple(q), (1, 0), .5, .5, z, z + .95)
    c = Vector((-146.4, -176.4)); [L[mt].boite(tuple(c + Vector((.62 * k, .18 * k))), (.96, .28), .56, .62, ZE + .04, ZE + 1.02) or L['r_encre'].boite(tuple(c + Vector((.62 * k, .18 * k))), (.96, .28), .59, .66, ZE + 1.02, ZE + 1.08) for k, mt in ((0, 'r_gris'), (1, 'r_jaune'))]; obstacle(tuple(c + Vector((.31, .09))), (.96, .28), 1.2, .65, ZE, ZE + 1.05); L.finir('F_div')
def restaurants():
    mat_restos(); G = gabarits(); caterina(G); baobab(G); kiosque(); terrasse_est(G); alentours(); murs_pleins(); json.dump(OBST, open(CARTE + '/donnees/obstacles.json', 'w')); print('OBSTACLES', len(OBST), flush=True)
