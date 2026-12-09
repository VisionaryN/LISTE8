// Construction du monde 3D à partir de mapdata.js : géométrie, matériaux, collisions, rails.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import * as M from './mapdata.js';
import { rand } from './textures.js';
import OSM from './osm_buildings.json';
import { MeshoptSimplifier } from 'meshoptimizer';

// Simplification meshoptimizer (zeux/meshoptimizer, MIT) : supprime les triangles inutiles des grandes grilles
// (fonds marins plats, pentes régulières) en gardant l'erreur sous `err` mètres. Les attributs (UV, couleurs,
// normales) restent ceux des sommets d'origine : seul l'index change.
export const meshStats = { before: 0, after: 0 };
function simplifyGrid(g, err) {
  if (!MeshoptSimplifier.supported) return g;
  const idx = new Uint32Array(g.index.array), pos = g.attributes.position.array;
  const [out] = MeshoptSimplifier.simplify(idx, pos instanceof Float32Array ? pos : new Float32Array(pos), 3, 0, err, ['ErrorAbsolute', 'LockBorder']);
  meshStats.before += idx.length / 3; meshStats.after += out.length / 3;
  g.setIndex(new THREE.BufferAttribute(out, 1));
  return g;
}

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Relief derrière l'avenue : plat sur le premier rang, puis la pente de Monaco/Beausoleil (~22 %), puis la montagne
export function hillY(z) { const d = Math.min(z, 720) - 75; return M.Y_UP + (d <= 0 ? 0 : d < 60 ? 0.22 * d * d / 120 : 0.22 * (d - 30)); }
// bruit de valeur 2D (relief et couleurs de la montagne)
function hn(i, j) { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }
function vn(x, z) { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (hn(i, j) * (1 - a) + hn(i + 1, j) * a) * (1 - b) + (hn(i, j + 1) * (1 - a) + hn(i + 1, j + 1) * a) * b; }
function fbm2(x, z, o = 5) { let s = 0, amp = 0.5, f = 1, n = 0; for (let k = 0; k < o; k++) { s += vn(x * f, z * f) * amp; n += amp; amp *= 0.5; f *= 2.03; } return s / n; }
function backY(x, z) {
  const t = Math.min(1, Math.max(0, (z - 640) / 850));
  const t2 = Math.min(1, Math.max(0, (z - 1900) / 900)) * Math.min(1, Math.max(0, (x + 200) / 900)); // Mont Agel, plus loin au nord-est
  const ridge = 640 + Math.sin(x * 0.0035 + 1) * 120 + Math.sin(x * 0.009) * 50 + Math.sin(x * 0.027 + 2) * 18 + t2 * 420;
  const rough = fbm2(x / 260, z / 260) - 0.5, cr = Math.abs(fbm2(x / 90 + 7, z / 90) - 0.5);
  const m = 135 + Math.pow(t, 0.7) * (ridge - 135) + rough * 260 * t + (0.25 - cr) * 70 * t;
  return Math.max(hillY(z), z > 700 ? m : 0);
}
// Textures photo PBR (Poly Haven, CC0) chargées depuis assets/tex
const texLoader = new THREE.TextureLoader(); const texCache = {};
function PBR(name, srgb) {
  if (texCache[name]) return texCache[name];
  const t = texLoader.load('assets/tex/' + name + '.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8;
  return (texCache[name] = t);
}

// UV en coordonnées monde : densité de texture constante quelle que soit la taille de l'objet
function worldUV(g, scale) {
  g = g.index ? g.toNonIndexed() : g;
  g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); }
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u / scale; uv[i * 2 + 1] = v / scale;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

export function buildWorld(scene, T, q) {
  const root = new THREE.Group(); scene.add(root);
  const std = (o) => new THREE.MeshStandardMaterial(o);

  const mats = {
    pavers: std({ map: T.pavers.map, normalMap: T.pavers.normalMap, roughness: 0.85, normalScale: new THREE.Vector2(0.6, 0.6) }),
    concrete: std({ map: T.concrete.map, normalMap: T.concrete.normalMap, roughness: 0.9 }),
    asphalt: std({ map: T.asphalt.map, normalMap: T.asphalt.normalMap, roughness: 0.75 }),
    wood: std({ map: PBR('wood_diff', 1), normalMap: PBR('wood_nor', 0), color: 0xd8c0a8, roughness: 0.75 }),
    rock: std({ map: PBR('rock_diff', 1), normalMap: PBR('rock_nor', 0), color: 0xe6ddd0, roughness: 0.95, normalScale: new THREE.Vector2(1.5, 1.5) }),
    marble: std({ map: T.marble.map, normalMap: T.marble.normalMap, roughness: 0.18, metalness: 0.0, envMapIntensity: 1.2 }),
    stucco: std({ color: 0xf2ede4, map: T.concrete.map, normalMap: PBR('plaster_nor', 0), roughness: 0.92 }),
    stone: std({ color: 0xd9cbb4, map: T.concrete.map, normalMap: T.concrete.normalMap, roughness: 0.8 }),
    metal: std({ color: 0xb9c0c6, metalness: 0.9, roughness: 0.3 }),
    darkmetal: std({ color: 0x2c3a33, metalness: 0.6, roughness: 0.45 }),
    white: std({ color: 0xf7f6f2, normalMap: PBR('plaster_nor', 0), normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.6 }),
    pool: std({ color: 0x29b6d8, roughness: 0.05, metalness: 0.1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x9fc4d8, map: T.glass, metalness: 0.2, roughness: 0.05, transparent: true, opacity: 0.82, envMapIntensity: 1.6, clearcoat: 1 }),
    leaf: std({ color: 0x3f6b2a, roughness: 0.9 }),
    redwood: std({ map: PBR('wood_diff', 1), normalMap: PBR('wood_nor', 0), color: 0x7a5a48, roughness: 0.7 }),
    roof: std({ color: 0x3a3a3a, roughness: 0.8 }),
    esplanade: std({ map: T.esplanade.map, normalMap: T.esplanade.normalMap, roughness: 0.45, envMapIntensity: 1.0, normalScale: new THREE.Vector2(0.5, 0.5) }),
    wallstone: std({ map: T.wallstone.map, normalMap: T.wallstone.normalMap, roughness: 0.85 }),
    whitestone: std({ color: 0xf1ede4, map: T.concrete.map, normalMap: T.concrete.normalMap, roughness: 0.55 }),
    bronze: std({ color: 0x4a4230, metalness: 0.8, roughness: 0.45 }),
    canvas: std({ color: 0x6f7f5a, roughness: 0.95 }),
    spray: std({ color: 0xeaf6fb, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide }),
    gold: std({ color: 0xd4af37, metalness: 1, roughness: 0.25 }),
    pine: std({ color: 0x2f4f23, roughness: 0.95 }),
  };
  const uvScale = { marble: 2, pavers: 4, concrete: 6, asphalt: 28, wood: 2.5, rock: 4, stucco: 6, stone: 4, metal: 1, darkmetal: 1, white: 2, pool: 4, glass: 4, leaf: 2, redwood: 2, roof: 4, esplanade: 3, wallstone: 2.4, whitestone: 3, bronze: 1, spray: 1, canvas: 3, gold: 1, pine: 2 };

  // Lots de géométries par matériau (fusionnés à la fin → peu d'appels de rendu)
  const batches = {}; const solidCol = []; const stairCol = [];
  function add(g, mat, opt = {}) {
    if (opt.uvDone !== true) g = worldUV(g, uvScale[mat] || 4);
    (batches[mat] = batches[mat] || []).push(g);
    if (opt.collide !== false) (opt.stairs ? stairCol : solidCol).push(g);
    return g;
  }
  function box(x0, x1, y0, y1, z0, z1, mat, opt) {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    return add(g, mat, opt);
  }
  function cyl(x, z, y0, y1, r, mat, opt, seg = 24) {
    const g = new THREE.CylinderGeometry(r, r, y1 - y0, seg); g.translate(x, (y0 + y1) / 2, z);
    return add(g, mat, opt);
  }
  // Prisme : profil quelconque dans le plan x-y, extrudé sur z. mat null = collision seule.
  function prism(pts, z0, z1, mat, opt = {}) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, z0);
    if (!mat) { (opt.stairs ? stairCol : solidCol).push(g.index ? g.toNonIndexed() : g); return g; }
    return add(g, mat, opt);
  }
  function wedge(xa, xb, ya, yb, yBase, z0, z1, mat, opt) {
    const s = new THREE.Shape([new THREE.Vector2(xa, yBase), new THREE.Vector2(xb, yBase), new THREE.Vector2(xb, yb), new THREE.Vector2(xa, ya)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, z0);
    return add(g, mat, opt);
  }

  const rails = []; // { a, b, kind }
  const rail = (a, b, kind = 'rail') => rails.push({ a, b, kind });

  // ---------- Dalles ----------
  for (const [x0, x1, z0, z1, y, m] of M.slabs) {
    if (m === 'asphalt') {
      const g = new THREE.BoxGeometry(x1 - x0, 3 + y, z1 - z0); g.translate((x0 + x1) / 2, (y - 3) / 2, (z0 + z1) / 2);
      const n = g.toNonIndexed(); n.computeVertexNormals();
      const p = n.attributes.position; const uv = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / 28; uv[i * 2 + 1] = (p.getZ(i) - z0) / (z1 - z0); }
      n.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      add(n, 'asphalt', { uvDone: true });
    } else box(x0, x1, -3, y, z0, z1, m);
  }
  const { Y_UP, Y_LOW, Y_BEACH } = M;
  // Bordures de trottoir (grindables)
  rail(V(-170, Y_UP, 40.02), V(780, Y_UP, 40.02), 'ledge');
  rail(V(-170, Y_UP, 53.98), V(780, Y_UP, 53.98), 'ledge');
  for (const [x, z, r] of M.jettyHeads) cyl(x, z, -3, Y_BEACH, r, 'concrete', {}, 40);
  // Bords des digues
  rail(V(112.05, Y_BEACH, -55), V(112.05, Y_BEACH, 8), 'ledge'); rail(V(131.95, Y_BEACH, -55), V(131.95, Y_BEACH, 8), 'ledge');
  rail(V(578.05, Y_BEACH, -55), V(578.05, Y_BEACH, 2), 'ledge'); rail(V(597.95, Y_BEACH, -55), V(597.95, Y_BEACH, 2), 'ledge');
  // Parement en pierre rose sous l'esplanade, côté plage
  box(110, 578, -1, Y_LOW - 0.01, 7.86, 8, 'wallstone', { collide: false });

  // Brise-lames en rochers
  seedRand(7);
  for (const [x0, x1, z] of M.breakwaters) {
    for (let x = x0; x < x1; x += 4) {
      const g = new THREE.DodecahedronGeometry(2.5 + rand() * 2, 0);
      g.scale(1.3, 0.6 + rand() * 0.4, 1); g.rotateY(rand() * 6); g.translate(x + rand() * 2, 0.2 + rand(), z + (rand() - 0.5) * 6);
      add(g, 'rock', { collide: false });
    }
  }
  // Enrochements le long des digues
  for (const [xa, xb, za, zb] of [[112, 132, -55, 8], [578, 598, -55, 2]]) {
    for (let z = za; z < zb - 14; z += 3.5) for (const x of [xa - 1.5, xb + 1.5]) {
      const g = new THREE.DodecahedronGeometry(1.6 + rand(), 0); g.rotateY(rand() * 6); g.translate(x + (rand() - 0.5), 0 + rand() * 0.6, z);
      add(g, 'rock', { collide: false });
    }
  }

  // ---------- Mur rose, escaliers à hubbas, rampes ----------
  // Escaliers parallèles au mur (z 23..26). Joue côté mer (z 22.55..23) en pierre rose, coiffée d'une margelle blanche :
  // plate le long du palier, puis en pente le long des marches = le hubba.
  const SZ0 = 23, SZ1 = M.WALL_Z, CZ0 = 22.55, CZ1 = 23, CZ = 22.78, CH = 0.45, LAND = 6;
  const openings = [], footprints = [];
  const flight = (top, dir, len, isStairs) => {
    const bot = top + dir * len;
    const land0 = dir > 0 ? top - LAND : top, land1 = dir > 0 ? top : top + LAND;
    openings.push([land0, land1]); footprints.push([Math.min(land0, bot), Math.max(land1, bot)]);
    box(land0, land1, Y_LOW, Y_UP, SZ0, SZ1, 'stone'); // palier
    const xa = Math.min(top, bot), xb = Math.max(top, bot);
    const yA = dir > 0 ? Y_UP : Y_LOW, yB = dir > 0 ? Y_LOW : Y_UP;
    if (isStairs) {
      const n = Math.ceil((Y_UP - Y_LOW) / 0.17), tread = len / n, rise = (Y_UP - Y_LOW) / n;
      for (let i = 0; i < n; i++) {
        const xs = top + dir * i * tread, xe = top + dir * (i + 1) * tread;
        box(Math.min(xs, xe), Math.max(xs, xe), Y_LOW - 0.2, Y_UP - i * rise, SZ0, SZ1, 'stone', { collide: false });
      }
      prism([[xa, Y_LOW - 0.2], [xb, Y_LOW - 0.2], [xb, yB], [xa, yA]], SZ0, SZ1, null, { stairs: true });
    } else {
      prism([[xa, Y_LOW - 0.2], [xb, Y_LOW - 0.2], [xb, yB], [xa, yA]], SZ0, SZ1, 'concrete');
    }
    // joue + margelle (hubba)
    const c = 0.1;
    prism([[xa, Y_LOW], [xb, Y_LOW], [xb, yB + CH - c], [xa, yA + CH - c]], CZ0, CZ1, 'wallstone');
    prism([[xa, yA + CH - c], [xb, yB + CH - c], [xb, yB + CH], [xa, yA + CH]], CZ0 - 0.05, CZ1 + 0.05, 'whitestone');
    box(land0, land1, Y_LOW, Y_UP + CH - c, CZ0, CZ1, 'wallstone');
    box(land0, land1, Y_UP + CH - c, Y_UP + CH, CZ0 - 0.05, CZ1 + 0.05, 'whitestone');
    // retour au bout du palier
    const ex = dir > 0 ? land0 : land1, ex0 = dir > 0 ? ex : ex - 0.45, ex1 = dir > 0 ? ex + 0.45 : ex;
    box(ex0, ex1, Y_LOW, Y_UP + CH - c, CZ1, SZ1, 'wallstone');
    box(ex0 - 0.03, ex1 + 0.03, Y_UP + CH - c, Y_UP + CH, CZ1, SZ1, 'whitestone');
    rail(V(ex, Y_UP + CH, CZ), V(top, Y_UP + CH, CZ), 'ledge');
    rail(V(top, Y_UP + CH, CZ), V(bot, Y_LOW + CH, CZ), 'ledge');
  };
  function railVisual(a, b, postH = 0.9, mat = 'metal', r = 0.045) {
    const d = b.clone().sub(a), L = d.length();
    const g = new THREE.CylinderGeometry(r, r, L, 10); g.rotateZ(Math.PI / 2);
    const m = new THREE.Matrix4().lookAt(V(0, 0, 0), d.clone().normalize(), V(0, 1, 0));
    g.rotateY(Math.PI / 2); g.applyMatrix4(m); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    add(g, mat, { collide: false });
    const posts = Math.max(2, Math.round(L / 2.2));
    for (let i = 0; i <= posts; i++) {
      const p = a.clone().lerp(b, i / posts);
      const pg = new THREE.CylinderGeometry(0.035, 0.035, postH, 8); pg.translate(p.x, p.y - postH / 2, p.z);
      add(pg, mat, { collide: false });
    }
  }
  for (const s of M.stairs) flight(s.top, s.dir, 5.76, true);
  for (const r of M.ramps) flight(r.top, r.dir, r.len, false);
  const nearFoot = (x, m = 2) => footprints.some(([a, b]) => x > a - m && x < b + m);

  // Mur de soutènement en pierre rose (3 m) + rambarde du niveau haut, interrompus aux paliers
  {
    openings.sort((a, b) => a[0] - b[0]);
    let x = 110; const segs = [];
    for (const [a, b] of openings) { if (a > x) segs.push([x, a]); x = Math.max(x, b); }
    segs.push([x, 578]);
    box(110, 578, Y_LOW, Y_UP, SZ1 - 0.2, SZ1, 'wallstone');
    for (const [a, b] of segs) {
      box(a, b, Y_UP - 0.24, Y_UP + 0.02, SZ1 - 0.36, SZ1 - 0.2, 'whitestone', { collide: false }); // couronnement
      box(a, b, Y_UP, Y_UP + 0.95, 26.1, 26.3, 'darkmetal', { collide: true }); batches.darkmetal.pop();
      railVisual(V(a, Y_UP + 0.95, 26.2), V(b, Y_UP + 0.95, 26.2), 0.9, 'darkmetal');
      for (let xx = a; xx < b; xx += 0.25) { const g = new THREE.BoxGeometry(0.03, 0.9, 0.03); g.translate(xx, Y_UP + 0.45, 26.2); add(g, 'darkmetal', { collide: false }); }
      // grilles d'aération et petites portes techniques dans le mur
      for (let xx = a + 4; xx < b - 3; xx += 9) {
        if (nearFoot(xx, 0.5) || M.shops.some((sh) => Math.abs(sh.x - xx) < 4)) continue;
        const door = Math.round(xx) % 5 === 0;
        box(xx - 0.6, xx + 0.6, Y_LOW + (door ? 0 : 0.7), Y_LOW + (door ? 2.1 : 1.3), SZ1 - 0.24, SZ1 - 0.19, door ? 'bronze' : 'darkmetal', { collide: false });
      }
    }
  }
  // Cellules commerciales dans le mur rose (vitrines + enseignes)
  for (const sh of M.shops) {
    const x = sh.x, z = SZ1 - 0.2;
    box(x - 3.2, x + 3.2, Y_LOW, Y_LOW + 2.9, z - 0.12, z, 'whitestone', { collide: false });
    box(x - 2.8, x + 2.8, Y_LOW + 0.05, Y_LOW + 2.5, z - 0.16, z - 0.12, 'glass', { collide: false });
    for (const dx of [-2.8, -0.9, 0.9, 2.8]) box(x + dx - 0.05, x + dx + 0.05, Y_LOW, Y_LOW + 2.5, z - 0.2, z - 0.12, 'darkmetal', { collide: false });
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.75), std({ map: T.sign(sh.name, sh.color, sh.fg), roughness: 0.5, emissive: 0xffffff, emissiveIntensity: 0.05 }));
    sg.position.set(x, Y_LOW + 2.72, z - 0.14); sg.rotation.y = Math.PI; root.add(sg);
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.2), std({ map: T.awning(sh.fg), side: THREE.DoubleSide, roughness: 0.8 }));
    aw.material.map.repeat.set(3, 1); aw.position.set(x, Y_LOW + 2.35, z - 0.65); aw.rotation.x = -Math.PI / 2 + 0.9; root.add(aw);
  }
  // Mur de soutènement côté ouest (sous le parvis du bout du Forum)
  box(108, 110, -3, Y_UP, -5, 26, 'wallstone');

  // ---------- Esplanade : bancs, rebords du spot, flatbar ----------
  const palmSpots = [], pineSpots = [];
  // bancs en béton sur deux pieds au pied du mur
  const bench = (x, y, z0, z1, w = 1.6) => {
    for (const s of [-1, 1]) box(x + s * (w - 0.45), x + s * (w - 0.15), y, y + 0.4, z0 + 0.1, z1 - 0.1, 'concrete');
    box(x - w, x + w, y + 0.4, y + 0.5, z0, z1, 'concrete');
    rail(V(x - w, y + 0.5, z0 + 0.02), V(x + w, y + 0.5, z0 + 0.02), 'ledge'); rail(V(x - w, y + 0.5, z1 - 0.02), V(x + w, y + 0.5, z1 - 0.02), 'ledge');
  };
  for (let x = 124; x < 556; x += 21) if (!nearFoot(x, 3) && !M.shops.some((sh) => Math.abs(sh.x - x) < 6)) bench(x, Y_LOW, 24.4, 25.15);
  // rebords et manual pad du spot (bout ouest)
  for (const [a, b, z0, z1, h] of [[184, 194, 15.2, 15.9, 0.45], [205, 211, 14.5, 17.5, 0.22], [214, 224, 15.2, 15.9, 0.5]]) {
    box(a, b, Y_LOW, Y_LOW + h, z0, z1, 'whitestone');
    rail(V(a, Y_LOW + h, z0 + 0.02), V(b, Y_LOW + h, z0 + 0.02), 'ledge'); rail(V(a, Y_LOW + h, z1 - 0.02), V(b, Y_LOW + h, z1 - 0.02), 'ledge');
  }
  // flatbars
  for (const [a, b, z] of [[228, 235, 18.5], [322, 329, 16]]) { railVisual(V(a, Y_LOW + 0.38, z), V(b, Y_LOW + 0.38, z), 0.38, 'metal', 0.04); rail(V(a, Y_LOW + 0.38, z), V(b, Y_LOW + 0.38, z)); }
  // palmiers en bacs ronds le long du muret
  for (let x = 205; x < 560; x += 44) if (!M.beachStairs.some((s) => Math.abs(x - s.x0) < 6)) { cyl(x, 10.4, Y_LOW, Y_LOW + 0.5, 1.1, 'whitestone', {}, 24); palmSpots.push([x, Y_LOW + 0.5, 10.4, 0.9]); }

  // ---------- Restaurants de plage (sous l'esplanade) ----------
  const signs = [];
  const parasols = [], loungers = [];
  // Escalier le long de z (descente vers la mer) : marches visibles + rampe de collision « escalier »
  function stepsZ(x0, x1, zTop, yTop, n, rise, tread, mat) {
    for (let i = 0; i < n; i++) box(x0, x1, -1, yTop - (i + 1) * rise, zTop - (i + 1) * tread, zTop - i * tread, mat, { collide: false });
    const zb = zTop - n * tread, yb = yTop - n * rise;
    const sh = new THREE.Shape([new THREE.Vector2(zb, -1), new THREE.Vector2(zTop, -1), new THREE.Vector2(zTop, yTop), new THREE.Vector2(zb, yb)]);
    const g = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(x1, 0, 0);
    stairCol.push(g.index ? g.toNonIndexed() : g);
    return { zb, yb };
  }
  const signMesh = (r, w, h, x, y, z) => {
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: T.sign(r.name, r.signBg, r.signFg), roughness: 0.5, emissive: 0xffffff, emissiveIntensity: 0.06 }));
    sg.position.set(x, y, z); sg.rotation.y = Math.PI; root.add(sg); signs.push(sg);
  };
  const seaCuts = [], terraceUmb = [], tents = [];
  for (const r of M.restaurants) {
    const { x0, x1 } = r;
    if (r.steps) { // La Rose des Vents : esplanade → 4 marches → terrasse en contrebas
      const st = r.steps;
      const { zb, yb } = stepsZ(st.x0, st.x1, M.SEA_Z, Y_LOW, st.n, st.rise, st.tread, 'esplanade');
      r.yDeck = yb; seaCuts.push([x0, x1]);
      box(x0, x1, -1, yb - 0.1, -3, zb, 'stucco'); box(x0, x1, yb - 0.1, yb, -3, zb, 'wood'); // terrasse
      box(x0, st.x0, -1, Y_LOW, zb, M.SEA_Z, 'esplanade'); box(st.x1, x1, -1, Y_LOW, zb, M.SEA_Z, 'esplanade');
      // rebords de chaque côté des marches : partie plate sur l'esplanade puis petit hubba le long des 4 marches
      for (const xe of [st.x0, st.x1]) {
        const h = 0.42, L = Math.hypot(M.SEA_Z - zb, Y_LOW - yb), z0 = M.SEA_Z;
        box(xe - 0.35, xe + 0.35, Y_LOW, Y_LOW + h, z0, z0 + 4, 'whitestone');
        rail(V(xe, Y_LOW + h, z0 + 4), V(xe, Y_LOW + h, z0), 'ledge');
        const hg = new THREE.BoxGeometry(0.7, h + 0.4, L); hg.translate(0, -0.2, 0); hg.rotateX(-Math.atan2(Y_LOW - yb, z0 - zb));
        hg.translate(xe, (Y_LOW + yb) / 2 + h / 2, (z0 + zb) / 2); add(hg, 'whitestone');
        rail(V(xe, Y_LOW + h, z0), V(xe, yb + h, zb), 'ledge');
      }
      // salle du restaurant sur le côté, store au-dessus de la terrasse
      box(st.x1 + 1, x1 - 1, yb, yb + 3.2, zb - 6, zb - 0.5, 'stucco');
      box(st.x1 + 0.6, x1 - 0.6, yb + 3.2, yb + 3.5, zb - 6.4, zb - 0.1, 'white');
      box(st.x1 + 1.5, x1 - 1.5, yb + 0.2, yb + 2.6, zb - 6.08, zb - 6.0, 'glass', { collide: false });
      signMesh(r, 12, 1.6, (st.x1 + x1) / 2, yb + 4.4, zb - 6.3);
      signMesh(r, 10, 1.3, (st.x1 + x1) / 2, yb + 2.3, zb - 0.47); signs[signs.length - 1].rotation.y = 0;
      for (let x = x0 + 4; x < st.x1 - 2; x += 6) for (let z = -1; z < zb - 3; z += 3.5) { cyl(x, z, yb, yb + 0.75, 0.45, 'white', { collide: false }, 12); terraceUmb.push([x, yb, z]); }
      for (let x = x0 + 2; x < x1 - 1; x += 4.5) for (let z = -8; z > -24; z -= 4.5) { parasols.push([x, z, r.color]); loungers.push([x - 1, z, 0]); loungers.push([x + 1, z, 0]); }
      rail(V(x0, yb, -2.95), V(x1, yb, -2.95), 'ledge');
      continue;
    }
    // pavillon de plage sous l'esplanade, son toit prolonge l'esplanade (terrasse bordée du muret)
    box(x0, x1, -1, Y_LOW - 0.1, 0, M.SEA_Z, 'stucco'); box(x0, x1, Y_LOW - 0.1, Y_LOW, 0, M.SEA_Z, 'esplanade');
    box(x0 + 0.6, x1 - 0.6, Y_BEACH + 0.15, Y_LOW - 0.75, -0.08, -0.01, 'glass', { collide: false });
    for (let x = x0 + 0.6; x <= x1 - 0.6; x += 2.6) box(x - 0.06, x + 0.06, Y_BEACH, Y_LOW - 0.7, -0.12, 0, 'darkmetal', { collide: false });
    box(x0, x1, Y_LOW - 0.75, Y_LOW - 0.1, -0.25, 0, 'white', { collide: false }); // bandeau
    box(x0, x1, -1, Y_BEACH, -6, 0, 'wood');                       // terrasse en bois sur le sable
    rail(V(x0, Y_BEACH, -5.95), V(x1, Y_BEACH, -5.95), 'ledge');
    // chapiteaux blancs pointus sur la terrasse
    for (let x = x0 + 3.2; x < x1 - 2; x += 6.2) tents.push([x, -3]);
    if (r.name) {
      signMesh(r, Math.min(14, x1 - x0 - 4), 1.15, (x0 + x1) / 2, Y_LOW + 0.05, -0.75);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 2, 1.8), std({ map: T.awning(r.color), side: THREE.DoubleSide, roughness: 0.8 }));
      aw.material.map.repeat.set((x1 - x0 - 2) / 2, 1);
      aw.position.set((x0 + x1) / 2, Y_LOW - 1.2, -0.75); aw.rotation.x = -Math.PI / 2 + 0.75; aw.castShadow = true; root.add(aw);
    }
    if (r.trampoline) { const tx = x1 - 5, tz = -12; const g = new THREE.CylinderGeometry(3, 3, 0.15, 24); g.translate(tx, Y_BEACH + 0.8, tz); add(g, 'darkmetal', { collide: false }); for (let k = 0; k < 6; k++) { const t = k / 6 * 6.28; cyl(tx + Math.cos(t) * 2.9, tz + Math.sin(t) * 2.9, 0, Y_BEACH + 0.8, 0.05, 'metal', { collide: false }, 6); } const net = new THREE.CylinderGeometry(3.05, 3.05, 1.8, 24, 1, true); net.translate(tx, Y_BEACH + 1.75, tz); add(net, 'spray', { collide: false, uvDone: true }); }
    for (let x = x0 + 2; x < x1 - 1; x += 3.3) for (let z = -8.5; z > -24; z -= 3.4) { if (!(r.trampoline && x > x1 - 9 && z < -7 && z > -17)) { parasols.push([x, z, r.color]); loungers.push([x - 0.8, z, 0]); loungers.push([x + 0.8, z, 0]); } }
    r.roof = true;
  }

  for (const [x, y, z] of terraceUmb) parasols.push([x, z, '#c0392b', y]);
  // ---------- Muret côté plage (rebord grindable + main courante), escaliers vers la plage ----------
  const MW = 0.6, MH = 0.5;
  function seaWall(a, b, c, axis, inside) { // axis 'x' : mur le long de x à z = c ; 'z' : le long de z à x = c ; inside = ±1 vers l'esplanade
    if (b - a < 0.3) return;
    const lo = Math.min(c, c + inside * MW), hi = Math.max(c, c + inside * MW), ri = c + inside * (MW - 0.03), rr = c + inside * 0.1;
    const P = (u, y, w) => axis === 'x' ? V(u, y, w) : V(w, y, u);
    if (axis === 'x') { box(a, b, Y_LOW, Y_LOW + MH - 0.07, lo, hi, 'wallstone'); box(a, b, Y_LOW + MH - 0.07, Y_LOW + MH, lo - 0.04, hi + 0.04, 'whitestone'); }
    else { box(lo, hi, Y_LOW, Y_LOW + MH - 0.07, a, b, 'wallstone'); box(lo - 0.04, hi + 0.04, Y_LOW + MH - 0.07, Y_LOW + MH, a, b, 'whitestone'); }
    rail(P(a, Y_LOW + MH, ri), P(b, Y_LOW + MH, ri), 'ledge');
    // main courante : collision fine + visuel
    const y1 = Y_LOW + MH + 0.6;
    if (axis === 'x') { box(a, b, Y_LOW + MH, y1, rr - 0.06, rr + 0.06, 'metal'); } else { box(rr - 0.06, rr + 0.06, Y_LOW + MH, y1, a, b, 'metal'); }
    batches.metal.pop();
    railVisual(P(a, y1, rr), P(b, y1, rr), 0.6, 'metal', 0.035);
    railVisual(P(a, Y_LOW + MH + 0.3, rr), P(b, Y_LOW + MH + 0.3, rr), 0.3, 'metal', 0.02);
  }
  for (const s of M.beachStairs) {
    const n = Math.ceil((Y_LOW - Y_BEACH) / 0.17);
    stepsZ(s.x0, s.x1, M.SEA_Z, Y_LOW, n, (Y_LOW - Y_BEACH) / n, 0.3, 'esplanade');
    const zb = M.SEA_Z - n * 0.3;
    box(s.x0 - 0.4, s.x0, -1, Y_LOW + 0.3, zb, M.SEA_Z, 'wallstone'); box(s.x1, s.x1 + 0.4, -1, Y_LOW + 0.3, zb, M.SEA_Z, 'wallstone');
    seaCuts.push([s.x0 - 0.4, s.x1 + 0.4]);
  }
  {
    // pavillons contigus fusionnés : le muret suit le bord de leur toit (z = 0)
    const roofs = []; for (const r of M.restaurants.filter((r) => r.roof).sort((a, b) => a.x0 - b.x0)) { const l = roofs[roofs.length - 1]; if (l && r.x0 <= l[1] + 0.01) l[1] = Math.max(l[1], r.x1); else roofs.push([r.x0, r.x1]); }
    const cuts = [...seaCuts, ...roofs].sort((a, b) => a[0] - b[0]);
    let x = 132;
    for (const [a, b] of cuts) { if (a > x) seaWall(x, a, M.SEA_Z, 'x', 1); x = Math.max(x, b); }
    seaWall(x, 566, M.SEA_Z, 'x', 1);
    for (const [a, b] of roofs) { seaWall(a, b, 0, 'x', 1); seaWall(0, M.SEA_Z, a, 'z', 1); seaWall(0, M.SEA_Z, b, 'z', -1); }
  }

  // ---------- Digue centrale : drapeaux de Monaco, passerelle en bois, poste de secours, pédalos ----------
  {
    const J = M.JETTY, y = Y_BEACH + 0.3;
    // passerelle en bois à cordes au-dessus de la coupure
    box(J.x0 + 1.5, J.x1 - 1.5, y - 0.15, y, J.gap[0], J.gap[1], 'redwood');
    for (const xe of [J.x0 + 1.5, J.x1 - 1.5]) for (let z = J.gap[0]; z <= J.gap[1] + 0.01; z += 1) cyl(xe, z, y, y + 1.0, 0.07, 'redwood', { collide: false }, 6);
    for (const xe of [J.x0 + 1.5, J.x1 - 1.5]) { box(xe - 0.06, xe + 0.06, y, y + 1.0, J.gap[0], J.gap[1], 'redwood', { collide: true }); batches.redwood.pop(); railVisual(V(xe, y + 0.95, J.gap[0]), V(xe, y + 0.95, J.gap[1]), 0.3, 'white', 0.04); }
    // parapet côté large avec mâts et drapeaux
    box(J.x1 - 0.6, J.x1, y, y + 1.1, J.z1, J.gap[0], 'concrete'); box(J.x1 - 0.6, J.x1, y, y + 1.1, J.gap[1], -2, 'concrete');
    rail(V(J.x1 - 0.62, y + 1.1, J.z1), V(J.x1 - 0.62, y + 1.1, J.gap[0]), 'ledge'); rail(V(J.x1 - 0.62, y + 1.1, J.gap[1]), V(J.x1 - 0.62, y + 1.1, -2), 'ledge');
    rail(V(J.x0 + 0.03, y, J.z1), V(J.x0 + 0.03, y, J.gap[0]), 'ledge'); rail(V(J.x0 + 0.03, y, J.gap[1]), V(J.x0 + 0.03, y, -2), 'ledge');
    const flagT = T.flagMC(); const fm = std({ map: flagT, side: THREE.DoubleSide, roughness: 0.8 });
    for (let z = -6; z > J.z1 + 2; z -= 6) {
      if (z < J.gap[1] + 1 && z > J.gap[0] - 1) continue;
      cyl(J.x1 - 0.9, z, y, y + 6.5, 0.06, 'white', { collide: false }, 8);
      const fg = new THREE.PlaneGeometry(1.8, 1.2, 6, 1); const pp = fg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 2.4 + z) * 0.12);
      const f = new THREE.Mesh(fg, fm); f.position.set(J.x1 - 0.9, y + 5.8, z - 0.95); f.rotation.y = Math.PI / 2; f.castShadow = true; root.add(f);
    }
    // tête en enrochement + petite voile blanche (sculpture)
    for (const [x, z, r] of M.jettyRocks) for (let k = 0; k < 14; k++) { const t = k / 14 * 6.28; const g = new THREE.DodecahedronGeometry(1.6 + rand() * 1.2, 0); g.rotateY(rand() * 6); g.translate(x + Math.cos(t) * r * 0.6, y - 0.6 + rand() * 0.8, z + Math.sin(t) * r * 0.5); add(g, 'rock', { collide: false }); }
    const sail = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(2.2, 0), new THREE.Vector2(0.2, 7)]);
    const sg = new THREE.Mesh(new THREE.ExtrudeGeometry(sail, { depth: 0.15, bevelEnabled: false }), mats.white); sg.position.set(341, y, J.z1 + 3); sg.rotation.y = 0.4; sg.castShadow = true; root.add(sg);
    // poste de secours vitré sur son mât, à la racine de la digue
    cyl(342, -3, Y_BEACH, Y_LOW + 2.6, 0.18, 'white', {}, 10);
    box(340.9, 343.1, Y_LOW + 2.6, Y_LOW + 4.3, -4.1, -1.9, 'glass', { collide: false });
    box(340.7, 343.3, Y_LOW + 4.3, Y_LOW + 4.5, -4.3, -1.7, 'white', { collide: false });
    box(340.7, 343.3, Y_LOW + 2.45, Y_LOW + 2.6, -4.3, -1.7, 'white', { collide: false });
    // ponton flottant et pédalos
    box(326, 336, Y_BEACH - 0.95, Y_BEACH - 0.75, -24, -22, 'white', { collide: false });
    for (const [x, z] of [[327, -20.6], [330.5, -20.6], [334, -20.6], [329, -25.6]]) {
      box(x - 0.6, x + 0.6, 0.15, 0.55, z - 1.3, z + 1.3, 'white', { collide: false }); box(x - 0.45, x + 0.45, 0.55, 1.1, z - 0.2, z + 0.9, 'white', { collide: false });
    }
  }

  // ---------- Fontaine murale du bout est (bronze) + bâtiment crème à fenêtres cintrées ----------
  {
    const F = M.wallFountain, y = Y_LOW;
    box(576, 578, y, y + 3.4, F.z0 - 1, F.z1 + 1, 'whitestone');
    for (let z = F.z0; z < F.z1 - 1; z += 3.3) box(575.9, 576, y + 1.0, y + 3.0, z + 0.25, z + 3.05, 'bronze', { collide: false });
    box(569.5, 576, y, y + 0.45, F.z0, F.z1, 'whitestone');               // bassin bas
    box(573.5, 576, y + 0.45, y + 0.9, F.z0 + 1, F.z1 - 1, 'whitestone'); // bassin haut
    rail(V(569.52, y + 0.45, F.z0), V(569.52, y + 0.45, F.z1), 'ledge');
    const wm = std({ color: 0x5fb7c9, roughness: 0.04, metalness: 0.1 });
    for (const [a, b, z0, z1, yy] of [[569.8, 573.5, F.z0 + 0.3, F.z1 - 0.3, y + 0.42], [573.8, 575.9, F.z0 + 1.3, F.z1 - 1.3, y + 0.87]]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(b - a, z1 - z0), wm); w.rotation.x = -Math.PI / 2; w.position.set((a + b) / 2, yy, (z0 + z1) / 2); root.add(w);
    }
    // fontaine de Lartigue : groupes de tiges de bronze à vasques étagées, jets d'eau
    seedRand(11);
    for (const zc of [F.z0 + 3, (F.z0 + F.z1) / 2, F.z1 - 3]) for (let i = 0; i < 7; i++) {
      const x = 572.3 + (rand() - 0.5) * 2.4, z = zc + (rand() - 0.5) * 2.6, h = 1.6 + rand() * 3.6;
      cyl(x, z, y + 0.4, y + 0.4 + h + 0.7, 0.045, 'bronze', { collide: false }, 8);
      for (let k = 0; k < 1 + (h > 3.4 ? 1 : 0); k++) {
        const hh = h - k * 1.5, R = 0.34 + rand() * 0.18;
        const cup = new THREE.CylinderGeometry(R, 0.1, 0.16, 18); cup.translate(x, y + 0.4 + hh, z); add(cup, 'bronze', { collide: false });
        const fall = new THREE.CylinderGeometry(R * 0.95, R * 1.15, hh * 0.45, 18, 1, true); fall.translate(x, y + 0.4 + hh - hh * 0.225, z); add(fall, 'spray', { collide: false, uvDone: true });
      }
      const jet = new THREE.ConeGeometry(0.06, 0.7, 8); jet.translate(x, y + 0.4 + h + 1.05, z); add(jet, 'spray', { collide: false, uvDone: true });
    }
    // main courante dorée le long du bassin
    railVisual(V(569.2, y + 1.0, F.z0), V(569.2, y + 1.0, F.z1), 0.55, 'gold', 0.035);
    // rebords bas en pierre blanche devant la fontaine
    box(566, 567, y, y + 0.4, F.z0, F.z1, 'whitestone');
    rail(V(566.02, y + 0.4, F.z0), V(566.02, y + 0.4, F.z1), 'ledge'); rail(V(566.98, y + 0.4, F.z0), V(566.98, y + 0.4, F.z1), 'ledge');
    for (const z of [9.6, 25]) palmSpots.push([571, y, z, 1]);
    // haie et grille verte
    box(566, 578, y, y + 1.1, 8.2, 9.0, 'leaf');
    for (let x = 566; x < 578; x += 0.3) { const g = new THREE.BoxGeometry(0.03, 1.4, 0.03); g.translate(x, y + 0.7, 8.1); add(g, 'darkmetal', { collide: false }); }
    // bâtiment crème
    const am = std({ map: T.arcade(), roughness: 0.8 });
    const g = facadeBox(578, 598, Y_BEACH, Y_UP + 6, 2, 26);
    const m = new THREE.Mesh(g, am); m.castShadow = m.receiveShadow = true; root.add(m); solidCol.push(g);
    box(577.6, 598.4, Y_UP + 6, Y_UP + 6.4, 1.6, 26.4, 'whitestone');
  }

  // ---------- Promenade haute : bancs, kiosques, sculptures ----------
  for (let x = -160; x < 595; x += 22) {
    if (M.sculptures.some((s) => Math.abs(s.x - x) < 6) || M.kiosks.some((k) => Math.abs(k.x - x) < 6)) continue;
    if (openings.some(([a, b]) => x > a - 3 && x < b + 3)) continue;
    if (x >= 110) bench(x, Y_UP, 26.7, 27.45); else if (x < 86) bench(x, Y_UP, 33.0, 33.75);
  }
  for (let x = -165, i = 0; x < 595; x += 10, i++) if (Math.abs(x - M.carousel.x) > 7) (i % 3 ? pineSpots : palmSpots).push([x + (i % 2) * 1.5, Y_UP, 37.2 - (i % 2) * 1.2, 1]);
  for (let x = -140; x < 780; x += 11) pineSpots.push([x + 8 + (x % 3), Y_UP, 58.3 + (x % 2) * 0.8, 1]);
  for (let x = -140; x < 780; x += 22) palmSpots.push([x, Y_UP, 57.5, 0.9]);
  const lamps = [];
  for (let x = -160; x < 780; x += 25) lamps.push([x, 39.3]);
  for (const k of M.kiosks) {
    box(k.x - k.w / 2, k.x + k.w / 2, Y_UP, Y_UP + 2.8, k.z - k.d / 2, k.z + k.d / 2, 'stucco');
    const s = new THREE.Mesh(new THREE.PlaneGeometry(k.w, 0.9), std({ map: T.sign(k.name, k.color, '#5a2a35') }));
    s.position.set(k.x, Y_UP + 3.25, k.z - k.d / 2 - 0.02); s.rotation.y = Math.PI; root.add(s);
    const s2 = s.clone(); s2.position.z = k.z + k.d / 2 + 0.02; s2.rotation.y = 0; root.add(s2);
    box(k.x - k.w / 2 - 0.3, k.x + k.w / 2 + 0.3, Y_UP + 2.8, Y_UP + 3.0, k.z - k.d / 2 - 0.5, k.z + k.d / 2 + 0.5, 'white');
  }
  { // manège (fermé, bâché)
    const c = M.carousel, y = Y_UP;
    cyl(c.x, c.z, y, y + 0.5, 5, 'whitestone', {}, 32);
    cyl(c.x, c.z, y + 0.5, y + 3.4, 4.7, 'canvas', { collide: false }, 32);
    cyl(c.x, c.z, y + 0.5, y + 4.2, 0.3, 'gold', { collide: false }, 10);
    const roofG = new THREE.ConeGeometry(5.4, 2.2, 16); roofG.translate(c.x, y + 4.5, c.z);
    const rm = new THREE.Mesh(roofG, std({ map: T.awning('#c0392b'), roughness: 0.8 })); rm.material.map.repeat.set(8, 1); rm.castShadow = true; root.add(rm);
    cyl(c.x, c.z, y + 5.6, y + 6.2, 0.12, 'gold', { collide: false }, 8);
    rail(V(c.x - 5, y + 0.5, c.z), V(c.x + 5, y + 0.5, c.z), 'ledge');
  }
  for (const s of M.sculptures) {
    if (s.kind === 'fountain') { // fontaine de Lartigue : tiges de bronze et coupelles dans un bassin rond
      cyl(s.x, s.z, Y_UP, Y_UP + 0.55, 4, 'whitestone', {}, 48);
      const w = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), std({ color: 0x5fb7c9, roughness: 0.04 })); w.rotation.x = -Math.PI / 2; w.position.set(s.x, Y_UP + 0.5, s.z); root.add(w);
      const ring = new THREE.TorusGeometry(4.05, 0.035, 6, 64); ring.rotateX(Math.PI / 2); ring.translate(s.x, Y_UP + 1.0, s.z); add(ring, 'gold', { collide: false });
      for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2; cyl(s.x + Math.cos(t) * 4.05, s.z + Math.sin(t) * 4.05, Y_UP + 0.55, Y_UP + 1.0, 0.025, 'gold', { collide: false }, 6); }
      seedRand(13);
      for (let i = 0; i < 11; i++) {
        const t = rand() * 6.28, r = Math.sqrt(rand()) * 1.1, x = s.x + Math.cos(t) * r, z = s.z + Math.sin(t) * r, h = 2.0 + rand() * 4.6;
        cyl(x, z, Y_UP + 0.45, Y_UP + 0.45 + h + 0.8, 0.045, 'bronze', { collide: false }, 8);
        for (let k = 0; k < 1 + (h > 4 ? 1 : 0); k++) {
          const hh = h - k * 1.6, R = 0.38 + rand() * 0.18;
          const cup = new THREE.CylinderGeometry(R, 0.1, 0.16, 18); cup.translate(x, Y_UP + 0.45 + hh, z); add(cup, 'bronze', { collide: false });
          const fall = new THREE.CylinderGeometry(R * 0.95, R * 1.15, hh * 0.45, 18, 1, true); fall.translate(x, Y_UP + 0.45 + hh - hh * 0.225, z); add(fall, 'spray', { collide: false, uvDone: true });
        }
        const jet = new THREE.ConeGeometry(0.06, 0.7, 8); jet.translate(x, Y_UP + 0.45 + h + 1.15, z); add(jet, 'spray', { collide: false, uvDone: true });
      }
    } else {
      box(s.x - 2.5, s.x + 2.5, Y_UP, Y_UP + 0.6, s.z - 1, s.z + 1, 'stone');
      rail(V(s.x - 2.5, Y_UP + 0.6, s.z - 0.98), V(s.x + 2.5, Y_UP + 0.6, s.z - 0.98), 'ledge');
      rail(V(s.x - 2.5, Y_UP + 0.6, s.z + 0.98), V(s.x + 2.5, Y_UP + 0.6, s.z + 0.98), 'ledge');
      if (s.kind === 'car') { // monoplace stylisée
        const c = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 2.6, 4, 12), std({ color: 0x1b2a6b, metalness: 0.6, roughness: 0.3 })); body.rotation.z = Math.PI / 2; c.add(body);
        for (const [dx, dz] of [[-1.2, -0.7], [-1.2, 0.7], [1.2, -0.7], [1.2, 0.7]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.3, 16), std({ color: 0x111111, roughness: 0.7 })); w.rotation.x = Math.PI / 2; w.position.set(dx, -0.05, dz); c.add(w); }
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 1.6), body.material); wing.position.set(1.6, 0.2, 0); c.add(wing);
        c.position.set(s.x, Y_UP + 1.0, s.z); c.traverse((o) => o.castShadow = true); root.add(c);
      } else {
        const t = new THREE.Mesh(new THREE.TorusKnotGeometry(0.7, 0.18, 90, 12, 2, 3), std({ color: 0xc9a14a, metalness: 1, roughness: 0.25 }));
        t.position.set(s.x, Y_UP + 1.8, s.z); t.castShadow = true; root.add(t);
      }
    }
  }

  // ---------- Grimaldi Forum (empreinte OSM réelle) ----------
  // Socle blanc à bandeaux vitrés posé sur la mer, toit-terrasse au niveau de la promenade,
  // et la grande verrière inclinée en « proue » qui regarde l'avenue et le Larvotto.
  {
    let P = M.GRIMALDI.slice(); let A = 0;
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; A += a[0] * b[1] - b[0] * a[1]; }
    if (A < 0) P = P.reverse();
    const yTop = M.Y_UP + 1.2, yb = -3;
    const walls = (y0, y1, mat, out, collide) => {
      const pos = [], uv = []; let per = 0;
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
        const nx = dz / L * out, nz = -dx / L * out;
        const ax = a[0] + nx, az = a[1] + nz, bx = b[0] + nx, bz = b[1] + nz;
        pos.push(ax, y0, az, ax, y1, az, bx, y0, bz, bx, y0, bz, ax, y1, az, bx, y1, bz);
        uv.push(per / 4, y0 / 4, per / 4, y1 / 4, (per + L) / 4, y0 / 4, (per + L) / 4, y0 / 4, per / 4, y1 / 4, (per + L) / 4, y1 / 4); per += L;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
      add(g, mat, { uvDone: true, collide });
    };
    walls(yb, yTop, 'white', 0, true);
    walls(M.Y_BEACH + 1.2, M.Y_BEACH + 3.6, 'glass', 0.06, false); // bandeaux vitrés
    walls(M.Y_BEACH + 4.4, M.Y_UP - 0.2, 'glass', 0.06, false);
    walls(yTop, yTop + 0.25, 'darkmetal', 0.1, false);            // couvertine
    // toit-terrasse
    const tris = THREE.ShapeUtils.triangulateShape(P.map(([x, z]) => new THREE.Vector2(x, z)), []);
    const rp = [];
    for (const [i, j, k] of tris) { const t = [P[i], P[j], P[k]]; const cy = (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) - (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]); for (const m of (cy >= 0 ? [0, 1, 2] : [0, 2, 1])) rp.push(t[m][0], yTop, t[m][1]); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.computeVertexNormals();
    add(rg, 'stone');
    // jardinières vertes sur le toit
    for (const [x0, x1, z0, z1] of [[-70, -20, -20, 5], [-10, 40, -35, -12], [55, 85, -25, -5]]) box(x0, x1, yTop, yTop + 0.5, z0, z1, 'leaf', { collide: false });
    // la verrière : triangle incliné (haut côté avenue, bas vers la mer) avec ses faces verticales vitrées
    const Va = [-36, 30.5], Vb = [88, 30], Vc = [42, -22];
    const ha = yTop + 21, hb = yTop + 12, hc = yTop;
    const gp = [
      Va[0], ha, Va[1], Vc[0], hc, Vc[1], Vb[0], hb, Vb[1],                          // pan incliné
      Va[0], yTop, Va[1], Vb[0], yTop, Vb[1], Va[0], ha, Va[1], Vb[0], yTop, Vb[1], Vb[0], hb, Vb[1], Va[0], ha, Va[1], // façade côté avenue
      Vb[0], yTop, Vb[1], Vc[0], hc, Vc[1], Vb[0], hb, Vb[1],                        // pignon est
      Vc[0], hc, Vc[1], Va[0], yTop, Va[1], Va[0], ha, Va[1],                        // pignon ouest
    ];
    const vg = new THREE.BufferGeometry(); vg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); vg.computeVertexNormals();
    const vm = new THREE.Mesh(worldUV(vg, 3), new THREE.MeshPhysicalMaterial({ color: 0xb4d8cc, map: T.glass, metalness: 0.35, roughness: 0.03, transparent: true, opacity: 0.7, envMapIntensity: 1.8, clearcoat: 1, side: THREE.DoubleSide }));
    root.add(vm); solidCol.push(vg);
    // ossature : montants de la façade et arêtes
    const beam = (a, b, r = 0.18) => { const d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(r, r, L, 6); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); add(g, 'metal', { collide: false }); };
    beam(V(Va[0], ha, Va[1]), V(Vb[0], hb, Vb[1]), 0.35); beam(V(Va[0], ha, Va[1]), V(Vc[0], hc, Vc[1]), 0.35); beam(V(Vb[0], hb, Vb[1]), V(Vc[0], hc, Vc[1]), 0.35);
    for (let t = 0.0625; t < 1; t += 0.0625) {
      const x = Va[0] + (Vb[0] - Va[0]) * t, z = Va[1] + (Vb[1] - Va[1]) * t, h = ha + (hb - ha) * t;
      beam(V(x, yTop, z + 0.05), V(x, h, z + 0.05), 0.08);
      beam(V(x, h, z), V(Vc[0] + (x - Vc[0]) * 0.02, hc, Vc[1] + (z - Vc[1]) * 0.02), 0.07);
    }
    // drapeaux devant l'entrée (photo 2006)
    for (let x = -30; x <= 70; x += 8) { cyl(x, 33.2, M.Y_UP, M.Y_UP + 11, 0.07, 'metal', { collide: false }, 8); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.2), std({ map: T.flagMC(), side: THREE.DoubleSide, roughness: 0.8 })); f.position.set(x + 0.75, M.Y_UP + 9.6, 33.2); root.add(f); }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(22, 2.4), std({ map: T.sign('GRIMALDI FORUM', '#ffffff', '#1d2a36'), roughness: 0.5 }));
    sign.position.set(20, yTop + 2.2, 31.1); sign.rotation.y = 0.004; root.add(sign);
    // enrochement au pied, côté mer
    const rk = new THREE.Group();
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length]; if ((a[1] + b[1]) / 2 > 0) continue;
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = dz / L, nz = -dx / L;
      for (let t = 0; t < L; t += 4) { const r = 1.6 + ((i * 7 + t) % 5) * 0.3; const g = new THREE.IcosahedronGeometry(r, 0); g.translate(a[0] + dx * t / L + nx * 2.2, -0.4, a[1] + dz * t / L + nz * 2.2); add(g, 'rock', { collide: false }); }
    }
  }

  // ---------- Jardin japonais ----------
  {
    const x0 = -153, x1 = -111, z0 = 0, z1 = 20, h = 0.5;
    const gaps = [[-135, -129]];
    // murets (ledges) avec entrées
    const wall = (a, b, z) => { let x = a; for (const [g0, g1] of gaps) { if (z === z1 && g0 > x) { box(x, g0, M.Y_UP, M.Y_UP + h, z - 0.3, z + 0.3, 'stone'); rail(V(x, M.Y_UP + h, z), V(g0, M.Y_UP + h, z), 'ledge'); x = g1; } } box(x, b, M.Y_UP, M.Y_UP + h, z - 0.3, z + 0.3, 'stone'); rail(V(x, M.Y_UP + h, z), V(b, M.Y_UP + h, z), 'ledge'); };
    wall(x0, x1, z1); wall(x0, x1, z0);
    box(x0 - 0.3, x0 + 0.3, M.Y_UP, M.Y_UP + h, z0, z1, 'stone'); box(x1 - 0.3, x1 + 0.3, M.Y_UP, M.Y_UP + h, z0, z1, 'stone');
    // gazon
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.6, z1 - z0 - 0.6), std({ color: 0x5d8a3a, roughness: 1 }));
    lawn.rotation.x = -Math.PI / 2; lawn.position.set((x0 + x1) / 2, M.Y_UP + 0.02, (z0 + z1) / 2); lawn.receiveShadow = true; root.add(lawn);
    // bassin
    const pond = new THREE.Mesh(new THREE.CircleGeometry(6, 40), std({ color: 0x2d6b74, roughness: 0.05, metalness: 0.2 }));
    pond.rotation.x = -Math.PI / 2; pond.scale.set(1.4, 1, 1); pond.position.set(-137, M.Y_UP + 0.04, 9); root.add(pond);
    cyl(-137, 9, M.Y_UP, M.Y_UP + 0.25, 0.1, 'stone', { collide: false });
    // pont rouge
    const br = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.25, 8, 24, Math.PI), mats.redwood); br.position.set(-137, M.Y_UP - 1.4, 9); br.scale.set(1, 0.6, 1); br.rotation.y = Math.PI / 2; root.add(br);
    // lanternes de pierre, arbres taillés
    for (const [x, z] of [[-147, 4], [-147, 16], [-123, 5], [-119, 15], [-127, 11]]) { cyl(x, z, M.Y_UP, M.Y_UP + 1.2, 0.18, 'stone'); box(x - 0.45, x + 0.45, M.Y_UP + 1.2, M.Y_UP + 1.6, z - 0.45, z + 0.45, 'stone'); }
    for (const [x, z, r] of [[-150, 10, 1.6], [-115, 4, 1.9], [-116, 17, 1.4], [-143, 18, 1.2], [-125, 2, 1.3]]) {
      cyl(x, z, M.Y_UP, M.Y_UP + 1.4, 0.15, 'roof');
      const t = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), mats.leaf); t.scale.set(1.3, 0.6, 1.3); t.position.set(x, M.Y_UP + 1.8, z); t.castShadow = true; root.add(t);
    }
    // maison de thé
    box(-121, -114, M.Y_UP, M.Y_UP + 2.6, 8, 13, 'wood');
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.5, 2, 4), mats.roof); roof.rotation.y = Math.PI / 4; roof.position.set(-117.5, M.Y_UP + 3.6, 10.5); roof.scale.set(1, 1, 0.8); roof.castShadow = true; root.add(roof);
    // garde-corps côté mer
    for (const [a, b] of [[-170, -92], [96, 110]]) { box(a, b, M.Y_UP, M.Y_UP + 0.95, -5.2, -4.9, 'darkmetal'); rail(V(a, M.Y_UP + 0.95, -5.05), V(b, M.Y_UP + 0.95, -5.05)); railVisual(V(a, M.Y_UP + 0.95, -5.05), V(b, M.Y_UP + 0.95, -5.05)); }
  }

  // ---------- Le Méridien Beach Plaza ----------
  {
    // le bâtiment lui-même vient des empreintes OSM (plus bas)
    // piscines
    for (const [x0, x1, z0, z1] of [[605, 625, -6, 0], [640, 670, -6.5, 0]]) {
      box(x0, x1, M.Y_BEACH, M.Y_BEACH + 0.4, z0, z1, 'white');
      const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.8, z1 - z0 - 0.8), mats.pool); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, M.Y_BEACH + 0.41, (z0 + z1) / 2); root.add(p);
      rail(V(x0, M.Y_BEACH + 0.4, z0 + 0.05), V(x1, M.Y_BEACH + 0.4, z0 + 0.05), 'ledge');
      rail(V(x0, M.Y_BEACH + 0.4, z1 - 0.05), V(x1, M.Y_BEACH + 0.4, z1 - 0.05), 'ledge');
    }
    // escalier du niveau haut vers la terrasse : mur de fin de promenade
    for (let z = -12; z > -26; z -= 4.5) for (let x = 600; x < 695; x += 5) { parasols.push([x, z, '#f4f1ea']); loungers.push([x + 1.2, z, 0]); }
  }
  // Limites invisibles
  box(-172, -170, -3, 40, -40, 70, 'concrete', { collide: true }); batches.concrete.pop();
  box(770, 772, -3, 40, -40, 70, 'concrete', { collide: true }); batches.concrete.pop();

  // ---------- Immeubles le long de l'avenue ----------
  function facadeBox(x0, x1, y0, y1, z0, z1) {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed(); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal; const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
      const u = ay > 0.5 ? 0.02 : (ax > 0.5 ? p.getZ(i) : p.getX(i)) / 3.5;
      const v = ay > 0.5 ? 0.02 : (p.getY(i) - y0) / 3.0;
      uv[i * 2] = u; uv[i * 2 + 1] = v;
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return g;
  }
  // Immeubles réels (empreintes OpenStreetMap, © contributeurs OpenStreetMap, ODbL) posés sur le relief
  {
    const PAL = {
      balcony: [['#f1ece2', '#d9692a'], ['#e8dcc4', '#3e6e8f'], ['#d9c3a0', '#6f8a4a'], ['#e6c9b0', '#c8a24a']],
      classic: [['#e3b98a', '#5f7f5a'], ['#e9c2a6', '#8d8f88'], ['#efe0c2', '#5f7f5a'], ['#f0d79a', '#6b4a33'], ['#d99c7a', '#4d6a8a']],
      loggia: [['#ece6da', '#d9692a'], ['#d8c6a8', '#3e6e8f']],
    };
    const fmat = {}; let sd = 300;
    for (const [st, list] of Object.entries(PAL)) list.forEach(([w, a], i) => { const t = T.tower(st, w, a, sd++); fmat[st + i] = std({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1, normalScale: new THREE.Vector2(1.2, 1.2), envMapIntensity: 0.8 }); });
    fmat.shops = std({ map: T.shops(77), roughness: 0.35, envMapIntensity: 1.2 });
    fmat.roofs = std({ color: 0xb9b3a8, map: T.concrete.map, roughness: 0.95 });
    const buf = {}; const front = [];
    const bucket = (k) => (buf[k] = buf[k] || { p: [], n: [], u: [] });
    const quad = (k, a, b, ya, yb, u0, u1, v0, v1, nx, nz) => {
      const B = bucket(k);
      B.p.push(a[0], ya, a[1], a[0], yb, a[1], b[0], ya, b[1], b[0], ya, b[1], a[0], yb, a[1], b[0], yb, b[1]);
      B.u.push(u0, v0, u0, v1, u1, v0, u1, v0, u0, v1, u1, v1);
      for (let i = 0; i < 6; i++) B.n.push(nx, 0, nz);
    };
    const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
    function building(P, sy, top, style, shopH, uOff, collide) {
      let A = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q2 = P[(i + 1) % P.length]; A += p[0] * q2[1] - q2[0] * p[1]; }
      if (A < 0) P = P.slice().reverse();
      const base = sy - 2; let per = uOff * 14.4; const y1 = sy + shopH;
      const colStart = collide ? (bucket(style).p.length) : 0;
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 0.05) continue;
        const nx = dz / L, nz = -dx / L;
        if (shopH > 0) { quad('shops', a, b, base, y1, per / 24, (per + L) / 24, (base - sy) / 4.8, 1, nx, nz); if (collide) front.push([a, b, base, top]); }
        quad(style, a, b, shopH > 0 ? y1 : base, top, per / 14.4, (per + L) / 14.4, ((shopH > 0 ? y1 : base) - sy - shopH) / 12, (top - sy - shopH) / 12, nx, nz);
        if (collide && !(shopH > 0)) front.push([a, b, base, top]);
        per += L;
      }
      const tris = THREE.ShapeUtils.triangulateShape(P.map(([x, z]) => new THREE.Vector2(x, z)), []);
      const R = bucket('roofs');
      for (const [i, j, k] of tris) {
        const t = [P[i], P[j], P[k]]; const cy = (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) - (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]);
        const o = cy >= 0 ? [0, 1, 2] : [0, 2, 1];
        for (const m of o) { R.p.push(t[m][0], top, t[m][1]); R.n.push(0, 1, 0); R.u.push(t[m][0] / 6, t[m][1] / 6); }
      }
      // local technique sur le toit
      const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length;
      if (Math.abs(A) > 800 && top - sy > 18 && inPoly(P, cx, cz) && inPoly(P, cx + 4, cz + 3) && inPoly(P, cx - 4, cz - 3)) {
        const r = [[cx - 4, cz - 3], [cx + 4, cz - 3], [cx + 4, cz + 3], [cx - 4, cz + 3]];
        for (let i = 0; i < 4; i++) { const a2 = r[i], b2 = r[(i + 1) % 4], dx = b2[0] - a2[0], dz = b2[1] - a2[1], L = Math.hypot(dx, dz); quad('roofs', a2, b2, top, top + 3, 0, L / 6, 0, 0.5, dz / L, -dx / L); }
        for (const [x, z] of [[cx - 4, cz - 3], [cx + 4, cz - 3], [cx + 4, cz + 3], [cx - 4, cz - 3], [cx + 4, cz + 3], [cx - 4, cz + 3]]) { R.p.push(x, top + 3, z); R.n.push(0, 1, 0); R.u.push(x / 6, z / 6); }
      }
    }
    const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
    const pick = (st, h) => st + (h % PAL[st].length);
    OSM.forEach((b, idx) => {
      let P = b.p.map(([x, z]) => [x, z]);
      const mer = b.n.includes('Méridien');
      if (mer) P = P.map(([x, z]) => [x, Math.min(z, 38)]);
      const zs = P.map((p) => p[1]), zmin = Math.min(...zs), cz = zs.reduce((s, v) => s + v, 0) / zs.length;
      let h = b.n === 'Tour Odéon' ? 170 : b.h;
      const hv = (hash(b.n || ('#' + idx)) ^ Math.imul(idx + 1, 2654435761)) >>> 0;
      const nm = b.n || '';
      let st;
      if (mer) st = 'balcony0';
      else if (b.c === 'white') st = h > 55 ? 'loggia0' : 'balcony0';
      else if (/Villa|Palais|Château|Palace|Église|Church|Sanctuaire|Grand|Saint|Maison/.test(nm) && h < 60) st = pick('classic', hv);
      else if (h >= 55) st = (hv % 5 < 3) ? pick('balcony', hv >>> 3) : pick('loggia', hv >>> 3);
      else st = (hv % 9 < 5) ? pick('balcony', hv >>> 3) : pick('classic', hv >>> 3);
      const sy = mer ? M.Y_BEACH : hillY(zmin);
      const frontRow = !mer && zmin < 80;
      building(P, sy, sy + h, st, frontRow ? 4.8 : 0, (hv % 97) / 97 * 4, frontRow || mer);
    });
    // Beausoleil et les quartiers hors des données (procéduraux, même style)
    seedRand(21);
    const keys = Object.keys(fmat).filter((k) => k !== 'shops' && k !== 'roofs');
    const zones = [[-1100, -310, 62, 650], [1100, 1800, 62, 650], [-310, 1100, 485, 720]];
    for (const [x0, x1, z0, z1] of zones) {
      const n = Math.round((x1 - x0) * (z1 - z0) / (q.mobile ? 5200 : 2600));
      for (let i = 0; i < n; i++) {
        const w = 16 + rand() * 26, d = 14 + rand() * 18, bx = x0 + rand() * (x1 - x0 - w), bz = z0 + rand() * (z1 - z0 - d);
        const a = (rand() - 0.5) * 0.5, c = Math.cos(a), s = Math.sin(a), cx = bx + w / 2, cz = bz + d / 2;
        const P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [cx + u * c - v * s, cz + u * s + v * c]);
        const h = 12 + rand() * 30 + (rand() < 0.12 ? 40 : 0);
        building(P, hillY(bz), hillY(bz) + h, keys[Math.floor(rand() * keys.length)], 0, rand() * 4, false);
      }
    }
    for (const [k, B] of Object.entries(buf)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2));
      const m = new THREE.Mesh(g, fmat[k]); m.castShadow = true; m.receiveShadow = true; root.add(m);
    }
    // collisions : façades du premier rang et du Méridien
    for (const [a, b, y0, y1] of front) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([a[0], y0, a[1], a[0], y1, a[1], b[0], y0, b[1], b[0], y0, b[1], a[0], y1, a[1], b[0], y1, b[1]], 3)); solidCol.push(g); }
    // au nord-est, côté mer : hôtel Monte-Carlo Bay et la rotonde du Sporting (hors des données OSM retenues)
    {
      const add2 = (g, mat) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; root.add(m); };
      const belleM = std({ map: T.arcade(), roughness: 0.8 });
      add2(facadeBox(720, 860, M.Y_BEACH, 28, -30, 20), belleM);
      for (const x of [722, 790, 852]) add2(facadeBox(x - 6, x + 6, 28, 40, -30, -16), belleM);
      { const g = new THREE.CylinderGeometry(26, 28, 14, 40); g.translate(700, M.Y_BEACH + 7, -70); add2(g, belleM); }
    }
  }

  // ---------- Colline urbaine puis montagne (Tête de Chien, Mont Agel) : jardins, garrigue, falaises calcaires ----------
  {
    const g = new THREE.PlaneGeometry(4400, 3000, q.mobile ? 220 : 400, q.mobile ? 150 : 270); g.rotateX(-Math.PI / 2); g.translate(300, 0, 61 + 1500);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, backY(x, z)); uv.setXY(i, x / 70, z / 70); }
    g.computeVertexNormals();
    const n = g.attributes.normal, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const steep = 1 - n.getY(i), y = p.getY(i), x = p.getX(i), z = p.getZ(i);
      const nz = fbm2(x / 35, z / 35, 4) - 0.5, nb = fbm2(x / 140 + 3, z / 140, 3) - 0.5;
      const rock = Math.min(1, Math.max(0, (steep - 0.16) * 2.6 + nb * 1.2 + nz * 0.7 + Math.max(0, y - 200) / 380));
      const urb = Math.min(1, Math.max(0, (720 - z) / 200));
      const green = [0.07 + nz * 0.05, 0.1 + nz * 0.06, 0.05 + nz * 0.03], stone = [0.27 + nz * 0.14, 0.26 + nz * 0.14, 0.24 + nz * 0.12], town = [0.42, 0.39, 0.35];
      for (let k = 0; k < 3; k++) { let v = green[k] * (1 - rock) + stone[k] * rock; v = v * (1 - urb * 0.7) + town[k] * urb * 0.7; col[i * 3 + k] = v; }
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); simplifyGrid(g, q.mobile ? 2.5 : 0.6);
    const m = new THREE.Mesh(g, std({ vertexColors: true, roughness: 1 }));
    m.receiveShadow = true; root.add(m);
  }

  // ---------- Terrain : sable des anses et fonds marins ----------
  function terrainH(x, z) {
    for (const c of M.coves) {
      if (x < c.x0 || x > c.x1) continue;
      const mid = (c.x0 + c.x1) / 2, half = (c.x1 - c.x0) / 2, t = (x - mid) / half;
      const shore = c.shoreMid + (c.shoreEnd - c.shoreMid) * t * t;
      if (z >= shore) { const k = Math.min(1, (z - shore) / (c.back - shore)); return { y: 0.05 + 1.35 * (k * k * (3 - 2 * k)), sand: true }; }
      return { y: Math.max(-5, -(shore - z) * 0.14), sand: true };
    }
    return { y: z < -150 ? -9 : -5, sand: false };
  }
  {
    const W = 950, D = 520, sx = q.mobile ? 480 : 760, sz = q.mobile ? 260 : 420; // grille fine, allégée ensuite par meshoptimizer
    const g = new THREE.PlaneGeometry(W, D, sx, sz); g.rotateX(-Math.PI / 2); g.translate(325, 0, 12 - D / 2);
    const p = g.attributes.position; const col = new Float32Array(p.count * 3); const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i); const { y } = terrainH(x, z); p.setY(i, y);
      const d = Math.min(1, Math.max(0, (M.WATER + 0.2 - y) / 4));
      col[i * 3] = 1 - d * 0.55; col[i * 3 + 1] = 1 - d * 0.1; col[i * 3 + 2] = 1 - d * 0.05;
      uv.setXY(i, x / 1.8, z / 1.8);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); simplifyGrid(g, 0.03);
    const m = new THREE.Mesh(g, std({ map: PBR('sand_diff', 1), normalMap: PBR('sand_nor', 0), normalScale: new THREE.Vector2(0.45, 0.45), color: 0xfff6ea, vertexColors: true, roughness: 0.95 }));
    m.receiveShadow = true; root.add(m);
  }

  // ---------- Palmiers (instanciés) ----------
  {
    const trunkG = new THREE.CylinderGeometry(0.18, 0.28, 1, 8, 1); trunkG.translate(0, 0.5, 0);
    const frondG = new THREE.PlaneGeometry(1.4, 4.2); frondG.translate(0, 2.1, 0); frondG.rotateX(-Math.PI / 2);
    // la feuille retombe : on courbe le plan
    {
      const fp = new THREE.PlaneGeometry(1.4, 4.2, 1, 6); fp.translate(0, 2.1, 0); fp.rotateX(-Math.PI / 2);
      const pp = fp.attributes.position; for (let i = 0; i < pp.count; i++) { const d = -pp.getZ(i); pp.setY(i, 0.5 * d - 0.16 * d * d); }
      fp.computeVertexNormals(); frondG.copy(fp);
    }
    const n = palmSpots.length, F = q.mobile ? 8 : 12;
    const trunks = new THREE.InstancedMesh(trunkG, std({ map: T.trunk, roughness: 0.95 }), n);
    const fronds = new THREE.InstancedMesh(frondG, std({ map: T.frond, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 }), n * F);
    const mtx = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
    seedRand(5); let k = 0;
    palmSpots.forEach(([x, y, z, sc], i) => {
      const h = (7 + rand() * 4) * sc;
      e.set((rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.12); q4.setFromEuler(e); s.set(1, h, 1);
      mtx.compose(V(x, y, z), q4, s); trunks.setMatrixAt(i, mtx);
      const top = V(x, y + h, z);
      for (let f = 0; f < F; f++) {
        e.set(-0.15 - rand() * 0.25, (f / F) * Math.PI * 2 + rand() * 0.3, 0, 'YXZ'); q4.setFromEuler(e); s.setScalar(0.85 + rand() * 0.35);
        mtx.compose(top, q4, s); fronds.setMatrixAt(k++, mtx);
      }
      // collision du tronc
      solidCol.push(new THREE.CylinderGeometry(0.28, 0.28, h, 6).translate(x, y + h / 2, z));
    });
    trunks.castShadow = fronds.castShadow = true; trunks.receiveShadow = true;
    root.add(trunks, fronds);
  }

  // ---------- Pins parasols (instanciés) : tronc penché, fourche de branches, couronne en ombrelle ----------
  if (pineSpots.length) {
    const n = pineSpots.length, C = q.mobile ? 14 : 34, NB = 3;
    const trunkG = new THREE.CylinderGeometry(0.2, 0.32, 1, 7, 1); trunkG.translate(0, 0.5, 0);
    const brG = new THREE.CylinderGeometry(0.07, 0.13, 1, 5, 1); brG.translate(0, 0.5, 0);
    let crownG = new THREE.IcosahedronGeometry(1, 1);
    { // amas d'aiguilles irrégulier, plus sombre dessous
      const p = crownG.attributes.position, col = new Float32Array(p.count * 3); seedRand(13);
      const off = new Map();
      for (let i = 0; i < p.count; i++) {
        const key = p.getX(i).toFixed(3) + p.getY(i).toFixed(3) + p.getZ(i).toFixed(3);
        if (!off.has(key)) off.set(key, 0.8 + rand() * 0.4);
        const s = off.get(key); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * (p.getY(i) < 0 ? 0.55 : 1), p.getZ(i) * s);
      }
      for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (p.getY(i) + 0.6) / 1.4)); const v = 0.45 + t * 0.6; col.set([v, v, v * 0.95], i * 3); }
      crownG.setAttribute('color', new THREE.BufferAttribute(col, 3));
      if (q.mobile && MeshoptSimplifier.supported) { // téléphone : couronnes allégées de moitié par meshoptimizer
        crownG.deleteAttribute('normal'); crownG.deleteAttribute('uv');
        const mg = mergeVertices(crownG, 1e-3);
        const [out] = MeshoptSimplifier.simplify(new Uint32Array(mg.index.array), mg.attributes.position.array, 3, 42 * 3, 0.2);
        meshStats.before += mg.index.count / 3 * pineSpots.length * C; meshStats.after += out.length / 3 * pineSpots.length * C;
        mg.setIndex(new THREE.BufferAttribute(out, 1)); crownG = mg.toNonIndexed();
        const u = new Float32Array(crownG.attributes.position.count * 2); crownG.setAttribute('uv', new THREE.BufferAttribute(u.map((_, i) => crownG.attributes.position.array[Math.floor(i / 2) * 3 + (i % 2 ? 1 : 0)] * 0.5 + 0.5), 2));
      }
      crownG.computeVertexNormals();
    }
    const barkM = std({ map: PBR('bark_diff', 1), normalMap: PBR('bark_nor', 0), color: 0xa08070, roughness: 0.95 });
    const trunks = new THREE.InstancedMesh(trunkG, barkM, n), branches = new THREE.InstancedMesh(brG, barkM, n * NB);
    const crowns = new THREE.InstancedMesh(crownG, std({ color: 0xffffff, vertexColors: true, map: T.needles, roughness: 0.9, envMapIntensity: 0.5 }), n * C);
    const mtx = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), up = V(0, 1, 0), cl = new THREE.Color();
    const greens = ['#2d4a22', '#35552a', '#3d5f2c', '#2a4320', '#46662f'];
    seedRand(9); let k = 0, kb = 0;
    pineSpots.forEach(([x, y, z], i) => {
      const h = 7.5 + rand() * 3.5, lean = (rand() - 0.5) * 0.3, R = 4 + rand() * 1.8;
      e.set(lean, 0, (rand() - 0.5) * 0.3); q4.setFromEuler(e); sc.set(1, h, 1);
      mtx.compose(V(x, y, z), q4, sc); trunks.setMatrixAt(i, mtx);
      const top = V(0, h, 0).applyQuaternion(q4).add(V(x, y, z));
      const base = top.clone().add(V(0, 2.2, 0));
      for (let bI = 0; bI < NB; bI++) { // branches vers la couronne
        const a = bI / NB * 6.28 + rand(), tip = base.clone().add(V(Math.cos(a) * R * 0.55, 0.3, Math.sin(a) * R * 0.55));
        const d = tip.clone().sub(top), L = d.length(); q4.setFromUnitVectors(up, d.normalize()); sc.set(1, L, 1);
        mtx.compose(top, q4, sc); branches.setMatrixAt(kb++, mtx);
      }
      for (let c = 0; c < C; c++) {
        const t = c / C, a = c * 2.4 + rand() * 0.5, r = Math.sqrt(t) * R;
        const yy = base.y + 0.6 - (r / R) * (r / R) * 1.4 + rand() * 0.35;
        q4.setFromEuler(e.set(0, rand() * 6, 0)); const s0 = q.mobile ? 1.35 : 1; sc.set((1.15 + rand() * 0.6) * s0, (0.6 + rand() * 0.3) * s0, (1.1 + rand() * 0.6) * s0);
        mtx.compose(V(base.x + Math.cos(a) * r, yy, base.z + Math.sin(a) * r), q4, sc); crowns.setMatrixAt(k, mtx);
        crowns.setColorAt(k++, cl.set(greens[Math.floor(rand() * greens.length)]));
      }
      solidCol.push(new THREE.CylinderGeometry(0.3, 0.3, h, 6).translate(x, y + h / 2, z));
    });
    trunks.castShadow = crowns.castShadow = branches.castShadow = true; crowns.receiveShadow = true;
    root.add(trunks, branches, crowns);
  }

  // ---------- Parasols, transats, lampadaires (instanciés) ----------
  {
    const poleG = new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6); poleG.translate(0, 1.2, 0);
    const topG = new THREE.ConeGeometry(1.45, 0.45, 4, 1, true); topG.rotateY(Math.PI / 4); topG.translate(0, 2.35, 0);
    const poles = new THREE.InstancedMesh(poleG, mats.white, parasols.length);
    const tops = new THREE.InstancedMesh(topG, std({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.8 }), parasols.length);
    const mtx = new THREE.Matrix4(); const c = new THREE.Color();
    parasols.forEach(([x, z, col, yy], i) => {
      const y = yy ?? terrainH(x, z).y; mtx.makeTranslation(x, y, z); poles.setMatrixAt(i, mtx); tops.setMatrixAt(i, mtx); tops.setColorAt(i, c.set(col));
    });
    // transat : cadre en teck, matelas blanc, dossier relevé côté terre
    const lg = (() => {
      const parts = []; const teak = [0.55, 0.36, 0.22], cream = [0.96, 0.95, 0.91];
      const pb = (sx, sy, sz, x, y, z, c, rx = 0) => { const g = new THREE.BoxGeometry(sx, sy, sz); if (rx) g.rotateX(rx); g.translate(x, y, z); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); parts.push(g); };
      pb(0.64, 0.05, 1.95, 0, 0.3, 0, teak);
      for (const [x, z] of [[-0.28, -0.88], [0.28, -0.88], [-0.28, 0.88], [0.28, 0.88]]) pb(0.05, 0.3, 0.05, x, 0.15, z, teak);
      pb(0.6, 0.07, 1.25, 0, 0.36, -0.33, cream);
      pb(0.6, 0.07, 0.72, 0, 0.55, 0.62, cream, -0.65);
      pb(0.64, 0.05, 0.74, 0, 0.5, 0.64, teak, -0.65);
      return mergeGeometries(parts);
    })();
    const lou = new THREE.InstancedMesh(lg, std({ vertexColors: true, roughness: 0.8 }), loungers.length);
    loungers.forEach(([x, z], i) => { mtx.makeTranslation(x, terrainH(x, z).y, z + 1.2); lou.setMatrixAt(i, mtx); });
    const lpG = new THREE.CylinderGeometry(0.07, 0.1, 5, 8); lpG.translate(0, 2.5, 0);
    const lhG = new THREE.SphereGeometry(0.28, 12, 8); lhG.translate(0, 5.1, 0);
    const lp = new THREE.InstancedMesh(lpG, mats.darkmetal, lamps.length);
    const lh = new THREE.InstancedMesh(lhG, std({ color: 0xfff3d6, emissive: 0xffd9a0, emissiveIntensity: 0.6 }), lamps.length);
    lamps.forEach(([x, z], i) => { mtx.makeTranslation(x, M.Y_UP, z); lp.setMatrixAt(i, mtx); lh.setMatrixAt(i, mtx); });
    for (const m of [poles, tops, lou, lp]) { m.castShadow = true; m.receiveShadow = true; }
    root.add(poles, tops, lou, lp, lh);
    // chapiteaux blancs pointus (terrasses des pavillons)
    const tG = new THREE.ConeGeometry(3.4, 1.6, 4, 1, true); tG.rotateY(Math.PI / 4); tG.translate(0, Y_BEACH + 3.3, 0);
    const tP = new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6); tP.translate(0, Y_BEACH + 1.3, 0);
    const tm = new THREE.InstancedMesh(tG, std({ color: 0xfbfaf6, side: THREE.DoubleSide, roughness: 0.85 }), tents.length);
    const tp = new THREE.InstancedMesh(tP, mats.white, tents.length * 4);
    tents.forEach(([x, z], i) => { mtx.makeTranslation(x, 0, z); tm.setMatrixAt(i, mtx); for (let k = 0; k < 4; k++) { mtx.makeTranslation(x + (k % 2 ? 2.3 : -2.3), 0, z + (k < 2 ? 2.3 : -2.3)); tp.setMatrixAt(i * 4 + k, mtx); } });
    tm.castShadow = true; tm.receiveShadow = true; root.add(tm, tp);
  }

  // ---------- Yachts au large ----------
  {
    seedRand(3);
    for (let i = 0; i < 9; i++) {
      const L = 18 + rand() * 40; const yG = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.CapsuleGeometry(L * 0.09, L, 4, 12), mats.white); hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 1.8); yG.add(hull);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(L * 0.45, L * 0.08, L * 0.14), mats.white); cab.position.y = L * 0.11; yG.add(cab);
      const win = new THREE.Mesh(new THREE.BoxGeometry(L * 0.4, L * 0.03, L * 0.145), std({ color: 0x1a2430, roughness: 0.1, metalness: 0.5 })); win.position.y = L * 0.12; yG.add(win);
      yG.position.set(-50 + rand() * 800, 0.4, -180 - rand() * 400); yG.rotation.y = rand() * Math.PI;
      root.add(yG);
    }
  }

  // ---------- Fusion des lots ----------
  for (const [k, gs] of Object.entries(batches)) {
    if (!gs.length) continue;
    const m = new THREE.Mesh(mergeGeometries(gs.map((g) => { const c = g.clone(); for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv'].includes(a)) c.deleteAttribute(a); return c; })), mats[k]);
    m.castShadow = k !== 'glass'; m.receiveShadow = true; root.add(m);
  }
  root.traverse((o) => { if (o.isMesh && o.receiveShadow === false && o.material !== mats.glass) o.receiveShadow = true; });

  // ---------- Collisions (BVH) ----------
  const colMesh = (list) => {
    const gs = list.map((g) => { const c = new THREE.BufferGeometry(); const src = g.index ? g.toNonIndexed() : g; c.setAttribute('position', src.attributes.position.clone()); return c; });
    const g = mergeGeometries(gs); g.computeBoundsTree();
    return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  };
  const solid = colMesh(solidCol), stairsM = colMesh(stairCol);
  const rc = new THREE.Raycaster(); rc.firstHitOnly = true;
  const down = V(0, -1, 0); const tmpN = new THREE.Vector3();

  function groundAt(x, yFrom, z, maxDist = 50) {
    rc.set(V(x, yFrom, z), down); rc.far = maxDist;
    let best = null;
    for (const [m, surf] of [[solid, 'hard'], [stairsM, 'stairs']]) {
      const h = rc.intersectObject(m)[0];
      if (h && (!best || h.point.y > best.y)) best = { y: h.point.y, normal: h.face.normal.clone(), surface: surf };
    }
    const t = terrainH(x, z);
    if (!best || t.y > best.y) {
      if (t.y <= yFrom) {
        // normale du terrain par différences finies
        const e = 0.5, hx = terrainH(x + e, z).y - terrainH(x - e, z).y, hz = terrainH(x, z + e).y - terrainH(x, z - e).y;
        best = { y: t.y, normal: tmpN.set(-hx, 2 * e, -hz).normalize().clone(), surface: t.y < M.WATER ? 'water' : (t.sand ? 'sand' : 'water') };
      }
    }
    if (best && best.normal.y < 0) best.normal.negate();
    return best;
  }
  function wallHit(origin, dir, dist) {
    rc.set(origin, dir); rc.far = dist;
    let best = null;
    for (const m of [solid, stairsM]) {
      const h = rc.intersectObject(m)[0];
      if (h) { const n = h.face.normal.clone(); if (n.dot(dir) > 0) n.negate(); if (Math.abs(n.y) < 0.6 && (!best || h.distance < best.distance)) best = { distance: h.distance, normal: n }; }
    }
    return best;
  }
  function cameraBlock(from, to) {
    const d = to.clone().sub(from); const L = d.length(); d.normalize();
    rc.set(from, d); rc.far = L; const h = rc.intersectObject(solid)[0];
    return h ? h.distance : L;
  }

  // Index spatial des rails (cases de 20 m)
  const grid = new Map(); const key = (i, j) => i * 10000 + j;
  rails.forEach((r, idx) => {
    r.dir = r.b.clone().sub(r.a); r.len = r.dir.length(); r.dir.normalize();
    const minX = Math.floor(Math.min(r.a.x, r.b.x) / 20), maxX = Math.floor(Math.max(r.a.x, r.b.x) / 20);
    const minZ = Math.floor(Math.min(r.a.z, r.b.z) / 20), maxZ = Math.floor(Math.max(r.a.z, r.b.z) / 20);
    for (let i = minX; i <= maxX; i++) for (let j = minZ; j <= maxZ; j++) { const k = key(i, j); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(idx); }
  });
  function railsNear(x, z) { const k = key(Math.floor(x / 20), Math.floor(z / 20)); return (grid.get(k) || []).map((i) => rails[i]); }

  // Géométrie praticable pour le navmesh des passants (crowd.js) : collisions du décor + sable émergé des anses
  function navGeometry() {
    const parts = [solid.geometry, stairsM.geometry];
    const sp = [];
    for (const c of M.coves) {
      for (let x = c.x0; x < c.x1; x += 2) for (let z = -60; z < c.back; z += 2) {
        const h = [[x, z], [x + 2, z], [x, z + 2], [x + 2, z + 2]].map(([a, b]) => terrainH(a, b));
        if (h.some((t) => !t.sand || t.y < M.WATER + 0.25)) continue;
        const [a, b, cc, d] = h.map((t) => t.y);
        sp.push(x, a, z, x, cc, z + 2, x + 2, b, z, x + 2, b, z, x, cc, z + 2, x + 2, d, z + 2);
      }
    }
    const sand = new THREE.BufferGeometry(); sand.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    const g = mergeGeometries(parts.map((p) => { const c = new THREE.BufferGeometry(); c.setAttribute('position', p.attributes.position); return c; }).concat([sand]));
    const positions = g.attributes.position.array; const indices = new Uint32Array(positions.length / 3); for (let i = 0; i < indices.length; i++) indices[i] = i;
    return { positions, indices };
  }

  return { root, groundAt, wallHit, cameraBlock, railsNear, rails, terrainH, signs, navGeometry };
}

function seedRand(s) { for (let i = 0; i < s * 3; i++) rand(); }
