# Acide · VN.8 pour la M-VAVE FM-1

Le tool Acide en firmware pour la FM-1, avec l'écran dans la DA VN.8 : fond blanc, Poppins, filets fins, encre.

Le firmware contient :

- une ligne acid façon 303 ;
- une basse ;
- kick, clap, charleston fermé et ouvert ;
- 16 pas et 4 patterns ;
- des gestes live ;
- le mode Jeu : le clavier transpose la boucle dans la gamme.

Chaque bouton, touche ou molette s'explique en bas de l'écran quand on le touche.

![écran](acide/docs/ecran.png)

## Installer

Il faut un ordinateur avec Chrome ou Edge et un câble USB-C de données.

1. Branche la FM-1 à l'ordinateur et allume-la.
2. Ouvre `firmware/installer.html` dans Chrome ou Edge.
3. Clique sur Installer et autorise l'accès MIDI.
4. Ne débranche pas tant que la page n'a pas dit que c'est fini.

Le fichier du firmware est `firmware/acide-1.0.fwsc`.

Sans la page, avec Python (`pip install mido python-rtmidi`) :

```
python3 base/tools/fm1_install.py firmware/acide-1.0.fwsc
```

**Revenir au firmware d'origine :**

- en bas de la page d'installation, section « Back to the stock firmware » ;
- ou avec M-UPGRADE, l'outil officiel M-VAVE (m-vave.com, Downloads).

**Attention :** ce firmware est non officiel et n'a pas encore été essayé sur une vraie FM-1, seulement au simulateur. Une installation coupée en plein milieu peut bloquer la machine. On la récupère ensuite avec le mode MIDI de m-bootloader, la page d'installation ou M-UPGRADE.

## Les commandes

| Commande | Ce que ça fait |
|---|---|
| PLAY | Lecture / arrêt |
| SEQ | Change de mode. Pas : les 16 touches blanches sont les 16 pas. Jeu : une touche blanche maintenue transpose la boucle dans la gamme, et le Fa du milieu rejoue l'original. |
| FX · SEL · ENV · LFO | Patterns A · B · C · D : la boucle, le sommet, le break, l'intro. Un pattern maintenu puis un autre pressé copie le premier dans le second. |
| SELECT | Tempo |
| ALGO | Choix de la piste : Acide, Basse, Kick, Clap, Hat, Open |
| PRESET | Une ligne ou un rythme de la bibliothèque. Sur la page GLO : un morceau (Départ, Pfandfrei, Goutte). |
| K1 – K4 | Le son de la piste. EDIT passe à la page suivante. |
| GLO | Page globale : swing, pompe, retours d'écho, gamme, tonique, temps d'écho |
| HOME | Coupe le son de la piste (muet) |
| SAVE | Garde le morceau en mémoire |
| REC / ARP | Avec un pas maintenu : accent / glissé. Sinon : Variation / Inventer une mélodie. |
| OCT- / OCT+ | Avec un pas maintenu : sa note. En mode Jeu : l'octave du clavier. Sinon : la tonique. |
| Touches noires | Les gestes : Doubler, Écho, Coupure, Roulement, Montée, Sous l'eau, Solo basse, Ouvre, Boucle, Variation, Inventer |

## Compiler

Le code est dans `acide/app.c`. La base de la plateforme, `base/`, est [fm1-base](https://github.com/charlesvestal/fm1-base) (MPL-2.0), incluse en sous-module.

```
git submodule update --init --recursive
cd base
python3 tools/build.py ../acide --host                   # simulateur, sans machine
python3 tools/build.py ../acide --release 1.0            # firmware, avec la chaîne JieLi
```

La police est Poppins (SIL OFL 1.1, `fonts/`). `tools/gen_poppins.py` la convertit pour l'écran.
