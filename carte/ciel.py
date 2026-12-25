"""Prépare un ciel Poly Haven : écrête le soleil (remplacé par une vraie lumière) et note sa position. python ciel.py entree.exr sortie.exr"""
import bpy, sys, numpy as np, json
i = bpy.data.images.load(sys.argv[1]); w, h = i.size; a = np.empty(w * h * 4, 'f4'); i.pixels.foreach_get(a); a = a.reshape(h, w, 4); L = a[..., :3].mean(-1); y, x = np.unravel_index(L.argmax(), L.shape); u, el = x / w, (y / h - .5) * 180
a[..., :3] = np.minimum(a[..., :3], 6 * np.median(L[h // 2:])); i.pixels.foreach_set(a.ravel()); i.filepath_raw = sys.argv[2]; i.file_format = 'OPEN_EXR'; i.save()
t = 2 * np.pi * (u - .5); json.dump(dict(u=float(u), haut=float(el), angle=float(np.degrees(np.arctan2(np.sin(t), -np.cos(t)))), mediane=float(np.median(L[h // 2:]))), open(sys.argv[2] + '.json', 'w')); print(open(sys.argv[2] + '.json').read(), float(L.max()))
