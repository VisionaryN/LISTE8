"""Fabrique les textures : pierre de l'esplanade, mur rose, briques, façades lointaines, feuillages (dessinés ici d'après les photos),
et télécharge les matières Poly Haven (CC0). Sortie : textures/<nom>_{diff,nor,rough}.jpg"""
import os, io, json, sys, urllib.request, concurrent.futures as cf
import numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)) + '/textures/'
rng = np.random.default_rng(7)
def bruit(n, f, s=1.0):
    a = np.zeros((n, n)); 
    for k in range(6):
        m = max(2, int(f * 2 ** k)); 
        if m > n: break
        g = rng.random((m, m)); g = np.pad(g, ((0, 1), (0, 1)), 'wrap'); a += nd.zoom(g, n / m, order=1, mode='grid-wrap')[:n, :n] * 0.55 ** k
    a -= a.mean(); return a / a.std() * s
def nor(h, f):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * f; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * f
    n = np.stack([-gx, gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return ((n * .5 + .5) * 255).astype('u1')
def sauve(nom, c, h, f, r):
    Image.fromarray(np.clip(c, 0, 255).astype('u1')).save(D + nom + '_diff.jpg', quality=90)
    Image.fromarray(nor(h, f)).save(D + nom + '_nor.jpg', quality=90)
    Image.fromarray(np.clip(r * 255, 0, 255).astype('u1')).save(D + nom + '_rough.jpg', quality=85)
def esplanade(n=2048):   # 8 m : lames de 33 cm, longues de 1,6 à 4 m, posées en travers, par paquets de teintes
    c = np.zeros((n, n, 3)); h = np.zeros((n, n)); r = np.zeros((n, n)); k = 24; w = n / k
    ton = [(196, 189, 178), (184, 177, 168), (171, 164, 156), (206, 199, 187), (160, 150, 140)]
    paq = nd.gaussian_filter(rng.random((k, 16)), (1.2, 1.6), mode='wrap'); paq = (paq - paq.min()) / np.ptp(paq)
    for i in range(k):
        y0, y1 = int(i * w), int((i + 1) * w); x = int(rng.random() * n / 3); fin = x + n
        while x < fin - 20:
            L = int(rng.uniform(1.6, 4) / 8 * n); L = L if fin - x - L > .8 / 8 * n else fin - x
            t = np.array(ton[min(4, int(paq[i, int((x + L / 2) % n / n * 16)] * 3.4 + rng.random() * 1.6))], float) + rng.normal(0, 4)
            ix = np.arange(x, x + L) % n; c[y0:y1, ix] = t; h[y0:y1, ix] = rng.normal(0, .15); r[y0:y1, ix] = rng.uniform(.42, .56)
            for e in range(2): c[y0:y1, (x + e) % n] *= .72; h[y0:y1, (x + e) % n] -= 1.2
            x += L
        c[y0:y0 + 3] *= .70; h[y0:y0 + 3] -= 1.4; r[y0:y0 + 3] = .8
    v = nd.gaussian_filter1d(rng.normal(0, 1, (n, n)), 22, axis=1, mode='wrap'); v /= v.std(); g = bruit(n, 4)
    c += v[..., None] * 3.2 + g[..., None] * 3.5; tache = np.clip(bruit(n, 9) - 1.7, 0, 2); c -= tache[..., None] * 16
    sauve('esplanade', c, h + v * .10 + bruit(n, 256) * .10, 1.1, r + g * .03 + tache * .1)
def mur_rose(n=2048):    # 4 m : assises de 27 cm en pierre rose éclatée, joints creux horizontaux marqués
    c = np.zeros((n, n, 3)); h = np.zeros((n, n)); k = 15; w = n / k; g = bruit(n, 10); f = bruit(n, 60); u = bruit(n, 200)
    for i in range(k):
        y0, y1 = int(i * w), int((i + 1) * w); x = int(rng.random() * n); fin = x + n
        while x < fin - 5:
            L = int(rng.uniform(.45, 1.5) / 4 * n); L = L if fin - x - L > .35 / 4 * n else fin - x; ix = np.arange(x, x + L) % n
            t = np.array([(224, 178, 146), (214, 160, 128), (230, 192, 164), (205, 150, 122), (226, 184, 150)][rng.integers(5)], float) + rng.normal(0, 5)
            if rng.random() < .05: t = np.array([226, 212, 196.])
            c[y0:y1, ix] = t; yy = np.minimum(np.arange(y1 - y0), np.arange(y1 - y0)[::-1])[:, None] / w; xx = np.minimum(np.arange(L), np.arange(L)[::-1])[None] / w
            h[y0:y1, ix] = np.clip(np.minimum(yy * 9, xx * 14), 0, 1) * 5 + rng.normal(0, .8)
            x += L
        c[y0:y0 + 9] *= .38; h[y0:y0 + 9] -= 6
    rel = g * 1.3 + f * 1.4 + u * .8; c += (f * 7 + u * 6 + g * 6)[..., None] * np.array([1, .95, .9])
    sauve('mur_rose', c, h + rel, .55, .86 + f * .03)
def brique(n=1020):      # 2 m : pavés rouge brique de la promenade haute
    c = np.zeros((n, n, 3)); h = np.zeros((n, n)); a = n // 20; f = bruit(n, 120); g = bruit(n, 6)
    for i in range(20):
        for j in range(10):
            x0 = (j * 2 + i % 2) * a; ix = np.arange(x0, x0 + 2 * a) % n; t = np.array([172, 104, 84.]) + rng.normal(0, 9) + rng.normal(0, 4, 3)
            sl = np.ix_(range(i * a, (i + 1) * a), ix); c[sl] = t; h[sl] = 1 + rng.normal(0, .15)
            c[np.ix_(range(i * a, i * a + 3), ix)] = (128, 108, 94); h[np.ix_(range(i * a, i * a + 3), ix)] = 0
            c[i * a:(i + 1) * a, ix[:3]] = (128, 108, 94); h[i * a:(i + 1) * a, ix[:3]] = 0
    sauve('brique', c + (f * 7 + g * 7)[..., None], h + f * .12, 1.6, np.full((n, n), .82) + f * .03)
def dalle_basse(n=1024): # 4 m : dalles beige orangé de la promenade basse
    c = np.zeros((n, n, 3)); h = np.ones((n, n)); a = n // 8; f = bruit(n, 100); g = bruit(n, 5)
    for i in range(8):
        for j in range(8): c[i * a:(i + 1) * a, j * a:(j + 1) * a] = np.array([214, 170, 132.]) + rng.normal(0, 6)
        c[i * a:i * a + 3] *= .75; c[:, i * a:i * a + 3] *= .75; h[i * a:i * a + 3] = 0; h[:, i * a:i * a + 3] = 0
    sauve('dalle_basse', c + (f * 5 + g * 7)[..., None], h + f * .1, 1.4, np.full((n, n), .75) + f * .03)
def facades(n=1024):     # façades lointaines : 4 travées x 4 étages (14,4 x 12 m)
    for nom, mur, clair in (('blanc', (232, 228, 218), (250, 248, 242)), ('ocre', (222, 190, 138), (238, 212, 166)), ('rose', (226, 190, 166), (240, 214, 196)), ('gris', (188, 180, 168), (214, 208, 198))):
        im = Image.new('RGB', (n, n), mur); d = ImageDraw.Draw(im); a = n // 4
        for i in range(4):
            for j in range(4):
                x, y = j * a, i * a; s = int(rng.integers(20, 60))
                d.rectangle([x + 34, y + 60, x + a - 34, y + a - 20], fill=(int(38 + s), int(48 + s), int(58 + s)))
                d.line([x + a // 2, y + 60, x + a // 2, y + a - 20], fill=clair, width=6)
                if rng.random() < .3: d.rectangle([x + 20, y + 56, x + a - 20, y + 96], fill=[(206, 96, 60), (232, 224, 206), (200, 150, 90)][rng.integers(3)])
            d.rectangle([0, i * a, n, i * a + 22], fill=clair); d.rectangle([0, i * a + 22, n, i * a + 52], fill=tuple(int(v * .45) for v in mur))
            d.rectangle([0, (i + 1) * a - 74, n, (i + 1) * a - 14], fill=tuple(int(v * .93) for v in clair)); d.line([0, (i + 1) * a - 76, n, (i + 1) * a - 76], fill=(120, 120, 118), width=3)
        c = np.asarray(im).astype(float) + bruit(n, 8)[..., None] * 4
        Image.fromarray(np.clip(c, 0, 255).astype('u1')).save(D + f'facade_{nom}_diff.jpg', quality=88)
def feuillages():        # cartes de feuillage avec transparence
    S = 1024
    def rameaux(n, prof):                                         # petites branches en étoile : contour irrégulier, plein de trous
        pts = []
        for k in range(n):
            a = 6.283 * k / n + rng.uniform(-.25, .25); L = rng.uniform(.55, 1) * 470; x = y = S / 2; c = rng.uniform(-.5, .5)
            for t in np.linspace(0, 1, prof): x_, y_ = S / 2 + np.cos(a + c * t) * L * t, S / 2 + np.sin(a + c * t) * L * t; d.line([x, y, x_, y_], fill=(88, 72, 50, 255), width=int(9 - 6 * t)); x, y = x_, y_; pts.append((x, y, a + c * t, t))
        rng.shuffle(pts); return pts
    im = Image.new('RGBA', (S, S), (70, 92, 44, 0)); d = ImageDraw.Draw(im)            # rameau de pin
    for cx, cy, a, t in rameaux(15, 13):
        v = rng.uniform(.6, 1.3)
        for _ in range(46):
            b = a + rng.normal(0, 1.0); l = rng.uniform(40, 88); w = v * rng.uniform(.8, 1.2); d.line([cx, cy, cx + np.cos(b) * l, cy + np.sin(b) * l], fill=(int(84 * w), int(110 * w), int(48 * w), 255), width=3)
    im.save(D + 'aiguilles.png')
    im = Image.new('RGBA', (S, S), (80, 100, 52, 0)); d = ImageDraw.Draw(im)            # rameau de feuillu
    for cx, cy, a, t in rameaux(13, 15):
        for _ in range(7):
            b = a + rng.normal(0, .9); v = rng.uniform(.6, 1.35); l = rng.uniform(22, 40); w = l * .4; cx_, cy_ = cx + np.cos(b) * l, cy + np.sin(b) * l; u = np.array((np.cos(b), np.sin(b))); n = np.array((-u[1], u[0])); q = np.array((cx_, cy_))
            d.polygon([tuple(q + u * l), tuple(q + n * w), tuple(q - u * l), tuple(q - n * w)], fill=(int(92 * v), int(112 * v), int(58 * v), 255))
    im.save(D + 'feuilles.png')
    im = Image.new('RGBA', (512, 2048), (90, 110, 50, 0)); d = ImageDraw.Draw(im)      # palme pennée
    d.line([256, 2048, 256, 40], fill=(150, 140, 80, 255), width=14)
    for i in range(150):
        y = 1960 - i * 12.6; l = 235 * np.sin(np.pi * (.10 + .84 * i / 150)) ** .6; 
        for s in (-1, 1):
            v = rng.uniform(.75, 1.2); d.polygon([(256, y), (256 + s * l * .5, y - 62), (256 + s * l, y - 130 + rng.uniform(-12, 12)), (256 + s * l * .5, y - 48)], fill=(int(96 * v), int(116 * v), int(56 * v), 255))
    im.save(D + 'palme.png')
PH = dict(sable='coast_sand_01', asphalte='clean_asphalt', beton='concrete_floor_worn_001', enduit='white_plaster_rough_01', herbe='leafy_grass', ecorce='pine_bark', tronc_palmier='palm_bark', bois='wood_planks', roche='rock_face_03')
def telecharge(a):
    nom, src = a; U = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'map-tool/1.0'}), timeout=60).read()
    m = json.loads(U('https://api.polyhaven.com/files/' + src)); low = {k.lower(): k for k in m}
    for s, ks in (('diff', ('diffuse', 'diff')), ('nor', ('nor_gl',)), ('rough', ('rough', 'arm'))):
        k = next((low[q] for q in ks if q in low), None)
        if k: Image.open(io.BytesIO(U(m[k]['1k']['jpg']['url']))).convert('RGB').save(D + f'{nom}_{s}.jpg', quality=88)
    return nom
if __name__ == '__main__':
    esplanade(); mur_rose(); brique(); dalle_basse(); facades(); feuillages()
    with cf.ThreadPoolExecutor(9) as ex: print(list(ex.map(telecharge, PH.items())))
    a = np.asarray(Image.open(D + 'enduit_diff.jpg')).astype(float); m = a.mean((0, 1)); Image.fromarray((m + (a - m) * .38).clip(0, 255).astype('uint8')).save(D + 'enduit_diff.jpg', quality=88)   # façades peintes : moins marbrées
