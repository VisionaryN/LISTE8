"""Tracé vectoriel du Larvotto AVANT octobre 2019, relevé à la main sur les photos aériennes IGN 2012 et 2017 (20 cm/pixel).

Repère : mètres, x = est, y = nord, origine = 43,7470 N / 7,4340 E. z = altitude NGF (RGE ALTI IGN, état d'avant travaux).
Tout le reste (Blender, Unreal) est construit à partir de ce fichier : pour corriger la carte, c'est ici.
"""
LAT0, LON0 = 43.7470, 7.4340

# ---- Altitudes lues dans le RGE ALTI ----
Z_AVENUE = 7.15      # promenade haute (briques rouges) et avenue, partie centrale
Z_ESP = 5.10         # esplanade en pierre polie
Z_ROSE = 5.10        # place de la rose des vents
Z_ROND = 5.86        # place ronde au sud : 0,76 m plus haut = les 4 marches
Z_BASSE = 1.70       # promenade basse, le long du sable
Z_SABLE = 1.55
Z_DIGUE = 1.45

# ---- Bord côté mer de l'esplanade (haut du mur qui domine la promenade basse), du sud-ouest au nord-est ----
ESP_MER = [(-137.0, -178.6), (-129.5, -163.0), (-123.2, -149.0), (-117.6, -139.6), (-111.8, -130.0), (-107.0, -122.0), (-102.4, -114.5), (-90.3, -101.9), (-80.0, -90.0),
           (-62.0, -74.6), (-45.3, -60.8), (-28.0, -46.4), (-10.0, -31.6), (15.0, -12.2), (43.9, 10.4), (66.6, 28.4)]
# ---- Bord côté avenue (pied du mur rose), du sud-ouest au nord-est ----
ESP_MUR = [(-140.5, -152.5), (-131.0, -139.0), (-122.0, -123.5), (-113.8, -114.0), (-104.5, -101.0), (-93.0, -89.5), (-80.0, -76.6), (-77.0, -71.4), (-66.9, -63.4), (-55.0, -55.2),
           (-38.0, -46.8), (-24.0, -34.0), (-16.5, -23.0), (-13.7, -17.7), (-1.8, -8.6), (10.9, 2.5), (43.7, 26.7), (60.6, 39.2)]

# ---- Place de la rose des vents ----
ROSE = dict(c=(-146.0, -188.6), r=12.5, branches=16)
PLACE_ROSE = [(-140.5, -152.5), (-145.21, -157.76), (-147.4, -161.6), (-145.1, -166.2), (-147.0, -172), (-150.5, -180), (-154.3, -188), (-157.0, -194.0), (-158.1, -196.4), (-151.6, -199.1), (-151.4, -205.3),
              (-140.2, -205.3), (-131.2, -205.3), (-132.6, -180.75), (-137.0, -178.6)]
ROND = dict(c=(-145.8, -205.3), r=5.3, bac=2.45)                 # place ronde ; bac = emprise des rochers du Pêcheur
MARCHES_ROSE = dict(n=4, giron=0.36)                            # les 4 marches : arc de cercle côté rose des vents
# Allée claire qui monte de la rose des vents vers le parvis et le Grimaldi Forum
ALLEE_GF = [(-167.5, -205.0), (-163.0, -211.0), (-152.0, -217.0), (-148.2, -220.0), (-144.0, -231.0), (-139.5, -243.0), (-133.0, -253.5), (-130.0, -262.0),
            (-126.5, -278.0), (-124.0, -300.0), (-122.0, -330.0), (-116.5, -330.0), (-119.0, -300.0), (-121.5, -278.0), (-128.0, -262.0), (-131.8, -250.0),
            (-133.8, -230.0), (-130.0, -230.0), (-131.0, -208.5), (-131.2, -205.3), (-151.4, -205.3), (-152.3, -210.0), (-155.8, -208.0), (-162.3, -204.8)]
KIOSQUE_ROSE = [[(-138.2, -208.6), (-131.4, -208.6), (-130.8, -217.6), (-137.6, -217.6)], [(-137.4, -219.4), (-130.6, -219.4), (-129.9, -229.2), (-136.9, -229.2)]]
JARDIN_DAMIER = [(-169.5, -212.5), (-163.5, -212.5), (-150.0, -219.0), (-140.5, -243.0), (-147.0, -248.0), (-153.0, -243.0), (-163.0, -233.0)]

# ---- Promenade basse (orange, contre le mur) : bord côté sable ----
BASSE_MER = [(-112.0, -258.5), (-119.5, -245.5), (-124.6, -229.0), (-126.8, -205.0), (-129.7, -180.0), (-122.2, -166.0), (-114.5, -151.5), (-101.4, -133.0), (-98.5, -128.0),
             (-95.0, -117.0), (-86.0, -103.0), (-77.0, -92.0), (-59.5, -77.3), (-42.6, -63.6), (-25.3, -49.4), (-7.3, -34.8), (17.6, -15.4), (46.6, 7.2), (68.5, 24.6)]
MUR_SUD = [(-132.6, -180.75), (-131.0, -208.5), (-130.0, -230.0), (-125.5, -249.0), (-121.0, -260.5)]   # mur entre place haute et promenade basse, au sud

# ---- Trait de côte (bord de l'eau) en 2012 ----
RIVAGE_S = [(-88.0, -256.0), (-91.5, -250.0), (-97.0, -246.0), (-102.5, -236.0), (-105.0, -222.0), (-106.3, -208.0), (-105.8, -192.0), (-103.0, -176.0), (-97.0, -160.0), (-88.0, -144.0),
            (-76.0, -131.0), (-62.0, -121.0), (-46.0, -112.5), (-30.0, -107.0), (-14.0, -104.0), (-6.5, -101.5)]
RIVAGE_N = [(-1.0, -96.5), (3.0, -88.0), (6.0, -78.0), (11.0, -66.0), (19.0, -53.0), (30.0, -40.0), (42.0, -28.0), (56.0, -18.5), (72.0, -12.0), (90.0, -8.8), (108.0, -9.0),
            (124.0, -12.5), (140.0, -19.0), (153.0, -25.0), (160.5, -29.0)]
RIVAGE_M = [(141.0, 24.0), (145.0, 38.0), (152.0, 50.0), (163.0, 61.0), (178.0, 69.0), (193.0, 72.5), (201.0, 72.0)]

# ---- Digues : axe en béton + largeur, et enrochements côté large ----
DIGUE_CENTRE = dict(axe=[(-22.0, -72.9), (-3.2, -98.5), (23.4, -130.8)], l=4.0)
PASSERELLE = [(23.4, -130.8), (28.8, -138.6)]
DIGUES = [
    dict(axe=[(-119.0, -286.0), (-100.0, -269.0), (-85.0, -261.5), (-68.0, -255.3), (-52.0, -236.0), (-54.0, -230.0)], l=4.4, large=-1),   # sud
    dict(axe=[(4.0, -157.5), (10.0, -160.5), (52.0, -123.0), (47.0, -117.5)], l=4.6, large=-1),                                              # centre (drapeaux)
    dict(axe=[(169.0, -21.0), (166.5, -31.0), (157.0, -53.0), (134.0, -67.5), (128.0, -63.5)], l=4.4, large=1),            # nord, branche ouest
    dict(axe=[(169.0, -21.0), (179.0, -14.5), (190.0, -5.5), (188.0, -1.0)], l=5.0, large=-1),                                               # nord, branche est
]
JETEE_NORD = dict(axe=[(128.0, 30.5), (145.0, 9.5), (169.0, -20.5)], l=2.6)       # mur-jetée entre la plage publique et le Méridien

# ---- Plages privées : pavillons (toits blancs) et parasols [origine, axe u, nb u, pas u, nb v, pas v, couleur] ----
PAVILLONS = [
    # La Rose des Vents (rouge), au pied des 4 marches
    dict(nom='La Rose des Vents', p=[(-119.0, -217.0), (-112.0, -217.0), (-110.8, -232.5), (-118.8, -233.5)], h=3.1, toit='blanc'),
    dict(nom='', p=[(-131.0, -208.5), (-125.3, -207.5), (-124.6, -228.8), (-129.9, -229.2)], h=3.2, toit='blanc'),
    # plage sud-centre (orange puis blanc)
    dict(nom='La Note Bleue', p=[(-86.0, -98.0), (-80.0, -92.0), (-76.5, -96.0), (-82.5, -102.0)], h=3.0, toit='blanc'),
    dict(nom='', p=[(-52.5, -68.3), (-43.0, -60.8), (-40.5, -63.0), (-50.3, -70.8)], h=2.9, toit='blanc'),
    # grande plage privée du centre
    dict(nom='Le Neptune', p=[(-41.0, -65.0), (-37.0, -61.5), (-31.5, -67.5), (-35.5, -70.5)], h=2.9, toit='chapiteau'),
    dict(nom='', p=[(-36.0, -60.5), (-31.0, -56.0), (-25.0, -63.0), (-30.0, -67.5)], h=2.9, toit='chapiteau'),
    dict(nom='', p=[(-27.5, -57.5), (-22.5, -54.0), (-17.5, -61.5), (-22.5, -65.0)], h=3.1, toit='blanc'),
    dict(nom='Miami Plage', p=[(-23.5, -47.0), (-15.5, -42.5), (-12.0, -48.0), (-19.5, -54.0)], h=3.3, toit='blanc'),
    dict(nom='', p=[(-15.5, -43.5), (7.5, -25.0), (10.5, -29.5), (-12.0, -47.0)], h=3.1, toit='blanc'),
    # La Spiaggia, au bout nord-est
    dict(nom='La Spiaggia', p=[(94.0, 27.0), (111.0, 22.5), (109.0, 16.0), (94.5, 18.5)], h=3.0, toit='chapiteau'),
    dict(nom='', p=[(112.5, 22.0), (127.0, 18.5), (124.0, 10.0), (110.5, 13.5)], h=3.0, toit='chapiteau'),
    dict(nom='', p=[(97.5, 33.0), (128.0, 24.5), (126.0, 19.5), (97.5, 27.5)], h=3.4, toit='blanc'),
]
PARASOLS = [
    dict(o=(-125.5, -196.0), u=(0.996, 0.02), n=(6, 3.0), v=(0.06, -0.998), m=(8, 2.6), c='rouge'),
    dict(o=(-112.5, -216.0), u=(0.97, -0.05), n=(2, 3.0), v=(0.22, -0.975), m=(9, 2.7), c='rouge'),
    dict(o=(-119.5, -236.0), u=(0.998, 0.05), n=(5, 2.6), v=(0.05, -0.998), m=(2, 3.0), c='blanc'),
    dict(o=(-79.0, -109.5), u=(0.72, 0.70), n=(8, 2.75), v=(0.70, -0.72), m=(6, 3.1), c='paille'),
    dict(o=(-24.0, -69.5), u=(0.77, 0.64), n=(9, 2.55), v=(0.62, -0.78), m=(8, 2.75), c='blanc'),
    dict(o=(-9.5, -50.5), u=(0.79, 0.61), n=(10, 2.6), v=(0.62, -0.78), m=(6, 2.75), c='creme'),
    dict(o=(89.5, 7.0), u=(0.975, -0.2), n=(7, 2.6), v=(-0.15, -0.99), m=(5, 2.7), c='jaune'),
    dict(o=(108.5, 3.0), u=(0.97, -0.22), n=(6, 2.6), v=(-0.15, -0.99), m=(4, 2.7), c='jaune'),
    dict(o=(166.0, 74.0), u=(0.86, 0.5), n=(11, 2.8), v=(0.5, -0.86), m=(5, 3.0), c='rose'),
]
CLOTURES = [[(-61.8, -93.0), (-50.0, -107.5)], [(-23.5, -72.5), (-7.0, -91.5)], [(17.0, -22.5), (29.5, -36.5)], [(-119.5, -240.5), (-103.0, -238.5)], [(-73.0, -112.0), (-69.0, -120.5)]]
VOLLEY = [(17.5, -15.0), (38.5, 1.5), (49.5, -11.5), (29.5, -30.0)]       # terrain de sport en sable clair
AIRE_JEUX = [(-112.0, -248.0), (-96.0, -252.0), (-96.0, -258.0), (-111.0, -258.0)]
BOSQUETS = [  # jardinières avec pins et palmiers sur le sable [contour, espèce]
    dict(p=[(66.0, 26.0), (64.0, 17.0), (73.5, 11.0), (80.0, 19.0), (86.5, 27.0), (80.0, 33.0), (70.0, 33.0)], n=7, e='pin'),
    dict(p=[(-99.0, -120.5), (-93.0, -110.0), (-83.0, -110.0), (-84.0, -128.0), (-92.0, -129.5)], n=6, e='olivier'),
    dict(p=[(-113.0, -157.0), (-108.0, -154.0), (-103.5, -157.5), (-105.5, -163.0), (-110.5, -163.0)], n=3, e='palmier'),
    dict(p=[(-127.5, -192.5), (-116.0, -190.0), (-117.0, -194.0), (-126.0, -196.0)], n=4, e='palmier'),
]

# ---- Le mur rose : le bloc d'un seul tenant, collé au mur (photos et vidéo de 2013, aériennes 2012/2017) ----
# a = pied de l'escalier, b = pied de la longue rampe, les deux SUR la ligne du mur. En longueur depuis a : escalier, palier (ouvert sur la promenade haute), rampe.
# l = largeur du passage entre le mur et le parapet, ep = épaisseur du parapet. baies : (début, fin, bas, haut, sorte) sur la face côté mer.
HUBBAS = [
    dict(a=(39.2, 23.38), b=(16.9, 6.93), l=2.6, ep=.42, esc=4.42, pal=10.7, ouv=(5.7, 10.4), bout=.34,
         baies=[(3.55, 4.4, .36, 1.46, 'grille'), (4.95, 5.95, 0, 1.52, 'porte'), (6.5, 7.35, .36, 1.46, 'grille'), (9.7, 10.05, 1.02, 1.24, 'soupirail'), (1.9, 2.2, .5, .7, 'soupirail')], banc=(4.1, 13.2)),
    # le petit bloc entre la rose des vents et Le Baobab (photo à 360° de 2019) : son parapet prolonge le bord de l'escalier souterrain, le mur de la route est derrière
    dict(a=(-136.46, -142.78), b=(-144.76, -156.98), l=2.2, ep=.42, esc=2.0, pal=5.8, ouv=None, bout=.34, zt=6.05, baies=[], banc=None),
]
FONTAINE = dict(c=(75.0, 42.6), r=4.3, trottoir=6.4)
# ---- La route est fermée (photos à 360° de 2019) : mur de pierre rose, banquette grise sur consoles et tube, bande plantée derrière une clôture en lattes ----
# p : du haut de la petite descente jusqu'au mur de l'esplanade, la place à droite. z : dessus de la banquette. bord : le bord de la place, dans l'autre sens.
MURET_ROUTE = dict(p=[(-162.4, -204.0), (-166.0, -202.3), (-161.5, -193.5), (-157.8, -185.5), (-154.2, -177.8), (-151.6, -170.5), (-150.3, -163.5), (-148.7, -158.9), (-145.21, -157.76), (-135.35, -140.88), (-131.0, -139.0)], z=6.70, bande=7,
                   bord=[(-145.21, -157.76), (-147.4, -161.6), (-145.1, -166.2), (-147.0, -172), (-150.5, -180), (-154.3, -188), (-157.0, -194.0), (-158.1, -196.4), (-158.7, -196.9), (-162.4, -204.0)])
# Haies taillées qui ferment les autres accès : lignes, 'bac' = bacs alignés, 'haie' = haie au sol dans une bordure
HAIES = [dict(p=[(-164.35, -203.4), (-163.95, -210.0)], t='bac'), dict(p=[(-163.3, -210.65), (-152.1, -216.75), (-148.45, -219.75), (-146.2, -225.4)], t='haie'), dict(p=[(-145.6, -225.7), (-130.6, -225.7)], t='bac')]
POCHE = dict(bloc=0, s=(2.9, 13.2), prof=3.7)                      # palier de briques derrière l'ouverture du grand bloc, fermé par la même haie
PLACE_FONTAINE = [(60.6, 39.2), (66.0, 44.5), (69.5, 50.0), (78.5, 56.5), (87.5, 45.0), (84.0, 41.5), (76.0, 34.5), (66.6, 28.4)]
MUR_ARCADES = [(78.5, 57.0), (97.5, 34.5)]                        # façade crème à arcades (bout est, photo Monaco Info 2013)
TERRASSE_MERIDIEN = [(97.0, 35.5), (105.0, 43.0), (113.0, 37.0), (124.5, 27.5), (128.0, 24.5)]

ROCHES_GF = [(-101.0, -262.0), (-108.0, -268.0), (-121.0, -281.0), (-119.0, -300.0), (-116.5, -330.0), (-114.0, -350.0)]

# ---------- commerces d'avant 2019 retrouvés (OpenStreetMap daté 2012-2019, photos aériennes 2012/2017, gouv.mc) ----------
KIOSQUE_PRESSE = dict(c=(-142.6, -167.4), u=(.45, .89), l=4.6, p=3.2, h=2.7)
CELLULES = {0: 'LE PALAIS DU MAILLOT', 3: 'LA LICORNE', 6: 'SOUVENIRS PLAGE', 24: 'LARVOTTO GYM CENTER', 27: 'ECOLE BLEUE'}   # l'ordre exact des trois premières n'est pas documenté
ALANG = dict(paillote=(166.0, 86.5, 5.2, 3.8), pont=[(176.2, 93.2), (182.6, 97.4), (185.2, 93.6), (178.6, 89.4)], gris=[(184, 98.6), (193, 104.6), (197.6, 98.0), (188.4, 92.0)])
AVENUE_31 = (-139.4, -97.3); MAYA_BAY = (212.0, 185.5); CAFE_LLORCA = (-183.2, -400.7); PETIT_CASINO = (-82.3, 162.7)

# ---- Les descentes en dalles sombres (relief IGN, photos à 360° de septembre 2019) ----
# La grande : elle part du coin de la rose des vents et longe le mur jusqu'à la promenade basse. s1 = longueur le long d'ESP_MER, l = largeur dallée, mur = parapet côté mer.
DESCENTE_PLAGE = dict(s1=43.5, l=4.55, mur=.32, h=.60)
# La petite, à l'ouest des 4 marches : haut (deux premiers points) à Z_ROND, pied (deux derniers) à Z_ESP. mur = muret de pierre rose à l'ouest.
DESCENTE_MARCHES = dict(p=[(-162.3, -204.8), (-155.8, -208.0), (-151.6, -199.1), (-158.1, -196.4)], mur=[(-158.7, -196.9), (-162.4, -204.0)], zmur=6.05)
BAC_MARCHES = [(-151.6, -199.1), (-149.2, -199.6), (-147.7, -200.5)] + [(ROND['c'][0] + 5.0 * _c, ROND['c'][1] + 5.0 * _s) for _c, _s in ((-.616, .788), (-.766, .643), (-.883, .469), (-.961, .276), (-.998, .070), (-.990, -.139), (-.940, -.342), (-.906, -.423))] + [(-152.3, -210.0), (-155.8, -208.0)]
PENTE_EST = [(-138.0, -202.6), (-132.0, -196.6), (-130.2, -196.6), (-130.2, -208.6), (-137.6, -208.6)]      # à l'est des marches le sol monte en pente douce jusqu'au pavillon ; deux premiers points = pied
BANC_DEBUT = .8                                                  # le banc continu commence au coin de la rose des vents
BANC_SUD = [(-131.3, -205.0), (-132.75, -181.6)]
# ---- Les deux restaurants de l'esplanade ----
BAOBAB = dict(p=[(-122.9, -125.0), (-116.5, -128.5), (-127.5, -146.0), (-132.0, -143.0)], h=3.15, tremie=[(-139.4, -153.0), (-137.4, -154.3), (-132.8, -146.4), (-134.9, -145.3)])      # nord-ouest, nord-est, sud-est, sud-ouest ; trémie = escalier du passage souterrain
DA_CATERINA = dict(o=(-45.3, -60.8), u=(.7686, .6398), a=(-38.887, -47.717), b=(-27.861, -37.826), prof=3.9, h=3.35, terrasse=(1.2, 32.0))      # o, u : repère le long du parapet ; a-b : façade du bâtiment ; terrasse : début et fin le long du parapet
# ---- À côté de Da Caterina : le mur rose descend en pente le long d'une rampe, et un escalier de passage souterrain s'ouvre devant (photo à 360° de 2019, aérienne 2012) ----
MUR_PENTE = dict(pied=(-70.6, -66.33), haut=(-60.5, -59.0), coin=(-55.0, -55.2), entree=2.2, l=2.2, bout=.46)
TREMIES = [dict(p=[(-66.9, -63.55), (-65.7, -65.3), (-54.95, -56.9), (-55.8, -55.95)], porte=2.2), dict(p=BAOBAB['tremie'], porte=2.0)]      # fond côté mur, fond côté mer, départ côté mer, départ côté mur
ANANAS_ROUTE = [(-146.72, -165.1, .95), (-147.64, -170.84, .90), (-151.37, -179.57, 1.0), (-155.02, -187.25, .92), (-158.52, -194.99, .97)]      # palmiers au tronc trapu, au ras de la bordure de la place (x, y, échelle) ; les trois premiers sont posés par details.py
