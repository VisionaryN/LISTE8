"""Pins parasols en vraies aiguilles : tronc et charpente courbes, couronne en ombelle faite de milliers de bouquets instanciés. exec() après scene_fontaine.py."""
def bouquet(nom, mat, g):
    rd = random.Random(g); V, F = [], []
    for k in range(5):                                                 # cinq pousses, chacune hérissée d'aiguilles par deux
        d = Vector((rd.gauss(0, .55), rd.gauss(0, .55), 1)).normalized(); base = d * .02; lg = rd.uniform(.10, .17); ax = d.orthogonal().normalized(); ay = d.cross(ax)
        for i in range(46):
            t = rd.random() ** .7; a = rd.uniform(0, 6.283); o = base + d * lg * t; ec = rd.uniform(.35, .95); n = (d * (1.05 - ec * .75) + (ax * math.cos(a) + ay * math.sin(a)) * ec).normalized(); L = rd.uniform(.085, .135); w = n.cross(Vector((rd.gauss(0, 1), rd.gauss(0, 1), rd.gauss(0, 1)))).normalized() * .0016; m = o + n * L * .55 + Vector((0, 0, .004)); e = o + n * L - Vector((0, 0, .010)); i0 = len(V); V += [o - w, o + w, m + w, m - w, e]; F += [(i0, i0 + 1, i0 + 2, i0 + 3), (i0 + 3, i0 + 2, i0 + 4)]
    m = bpy.data.meshes.new(nom); m.from_pydata(V, [], F); m.materials.append(mat); m.polygons.foreach_set('use_smooth', [True] * len(F)); return bpy.data.objects.new(nom, m)
def mat_pin():
    s = Mat('PIN_aiguille'); oi = s.n('ShaderNodeObjectInfo'); c = s.mix(oi.outputs['Random'], (.105, .165, .040), (.185, .245, .065)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(.6, 3), .5, .7), .5), c, (.27, .27, .085)); m = s.fin(c, .55, Specular_IOR_Level=.35); tr = s.n('ShaderNodeBsdfTranslucent'); s.l(s.mix(.0, c, c), tr.inputs[0]); mx = s.n('ShaderNodeMixShader'); mx.inputs[0].default_value = .42; ou = next(n for n in s.t.nodes if n.type == 'OUTPUT_MATERIAL'); s.l(s.b.outputs[0], mx.inputs[1]); s.l(tr.outputs[0], mx.inputs[2]); s.l(mx.outputs[0], ou.inputs[0])
    e = Mat('PIN_ecorce'); v = e.vor((9, 9, 3.2), 'DISTANCE_TO_EDGE'); f = e.bruit(22, 6, .65); c = e.mix(e.pente(v, .02, .20), (.045, .028, .020), (.27, .155, .095)); c = e.mix(e.op('MULTIPLY', e.pente(f, .4, .65), .5), c, (.33, .25, .19)); e.relief(e.op('ADD', e.pente(v, 0, .22), e.op('MULTIPLY', f, .5)), .030); return m, e.fin(c, .9)
def modele_pin(k, bq, ecorce):
    """Pin parasol de hauteur 1 couronne comprise ~ 9 m ; renvoie une collection à instancier."""
    rd = random.Random(40 + k); t = Tas(); PTS = []; H = rd.uniform(5.4, 6.4); la = Vector((rd.uniform(-.9, .9), rd.uniform(-.9, .9), 0)); tr = [Vector((0, 0, -.3)) + la * (q ** 1.6) + Vector((math.sin(q * 4 + k) * .16, math.cos(q * 3.1 + k) * .13, H * .62 * q)) for q in np.linspace(0, 1, 14)]; t.tube(tr, [.235 - .085 * q + .05 * math.exp(-q * 14) for q in np.linspace(0, 1, 14)], 18); cime = tr[-1]; R = rd.uniform(3.5, 4.2)
    def branche(p, d, L, r, niv):
        n = 8; P_ = [p]; q = p.copy(); d = d.copy()
        for i in range(n): d = (d + Vector((rd.gauss(0, .10), rd.gauss(0, .10), .10 if niv == 0 else .06))).normalized(); q = q + d * L / n; P_.append(q.copy())
        t.tube(P_, [r * (1 - .55 * i / n) for i in range(n + 1)], 10 if niv == 0 else 6, bout=False)
        if niv < 3:
            for j in range((5, 5, 4)[niv]): i = rd.randint(3, n); dd = (d + Vector((rd.gauss(0, .75), rd.gauss(0, .75), rd.uniform(-.05, .45)))).normalized(); branche(P_[i], dd, L * rd.uniform(.45, .65), r * .5, niv + 1)
        else: PTS.extend(P_[4:])
        if niv >= 2: PTS.append(P_[-1])
    for j in range(8): a = j / 8 * 6.283 + rd.uniform(-.3, .3); el = rd.uniform(.35, .85); branche(tr[rd.choice((11, 12, 13))], Vector((math.cos(a), math.sin(a), el)).normalized(), R * rd.uniform(.50, .66), .085, 0)
    zs = np.array([p.z for p in PTS]); base = np.quantile(zs, .10); sommet = np.quantile(zs, .97); N = []
    for p in PTS:                                                      # l'ombelle : dessus bombé, dessous presque plat
        for _ in range(9):
            q = p + Vector((rd.gauss(0, .24), rd.gauss(0, .24), rd.gauss(.05, .13))); rr = (Vector((q.x, q.y)) - Vector((cime.x, cime.y))).length / R
            if q.z < base or rr > 1.12 or MN.noise(q * 1.15 + Vector((k * 7, 0, 0))) * .75 + MN.noise(q * 2.9) * .45 < -.04: continue        # trouées : la lumière passe
            N.append(q)
    c = bpy.data.collections.new('PIN_%d' % k); m = bpy.data.meshes.new('pin_bois'); m.from_pydata([tuple(v) for v in t.V], [], t.F); m.materials.append(ecorce); m.polygons.foreach_set('use_smooth', [True] * len(t.F)); c.objects.link(bpy.data.objects.new('pin_bois', m)); G = np.array([rd.randrange(len(bq)) for _ in N])
    for g, b in enumerate(bq):                                         # instances portées par des faces : une petite face orientée par bouquet
        V, F = [], []
        for q, gg in zip(N, G):
            if gg != g: continue
            u = (Vector((q.x - cime.x, q.y - cime.y, 0)) * .16 + Vector((rd.gauss(0, .30), rd.gauss(0, .30), 1))).normalized(); a = u.orthogonal().normalized(); a = Matrix.Rotation(rd.uniform(0, 6.28), 3, u) @ a; w = u.cross(a); s_ = rd.uniform(.85, 1.35) * .5; i = len(V); V += [q + a * s_ + w * s_, q - a * s_ + w * s_, q - a * s_ - w * s_, q + a * s_ - w * s_]; F.append((i, i + 1, i + 2, i + 3))
        m = bpy.data.meshes.new('pin_semis'); m.from_pydata(V, [], F); o = bpy.data.objects.new('pin_semis', m); o.instance_type = 'FACES'; o.use_instance_faces_scale = True; o.instance_faces_scale = 1; o.show_instancer_for_render = False; e = bpy.data.objects.new(b.name, b.data); e.parent = o; c.objects.link(o); c.objects.link(e)
    print('pin', k, len(N), 'bouquets', len(t.F), 'faces de bois', flush=True); return c
def pins(rayon=75):
    ai, ec = mat_pin(); bq = [bouquet('PIN_bouquet%d' % g, ai, g) for g in range(4)]; C = [modele_pin(k, bq, ec) for k in range(4)]; n = 0; po = []
    for o in list(bpy.data.objects):
        nm = o.name.split('.')[0]
        if nm in ('pin_0', 'pin_1', 'pin_2') and (o.location.xy - Vector((60, 35))).length < rayon:
            po.append((o.location.copy(), o.rotation_euler.z, o.scale.z, max(o.dimensions.z, .1))); bpy.data.objects.remove(o, do_unlink=True)
    rm = 0; XY = np.array([p.xy for p, *_ in po])                       # anciens rameaux : petites faces porteuses, à retirer autour de ces pins
    for o in [o for o in bpy.data.objects if o.name.startswith('p_rameau_pin')]:
        bm = bmesh.new(); bm.from_mesh(o.data); X = [f for f in bm.faces if (((XY - np.array(f.calc_center_median().xy)) ** 2).sum(1) < 6.5 ** 2).any()]; rm += len(X); bmesh.ops.delete(bm, geom=X, context='FACES'); bm.to_mesh(o.data); bm.free()
    for i, (p, r, s_, h) in enumerate(po):
        e = bpy.data.objects.new('PIN', None); e.instance_type = 'COLLECTION'; e.instance_collection = C[i % 4]; e.location = p; e.rotation_euler.z = r; k = min(1.45, max(.42, h / 8.3)); e.scale = (k, k, k); col_().objects.link(e); n += 1
    print('PINS', n, 'refaits, hauteurs', [round(q[3], 1) for q in po][:12], 'rameaux retirés', rm, flush=True)
