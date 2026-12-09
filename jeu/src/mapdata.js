// Données de la map : le Larvotto (Monaco) tel qu'il était avant les travaux d'octobre 2019.
// Unités : mètres. Axe x : du Grimaldi Forum (sud-ouest) vers le Méridien (nord-est).
// Axe z : positif vers l'intérieur des terres (avenue Princesse Grace), négatif vers la mer. y : hauteur.
// Les positions sont approximatives : à corriger avec les photos et le plan de 2019.
// ATTENTION : ce repère (x vers le nord-est, z vers le nord-ouest, y vers le haut) est un repère « miroir »
// par rapport à la réalité. Plutôt que de tout recalculer, l'image du jeu est retournée horizontalement
// (canvas#c en scaleX(-1) dans index.html), la direction est inversée (input.js), les textes sont écrits
// à l'envers (textures.js). La mini-carte (vue de dessus, x à droite, z en haut) est déjà dans le bon sens. Résultat : face à la mer,
// le Grimaldi Forum est bien à droite (sud-ouest) et le Méridien à gauche (nord-est), comme en vrai.

export const Y_UP = 7.15;   // niveau haut : promenade le long de l'avenue Princesse Grace
export const Y_LOW = 4.15;  // niveau du milieu : la grande esplanade (le spot), 3 m sous la promenade haute
export const Y_BEACH = 1.2; // niveau bas : plage, terrasses des restaurants
export const WATER = 0.15;
export const ESP = { x0: 110, x1: 566, z0: 8, z1: 26 }; // esplanade
export const WALL_Z = 26;   // mur de soutènement en pierre rose (esplanade ↔ promenade haute)
export const SEA_Z = 8;     // muret côté plage avec main courante

// Plage : deux anses de sable de part et d'autre de la digue centrale (photos 2007-2011), plus la plage du Méridien
export const JETTY = { x0: 338, x1: 346, z1: -82, gap: [-47, -43] }; // digue centrale aux drapeaux
export const coves = [
  { x0: 132, x1: 338, shoreMid: -30, shoreEnd: -50, back: 8 },   // anse sud-ouest, en croissant marqué
  { x0: 346, x1: 578, shoreMid: -27, shoreEnd: -44, back: 8 },   // anse nord-est
  { x0: 598, x1: 700, shoreMid: -20, shoreEnd: -26, back: -8 },  // plage du Méridien
];

// Dalles praticables : [x0, x1, z0, z1, y, matériau]
export const slabs = [
  [-170, 598, 32, 40, Y_UP, 'pavers'],         // promenade haute (le long du Grimaldi Forum puis au-dessus du mur rose)
  [86, 598, 26, 32, Y_UP, 'pavers'],           // promenade haute, côté esplanade
  [96, 110, -5, 26, Y_UP, 'pavers'],           // parvis au bout du Grimaldi Forum (au-dessus de la digue sud)
  [-170, -92, -5, 32, Y_UP, 'pavers'],         // plateau du jardin japonais (au sud-ouest du Forum, comme en vrai)
  [-170, 780, 40, 54, Y_UP - 0.15, 'asphalt'], // avenue Princesse Grace
  [-170, 780, 54, 61, Y_UP, 'concrete'],       // trottoir côté immeubles
  [598, 780, 26, 40, Y_UP, 'concrete'],        // trottoir devant le Méridien
  [110, 578, 8, 26, Y_LOW, 'esplanade'],       // la grande esplanade en pierre polie
  [112, 132, -55, 8, Y_BEACH, 'concrete'],     // digue sud
  [578, 598, -55, 2, Y_BEACH, 'concrete'],     // digue nord
  [338, 346, -82, -47, Y_BEACH + 0.3, 'concrete'], // digue centrale (large)
  [338, 346, -43, 0, Y_BEACH + 0.3, 'concrete'],   // digue centrale (racine)
  [598, 700, -8, 2, Y_BEACH, 'wood'],          // terrasse du Méridien
];

// Grimaldi Forum : empreinte réelle (OpenStreetMap, © contributeurs OSM, ODbL), dans le repère du jeu.
// Le bâtiment occupe toute la pointe entre le jardin japonais et le début de l'esplanade.
export const GRIMALDI = [[86.7, 32.4], [-42.6, 32.1], [-51, 17.8], [-54.1, 13.6], [-57.3, 16.8], [-72.2, 17.6], [-79, 23.8], [-90.1, 9.2],
  [-87.7, -4], [-84.8, -16.6], [-80.6, -20.9], [-47.4, -52.9], [-34.1, -37.8], [-25.1, -45.3], [-7.9, -48.1], [8.5, -59.7], [15.7, -55.9],
  [21.4, -55.9], [34.5, -65.5], [51.3, -51.4], [58.5, -47.2], [65.6, -45.4], [72.7, -36.5], [88.2, -33.8], [102.1, -28.6], [106.3, -22.2],
  [106.8, -15.6], [93.9, 28.2]];

// Têtes de digues arrondies : [x, z, rayon]
export const jettyHeads = [[122, -55, 10], [588, -55, 10]];
export const jettyRocks = [[342, -86, 9]];
// Brise-lames au large (rochers) : [x0, x1, z]
export const breakwaters = [[150, 330, -110], [370, 560, -110], [610, 690, -60]];

// Escaliers le long du mur rose (montée vers la promenade haute). top = x du haut, dir = sens de la descente.
// Leur joue côté mer est coiffée d'une margelle blanche en pente : les hubbas.
export const stairs = [{ top: 250, dir: -1 }, { top: 318, dir: 1 }, { top: 430, dir: -1 }, { top: 505, dir: 1 }];
export const ramps = [{ top: 113, dir: 1, len: 24 }, { top: 560, dir: -1, len: 22 }];
// Escaliers perpendiculaires qui descendent de l'esplanade à la plage
export const beachStairs = [{ x0: 236, x1: 240 }, { x0: 332, x1: 336 }, { x0: 470, x1: 474 }];

// Restaurants de plage, sous l'esplanade (toit = terrasse au niveau de l'esplanade). Positions à confirmer.
export const restaurants = [
  // Ordre d'après les sources (gouv.mc 2021, HelloMonaco, Monaco-Matin) : Rose des Vents à l'ouest, Note Bleue et Miami voisins,
  // La Spiaggia « tout au bout » (est). Le Neptune : position non trouvée, placé entre les deux.
  { name: 'La Rose des Vents', x0: 140, x1: 192, color: '#c0392b', signBg: '#fff7ee', signFg: '#a02c20', steps: { x0: 142, x1: 178, n: 4, rise: 0.17, tread: 0.32 } },
  { name: null, x0: 196, x1: 232, color: '#f4f1ea' },
  { name: null, x0: 244, x1: 266, color: '#f4f1ea' },
  { name: 'Miami Plage', x0: 266, x1: 298, color: '#1e88c8', signBg: '#ffffff', signFg: '#1e88c8' },
  { name: 'La Note Bleue', x0: 298, x1: 330, color: '#1f4fa3', signBg: '#1f4fa3', signFg: '#ffffff' },
  { name: null, x0: 350, x1: 385, color: '#f4f1ea' },
  { name: 'Le Neptune', x0: 385, x1: 415, color: '#0f9d8a', signBg: '#ffffff', signFg: '#0b7366' },
  { name: null, x0: 415, x1: 466, color: '#f4f1ea' },
  { name: null, x0: 478, x1: 513, color: '#f4f1ea' },
  { name: 'La Spiaggia', x0: 513, x1: 545, color: '#f2c230', signBg: '#f2c230', signFg: '#1d3a5a', trampoline: true },
];
// Commerces dans les « cellules » de la promenade inférieure, creusées dans le mur rose (côté ouest surtout)
export const shops = [
  { name: 'Glacier Mullot', x: 212, color: '#f3c6cf', fg: '#5a2a35' },
  { name: 'La Licorne', x: 272, color: '#ffffff', fg: '#7a3c8c' },
  { name: 'Le Palais du Maillot', x: 292, color: '#e9f3fb', fg: '#1f4fa3' },
  { name: 'Larvotto Gym Center', x: 352, color: '#222222', fg: '#f2c230' },
  { name: 'École Bleue', x: 455, color: '#1e88c8', fg: '#ffffff' },
];
// Kiosques du niveau haut
export const kiosks = [
  { name: 'Presse', x: 455, z: 34.4, w: 4, d: 3, color: '#dfe8f0' },
];
// Fontaine murale au bout est de l'esplanade
// La fontaine de Guy Lartigue (1970) : bassin de 17 m au bout est de la promenade, tiges et vasques de bronze
export const wallFountain = { x: 572, z0: 9.5, z1: 25.5 };
// Manège (fermé) sur la promenade haute
export const carousel = { x: 150, z: 33 };

// Sculptures et fontaines (promenade haute)
export const sculptures = [
  { kind: 'car', x: 200, z: 31 },
  { kind: 'abstract', x: 400, z: 31 },
  { kind: 'abstract', x: 15, z: 33 },
];

// Points de départ (menu « Aller à »)
export const spawns = [
  { name: 'Les 4 marches (Rose des Vents)', p: [160, Y_LOW, 14], h: Math.PI },
  { name: 'Le hubba du mur rose', p: [255.5, Y_UP, 23.4], h: -Math.PI / 2 },
  { name: 'L\'esplanade (vue vers l\'est)', p: [215, Y_LOW, 18], h: Math.PI / 2 },
  { name: 'La fontaine de Lartigue', p: [530, Y_LOW, 17], h: Math.PI / 2 },
  { name: 'Promenade haute', p: [270, Y_UP, 31], h: Math.PI / 2 },
  { name: 'Parvis du Grimaldi Forum', p: [20, Y_UP, 36], h: Math.PI / 2 },
  { name: 'Jardin japonais', p: [-132, Y_UP, 26], h: Math.PI / 2 },
  { name: 'Plage du Larvotto', p: [300, Y_BEACH + 0.3, -14], h: Math.PI / 2 },
  { name: 'Digue centrale (drapeaux)', p: [342, Y_BEACH + 0.3, -4], h: Math.PI },
  { name: 'Terrasse du Méridien', p: [610, Y_BEACH, -3], h: Math.PI / 2 },
];

export function zoneName(x, y, z) {
  if (x < -95 && y > 5) return 'Jardin japonais';
  if (x < 110) return 'Grimaldi Forum';
  if (x > 598) return 'Le Méridien Beach Plaza';
  if (z > 40 && y > 5) return 'Avenue Princesse Grace';
  if (y > Y_UP - 0.6 && z > 25.9) return 'Promenade haute';
  if (stairs.some((s) => Math.abs(x - (s.top - s.dir * 3)) < 9) && z > 21 && z < 26.5) return 'Le hubba du mur rose';
  if (x > 136 && x < 194 && z < 8.2 && z > -4) return 'Les 4 marches · La Rose des Vents';
  if (x > 560 && x < 580 && y > Y_LOW - 0.5) return 'Fontaine de Lartigue';
  if (y > Y_LOW - 0.8 && z > 7.5) return 'Esplanade en marbre';
  if (x > 338 && x < 346 && z < 0) return 'Digue centrale';
  if (x > 112 && x < 132 || x > 578 && x < 598) return 'Digue';
  return 'Plage du Larvotto';
}
