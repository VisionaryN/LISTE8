// Physique du skate, sans aucune dépendance à Unreal (testée seule dans Tests/).
// Repère : mètres, x = est, y = nord, z = haut (main droite). Cap h : direction (cos h, sin h).
#pragma once
#include <algorithm>
#include <cmath>
#include <string>
#include <vector>

namespace skate {
constexpr double PI_ = 3.14159265358979323846;
struct V3 {
    double x = 0, y = 0, z = 0;
    V3 operator+(V3 b) const { return {x + b.x, y + b.y, z + b.z}; }
    V3 operator-(V3 b) const { return {x - b.x, y - b.y, z - b.z}; }
    V3 operator*(double k) const { return {x * k, y * k, z * k}; }
};
inline double dot(V3 a, V3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline V3 cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
inline double norme(V3 a) { return std::sqrt(dot(a, a)); }
inline V3 unit(V3 a) { double l = norme(a); return l > 1e-9 ? a * (1 / l) : V3{0, 0, 1}; }
inline V3 lerp(V3 a, V3 b, double t) { return a + (b - a) * t; }
inline double borne(double v, double a, double b) { return std::max(a, std::min(b, v)); }
inline double enroule(double a) { return std::atan2(std::sin(a), std::cos(a)); }

enum class Sol { Dur, Sable, Herbe, Eau };
struct Impact { V3 p, n; double dist = 0; Sol sol = Sol::Dur; };
struct Monde {                                  // fourni par Unreal, ou par le maillage de test
    virtual ~Monde() = default;
    virtual bool rayon(V3 a, V3 b, Impact& i) const = 0;
};
enum class TypeRail { Ledge, Rail, Hubba };
struct Rail {
    TypeRail type = TypeRail::Ledge; std::vector<V3> p; std::vector<double> s; bool boucle = false;
    void prepare() { s.assign(1, 0); for (size_t i = 1; i < p.size(); i++) s.push_back(s.back() + norme(p[i] - p[i - 1])); boucle = p.size() > 3 && norme(p.front() - p.back()) < .3; }
    double longueur() const { return s.empty() ? 0 : s.back(); }
    V3 en(double t, V3* dir = nullptr) const {
        size_t i = std::upper_bound(s.begin(), s.end(), t) - s.begin(); i = std::min(std::max<size_t>(i, 1), p.size() - 1);
        double l = std::max(1e-6, s[i] - s[i - 1]); if (dir) *dir = unit(p[i] - p[i - 1]); return lerp(p[i - 1], p[i], borne((t - s[i - 1]) / l, 0, 1));
    }
};

enum Figure { AUCUNE = -1, OLLIE, KICKFLIP, HEELFLIP, SHOVIT, FS_SHOVIT, TREFLIP, VARIAL, HARDFLIP, NB_FIGURES };
struct Fiche { const char* nom; int points; double roulis, lacet; };   // tours de planche
inline const Fiche& fiche(int f) {
    static const Fiche T[NB_FIGURES] = {{"Ollie", 100, 0, 0}, {"Kickflip", 300, 1, 0}, {"Heelflip", 300, -1, 0}, {"Pop shove-it", 250, 0, .5}, {"FS shove-it", 250, 0, -.5}, {"360 flip", 600, 1, 1}, {"Varial kickflip", 450, 1, .5}, {"Hardflip", 500, 1, -.5}};
    return T[std::max(0, std::min(f, NB_FIGURES - 1))];
}
// Stick droit : on le tire vers soi pour charger, puis on le lance. L'angle du lancer choisit la figure.
struct Geste {
    double charge = 0; bool arme = false; double depuis = 0;
    int lit(double x, double y, double dt) {     // y > 0 : vers l'avant
        double r = std::hypot(x, y); if (y < -.6) { arme = true; depuis = 0; charge = std::min(1.0, charge + dt * 2.2); return AUCUNE; }
        if (!arme) return AUCUNE;
        depuis += dt; if (depuis > .22) { arme = false; charge = 0; return AUCUNE; }
        if (r < .75) return AUCUNE;
        double a = std::atan2(x, y) * 180 / PI_;  // 0 = tout droit, + = droite
        int f = std::fabs(a) < 18 ? OLLIE : a < -100 ? AUCUNE : a > 100 ? AUCUNE : a < -65 ? SHOVIT : a > 65 ? FS_SHOVIT : a < 0 ? KICKFLIP : HEELFLIP;
        if (f != AUCUNE) arme = false;
        return f;
    }
    double prendCharge() { double c = charge; charge = 0; return c; }
};
struct Commandes {
    double tourne = 0, equilibre = 0;            // tourne > 0 : à droite
    bool pousse = false, freine = false, accroupi = false, manual = false, grind = true, replace = false;
    int figure = AUCUNE; double charge = 0;
};
enum class Etat { Sol, Air, Grind, Chute };
struct Evenements { bool pousse = false, saut = false, reception = false, grind = false, chute = false, plouf = false, encaisse = false; };

class Skateur {
public:
    static constexpr double G = 18, SAUT = 5.3, SAUT_BONUS = 1.5, POUSSEE = 2.3, V_POUSSEE = 9.5, V_MAX = 19, MARCHE = .16;
    V3 pos, vel, n{0, 0, 1}; double cap = 0, vitesse = 0; Etat etat = Etat::Air; Sol sol = Sol::Dur; bool fakie = false;
    double planche_roulis = 0, planche_lacet = 0, flip = 1, t_air = 0, rotation = 0, t_chute = 0, t_pousse = 0, equilibre = 0; int figure = AUCUNE; bool manual = false;
    long score = 0, dernier = 0, meilleur = 0; double combo_points = 0; int combo_mult = 0; std::string combo, message; Evenements ev;
    V3 sur; double sur_cap = 0; const std::vector<Rail>* rails = nullptr; int rail = -1; double rail_s = 0, rail_v = 0; std::string nom_grind;

    V3 avant() const { return {std::cos(cap), std::sin(cap), 0}; }
    void place(V3 p, double h) { pos = p; vel = {}; cap = h; vitesse = 0; etat = Etat::Air; n = {0, 0, 1}; flip = 1; figure = AUCUNE; manual = false; rail = -1; combo.clear(); combo_points = 0; combo_mult = 0; sur = p; sur_cap = h; t_air = 0; rotation = 0; t_rail = 0; fakie = false; }

    void avance(double dt, const Commandes& c0, const Monde& m) {       // sous-pas fixes : même jeu à 30 ou 120 images/s
        ev = {}; Commandes c = c0; dt = borne(dt, 0, .1); int k = std::max(1, (int)std::ceil(dt * 120)); for (int i = 0; i < k; i++) { pas(dt / k, c, m); c.figure = AUCUNE; c.replace = false; }
    }

private:
    double t_safe = 0, cd = 0, t_roule = 0, t_rail = 0; unsigned g_ = 12345;
    double hasard() { g_ = g_ * 1103515245u + 12345u; return ((g_ >> 16) & 0x7fff) / 32767.0 - .5; }
    void ajoute(const std::string& nom, int pts) { if (combo.find(nom) != std::string::npos) pts /= 2; combo += (combo.empty() ? "" : " + ") + nom; combo_points += pts; combo_mult = std::min(12, combo_mult + 1); }
    void encaisse() { if (combo_mult == 0) return; dernier = (long)(combo_points * combo_mult); score += dernier; meilleur = std::max(meilleur, dernier); combo.clear(); combo_points = 0; combo_mult = 0; ev.encaisse = true; }
    void chute(const char* pourquoi) { if (etat == Etat::Chute) return; etat = Etat::Chute; t_chute = 0; message = pourquoi; combo.clear(); combo_points = 0; combo_mult = 0; manual = false; rail = -1; vel.z = std::max(vel.z, 1.5); ev.chute = true; }
    void saute(const Commandes& c) {
        vel.z = std::max(vel.z, 0.0) + SAUT + SAUT_BONUS * borne(c.charge, 0, 1); etat = Etat::Air; t_air = 0; rotation = 0; manual = false; figure = c.figure; flip = figure == OLLIE ? 1 : 0; ajoute(fiche(figure).nom, fiche(figure).points); ev.saut = true; pos.z += .03;
    }
    void pas(double dt, const Commandes& c, const Monde& m) {
        if (c.replace || pos.z < -12) { place(sur, sur_cap); return; }
        t_pousse = std::max(0.0, t_pousse - dt); cd = std::max(0.0, cd - dt); t_rail = std::max(0.0, t_rail - dt);
        if (flip < 1) flip = std::min(1.0, flip + dt / .42);
        planche_roulis = figure >= 0 ? fiche(figure).roulis * flip * 2 * PI_ : 0; planche_lacet = figure >= 0 ? fiche(figure).lacet * flip * 2 * PI_ : 0; if (flip >= 1 && etat != Etat::Air) figure = AUCUNE;
        switch (etat) { case Etat::Sol: roule(dt, c, m); break; case Etat::Air: vole(dt, c, m); break; case Etat::Grind: grinde(dt, c); break; case Etat::Chute: tombe(dt, m); }
        if (etat == Etat::Sol && !manual) { t_roule += dt; if (t_roule > .8) encaisse(); } else t_roule = 0;
    }
    // mur devant ? glisse le long ou tombe. Renvoie faux si chute.
    bool murs(double dt, V3& dir, double& v, const Monde& m, std::initializer_list<double> hauteurs) {
        if (v < .01) return true;
        for (double h : hauteurs) {
            Impact i; V3 a = pos + V3{0, 0, h}; if (!m.rayon(a, a + dir * (v * dt + .28), i) || std::fabs(i.n.z) > .6) continue;
            V3 nn = unit({i.n.x, i.n.y, 0}); if (dot(nn, dir) > 0) nn = nn * -1; double face = -dot(nn, dir); double d = std::max(0.0, i.dist);
            if (v > 7.5 && face > .75) { vel = nn * 1.5; chute("Dans le mur !"); return false; }
            V3 g = dir + nn * face; double l = norme(g); pos = pos + nn * std::max(0.0, .28 - d * face); if (l > .05) { dir = g * (1 / l); v *= std::max(.2, l); } else v = 0;
            return true;
        }
        return true;
    }
    // garde-fou : jamais à travers un mur, même mince ou dans un angle
    V3 sans_traverser(V3 a, V3 b, const Monde& m) const { for (double h : {.2, .45}) { Impact i; V3 k{0, 0, h}; if (m.rayon(a + k, b + k, i) && std::fabs(i.n.z) < .6) { V3 nn = unit({i.n.x, i.n.y, 0}); return {i.p.x + nn.x * .06, i.p.y + nn.y * .06, b.z}; } } return b; }
    void roule(double dt, const Commandes& c, const Monde& m) {
        Impact g; if (!m.rayon(pos + V3{0, 0, .45}, pos - V3{0, 0, .9}, g) || g.p.z < pos.z - .07 - vitesse * dt * .8 || g.n.z < .35) { vel = avant() * vitesse + V3{0, 0, std::min(0.0, vel.z)}; etat = Etat::Air; t_air = 0; rotation = 0; manual = false; return; }
        if (g.sol == Sol::Eau || g.p.z < .1) { ev.plouf = true; chute("Plouf !"); return; }
        double saut_z = g.p.z - pos.z; if (saut_z > .05) vitesse *= .85;       // petite bordure avalée
        pos.z = g.p.z; sol = g.sol; n = unit(lerp(n, g.n, std::min(1.0, dt * 15)));
        cap -= c.tourne * (2.6 - std::min(1.3, vitesse * .075)) * dt;
        if (c.pousse && cd <= 0 && vitesse < V_POUSSEE && !manual && sol != Sol::Sable) { vitesse += POUSSEE * (1 - vitesse / V_POUSSEE * .55); cd = t_pousse = .55; ev.pousse = true; }
        if (c.freine) vitesse = std::max(0.0, vitesse - 7 * dt);
        V3 f = avant(), fs = unit(f - g.n * dot(f, g.n)); double frott = sol == Sol::Sable ? 7 : sol == Sol::Herbe ? 2.6 : .18 + .0035 * vitesse * vitesse;
        vitesse = std::max(0.0, vitesse - frott * dt) - G * fs.z * dt; if (vitesse < 0) { if (vitesse < -.6) { cap = enroule(cap + PI_); fakie = !fakie; vitesse = -vitesse; } else vitesse = 0; } vitesse = std::min(V_MAX, vitesse);
        V3 d = avant(); double v = vitesse; if (!murs(dt, d, v, m, {MARCHE + .02, .5, 1.1})) return;
        if (v != vitesse || std::fabs(d.x * std::sin(cap) - d.y * std::cos(cap)) > 1e-6) { cap = std::atan2(d.y, d.x); vitesse = v; }
        if (c.manual && vitesse > 1.5) {
            if (!manual) { manual = true; equilibre = hasard() * .2; ajoute("Manual", 50); }
            equilibre += (equilibre * 1.6 + hasard() * 1.2) * dt - c.equilibre * 2.4 * dt; combo_points += 90 * dt; if (std::fabs(equilibre) > 1) { vel = avant() * vitesse; chute("Manual perdu"); return; }
        } else manual = false;
        f = avant(); fs = unit(f - n * dot(f, n)); vel = fs * vitesse; pos = sans_traverser(pos, pos + vel * dt, m); if (g.n.z > .999) vel.z = 0;
        t_safe += dt; if (t_safe > 1 && sol != Sol::Sable && g.n.z > .95) { t_safe = 0; sur = pos + V3{0, 0, .05}; sur_cap = cap; }
        if (c.figure != AUCUNE) saute(c);
    }
    void vole(double dt, const Commandes& c, const Monde& m) {
        t_air += dt; vel.z -= G * dt; double tour = c.tourne * 4.6 * dt; cap -= tour; rotation += tour;
        if (c.figure > OLLIE && flip >= 1 && t_air > .12 && figure <= OLLIE && figure != AUCUNE) { figure = c.figure; flip = 0; ajoute(fiche(figure).nom, fiche(figure).points); }
        if (c.grind && t_rail <= 0 && vel.z < 2.2 && accroche()) return;
        V3 h{vel.x, vel.y, 0}; double v = norme(h); V3 d = v > .01 ? h * (1 / v) : V3{1, 0, 0};
        if (v > .3) { double v0 = v; if (!murs(dt, d, v, m, {.12, .8})) return; if (v != v0) { vel.x = d.x * v; vel.y = d.y * v; } }
        V3 q = sans_traverser(pos, pos + vel * dt, m); Impact g;
        if (vel.z <= 0 && m.rayon({q.x, q.y, std::max(pos.z, q.z) + .3}, {q.x, q.y, q.z - .02}, g) && g.n.z > .2) { pos = {q.x, q.y, g.p.z}; recoit(g); return; }
        if (vel.z > 0 && m.rayon(pos + V3{0, 0, 1.2}, q + V3{0, 0, 1.75}, g) && g.n.z < -.5) vel.z = 0;
        if (q.z < 0) { pos = q; ev.plouf = true; chute("Plouf !"); return; }
        pos = q; n = unit(lerp(n, {0, 0, 1}, std::min(1.0, dt * 5)));
    }
    void recoit(const Impact& g) {
        if (g.sol == Sol::Eau || g.p.z < .1) { ev.plouf = true; chute("Plouf !"); return; }
        double chocv = -dot(vel, g.n); V3 h = vel - g.n * dot(vel, g.n); double v = norme({h.x, h.y, 0}); if (chocv > 13.5) { chute("Trop haut !"); return; } if (flip < .72) { chute("Figure pas finie"); return; }
        if (v > 1.2) { double e = enroule(std::atan2(h.y, h.x) - cap); double a = std::fabs(e); if (a > 1.05 && a < 2.09) { chute("Réception de travers"); return; } if (a >= 2.09) fakie = !fakie; cap = std::atan2(h.y, h.x); }
        int demi = (int)std::lround(std::fabs(rotation) / PI_); if (demi > 0 && t_air > .25) ajoute(std::to_string(demi * 180), 150 * demi);
        vitesse = std::min(V_MAX, v); etat = Etat::Sol; sol = g.sol; n = g.n; flip = 1; figure = AUCUNE; ev.reception = t_air > .12; t_air = 0; vel.z = 0;
    }
    bool accroche() {
        if (!rails) return false;
        double best = 1e9; int bi = -1; double bs = 0;
        for (size_t i = 0; i < rails->size(); i++) { const Rail& r = (*rails)[i]; for (size_t k = 1; k < r.p.size(); k++) {
            V3 a = r.p[k - 1], b = r.p[k]; double lx = b.x - a.x, ly = b.y - a.y, l2 = lx * lx + ly * ly; if (l2 < 1e-6) continue;
            if (std::min(a.x, b.x) - 1 > pos.x || std::max(a.x, b.x) + 1 < pos.x || std::min(a.y, b.y) - 1 > pos.y || std::max(a.y, b.y) + 1 < pos.y) continue;
            double t = ((pos.x - a.x) * lx + (pos.y - a.y) * ly) / l2; if (t < -.02 || t > 1.02) continue; t = borne(t, 0, 1);
            V3 q = lerp(a, b, t); double d = std::hypot(pos.x - q.x, pos.y - q.y), dz = pos.z - q.z; if (d > .45 || dz < -.22 || dz > .22) continue;
            double v = std::hypot(vel.x, vel.y); if (v < 1.2 || std::fabs(lx * vel.x + ly * vel.y) / (std::sqrt(l2) * v) < .5) continue;
            if (d < best) { best = d; bi = (int)i; bs = r.s[k - 1] + t * (r.s[k] - r.s[k - 1]); } } }
        if (bi < 0) return false;
        const Rail& r = (*rails)[bi]; V3 d; r.en(bs, &d); rail = bi; rail_s = bs; rail_v = dot(vel, d) + 0.0; double v = std::hypot(vel.x, vel.y); rail_v = (rail_v >= 0 ? 1 : -1) * std::max(std::fabs(rail_v), v * .85);
        double av = std::atan2(d.y, d.x) + (rail_v < 0 ? PI_ : 0), e = std::fabs(enroule(cap - av)); bool travers = e > .7 && e < 2.44; nom_grind = travers ? "Boardslide" : e >= 2.44 ? "Fakie 50-50" : (e > .25 ? "Nosegrind" : "50-50"); if (r.type == TypeRail::Hubba) nom_grind = "Hubba " + nom_grind;
        planche_lacet = travers ? PI_ / 2 : 0; cap = enroule(av); equilibre = hasard() * .15; etat = Etat::Grind; flip = 1; figure = AUCUNE; ajoute(nom_grind, r.type == TypeRail::Hubba ? 400 : r.type == TypeRail::Rail ? 300 : 200); ev.grind = true; return true;
    }
    void grinde(double dt, const Commandes& c) {
        const Rail& r = (*rails)[rail]; V3 d; double L = r.longueur(); r.en(rail_s, &d); rail_v += -G * d.z * dt; double fr = r.type == TypeRail::Rail ? .5 : .9; rail_v -= (rail_v > 0 ? 1 : -1) * std::min(std::fabs(rail_v), fr * dt); rail_s += rail_v * dt; if (r.boucle) rail_s = std::fmod(rail_s + L, L);
        V3 q = r.en(rail_s, &d); pos = lerp(pos, q, std::min(1.0, dt * 25)); pos.z = q.z; double s = rail_v >= 0 ? 1 : -1; V3 dir = d * s; vel = dir * std::fabs(rail_v); vitesse = norme(vel); cap = std::atan2(dir.y, dir.x); n = {0, 0, 1};
        equilibre += (equilibre * 1.3 + hasard() * .9) * dt - c.equilibre * 2.6 * dt; combo_points += 160 * dt;
        if (std::fabs(equilibre) > 1) { chute("Équilibre perdu"); return; }
        auto quitte = [&] { rail = -1; t_rail = .35; etat = Etat::Air; t_air = 0; rotation = 0; };
        if (c.figure != AUCUNE) { quitte(); V3 cote{-dir.y, dir.x, 0}; vel = vel + cote * (-c.tourne * 2.0); saute(c); return; }
        if (!r.boucle && (rail_s <= 0 || rail_s >= L)) { quitte(); vel.z = std::min(vel.z, 0.0) + .6; return; }
        if (std::fabs(rail_v) < .5) { quitte(); V3 cote{-dir.y, dir.x, 0}; vel = vel + cote * 1.4 + V3{0, 0, .5}; }
    }
    void tombe(double dt, const Monde& m) {
        t_chute += dt; vel.z -= G * dt; pos = sans_traverser(pos, pos + vel * dt, m); Impact g; if (pos.z < -.4) { pos.z = -.4; vel = {}; } if (m.rayon(pos + V3{0, 0, .35}, pos - V3{0, 0, .05}, g) && pos.z <= g.p.z) { pos.z = g.p.z; vel = vel * (vel.z < -2 ? .5 : std::exp(-6 * dt)); vel.z = std::fabs(vel.z) * .2; }
        if (t_chute > 1.8) place(sur, sur_cap);
    }
};

// ---------- posture du skateur (articulations en repère local : x = avant, y = gauche, z = haut) ----------
struct Pose { V3 hanche, buste, tete, genou[2], pied[2], epaule[2], coude[2], main[2]; double accroupi = .12, incline = 0, bras = .3, recul = 0, pieds = 0; };
inline V3 plie(V3 a, V3 c, double l1, double l2, V3 vers) { V3 d = c - a; double L = std::min(norme(d), l1 + l2 - 1e-3); d = unit(d); double x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = std::sqrt(std::max(0.0, l1 * l1 - x * x)); return a + d * x + unit(vers - d * dot(vers, d)) * h; }
inline void anime(Pose& p, const Skateur& s, const Commandes& c, double dt, double t) {   // regular : pied gauche devant, regard à droite (-y)
    auto suit = [&](double& v, double cible, double k) { v += (cible - v) * std::min(1.0, dt * k); };
    suit(p.accroupi, s.etat == Etat::Air ? (s.vel.z > 0 ? .85 : .5) : s.etat == Etat::Grind ? .4 : c.accroupi ? .9 : .14 + std::min(.22, s.vitesse * .013), 11); suit(p.incline, s.etat == Etat::Sol ? c.tourne : 0, 6); suit(p.bras, s.etat == Etat::Grind || s.manual ? 1 : s.etat == Etat::Air ? .7 : .3, 6); suit(p.recul, s.manual ? .22 : 0, 8); p.pieds = s.flip < 1 ? std::sin(s.flip * PI_) * .17 : p.pieds * std::exp(-10 * dt);
    double hz = 1.0 - p.accroupi * .36, pz = .185 + p.pieds; p.hanche = {-p.recul * .6, .03 + p.accroupi * .07 + p.incline * .05, hz};
    p.pied[0] = {.25, 0, pz}; p.pied[1] = {-.25, 0, pz}; if (s.t_pousse > 0) { double q = std::sin((1 - s.t_pousse / .55) * PI_); p.pied[1] = {-.25 + .10 * std::sin(q * 1.57) - q * .42, -.19 * q, pz - .08 * q}; p.hanche.x += .06 * q; p.hanche.z -= .07 * q; }
    for (int i = 0; i < 2; i++) { V3 h = p.hanche + V3{i ? -.09 : .09, 0, 0}; V3 e = p.pied[i] - h; double L = norme(e); if (L > .84) p.pied[i] = h + e * (.84 / L); p.genou[i] = plie(h, p.pied[i], .43, .425, {i ? -.25 : .25, -1, 0}); }
    double pench = .15 + p.accroupi * .5; p.buste = p.hanche + V3{.04 + p.recul * .2, -std::sin(pench) * .5 + p.incline * .10, std::cos(pench) * .5}; p.tete = p.buste + V3{.05, -.05, .23};
    for (int i = 0; i < 2; i++) { double sx = i ? -1 : 1; p.epaule[i] = p.buste + V3{sx * .19, .02, 0}; double b = std::sin(t * 2.1 + i * 2) * .03; p.main[i] = p.epaule[i] + V3{sx * (.16 + p.bras * .36), -.14 + (i ? 1 : -1) * p.incline * .08, -.46 + p.bras * .34 + b}; p.coude[i] = plie(p.epaule[i], p.main[i], .29, .27, {sx * .3, .7, -.7}); }
}
}  // namespace skate
