"""Construit le Larvotto d'avant 2019 en 3D dans Blender à partir de trace.py et donnees/.
Usage : python construire.py scene.blend [dossier_export_glb]      (python avec le module bpy)"""
import sys, os, json, math, random, importlib.util
import numpy as np
import bpy
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import contains_xy, distance, points as shp_points
from PIL import Image
ICI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ICI)
sp = importlib.util.spec_from_file_location('trace_l', ICI + '/trace.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T)
from geo import *; import geo, rampe
from matieres import MATS
DON = ICI + '/donnees/'; TEX = ICI + '/textures/'
for k, v in MATS.items(): TUILE[k] = v.get('tuile', 1.0)
random.seed(5); R = random.random
RAILS, INST = [], collections.defaultdict(list)
def rail(pts, t, z=None): RAILS.append(dict(t=t, p=[[round(p[0], 3), round(p[1], 3), round(p[2] if z is None else z, 3)] for p in pts]))
def inst(nom, x, y, z, rot=0, e=1.0, ez=None): INST[nom].append((round(x, 2), round(y, 2), round(z, 2), round(rot % 6.2832, 3), round(e, 3), round(ez or e, 3)))

# ================= relief =================
_z = np.load(DON + 'relief_proche.npz')['z'].astype('f4')
def ZN(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); j = np.clip(x + 600 - .5, 0, 1198.999); i = np.clip(600 - y - .5, 0, 1198.999)
    i0, j0 = i.astype(int), j.astype(int); a, b = i - i0, j - j0
    return _z[i0, j0] * (1 - a) * (1 - b) + _z[i0 + 1, j0] * a * (1 - b) + _z[i0, j0 + 1] * (1 - a) * b + _z[i0 + 1, j0 + 1] * a * b
ZE, ZR, ZB = T.Z_ESP, T.Z_ROND, T.Z_BASSE

# ================= zones =================
rond = Point(T.ROND['c']).buffer(T.ROND['r'], 24); P_haut0 = unary_union([Polygon(T.ALLEE_GF).buffer(0), rond])
P_rose = Polygon(T.PLACE_ROSE).buffer(0); P_font = Polygon(T.PLACE_FONTAINE).buffer(0)
MER = LineString(T.ESP_MER); LM = MER.length; MR = LineString(T.ESP_MUR); murets = []      # murets : les arêtes neuves où la planche glisse (murets.json, lu par le jeu)
def muret(pts, z=None, t='Muret'): murets.append(dict(t=t, p=[[float(p[0]), float(p[1]), float(p[2] if z is None else z)] for p in pts])); rail([(p[0], p[1], p[2] if z is None else z) for p in pts], 'muret')
# la grande descente : une bande le long du mur, côté mer
_D = T.DESCENTE_PLAGE; sD = _D['s1']; LD = densifie(sous_ligne(T.ESP_MER, 0, sD), 1.6) + [tuple(MER.interpolate(sD).coords[0])]; bD, mD = decale(LD, -_D['l']), decale(LD, -_D['l'] - _D['mur']); P_descB = Polygon(LD + mD[::-1]).buffer(0)
def zB_(x, y): x, y = np.atleast_1d(x).astype(float), np.atleast_1d(y).astype(float); q = np.array([MER.project(Point(a, b)) for a, b in zip(x, y)]); z = ZE - (ZE - ZB) * np.clip((q - .3) / (sD - .3), 0, 1); return z if len(z) > 1 else float(z[0])
# la petite descente et la pente douce, de part et d'autre des 4 marches
_A = [np.array(p, float) for p in T.DESCENTE_MARCHES['p']]; P_descA = Polygon(T.DESCENTE_MARCHES['p']); _t0, _t1 = (_A[0] + _A[1]) / 2, (_A[2] + _A[3]) / 2; _dA = _t1 - _t0; _lA = float(np.linalg.norm(_dA)); _dA /= _lA
def zA_(x, y): h, b = (np.abs((q[0] - p[0]) * (np.asarray(y, float) - p[1]) - (q[1] - p[1]) * (np.asarray(x, float) - p[0])) / np.linalg.norm(q - p) for p, q in ((_A[0], _A[1]), (_A[3], _A[2]))); return ZR - (ZR - ZE) * h / (h + b)      # plan réglé entre l'arête haute et le pied
P_bac = Polygon(T.BAC_MARCHES).buffer(0); P_pente = Polygon(T.PENTE_EST).intersection(unary_union([P_rose, P_haut0]))
def zP_(x, y): x, y = np.asarray(x, float), np.asarray(y, float); y0 = np.interp(x, [T.PENTE_EST[0][0], T.PENTE_EST[1][0]], [T.PENTE_EST[0][1], T.PENTE_EST[1][1]]); return ZE + (ZR - ZE) * np.clip((y0 - y) / (y0 - T.PENTE_EST[-1][1]), 0, 1)
P_haut = P_haut0.difference(unary_union([P_descA, P_pente]))
# à côté de Da Caterina : le mur en pente, sa rampe derrière, et les escaliers de passage souterrain
_M = T.MUR_PENTE; sF, sK, sC = (MR.project(Point(_M[k])) for k in ('pied', 'haut', 'coin')); sX = sF - _M['entree']; _bande = lambda a, b, d0, d1: Polygon(decale(sous_ligne(T.ESP_MUR, a, b), d0) + decale(sous_ligne(T.ESP_MUR, a, b), d1)[::-1])
P_palier = _bande(sX, sF, -.05, _M['l'] + .26); P_rampe2 = _bande(sF, sK, .26, _M['l'] + .26); P_mur2 = _bande(sF, sK, 0, .26); TREM = [Polygon(t['p']) for t in T.TREMIES]
# la route fermée : mur (ligne vue de la place, épaisseur vers la route), bande plantée au pied, sol du petit bloc du Baobab entre ce mur et l'ancienne ligne
_R = T.MURET_ROUTE; LR = _R['p']; P_murR = Polygon(LR + decale(LR, .40)[::-1]).buffer(0); P_bande = Polygon(_R['bord'] + LR[1:_R['bande'] + 1]).buffer(0); P_pied3 = Polygon(LR[_R['bande'] + 1:] + [T.ESP_MUR[0]]).buffer(0); s3 = MR.project(Point(LR[-1]))      # avant s3 l'ancien mur n'existe plus
_h = T.HUBBAS[T.POCHE['bloc']]; _bp = rampe.Bloc(_h, ZE + 2.45, ZE); _q0, _q1 = T.POCHE['s']; P_poche = Polygon([_bp.P(_q0, 0), _bp.P(_q1, 0), _bp.P(_q1, -T.POCHE['prof']), _bp.P(_q0, -T.POCHE['prof'])])
ESP = unary_union([Polygon(T.ESP_MER + T.ESP_MUR[::-1]).buffer(0), P_rose, P_font, P_palier, P_pied3]).buffer(.05).difference(unary_union([P_haut0, P_descA, P_pente, P_murR, P_bande] + TREM))
marches = [P_haut0.buffer(T.MARCHES_ROSE['giron'] * k, 16).intersection(P_rose.buffer(.05)).difference(unary_union([P_haut0, P_pente, P_bac])) for k in range(1, T.MARCHES_ROSE['n'])]
CHEMIN_NE = Polygon([(80, 33), (84, 36.5), (97, 33.5), (128, 25.5), (127.5, 22), (97, 29), (85, 33)])
BASSE = unary_union([Polygon(T.MUR_SUD[::-1] + T.ESP_MER[1:] + T.BASSE_MER[::-1]).buffer(0), CHEMIN_NE, Polygon([(-112, -258.5), (-121, -260.5), (-117, -269), (-100, -266), (-90, -262), (-92, -256.5), (-104, -257)])]).buffer(.05).difference(unary_union([ESP.buffer(-.16), P_haut, P_pente, P_descB]))      # le sol bas passe un peu sous le mur : pas de jour au fond des creux de la pierre
dos_M = [(130, 31), (138, 45), (150, 62), (165, 80), (201, 90), (206, 78)]
SABLE = Polygon(T.BASSE_MER + [(80, 31), (85, 32.5), (97, 28.8), (128, 21.8)] + dos_M + [(222, 50), (252, 0), (300, -90), (590, -170), (590, -590), (-100, -590), (-112, -350)] + T.ROCHES_GF[::-1][1:] + [(-96, -258)]).buffer(0).difference(BASSE)
terre1 = Polygon(T.BASSE_MER + [(80, 31), (97, 29), (128, 22), (145, 9.5), (169, -20.5)] + T.RIVAGE_N[::-1] + T.RIVAGE_S[::-1]).buffer(0)
terre2 = Polygon(T.RIVAGE_M + dos_M[::-1]).buffer(0); rivs = [LineString(T.RIVAGE_S), LineString(T.RIVAGE_N), LineString(T.RIVAGE_M)]
def ZS(x, y):
    p = shp_points(x, y); d = np.min([distance(p, l) for l in rivs], 0); t = contains_xy(terre1, x, y) | contains_xy(terre2, x, y)
    return np.where(t, T.Z_SABLE * (1 - np.exp(-d * .16)) + .02, -6.5 * (1 - np.exp(-d / 38)) + .02)
JEU = unary_union([ESP, P_haut, BASSE, SABLE, P_descA, P_descB, P_pente, P_bac, P_rampe2, P_mur2, P_bande, P_murR] + TREM + marches)

# ================= esplanade =================
axe = LineString([((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip([LineString(T.ESP_MER).interpolate(t, True).coords[0] for t in np.linspace(0, 1, 30)], [LineString(T.ESP_MUR).interpolate(t, True).coords[0] for t in np.linspace(0, 1, 30)])])
def uv_esp(x, y):                              # lames posées en travers de la promenade, qui suivent sa courbe
    s = axe.project(Point(x, y)); a, b = axe.interpolate(max(0, s - 6)), axe.interpolate(min(axe.length, s + 6)); ux, uy = b.x - a.x, b.y - a.y; l = math.hypot(ux, uy); c = axe.interpolate(s)
    return ((x - c.x) * -uy / l + (y - c.y) * ux / l, s + ((x - c.x) * ux + (y - c.y) * uy) / l)
zone('jeu_sol', 'esplanade', ESP, ZE, 3.0, uv_esp)
mur('jeu_sol', 'marche', list(polys(ESP.buffer(-.1))[0].exterior.coords), -.5, ZE - .01, True); mur('jeu_sol', 'marche', list(polys(ESP.buffer(-.1))[0].exterior.coords)[::-1], -.5, ZE - .01, True)
zone('jeu_sol', 'esplanade', P_pente, zP_, 1.5, uv_esp); zone('jeu_sol', 'pierre_sombre', P_descA, zA_, 2.0); zone('jeu_sol', 'pierre_sombre', Polygon(LD + bD[::-1]).buffer(0), zB_, 1.6)
zh = lambda x, y: ZR + np.clip((-226 - np.asarray(y)) / 22, 0, 1) * np.maximum(0, ZN(x, y) + .03 - ZR)
zone('jeu_sol', 'pierre_claire', P_haut, zh, 2.5)
for p in polys(P_haut): mur('jeu_sol', 'marche', list(p.exterior.coords)[:-1] if p.exterior.is_ccw else list(p.exterior.coords)[:-1][::-1], 1.0, zh, True)
dz = (ZR - ZE) / T.MARCHES_ROSE['n']
for k, m in enumerate(marches, 1): prisme('jeu_sol', 'marche', m, ZE - .4, ZR - dz * k)
arc = [p for p in densifie(list(polys(P_haut.intersection(P_rose.buffer(.3)))[0].exterior.coords), .4)] if polys(P_haut.intersection(P_rose.buffer(.3))) else []
# le dessin de la rose des vents est posé dalle par dalle dans descentes.py
# place ronde : Le Pêcheur et ses rochers (statue.py) ; ici, le contour des rochers pour la glisse et les cercles du dallage
bx, by = T.ROND['c']
for r in (3.1, 4.3): zone('jeu_sol', 'pierre_sombre', Point(bx, by).buffer(r + .06, 24).difference(Point(bx, by).buffer(r - .06, 24)), ZR + .004, 9)

# ================= mur rose (côté avenue) =================
def Zprom(x, y):                               # promenade haute : le relief lissé est repris 6 m derrière le mur
    x, y = np.asarray(x, float), np.asarray(y, float); out = ZN(x, y); p = shp_points(x, y); d = distance(p, MR)
    for i in np.flatnonzero((d < 7) & (y > -140)):
        s = MR.project(Point(x[i], y[i])); a, b = MR.interpolate(max(0, s - 2)), MR.interpolate(min(MR.length, s + 2)); l = math.hypot(b.x - a.x, b.y - a.y) or 1; q = MR.interpolate(s); nx, ny = -(b.y - a.y) / l, (b.x - a.x) / l
        out[i] = max(ZN(q.x + nx * 7, q.y + ny * 7), ZE + .5)
    return out
zp1 = lambda x, y: float(Zprom([x], [y])[0])
murL = densifie(T.ESP_MUR, 3.0) + [T.ESP_MUR[-1]]; zt = [zp1(*p) for p in murL]; zt = [float(np.mean(zt[max(0, i - 2):i + 3])) for i in range(len(zt))]
_s0 = [MR.project(Point(p)) for p in murL]; _z0 = list(zt); zg = lambda x, y: float(np.interp(MR.project(Point(x, y)), _s0, _z0)); ZK = float(np.interp(sK, _s0, _z0))      # zg : le sol de la promenade haute, au ras du mur
_ss = sorted(set(round(v, 4) for v in _s0 + [sX, sX + .01, sF - .01, sF, sK, sC, sC + .01])); murL = [tuple(MR.interpolate(v).coords[0]) for v in _ss]
zt = [ZE + _M['bout'] + (ZK - ZE) * min(1, (v - sF) / (sK - sF)) if sF - .001 <= v <= sC + .001 else float(np.interp(v, _s0, _z0)) for v in _ss]
def ztop(x, y):
    s = MR.project(Point(x, y)); d = 0; prev = None
    for p, z in zip(murL, zt):
        q = MR.project(Point(p))
        if q >= s: return z if prev is None else prev[1] + (z - prev[1]) * (s - prev[0]) / max(q - prev[0], 1e-6)
        prev = (q, z)
    return zt[-1]
for a_, b_, va, vb, za, zb in zip(murL, murL[1:], _ss, _ss[1:], zt, zt[1:]):
    if vb - va > .02 and not sX - .001 < (va + vb) / 2 < sF and (va + vb) / 2 > s3: mur('jeu_murs', 'mur_rose', [a_, b_], ZE - .3, lambda x, y, a_=a_, za=za, zb=zb: (za if math.dist((x, y), a_) < 1e-6 else zb) + .02)
OUV = []                                                              # ouvertures du mur sur les paliers
for h in [h for h in T.HUBBAS if h['ouv']]:
    q = [MR.project(LineString([h['a'], h['b']]).interpolate(k)) for k in h['ouv']]; OUV.append((min(q), max(q)))
OUV.append((0, s3)); OUV.append((sX, sC)); OUV.append((MR.project(Point(T.DA_CATERINA['a'])) - .25, MR.project(Point(T.DA_CATERINA['b'])) + .30))      # pas de garde-corps devant Da Caterina
bouts = [0] + [v for q in sorted(OUV) for v in q] + [MR.length]; TRONCONS = [densifie(sous_ligne(T.ESP_MUR, s0, s1), 3.0) + [tuple(MR.interpolate(s1).coords[0])] for s0, s1 in zip(bouts[::2], bouts[1::2]) if s1 - s0 > .1]
for tr_ in TRONCONS:
    haut = [(p[0], p[1], ztop(*p)) for p in decale(tr_, .18)]
    for a, b in zip(haut, haut[1:]): poutre('jeu_murs', 'beton_clair', (a[0], a[1], a[2] + .16), (b[0], b[1], b[2] + .16), .56, .2)
    lis = [(p[0], p[1], ztop(*p) + .62) for p in decale(tr_, .05)]    # grande lisse en béton sur consoles + main courante (captures 2013)
    for a, b in zip(lis, lis[1:]): poutre('jeu_murs', 'beton_clair', a, b, .42, .16); poutre('jeu_murs', 'inox', (a[0], a[1], a[2] + .42), (b[0], b[1], b[2] + .42), .06, .06)
    rail(lis, 'ledge')
    for x, y, ux, uy, s in le_long(tr_, 3.4, .5): z = ztop(x, y); boite('jeu_murs', 'beton', (x - uy * .05, y + ux * .05), (ux, uy), .32, .36, z + .1, z + .48); poutre('jeu_murs', 'inox', (x, y, z + .55), (x, y, z + 1.0), .05, .05)
BLOCS = []
def bloc(h):
    b = rampe.Bloc(h, h.get('zt') or ztop(*rampe.sur(h, sum(h['ouv']) / 2)), ZE, T.ESP_MUR); P, w, ep, zt_ = b.P, h['l'], h['ep'], b.zt; ls = b.dir; BLOCS.append(dict(h, zt=zt_))
    face = lambda q: (0, 1, 2, 3) if ls else (0, 3, 2, 1)
    def bande(m, s0, s1, t0, t1, z0, z1): tri('jeu_murs', m, [(*P(s0, t0), z0), (*P(s1, t0), z1), (*P(s1, t1), z1), (*P(s0, t1), z0)], [(0, 3, 2, 1) if ls else (0, 1, 2, 3)])
    n_ = b.nb; g = h['esc'] / n_; H = zt_ - ZE                       # l'escalier, puis le palier, puis la rampe
    for k in range(n_):
        z = ZE + H * (k + 1) / n_
        if k < n_ - 1: prisme('jeu_murs', 'marche', [P(g * k, 0), P(g * (k + 1), 0), P(g * (k + 1), w), P(g * k, w)], ZE - .1, z)
        else: tri('jeu_murs', 'marche', [(*P(g * k, 0), z - H / n_), (*P(g * k, w), z - H / n_), (*P(g * k, w), z), (*P(g * k, 0), z)], [(0, 1, 2, 3), (3, 2, 1, 0)])
    bande('pierre_sombre', g * (n_ - 1), h['pal'], 0, w, zt_, zt_); k_ = 12      # le revêtement (dalles striées) est posé pièce par pièce dans descentes.py
    for k in range(k_): s0, s1 = (h['pal'] + (b.L - h['pal']) * q / k_ for q in (k, k + 1)); bande('pierre_sombre', s0, s1, 0, w, zt_ - H * k / k_, zt_ - H * (k + 1) / k_)
    if h['ouv']: bande('pierre_sombre', h['ouv'][0], h['ouv'][1], -.5, .02, zt_ + .012, zt_ + .012)
    reg = b.region(); trous_ = [box(q[0], ZE + q[2], q[1], ZE + q[3]) for q in h['baies']]
    for t, g_, dehors in ((w + ep, reg.difference(unary_union(trous_)), True), (w, reg, False)):
        for q in polys(g_):
            Q, F, _ = cdt([q], 30.0); F = F.tolist(); inv = ls ^ dehors
            tri('jeu_murs', 'mur_rose', [(*P(s, t), z) for s, z in Q], [f[::-1] for f in F] if not inv else F, uv=[(s, z) for s, z in Q])
    for (s0, z0), (s1, z1) in zip(b.prof, b.prof[1:]):                # margelle d'un seul trait, en béton clair
        e = .07; q = [(*P(s, t), z - d) for s, z in ((s0, z0), (s1, z1)) for t, d in ((w - e, .2), (w - e, 0), (w + ep + e, 0), (w + ep + e, .2))]; F = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)] + ([(0, 3, 2, 1)] if s0 == b.prof[0][0] else []) + ([(4, 5, 6, 7)] if s1 == b.prof[-1][0] else [])
        tri('jeu_murs', 'beton_clair', q, [f[::-1] for f in F] if ls else F)
    for s, z, l_ in ((b.prof[0][0] + .24, b.prof[0][1], .48), (b.prof[-1][0] - .15, b.prof[-1][1], .3)): boite('jeu_murs', 'beton_clair', P(s, w + ep / 2), b.u, l_, ep + .14, ZE - .1, z - .02)
    for s0, s1, z0, z1, sorte in h['baies']:                          # ébrasements, huisseries, barreaux
        pr = 1.1 if sorte == 'porte' else .24 if sorte == 'grille' else .12; c = [(s0, z0), (s1, z0), (s1, z1), (s0, z1)]
        for (a0, c0), (a1, c1) in zip(c, c[1:] + c[:1]): tri('jeu_murs', 'beton', [(*P(a0, w + ep), ZE + c0), (*P(a1, w + ep), ZE + c1), (*P(a1, w + ep - pr), ZE + c1), (*P(a0, w + ep - pr), ZE + c0)], [(0, 1, 2, 3), (3, 2, 1, 0)])
        tri('jeu_murs', 'vitre' if sorte != 'soupirail' else 'plastique_noir', [(*P(a0, w + ep - min(pr, .30) + (.0 if sorte != 'porte' else -.1)), ZE + c0) for a0, c0 in c], [(0, 1, 2, 3), (3, 2, 1, 0)]); m_, u_ = (s0 + s1) / 2, b.u; d_ = w + ep - .07
        if sorte == 'soupirail': [boite('jeu_murs', 'beton_clair', P(m_, w + ep - .03), u_, s1 - s0, .05, ZE + z_, ZE + z_ + .022) for z_ in np.arange(z0 + .02, z1, .05)]; continue
        for a0, a1, c0, c1 in ((s0, s0 + .06, z0, z1), (s1 - .06, s1, z0, z1), (s0, s1, z1 - .06, z1)) + (((s0, s1, z0, z0 + .06),) if sorte == 'grille' else ((m_ - .03, m_ + .03, z0, z1), (s0, s1, .55, .60))): boite('jeu_murs', 'cadre', P((a0 + a1) / 2, d_ if sorte == 'grille' else w + ep - .36), u_, a1 - a0, .06, ZE + c0, ZE + c1)
        if sorte == 'grille': [boite('jeu_murs', 'cadre', P(q, w + ep - .05), u_, .022, .022, ZE + z0, ZE + z1) for q in np.arange(s0 + .12, s1 - .06, .085)]; boite('jeu_murs', 'beton_clair', P(m_, w + ep - .02), u_, s1 - s0 + .12, .16, ZE + z0 - .07, ZE + z0)
    rail([(*P(s, w + ep + .06), z) for s, z in b.prof], 'hubba'); rail([(*P(s, w - .06), z) for s, z in b.prof], 'hubba')
    if h['banc']:                                                     # le grand banc de béton, devant la porte
        s0, s1 = h['banc']; t = w + ep + 1.35; boite('jeu_mobilier', 'beton_clair', P((s0 + s1) / 2, t), b.u, s1 - s0, .52, ZE + .38, ZE + .53)
        for s in (s0 + .17, s1 - .17): boite('jeu_mobilier', 'beton_clair', P(s, t), b.u, .34, .518, ZE - .02, ZE + .381)
        for k in range(1, 4): boite('jeu_mobilier', 'beton', P(s0 + (s1 - s0) * k / 4, t), b.u, .42, .40, ZE - .02, ZE + .38)
        for q in (-.26, .26): rail([(*P(s, t + q), ZE + .53) for s in (s0, s1)], 'ledge')
for h in T.HUBBAS: bloc(h)
json.dump(dict(murL=[list(map(float, p)) for p in murL], zt=zt, blocs=BLOCS, ouv=OUV, trou=[sX, sF]), open(DON + 'mur.json', 'w'))
exec(compile(open(ICI + '/descentes_gros.py').read(), 'descentes_gros.py', 'exec')); exec(compile(open(ICI + '/route_gros.py').read(), 'route_gros.py', 'exec'))
# bancs-consoles au pied du mur rose
for s0, s1 in ((8, 26), (38, 62), (247, 262)):
    L = [(p[0], p[1]) for p in decale(sous_ligne(T.ESP_MUR, s0, s1), -.42)]
    if any(LineString(L).distance(LineString([h['a'], h['b']])) < 3.4 for h in T.HUBBAS) or any(LineString(L).distance(g) < 1.5 for g in TREM + [P_palier, BAT_CAT]): continue
    for a, b in zip(L, L[1:]): poutre('jeu_mobilier', 'beton_clair', (*a, ZE + .52), (*b, ZE + .52), .55, .16)
    for x, y, ux, uy, s in le_long(L, 2.6, .5): boite('jeu_mobilier', 'beton', (x, y), (ux, uy), .3, .45, ZE, ZE + .38)
    rail([(*p, ZE + .52) for p in decale(L, -.28)], 'ledge')

# ================= bord côté mer : banc continu, garde-corps, mur et commerces =================
trous = [MER.project(Point(p)) for p in ((-109, -120), (-56, -69.6), (3, -21.5), (47, 13))]     # départs d'escalier vers la plage
def banc(L):
    for a, b in zip(L, L[1:]): poutre('jeu_mobilier', 'beton_clair', (*a, ZE + .47), (*b, ZE + .47), .56, .15)
    for x, y, ux, uy, s in le_long(L, 3.5, .3):
        boite('jeu_mobilier', 'beton', (x, y), (ux, uy), .34, .46, ZE, ZE + .33)
        poutre('jeu_mobilier', 'bois', (x + uy * .18, y - ux * .18, ZE + .45), (x + uy * .62, y - ux * .62, ZE + .98), .07, .07)
    g = [(p[0], p[1], ZE + 1.0) for p in decale(L, -.62)]; tube('jeu_mobilier', 'inox', g, .032, 8)
    for x, y, ux, uy, s in le_long(decale(L, -.2), .16, .1): poutre('jeu_barreaux', 'metal_sombre', (x, y, ZE), (x, y, ZE + .33), .016, .016)
    rail([(*p, ZE + .47) for p in decale(L, .26)], 'ledge')
bords = [T.BANC_DEBUT] + [v for t in trous for v in (t - 1.1, t + 1.1)] + [LM - .3]
for s0, s1 in zip(bords[::2], bords[1::2]): banc(decale(sous_ligne(T.ESP_MER, s0, s1), .32))
banc(decale(T.MUR_SUD[:2], -.32)[::-1]) if False else None
sudL = decale(T.BANC_SUD, .32); banc(sudL)
mur('jeu_murs', 'enduit_creme', sous_ligne(T.ESP_MER, sD, LM), .5, ZE); mur('jeu_murs', 'enduit_creme', T.MUR_SUD, .5, lambda x, y: ZE if y > -205 else float(zh(x, y)) if y > -232 else 4.7, inverse=True)
for x, y, ux, uy, s in le_long(T.ESP_MER, 4.6, 52):                 # cellules commerciales sous l'esplanade
    if any(-1.5 < s - t < 8.5 for t in trous): continue
    boite('jeu_murs', 'beton_clair', (x + uy * .05, y - ux * .05), (ux, uy), .35, .3, ZB, ZE - .25)
    m = ('vitre', 'metal_blanc', 'toile_bleu', 'vitre', 'metal_vert')[int(s / 4.6) % 5]; q = (x + ux * 2.3 + uy * .03, y + uy * 2.3 - ux * .03); boite('jeu_murs', m, q, (ux, uy), 3.4, .06, ZB, ZB + 2.25); boite('jeu_murs', 'cadre', (q[0] + uy * .05, q[1] - ux * .05), (ux, uy), 3.7, .05, ZB + 2.25, ZB + 2.6)
corn = [(p[0], p[1], ZE - .015) for p in decale(sous_ligne(T.ESP_MER, sD, LM), -.1)]
for a, b in zip(corn, corn[1:]): poutre('jeu_murs', 'beton_clair', a, b, .5, .28)
for t in trous:                                                      # escaliers vers la promenade basse, le long du mur
    nb = 20; h = (ZE - ZB) / nb; g = .3; L = decale(sous_ligne(T.ESP_MER, t - 1, t + 8), -.95)
    for k, (x, y, ux, uy, s) in enumerate(le_long(L, g, 1.0)[:nb]):
        boite('jeu_murs', 'marche', (x + ux * g / 2, y + uy * g / 2), (ux, uy), g + .01, 1.8, ZB - .1, ZE - h * (k + 1))
    x, y, ux, uy, s = le_long(L, 99, 0)[0]; boite('jeu_murs', 'marche', (x, y), (ux, uy), 2.1, 1.8, ZB - .1, ZE)
    J = decale(L, -.98); J = [(*J[0], ZE + .9), (*LineString(J).interpolate(1.9).coords[0], ZE + .9), (*LineString(J).interpolate(1 + nb * g).coords[0], ZB + .9)]
    tube('jeu_murs', 'inox', J, .03, 8); rail(J, 'rail')
    for q in (J[0], J[1], J[2], [(a + b) / 2 for a, b in zip(J[1], J[2])]): poutre('jeu_murs', 'inox', (q[0], q[1], q[2] - .9), tuple(q), .04, .04)
prisme('jeu_sol', 'dalle_basse', BASSE, .4, ZB, pas=4)

# ================= fontaine de Lartigue et mur à arcades =================
fx, fy = T.FONTAINE['c']; Rf = T.FONTAINE['r']; C = lambda r, n=40: Point(fx, fy).buffer(r, n // 4)
prisme('jeu_mobilier', 'pierre_claire', C(T.FONTAINE['trottoir']), ZE - .1, ZE + .14); prisme('jeu_mobilier', 'beton_clair', C(Rf).difference(C(Rf - .42)), ZE, ZE + .62); zone('jeu_mobilier', 'eau_bassin', C(Rf - .42), ZE + .46, 9)
rail([(fx + Rf * math.cos(t), fy + Rf * math.sin(t)) for t in np.linspace(0, 6.283, 40)], 'ledge', ZE + .62)
def disque(obj, mat, c, r0, r1, z0, z1, n=18):
    p = [(c[0] + math.cos(k * 6.2832 / n) * r, c[1] + math.sin(k * 6.2832 / n) * r, z) for r, z in ((r0, z0), (r1, z1)) for k in range(n)]
    tri(obj, mat, p, [(k, (k + 1) % n, n + (k + 1) % n, n + k) for k in range(n)] + [tuple(range(n, 2 * n)), tuple(range(n))[::-1]])
rnd = random.Random(3)
for k, (dx, dy, H) in enumerate(((0, 0, 7.4), (.5, .35, 5.9), (-.55, .3, 5.0), (.35, -.6, 5.5), (-.4, -.55, 4.0), (1.0, -.2, 3.2), (-1.1, -.1, 3.0), (.1, 1.0, 2.6))):
    tube('jeu_mobilier', 'bronze', [(fx + dx, fy + dy, ZE), (fx + dx, fy + dy, ZE + H)], .07, 8)
    for z in np.arange(1.0 + rnd.random() * .5, H - .5, 1.25): r = rnd.uniform(.45, .95) * (1.1 - z / 11); a = rnd.uniform(0, 6.28); disque('jeu_mobilier', 'bronze', (fx + dx + math.cos(a) * r * .5, fy + dy + math.sin(a) * r * .5), r * .4, r, ZE + z, ZE + z + .13)
arcb = [(fx + 8.0 * math.cos(t), fy + 8.0 * math.sin(t)) for t in np.linspace(math.radians(172), math.radians(262), 16)]
for a, b in zip(arcb, arcb[1:]): poutre('jeu_mobilier', 'beton_clair', (*a, ZE + .47), (*b, ZE + .47), .6, .16)
for x, y, ux, uy, s in le_long(arcb, 2.1, .6): boite('jeu_mobilier', 'beton', (x, y), (ux, uy), .34, .5, ZE, ZE + .32)
rail([(fx + 8.3 * math.cos(t), fy + 8.3 * math.sin(t)) for t in np.linspace(math.radians(172), math.radians(262), 16)], 'ledge', ZE + .47)
a, b = T.MUR_ARCADES; La = math.dist(a, b); u = ((b[0] - a[0]) / La, (b[1] - a[1]) / La); nr = (u[1], -u[0])
if (fx - a[0]) * nr[0] + (fy - a[1]) * nr[1] < 0: nr = (-nr[0], -nr[1])
A = lambda s, t=0: (a[0] + u[0] * s + nr[0] * t, a[1] + u[1] * s + nr[1] * t)
DEGAGE_FONTAINE = Polygon([A(-6, 16), A(La + 3, 16), A(La + 3, -3.4), A(-6, -3.4)]).buffer(0)
prisme('jeu_murs', 'enduit_blanc', [A(0), A(La), A(La, -3.4), A(0, -3.4)], 3.5, ZE + 4.4, 'pierre_claire'); boite('jeu_murs', 'enduit_saumon', A(La / 2, -1.6), u, La + .3, 3.9, ZE + 4.4, ZE + 5.35); boite('jeu_murs', 'enduit_saumon', A(La / 2, .06), u, La, .2, ZE + 4.1, ZE + 4.4)
tube('jeu_murs', 'metal_blanc', [(*A(0, .1), ZE + 6.3), (*A(La, .1), ZE + 6.3)], .03)
for s in np.arange(0, La, 1.6): poutre('jeu_murs', 'metal_blanc', (*A(s, .1), ZE + 5.3), (*A(s, .1), ZE + 6.3), .04, .04)
for s in (3, 4.6, 9.5, 11.1, 16, 17.6, 23, 24.6, 28):                # fenêtres en arcade, vitres vertes
    if s > La - 1: continue
    pr = [(-.5, 2.4)] + [(-.5 * math.cos(t), 3.35 + .5 * math.sin(t)) for t in np.linspace(0, math.pi, 9)] + [(.5, 2.4)]
    for m, e, k in (('beton_clair', .03, 1.18), ('metal_vert', .06, 1.0)): tri('jeu_murs', m, [(*A(s + x * k, e), ZE + 3.0 + (z - 3.0) * k) for x, z in pr], [tuple(range(len(pr))), tuple(range(len(pr)))[::-1]])
for k in range(15):                                                  # la fontaine murale en béton sculpté
    s = La * .5 - 8 + k * 1.12; H = rnd.uniform(1.7, 2.5); boite('jeu_murs', 'beton_clair' if k % 4 else 'cuivre_oxyde', A(s, .45 + rnd.uniform(0, .3)), u, 1.1, .7, ZE, ZE + H)
    if k % 2: disque('jeu_murs', 'bronze', A(s, 1.2), .5, .95, ZE + rnd.uniform(.5, 1.7), ZE + rnd.uniform(1.75, 1.85))
def texte(txt, mat, p, u, taille, obj='jeu_enseignes'):
    c = bpy.data.curves.new('t', 'FONT'); c.body = txt; c.size = taille; c.align_x = 'CENTER'; c.extrude = .02; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); n = (u[1], -u[0])
    v = [(p[0] + u[0] * q.co.x + n[0] * (q.co.z + .03), p[1] + u[1] * q.co.x + n[1] * (q.co.z + .03), p[2] + q.co.y) for q in me.vertices]; tri(obj, mat, v, [tuple(f.vertices) for f in me.polygons]); bpy.data.objects.remove(o)
g = Polygon(T.TERRASSE_MERIDIEN); prisme('jeu_murs', 'enduit_creme', g, 1.0, 4.45, 'enduit_blanc'); q = T.TERRASSE_MERIDIEN; uu = ((q[4][0] - q[0][0]) / math.dist(q[4], q[0]), (q[4][1] - q[0][1]) / math.dist(q[4], q[0])); mq = (q[0][0] + uu[0] * 6 + uu[1] * .1, q[0][1] + uu[1] * 6 - uu[0] * .1); boite('jeu_murs', 'enduit_blanc', mq, uu, 4.6, .16, 4.5, 5.5); texte('MUSE', 'enseigne', (mq[0] + uu[1] * .1, mq[1] - uu[0] * .1, 4.75), uu, .7)

# ================= mobilier de skate vu dans le reportage : barre rouge et palettes =================
s = axe.project(Point(30, 11)); p = axe.interpolate(s); q = axe.interpolate(s + 2.6); fb = [(p.x, p.y, ZE + .36), (q.x, q.y, ZE + .36)]; poutre('jeu_mobilier', 'metal_rouge', *fb, .06, .06); rail(fb, 'rail')
uf = ((q.x - p.x) / 2.6, (q.y - p.y) / 2.6)
for t in (.25, 2.35): boite('jeu_mobilier', 'metal_rouge', (p.x + uf[0] * t, p.y + uf[1] * t), uf, .05, .42, ZE, ZE + .05); poutre('jeu_mobilier', 'metal_rouge', (p.x + uf[0] * t, p.y + uf[1] * t, ZE), (p.x + uf[0] * t, p.y + uf[1] * t, ZE + .34), .05, .05)
p = axe.interpolate(s + 13)
for z in (0, .15):
    for k in range(5): boite('jeu_mobilier', 'bois', (p.x + uf[0] * (k - 2) * .24, p.y + uf[1] * (k - 2) * .24), (-uf[1], uf[0]), .85, .2, ZE + z + .1, ZE + z + .13)
    for k in (-1, 0, 1): boite('jeu_mobilier', 'bois', (p.x - uf[1] * k * .36, p.y + uf[0] * k * .36), uf, 1.18, .1, ZE + z, ZE + z + .1)

# ================= plage =================
P, F, _ = cdt([SABLE.intersection(box(-130, -320, 260, 110))], 3.0); zz = ZS(P[:, 0], P[:, 1]); sec = (zz[F].mean(1) > -.6)
tri('plage', 'sable', np.c_[P, zz].tolist(), F[sec].tolist()); tri('fond_marin', 'fond', np.c_[P, zz].tolist(), F[~sec].tolist())
zone('fond_marin', 'fond', SABLE.difference(box(-130, -320, 260, 110)), ZS, 30)
zone('plage', 'sable_clair', Polygon(T.VOLLEY), lambda x, y: ZS(x, y) + .05, 3)
prisme('plage', 'beton', Polygon(T.VOLLEY).buffer(.12).difference(Polygon(T.VOLLEY)), 1.0, T.Z_SABLE + .12)
for p in T.PAVILLONS:
    g = Polygon(p['p']); z0 = ZB if BASSE.intersection(g).area > .3 * g.area else T.Z_SABLE + .12; z1 = z0 + p['h']; c = g.centroid; q = p['p']; l = math.dist(q[0], q[1])
    prisme('plage_batis', 'bois', g, z0 - .5, z0 + .06)
    prisme('plage_batis', 'toile_blanc', g.buffer(.3, join_style=2), z1, z1 + .16, dessous=True)
    if p['toit'] == 'chapiteau': 
        e = list(g.exterior.coords)[:-1]; tri('plage_batis', 'toile_blanc', [(x, y, z1 + .16) for x, y in e] + [(c.x, c.y, z1 + 1.9)], [(i, (i + 1) % len(e), len(e)) for i in range(len(e))])
    for x, y, ux, uy, s in le_long(q + [q[0]], 2.9, 0): poutre('plage_batis', 'metal_blanc', (x, y, z0), (x, y, z1), .09, .09)
    o = max(range(len(q)), key=lambda i: math.dist(q[i], q[(i + 1) % len(q)])); a, b = q[o], q[(o + 1) % len(q)]
    ar = min(range(len(q)), key=lambda i: MER.distance(LineString([q[i], q[(i + 1) % len(q)]]).centroid)); a, b = q[ar], q[(ar + 1) % len(q)]; prisme('plage_batis', 'enduit_blanc', LineString([a, b]).buffer(.08, cap_style=2), z0, z1)
    if p['nom']:
        sens = 1 if (b[0] - a[0]) > 0 else -1; mr = max(range(len(q)), key=lambda i: MER.distance(LineString([q[i], q[(i + 1) % len(q)]]).centroid)); a, b = q[mr], q[(mr + 1) % len(q)]
        if a[0] > b[0] or (abs(a[0] - b[0]) < 3 and a[1] > b[1]): a, b = b, a
        l = math.dist(a, b); uq = ((b[0] - a[0]) / l, (b[1] - a[1]) / l); nq = (uq[1], -uq[0])
        if (((a[0] + b[0]) / 2 - c.x) * nq[0] + ((a[1] + b[1]) / 2 - c.y) * nq[1]) < 0: uq = (-uq[0], -uq[1]); nq = (-nq[0], -nq[1])
        boite('plage_batis', 'toile_blanc', ((a[0] + b[0]) / 2 + nq[0] * .34, (a[1] + b[1]) / 2 + nq[1] * .34), uq, min(l, 7), .06, z1 - .55, z1 + .15); texte(p['nom'].upper(), 'enseigne' if 'Rose' in p['nom'] else 'enseigne_bleu', ((a[0] + b[0]) / 2 + nq[0] * .4, (a[1] + b[1]) / 2 + nq[1] * .4, z1 - .4), uq, .46)
for q in T.PARASOLS:
    for i in range(q['n'][0]):
        for j in range(q['m'][0]):
            x = q['o'][0] + q['u'][0] * i * q['n'][1] + q['v'][0] * j * q['m'][1]; y = q['o'][1] + q['u'][1] * i * q['n'][1] + q['v'][1] * j * q['m'][1]; z = float(ZS([x], [y])[0])
            if z < .35 or any(Polygon(p['p']).buffer(.8).contains(Point(x, y)) for p in T.PAVILLONS): continue
            r = math.atan2(q['v'][1], q['v'][0]); inst('parasol_' + q['c'], x, y, z, r + (R() - .5) * .1, .95 + R() * .1)
            for k in (-.55, .55): inst('transat', x + q['u'][0] * k, y + q['u'][1] * k, z, r + (R() - .5) * .08)
for c in T.CLOTURES:
    for x, y, ux, uy, s in le_long(c, 1.5, 0): z = float(ZS([x], [y])[0]); boite('plage_batis', 'bois', (x, y), (ux, uy), 1.46, .04, z, z + 1.0)
for b in T.BOSQUETS:
    g = Polygon(b['p']); x, y = g.centroid.coords[0]; z = float(ZS([x], [y])[0]); prisme('plage_batis', 'beton_clair', g.difference(g.buffer(-.3)), .5, z + .4); zone('plage_batis', 'herbe', g.buffer(-.3), z + .3, 3)
    x0, y0, x1, y1 = g.bounds; n = 0
    for _ in range(400):
        x, y = random.uniform(x0, x1), random.uniform(y0, y1)
        if g.buffer(-1).contains(Point(x, y)) and n < b['n']: n += 1; e = random.uniform(.8, 1.15); inst(dict(pin='pin_%d' % (n % 3), olivier='feuillu_%d' % (n % 2), palmier='phenix')[b['e']], x, y, z + .3, R() * 6.28, e * dict(pin=.95, olivier=.75, palmier=.8)[b['e']])
# poste de secours vitré sur son mât (photos 2011)
px, py = -20.5, -70.5; tube('plage_batis', 'beton_clair', [(px, py, 1), (px, py, 4.3)], .35, 10); boite('plage_batis', 'beton_clair', (px, py), (1, 0), 2.6, 2.6, 4.2, 4.5); boite('plage_batis', 'vitre', (px, py), (1, 0), 2.7, 2.7, 4.5, 6.0); boite('plage_batis', 'metal_blanc', (px, py), (1, 0), 3.2, 3.2, 6.0, 6.2); tube('plage_batis', 'metal_blanc', [(px, py, 6), (px, py, 11)], .05)

# ================= digues =================
def digue(d, z=T.Z_DIGUE, parapet=True, mat='beton'):
    L = LineString(d['axe']); g = L.buffer(d['l'] / 2, cap_style=2, join_style=2); prisme('digues', mat, g, -4, z, 'beton_clair', pas=6)
    if parapet and d.get('large'):
        e = [p for p in decale(d['axe'], d['large'] * (d['l'] / 2 - .3))]; prisme('digues', 'beton', LineString(e).buffer(.3, cap_style=2, join_style=2), 0, z + 1.05, 'beton_clair'); rail([(*p, z + 1.05) for p in decale(e, -d['large'] * .3)], 'ledge')
        for k, x, r in ((0, 2.2, 1.0), (1, 4.4, .95), (2, 6.4, .85), (3, 8.2, .7)):
            for x_, y_, ux, uy, s in le_long(decale(d['axe'], d['large'] * (d['l'] / 2 + x)), 1.9, R() * 1.5): inst('rocher_%d' % random.randrange(4), x_ + R() * .9, y_ + R() * .9, z + .2 - k * .95 + R() * .5, R() * 6.28, r * random.uniform(.85, 1.45))
        for end in (d['axe'][-1],) + ((d['axe'][0],) if d is T.DIGUES[1] else ()):
            for _ in range(26): t = R() * 6.28; rr = 2.5 + R() * 4; inst('rocher_%d' % random.randrange(4), end[0] + math.cos(t) * rr, end[1] + math.sin(t) * rr, 1.2 - rr * .28, R() * 6.28, random.uniform(.8, 1.3))
for d in T.DIGUES: digue(d)
digue(T.DIGUE_CENTRE, 1.35, False)
digue(dict(axe=T.JETEE_NORD['axe'], l=T.JETEE_NORD['l']), 1.9, False)
for x, y, ux, uy, s in le_long(T.JETEE_NORD['axe'], 2.2, 1): boite('digues', 'metal_blanc', (x - uy * 1.0, y + ux * 1.0), (ux, uy), 2.1, .05, 1.9, 3.5)
for x, y, ux, uy, s in le_long(decale(T.DIGUES[1]['axe'][1:3], -1.4), 4.6, 4):  # drapeaux monégasques
    tube('digues', 'metal_blanc', [(x, y, 1), (x, y, 9.4)], .05); w = random.uniform(-.3, .3)
    for m, z0, z1 in (('drapeau_rouge', 8.4, 9.2), ('drapeau_blanc', 7.6, 8.4)):
        v = [(x + ux * t * 2.2 + -uy * math.sin(t * 5 + w) * .22 * t, y + uy * t * 2.2 + ux * math.sin(t * 5 + w) * .22 * t, z - t * .25) for z in (z0, z1) for t in np.linspace(0, 1, 8)]; f = [(i, i + 1, i + 9, i + 8) for i in range(7)]; tri('digues', m, v, f + [q[::-1] for q in f])
a, b = T.PASSERELLE; L = math.dist(a, b); u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); n = (-u[1], u[0])
for k in range(int(L / .16)):                                       # passerelle en bois à cordages (photo 2011)
    s = k * .16; z = 1.9 + .28 * math.sin(math.pi * s / L); boite('digues', 'bois_sombre', (a[0] + u[0] * s, a[1] + u[1] * s), u, .145, 2.1, z - .06, z)
for e in (-1, 1):
    pr = None
    for s in np.linspace(.1, L - .1, 7):
        z = 1.9 + .28 * math.sin(math.pi * s / L); q = (a[0] + u[0] * s + n[0] * e, a[1] + u[1] * s + n[1] * e); boite('digues', 'bois_sombre', q, u, .14, .1, z - .3, z + 1.12)
        if pr:
            for h in (1.0, .55): m_ = [((pr[0] * (1 - t) + q[0] * t), (pr[1] * (1 - t) + q[1] * t), (pr[2] * (1 - t) + z * t) + h - .16 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 6)]; tube('digues', 'corde', m_, .03, 6)
        pr = (*q, z)
    poutre('digues', 'bois_sombre', (a[0] + n[0] * e, a[1] + n[1] * e, 1.85), (b[0] + n[0] * e, b[1] + n[1] * e, 1.85), .16, .3)
for x in (T.ROCHES_GF,):                                             # enrochements au pied du Grimaldi Forum
    ext = [(-101, -262)] + x[1:] + [(-118, -380), (-130, -400), (-150, -420), (-175, -440)]
    for k in range(6):
        for x_, y_, ux, uy, s in le_long(decale(ext, 1.0 + k * 1.7), 1.7, R()): inst('rocher_%d' % random.randrange(4), x_ + R(), y_ + R(), 2.6 - k * .75 + R() * .5, R() * 6.28, random.uniform(.9, 1.5))
rng = np.random.default_rng(1)
for (x, y) in ((60, -200), (125, -132), (15, -222), (150, -230)): inst('bouee', x, y, .1)

json.dump(dict(rails=murets, lisse=[[float(v) for v in (*p, z)] for p, z in zip(mc, zc)], zones=[[list(map(float, p)) for p in g.exterior.coords] for q in (P_descA, P_descB, P_pente, P_palier, P_rampe2, P_mur2, P_bac, P_pied3, P_poche) for g in (q.geoms if hasattr(q, 'geoms') else [q])], trous=[[list(map(float, p)) for p in g.exterior.coords] for g in TREM + [BAT_CAT, BAT_BAO]], haies=HAIES_), open(DON + 'murets.json', 'w'))
exec(open(ICI + '/construire_ville.py').read())
