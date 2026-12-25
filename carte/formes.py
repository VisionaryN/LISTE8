# Formes de base des plantes : cartes de feuillage, boules, couronnes.
from mathutils import noise
def carte(ob, mat, c, u, v, l, h, uv=((0, 0), (1, 0), (1, 1), (0, 1))):
    p = [tuple(c[i] + u[i] * a * l / 2 + v[i] * b * h / 2 for i in range(3)) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; tri(ob, mat, p, [(0, 1, 2, 3)], uv=uv)
def dirh(r): v = np.array([r.gauss(0, 1) for _ in range(3)]); return v / np.linalg.norm(v)
def boule(ob, mat, c, rx, rz, r, n=12, m=7, br=.18):
    p = []; 
    for i in range(m + 1):
        for j in range(n): a, b = math.pi * i / m, 6.2832 * j / n; k = 1 + br * noise.noise((math.sin(a) * math.cos(b) * 1.7 + r.random() * .05 + c[2], math.sin(a) * math.sin(b) * 1.7 + c[0], math.cos(a) * 1.7 + c[1])) * 2; p.append((c[0] + rx * k * math.sin(a) * math.cos(b), c[1] + rx * k * math.sin(a) * math.sin(b), c[2] + rz * k * math.cos(a)))
    tri(ob, mat, p, [(i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n) for i in range(m) for j in range(n)])
def couronne(ob, mat, c, rx, rz, nb, t, r, plat=0.0, creux=.45):
    for _ in range(nb):
        d = dirh(r); k = creux + (1 - creux) * r.random() ** .5; q = (c[0] + d[0] * rx * k, c[1] + d[1] * rx * k, c[2] + d[2] * rz * k); n = d * .8 + dirh(r) * .7 + np.array((0, 0, plat)); n /= np.linalg.norm(n); u = np.cross(n, dirh(r)); u /= np.linalg.norm(u); e = t * r.uniform(.75, 1.25); carte(ob, mat, q, u, np.cross(n, u), e, e)
