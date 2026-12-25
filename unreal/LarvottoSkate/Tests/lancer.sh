#!/bin/bash
# Teste la physique sans Unreal : ./lancer.sh   (python3 + numpy, g++)
cd "$(dirname "$0")" && ${PY:-python3} maillage.py ../Geometrie collision.bin && python3 -c "
import json
for r in json.load(open('../Content/Larvotto_Donnees/rails.json')): print(dict(ledge=0,rail=1,hubba=2)[r['t']], len(r['p']), *[v for p in r['p'] for v in p])" > rails.txt && g++ -O2 -std=c++17 -Wall test_skate.cpp -o test_skate && time ./test_skate collision.bin rails.txt $1
