# Larvotto '19 — jeu de skate

Jeu de skate en 3D (Three.js / WebGL) sur la map du Larvotto, à Monaco, tel qu'il était avant les travaux d'octobre 2019, du Grimaldi Forum au Méridien Beach Plaza.
Il se joue dans le navigateur, sur ordinateur (réglage Ultra) et sur téléphone (réglage Léger, contrôles tactiles).

## Lancer
```
npm install
npm run build          # produit dist/index.html + dist/game.js
cd dist && python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Fichiers
- `src/mapdata.js` : **la map** (dalles, escaliers, rampes, restaurants, kiosques, sculptures, points de départ). C'est ce fichier qu'on corrige pour coller aux photos.
- `src/world.js` : construction 3D, collisions (BVH), rails grindables.
- `src/player.js` : skateur, physique, tricks (ollie, kickflip, heelflip, shove-it, 360 flip, varial), grinds, manuals, chutes, combos.
- `src/input.js` : clavier, souris (geste « flick »), manette (stick droit), tactile (joystick + glisser).
- `src/textures.js` : textures procédurales (sable, dalles, béton, façades, palmiers, mer).
- `src/audio.js` : sons procéduraux.
- `src/main.js` : rendu, réglages PC / téléphone, ciel, mer, post-traitement, caméra, interface.

## Limites actuelles
- Positions des restaurants et des bâtiments approximatives (voir `../larvotto_avant_renovation/PERIMETRE_ET_RESTAURANTS.md`).
- Graphismes procéduraux : pour un rendu photoréaliste, la map (`mapdata.js`) peut servir de plan pour une version Unreal Engine 5 avec de vrais modèles 3D.
