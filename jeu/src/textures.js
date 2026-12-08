// Textures procédurales (canvas) : aucune image externe nécessaire.
import * as THREE from 'three';

let seed = 1337;
export function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

// Bruit de valeur périodique (tuilable)
function makeNoise(period) {
  const g = new Float32Array(period * period);
  for (let i = 0; i < g.length; i++) g[i] = rand();
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const s = (t) => t * t * (3 - 2 * t);
    const at = (a, b) => g[((b % period + period) % period) * period + ((a % period + period) % period)];
    const u = s(xf), v = s(yf);
    return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v;
  };
}
function fbm(size, base, octaves = 5) {
  const h = new Float32Array(size * size);
  const ns = [];
  for (let o = 0; o < octaves; o++) ns.push(makeNoise(base << o));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let v = 0, a = 0.5, n = 0;
    for (let o = 0; o < octaves; o++) { const p = (base << o) / size; v += ns[o](x * p, y * p) * a; n += a; a *= 0.5; }
    h[y * size + x] = v / n;
  }
  return h;
}

function canvas(size) { const c = document.createElement('canvas'); c.width = c.height = size; return [c, c.getContext('2d')]; }

function toTexture(c, srgb = true, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
}

// Normal map à partir d'une carte de hauteur
function normalFromHeight(h, size, strength) {
  const [c, x] = canvas(size);
  const img = x.createImageData(size, size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const l = h[j * size + ((i - 1 + size) % size)], r = h[j * size + ((i + 1) % size)];
    const u = h[((j - 1 + size) % size) * size + i], d = h[((j + 1) % size) * size + i];
    let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1;
    const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
    const k = (j * size + i) * 4;
    img.data[k] = (nx * 0.5 + 0.5) * 255; img.data[k + 1] = (ny * 0.5 + 0.5) * 255; img.data[k + 2] = (nz * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return toTexture(c, false);
}

function paint(size, h, colorFn) {
  const [c, x] = canvas(size);
  const img = x.createImageData(size, size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const k = (j * size + i), [r, g, b] = colorFn(h[k], i, j);
    img.data[k * 4] = r; img.data[k * 4 + 1] = g; img.data[k * 4 + 2] = b; img.data[k * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return [c, x];
}

export function makeTextures(q) {
  const S = q.texSize; // 512 PC, 256 mobile
  const T = {};

  // Sable fin de la Méditerranée
  {
    const h = fbm(S, 8, 6);
    const [c] = paint(S, h, (v) => { const n = v + (rand() - 0.5) * 0.18; return [222 + n * 30, 200 + n * 28, 158 + n * 26]; });
    T.sand = { map: toTexture(c), normalMap: normalFromHeight(h.map((v) => v + rand() * 0.08), S, 6) };
  }
  // Dalles de promenade (beige rosé, joints)
  {
    const h = fbm(S, 4, 5);
    const tiles = 4; const tp = S / tiles;
    const hh = new Float32Array(S * S);
    const [c] = paint(S, h, (v, i, j) => {
      const ti = Math.floor(i / tp), tj = Math.floor(j / tp);
      const joint = (i % tp < 2 || j % tp < 2);
      hh[j * S + i] = joint ? 0 : 0.6 + v * 0.2;
      const tint = ((ti * 7 + tj * 13) % 5) * 4;
      if (joint) return [150, 138, 128];
      return [214 + v * 22 - tint, 196 + v * 20 - tint, 178 + v * 18 - tint];
    });
    T.pavers = { map: toTexture(c), normalMap: normalFromHeight(hh, S, 4) };
  }
  // Marbre poli (blanc veiné de gris), dalles de 1 m
  {
    const h = fbm(S, 4, 6), h2 = fbm(S, 2, 4);
    const tp = S / 2; const hh = new Float32Array(S * S);
    const [c] = paint(S, h, (v, i, j) => {
      const joint = (i % tp < 1 || j % tp < 1);
      hh[j * S + i] = joint ? 0 : 1;
      if (joint) return [170, 168, 165];
      const rr = 1 - Math.abs(2 * h2[j * S + i] - 1), r2 = 1 - Math.abs(2 * h[(j * 7 % S) * S + (i * 3 % S)] - 1);
      const vein = Math.pow(r2, 24) * 0.55 + Math.pow(rr, 60) * 0.25;
      const tint = (Math.floor(i / tp) + Math.floor(j / tp)) % 2 ? 6 : 0;
      const g = 238 - v * 14 - vein * 70 - tint;
      return [g, g - 1, g - 3];
    });
    T.marble = { map: toTexture(c), normalMap: normalFromHeight(hh, S, 1.5) };
  }
  // Béton clair
  {
    const h = fbm(S, 6, 6);
    const [c] = paint(S, h, (v, i, j) => {
      const seam = (i % (S / 2) < 2) ? -25 : 0; const g = 188 + v * 40 + seam + (rand() - 0.5) * 10;
      return [g, g - 2, g - 6];
    });
    T.concrete = { map: toTexture(c), normalMap: normalFromHeight(h, S, 2.5) };
  }
  // Asphalte avec marquage (u = long de la route, v = travers, 14 m)
  {
    const [c, x] = canvas(S);
    const h = fbm(S, 16, 4);
    const img = x.createImageData(S, S);
    for (let k = 0; k < S * S; k++) { const g = 52 + h[k] * 26 + (rand() - 0.5) * 18; img.data[k * 4] = g; img.data[k * 4 + 1] = g; img.data[k * 4 + 2] = g + 2; img.data[k * 4 + 3] = 255; }
    x.putImageData(img, 0, 0);
    x.fillStyle = '#e8e6da';
    const lane = (v, dashed) => { for (let u = 0; u < S; u += dashed ? S / 4 : S) x.fillRect(u, v * S - 2, dashed ? S / 8 : S, 4); };
    lane(0.04, false); lane(0.96, false); lane(0.27, true); lane(0.73, true);
    x.fillStyle = '#d9b43a'; x.fillRect(0, S / 2 - 5, S, 3); x.fillRect(0, S / 2 + 2, S, 3);
    T.asphalt = { map: toTexture(c), normalMap: normalFromHeight(h.map((v) => v + rand() * 0.2), S, 3) };
  }
  // Bois de terrasse
  {
    const h = fbm(S, 4, 4);
    const [c] = paint(S, h, (v, i, j) => {
      const plank = Math.floor(j / (S / 8)); const gap = j % (S / 8) < 2;
      const grain = Math.sin(i * 0.15 + v * 12 + plank * 3) * 0.5 + 0.5;
      if (gap) return [60, 45, 35];
      return [150 + grain * 30 + plank * 2, 105 + grain * 22, 70 + grain * 14];
    });
    T.wood = { map: toTexture(c), normalMap: normalFromHeight(h, S, 2) };
  }
  // Roche des digues
  {
    const h = fbm(S, 6, 6);
    const [c] = paint(S, h, (v) => { const g = 120 + v * 90; return [g, g - 6, g - 14]; });
    T.rock = { map: toTexture(c), normalMap: normalFromHeight(h, S, 10) };
  }
  // Mur de soutènement en gros blocs de pierre rose (2,4 m par tuile : assises de 0,6 m, blocs de 1,2 m)
  {
    const h = fbm(S, 6, 5); const hh = new Float32Array(S * S);
    const row = S / 4, blk = S / 2, J = Math.max(2, S / 170);
    const tintOf = (a, b) => { const r = Math.sin(a * 91.7 + b * 37.3) * 43758.5; return r - Math.floor(r); };
    const [c] = paint(S, h, (v, i, j) => {
      const r = Math.floor(j / row), off = (r % 2) * blk / 2, ii = (i + off) % S, b = Math.floor(ii / blk);
      const joint = j % row < J || ii % blk < J;
      hh[j * S + i] = joint ? 0 : 0.7 + v * 0.3;
      if (joint) return [222, 212, 198];
      const t = tintOf(r, b) - 0.5, edge = Math.min(j % row, row - j % row, ii % blk, blk - ii % blk) < J * 3 ? -8 : 0;
      return [208 + v * 26 + t * 26 + edge, 162 + v * 20 + t * 18 + edge, 142 + v * 18 + t * 12 + edge];
    });
    T.wallstone = { map: toTexture(c), normalMap: normalFromHeight(hh, S, 3) };
  }
  // Esplanade : longues bandes de pierre polie gris-beige (3 m par tuile, bandes de 0,3 m le long de la promenade)
  {
    const h = fbm(S, 8, 5); const hh = new Float32Array(S * S);
    const N = 10, bw = S / N; const breaks = [];
    seed = 4242;
    for (let k = 0; k < N; k++) { const a = []; let u = rand() * S * 0.5; while (u < S) { a.push(u); u += S * (0.25 + rand() * 0.45); } breaks.push(a); }
    const [c] = paint(S, h, (v, i, j) => {
      const k = Math.floor(j / bw); const br = breaks[k];
      let seg = 0; for (const u of br) if (i >= u) seg++;
      const joint = j % bw < 1.5 || br.some((u) => Math.abs(i - u) < 1.2);
      hh[j * S + i] = joint ? 0 : 1;
      if (joint) return [150, 146, 140];
      const t = (Math.sin((k * 13 + seg * 7) * 12.9898) * 43758.5) % 1;
      const g = 172 + v * 22 + t * 16;
      return [g + 8, g + 2, g - 8];
    });
    T.esplanade = { map: toTexture(c), normalMap: normalFromHeight(hh, S, 1.2) };
  }
  // Façade crème à fenêtres cintrées vertes (bâtiment au bout est de l'esplanade)
  T.arcade = () => {
    const W = 128; const [c, x] = canvas(W);
    x.fillStyle = '#efe2c6'; x.fillRect(0, 0, W, W);
    for (let k = 0; k < 300; k++) { x.fillStyle = `rgba(90,60,30,${rand() * 0.04})`; x.fillRect(rand() * W, rand() * W, 5, 5); }
    const x0 = W * 0.24, x1 = W * 0.76, r = (x1 - x0) / 2, top = W * 0.18 + r, bot = W * 0.86;
    const arch = (pad) => { x.beginPath(); x.moveTo(x0 - pad, bot); x.lineTo(x0 - pad, top); x.arc(W / 2, top, r + pad, Math.PI, 0); x.lineTo(x1 + pad, bot); x.closePath(); };
    x.fillStyle = '#e4d3b0'; arch(6); x.fill();
    x.fillStyle = '#2f5a3e'; arch(0); x.fill();
    x.fillStyle = '#1c2a2a'; x.save(); x.translate(W / 2, (top + bot) / 2); x.scale(0.86, 0.9); x.translate(-W / 2, -(top + bot) / 2); arch(0); x.fill(); x.restore();
    x.fillStyle = '#2f5a3e'; x.fillRect(W / 2 - 1.5, top - r, 3, bot - top + r); x.fillRect(x0, top + 6, x1 - x0, 3);
    x.fillStyle = '#d9c7a2'; x.fillRect(0, W * 0.9, W, W * 0.05);
    return toTexture(c);
  };
  // Façades d'immeubles monégasques (u = 1 travée de 3,5 m, v = 1 étage de 3 m)
  T.facade = (base, accent, seedv) => {
    seed = seedv;
    const W = 128; const [c, x] = canvas(W);
    x.fillStyle = base; x.fillRect(0, 0, W, W);
    for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(0,0,0,${rand() * 0.04})`; x.fillRect(rand() * W, rand() * W, 4, 4); }
    // fenêtre
    x.fillStyle = '#2a3440'; x.fillRect(W * 0.22, W * 0.2, W * 0.56, W * 0.58);
    const g = x.createLinearGradient(0, W * 0.2, 0, W * 0.78); g.addColorStop(0, 'rgba(160,190,210,0.55)'); g.addColorStop(1, 'rgba(30,40,55,0.2)');
    x.fillStyle = g; x.fillRect(W * 0.22, W * 0.2, W * 0.56, W * 0.58);
    x.fillStyle = accent; x.fillRect(W * 0.12, W * 0.2, W * 0.08, W * 0.58); x.fillRect(W * 0.8, W * 0.2, W * 0.08, W * 0.58); // volets
    // balcon
    x.fillStyle = 'rgba(255,255,255,0.9)'; x.fillRect(0, W * 0.8, W, W * 0.06);
    x.fillStyle = 'rgba(40,40,40,0.5)'; for (let i = 0; i < W; i += 8) x.fillRect(i, W * 0.68, 2, W * 0.12);
    x.fillRect(0, W * 0.68, W, 2);
    const t = toTexture(c); return t;
  };
  // Verre du Grimaldi Forum
  {
    const [c, x] = canvas(128);
    x.fillStyle = '#6f8ea3'; x.fillRect(0, 0, 128, 128);
    x.fillStyle = '#d7e2e8'; x.fillRect(0, 0, 128, 3); x.fillRect(0, 0, 3, 128);
    const g = x.createLinearGradient(0, 0, 128, 128); g.addColorStop(0, 'rgba(255,255,255,0.15)'); g.addColorStop(1, 'rgba(0,0,0,0.1)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    T.glass = toTexture(c);
  }
  // Feuille de palmier (alpha)
  {
    const [c, x] = canvas(256);
    x.clearRect(0, 0, 256, 256);
    x.strokeStyle = '#4c5d24'; x.lineWidth = 4; x.beginPath(); x.moveTo(128, 0); x.lineTo(128, 256); x.stroke();
    for (let i = 6; i < 250; i += 5) {
      const len = Math.sin((i / 256) * Math.PI) * 120 + 8;
      const gr = 70 + rand() * 50;
      x.strokeStyle = `rgb(${50 + rand() * 30},${gr + 40},${30 + rand() * 20})`; x.lineWidth = 3;
      x.beginPath(); x.moveTo(128, i); x.lineTo(128 - len, i + 30); x.stroke();
      x.beginPath(); x.moveTo(128, i); x.lineTo(128 + len, i + 30); x.stroke();
    }
    T.frond = toTexture(c, true, false);
  }
  // Tronc de palmier
  {
    const [c, x] = canvas(128);
    for (let j = 0; j < 128; j += 8) { x.fillStyle = `rgb(${110 + rand() * 20},${88 + rand() * 15},${62 + rand() * 10})`; x.fillRect(0, j, 128, 8); x.fillStyle = 'rgba(40,30,20,0.6)'; x.fillRect(0, j, 128, 2); }
    T.trunk = toTexture(c);
  }
  // Normales de mer (tuilables)
  {
    const N = q.texSize; const h = fbm(N, 8, 5);
    T.waterNormals = normalFromHeight(h, N, 9);
  }
  // Toile rayée de store (couleur paramétrable)
  T.awning = (col) => {
    const [c, x] = canvas(64);
    for (let i = 0; i < 64; i += 16) { x.fillStyle = col; x.fillRect(i, 0, 8, 64); x.fillStyle = '#f4f1ea'; x.fillRect(i + 8, 0, 8, 64); }
    return toTexture(c);
  };
  // Enseigne texte
  T.sign = (text, bg, fg) => {
    const [c, x] = canvas(512); c.height = 128;
    const y = c.getContext('2d');
    y.fillStyle = bg; y.fillRect(0, 0, 512, 128);
    y.fillStyle = fg; y.font = 'bold 64px Georgia, serif'; y.textAlign = 'center'; y.textBaseline = 'middle';
    y.fillText(text, 256, 68, 480);
    const t = toTexture(c, true, false); return t;
  };
  // Drapeau de Monaco
  T.flagMC = () => { const [c, x] = canvas(64); x.fillStyle = '#ce1126'; x.fillRect(0, 0, 64, 32); x.fillStyle = '#ffffff'; x.fillRect(0, 32, 64, 32); return toTexture(c, true, false); };
  // Dessous de planche
  {
    const [c, x] = canvas(256);
    const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, '#e2412f'); g.addColorStop(0.5, '#f2b632'); g.addColorStop(1, '#1f7fb8');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = '#fff'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.fillText('LARVOTTO', 128, 140);
    T.deck = toTexture(c, true, false);
  }
  return T;
}
