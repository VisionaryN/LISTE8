# Larvotto '19 — jeu de skate

Jeu de skate en 3D (Three.js / WebGL) sur la map du Larvotto, à Monaco, tel qu'il était avant les travaux d'octobre 2019, du Grimaldi Forum au Méridien Beach Plaza.
Il se joue dans le navigateur, sur ordinateur (réglage Ultra) et sur téléphone (réglage Léger, contrôles tactiles).

## Lancer
```
npm install
npm run build          # produit dist/index.html + dist/game.js (+ morceaux chargés à la demande)
cd dist && python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Fichiers
- `src/mapdata.js` : **la map** (dalles, escaliers, rampes, restaurants, kiosques, sculptures, points de départ). C'est ce fichier qu'on corrige pour coller aux photos.
- `src/world.js` : construction 3D, collisions (BVH), rails grindables.
- `src/player.js` : skateur, physique, tricks (ollie, kickflip, heelflip, shove-it, 360 flip, varial), grinds, manuals, chutes, combos.
- `src/input.js` : clavier, souris (geste « flick »), manette (stick droit), tactile (joystick + glisser).
- `src/osm_buildings.json` : les **vrais immeubles** (299 empreintes OpenStreetMap entre le Grimaldi Forum et le Méridien, hauteurs OSM ou estimées : Le Formentor, L'Estoril, Le Bahia, Palais de la Plage, Château Périgord, L'Annonciade, Tour Odéon…), ré-alignés sur l'avenue Princesse Grace.
- `src/textures.js` : textures procédurales (dalles, esplanade, mur rose, façades monégasques à balcons filants / Belle Époque / loggias, vitrines, mer).
- `assets/` : ciel HDRI photographique et textures photo PBR (sable, roche, teck, écorce de pin, enduit).
- `src/crowd.js` : **passants** (Recast/Detour) : navmesh calculé au lancement sur le décor, foule qui se promène et contourne le skateur.
- `src/audio.js` : sons procéduraux.
- `src/main.js` : rendu, réglages PC / téléphone, ciel, mer, post-traitement, caméra, interface.

## Orientation
Le repère des données (x vers le nord-est, z vers l'intérieur) est un repère miroir : l'image du jeu est retournée horizontalement (`index.html`), la direction est inversée (`input.js`) et les textes écrits à l'envers (`textures.js`). Face à la mer, le Grimaldi Forum est à droite et le Méridien à gauche, comme en vrai.

## Crédits
- Empreintes des immeubles : © les contributeurs d'OpenStreetMap, sous licence ODbL (openstreetmap.org/copyright).
- Ciel HDRI « Kloofendal 48d Partly Cloudy (Pure Sky) » et textures (sand_01, rock_face, wood_planks, pine_bark, painted_plaster_wall) : Poly Haven, licence CC0.
- Navigation des passants : recastnavigation (Mikko Mononen et contributeurs, licence zlib) via recast-navigation-js (Isaac Mason, MIT).
- Allègement des maillages : meshoptimizer (Arseny Kapoulkine, MIT).

## Limites actuelles
- Positions des restaurants approximatives ; hauteurs de certains immeubles estimées quand OSM ne les donne pas (voir `../larvotto_avant_renovation/PERIMETRE_ET_RESTAURANTS.md`).
- Rendu WebGL temps réel (navigateur) : pour un rendu photoréaliste, la map (`mapdata.js`) peut servir de plan pour une version Unreal Engine 5 avec de vrais modèles 3D.
