# Reprendre la map du Larvotto sur le Mac

La map (emprises, altitudes, immeubles, esplanade, hubbas, marches, digues) est mesurée sur les données IGN, OpenStreetMap et les photos aériennes 2012/2017. **Elle se garde.** Le rendu et les personnages sont à refaire avec Blender et la carte graphique.

    cd carte
    BLENDER="/chemin/vers/Blender" ./mac.sh construire
    BLENDER="/chemin/vers/Blender" ./mac.sh rendre fontaine 1280 64

`mac.sh` a été écrit dans le cloud : il n'a pas encore tourné sur un Mac.

## Ce qui est refusé aujourd'hui
- Les personnages (`corps.py`) : silhouettes gonflées, vêtements mous, allure de jouet. Ne pas les retoucher : les remplacer par de vrais vêtements modélisés, avec cheveux et vraies poses de marche.
- La posture du skateur : genoux, bras et épaules trop symétriques. Il faut une vraie attitude de skate.
- Le côté « maquette » de près : murs et sols trop propres, arêtes trop vives, voitures sans détail.

## Niveau visé
- Plein jour, ciel bleu, un peu de nuages blancs. Fidèle au vrai lieu.
- Tout en vraie géométrie : pas de photo en fond, pas d'image générée par IA.
- Arbres en vraies feuilles, façades avec leurs vrais détails (joints, garde-corps, stores, huisseries).
- D'abord des images fixes validées, scène par scène. Ensuite seulement la vidéo, puis le jeu.

## Ordre de travail
1. L'esplanade et la fontaine, avec un skateur sur le banc.
2. Le mur en pierre rose et ses hubbas.
3. Les 4 marches de la rose des vents.
4. La plage et ses établissements.
5. L'avenue Princesse Grace.

## Scène 1 : esplanade et fontaine (images en attente de validation)
- `./mac.sh fontaine` : applique `scene_fontaine.py` sur la scène construite, puis rend (`PLANS`, `LARGEUR`, `SPP`, `SORTIE`).
- `pins.py` : pins parasols en vraies aiguilles. `planche.py` : planche de skate détaillée.
- Les personnages ne sont pas dans le dépôt : la variable `PERSOS` pointe vers un script gardé en local.

## Repères
- Axes en mètres : x vers l'est, y vers le nord, z = altitude. Origine 43,7470 N / 7,4340 E.
- `trace.py` : tracé du lieu, seule source à modifier. `construire.py` : fabrique la scène. `rendre.py` : vues et lumière.
- Photos d'époque : `../larvotto_avant_renovation/`.
- Jouabilité façon Skate : `../unreal/LarvottoSkate/Source/LarvottoSkate/Coeur/Skate.h`, testée avec `Tests/lancer.sh`. Le projet Unreal lui-même n'est pas terminé.
- Modèles, textures et ciels Poly Haven : CC0. Données IGN : Licence Ouverte. OpenStreetMap : ODbL.
