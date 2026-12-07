// Données de la map : le Larvotto (Monaco) tel qu'il était avant les travaux d'octobre 2019.
// Unités : mètres. Axe x : du Grimaldi Forum (sud-ouest) vers le Méridien (nord-est).
// Axe z : positif vers l'intérieur des terres (avenue Princesse Grace), négatif vers la mer. y : hauteur.
// Les positions sont approximatives : à corriger avec les photos et le plan de 2019.

export const Y_UP = 7.15;   // niveau haut : promenade le long de l'avenue Princesse Grace
export const Y_LOW = 4.15;  // niveau du milieu : la grande esplanade (le spot), 3 m sous la promenade haute
export const Y_BEACH = 1.2; // niveau bas : plage, terrasses des restaurants
export const WATER = 0.15;
export const ESP = { x0: 110, x1: 566, z0: 8, z1: 26 }; // esplanade
export const WALL_Z = 26;   // mur de soutènement en pierre rose (esplanade ↔ promenade haute)
export const SEA_Z = 8;     // muret côté plage avec main courante

// Plage : une seule grande anse en croissant entre les deux digues, plus la plage du Méridien
export const coves = [
  { x0: 132, x1: 578, shoreMid: -20, shoreEnd: -40, back: 8 },
  { x0: 598, x1: 700, shoreMid: -20, shoreEnd: -26, back: -8 },
];

// Dalles praticables : [x0, x1, z0, z1, y, matériau]
export const slabs = [
  [-70, 598, 26, 40, Y_UP, 'pavers'],          // promenade haute
  [-70, 55, 24, 26, Y_UP, 'pavers'],           // parvis du Grimaldi Forum (raccord)
  [55, 110, -5, 26, Y_UP, 'pavers'],           // plateau du jardin japonais
  [-150, 780, 40, 54, Y_UP - 0.15, 'asphalt'], // avenue Princesse Grace
  [-150, 780, 54, 61, Y_UP, 'concrete'],       // trottoir côté immeubles
  [598, 780, 26, 40, Y_UP, 'concrete'],        // trottoir devant le Méridien
  [110, 578, 8, 26, Y_LOW, 'esplanade'],       // la grande esplanade en pierre polie
  [112, 132, -55, 8, Y_BEACH, 'concrete'],     // digue sud
  [578, 598, -55, 2, Y_BEACH, 'concrete'],     // digue nord
  [598, 700, -8, 2, Y_BEACH, 'wood'],          // terrasse du Méridien
];

// Têtes de digues arrondies : [x, z, rayon]
export const jettyHeads = [[122, -55, 10], [588, -55, 10]];
// Brise-lames au large (rochers) : [x0, x1, z]
export const breakwaters = [[150, 330, -110], [370, 560, -110], [610, 690, -60]];

// Escaliers le long du mur rose (montée vers la promenade haute). top = x du haut, dir = sens de la descente.
// Leur joue côté mer est coiffée d'une margelle blanche en pente : les hubbas.
export const stairs = [{ top: 250, dir: -1 }, { top: 318, dir: 1 }, { top: 430, dir: -1 }, { top: 505, dir: 1 }];
export const ramps = [{ top: 113, dir: 1, len: 24 }, { top: 560, dir: -1, len: 22 }];
// Escaliers perpendiculaires qui descendent de l'esplanade à la plage
export const beachStairs = [{ x0: 236, x1: 240 }, { x0: 344, x1: 348 }, { x0: 470, x1: 474 }];

// Restaurants de plage, sous l'esplanade (toit = terrasse au niveau de l'esplanade). Positions à confirmer.
export const restaurants = [
  // La Rose des Vents, au bout ouest (côté Grimaldi Forum) : on y descend par les fameuses 4 marches.
  { name: 'La Rose des Vents', x0: 140, x1: 192, color: '#c0392b', signBg: '#fff7ee', signFg: '#a02c20', steps: { x0: 142, x1: 178, n: 4, rise: 0.17, tread: 0.32 } },
  { name: 'Miami Plage', x0: 268, x1: 298, color: '#1e88c8', signBg: '#ffffff', signFg: '#1e88c8' },
  { name: 'La Note Bleue', x0: 385, x1: 415, color: '#1f4fa3', signBg: '#1f4fa3', signFg: '#ffffff' },
  { name: 'Le Neptune', x0: 513, x1: 543, color: '#0f9d8a', signBg: '#ffffff', signFg: '#0b7366' },
];
// Kiosques du niveau haut
export const kiosks = [
  { name: 'Glacier Mullot', x: 372, z: 34.4, w: 5, d: 3, color: '#f3c6cf' },
  { name: 'Presse', x: 455, z: 34.4, w: 4, d: 3, color: '#dfe8f0' },
];
// Fontaine murale au bout est de l'esplanade
export const wallFountain = { x: 572, z0: 11, z1: 24 };

// Sculptures et fontaines (promenade haute)
export const sculptures = [
  { kind: 'car', x: 200, z: 31 },
  { kind: 'fountain', x: 290, z: 33 },
  { kind: 'abstract', x: 400, z: 31 },
  { kind: 'abstract', x: 15, z: 33 },
];

// Points de départ (menu « Aller à »)
export const spawns = [
  { name: 'Les 4 marches (Rose des Vents)', p: [160, Y_LOW, 14], h: Math.PI },
  { name: 'Le hubba du mur rose', p: [255.5, Y_UP, 23.4], h: -Math.PI / 2 },
  { name: 'L\'esplanade (vue vers l\'est)', p: [215, Y_LOW, 18], h: Math.PI / 2 },
  { name: 'La fontaine du bout', p: [530, Y_LOW, 17], h: Math.PI / 2 },
  { name: 'Promenade haute', p: [270, Y_UP, 31], h: Math.PI / 2 },
  { name: 'Parvis du Grimaldi Forum', p: [0, Y_UP, 33], h: Math.PI / 2 },
  { name: 'Jardin japonais', p: [82, Y_UP, 20], h: Math.PI / 2 },
  { name: 'Plage du Larvotto', p: [350, Y_BEACH + 0.3, -6], h: Math.PI / 2 },
  { name: 'Terrasse du Méridien', p: [610, Y_BEACH, -3], h: Math.PI / 2 },
];

export function zoneName(x, y, z) {
  if (x < 50) return 'Grimaldi Forum';
  if (x < 112 && y > 5) return 'Jardin japonais';
  if (x > 598) return 'Le Méridien Beach Plaza';
  if (z > 40 && y > 5) return 'Avenue Princesse Grace';
  if (y > Y_UP - 0.6 && z > 25.9) return 'Promenade haute';
  if (stairs.some((s) => Math.abs(x - (s.top - s.dir * 3)) < 9) && z > 21 && z < 26.5) return 'Le hubba du mur rose';
  if (x > 136 && x < 194 && z < 8.2 && z > -4) return 'Les 4 marches · La Rose des Vents';
  if (x > 560 && x < 580 && y > Y_LOW - 0.5) return 'La fontaine du Larvotto';
  if (y > Y_LOW - 0.8 && z > 7.5) return 'Esplanade en marbre';
  if (x > 112 && x < 132 || x > 578 && x < 598) return 'Digue';
  return 'Plage du Larvotto';
}
