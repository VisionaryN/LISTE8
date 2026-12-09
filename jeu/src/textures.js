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
    x.fillRect(0, S / 2 - 2, S, 4); // ligne blanche continue au milieu (pas de jaune à Monaco)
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
    const row = S / 8, blk = S / 2, J = Math.max(1.5, S / 260);
    const tintOf = (a, b) => { const r = Math.sin(a * 91.7 + b * 37.3) * 43758.5; return r - Math.floor(r); };
    const [c] = paint(S, h, (v, i, j) => {
      const r = Math.floor(j / row), off = (r % 2) * blk / 2, ii = (i + off) % S, b = Math.floor(ii / blk);
      const joint = j % row < J || ii % blk < J;
      hh[j * S + i] = joint ? 0 : 0.7 + v * 0.3;
      if (joint) return [232, 224, 212];
      const t = tintOf(r, b) - 0.5, edge = Math.min(j % row, row - j % row, ii % blk, blk - ii % blk) < J * 3 ? -8 : 0;
      return [222 + v * 20 + t * 18 + edge, 188 + v * 18 + t * 14 + edge, 170 + v * 16 + t * 10 + edge];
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
  // Façades réalistes des immeubles de Monaco (tuile = 4 travées de 3,6 m × 4 étages de 3 m = 14,4 m × 12 m)
  // style 'balcony' : balcons filants des années 60-80 (dalle blanche, garde-corps, baies vitrées en retrait, stores de toile)
  // style 'classic' : immeubles Belle Époque / années 30 (enduit coloré, fenêtres hautes à volets, corniches)
  // style 'loggia'  : tours à loggias profondes
  T.tower = (style, wall, accent, seedv) => {
    seed = seedv; const W = S, B = W / 4, F = W / 4;
    const [c, x] = canvas(W), [hc, hx] = canvas(W), [rc, rx] = canvas(W);
    const fill = (ctx, col, a, b, w, h) => { ctx.fillStyle = col; ctx.fillRect(a, b, w, h); };
    const H = (v, a, b, w, h) => fill(hx, `rgb(${v},${v},${v})`, a, b, w, h);
    const R = (v, a, b, w, h) => fill(rx, `rgb(0,${v},0)`, a, b, w, h);
    const wc = new THREE.Color(wall), shade = (k) => '#' + wc.clone().multiplyScalar(k).getHexString();
    fill(x, wall, 0, 0, W, W); H(150, 0, 0, W, W); R(225, 0, 0, W, W);
    for (let k = 0; k < W * 2; k++) { x.fillStyle = `rgba(${rand() < 0.5 ? '0,0,0' : '255,255,255'},${rand() * 0.05})`; x.fillRect(rand() * W, rand() * W, 2 + rand() * 6, 2 + rand() * 6); }
    const awnCols = [accent, accent, '#d9692a', '#3e6e8f', '#f1ede2', '#6f8a4a'];
    const glass = (a, b, w, h) => {
      const g = x.createLinearGradient(0, b, 0, b + h); const t = rand();
      g.addColorStop(0, t < 0.5 ? '#9fb8c8' : '#7d98ab'); g.addColorStop(0.45, '#3d4f5e'); g.addColorStop(1, '#1b232b');
      x.fillStyle = g; x.fillRect(a, b, w, h); H(40, a, b, w, h); R(25, a, b, w, h);
      if (rand() < 0.35) { x.fillStyle = rand() < 0.5 ? 'rgba(232,222,200,0.75)' : 'rgba(200,205,210,0.6)'; x.fillRect(a + (rand() < 0.5 ? 0 : w * 0.55), b, w * 0.45, h); } // rideau
    };
    const awning = (a, b, w, h, col) => {
      for (let i = 0; i < w; i += 6) { x.fillStyle = (i / 6) % 2 ? col : '#f2efe6'; x.fillRect(a + i, b, Math.min(6, w - i), h); }
      x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(a, b + h - 3, w, 3);
      H(235, a, b, w, h); R(230, a, b, w, h);
    };
    for (let fj = 0; fj < 4; fj++) {
      const y0 = fj * F; // haut de l'étage (canvas : y vers le bas)
      for (let bi = 0; bi < 4; bi++) {
        const x0 = bi * B;
        if (style === 'balcony') {
          const slab = F * 0.1, rail = F * 0.34;
          fill(x, shade(0.78), x0, y0, B, F - slab - rail); H(60, x0, y0, B, F - slab - rail);          // mur en retrait (ombre)
          glass(x0 + B * 0.08, y0 + F * 0.06, B * 0.84, F - slab - F * 0.06);
          x.fillStyle = shade(0.9); x.fillRect(x0 + B * 0.49, y0 + F * 0.06, B * 0.02, F - slab - F * 0.06);  // montant
          if (rand() < 0.45) { const d = F * (0.18 + rand() * 0.3); awning(x0 + B * 0.04, y0, B * 0.92, d, awnCols[Math.floor(rand() * awnCols.length)]); }
          const rt = (seedv + fj) % 3;                                                                  // garde-corps
          const ry = y0 + F - slab - rail;
          if (rt === 0) { fill(x, shade(1.04), x0, ry, B, rail); H(210, x0, ry, B, rail); R(210, x0, ry, B, rail); }
          else if (rt === 1) { x.fillStyle = 'rgba(120,150,150,0.55)'; x.fillRect(x0, ry, B, rail); H(170, x0, ry, B, rail); R(30, x0, ry, B, rail); fill(x, '#e9e7e0', x0, ry, B, 3); }
          else { for (let i = 0; i < B; i += 5) { fill(x, '#2b2f31', x0 + i, ry, 1.5, rail); H(200, x0 + i, ry, 1.5, rail); } fill(x, '#2b2f31', x0, ry, B, 3); }
          if (rand() < 0.3) { fill(x, '#4c6b33', x0 + B * (0.1 + rand() * 0.6), ry - F * 0.12, B * 0.18, F * 0.14); }  // plantes
          fill(x, '#f4f2ec', x0, y0 + F - slab, B, slab); H(255, x0, y0 + F - slab, B, slab); R(200, x0, y0 + F - slab, B, slab);   // nez de dalle
          fill(x, 'rgba(0,0,0,0.35)', x0, y0, B, F * 0.035);                                           // ombre sous la dalle du dessus
        } else if (style === 'classic') {
          const wx = x0 + B * 0.3, ww = B * 0.4, wy = y0 + F * 0.18, wh = F * 0.62;
          fill(x, shade(1.08), wx - 3, wy - 5, ww + 6, wh + 8); H(190, wx - 3, wy - 5, ww + 6, wh + 8);   // encadrement
          glass(wx, wy, ww, wh); x.fillStyle = shade(1.1); x.fillRect(wx + ww / 2 - 1, wy, 2, wh); x.fillRect(wx, wy + wh * 0.4, ww, 2);
          const shut = rand();
          for (const sx of shut < 0.75 ? [wx - ww * 0.5 - 3, wx + ww + 3] : []) { fill(x, accent, sx, wy, ww * 0.5, wh); for (let i = 3; i < wh; i += 4) fill(x, 'rgba(0,0,0,0.22)', sx, wy + i, ww * 0.5, 1.2); H(185, sx, wy, ww * 0.5, wh); }
          if (shut > 0.85) { fill(x, accent, wx, wy, ww, wh); for (let i = 3; i < wh; i += 4) fill(x, 'rgba(0,0,0,0.22)', wx, wy + i, ww, 1.2); H(185, wx, wy, ww, wh); R(200, wx, wy, ww, wh); }
          if (fj % 2 === 0) { const by = wy + wh * 0.72; fill(x, '#2a2c2c', wx - 6, by, ww + 12, 2); for (let i = 0; i < ww + 12; i += 4) fill(x, '#2a2c2c', wx - 6 + i, by, 1.2, wy + wh - by); fill(x, shade(1.1), wx - 8, wy + wh, ww + 16, 4); H(230, wx - 8, wy + wh, ww + 16, 4); }
          fill(x, shade(1.12), x0, y0 + F - 4, B, 4); H(220, x0, y0 + F - 4, B, 4);                      // bandeau d'étage
          fill(x, 'rgba(0,0,0,0.12)', x0, y0 + F, B, 2);
        } else { // loggia
          const lx = x0 + B * 0.1, lw = B * 0.8, ly = y0 + F * 0.08, lh = F * 0.78;
          fill(x, shade(0.42), lx, ly, lw, lh); H(30, lx, ly, lw, lh);
          glass(lx + lw * 0.1, ly + lh * 0.12, lw * 0.8, lh * 0.88);
          fill(x, 'rgba(0,0,0,0.45)', lx, ly, lw, lh * 0.16); fill(x, 'rgba(0,0,0,0.3)', lx, ly, lw * 0.08, lh);
          if (rand() < 0.35) awning(lx, ly, lw, lh * (0.25 + rand() * 0.3), awnCols[Math.floor(rand() * awnCols.length)]);
          fill(x, shade(1.05), lx, ly + lh * 0.62, lw, lh * 0.38); H(200, lx, ly + lh * 0.62, lw, lh * 0.38);   // allège pleine
        }
      }
    }
    const hd = hx.getImageData(0, 0, W, W).data, h = new Float32Array(W * W);
    for (let i = 0; i < W * W; i++) h[i] = hd[i * 4] / 255;
    return { map: toTexture(c), normalMap: normalFromHeight(h, W, 3), roughnessMap: toTexture(rc, false) };
  };
  // Rez-de-chaussée commerçant (tuile = 4 commerces de 6 m × 4,8 m de haut) : vitrines, enseignes, stores
  T.shops = (seedv) => {
    seed = seedv; const W = S, Hh = S / 4, B = W / 4;
    const c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
    x.fillStyle = '#e6dccb'; x.fillRect(0, 0, W, Hh);
    const signs = ['#1d2b36', '#6b1f24', '#2e4a35', '#f1ede2', '#2a2a2a', '#7a5a2a'];
    for (let i = 0; i < 4; i++) {
      const x0 = i * B + B * 0.06, w = B * 0.88;
      x.fillStyle = signs[Math.floor(rand() * signs.length)]; x.fillRect(x0, Hh * 0.08, w, Hh * 0.16);
      x.fillStyle = 'rgba(255,255,255,0.75)'; for (let k = 0; k < 6; k++) x.fillRect(x0 + w * (0.2 + k * 0.1), Hh * 0.13, w * 0.06, Hh * 0.06);
      const g = x.createLinearGradient(0, Hh * 0.28, 0, Hh); g.addColorStop(0, '#5d7383'); g.addColorStop(0.5, '#27323b'); g.addColorStop(1, '#1a2026');
      x.fillStyle = g; x.fillRect(x0, Hh * 0.28, w, Hh * 0.72);
      x.fillStyle = 'rgba(240,220,170,0.35)'; for (let k = 0; k < 5; k++) x.fillRect(x0 + rand() * w * 0.8, Hh * (0.55 + rand() * 0.3), w * 0.12, Hh * 0.12); // articles en vitrine
      x.fillStyle = '#cfcac0'; x.fillRect(x0 + w * 0.48, Hh * 0.28, 3, Hh * 0.72); x.fillRect(x0, Hh * 0.28, w, 3);
      if (rand() < 0.55) { const col = ['#1e4d6b', '#8a2a2a', '#2f5a3e', '#d9692a'][Math.floor(rand() * 4)]; x.fillStyle = col; x.fillRect(x0 - 2, Hh * 0.26, w + 4, Hh * 0.1); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(x0 - 2, Hh * 0.36, w + 4, Hh * 0.05); }
    }
    return toTexture(c);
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
  // Aiguilles de pin (taches claires/sombres pour casser les volumes)
  {
    const h = fbm(128, 16, 3);
    const [c] = paint(128, h, (v) => { const n = v + (rand() - 0.5) * 0.5; const g = 150 + n * 140; return [g * 0.92, g, g * 0.8]; });
    T.needles = toTexture(c);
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
    y.translate(512, 0); y.scale(-1, 1); // texte écrit à l'envers : l'image du jeu est retournée (voir mapdata.js)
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
    x.fillStyle = '#fff'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.save(); x.translate(256, 0); x.scale(-1, 1); x.fillText('LARVOTTO', 128, 140); x.restore();
    T.deck = toTexture(c, true, false);
  }
  return T;
}
