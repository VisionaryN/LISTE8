"""Outils de géométrie : accumulateur de maillages par (objet, matière), triangulation contrainte de zones, murs, boîtes."""
import math, collections
import numpy as np
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import contains_xy
from shapely.prepared import prep
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

class Maille:
    def __init__(s): s.v = []; s.f = []; s.uv = []; s.c = []
M = collections.defaultdict(Maille)            # (objet, matière) -> maillage
TUILE = {}                                     # matière -> taille du motif en mètres
def tri(obj, mat, pts, faces, uv=None, col=None):
    m = M[(obj, mat)]; o = len(m.v); m.v += [tuple(map(float, p)) for p in pts]; t = TUILE.get(mat, 1.0)
    for f in faces:
        m.f.append(tuple(o + i for i in f))
        if uv is None:                         # projection boîte
            a, b, c = (np.array(pts[f[k]], float) for k in (0, 1, 2)); n = np.abs(np.cross(b - a, c - a))
            k = int(np.argmax(n)); 
            for i in f:
                p = pts[i]; m.uv.append(((p[1] if k == 0 else p[0]) / t, (p[1] if k == 2 else p[2]) / t))
        else: m.uv += [(uv[i][0] / t, uv[i][1] / t) for i in f]
        if col is not None: m.c += [col[i] for i in f]
def polys(g):
    if g.is_empty: return []
    return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if p.geom_type == 'Polygon' and p.area > 0.01]
def densifie(c, pas):
    out = []
    for (x0, y0), (x1, y1) in zip(c, c[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0) / pas)); out += [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n) for k in range(n)]
    return out
def cdt(regions, pas, points=None):
    """regions : liste de polygones disjoints. Renvoie sommets 2D, triangles, indice de région par triangle."""
    V, E, idx = [], [], {}
    def ad(p):
        k = (round(p[0], 2), round(p[1], 2))
        if k not in idx: idx[k] = len(V); V.append(Vector(k))
        return idx[k]
    for g in regions:
        for p in polys(g):
            for r in [p.exterior] + list(p.interiors):
                c = [ad(q) for q in densifie(list(r.coords), pas)]
                E += [(a, b) for a, b in zip(c, c[1:] + c[:1]) if a != b]
    U = unary_union(regions)
    if points is None:
        x0, y0, x1, y1 = U.bounds; gx, gy = np.meshgrid(np.arange(x0 + pas / 2, x1, pas), np.arange(y0 + pas / 2, y1, pas)); gx = gx + (np.arange(gx.shape[0]) % 2)[:, None] * pas / 2; points = np.c_[gx.ravel(), gy.ravel()]
    ins = contains_xy(U.buffer(-pas * .35), points[:, 0], points[:, 1])
    for p in points[ins]: ad(p)
    v, _, f, *_ = delaunay_2d_cdt(V, E, [], 0, 1e-4)
    P = np.array([(q.x, q.y) for q in v]); F = np.array([t for t in f if len(t) == 3])
    c = P[F].mean(1); lab = np.full(len(F), -1)
    for i, g in enumerate(regions): lab[contains_xy(g, c[:, 0], c[:, 1])] = i
    a, b, d = P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]; s = (b[:, 0] - a[:, 0]) * (d[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (d[:, 0] - a[:, 0]); F[s < 0] = F[s < 0][:, ::-1]
    k = (lab >= 0) & (np.abs(s) > 1e-5); return P, F[k], lab[k]
def zone(obj, mat, poly, z, pas=4.0, uvf=None):
    """Sol : z = nombre ou fonction (x, y) -> z"""
    if poly.is_empty: return
    P, F, _ = cdt([poly], pas); used = np.unique(F); r = np.full(len(P), -1); r[used] = np.arange(len(used)); P = P[used]; F = r[F]
    zz = z(P[:, 0], P[:, 1]) if callable(z) else np.full(len(P), z)
    tri(obj, mat, np.c_[P, zz].tolist(), F.tolist(), uv=None if uvf is None else [uvf(*p) for p in P])
def mur(obj, mat, ligne, z0, z1, ferme=False, inverse=False):
    """Mur vertical sans épaisseur le long d'une ligne. z0, z1 : nombre ou fonction (x, y). Face visible à droite du sens de parcours."""
    L = list(ligne) + ([ligne[0]] if ferme else []); g = lambda z, p: z(p[0], p[1]) if callable(z) else z; s = 0
    for a, b in zip(L, L[1:]):
        l = math.hypot(b[0] - a[0], b[1] - a[1])
        if l < 1e-3: continue
        p = [(a[0], a[1], g(z0, a)), (b[0], b[1], g(z0, b)), (b[0], b[1], g(z1, b)), (a[0], a[1], g(z1, a))]
        tri(obj, mat, p, [(0, 3, 2, 1) if inverse else (0, 1, 2, 3)], uv=[(s, p[0][2]), (s + l, p[1][2]), (s + l, p[2][2]), (s, p[3][2])]); s += l
def prisme(obj, mat, poly, z0, z1, mat_haut=None, dessous=False, pas=50):
    """Volume extrudé (polygone shapely ou liste de points)."""
    g = poly if hasattr(poly, 'geom_type') else Polygon(poly)
    for p in polys(g.buffer(0)):
        e = list(p.exterior.coords)[:-1]
        if not p.exterior.is_ccw: e = e[::-1]
        mur(obj, mat, e, z0, z1, True)
        for h in p.interiors:
            q = list(h.coords)[:-1]; mur(obj, mat, q if not h.is_ccw else q[::-1], z0, z1, True)
        zone(obj, mat_haut or mat, p, z1, pas)
        if dessous:
            P, F, _ = cdt([p], pas); zz = z0 if not callable(z0) else 0
            tri(obj, mat, [(x, y, zz) for x, y in P], F[:, ::-1].tolist())
def boite(obj, mat, c, u, lx, ly, z0, z1, incl=0.0):
    """Boîte orientée : centre c (x, y), axe u unitaire, longueur lx selon u, largeur ly. incl : hauteur ajoutée au bout +u."""
    n = (-u[1], u[0]); p = []
    for z in (z0, z1):
        for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)): p.append((c[0] + u[0] * a * lx / 2 + n[0] * b * ly / 2, c[1] + u[1] * a * lx / 2 + n[1] * b * ly / 2, z + incl * (a + 1) / 2))
    tri(obj, mat, p, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def poutre(obj, mat, a, b, l, h):
    """Barre entre deux points 3D (section l x h), le dessus passe par a-b."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d)
    if L < 1e-4: return
    d /= L; s = np.cross(d, (0, 0, 1)); s = np.array((1., 0, 0)) if np.linalg.norm(s) < 1e-3 else s / np.linalg.norm(s); t = np.cross(s, d)
    p = []
    for q in (a, b):
        for i, j in ((-1, 0), (1, 0), (1, -1), (-1, -1)): p.append(tuple(q + s * i * l / 2 + t * j * h))
    tri(obj, mat, p, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)])
def tube(obj, mat, pts, r, n=6):
    """Tube le long d'une polyligne 3D."""
    P = [np.array(p, float) for p in pts]; R = []
    for i, p in enumerate(P):
        d = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; d /= max(np.linalg.norm(d), 1e-9); s = np.cross(d, (0, 0, 1)); s = np.array((1., 0, 0)) if np.linalg.norm(s) < 1e-3 else s / np.linalg.norm(s); t = np.cross(s, d)
        rr = r[i] if hasattr(r, '__len__') else r; R += [tuple(p + (s * math.cos(a) + t * math.sin(a)) * rr) for a in np.arange(n) * 2 * math.pi / n]
    F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(P) - 1) for j in range(n)]; F += [tuple(range(n))[::-1], tuple((len(P) - 1) * n + j for j in range(n))]
    tri(obj, mat, R, F)
def le_long(L, pas, debut=0.0):
    """Points espacés le long d'une polyligne : (x, y, ux, uy, s)"""
    out = []; s = 0; nxt = debut
    for a, b in zip(L, L[1:]):
        l = math.hypot(b[0] - a[0], b[1] - a[1]); u = ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
        while nxt <= s + l + 1e-6: t = nxt - s; out.append((a[0] + u[0] * t, a[1] + u[1] * t, u[0], u[1], nxt)); nxt += pas
        s += l
    return out
def decale(L, d):
    """Polyligne décalée de d mètres vers la gauche du sens de parcours."""
    out = []; n = len(L)
    for i, p in enumerate(L):
        ns = []
        for a, b in ((i - 1, i), (i, i + 1)):
            if a < 0 or b >= n: continue
            dx, dy = L[b][0] - L[a][0], L[b][1] - L[a][1]; l = math.hypot(dx, dy); ns.append((-dy / l, dx / l))
        nx, ny = sum(q[0] for q in ns) / len(ns), sum(q[1] for q in ns) / len(ns); k = max(.3, nx * nx + ny * ny); out.append((p[0] + nx * d / k, p[1] + ny * d / k))
    return out
def sous_ligne(L, s0, s1):
    g = LineString(L); s0, s1 = max(0, s0), min(g.length, s1); d = 0; out = [g.interpolate(s0).coords[0]]
    for a, b in zip(L, L[1:]):
        d += math.hypot(b[0] - a[0], b[1] - a[1])
        if s0 + .01 < d < s1 - .01: out.append(b)
    return out + [g.interpolate(s1).coords[0]]
