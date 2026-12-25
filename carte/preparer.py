"""Prépare les données de la carte : relief, immeubles (hauteurs LiDAR), arbres, voirie.
Entrées (dossier brut, téléchargé depuis data.geopf.fr et OpenStreetMap) -> sorties légères dans donnees/."""
import sys, os, json, math, xml.etree.ElementTree as ET
import numpy as np
from scipy import ndimage as nd
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import contains_xy, make_valid
from PIL import Image
import importlib.util
ICI = os.path.dirname(os.path.abspath(__file__))
sp = importlib.util.spec_from_file_location('T', ICI + '/trace.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T)
BRUT, OSM = sys.argv[1], sys.argv[2]; OUT = ICI + '/donnees/'
L = lambda n: np.load(f'{BRUT}/{n}.npy').astype('f4')
R = 600
# ---------- relief proche (1 m) : RGE ALTI d'avant travaux, complété par le LiDAR ----------
hr, mnt = L('near_hr'), L('near_mnt')
bad = (hr < -0.5) | (hr > 1500); bad = nd.binary_dilation(bad, iterations=2)
near = np.where(bad, np.where(mnt > -50, mnt, 0), hr)
near = nd.gaussian_filter(near, 0.8)
np.savez_compressed(OUT + 'relief_proche.npz', z=np.round(near, 2).astype('f2'))
wd, wa = L('wide_dem'), L('wide_alt'); wide = np.where((wd < -5) | (wd > 1500), wa, wd)
np.savez_compressed(OUT + 'relief_large.npz', z=np.round(nd.gaussian_filter(wide, 0.6), 1).astype('f2'), bbox=[-3600, -3200, 3000, 4400])
# ---------- surface LiDAR 0,5 m ----------
mns = np.zeros((2400, 2400), 'f4')
for i in range(2):
    for j in range(2): mns[(1 - j) * 1200:(2 - j) * 1200, i * 1200:(i + 1) * 1200] = L(f'mns_{i}{j}')
xs = (np.arange(2400) + 0.5) / 2 - R; ys = R - (np.arange(2400) + 0.5) / 2
XX, YY = np.meshgrid(xs, ys)
near2 = np.repeat(np.repeat(near, 2, 0), 2, 1)
# ville au-delà : maillage de surface 4 m
wm = L('wide_mns'); wx = -3600 + (np.arange(1650) + .5) * 4; wy = 4400 - (np.arange(1900) + .5) * 4
wm = np.where((wm < -5) | (wm > 1500), np.nan, wm)
np.savez_compressed(OUT + 'surface_ville.npz', z=np.round(wm, 1).astype('f2'), bbox=[-3600, -3200, 3000, 4400])
# ---------- OSM ----------
r = ET.parse(OSM).getroot(); kx = 111320 * math.cos(math.radians(T.LAT0)); ky = 110574
N = {n.get('id'): ((float(n.get('lon')) - T.LON0) * kx, (float(n.get('lat')) - T.LAT0) * ky) for n in r.iter('node')}
W = {}
for w in r.iter('way'):
    W[w.get('id')] = ({t.get('k'): t.get('v') for t in w.iter('tag')}, [N[n.get('ref')] for n in w.iter('nd') if n.get('ref') in N])
APRES = {'Accès Sud', 'Accès Centre', 'Accès Nord', 'Police Larvotto'}   # construits après 2019
bat = []; vus = []
cand = [(t, P) for t, P in W.values() if 'building' in t and t.get('building') not in ('roof', 'construction') and t.get('name') not in APRES and len(P) > 3]
for x in r.iter('relation'):
    t = {k.get('k'): k.get('v') for k in x.iter('tag')}
    if 'building' in t:
        for m in x.iter('member'):
            if m.get('role') == 'outer' and m.get('ref') in W: cand.append((t, W[m.get('ref')][1]))
def polys(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if p.geom_type == 'Polygon' and p.area > 0]
def raster_poly(mask, x0, y1):  # masque 0,5 m -> polygones
    out = []; lab, n = nd.label(mask)
    for k in range(1, n + 1):
        m = lab == k
        if m.sum() < 80: continue
        rects = []
        for i in range(m.shape[0]):
            row = np.flatnonzero(np.diff(np.concatenate([[0], m[i], [0]])))
            for a, b in zip(row[::2], row[1::2]): rects.append(box(x0 + a / 2, y1 - (i + 1) / 2, x0 + b / 2, y1 - i / 2))
        g = unary_union(rects).buffer(0.8, join_style=2).buffer(-0.8, join_style=2).simplify(1.1)
        rr = g.minimum_rotated_rectangle
        if g.area > 0.72 * rr.area: g = rr
        out += polys(g)
    return out
plage = Polygon([(-95, -262), (-140, -210), (-142, -170), (-108, -118), (60, 20), (90, 20), (130, 28), (170, -25), (0, -160)])
for t, P in cand:
    g = make_valid(Polygon(P))
    for p in polys(g):
        c = p.centroid
        if p.area < 25 or abs(c.x) > 585 or abs(c.y) > 585 or plage.contains(c) or p.intersection(plage).area > 0.3 * p.area: continue
        if any(q.intersection(p).area > 0.6 * p.area for q in vus): continue
        vus.append(p); q = p.simplify(0.25); x0, y0, x1, y1 = p.bounds
        i0, i1 = int((R - y1) * 2) - 2, int((R - y0) * 2) + 3; j0, j1 = int((x0 + R) * 2) - 2, int((x1 + R) * 2) + 3
        i0, j0 = max(i0, 0), max(j0, 0); xx, yy, zz = XX[i0:i1, j0:j1], YY[i0:i1, j0:j1], mns[i0:i1, j0:j1]
        ins = contains_xy(p.buffer(-0.8), xx, yy)
        if ins.sum() < 20: ins = contains_xy(p, xx, yy)
        if ins.sum() < 8: continue
        zz = nd.median_filter(zz, 3); v = zz[ins]
        ring = contains_xy(p.buffer(2.5), xx, yy) & ~contains_xy(p.buffer(0.5), xx, yy)
        gnd = near2[i0:i1, j0:j1][ring]; g0, g1 = float(np.percentile(gnd, 4)), float(np.percentile(gnd, 90))
        h0 = float(np.percentile(v, 50)); 
        if h0 - g0 < 2.2: continue
        # niveaux : recherche des paliers (≥ 12 % de la surface, écart > 2,4 m)
        lv = []; hist, ed = np.histogram(v, bins=np.arange(v.min() - 1, v.max() + 2, 1.0)); s = nd.uniform_filter1d(hist.astype(float), 3)
        for k in np.argsort(-s):
            z = ed[k] + .5
            if s[k] * 3 < 0.10 * v.size: break
            if all(abs(z - a) > 2.4 for a in lv): lv.append(float(np.median(v[abs(v - z) < 1.6])))
            if len(lv) > 4: break
        lv = sorted(lv or [h0]); parts = [dict(p=[[round(a, 2), round(b, 2)] for a, b in q.exterior.coords[:-1]], z=round(lv[0], 2))]
        for a, b in zip(lv, lv[1:]):
            m = ins & (zz > (a + b) / 2); m = nd.binary_dilation(nd.binary_opening(m, iterations=1), iterations=2) & contains_xy(p, xx, yy)
            if m.sum() > 0.86 * contains_xy(p, xx, yy).sum(): gs = [q]
            else: gs = raster_poly(m, x0=-R + j0 / 2, y1=R - i0 / 2)
            for w in gs:
                for u in polys(w.intersection(q)):
                    if u.area > 18: parts.append(dict(p=[[round(c_, 2), round(d_, 2)] for c_, d_ in u.exterior.coords[:-1]], z=round(b, 2)))
        if len(parts) > 1 and abs(Polygon(parts[1]['p']).area - q.area) < 0.03 * q.area: parts = parts[1:]
        bat.append(dict(n=t.get('name', ''), sol=round(g0, 2), sol2=round(g1, 2), parts=parts, a=round(p.area), d=round(max(0, plage.distance(p)))))
bat.sort(key=lambda b: b['d'])
json.dump(bat, open(OUT + 'immeubles.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('immeubles', len(bat), 'volumes', sum(len(b['parts']) for b in bat))
for b in bat[:26]: print(b['n'], b['d'], 'sol', b['sol'], 'toits', [p['z'] for p in b['parts']])
# ---------- arbres : maxima locaux du LiDAR hors bâti, là où la photo 2012 est verte ----------
im = np.asarray(Image.open(BRUT + '/ortho_near.jpg').resize((2400, 2400), 3)).astype('f4')
exg = 2 * im[..., 1] - im[..., 0] - im[..., 2]; exg = nd.gaussian_filter(exg, 2); lum = nd.gaussian_filter(im.mean(2), 2)
hsol = mns - near2; bmask = np.zeros_like(hsol, bool)
B = unary_union([p.buffer(1.0) for p in vus]); bmask = contains_xy(B, XX, YY)
eau = near2 < 0.3
v = nd.gaussian_filter(np.clip(hsol, 0, 30), 1.6); v[bmask | eau] = 0; v[(exg < 4) & (lum > 95)] = 0
arb = []
pk = (v == nd.maximum_filter(v, 9)) & (v > 2.6)
for i, j in zip(*np.nonzero(pk)):
    x, y = xs[j], ys[i]
    if hsol[i, j] > 24: continue
    arb.append([round(float(x), 1), round(float(y), 1), round(float(near2[i, j]), 2), round(float(hsol[max(0,i-1):i+2, max(0,j-1):j+2].max()), 1), int(np.clip(exg[i, j], -20, 100)), int(im[i, j, 0]), int(im[i, j, 1]), int(im[i, j, 2])])
json.dump(arb, open(OUT + 'arbres_lidar.json', 'w'), separators=(',', ':')); print('arbres', len(arb))
# masque de verdure 2012 dans la zone de jeu (1 m) et masque de végétation basse
np.savez_compressed(OUT + 'verdure.npz', v=(exg > 14).reshape(1200, 2, 1200, 2).mean((1, 3)) > 0.5)
# ---------- voirie ----------
lar = dict(primary=9, secondary=8, tertiary=7, residential=6, unclassified=6, service=4, trunk=9, primary_link=6, secondary_link=6, living_street=5)
voies = []
for t, P in W.values():
    h = t.get('highway')
    if h in lar and len(P) > 1 and t.get('tunnel') != 'yes' and not any(abs(x) > 640 or abs(y) > 640 for x, y in P[:1]):
        n = t.get('lanes'); l = lar[h] if not n else max(3.4, 3.3 * float(n.split(';')[0]) + (0.6 if t.get('oneway') == 'yes' else 0))
        voies.append(dict(p=[[round(a, 2), round(b, 2)] for a, b in P], l=l, n=t.get('name', ''), u=t.get('oneway') == 'yes', t=h, z=int(t.get('layer', '0') or 0)))
    elif h in ('footway', 'pedestrian', 'steps') and len(P) > 1 and t.get('tunnel') != 'yes' and all(abs(x) < 330 and abs(y) < 380 for x, y in P):
        voies.append(dict(p=[[round(a, 2), round(b, 2)] for a, b in P], l=2.4, n=t.get('name', ''), u=False, t=h, z=int(t.get('layer', '0') or 0)))
json.dump(voies, open(OUT + 'voirie.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('voies', len(voies))
print([ (v['n'],v['t'],v['l'],v['u']) for v in voies if 'Princesse Grace' in v['n']][:20])
Image.open(BRUT + '/ortho_near.jpg').save(OUT + 'ortho_2012_proche.jpg', quality=85); Image.open(BRUT + '/ortho_wide.jpg').save(OUT + 'ortho_2012_large.jpg', quality=80)
# ---------- pins et palmiers de 2012 le long de la promenade : couverts sombres et verts de la photo ----------
sombre = (nd.gaussian_filter(im.mean(2), 3) < 92) & (nd.gaussian_filter(exg, 2) > 3) & ~bmask
sombre &= (XX > -190) & (XX < 110) & (YY > -260) & (YY < 80); dist = nd.distance_transform_edt(sombre) / 2
ax = np.array(T.ESP_MUR); from shapely import distance as sdist, points as spts
ok = np.argwhere((dist > .9)); L = sdist(spts(xs[ok[:, 1]], ys[ok[:, 0]]), LineString(T.ESP_MUR)); ok = ok[L < 34]; ok = ok[np.argsort(-dist[ok[:, 0], ok[:, 1]])]; pris = []
for i, j in ok:
    p = (xs[j], ys[i]); e = float(np.clip(dist[i, j], 1.4, 3.2))
    if all((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 > (1.45 * max(1.9, min(e, q[2]))) ** 2 for q in pris): pris.append((round(float(p[0]), 1), round(float(p[1]), 1), round(e, 1)))
json.dump(pris, open(OUT + 'arbres_2012.json', 'w'), separators=(',', ':')); print('arbres 2012 de la promenade', len(pris))
