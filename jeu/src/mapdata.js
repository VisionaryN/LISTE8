// Données de la map : le Larvotto (Monaco) tel qu'il était avant les travaux d'octobre 2019.
// Unités : mètres. Axe x : du Grimaldi Forum (sud-ouest) vers le Méridien (nord-est).
// Axe z : positif vers l'intérieur des terres (avenue Princesse Grace), négatif vers la mer. y : hauteur.
// Les positions sont approximatives : à corriger avec les photos et le plan de 2019.

export const Y_UP = 7.15;   // niveau haut : promenade le long de l'avenue Princesse Grace
export const Y_LOW = 1.6;   // niveau bas : promenade du Larvotto, au bord de la plage
export const WATER = 0.15;

// Anses de sable (entre les digues)
export const coves = [
  { x0: 132, x1: 335, shoreMid: -9, shoreEnd: -26, back: 12 },   // anse sud
  { x0: 355, x1: 563, shoreMid: -9, shoreEnd: -26, back: 12 },   // anse nord
  { x0: 583, x1: 700, shoreMid: -20, shoreEnd: -26, back: -8 },  // plage du Méridien
];

// Dalles praticables : [x0, x1, z0, z1, y, matériau]
export const slabs = [
  [-70, 598, 26, 40, Y_UP, 'pavers'],        // promenade haute
  [-70, 55, 24, 26, Y_UP, 'pavers'],         // parvis du Grimaldi Forum (raccord)
  [55, 110, -5, 26, Y_UP, 'pavers'],         // plateau du jardin japonais
  [-150, 780, 40, 54, Y_UP - 0.15, 'asphalt'], // avenue Princesse Grace
  [-150, 780, 54, 61, Y_UP, 'concrete'],     // trottoir côté immeubles
  [598, 780, 26, 40, Y_UP, 'concrete'],      // trottoir devant le Méridien
  [110, 236, 12, 26, Y_LOW, 'marble'],       // esplanade en marbre (spot de skate, bout ouest)
  [236, 585, 12, 26, Y_LOW, 'pavers'],       // promenade basse du Larvotto
  [112, 132, -55, 12, Y_LOW, 'concrete'],    // digue sud
  [563, 583, -55, 12, Y_LOW, 'concrete'],    // digue nord
  [335, 355, -70, 12, Y_LOW, 'concrete'],    // digue centrale
  [585, 700, -8, 2, Y_LOW, 'wood'],          // terrasse du Méridien
];

// Têtes de digues arrondies : [x, z, rayon]
export const jettyHeads = [[345, -70, 11], [122, -55, 10], [573, -55, 10]];

// Brise-lames au large (rochers) : [x0, x1, z]
export const breakwaters = [[150, 320, -100], [370, 545, -100], [600, 690, -60]];

// Escaliers entre les deux niveaux (descente le long de x) : top = x du haut, dir = sens de descente
export const stairs = [
  { top: 140, dir: 1 }, { top: 330, dir: -1 }, { top: 360, dir: 1 }, { top: 545, dir: -1 },
];
// Rampes d'accès (pente douce, idéales pour prendre de la vitesse)
export const ramps = [{ top: 200, dir: 1, len: 30 }, { top: 500, dir: -1, len: 30 }];

// Restaurants de plage (niveau bas). Positions à confirmer.
export const restaurants = [
  // La Rose des Vents était au bout ouest de la plage (côté Grimaldi Forum) : on y descend par les fameuses 4 marches en marbre.
  { name: 'La Rose des Vents', x0: 140, x1: 192, color: '#c0392b', signBg: '#fff7ee', signFg: '#a02c20', steps: { x0: 142, x1: 178, n: 4, rise: 0.17, tread: 0.32 } },
  { name: 'Miami Plage', x0: 268, x1: 298, color: '#1e88c8', signBg: '#ffffff', signFg: '#1e88c8' },
  { name: 'La Note Bleue', x0: 385, x1: 415, color: '#1f4fa3', signBg: '#1f4fa3', signFg: '#ffffff' },
  { name: 'Le Neptune', x0: 513, x1: 543, color: '#0f9d8a', signBg: '#ffffff', signFg: '#0b7366' },
];
// Kiosques du niveau haut
export const kiosks = [
  { name: 'Glacier Mullot', x: 353, z: 34.4, w: 5, d: 3, color: '#f3c6cf' },
];

// Sculptures et fontaines (promenade haute)
export const sculptures = [
  { kind: 'car', x: 240, z: 31 },
  { kind: 'fountain', x: 300, z: 32 },
  { kind: 'abstract', x: 430, z: 31 },
  { kind: 'abstract', x: 15, z: 33 },
];

// Points de départ (menu « Aller à »)
export const spawns = [
  { name: 'Parvis du Grimaldi Forum', p: [0, Y_UP, 33], h: Math.PI / 2 },
  { name: 'Jardin japonais', p: [82, Y_UP, 20], h: Math.PI / 2 },
  { name: 'Les 4 marches (Rose des Vents)', p: [160, Y_LOW, 19], h: Math.PI },
  { name: 'Escalier central', p: [338, Y_UP, 31], h: Math.PI / 2 },
  { name: 'Digue centrale', p: [345, Y_LOW, 5], h: Math.PI },
  { name: 'Promenade basse', p: [250, Y_LOW, 18], h: Math.PI / 2 },
  { name: 'Terrasse du Méridien', p: [600, Y_LOW, -3], h: Math.PI / 2 },
];

export function zoneName(x, y, z) {
  if (x < 50) return 'Grimaldi Forum';
  if (x < 112 && y > 5) return 'Jardin japonais';
  if (x > 585) return 'Le Méridien Beach Plaza';
  if (z > 40 && y > 5) return 'Avenue Princesse Grace';
  if (y > 5) return 'Promenade haute';
  if (x > 335 && x < 355 && z < 12) return 'Digue centrale';
  if (x > 136 && x < 194 && z < 12.1 && z > -6) return 'Les 4 marches · La Rose des Vents';
  if (x < 236 && z < 26 && y < 3) return 'Esplanade en marbre';
  if (z < 12) return x < 345 ? 'Plage du Larvotto, anse sud' : 'Plage du Larvotto, anse nord';
  return 'Promenade du Larvotto';
}
