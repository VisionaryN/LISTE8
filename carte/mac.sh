#!/bin/zsh
# Construit la scène et rend des images sur un Mac avec Blender (carte graphique Metal).
#   ./mac.sh construire            -> sortie/larvotto.blend
#   ./mac.sh rendre fontaine 1280 64   -> sortie/fontaine.png
#   PLANS=large,fontaine LARGEUR=1280 SPP=64 ./mac.sh fontaine   -> vues détaillées de la première scène
# BLENDER=/chemin/vers/Blender si l'application n'est pas à l'endroit habituel.
set -e; cd "$(dirname "$0")"; mkdir -p sortie; B="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"; [ -x "$B" ] || { echo "Blender introuvable : BLENDER=... ./mac.sh"; exit 1; }
if [ ! -d sortie/libs ]; then V=$("$B" -b --python-expr 'import sys;print("PYV",sys.version_info[0],sys.version_info[1],sep=" ")' | awk '/PYV/{print $2"."$3}'); uv pip install --python-version "$V" --only-binary :all: --target sortie/libs shapely scipy pillow; fi
export PYTHONPATH="$PWD/sortie/libs"
L() { "$B" -b --factory-startup --python-use-system-env --python-exit-code 1 --python lance.py -- "$@"; }
if [ ! -f sortie/jour.exr ]; then [ -f sortie/ciel.exr ] || curl -L -A map-tool/1.0 -o sortie/ciel.exr https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/kloofendal_48d_partly_cloudy_puresky_4k.exr; L ciel.py sortie/ciel.exr sortie/jour.exr; fi
case "$1" in
  construire) L construire.py sortie/larvotto.blend ;;
  rendre) CIEL="$PWD/sortie/jour.exr" GPU=METAL FORMAT="${FORMAT:-2.35}" L rendre.py sortie/larvotto.blend "sortie/${2//[^a-zA-Z0-9_]/_}.png" "$2" "${3:-1280}" "${4:-64}" ;;
  fontaine) CIEL="$PWD/sortie/jour.exr" L rendre_fontaine.py sortie/larvotto.blend ;;
  *) echo "construire | rendre VUE [largeur] [échantillons]" ;;
esac
