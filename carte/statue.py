"""La place ronde en haut des 4 marches : Le Pêcheur, bronze de Gustave Dussart (1917), sur son massif de rochers calcaires, son rond de galets gris et sa plaque.
Relevé sur references_spot/2009_Monaco_-_panoramio_127_.jpg : la tour du fond donne l'angle de prise de vue (28° au nord de l'est), donc le sens de la statue. exec() dans l'espace de noms de scene_fontaine.py, puis statue()."""
AZ_PHOTO = math.radians(28)
def _loc(x, y):                                                          # x : à droite sur la photo, y : vers le fond, mètres depuis le centre de la place
    a = AZ_PHOTO + math.pi / 2; c = T.ROND['c']; return (c[0] + x * math.cos(a) - y * math.sin(a), c[1] + x * math.sin(a) + y * math.cos(a))
def _rocher(rg, c, r, plat=.72, tour=None, troue=0):
    """Bloc calcaire éclaté : enveloppe de points, arêtes cassées, faces rugueuses, trous d'érosion."""
    bm = bmesh.new(); q = Matrix.Rotation(rg.uniform(0, 6.3) if tour is None else tour, 3, 'Z') @ Matrix.Rotation(rg.uniform(-.3, .3), 3, 'X'); f = Vector((rg.uniform(.95, 1.25), rg.uniform(.8, 1.0), plat * rg.uniform(.92, 1.1)))
    for _ in range(17):
        d = Vector((rg.gauss(0, 1), rg.gauss(0, 1), rg.gauss(0, 1))).normalized() * rg.uniform(.86, 1.05); bm.verts.new(Vector(c) + q @ Vector((d.x * f.x, d.y * f.y, d.z * f.z)) * r)
    bmesh.ops.convex_hull(bm, input=bm.verts); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=r * .20); bmesh.ops.dissolve_limit(bm, angle_limit=.14, verts=bm.verts, edges=bm.edges); bmesh.ops.bevel(bm, geom=list(bm.edges), offset=r * .05, segments=1, affect='EDGES'); bmesh.ops.triangulate(bm, faces=bm.faces)
    for _ in range(4): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .055], cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.normal_update(); d = []
    for v in bm.verts:
        b = MN.fractal(v.co * 2.6, 1, 2, 5) * .060 + MN.fractal(v.co * 10, 1, 2, 4) * .015; k = abs(MN.noise(v.co * 3.3 + Vector((7, 1, 4)))); b -= .045 * max(0, 1 - k * 14)                      # fissures
        if troue: b -= troue * max(0, MN.noise(v.co * 7.5) - .18)
        d.append((v, v.normal * b * min(1, r * 2.4)))
    for v, w in d: v.co += w
    bm.verts.index_update(); V = [tuple(v.co) for v in bm.verts]; F = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free(); return V, F
def _strelitzia(nom, p, rg, n=9):
    """Strélitzias géants : bouquets de stipes, feuilles en éventail, pliées sur la nervure et déchirées par le vent."""
    V, F, MI = [], [], []
    def quad(a, b, c, d, m): o = len(V); V.extend((a, b, c, d)); F.append((o, o + 1, o + 2, o + 3)); MI.append(m)
    def tige(L, m):
        for (a, ra), (b, rb) in zip(L, L[1:]):
            ax = (b - a).normalized(); u = ax.cross(Vector((.3, .2, 1))).normalized(); w = ax.cross(u)
            for k in range(6): t0, t1 = 6.2832 * k / 6, 6.2832 * (k + 1) / 6; quad(a + (u * math.cos(t0) + w * math.sin(t0)) * ra, a + (u * math.cos(t1) + w * math.sin(t1)) * ra, b + (u * math.cos(t1) + w * math.sin(t1)) * rb, b + (u * math.cos(t0) + w * math.sin(t0)) * rb, m)
    for _ in range(n):
        b = Vector((p[0] + rg.gauss(0, .55), p[1] + rg.gauss(0, .55), p[2])); pen = Vector((rg.gauss(0, .15), rg.gauss(0, .15), 1)).normalized(); h = rg.uniform(.3, 2.5); s = b + pen * h; tige([(b, .085), (b + pen * h * .5, .075), (s, .06)], 0); az = rg.uniform(0, 3.14); e = Vector((math.cos(az), math.sin(az), 0)); nf = rg.randrange(7, 10)
        for j in range(nf):
            t = (j / (nf - 1) - .5) * 2; an = t * .82 + rg.gauss(0, .07); d = (pen * math.cos(an) + e * math.sin(an)).normalized(); lp = rg.uniform(.75, 1.15); L = rg.uniform(1.15, 1.7); la = L * rg.uniform(.165, .205); q0 = s + d * lp; tige([(s, .024), (q0, .014)], 1); nr = e.cross(pen).normalized(); lat = nr; k = 13; P_ = []; dd = d.copy(); q = q0.copy(); cr = rg.uniform(.005, .035) + abs(t) * .025
            for i in range(k + 1): P_.append((q.copy(), dd.copy())); dd = (dd + Vector((0, 0, -1)) * cr).normalized(); q = q + dd * L / k
            for sg in (-1, 1):
                pli = rg.uniform(.25, .75); dech = av = 0
                for i in range(k):
                    w0, w1 = (la * max(0, math.sin(math.pi * min(1, (x / k) ** .72 * .97 + .03))) ** .62 for x in (i, i + 1)); (a, da), (b_, db) = P_[i], P_[i + 1]; fente = rg.random() < .14; av = rg.uniform(0, .16) if fente else dech; dech = rg.uniform(0, .05) if fente else dech * .5; h0 = da.cross(lat).normalized(); g = lambda w, r_: lat * sg * w * math.cos(pli + r_) + h0 * w * math.sin(pli + r_) * (1 if h0.z > 0 else -1)
                    quad(a, b_, b_ + g(w1 * .55, 0), a + g(w0 * .55, 0), 2); quad(a + g(w0 * .55, 0), b_ + g(w1 * .55, 0), b_ + g(w1, -dech - .16), a + g(w0, -av - .16) + da * (.03 if fente else 0), 2)
    f = Mat('F_strel_feuille'); n_ = f.bruit((2.2, 2.2, 9), 5, .6); c = f.mix(f.pente(n_, .3, .7), (.040, .105, .020), (.095, .20, .040)); f.fin(c, .34, Specular_IOR_Level=.5); o = objet(nom, V, F, [simple('F_strel_stipe', (.135, .10, .065), .9), simple('F_strel_tige', (.10, .15, .045), .5), f.m]); o.data.polygons.foreach_set('material_index', MI); o.data.polygons.foreach_set('use_smooth', [True] * len(MI)); return o
def statue():
    c = T.ROND['c']; z0 = T.Z_ROND + .012; rg = random.Random(1917); E = 1.12; H = z0 + .66; X0 = .76
    br = metal('F_bronze_pecheur', (.026, .022, .020), .30, .72, (.040, .046, .042)); d = np.load(CARTE + '/donnees/pecheur.npz'); P = d['V'] / 15000; objet('F_pecheur', [(*_loc((x - X0) * E, (y - .02) * E), H + z * E) for x, y, z in P], [tuple(map(int, f)) for f in d['F']], br, lisse=True)
    s = Mat('F_calcaire'); n = s.bruit(2.1, 9, .64); q = s.bruit(13, 9, .70); k = s.mix(s.pente(n, .34, .66), (.255, .20, .145), (.47, .395, .305)); k = s.mix(s.op('MULTIPLY', s.pente(q, .50, .70), .65), k, (.165, .125, .088)); k = s.mix(s.op('MULTIPLY', s.pente(s.bruit(4.3, 7, .62, .9), .54, .66), .55), k, (.37, .205, .11)); k = s.mix(s.op('MULTIPLY', s.pente(s.bruit(1.4, 6, .6), .55, .70), .5), k, (.62, .57, .485)); k = s.mix(s.op('MULTIPLY', s.pente(s.comp(2), z0 + .30, z0), .45), k, (.17, .14, .11)); s.relief(s.op('ADD', s.op('MULTIPLY', n, .8), q), .028); s.fin(k, .9, Specular_IOR_Level=.22)
    V, F = [], []
    def pierre_(x, y, z, r, pl=.72, tour=None, troue=0): v, f = _rocher(rg, (*_loc(x, y), z0 + z), r, pl, tour, troue); o = len(V); V.extend(v); F.extend(tuple(o + i for i in t) for t in f)
    # le noyau : il monte vers l'arbre, au centre, et porte le pied à gauche
    pied = ((-.075 - X0) * E, -.22); coeur = lambda x, y: max(.98 * math.exp(-(((x - .12) / .62) ** 2 + ((y - .16) / .60) ** 2) ** 1.5), .60 * math.exp(-(((x + .72) / .62) ** 2 + ((y + .10) / .62) ** 2) ** 1.6), .42 * max(0, 1 - math.hypot(x, y) / 1.72)); NR, NT = 44, 160
    for i in range(NR + 1):
        for j in range(NT): t = 6.2832 * j / NT; q_ = 1.75 * i / NR; x, y = q_ * math.cos(t), q_ * math.sin(t); V.append((*_loc(x, y), z0 + coeur(x, y) - .02 + MN.fractal(Vector((x * 2.2, y * 2.2, 3)), 1, 2, 6) * .06 * min(1, (1.75 - q_) * 3)))
    F += [(i * NT + j, (i + 1) * NT + j, (i + 1) * NT + (j + 1) % NT, i * NT + (j + 1) % NT) for i in range(NR) for j in range(NT)]
    # les gros blocs, un par un, tels qu'on les voit en 2009 ; puis le dos du massif
    for a in ((-1.18, -.78, .36, .33, .85, .3, .16), (-.10, -1.02, .36, .54, .95, 1.2), (-.82, -1.30, .06, .62, .42, .2), (-1.42, -.18, .08, .52, .6, 1.4, .06), (-.38, .02, .66, .50, .85, .5), (.22, .10, .72, .46, .8, .9), (.16, -.56, .52, .47, .8, .1), (.62, -.30, .46, .47, .8, 2.0, .05), (.70, -.88, .18, .50, .8, .7, .14), (1.22, -.42, .02, .48, .6, 1.8, .08), (-.60, .34, .74, .50, .85, .4), (-1.12, .24, .58, .36, .8, .2), (-.16, .42, .70, .48, .8, 1.1), (-.78, -.62, .20, .46, .7, 1.0),
              (.05, .72, .48, .56, .8), (-.68, .66, .30, .52, .75), (.72, .52, .42, .52, .8), (1.18, .28, .16, .46, .7), (.20, 1.24, .14, .48, .65), (-1.22, .82, .06, .42, .6), (.92, 1.08, .08, .44, .6), (-.52, 1.28, .04, .42, .6), (-1.58, .38, .0, .30, .6), (1.50, .62, -.02, .30, .6), (.38, -1.42, .0, .30, .6), (-1.66, -.72, -.02, .26, .6), (1.40, -.98, -.03, .28, .6)): pierre_(*a)
    objet('F_rochers_pecheur', V, F, s.m, lisse=False)
    # le rond de galets gris, posés à plat dans leur mortier
    g = Mat('F_galets'); at = g.n('ShaderNodeAttribute', attribute_name='ton').outputs['Fac']; k = g.mix(at, (.135, .133, .125), (.385, .36, .315)); k = g.mix(g.op('MULTIPLY', g.pente(g.bruit(9, 6, .6), .5, .7), .4), k, (.24, .20, .155)); g.relief(g.bruit(60, 4), .002); g.fin(k, .62, Specular_IOR_Level=.4)
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); SV = [v.co.copy() for v in bm.verts]; SF = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free(); V, F, TO, pose = [], [], [], []; RG = 2.55; grille = {}
    for essai in range(26000):
        q_ = math.sqrt(rg.uniform(1.25 ** 2, (RG - .04) ** 2)); t = rg.uniform(0, 6.2832); x, y = q_ * math.cos(t), q_ * math.sin(t); a = rg.uniform(.072, .128) if essai < 7000 else rg.uniform(.034, .075); K = (int(x / .25 + 50), int(y / .25 + 50))
        if any(math.hypot(x - u, y - v) < (a + b) * .80 for i in (-1, 0, 1) for j in (-1, 0, 1) for u, v, b in grille.get((K[0] + i, K[1] + j), ())) or abs(x + .03) < .30 and abs(y + 2.02) < .16: continue
        grille.setdefault(K, []).append((x, y, a)); o = len(V); l = rg.uniform(1.0, 1.35); w = rg.uniform(.74, .95); h = rg.uniform(.42, .62); r_ = rg.uniform(0, 6.3); p = rg.uniform(-.14, .14); cx, cy = _loc(x, y)
        for v in SV: X, Y, Z = v.x * a * l, v.y * a * w, v.z * a * h + v.x * a * p; V.append((cx + X * math.cos(r_) - Y * math.sin(r_), cy + X * math.sin(r_) + Y * math.cos(r_), z0 + .016 + a * .14 + Z))
        F.extend(tuple(o + i for i in f) for f in SF); TO += [min(1, max(0, rg.gauss(.48, .24)))] * len(SV)
    o = objet('F_galets_pecheur', V, F, g.m, lisse=True); o.data.attributes.new('ton', 'FLOAT', 'POINT').data.foreach_set('value', TO); npe = len(TO) // len(SV); m = Tas(); m.tourne(c, [(1.2, z0 + .020), (RG, z0 + .020), (RG + .015, z0 - .01)][::-1], 96); m.obj('F_mortier_galets', simple('F_mortier', (.21, .19, .165), .95))
    # la plaque
    a = AZ_PHOTO + math.pi / 2; u = Vector((math.cos(a), math.sin(a), 0)); p = _loc(-.03, -2.02); b = Tas(); b.boite(p, u, .46, .13, z0 - .02, z0 + .335); b.obj('F_plaque_bloc', MX['trav'], biseau=.008); inc = Vector((-u.y, u.x, 0)); b = Tas(); p1 = Vector((*p, 0)) - inc * .068; b.boite((p1.x, p1.y), u, .405, .008, z0 + .055, z0 + .290); b.obj('F_plaque_fond', simple('F_plaque_sombre', (.030, .034, .033), .42)); lt = simple('F_plaque_lettres', (.62, .58, .48), .5)
    for tx, z, e in (('LE PÊCHEUR', .195, .062), ('DUSSART GUSTAVE', .105, .040)):
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = tx; cu.size = e; cu.align_x = 'CENTER'; cu.extrude = .0015; cu.resolution_u = 3; o = bpy.data.objects.new('t', cu); col_().objects.link(o); o.matrix_world = Matrix((((*u, 0)), (0, 0, 1, 0), (*(-inc), 0), (0, 0, 0, 1))).transposed() if False else Matrix.Translation(Vector((p1.x, p1.y, z0 + z)) - inc * .0058) @ Matrix((u, Vector((0, 0, 1)), -inc)).transposed().to_4x4(); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); q_ = bpy.data.objects.new('F_plaque_texte_' + tx[:2], me); q_.matrix_world = o.matrix_world.copy(); me.materials.clear(); me.materials.append(lt); col_().objects.link(q_); bpy.data.objects.remove(o)
    for n_, q_ in (('F_pecheur', .30), ('F_rochers_pecheur', .34), ('F_galets_pecheur', .30)):                    # allégés : même silhouette, trois fois moins de facettes
        o = bpy.data.objects[n_]; w = o.modifiers.new('D', 'DECIMATE'); w.ratio = q_; m = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = m; print('STATUE', n_, len(m.polygons))
    # les strélitzias géants derrière, à droite du palmier (photo de 2009 ; couronnes étoilées sur les vues aériennes)
    for i, (x, y, k) in enumerate(((3.3, 5.6, 12), (4.9, 6.3, 11))): o = _strelitzia(f'F_strelitzia_{i}', (*_loc(x, y), T.Z_ROND + .30), random.Random(40 + i), k); print('STATUE', o.name, len(o.data.polygons), [round(v, 1) for v in _loc(x, y)])
    print('STATUE', npe, 'galets', flush=True)
