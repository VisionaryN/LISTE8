"""Table unique des matières, partagée par Blender et Unreal (exportée dans donnees/matieres.json).
tex : préfixe de textures/ ; tuile : taille du motif (m) ; c : teinte (sRGB 0-255, multipliée) ; r : rugosité ; m : métal ; a : opacité ; masque : carte avec transparence"""
def h(s): return [int(s[i:i + 2], 16) for i in (0, 2, 4)]
MATS = {
    # sols
    'esplanade': dict(tex='esplanade', tuile=8, c=h('fff8ee'), r=.5), 'pierre_claire': dict(tex='esplanade', tuile=8, c=h('fff2df'), r=.6), 'pierre_sombre': dict(c=h('6d6761'), r=.55),
    'marche': dict(tex='beton', tuile=3, c=h('c9c0b2'), k=2.2, r=.6), 'brique': dict(tex='brique', tuile=2, c=h('ffffff'), r=.85), 'dalle_basse': dict(tex='dalle_basse', tuile=4, c=h('ffffff'), r=.8),
    'dallage': dict(tex='dalle_basse', tuile=4, c=h('e8e0d2'), r=.8),
    'sable': dict(tex='sable', tuile=3, c=h('cdb79a'), k=1.9, r=.95), 'sable_clair': dict(tex='sable', tuile=3, c=h('e2d6c2'), k=2.6, r=.95), 'asphalte': dict(tex='asphalte', tuile=4, c=h('57585a'), k=1.6, r=.9),
    'marquage': dict(c=h('e6e6e0'), r=.7), 'herbe': dict(tex='herbe', tuile=3, c=h('6f8a45'), k=.8, r=.95), 'bordure': dict(tex='beton', tuile=3, c=h('bdb6aa'), k=2.4, r=.8),
    'ortho': dict(c=h('ffffff'), k=.8, ortho='ortho_2012_proche', r=.92), 'ortho_loin': dict(c=h('ffffff'), k=.62, ortho='ortho_2012_large', r=.95), 'fond': dict(tex='sable', tuile=6, c=h('a9ad8f'), k=1.2, r=1),
    # murs et béton
    'mur_rose': dict(tex='mur_rose', tuile=4, c=h('ffffff'), r=.88), 'beton_clair': dict(tex='beton', tuile=3, c=h('d3c9b8'), k=2.9, r=.7), 'beton': dict(tex='beton', tuile=3, c=h('b3aa9b'), k=2.0, r=.8),
    'enduit_creme': dict(tex='enduit', tuile=3, c=h('f6e3bd'), r=.85), 'enduit_saumon': dict(tex='enduit', tuile=3, c=h('e8b98a'), r=.85), 'enduit_blanc': dict(tex='enduit', tuile=3, c=h('f7f4ec'), r=.8),
    'cuivre_oxyde': dict(c=h('9a8a5c'), r=.6, m=.4), 'bronze': dict(c=h('54493a'), r=.45, m=.8), 'eau_bassin': dict(c=h('7fa79b'), r=.05, a=.75),
    # métal, bois, toiles
    'inox': dict(c=h('c9ccce'), r=.25, m=1), 'metal_blanc': dict(c=h('eeeeea'), r=.4), 'metal_vert': dict(c=h('1f5a44'), r=.5), 'metal_sombre': dict(c=h('33363a'), r=.5, m=.5), 'metal_rouge': dict(c=h('b5281f'), r=.4),
    'bois': dict(tex='bois', tuile=2, c=h('a98560'), k=1.3, r=.7), 'bois_sombre': dict(tex='bois', tuile=2, c=h('4a2c24'), k=.8, r=.6), 'corde': dict(c=h('ece8dc'), r=.9),
    'toile_blanc': dict(c=h('f4f2ec'), r=.8), 'toile_creme': dict(c=h('f1e4c0'), r=.8), 'toile_rouge': dict(c=h('b8232b'), r=.8), 'toile_orange': dict(c=h('d8653a'), r=.8), 'toile_jaune': dict(c=h('e8c04a'), r=.8),
    'toile_rose': dict(c=h('d98a8a'), r=.8), 'toile_paille': dict(c=h('b99a63'), r=.95), 'toile_bleu': dict(c=h('2f66a8'), r=.8), 'toit_gris': dict(c=h('77787a'), r=.9), 'enseigne': dict(c=h('8f2020'), r=.5), 'enseigne_bleu': dict(c=h('1d3f86'), r=.5),
    # immeubles
    'im_blanc': dict(tex='enduit', tuile=4, c=h('f3f0e8'), r=.85), 'im_creme': dict(tex='enduit', tuile=4, c=h('efdfbf'), r=.85), 'im_ocre': dict(tex='enduit', tuile=4, c=h('dcb67c'), r=.85), 'im_jaune': dict(tex='enduit', tuile=4, c=h('d9bd85'), r=.85),
    'im_bahia': dict(tex='enduit', tuile=4, c=h('7d6250'), r=.88), 'im_beige': dict(tex='enduit', tuile=4, c=h('e6dac2'), r=.85),
    'im_rose': dict(tex='enduit', tuile=4, c=h('e2b698'), r=.85), 'im_gris': dict(tex='enduit', tuile=4, c=h('c9c0b1'), r=.85), 'im_brun': dict(tex='enduit', tuile=4, c=h('9a6c58'), r=.85), 'im_sombre': dict(tex='enduit', tuile=4, c=h('6f6a64'), r=.8),
    'vitre': dict(c=h('28353f'), r=.08, spec=1), 'vitre_rideau': dict(c=h('8f8a7c'), r=.25), 'vitre_bleue': dict(c=h('4f86b8'), r=.06, spec=1, m=.4), 'cadre': dict(c=h('e9e7e1'), r=.5), 'garde_corps': dict(c=h('b9bbb8'), r=.35, m=.3),
    'verriere': dict(c=h('9cc9cf'), r=.05, a=.62, spec=1), 'gf_vert': dict(c=h('9cc3a4'), r=.45), 'gf_toit': dict(c=h('8d9290'), r=.8), 'toit_tuile': dict(c=h('c07a55'), r=.9), 'toit_plat': dict(c=h('b9b2a6'), r=.95),
    'fac_blanc': dict(tex='facade_blanc', tuile=12, c=h('ffffff'), r=.7), 'fac_ocre': dict(tex='facade_ocre', tuile=12, c=h('ffffff'), r=.7), 'fac_rose': dict(tex='facade_rose', tuile=12, c=h('ffffff'), r=.7), 'fac_gris': dict(tex='facade_gris', tuile=12, c=h('ffffff'), r=.7),
    # nature
    'roche': dict(tex='roche', tuile=3, c=h('c2b6a2'), k=1.7, r=.95), 'ecorce': dict(tex='ecorce', tuile=1.5, c=h('7d6450'), k=1.3, r=.95), 'tronc_palmier': dict(tex='tronc_palmier', tuile=1, c=h('85715c'), k=1.8, r=.95),
    'aiguilles': dict(masque='aiguilles', k=2.0, c=h('ffffff'), r=.8), 'feuilles': dict(masque='feuilles', k=1.5, c=h('ffffff'), r=.75), 'palme': dict(masque='palme', c=h('ffffff'), r=.65), 'haie': dict(c=h('2c3d1e'), r=.95), 'terre': dict(c=h('5a4634'), r=.95),
    # commerces, rue, plage
    'toile_vert_pale': dict(c=h('c9d3a4'), r=.85), 'toile_vert': dict(c=h('2c5a44'), r=.85), 'toile_rayee': dict(c=h('e8a27a'), r=.85), 'tapis_rouge': dict(c=h('8e3a31'), r=1), 'carton': dict(c=h('e7dcc6'), r=.9), 'paille': dict(tex='paille', tuile=1.5, c=h('ffffff'), r=1), 'galet': dict(c=h('e6e2d8'), r=.7), 'cire': dict(c=h('5d554b'), r=.35),
    'neon': dict(c=h('fff1cf'), r=.4, e=2.5), 'feu_rouge': dict(c=h('a3161a'), r=.2, e=.4), 'phare': dict(c=h('f3f6fa'), r=.1, e=.5), 'plaque': dict(c=h('f2f2ee'), r=.4), 'panneau_bleu': dict(c=h('1b57a6'), r=.4), 'panneau_rouge': dict(c=h('c3202a'), r=.4), 'panneau_jaune': dict(c=h('e9b91c'), r=.4),
    'pneu': dict(c=h('19191a'), r=.9), 'jante': dict(c=h('a9adb0'), r=.3, m=1), 'plastique_noir': dict(c=h('1d1e20'), r=.5), 'verre_auto': dict(c=h('12181c'), r=.04, spec=1), 'coque': dict(c=h('f5f5f3'), r=.2), 'pont_teck': dict(c=h('b98a57'), r=.6), 'corde_bouee': dict(c=h('e07b28'), r=.7),
    'carro_noir': dict(c=h('111214'), r=.12, m=.3), 'carro_blanc': dict(c=h('eeeeec'), r=.15), 'carro_gris': dict(c=h('85898c'), r=.18, m=.6), 'carro_bleu': dict(c=h('1c2f52'), r=.14, m=.4), 'carro_rouge': dict(c=h('9c1519'), r=.13, m=.2),
    'serviette_bleu': dict(c=h('3b7fb5'), r=1), 'serviette_rose': dict(c=h('d8788f'), r=1), 'serviette_jaune': dict(c=h('e6bd4a'), r=1), 'serviette_vert': dict(c=h('5fa37a'), r=1), 'serviette_blanc': dict(c=h('ece8df'), r=1), 'maillot_noir': dict(c=h('20222a'), r=.8), 'maillot_bleu': dict(c=h('26599a'), r=.8), 'maillot_rouge': dict(c=h('b32a2f'), r=.8), 'maillot_vert': dict(c=h('2f7f6b'), r=.8), 'peau_2': dict(c=h('8a5a3e'), r=.55), 'peau_3': dict(c=h('cf9b78'), r=.55), 'cheveux_2': dict(c=h('8a6237'), r=.8),
    'bractee': dict(masque='bractee', c=h('ffffff'), r=.8), 'pin_cote': dict(masque='pin_cote', c=h('ffffff'), r=.8), 'fleur': dict(masque='fleur', c=h('ffffff'), r=.7), 'brin': dict(c=h('5f7d38'), r=.8), 'brin_clair': dict(c=h('7f9a4c'), r=.8), 'brin_sec': dict(c=h('8f7a50'), r=.9), 'brin_bleu': dict(c=h('5d7658'), r=.75), 'agave': dict(c=h('6f8a7a'), r=.6),
    # skateur et planche
    'jean': dict(tex='denim', tuile=.5, c=h('33456a'), r=.95), 'jean_clair': dict(tex='denim', tuile=.5, c=h('7d92ad'), r=.95), 'tshirt': dict(tex='jersey', tuile=.4, c=h('e4dfd3'), r=.95), 'tissu_blanc': dict(tex='jersey', tuile=.4, c=h('e6e3da'), r=.95), 'tissu_corail': dict(tex='jersey', tuile=.4, c=h('d2715c'), r=.95), 'tissu_bleu': dict(tex='jersey', tuile=.4, c=h('4d7396'), r=.95), 'tissu_noir': dict(tex='jersey', tuile=.4, c=h('2b2b2f'), r=.95), 'tissu_carton': dict(tex='jersey', tuile=.4, c=h('b7a68a'), r=.95), 'levres': dict(c=h('96544a'), r=.5), 'oeil': dict(c=h('e6e2da'), r=.08), 'iris': dict(c=h('2a1c12'), r=.05), 'peau': dict(c=h('b67e5c'), r=.55), 'cheveux': dict(c=h('2a1d14'), r=.8), 'casquette': dict(c=h('7d1f1c'), r=.9), 'chaussure': dict(c=h('23252b'), r=.9), 'semelle': dict(c=h('e9e2d0'), r=.8),
    'grip': dict(c=h('1a1a1b'), r=1), 'erable': dict(c=h('c69a63'), r=.5), 'dessous_planche': dict(c=h('b5281f'), r=.35), 'roue': dict(c=h('efe9d6'), r=.5),
    'eau': dict(c=h('0f4a5c'), r=.05, a=.8, spec=1, eau=1), 'drapeau_rouge': dict(c=h('ce1126'), r=.8), 'drapeau_blanc': dict(c=h('f6f6f4'), r=.8),
}
import glob as _g, os as _o
for _f in _g.glob(_o.path.dirname(_o.path.abspath(__file__)) + '/textures/scan_*_diff.*'):            # matières des modèles scannés
    _n = _o.path.basename(_f).rsplit('_diff.', 1); MATS[_n[0]] = dict(tuile=1, r=.8, c=h('ffffff'), **({'masque': _n[0]} if _n[1] == 'png' else {'tex': _n[0]}))
for _n in MATS:
    if 'boulder' in _n: MATS[_n].update(gris=.62, c=h('fff4e2'), k=1.35)                              # roche d'ici : calcaire gris-beige
    if 'pine_sapling' in _n: MATS[_n].update(k=1.7, r=.75)
    if 'searsia' in _n: MATS[_n].update(k=1.25, r=.65)
