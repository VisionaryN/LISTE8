"""Un bloc « escalier + palier + longue rampe » collé au mur rose. Partagé par construire.py, scene_fontaine.py et le jeu.
s = longueur depuis le pied de l'escalier, le long du mur ; t = distance au mur, vers la mer."""
import math
from shapely.geometry import Polygon, Point, LineString
def sur(h, s): (ax, ay), (bx, by) = h['a'], h['b']; L = math.dist(h['a'], h['b']); return ax + (bx - ax) * s / L, ay + (by - ay) * s / L
class Bloc:
    def __init__(b, h, zt, ze, mur=None):
        b.h, b.zt, b.ze = h, zt, ze; b.L = L = math.dist(h['a'], h['b']); b.u = u = ((h['b'][0] - h['a'][0]) / L, (h['b'][1] - h['a'][1]) / L)
        n = (-u[1], u[0]); b.n = n if n[0] - n[1] > 0 else (-n[0], -n[1]); b.dir = b.u[0] * b.n[1] - b.u[1] * b.n[0] > 0      # la mer est au sud-est
        b.nb = round((zt - ze) / .158); w = h['l'] + h['ep']; b.ext = w; e, p = h['esc'], h['pal']
        b.prof = [(-.55, ze + .90), (-.10, ze + .92), (e - .15, zt + .84), (p + .1, zt + .62), (L + .1, ze + h['bout'] + .1), (L + .45, ze + h['bout'])]
    def P(b, s, t): return b.h['a'][0] + b.u[0] * s + b.n[0] * t, b.h['a'][1] + b.u[1] * s + b.n[1] * t
    def region(b, haut=.1, bas=.02): return Polygon([(b.prof[0][0] + .1, b.ze - bas)] + [(s, z - haut) for s, z in b.prof] + [(b.prof[-1][0], b.ze - bas)])
    def dedans(b, s): 
        for (s0, z0), (s1, z1) in zip(b.prof, b.prof[1:]):
            if s0 <= s <= s1: return z0 + (z1 - z0) * (s - s0) / (s1 - s0)
