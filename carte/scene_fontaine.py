"""Esplanade et fontaine Lartigue, version détaillée pour les vues proches. S'applique sur larvotto.blend (la map mesurée ne change pas).
Relevé sur les photos de 2009, 2013 et 2014 de larvotto_avant_renovation/references_spot. exec() depuis un script Blender, puis monter()."""
import bpy, bmesh, json, math, random, os, sys, numpy as np
from mathutils import Vector, Matrix, noise as MN
from mathutils.geometry import delaunay_2d_cdt
CARTE = os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else os.environ['CARTE']; sys.path.insert(0, CARTE)
import trace as T_std
import importlib.util as _iu
_s = _iu.spec_from_file_location('trace_l', CARTE + '/trace.py'); T = _iu.module_from_spec(_s); _s.loader.exec_module(T)
from shapely.geometry import Polygon, LineString, Point
ZE = T.Z_ESP; FX, FY = T.FONTAINE['c']; RD = random.Random(11); U = RD.uniform
VUE = Vector((.785, .619, 0)).normalized(); DROITE = Vector((VUE.y, -VUE.x, 0))          # axe de l'esplanade vers la fontaine, et sa droite (la mer)
def col_(): 
    c = bpy.data.collections.get('FONTAINE') or bpy.data.collections.new('FONTAINE')
    if c.name not in bpy.context.scene.collection.children: bpy.context.scene.collection.children.link(c)
    return c
def objet(nom, V, F, mat, biseau=0, lisse=False, seg=2, sub=0):
    m = bpy.data.meshes.new(nom); m.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(int(i) for i in f) for f in F]); m.update(); o = bpy.data.objects.new(nom, m); col_().objects.link(o)
    for q in (mat if isinstance(mat, (list, tuple)) else [mat]): m.materials.append(q)
    if lisse: m.polygons.foreach_set('use_smooth', [True] * len(m.polygons))
    if biseau: b = o.modifiers.new('B', 'BEVEL'); b.width = biseau; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(35); b.harden_normals = False
    if sub: q = o.modifiers.new('S', 'SUBSURF'); q.levels = q.render_levels = sub
    return o
class Tas:                                                             # accumulateur
    def __init__(s): s.V, s.F = [], []
    def add(s, V, F): i = len(s.V); s.V += [tuple(v) for v in V]; s.F += [tuple(k + i for k in f) for f in F]
    def boite(s, c, u, lx, ly, z0, z1, jeu=0):
        u = Vector((u[0], u[1])).normalized(); n = Vector((-u.y, u.x)); P = [(c[0] + u.x * a * lx / 2 + n.x * b * ly / 2 + U(-jeu, jeu), c[1] + u.y * a * lx / 2 + n.y * b * ly / 2 + U(-jeu, jeu), z + (U(-jeu, jeu) if z > z0 else 0)) for z in (z0, z1) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        s.add(P, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    def tube(s, pts, r, n=12, plat=1, bout=True):
        P = [Vector(p) for p in pts]; k = len(P); R = []
        for i, p in enumerate(P):
            d = (P[min(i + 1, k - 1)] - P[max(i - 1, 0)]).normalized(); a = d.cross(Vector((0, 0, 1))); a = Vector((1, 0, 0)) if a.length < 1e-3 else a.normalized(); b = a.cross(d); q = r[i] if hasattr(r, '__len__') else r
            R += [p + a * math.cos(t) * q + b * math.sin(t) * q * plat for t in np.arange(n) * 2 * math.pi / n]
        F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(k - 1) for j in range(n)]
        s.add(R, F + ([tuple(range(n))[::-1], tuple((k - 1) * n + j for j in range(n))] if bout else []))
    def tourne(s, c, prof, n=96, a0=0, a1=2 * math.pi, bruit=None):       # profil (r, z) autour de c
        plein = abs(a1 - a0 - 2 * math.pi) < 1e-6; A = np.linspace(a0, a1, n, endpoint=not plein); m = len(prof); V = [(c[0] + r * math.cos(a), c[1] + r * math.sin(a), z) for r, z in prof for a in A]
        s.add(V, [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m - 1) for j in range(n if plein else n - 1)])
    def obj(s, nom, mat, **k): return objet(nom, s.V, s.F, mat, **k) if s.V else None

# ------------------------------------------------------------------ matières : tout est calculé, usure comprise
class Mat:
    def __init__(s, nom):
        s.m = bpy.data.materials.new(nom); s.m.use_nodes = True; s.t = s.m.node_tree; s.b = next(n for n in s.t.nodes if n.type == 'BSDF_PRINCIPLED'); s.g = s.n('ShaderNodeNewGeometry'); s.P = s.g.outputs['Position']; s.h = None
    def n(s, t, **k):
        q = s.t.nodes.new(t); [setattr(q, a, b) for a, b in k.items()]; return q
    def l(s, a, b): s.t.links.new(a, b)
    def val(s, q, i, v): (s.l(v, q.inputs[i]) if hasattr(v, 'is_output') else setattr(q.inputs[i], 'default_value', v))
    def ech(s, v, e): q = s.n('ShaderNodeMapping'); s.l(v, q.inputs[0]); q.inputs['Scale'].default_value = e if isinstance(e, (tuple, list)) else (e,) * 3; return q.outputs[0]
    def bruit(s, e=1, d=6, r=.55, dist=0, v=None, w=None): q = s.n('ShaderNodeTexNoise'); s.l(s.ech(v or s.P, e), q.inputs['Vector']); q.inputs['Scale'].default_value = 1; q.inputs['Detail'].default_value = d; q.inputs['Roughness'].default_value = r; q.inputs['Distortion'].default_value = dist; return q.outputs[0]
    def vor(s, e, f='F1', v=None, sortie='Distance'): q = s.n('ShaderNodeTexVoronoi', feature=f); s.l(s.ech(v or s.P, e), q.inputs['Vector']); q.inputs['Scale'].default_value = 1; return q.outputs[sortie]
    def pente(s, v, a, b, c=0, d=1, lisse=True):
        q = s.n('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP' if lisse else 'LINEAR'; s.val(q, 0, v)
        for i, x in enumerate((a, b, c, d)): s.val(q, i + 1, x)
        return q.outputs[0]
    def op(s, o, a, b=0): q = s.n('ShaderNodeMath', operation=o); s.val(q, 0, a); s.val(q, 1, b); return q.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        q = s.n('ShaderNodeMix', data_type='RGBA', blend_type=mode); s.val(q, 0, f)
        for i, x in ((6, a), (7, b)): s.val(q, i, (*x, 1) if isinstance(x, tuple) else x)
        return q.outputs[2]
    def comp(s, i, v=None): q = s.n('ShaderNodeSeparateXYZ'); s.l(v or s.P, q.inputs[0]); return q.outputs[i]
    def arete(s, r=.012):                                                # 1 sur les arêtes : usure et éclats
        q = s.n('ShaderNodeBevel', samples=6); q.inputs[0].default_value = r; d = s.n('ShaderNodeVectorMath', operation='DOT_PRODUCT'); s.l(q.outputs[0], d.inputs[0]); s.l(s.g.outputs['Normal'], d.inputs[1]); return s.pente(d.outputs['Value'], .995, .86)
    def relief(s, h, dist, force=1):
        q = s.n('ShaderNodeBump'); q.inputs['Strength'].default_value = force; q.inputs['Distance'].default_value = dist; s.l(h, q.inputs['Height']); (s.h and s.l(s.h, q.inputs['Normal'])); s.h = q.outputs[0]; s.l(s.h, s.b.inputs['Normal'])
    def fin(s, c=None, r=None, **k):
        if c is not None: s.val(s.b, 'Base Color', (*c, 1) if isinstance(c, tuple) else c)
        if r is not None: s.val(s.b, 'Roughness', r)
        for a, v in k.items(): s.val(s.b, a.replace('_', ' '), v)
        return s.m
def pierre(nom, a, b, rug=.55, veines=.5, sale=.6, pied=ZE, cire=False, coul=(.10, .085, .07)):
    """Travertin / marbre : veines, pores, salissure basse, coulures, arêtes éclatées, cire et traces de trucks si cire."""
    s = Mat(nom); g = s.bruit(.7, 5); f = s.bruit(9, 8, .62); v = s.bruit((1.6, 1.6, 22), 6, .6, .8); c = s.mix(s.pente(g, .35, .65), a, b); c = s.mix(s.op('MULTIPLY', s.pente(v, .42, .62), veines), c, tuple(x * .74 for x in b)); c = s.mix(s.op('MULTIPLY', s.pente(f, .45, .7), .35), c, tuple(min(1, x * 1.12) for x in a))
    por = s.op('MULTIPLY', s.pente(s.vor((46, 46, 120)), .20, .05), s.pente(s.bruit(5, 3), .48, .62)); c = s.mix(s.op('MULTIPLY', por, .65), c, tuple(x * .42 for x in b))
    z = s.comp(2); bas = s.op('MULTIPLY', s.pente(z, pied + .22, pied - .01), s.pente(s.bruit(3.5, 6), .34, .62)); cou = s.op('MULTIPLY', s.pente(s.bruit((5, 5, .35), 6, .62), .50, .68), .8); d = s.op('MULTIPLY', s.op('MAXIMUM', bas, cou), sale); c = s.mix(d, c, coul)
    e = s.arete(); ec = s.op('MULTIPLY', e, s.pente(s.bruit(26, 5, .7), .42, .58)); c = s.mix(s.op('MULTIPLY', ec, .55), c, tuple(min(1, x * 1.18) for x in a)); r = s.op('ADD', rug, s.op('MULTIPLY', s.op('SUBTRACT', f, .5), .5)); h = s.op('SUBTRACT', s.op('ADD', s.op('MULTIPLY', f, .5), s.op('MULTIPLY', s.bruit(120, 3), .25)), s.op('ADD', s.op('MULTIPLY', por, 1.2), s.op('MULTIPLY', ec, 1.5)))
    if cire:                                                           # l'attribut « ledge » vaut 1 sur l'arête ridée
        at = s.n('ShaderNodeAttribute', attribute_name='ledge').outputs['Fac']; lg = s.n('ShaderNodeAttribute', attribute_name='long').outputs['Fac']; cv = s.n('ShaderNodeCombineXYZ'); s.l(lg, cv.inputs[0]); s.l(at, cv.inputs[1]); zone = s.pente(s.bruit((.55, .3, 1), 3, .5, v=cv.outputs[0]), .28, .46); ray = s.bruit((3.2, 60, 1), 6, .7, v=cv.outputs[0]); w = s.op('MULTIPLY', s.pente(at, .72, .97), s.op('ADD', s.op('MULTIPLY', zone, .62), s.op('MULTIPLY', s.pente(ray, .46, .60), .45))); w = s.op('MINIMUM', w, 1)
        c = s.mix(s.op('MULTIPLY', w, .82), c, (.040, .034, .030)); al = s.op('MULTIPLY', s.pente(at, .90, .995), s.pente(s.bruit((1.4, 90, 1), 5, .75, v=cv.outputs[0]), .55, .66)); c = s.mix(s.op('MULTIPLY', al, .6), c, (.55, .55, .56)); r = s.op('SUBTRACT', r, s.op('MULTIPLY', w, .30))
    s.relief(h, .0035); return s.fin(c, r, Specular_IOR_Level=.4)
def metal(nom, c, r=.35, m=1, patine=None, e=30):
    s = Mat(nom); f = s.bruit(e, 6, .65); g = s.bruit(3, 4)
    if patine: k = s.op('MAXIMUM', s.pente(g, .46, .66), s.pente(s.bruit((14, 14, 1.6), 5, .6), .54, .70)); cc = s.mix(s.op('MULTIPLY', k, .8), c, patine); s.val(s.b, 'Metallic', s.op('MULTIPLY', m, s.op('SUBTRACT', 1, s.op('MULTIPLY', k, .75)))); rr = s.op('ADD', r, s.op('MULTIPLY', k, .35))
    else: cc = s.mix(s.op('MULTIPLY', s.pente(g, .4, .7), .3), c, tuple(x * .6 for x in c)); s.b.inputs['Metallic'].default_value = m; rr = s.op('ADD', r, s.op('MULTIPLY', s.op('SUBTRACT', f, .5), .35))
    s.relief(f, .0012); return s.fin(cc, rr)
def simple(nom, c, r=.6, **k):
    s = Mat(nom); return s.fin(s.mix(s.op('MULTIPLY', s.pente(s.bruit(6, 6), .4, .7), .35), c, tuple(x * .62 for x in c)), s.op('ADD', r, s.op('MULTIPLY', s.op('SUBTRACT', s.bruit(24), .5), .3)), **k)
MX = {}
def matieres():
    MX['trav'] = pierre('F_travertin', (.70, .585, .46), (.60, .48, .365), .55, .55, .55); MX['banc'] = pierre('F_banc', (.62, .57, .50), (.52, .47, .405), .52, .4, .55, cire=True); MX['bloc'] = pierre('F_bloc', (.60, .50, .40), (.50, .41, .32), .65, .6, .8)
    MX['or'] = metal('F_main_courante', (.78, .56, .30), .30); MX['bronze'] = metal('F_bronze', (.085, .060, .036), .38, .85, (.10, .135, .10)); MX['bronze2'] = metal('F_bronze_plateau', (.10, .078, .05), .42, .8, (.13, .165, .125)); MX['inox'] = metal('F_alu', (.62, .62, .62), .35)
    MX['blanc'] = simple('F_blanc', (.80, .79, .75), .4); MX['vert'] = simple('F_filet_vert', (.012, .085, .050), .55); MX['bois'] = simple('F_bois_sombre', (.070, .045, .030), .5); MX['noir'] = simple('F_noir', (.012, .012, .013), .6); MX['rouge'] = metal('F_rouge', (.52, .030, .022), .35, .0)
    s = Mat('F_bassin'); p = s.bruit(2.2, 6, .6); c = s.mix(s.pente(p, .35, .7), (.30, .27, .235), (.16, .145, .13)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((9, 9, 1), 6, .65), .5, .66), .6), c, (.42, .39, .34)); s.relief(s.bruit(18, 6), .003); MX['bassin'] = s.fin(c, s.op('ADD', .35, s.op('MULTIPLY', p, .3)), Metallic=.25)
    s = Mat('F_fond_bassin'); c = s.mix(s.pente(s.bruit(1.3, 5), .35, .65), (.34, .43, .33), (.22, .33, .26)); MX['fond'] = s.fin(c, .7)
    # béton sculpté : traces de calcaire, rouille, algues, coulures verticales
    s = Mat('F_beton_sculpte'); g = s.bruit(1.1, 6, .6); c = s.mix(s.pente(g, .32, .68), (.56, .545, .50), (.37, .365, .345)); v1 = s.bruit((6, 6, .28), 7, .65, .3); v2 = s.bruit((2.6, 2.6, .20), 6, .6, .5)
    c = s.mix(s.op('MULTIPLY', s.pente(v1, .50, .66), .75), c, (.72, .71, .68)); c = s.mix(s.op('MULTIPLY', s.op('MULTIPLY', s.pente(v2, .52, .66), s.pente(s.bruit(.8, 3), .42, .62)), .85), c, (.30, .155, .060)); hz = s.comp(2); c = s.mix(s.op('MULTIPLY', s.op('MULTIPLY', s.pente(s.bruit((3, 3, .5), 5), .48, .64), s.pente(hz, ZE + 1.7, ZE + 2.8)), .8), c, (.25, .31, .19)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((8, 8, .5), 6, .7), .56, .70), .65), c, (.085, .085, .080)); s.relief(s.op('ADD', s.bruit(14, 8, .65), s.op('MULTIPLY', s.bruit((90, 90, 4), 3), .3)), .010); MX['beton'] = s.fin(c, .82)
    s = Mat('F_dentelle_or'); c = s.mix(s.pente(s.bruit((9, 9, 3), 6, .65), .36, .62), (.60, .42, .17), (.36, .22, .085)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((5, 5, 1), 5), .54, .66), .7), c, (.55, .52, .44)); s.relief(s.bruit(40, 5), .006); MX['dentelle'] = s.fin(c, .6, Metallic=.15)
    # façade crème : grandes plaques, joints fins, coulures sous la corniche
    s = Mat('F_facade'); uv = s.n('ShaderNodeUVMap', uv_map='UV').outputs[0]; q = s.n('ShaderNodeTexBrick'); s.l(uv, q.inputs[0]); q.inputs['Scale'].default_value = 1; q.inputs['Brick Width'].default_value = 1.18; q.inputs['Row Height'].default_value = .56; q.inputs['Mortar Size'].default_value = .0035; q.inputs['Mortar Smooth'].default_value = .4; q.inputs['Color1'].default_value = (.78, .66, .49, 1); q.inputs['Color2'].default_value = (.72, .60, .435, 1); q.inputs['Mortar'].default_value = (.50, .41, .30, 1); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(1.4, 6), .4, .7), .5), q.outputs[0], (.80, .70, .55)); z = s.comp(2); c = s.mix(s.op('MULTIPLY', s.op('MULTIPLY', s.pente(s.bruit((7, 7, .3), 6, .65), .50, .66), s.pente(z, ZE + 2.6, ZE + 4.4)), .5), c, (.36, .30, .22)); s.relief(q.outputs['Fac'], -.003); s.relief(s.bruit(60, 5), .0018); MX['facade'] = s.fin(c, .8)
    MX['corniche'] = simple('F_corniche', (.66, .40, .22), .8)
    s = Mat('F_vitre_verte'); c = s.mix(s.pente(s.bruit((1.5, 1.5, .8), 4, .5, 1), .42, .60), (.010, .060, .042), (.035, .17, .12)); MX['vitre'] = s.fin(c, .06, Specular_IOR_Level=.8, Coat_Weight=.6)
    # eau du bassin et eau vive
    s = Mat('F_eau'); o = s.bruit(5.0, 3, .5, .6); o2 = s.bruit(17, 2, .5, .4); q = s.n('ShaderNodeVectorMath', operation='DISTANCE'); s.l(s.P, q.inputs[0]); q.inputs[1].default_value = (FX, FY, ZE + .27); w = s.op('SINE', s.op('ADD', s.op('MULTIPLY', q.outputs['Value'], 34), s.op('MULTIPLY', o, 9))); am = s.pente(q.outputs['Value'], 3.8, .6); s.relief(s.op('ADD', s.op('ADD', o, s.op('MULTIPLY', o2, .35)), s.op('MULTIPLY', s.op('MULTIPLY', w, am), .22)), .055); MX['eau'] = s.fin((.80, .93, .86), .015, Transmission_Weight=1, IOR=1.333)
    s = Mat('F_eau_vive'); MX['jet'] = s.fin((.93, .97, .99), .12, Transmission_Weight=.55, IOR=1.33, Specular_IOR_Level=.8); MX['ecume'] = simple('F_ecume', (.88, .91, .92), .35, Transmission_Weight=.25, Subsurface_Weight=.3)
    # marbre de l'esplanade : lames en travers, teintes par paquets, joints, traces de roues, taches, sable
    s = Mat('F_esplanade'); uv = s.n('ShaderNodeUVMap', uv_map='UVMap').outputs[0]; uv = s.ech(uv, 8.0); br = []
    dec = s.n('ShaderNodeTexBrick'); s.l(uv, dec.inputs[0]); dec.offset = .37; dec.offset_frequency = 3; dec.squash = 1.0
    for k, v in (('Scale', 1), ('Brick Width', 2.7), ('Row Height', .30), ('Mortar Size', .0032), ('Mortar Smooth', .25), ('Color1', (0, 0, 0, 1)), ('Color2', (1, 1, 1, 1)), ('Mortar', (.5, .5, .5, 1))): dec.inputs[k].default_value = v
    y = s.comp(1, uv); x = s.comp(0, uv); lig = s.op('FLOOR', s.op('DIVIDE', y, .30)); wn = s.n('ShaderNodeTexWhiteNoise', noise_dimensions='1D'); s.l(lig, wn.inputs['W']); ton = s.op('ADD', s.op('MULTIPLY', s.n('ShaderNodeSeparateColor').outputs[0], 0), s.op('MULTIPLY', wn.outputs['Value'], .40)); sc_ = s.n('ShaderNodeSeparateColor'); s.l(dec.outputs[0], sc_.inputs[0]); ton = s.op('ADD', ton, s.op('MULTIPLY', sc_.outputs[0], .60)); pq = s.bruit((.10, .55, 1), 2, .5, v=uv); ton = s.op('ADD', s.op('MULTIPLY', ton, .55), s.op('MULTIPLY', s.pente(pq, .38, .62), .45))
    rp = s.n('ShaderNodeValToRGB'); s.l(ton, rp.inputs[0]); e = rp.color_ramp.elements; e[0].position = .10; e[0].color = (.135, .120, .108, 1); e[1].position = .92; e[1].color = (.400, .372, .338, 1); q = e.new(.5); q.color = (.262, .240, .216, 1); c = rp.outputs[0]
    ve = s.bruit((1.1, 38, 1), 7, .62, .5, v=uv); c = s.mix(s.op('MULTIPLY', s.pente(ve, .44, .64), .32), c, (.56, .52, .465)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit((2.0, 26, 1), 6, .6, 1.2, v=uv), .55, .68), .45), c, (.16, .135, .115)); po = s.op('MULTIPLY', s.pente(s.vor((70, 160, 1), v=uv), .22, .06), s.pente(s.bruit(4, 4, v=uv), .5, .62)); c = s.mix(s.op('MULTIPLY', po, .6), c, (.10, .085, .07))
    sal = s.pente(s.bruit(.33, 7, .62, .4), .46, .72); c = s.mix(s.op('MULTIPLY', sal, .42), c, (.150, .130, .112)); ta = s.op('MULTIPLY', s.pente(s.vor(.62), .085, .045), s.pente(s.bruit(1.7, 4), .44, .52)); c = s.mix(s.op('MULTIPLY', ta, .75), c, (.085, .073, .064)); gum = s.pente(s.vor(1.35), .021, .015); c = s.mix(s.op('MULTIPLY', gum, .7), c, (.07, .065, .062))
    ro = s.n('ShaderNodeMapping'); s.l(uv, ro.inputs[0]); ro.inputs['Rotation'].default_value[2] = .16; tr = s.bruit((95, .22, 1), 3, .5, .15, v=ro.outputs[0]); tr = s.op('MULTIPLY', s.pente(tr, .655, .70), s.pente(s.bruit(.5, 3, v=uv), .46, .60)); c = s.mix(s.op('MULTIPLY', tr, .75), c, (.075, .068, .063)); jo = dec.outputs['Fac']; c = s.mix(s.op('MULTIPLY', jo, .85), c, (.085, .072, .060)); sab = s.op('MULTIPLY', s.pente(s.bruit(.55, 5), .56, .74), s.pente(s.bruit(210, 2), .56, .64)); c = s.mix(s.op('MULTIPLY', sab, .75), c, (.50, .42, .31))
    r = s.op('ADD', .40, s.op('ADD', s.op('MULTIPLY', sal, .20), s.op('MULTIPLY', s.op('SUBTRACT', ve, .5), .35))); r = s.op('ADD', r, s.op('MULTIPLY', s.op('MAXIMUM', jo, sab), .35)); s.relief(s.op('SUBTRACT', s.op('ADD', s.op('MULTIPLY', ton, .35), s.op('MULTIPLY', s.bruit((40, 160, 1), 4, v=uv), .16)), s.op('ADD', jo, s.op('MULTIPLY', po, .4))), .0035); MX['sol'] = s.fin(c, r, Specular_IOR_Level=.45)

# ------------------------------------------------------------------ nettoyage de la version simplifiée
def retirer():
    a, b = (np.array(p) for p in T.MUR_ARCADES); u = (b - a) / np.linalg.norm(b - a); nr = np.array([u[1], -u[0]]); nr = nr if (np.array([FX, FY]) - a) @ nr > 0 else -nr; L = np.linalg.norm(b - a)
    def filtre(nom, test):
        o = bpy.data.objects.get(nom)
        if not o: return
        bm = bmesh.new(); bm.from_mesh(o.data); mats = [m.name.split('.')[0] for m in o.data.materials]; X = [f for f in bm.faces if test(f.calc_center_median(), mats[f.material_index] if mats else '')]; bmesh.ops.delete(bm, geom=X, context='FACES'); bm.to_mesh(o.data); bm.free(); print('retire', nom, len(X))
    bm_ = [LineString(l) for _, l in lignes_mer()]; filtre('jeu_mobilier', lambda c, m: c.x > 14 or min(l.distance(Point(c.x, c.y)) for l in bm_) < 1.35); filtre('jeu_barreaux', lambda c, m: True); filtre('details', lambda c, m: m == 'cire')
    def mur(c, m): p = np.array([c.x, c.y]) - a; s, t = p @ u, p @ nr; return -.6 < s < L + .6 and -3.6 < t < 3.2 and c.z > ZE - 1.8
    filtre('jeu_murs', mur); n = 0
    for o in list(bpy.data.objects):
        if o.name.startswith('perso_') or (o.name.startswith('buis') and (o.location.xy - Vector((80.5, 37.5))).length < 9 and o.location.z < ZE + .5): bpy.data.objects.remove(o, do_unlink=True); n += 1
    print('objets retirés', n)
    s = bpy.data.objects['jeu_sol'].data; i = [m.name.split('.')[0] for m in s.materials].index('esplanade'); s.materials[i] = MX['sol']

# ------------------------------------------------------------------ bancs
def dalle(nom, L, larg, z0, z1, mat, cote=1, pas=3.0, joint=.007):
    """Dalles de banc le long d'une ligne ; attributs ledge (1 sur l'arête côté esplanade) et long (m)."""
    G = LineString(L); V, F, A, B = [], [], [], []; s = 0; k = 0
    while s < G.length - .2:
        e = min(G.length, s + pas); n = max(2, int((e - s) / .10)); X = np.linspace(s + joint / 2, e - joint / 2, n + 1); dz = U(-.0018, .0018); i0 = len(V); pr = [(-larg / 2, z0), (-larg / 2, z1), (-larg / 2 + .05, z1), (0, z1), (larg / 2 - .05, z1), (larg / 2, z1), (larg / 2, z0)]
        for x in X:
            p = G.interpolate(x); q = G.interpolate(min(G.length, x + .05)); r = G.interpolate(max(0, x - .05)); d = Vector((q.x - r.x, q.y - r.y)).normalized(); no = Vector((-d.y, d.x)) * cote
            for t, z in pr:
                a = 0
                if t == larg / 2: ec = max(0, MN.noise(Vector((x * 7, k * 3.1, 2))) - .28) * .035 + max(0, MN.noise(Vector((x * 26, k, 9))) - .30) * .012; t2 = t - ec; a = 1; z2 = z - (ec * .8 if z == z1 else 0)
                else: t2, z2 = t, z; a = .55 if t == larg / 2 - .05 else 0
                V.append((p.x + no.x * t2, p.y + no.y * t2, z2 + dz)); A.append(a); B.append(x)
        m = len(pr)
        for j in range(n): F += [(i0 + j * m + q, i0 + (j + 1) * m + q, i0 + (j + 1) * m + (q + 1) % m, i0 + j * m + (q + 1) % m) for q in range(m)]
        F += [tuple(i0 + q for q in range(m)), tuple(i0 + n * m + q for q in range(m))[::-1]]; s = e; k += 1
    if cote > 0: F = [f[::-1] for f in F]
    o = objet(nom, V, F, mat, biseau=.007, seg=2)
    for nm, D in (('ledge', A), ('long', B)): o.data.attributes.new(nm, 'FLOAT', 'POINT').data.foreach_set('value', D)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); return o
def ligne(L, s0, s1): G = LineString(L); s0, s1 = max(0, s0), min(G.length, s1); return [G.interpolate(s0).coords[0]] + [p for p in L if s0 + .01 < G.project(Point(p)) < s1 - .01] + [G.interpolate(s1).coords[0]]
def decal(L, d): g = LineString(L).parallel_offset(abs(d), 'left' if d > 0 else 'right', join_style=2); c = list(g.coords); return c if (Point(c[0]).distance(Point(L[0])) < Point(c[-1]).distance(Point(L[0]))) else c[::-1]
def pas_long(L, pas, d0=0):
    G = LineString(L)
    for s in np.arange(d0, G.length, pas): p, q = G.interpolate(s), G.interpolate(min(G.length, s + .1)); r = G.interpolate(max(0, s - .1)); yield p.x, p.y, Vector((q.x - r.x, q.y - r.y)).normalized()
BANC_Z = ZE + .47
def lignes_mer():
    M = LineString(T.ESP_MER); t = sorted(M.project(Point(p)) for p in ((-109, -120), (-56, -69.6), (3, -21.5), (47, 13))); b = [T.BANC_DEBUT] + [v for q in t for v in (q - 1.1, q + 1.1)] + [M.length - .3]
    return [('e', ligne(T.ESP_MER, s0, s1)) for s0, s1 in zip(b[::2], b[1::2])] + [('s', T.BANC_SUD)]
def bancs():
    M = LineString(T.ESP_MER); t = M.project(Point(47, 13)); blocs, sup, rail_, bar = Tas(), Tas(), Tas(), Tas()
    for _, l_ in lignes_mer():
        L = decal(l_, .34); dalle('F_banc_mer', L, .58, BANC_Z - .165, BANC_Z, MX['banc'])
        for x, y, d in pas_long(L, 1.95, .45): blocs.boite((x, y), d, .36, .46, ZE - .02, BANC_Z - .165, .003)
        R = decal(L, -.60); rail_.tube([(*p, ZE + .985) for p in [LineString(R).interpolate(q).coords[0] for q in np.linspace(0, LineString(R).length, max(12, int(LineString(R).length / 1.6)))]], .052, 16, .55)
        for x, y, d in pas_long(L, 1.30, .3):                           # consoles inclinées en métal doré
            n = Vector((d.y, -d.x)); a, b = Vector((x, y)) + n * .20, Vector((x, y)) + n * .60; w = Vector((d.x, d.y, 0)) * .028; e = Vector((n.x, n.y, 0)); P = [Vector((*a, BANC_Z - .02)) - e * .05, Vector((*a, BANC_Z - .02)) + e * .05, Vector((*b, ZE + .955)) + e * .038, Vector((*b, ZE + .955)) - e * .038]; sup.add([p + w * k for k in (-1, 1) for p in P], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)])
        for x, y, d in pas_long(decal(L, -.14), .13, .05): bar.tube([(x, y, ZE), (x, y, BANC_Z - .16)], .007, 6)
    blocs.obj('F_blocs_mer', MX['bloc'], biseau=.010); sup.obj('F_consoles', MX['or'], biseau=.004); rail_.obj('F_main_courante', MX['or'], lisse=True); bar.obj('F_barreaux', MX['noir'])
    # banc droit devant la fontaine : linteau de travertin sur dés, lames sombres en retrait
    c = Vector((FX, FY, 0)) - VUE * 7.3; L = [tuple((c + DROITE * k)[:2]) for k in (-4.9, 4.9)]; dalle('F_banc_fontaine', L, .50, ZE + .33, ZE + .46, MX['banc'], cote=1, pas=2.45); de, bo = Tas(), Tas()
    for k in np.linspace(-4.62, 4.62, 5): de.boite(tuple((c + DROITE * k)[:2]), DROITE, .44, .46, ZE - .02, ZE + .33, .003)
    for j in range(4):
        m = -4.62 + 2.31 * (j + .5); 
        for z in (.09, .17, .25): bo.boite(tuple((c + DROITE * m + VUE * .12)[:2]), DROITE, 1.86, .035, ZE + z, ZE + z + .055)
    de.obj('F_des_fontaine', MX['trav'], biseau=.010); bo.obj('F_lames', MX['bois'], biseau=.004)
    # banc de gauche, près de la haie
    c = Vector((55.6, 30.9, 0)); L = [tuple((c + VUE * k)[:2]) for k in (-2.4, 2.4)]; dalle('F_banc_gauche', L, .52, ZE + .33, ZE + .47, MX['banc'], cote=-1, pas=2.4); de = Tas(); [de.boite(tuple((c + VUE * k)[:2]), VUE, .42, .46, ZE - .02, ZE + .33, .003) for k in (-2.0, 0, 2.0)]; de.obj('F_des_gauche', MX['trav'], biseau=.010)

# ------------------------------------------------------------------ la fontaine de Guy Lartigue
def dentelle(t, c, r, haut, n, sens=None):                              # dentelle de bronze coulé qui pend sous les plateaux
    P = []
    for _ in range(n):
        a = U(0, 6.283) if sens is None else sens + RD.gauss(0, .85); h = U(0, 1) ** 1.5; q = r * (1 - h) ** .75 * U(.45, .98) + .04; P.append(Vector((c.x + math.cos(a) * q, c.y + math.sin(a) * q, c.z - .02 - h * haut)))
    for p in P: 
        m = bmesh.new(); bmesh.ops.create_icosphere(m, subdivisions=1, radius=U(.010, .024)); m.verts.index_update(); t.add([(v.co.x + p.x, v.co.y + p.y, v.co.z * U(.8, 1.5) + p.z) for v in m.verts], [[v.index for v in f.verts] for f in m.faces]); m.free()
        for q in sorted(P, key=lambda q: (q - p).length)[1:4]:
            if (q - p).length < r * .55: mi = (p + q) / 2 + Vector((U(-.012, .012), U(-.012, .012), U(-.012, .012))); t.tube([p, mi, q], [U(.007, .013), U(.005, .009), U(.007, .013)], 5)
def fontaine():
    C = (FX, FY); t = Tas(); t.tourne(C, [(4.10, ZE - .02), (4.62, ZE + .34), (4.60, ZE + .375), (4.52, ZE + .385), (4.06, ZE + .315), (4.02, ZE + .29), (4.0, ZE - .30)], 128); o = t.obj('F_margelle', MX['bassin'], lisse=False, biseau=.006); j = Tas()
    for a in np.linspace(0, 2 * math.pi, 34, endpoint=False): d = Vector((math.cos(a), math.sin(a), 0)); j.tube([Vector((*C, 0)) + d * r + Vector((0, 0, z)) for r, z in ((4.11, ZE), (4.622, ZE + .34), (4.602, ZE + .377), (4.52, ZE + .387), (4.06, ZE + .317))], .0045, 5)
    j.obj('F_joints_margelle', MX['noir']); t = Tas(); t.tourne(C, [(.001, ZE - .22), (2, ZE - .22), (4.01, ZE - .22)], 96); t.obj('F_fond', MX['fond']); t = Tas(); t.tourne(C, [(r, ZE + .27) for r in np.linspace(.001, 4.05, 40)], 160); t.obj('F_eau', MX['eau'], lisse=True)
    e1, e2 = -DROITE * .55 + VUE * -.25, VUE * .8; e1.normalize(); e2 = Vector((-e1.y, e1.x, 0)); O = Vector((*C, ZE + .27)); W = lambda x, y, z: O + e1 * x + e2 * y + Vector((0, 0, z))
    COL = {1: (0, 0, 6.70, 5.36), 2: (.17, .42, 5.72, 4.70), 3: (.36, -.26, 5.44, 4.42), 4: (-.48, .30, 4.41, 3.00), 5: (-.62, -.22, 3.54, 2.28), 6: (.62, .18, 2.45, 1.95)}
    PLAT = [(1, .0, 5.36, .31), (2, .02, 4.70, .34), (3, .03, 4.42, .34), (2, .10, 3.61, .25), (4, .07, 2.97, .40), (5, -.03, 2.28, .46), (6, .06, 1.95, .26), (1, -.13, 1.52, .47), (2, .10, 1.06, .58), (3, -.16, .70, .82), (5, -.18, .55, .27)]
    co, pl, de = Tas(), Tas(), Tas()
    for x, y, h, zc in COL.values(): n = 26; Z = np.linspace(-.5, zc, n); co.tube([W(x + .006 * math.sin(z * 1.7), y, z) for z in Z], [.058 + .004 * math.sin(z * 5) for z in Z], 16); co.tube([W(x, y, zc), W(x, y, zc + .05), W(x, y, zc + .10), W(x, y, h)], [.075, .070, .040, .036], 14)
    for k, dx, z, r in PLAT:
        x, y = COL[k][:2]; c = W(x + dx, y + dx * .6, z); n = 56; ph = U(0, 6); V, F = [], []
        prof = [(.05, -.050), (r * .55, -.032), (r * .97, -.010), (r, .008), (r * .985, .022), (r * .90, .012), (r * .5, -.008), (.02, -.012)]
        for q, dz in prof:
            for a in np.linspace(0, 2 * math.pi, n, endpoint=False): b = 1 + .030 * math.sin(3 * a + ph) + .018 * math.sin(7 * a + ph * 2) + .010 * MN.noise(Vector((a * 6, r * 9, 1))); V.append((c.x + math.cos(a) * q * b, c.y + math.sin(a) * q * b, c.z + dz + .014 * q * math.sin(2 * a + ph)))
        F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(prof) - 1) for j in range(n)] + [tuple(range(n))[::-1], tuple((len(prof) - 1) * n + j for j in range(n))]; pl.add(V, F); dentelle(de, c, r * .92, .30 + r * .45, int(46 + 90 * r), U(0, 6.28))
    co.obj('F_colonnes', MX['bronze'], lisse=True); pl.obj('F_plateaux', MX['bronze2'], lisse=True); de.obj('F_dentelles', MX['bronze'], lisse=True)
    # l'eau : bouillons au sommet, filets, gouttes, écume
    fil, gou = Tas(), []; ICO = bmesh.new(); bmesh.ops.create_icosphere(ICO, subdivisions=1, radius=1); ICO.verts.index_update(); iv = np.array([v.co[:] for v in ICO.verts]); fi = [[v.index for v in f.verts] for f in ICO.faces]; ICO.free()
    for x, y, h, zc in COL.values():
        for q in range(150): a, z = U(0, 6.28), U(0, 1) ** 1.6 * (.20 + .07 * h * .4); w = .012 + .045 * math.sin(math.pi * min(1, z * 3 + .1)); p = W(x, y, h + z); gou.append((p.x + math.cos(a) * w * U(0, 1), p.y + math.sin(a) * w * U(0, 1), p.z, U(.005, .016), U(.9, 1.6)))
        for q in range(9):
            a = U(0, 6.28); z0 = h - U(0, .1); z1 = zc + .02; Z = np.linspace(z0, z1, 26); fil.tube([W(x, y, z) + Vector((math.cos(a + z * .5), math.sin(a + z * .5), 0)) * (.040 + .010 * MN.noise(Vector((z * 6, a, 3)))) for z in Z], [max(.0012, .0050 + .0055 * MN.noise(Vector((z * 11, a * 5, 1)))) for z in Z], 6)
    PC = [(W(COL[k][0] + dx, COL[k][1] + dx * .6, z), r) for k, dx, z, r in PLAT]; IMP = []
    for c, r in PC:
        gros = U(0, 6.28)
        for q in range(int(10 + 46 * r)):
            a = gros + RD.gauss(0, .9) if q % 3 else U(0, 6.28); p = c + Vector((math.cos(a), math.sin(a), 0)) * r; v0 = U(.10, .55); zb = O.z; 
            for c2, r2 in PC:
                if c2.z < p.z - .08 and (Vector((p.x, p.y)) - Vector((c2.x, c2.y))).length < r2 * .95: zb = max(zb, c2.z + .02)
            H = p.z - zb; tt = math.sqrt(2 * max(.01, H) / 9.81); d = Vector((math.cos(a), math.sin(a), 0)); casse = U(.25, 1.0); N = max(6, int(H * 22)); pts, ra = [], []; ph = U(0, 50)
            for i in range(N + 1):
                f = i / N * tt; z = p.z - .5 * 9.81 * f * f; w = .010 * i / N; q_ = p + d * v0 * f + Vector((MN.noise(Vector((f * 9, ph, 0))), MN.noise(Vector((f * 9, ph, 5))), 0)) * w * 1.6; q_.z = z
                if i / N <= casse: pts.append(q_); ra.append(max(.0010, (.0068 - .0045 * i / N) * (1 + 1.1 * MN.noise(Vector((z * 13, ph, 2))))))
                elif RD.random() < .85: gou += [(q_.x + RD.gauss(0, .008), q_.y + RD.gauss(0, .008), q_.z + U(-.03, .03), U(.0025, .0062), U(1.4, 3.2)) for _ in range(2)]
            if len(pts) > 2: fil.tube(pts, ra, 6)
            IMP.append((p + d * v0 * tt, zb))
    for p, z in IMP:
        for _ in range(26 if z <= O.z + .01 else 9): a, q = U(0, 6.28), U(0, 1) ** 1.8 * .26; gou.append((p.x + math.cos(a) * q, p.y + math.sin(a) * q, z + U(0, .13) * (1 - q * 3.2 if q < .3 else .05), U(.0018, .0058), 1.1))
    fil.obj('F_filets', MX['jet'], lisse=True); G = np.array(gou); V = (iv[None] * np.stack([G[:, 3], G[:, 3], G[:, 3] * G[:, 4]], 1)[:, None] + G[:, None, :3]).reshape(-1, 3); F = (np.array(fi)[None] + np.arange(len(G))[:, None, None] * len(iv)).reshape(-1, 3); objet('F_gouttes', V, F, MX['jet'], lisse=True)
    E_ = []; 
    for p, z in IMP:                                                   # tapis d'écume autour des points de chute
        for _ in range(34): a, q = U(0, 6.28), abs(RD.gauss(0, .17)); E_.append((p.x + math.cos(a) * q, p.y + math.sin(a) * q, z + .001, U(.004, .015) * math.exp(-q * 2.2), .30))
    G = np.array(E_); V = (iv[None] * np.stack([G[:, 3], G[:, 3], G[:, 3] * G[:, 4]], 1)[:, None] + G[:, None, :3]).reshape(-1, 3); F = (np.array(fi)[None] + np.arange(len(G))[:, None, None] * len(iv)).reshape(-1, 3); objet('F_ecume', V, F, MX['ecume'], lisse=True); print('eau', len(gou), 'gouttes', len(IMP), 'filets')
    # muret de travertin et main courante, côté mer et côté mur
    va = math.atan2(VUE.y, VUE.x); m, r_ = Tas(), Tas(); a0, a1 = va - 2.05, va + 1.0; m.tourne(C, [(5.72, ZE - .02), (5.72, ZE + .46), (6.10, ZE + .46), (6.10, ZE - .02)], 90, a0, a1); m.F += [(0, 90, 180, 270), (89, 359, 269, 179)]; m.obj('F_muret', MX['trav'], biseau=.010); r_.tube([(FX + 5.92 * math.cos(a), FY + 5.92 * math.sin(a), ZE + .76) for a in np.linspace(a0 + .02, a1 - .02, 70)], .034, 14, .7)
    for a in np.linspace(a0 + .06, a1 - .06, 15): r_.tube([(FX + 5.92 * math.cos(a), FY + 5.92 * math.sin(a), z) for z in (ZE + .45, ZE + .75)], .011, 8)
    r_.obj('F_rampe_bassin', MX['or'], lisse=True); return a0, va - .52

# ------------------------------------------------------------------ mur de fontaines et façade à arcades
def facade():
    a, b = (Vector(p) for p in T.MUR_ARCADES); La = (b - a).length; u = (b - a) / La; n = Vector((u.y, -u.x)); n = n if (Vector((FX, FY)) - a).dot(n) > 0 else -n
    A = lambda s, z, t=0: Vector((*(a + u * s + n * t), ZE + z)); OUV = (.9, 1.8, 4.06, 4.99, 7.36, 8.29, 14.38, 15.22, 18.4, 19.3, 22.6, 23.5, 26.6, 27.5); hw, zb, zc = .325, 2.62, 3.13
    arc = lambda s, w=hw, dz=0: [(s - w, zb - dz)] + [(s - w * math.cos(t), zc + w * math.sin(t)) for t in np.linspace(0, math.pi, 17)] + [(s + w, zb - dz)]
    Vv, Ee, idx = [], [], {}
    def boucle(P): i0 = len(Vv); Vv.extend(Vector(p) for p in P); Ee.extend((i0 + i, i0 + (i + 1) % len(P)) for i in range(len(P)))
    boucle([(0, -1.6), (La, -1.6), (La, 4.30), (0, 4.30)]); [boucle(arc(s)) for s in OUV]; v, _, f, *_ = delaunay_2d_cdt(Vv, Ee, [], 0, 1e-5); po = [Polygon(arc(s)) for s in OUV]; F = [t for t in f if not any(p.contains(Point(sum((v[i] for i in t), Vector((0, 0))) / len(t))) for p in po)]
    o = objet('F_facade', [A(p.x, p.y) for p in v], F, MX['facade']); q = o.data.uv_layers.new(name='UV'); [setattr(q.data[l.index], 'uv', v[l.vertex_index]) for l in o.data.loops]
    ret, cad, vit, cor, blc = Tas(), Tas(), Tas(), Tas(), Tas()
    for s in OUV:
        P = arc(s); m = len(P); ret.add([A(x, z, t) for t in (0, -.24) for x, z in P], [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]); vit.add([A(x, z, -.21) for x, z in P], [tuple(range(m))])
        E_, I_ = arc(s, hw + .055, .05), arc(s, hw - .002); cad.add([A(x, z, t) for P_, t in ((E_, .0), (E_, .028), (I_, .028), (I_, -.03)) for x, z in P_], [(k * m + i, k * m + (i + 1) % m, (k + 1) * m + (i + 1) % m, (k + 1) * m + i) for k in range(3) for i in range(m)]); I2, I3 = arc(s, hw - .002), arc(s, hw - .045, -.045); blc.add([A(x, z, t) for P_, t in ((I2, -.16), (I3, -.16), (I3, -.21)) for x, z in P_], [(k * m + i, k * m + (i + 1) % m, (k + 1) * m + (i + 1) % m, (k + 1) * m + i) for k in range(2) for i in range(m)]); blc.boite(tuple((a + u * s - n * .185)), u, .035, .05, ZE + zb, ZE + zc + hw)
    ret.obj('F_ebrasements', MX['facade2'] if 'facade2' in MX else MX['corniche_claire']); cad.obj('F_cadres', MX['blanc'], biseau=.004); blc.obj('F_huisseries', MX['blanc']); vit.obj('F_vitres', MX['vitre'])
    def moulure(pr, mat, nom): t = Tas(); m = len(pr); t.add([A(s, z, d) for s in (-.15, La + .15) for d, z in pr], [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)] + [tuple(range(m))[::-1], tuple(range(m, 2 * m))]); t.obj(nom, mat, biseau=.006)
    moulure([(-3.4, 4.30), (.05, 4.30), (.10, 4.36), (.20, 4.40), (.24, 4.48), (.24, 4.56), (.04, 4.60), (.04, 5.22), (.14, 5.26), (.20, 5.36), (.20, 5.44), (-3.4, 5.44)], MX['corniche'], 'F_corniche'); moulure([(-.02, 2.44), (.05, 2.44), (.07, 2.50), (.05, 2.55), (-.02, 2.55)], MX['corniche_claire'], 'F_bandeau'); g = Tas()
    for z in (5.62, 5.92, 6.40): g.tube([A(-.1, z, .10), A(La + .1, z, .10)], .022 if z > 6 else .012, 8)
    for s in np.arange(0, La, 1.45): g.tube([A(s, 5.42, .10), A(s, 6.40, .10)], .018, 8)
    g.obj('F_balustrade', MX['blanc'], lisse=True)
    # --- mur sculpté : blocs de béton, rainures, panneaux ajourés, vasques, coquille
    S = lambda px: 8.2 + (px - 630) / 116; Z = lambda py: (520 - py) / 116; be = Tas(); bords = [(120, 200, 205), (200, 192, 265), (432, 200, 500), (500, 192, 585), (585, 190, 700), (700, 268, 990), (988, 186, 1185), (1180, 190, 1295), (262, 345, 436), (300, 400, 520)]
    def bloc(s0, s1, z0, z1, ep, pas=.055, amp=.018, seed=0):              # bloc coulé, faces légèrement bosselées, bord supérieur irrégulier
        nx, nz = max(2, int((s1 - s0) / pas)), max(2, int((z1 - z0) / pas)); V, F = [], []
        for j in range(nz + 1):
            for i in range(nx + 1):
                s_, z_ = s0 + (s1 - s0) * i / nx, z0 + (z1 - z0) * j / nz; rn = -.028 * (abs(((z_ * 1.0 + seed * .37) % .82) - .41) < .035); h = ep + amp * MN.noise(Vector((s_ * 1.6, z_ * 1.6, seed))) * 2 + amp * .5 * MN.noise(Vector((s_ * 6, z_ * 6, seed))) + rn; V.append(A(s_, z_ + (.035 * MN.noise(Vector((s_ * 2.2, seed, 0))) if j == nz else 0), h))
        w = nx + 1; F = [(j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i) for j in range(nz) for i in range(nx)]; ed = [i for i in range(w)] + [j * w + nx for j in range(1, nz + 1)] + [nz * w + i for i in range(nx - 1, -1, -1)] + [j * w for j in range(nz - 1, 0, -1)]; k0 = len(V); V += [V[i] - Vector((n.x, n.y, 0)) * ep for i in ed]; m = len(ed); F += [(ed[(i + 1) % m], ed[i], k0 + i, k0 + (i + 1) % m) for i in range(m)]; be.add(V, F)
    for k, (p0, py, p1) in enumerate(bords): bloc(S(p0), S(p1), -.05, Z(py), (.42, .55, .40, .62, .48, .44, .60, .40, .35, .66)[k], seed=k)
    for k, (p0, p1, y0, y1, ep) in enumerate(((440, 560, 235, 330, .72), (590, 690, 300, 420, .70), (720, 850, 330, 400, .62), (1000, 1100, 230, 330, .74), (1190, 1290, 330, 470, .66), (130, 250, 330, 470, .70), (860, 985, 400, 500, .85))): bloc(S(p0), S(p1), Z(y1), Z(y0), ep, seed=20 + k)
    o = be.obj('F_mur_sculpte', MX['beton'], biseau=.012); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    for k, (p0, p1, y0, y1) in enumerate(((265, 420, 195, 345), (713, 978, 195, 265))):                                   # panneaux ajourés dorés
        s0, s1, z0, z1 = S(p0), S(p1), Z(y1), Z(y0); q = .0095; nx, nz = int((s1 - s0) / q), int((z1 - z0) / q); V = [A(s0 + (s1 - s0) * i / nx, z0 + (z1 - z0) * j / nz, .70 + .05 * math.sin(i / nx * math.pi) + .012 * MN.noise(Vector((i * .12, j * .12, k)))) for j in range(nz + 1) for i in range(nx + 1)]; w = nx + 1; F = []
        for j in range(nz):
            for i in range(nx):
                p = Vector((i * q * 15, j * q * 15, k * 7)); h = MN.noise(p) + .45 * MN.noise(p * 2.1)
                if h < .19 or i in (0, nx - 1) or j in (0, nz - 1): F.append((j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i))
        o = objet('F_panneau_ajoure', V, F, MX['dentelle']); m = o.modifiers.new('L', 'SMOOTH'); m.factor = .5; m.iterations = 3; m = o.modifiers.new('E', 'SOLIDIFY'); m.thickness = .045; t = Tas(); t.boite(tuple(a + u * (s0 + s1) / 2 + n * .42), u, s1 - s0, .10, ZE + z0, ZE + z1); t.boite(tuple(a + u * (s1 + .05) + n * .38), u, .10, .72, ZE + z0 - .02, ZE + z1 + .02); t.obj('F_fond_panneau', MX['noir'])
    pl, de, vq = Tas(), Tas(), Tas()
    for px, py, w in ((160, 285, 100), (180, 342, 100), (480, 335, 150), (560, 390, 130), (690, 370, 80), (745, 325, 90), (640, 240, 70), (985, 297, 140), (1125, 352, 155), (1265, 238, 165), (1315, 297, 60), (1310, 373, 90), (905, 440, 110), (400, 430, 120)):
        r = w / 232; c = A(S(px), Z(py), .74 + r * .55); N = 40; ph = U(0, 6); pr = [(.03, -.045), (r * .6, -.028), (r * .97, -.008), (r, .008), (r * .97, .020), (r * .5, -.004), (.02, -.006)]; pl.add([(c.x + math.cos(t) * q * (1 + .03 * math.sin(3 * t + ph)), c.y + math.sin(t) * q * (1 + .03 * math.sin(5 * t + ph)), c.z + z) for q, z in pr for t in np.linspace(0, 6.2832, N, endpoint=False)], [(i * N + j, i * N + (j + 1) % N, (i + 1) * N + (j + 1) % N, (i + 1) * N + j) for i in range(len(pr) - 1) for j in range(N)]); dentelle(de, c, r * .8, .22 + r * .3, int(26 + 40 * r)); q = A(S(px), Z(py) - .02, .55); de.tube([q, (q + c) / 2 - Vector((0, 0, .05)), c - Vector((0, 0, .04))], [.03, .026, .022], 8)
    for px, py, w, h in ((880, 365, 215, 46), (340, 352, 170, 36), (850, 268, 280, 26), (640, 420, 120, 30)):                                  # vasques
        s0, r = S(px), w / 232; hh = h / 116 * 1.6; N, K = 30, 9; V = []
        for e_ in (0, 1):
            for j in range(K + 1):
                f = j / K * math.pi / 2; q = math.cos(f) * (1 - .06 * e_); z = -math.sin(f) * hh * (1 - .10 * e_)
                V += [A(s0 - r * q * math.cos(t), Z(py) + z, .50 + .55 * q * math.sin(t)) for t in np.linspace(0, math.pi, N)]
        m = (K + 1) * N; F = [(j * N + i, j * N + i + 1, (j + 1) * N + i + 1, (j + 1) * N + i) for j in range(K) for i in range(N - 1)]; F += [tuple(k + m for k in f[::-1]) for f in F] + [(i, m + i, m + i + 1, i + 1) for i in range(N - 1)]; vq.add(V, F)
    pl.obj('F_plateaux_mur', MX['bronze2'], lisse=True); de.obj('F_dentelles_mur', MX['bronze'], lisse=True); vq.obj('F_vasques', MX['beton'], lisse=True)
    c = A(S(1085), Z(305), .95); t = Tas()                                    # la coquille : lames courbes emboîtées
    for k in range(7):
        a0 = k * 6.283 / 7; N, M_ = 14, 10; V = []
        for i in range(N + 1):
            for j in range(M_ + 1): f = i / N; g_ = j / M_; ang = a0 + f * 1.5; rr = .40 * math.sin(f * 1.45 + .12); dd = .30 * math.cos(f * 1.35) + .05; l = (g_ - .5) * .34 * (1 - f * .55); p = Vector((math.cos(ang) * rr - math.sin(ang) * l, math.sin(ang) * rr + math.cos(ang) * l)); V.append(c + Vector((u.x, u.y, 0)) * p.x + Vector((0, 0, 1)) * p.y + Vector((n.x, n.y, 0)) * dd)
        t.add(V, [(i * (M_ + 1) + j, i * (M_ + 1) + j + 1, (i + 1) * (M_ + 1) + j + 1, (i + 1) * (M_ + 1) + j) for i in range(N) for j in range(M_)])
    o = t.obj('F_coquille', MX['beton'], lisse=True); m = o.modifiers.new('E', 'SOLIDIFY'); m.thickness = .022
    t = Tas(); t.boite(tuple(a + u * 9 + n * 2.35), u, 11.6, .30, ZE - .02, ZE + .42); t.boite(tuple(a + u * 3.35 + n * 1.35), u, .30, 2.2, ZE - .02, ZE + .42); t.boite(tuple(a + u * 14.65 + n * 1.35), u, .30, 2.2, ZE - .02, ZE + .42); t.obj('F_bac_mur', MX['trav'], biseau=.012); t = Tas(); p = [A(s, .30, k) for s, k in ((3.5, 2.2), (14.5, 2.2), (14.5, .3), (3.5, .3))]; t.add(p, [(0, 1, 2, 3)]); t.obj('F_eau_mur', MX['eau']); return A, La

# ------------------------------------------------------------------ haie, filet vert, palmiers, barre et palettes
def modele(nom):
    o = next((o for o in bpy.data.objects if o.name.split('.')[0] == nom), None); return o.data if o else None
def planter(nom, p, rot, e, ez=None):
    m = modele(nom)
    if m is None: print('modèle absent', nom); return
    o = bpy.data.objects.new('P_' + nom, m); o.location = p; o.rotation_euler = (0, 0, rot); o.scale = (e, e, ez or e); col_().objects.link(o); return o
def verdure(a0, a1):
    b = modele('buis').copy(); bm = bmesh.new(); bm.from_mesh(b); bmesh.ops.delete(bm, geom=[f for f in bm.faces if b.materials[f.material_index].name.startswith('haie')], context='FACES'); bm.to_mesh(b); bm.free()   # sans le noyau lisse
    [setattr(o, 'data', b) for o in bpy.data.objects if o.name.split('.')[0] == 'buis']
    for a in np.arange(a0 + .08, a1 - .25, .085):                          # haie de pittosporum derrière la main courante (photos 2009 et 2014)
        for r in (6.55, 7.05): planter('buis', (FX + (r + U(-.1, .1)) * math.cos(a), FY + (r + U(-.1, .1)) * math.sin(a), ZE - .08), U(0, 6), U(1.35, 1.75), U(1.7, 2.3))
    G = [(41.6, 24.9), (43.1, 24.0), (46.2, 26.8), (50.0, 30.0), (56.8, 35.2), (62.2, 39.6), (65.6, 44.2), (68.0, 49.6), (71.5, 53.6)]; Lb = decal(G, -.0); b = Tas()
    for q0, q1 in zip(Lb, Lb[1:]):
        d = (Vector(q1) - Vector(q0)); k = max(1, int(d.length / 1.6)); [b.boite(tuple(Vector(q0) + d * ((i + .5) / k)), d.normalized(), d.length / k - .006, .34, ZE - .02, ZE + .20, .003) for i in range(k)]
    b.obj('F_bordure', MX['trav'], biseau=.010); f, po = Tas(), Tas(); R = decal(G, .10); g = LineString(R); X = np.arange(0, g.length, .055)
    for z in np.arange(.22, .78, .055): f.tube([(*g.interpolate(x).coords[0], ZE + z + .006 * math.sin(x * 3)) for x in np.arange(0, g.length, .5)], .0028, 4)
    for x in X: p = g.interpolate(x); f.tube([(p.x, p.y, ZE + .20), (p.x, p.y, ZE + .77)], .0024, 4)
    for x in np.arange(0, g.length, 1.8): p = g.interpolate(x); po.tube([(p.x, p.y, ZE), (p.x, p.y, ZE + .84)], .018, 8)
    f.obj('F_filet', MX['vert']); po.obj('F_piquets', MX['vert'])
    for k, (x, d, nom, e, ez) in enumerate(((2, 1.2, 'phenix', .62, .75), (6.5, 1.5, 'chamaerops', 1.5, 1.7), (9.5, 1.3, 'phenix', .66, .95), (13, 1.8, 'washingtonia', .62, .55), (15.5, 1.1, 'chamaerops', 1.7, 2.0), (18, 1.7, 'phenix', .7, 1.0), (21, 1.2, 'chamaerops', 1.4, 1.6), (24, 1.6, 'washingtonia', .6, .5), (26, 1.0, 'chamaerops', 1.5, 1.6), (29, 1.6, 'phenix', .62, .8), (31.5, 1.1, 'chamaerops', 1.8, 2.1), (34, 1.8, 'phenix', .66, .9), (37, 1.2, 'chamaerops', 1.6, 2.0), (39.5, 1.7, 'washingtonia', .6, .55), (42, 1.2, 'chamaerops', 1.8, 2.2))):
        q = LineString(decal(G, d)); p = q.interpolate(min(q.length, x)); planter(nom, (p.x, p.y, ZE - .05), U(0, 6), e, ez)
    q = [LineString(decal(G, d)) for d in (.55, 1.1, 1.8, 2.5)]
    for l in q:
        for x in np.arange(.2, l.length, .55): p = l.interpolate(x + U(-.2, .2)); planter(RD.choice(('buis', 'buis', 'buis', 'buis', 'pervenche_0', 'gazania_1')), (p.x + U(-.2, .2), p.y + U(-.2, .2), ZE - .05), U(0, 6), U(.7, 1.3))
    for x in np.arange(33, 47, .42):                                       # le fond du jardin : palmiers nains et buissons devant le mur de la rampe
        q = LineString(decal(G, 1.1 + (x * 7 % 1) * 1.6)); p = q.interpolate(min(q.length, x)); planter(RD.choice(('chamaerops', 'buis', 'buis')), (p.x, p.y, ZE - .05), U(0, 6), U(1.6, 2.4))
    ma, mb = (Vector(p) for p in T.MUR_ARCADES); d = (mb - ma).normalized(); n = Vector((d.y, -d.x)); n = n if n.dot(Vector((FX, FY)) - ma) > 0 else -n
    for k in np.arange(17.5, (mb - ma).length, .5): p = ma + d * k + n * U(.35, 1.2); planter('buis', (p.x, p.y, ZE - .05), U(0, 6), U(1.1, 2.0))
    # barre rouge et palettes du reportage de 2013
    c = Vector((61.5, 32.5, 0)); d = (VUE * .9 - DROITE * .45).normalized(); n = Vector((-d.y, d.x, 0)); t = Tas(); t.tube([c - d * 1.05 + Vector((0, 0, ZE + .345)), c + d * 1.05 + Vector((0, 0, ZE + .345))], .026, 14)
    for k in (-.85, .85): t.tube([c + d * k + Vector((0, 0, ZE + .01)), c + d * k + Vector((0, 0, ZE + .34))], .020, 10); t.boite(tuple((c + d * k)[:2]), n, .44, .05, ZE, ZE + .010)
    t.obj('F_barre', MX['rouge'], lisse=False, biseau=.002); w = simple('F_palette', (.42, .27, .145), .75); t = Tas(); c = Vector((64.4, 27.6, 0)) - DROITE * 4.4 + VUE * 1.2
    for z in (0, .150):
        for k in range(6): t.boite(tuple((c + VUE * (k - 2.5) * .165)[:2]), DROITE, 1.18, .098, ZE + z + .118, ZE + z + .140, .004)
        for k in (-1, 0, 1): t.boite(tuple((c + DROITE * k * .53)[:2]), VUE, .92, .09, ZE + z + .022, ZE + z + .118, .003); t.boite(tuple((c + DROITE * k * .53)[:2]), VUE, .92, .10, ZE + z, ZE + z + .022, .003)
    t.obj('F_palettes', w, biseau=.003)
def fonds():                                                           # vitrages des immeubles : rideaux, reflets, chaque baie différente ; enduits salis
    for nom, sombre, clair in (('vitre', (.020, .028, .034), (.36, .33, .28)), ('vitre_rideau', (.05, .06, .065), (.52, .48, .41)), ('vitre_bleue', (.018, .075, .16), (.05, .16, .28))):
        for m in [m for m in bpy.data.materials if m.name.split('.')[0] == nom]:
            s = Mat.__new__(Mat); s.m = m; s.t = m.node_tree; s.b = next(n for n in s.t.nodes if n.type == 'BSDF_PRINCIPLED'); [s.t.links.remove(l) for l in list(s.t.links) if l.to_node == s.b]; s.g = s.n('ShaderNodeNewGeometry'); s.P = s.g.outputs['Position']; s.h = None; q = s.n('ShaderNodeVectorMath', operation='SNAP'); s.l(s.P, q.inputs[0]); q.inputs[1].default_value = (1.7, 1.7, 3.05); w = s.n('ShaderNodeTexWhiteNoise', noise_dimensions='3D'); s.l(q.outputs[0], w.inputs[0]); c = s.mix(s.op('MULTIPLY', s.pente(w.outputs['Value'], .55, .75), .75 if nom != 'vitre_bleue' else .4), sombre, clair); s.relief(s.bruit(.35, 2), .05); s.fin(c, .05, Specular_IOR_Level=.9, Metallic=.0 if nom != 'vitre_bleue' else .35)
def talus():
    """Pentes et pelouses lisses de la map : massif planté au-dessus du mur de la rampe, vrai gazon côté mer."""
    o = bpy.data.objects['terrain']; me = o.data; nm = [m.name.split('.')[0] for m in me.materials]; S_ = []
    for p in me.polygons:
        c = p.center; b = nm[p.material_index]
        if b == 'brique' and 50 < c.x < 82 and 30 < c.y < 62 and p.normal.z > .30: p.material_index = len(nm)   # la terre des massifs, pas de la brique
        if b in ('brique', 'herbe') and 57 < c.x < 78 and 38 < c.y < 60 and p.normal.z > .35 and c.z > ZE + .3: S_.append(([Vector(me.vertices[i].co) for i in p.vertices], p.area))
    s = Mat('F_terre'); c = s.mix(s.pente(s.bruit(3, 7, .65), .35, .65), (.050, .034, .022), (.115, .080, .052)); s.relief(s.bruit(25, 6, .7), .04); me.materials.append(s.fin(c, .95)); n = 0
    for P, a in S_:
        for _ in range(int(a * 2.6 + RD.random())):
            u, v = sorted((RD.random(), RD.random())); q = P[0] * u + P[1] * (v - u) + P[2] * (1 - v); k = RD.random(); n += 1
            planter('chamaerops' if k < .16 else 'buis', (q.x, q.y, q.z - .08), U(0, 6), U(1.0, 1.5) if k < .16 else U(1.4, 2.3))
    V, F = [], []                                                      # une touffe de gazon de 50 cm, instanciée sur les pelouses proches
    for _ in range(1500):
        x, y = U(-.27, .27), U(-.27, .27); h = U(.028, .062); a = U(0, 6.28); w = Vector((math.cos(a), math.sin(a), 0)) * .0022; d = Vector((RD.gauss(0, .018), RD.gauss(0, .018), h)); i = len(V); b = Vector((x, y, 0)); V += [b - w, b + w, b + d]; F.append((i, i + 1, i + 2))
    s = Mat('F_brins'); c = s.mix(s.pente(s.bruit(.9, 5), .35, .65), (.075, .125, .028), (.17, .19, .055)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(4, 4), .5, .68), .7), c, (.27, .23, .10)); mt = s.fin(c, .6)
    t = bpy.data.meshes.new('gazon'); t.from_pydata([tuple(v) for v in V], [], F); t.materials.append(mt); m = 0
    for nom in ('terrain', 'plage_batis'):
        o = bpy.data.objects.get(nom)
        if not o: continue
        me = o.data; ih = [i for i, x in enumerate(me.materials) if x.name.split('.')[0] == 'herbe']
        for p in me.polygons:
            if p.material_index not in ih or p.normal.z < .8 or (p.center.xy - Vector((66, 24))).length > 60: continue
            P = [o.matrix_world @ me.vertices[i].co for i in p.vertices]; pl = Polygon([q[:2] for q in P]); x0, y0, x1, y1 = pl.bounds
            for x in np.arange(math.floor(x0 * 2) / 2, x1, .5):
                for y in np.arange(math.floor(y0 * 2) / 2, y1, .5):
                    if (x - 66) ** 2 + (y - 24) ** 2 > 32 ** 2 or not pl.contains(Point(x, y)): continue
                    z = P[0].z - (p.normal.x * (x - P[0].x) + p.normal.y * (y - P[0].y)) / p.normal.z; q = bpy.data.objects.new('P_gazon', t); q.location = (x, y, z); q.rotation_euler.z = U(0, 6.28); col_().objects.link(q); m += 1
    for h in [h for h in bpy.data.materials if h.name.split('.')[0] == 'herbe']:
        s = Mat.__new__(Mat); s.m = h; s.t = h.node_tree; s.b = next(k for k in s.t.nodes if k.type == 'BSDF_PRINCIPLED'); [s.t.links.remove(l) for l in list(s.t.links) if l.to_node == s.b]; s.g = s.n('ShaderNodeNewGeometry'); s.P = s.g.outputs['Position']; s.h = None; c = s.mix(s.pente(s.bruit(.9, 6), .35, .65), (.060, .095, .024), (.15, .16, .055)); c = s.mix(s.op('MULTIPLY', s.pente(s.bruit(2.6, 6, .7), .52, .68), .7), c, (.23, .18, .10)); s.relief(s.bruit(60, 5, .7), .03); s.fin(c, .9)
    print('TALUS', n, 'plantes', m, 'carrés de gazon', flush=True)
def monter():
    matieres(); MX['corniche_claire'] = simple('F_corniche_claire', (.76, .65, .49), .8); retirer(); bancs(); a0, a1 = fontaine(); facade(); verdure(a0, a1); [exec(compile(open(CARTE + '/' + f_).read(), f_, 'exec'), globals()) for f_ in ('murs.py', 'palais.py', 'statue.py', 'descentes.py', 'restaurants.py')]; murs(); palais(); statue(); descentes(); restaurants(); exec(compile(open(CARTE + '/planche.py').read(), 'planche.py', 'exec'), globals()); exec(compile(open(CARTE + '/pins.py').read(), 'pins.py', 'exec'), globals()); pins(); fonds(); talus(); print('SCENE_FONTAINE', len(col_().objects), 'objets', sum(len(o.data.polygons) for o in col_().objects if o.type == 'MESH' and not o.name.startswith('P_')), 'faces', flush=True)
