"""Planche de skate détaillée (dessin original) : sept plis, grip usé, trucks, roues sales. exec() après scene_fontaine.py ; planche(nom) -> objet vide parent.
Repère : x = longueur (nez en +x), z = 0 sous les roues, dessus du plateau vers .076. Les trucks peuvent braquer (angle en radians)."""
AXE, RROUE, DEMI, LARG = .215, .0265, .405, .1035
def _contour(x):                                                       # demi-largeur à l'abscisse x
    a = abs(x); return LARG * (1 - .035 * (a / .25) ** 2) if a < .25 else LARG * .965 * math.sqrt(max(0., 1 - ((a - .25) / (DEMI - .25)) ** 2.6))
def _creux(x, y): a = abs(x); k = max(0, a - .255); return .046 * (math.sqrt(k * k + .035 ** 2) - .035) / .119 + .0060 * (y / LARG) ** 2 * max(0, 1 - max(0, a - .24) / .12)
def _mat_planche(teinte):
    s = Mat('SK_grip'); o = s.n('ShaderNodeTexCoord').outputs['Object']; g = s.bruit(900, 2, .5, v=o); u = s.bruit((14, 9, 1), 6, .65, v=o); c = s.mix(s.pente(g, .3, .7), (.010, .010, .011), (.038, .038, .040)); c = s.mix(s.op('MULTIPLY', s.pente(u, .48, .68), .55), c, (.115, .105, .092)); f = s.bruit((60, 7, 1), 4, .6, v=o); c = s.mix(s.op('MULTIPLY', s.pente(f, .60, .72), .45), c, (.20, .18, .155)); s.relief(g, .0006); grip = s.fin(c, .93)
    s = Mat('SK_plis'); o = s.n('ShaderNodeTexCoord').outputs['UV']; z = s.op('MULTIPLY', s.comp(1, o), 7); w = s.n('ShaderNodeTexWhiteNoise', noise_dimensions='1D'); s.l(s.op('FLOOR', z), w.inputs['W']); c = s.mix(s.pente(w.outputs['Value'], .55, .60), (.46, .30, .165), teinte); c = s.mix(s.pente(s.op('ABSOLUTE', s.op('SUBTRACT', s.op('FRACT', z), .5)), .40, .5), c, (.12, .07, .04)); n = s.bruit((60, 60, 60), 5, v=s.n('ShaderNodeTexCoord').outputs['Object']); c = s.mix(s.op('MULTIPLY', s.pente(n, .52, .66), .6), c, (.33, .25, .17)); plis = s.fin(c, .7)
    s = Mat('SK_dessous'); o = s.n('ShaderNodeTexCoord').outputs['Object']; x = s.comp(0, o); y = s.comp(1, o); b = s.op('SINE', s.op('ADD', s.op('MULTIPLY', x, 26), s.op('MULTIPLY', y, 34))); c = s.mix(s.pente(b, .0, .02), teinte, (.72, .69, .60)); c = s.mix(s.pente(s.op('SINE', s.op('MULTIPLY', x, 13)), .93, .94), c, (.02, .02, .025)); r = s.bruit((5, 130, 1), 5, .7, v=o); mil = s.pente(s.op('ABSOLUTE', x), .17, .05); c = s.mix(s.op('MULTIPLY', s.op('MULTIPLY', s.pente(r, .47, .56), s.op('ADD', .35, mil)), .9), c, (.50, .345, .20)); dess = s.fin(c, .45, Coat_Weight=.25)
    s = Mat('SK_alu'); f = s.bruit(90, 6, .7); c = s.mix(s.pente(f, .4, .65), (.60, .60, .61), (.33, .32, .31)); s.relief(f, .0008); alu = s.fin(c, s.op('ADD', .24, s.op('MULTIPLY', f, .3)), Metallic=1)
    s = Mat('SK_roue'); o = s.n('ShaderNodeTexCoord').outputs['Object']; c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(45, 6, .65, v=o), .38, .66), .75), (.70, .665, .58), (.27, .235, .19)); roue = s.fin(c, .5, Subsurface_Weight=.08, Subsurface_Scale=.004)
    return grip, plis, dess, alu, roue, simple('SK_gomme', teinte, .6), simple('SK_acier', (.05, .05, .055), .35)
def planche(nom='PLANCHE', teinte=(.045, .16, .19), braque=0., bascule=0.):
    grip, plis, dess, alu, roue, gomme, acier = _mat_planche(teinte); par = bpy.data.objects.new(nom, None); col_().objects.link(par); T0, EP = .0655, .0108; nx, ny = 120, 14; L_ = []
    X = [-DEMI * math.cos(math.pi * i / nx) for i in range(nx + 1)]; V, F, M, UVs = [], [], [], []
    for x in X:
        w = max(.0015, _contour(x)); Y = [w * (2 * j / ny - 1) for j in range(ny + 1)]; ry = .0025
        V += [(x, y, T0 + EP + _creux(x, y)) for y in Y] + [(x, y, T0 + _creux(x, y)) for y in Y]
    m = 2 * (ny + 1)
    for i in range(nx):
        a, b = i * m, (i + 1) * m
        for j in range(ny): F.append((a + j, b + j, b + j + 1, a + j + 1)); M.append(0); F.append((a + ny + 1 + j, a + ny + 2 + j, b + ny + 2 + j, b + ny + 1 + j)); M.append(2)
        F.append((a, a + ny + 1, b + ny + 1, b)); M.append(1); F.append((a + ny, b + ny, b + 2 * ny + 1, a + 2 * ny + 1)); M.append(1)
    me = bpy.data.meshes.new(nom + '_bois'); me.from_pydata(V, [], F); [me.materials.append(q) for q in (grip, plis, dess)]; me.polygons.foreach_set('material_index', M); me.polygons.foreach_set('use_smooth', [k != 1 for k in M]); uv = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices: vi = me.loops[li].vertex_index; uv.data[li].uv = (V[vi][0], 1.0 if vi % m <= ny else 0.0)
    me.update(); o = bpy.data.objects.new(nom + '_bois', me); L_.append(o); col_().objects.link(o); b = o.modifiers.new('B', 'BEVEL'); b.width = .0022; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(50)
    v = Tas()
    for sx in (-1, 1):                                                 # visserie sur le grip
        for dx in (-.0265, .0265):
            for y in (-.0205, .0205): x = sx * AXE + dx; z = T0 + EP + _creux(x, y); v.tourne((x, y), [(0, z + .0011), (.0030, z + .0011), (.0040, z + .0002), (.0040, z - .001)], 14)
    L_.append(v.obj(nom + '_vis', acier, lisse=False))
    for sx in (-1, 1):
        e = bpy.data.objects.new(nom + '_truck', None); col_().objects.link(e); e.parent = par; e.location = (sx * AXE, 0, RROUE); e.rotation_euler = (bascule, 0, braque * sx)
        t = Tas(); t.tube([(0, y, 0) for y in np.linspace(-.066, .066, 23)], [.0095 + .0055 * math.exp(-(y / .022) ** 2) for y in np.linspace(-.066, .066, 23)], 20); t.tube([(0, 0, .002), (-sx * .012, 0, .014), (-sx * .022, 0, .022)], [.013, .010, .007], 14); h = t.obj(nom + '_hanger', alu, lisse=True); h.parent = e
        t = Tas(); t.tube([(0, y, 0) for y in (-.103, .103)], .0040, 12); t.tube([(0, y, 0) for y in (-.1035, -.0965)], .0068, 6); t.tube([(0, y, 0) for y in (.0965, .1035)], .0068, 6); h = t.obj(nom + '_axe', acier); h.parent = e
        for sy in (-1, 1):
            pr = [(.0045, .0140), (.0105, .0140), (.0112, .0115), (.0150, .0125), (.0215, .0145), (.0248, .0125), (.0262, .0085), (RROUE, .003), (RROUE, -.003), (.0262, -.0085), (.0248, -.0125), (.0215, -.0145), (.0150, -.0125), (.0112, -.0115), (.0105, -.0140), (.0045, -.0140)]
            t = Tas(); t.tourne((0, 0), pr, 48); t.V = [(a, c + sy * .0815, b) for a, b, c in t.V]; h = t.obj(nom + '_roue', roue, lisse=True); h.parent = e
            t = Tas(); t.tourne((0, 0), [(.0042, .0142), (.0070, .0142), (.0072, .0136), (.0098, .0136), (.0100, .0142), (.0108, .0142), (.0108, .010)], 32); t.V = [(a, sy * (.0815 + c), b) for a, b, c in t.V]; h = t.obj(nom + '_roulement', alu, lisse=False); h.parent = e
        t = Tas(); t.boite((sx * AXE, 0), (1, 0), .080, .054, T0 - .0068, T0 + .0004); t.boite((sx * AXE - sx * .004, 0), (1, 0), .044, .034, T0 - .014, T0 - .006); L_.append(t.obj(nom + '_embase', alu, biseau=.0022))
        t = Tas(); t.tube([(sx * (AXE - .004), 0, T0 - .010), (sx * (AXE - .014), 0, RROUE - .006)], .0042, 10); L_.append(t.obj(nom + '_pivot', acier)); t = Tas(); t.tube([(sx * (AXE - .006), 0, T0 - .014), (sx * (AXE - .009), 0, RROUE + .017)], .0115, 18); L_.append(t.obj(nom + '_gomme', gomme, biseau=.0015))
    for q in L_: q.parent = par
    return par
