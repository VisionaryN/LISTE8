/* SPDX-License-Identifier: MIT
 * Copyright (C) 2026 VN.8 */
/* ACIDE VN.8 on the FM-1: the web tool's engine and sequencer (acide/index.html) in C, drawn in the charte VN.8
 * (white ground, ink rules, Poppins; terre cuite only for what is blocked).
 *
 * The panel:
 *   PLAY           play / stop
 *   SEQ            mode PAS (the 16 white keys are the steps) / JEU (the white keys transpose the loop in the scale)
 *   FX SEL ENV LFO the patterns A B C D (queued to the bar's end while playing); one held + another: copy
 *   EDIT           the next page of K1-K4         GLO   the global page (swing, pump, echo, scale, root; PRESET: song)
 *   HOME           mute the track                 SAVE  keep the song
 *   REC / ARP      a step held: accent / slide; else Variation / Inventer (the melody of the track)
 *   OCT- / OCT+    a step held: its note; JEU: the keyboard's octave; else the root
 *   SELECT tempo, ALGO track, PRESET the track's line from the library (GLO: the song), K1-K4 the sound
 *   the 11 black keys: live gestures (Doubler, Écho, Coupure, Roulement, Montée, Sous l'eau, Solo basse, Ouvre,
 *   Boucle, Variation, Inventer)
 * Every control explains itself at the foot of the screen when touched. Part of the unity build (device/unity.c,
 * host/plat_host.c), after the platform: gfx.c and announce.c are in scope. */
#include "fastmath.h"
#include "poppins_font.h"

#define SR 44100.0f

/* ------------------------------------------------------------ charte VN.8 --- */
#define INK RGB(0x11, 0x11, 0x11)
#define GRIS RGB(0x77, 0x77, 0x77)
#define PALE RGB(0xc4, 0xc4, 0xc4)
#define FILET RGB(0xe5, 0xe5, 0xe5)
#define TPALE RGB(0xf5, 0xf5, 0xf5)
#define FOND RGB(0xff, 0xff, 0xff)
#define TERRE RGB(0xb4, 0x69, 0x4c)       /* blocked, alerts: nothing else */

/* ------------------------------------------------------------------ song --- */
enum { T_ACID, T_BASS, T_KICK, T_CLAP, T_HAT, T_OPEN, NT };
static const char *const TRACK_NAME[NT] = {"Acide", "Basse", "Kick", "Clap", "Hat", "Open"};
#define MEL(t) ((t) <= T_BASS)

#define ST_ON 0x80u
#define ST_ACC 0x40u
#define ST_SL 0x20u
#define ST_DEG(s) ((int32_t)((s) & 31u) - 8)
#define ST_MK(on, d, a, sl) ((uint8_t)(((on) ? ST_ON : 0u) | ((a) ? ST_ACC : 0u) | ((sl) ? ST_SL : 0u) | \
                                       ((uint32_t)((d) + 8) & 31u)))

#define SONG_MAGIC 0x41434431u            /* "ACD1" */
typedef struct {
    uint32_t magic;
    uint8_t bpm, swing, pump, fb;         /* 70..200; swing 0..60 %; pump 0..100; echo returns 0..90 */
    uint8_t etime, root, scale, wave;     /* echo time 0..2 (1/8 3/16 1/4); root 0..11; scale 0..3; acid wave saw/square */
    uint8_t btype, boct, pat, track;      /* bass sound 0..4; bass octave 0..2; pattern 0..3; track */
    uint8_t mute, rsv[3];                 /* bit t: track t muted */
    uint8_t prm[NT][9];                   /* the sound, 0..100 */
    uint8_t st[4][NT][16];                /* the patterns' steps (ST_*) */
} song_t;
static song_t song;
static uint8_t song_dirty;

static const struct { const char *name; uint8_t iv[7], n; } SCALES[4] = {
    {"phrygien", {0, 1, 3, 5, 7, 8, 10}, 7}, {"mineur", {0, 2, 3, 5, 7, 8, 10}, 7},
    {"dorien", {0, 2, 3, 5, 7, 9, 10}, 7}, {"penta", {0, 3, 5, 7, 10}, 5}};
static const char *const NOTE_FR[12] = {"Do", "Do#", "Ré", "Ré#", "Mi", "Fa", "Fa#", "Sol", "Sol#", "La", "La#", "Si"};
static const char *const BTYPE_NAME[5] = {"Sub", "Rond", "Grogne", "Reese", "Carré"};
static const char *const BOCT_NAME[3] = {"Profond", "Grave", "Médium"};
static const char *const ETIME_NAME[3] = {"1/8", "3/16", "1/4"};
static const float ETIME_BEATS[3] = {0.5f, 0.75f, 1.0f};
static const char *const WAVE_NAME[2] = {"Scie", "Carré"};

static const uint8_t PRM_DEF[NT][9] = {{34, 74, 60, 35, 60, 35, 30, 10, 75}, {38, 35, 45, 10, 80},
                                       {40, 35, 50, 20, 85}, {40, 30, 30, 70}, {60, 30, 60}, {50, 50, 55}};

/* the library: digits the scale's degrees, a accent, s slide (a held note), x rest; drums x a hit */
typedef struct { const char *name, *s; } line_t;
static const line_t LIB_ACID[] = {
    {"Tunnel", "0a 0 7 0 0a 0 7s 7 0a 0 7 0 0a 0 4s 3"}, {"Ressort", "0a x 0 7s 0 x 0a 3 0a x 0 7s 0 x 4a 3s"},
    {"Sirène", "0as 7 0 x 0as 7 0 x 0as 7 0 x 1as 8 1 x"}, {"Marteau", "0a 0 0 0 0a 0 0 0 0a 0 0 0 0a 0 3s 4"},
    {"Spirale", "0a 2 4 7s 4 2 0 x 0a 2 4 7s 8 7 4 2"}, {"Goutte", "7a x 0 x 7 x 0 x 7a x 0 x 9s 7 0 x"},
    {"Rebond", "0a x 0s 0 x 0a x 7 0a x 0s 0 x 0a 3s 2"}, {"Cathédrale", "0a x x 0 4a x x 4 3a x x 3 2as 1 0 x"},
    {"Minimale", "0a x x x 0 x x 0s 0 x x x 0a x x x"}, {"Pfandfrei", "0a x 0 0 1s 0 x 0 0a x 0 0 7s 0 1 0"}};
static const line_t LIB_BASS[] = {
    {"Roulante", "x 0 0 0 x 0 0 0 x 0 0 0 x 0 0 0"}, {"Contretemps", "x x 0 x x x 0 x x x 0 x x x 0 x"},
    {"Galop", "x 0 x 0 x 0 x 0 x 0 x 0 x 0 x 4"}, {"Marche", "x 0 x 0 x 0 x 0 x 3 x 3 x 4 x 4"},
    {"Tenue", "0s x x x x x x x x x x x x x x x"}, {"Grondement", "0s x x x x x x x 3s x x x 4s x x x"},
    {"Pompe", "0 x 0a x 0 x 0a x 0 x 0a x 0 x 0a 7"}};
static const line_t LIB_KICK[] = {{"Quatre", "x...x...x...x..."}, {"Rebond", "x...x...x...x.x."},
                                  {"Cassé", "x...x...x..x..x."}, {"Pause", "x...x...x......."}};
static const line_t LIB_CLAP[] = {{"Deux et quatre", "....x.......x..."}, {"Fantôme", "....x.......x..x"},
                                  {"Roulé", "....x.......x.xx"}, {"Rien", "................"}};
static const line_t LIB_HAT[] = {{"Croches", "x.x.x.x.x.x.x.x."}, {"Galop", "xx.xxx.xxx.xxx.x"},
                                 {"Doubles", "xxxxxxxxxxxxxxxx"}, {"Contretemps", "..x...x...x...x."},
                                 {"Rien", "................"}};
static const line_t LIB_OPEN[] = {{"Contretemps", "..x...x...x...x."}, {"Fin de mesure", "..............x."},
                                  {"Rien", "................"}};
static const line_t *const LIB[NT] = {LIB_ACID, LIB_BASS, LIB_KICK, LIB_CLAP, LIB_HAT, LIB_OPEN};
static const uint8_t LIB_N[NT] = {10, 7, 4, 4, 5, 3};

static void parse_mel(const char *s, uint8_t *st)
{
    uint32_t i;
    for (i = 0; i < 16u; i++) {
        int32_t d = 0, neg = 0, on = 1, acc = 0, sl = 0;
        while (*s == ' ')
            s++;
        if (*s == 'x') {
            on = 0;
            s++;
        } else {
            if (*s == '-') {
                neg = 1;
                s++;
            }
            while (*s >= '0' && *s <= '9')
                d = d * 10 + (*s++ - '0');
            for (; *s && *s != ' '; s++) {
                if (*s == 'a')
                    acc = 1;
                if (*s == 's')
                    sl = 1;
            }
        }
        st[i] = ST_MK(on, neg ? -d : d, acc, sl);
    }
}
static void parse_dr(const char *s, uint8_t *st)
{
    uint32_t i;
    for (i = 0; i < 16u; i++)
        st[i] = s[i] == 'x' ? ST_MK(1, 0, 0, 0) : ST_MK(0, 0, 0, 0);
}
static void parse_line(uint32_t t, const char *s, uint8_t *st)
{
    if (MEL(t))
        parse_mel(s, st);
    else
        parse_dr(s, st);
}

/* the songs: A the main loop, B the peak, C the break, D the intro */
#define XX "x x x x x x x x x x x x x x x x"
#define ROL "x 0 0 0 x 0 0 0 x 0 0 0 x 0 0 0"
#define NO "................"
typedef struct {
    const char *name;
    uint8_t bpm, swing, pump, fb, etime, root, scale, wave, btype, boct;
    uint8_t prm[NT][9];
    const char *pat[4][NT];
} preset_t;
static const preset_t PRESETS[] = {
    {"Départ · acid 134", 134, 8, 55, 40, 1, 9, 0, 0, 2, 1,
     {{34, 74, 60, 35, 60, 35, 30, 10, 75}, {38, 35, 45, 10, 80}, {40, 35, 50, 20, 85}, {40, 30, 30, 70}, {60, 30, 60},
      {50, 50, 55}},
     {{"0a 0 7 0 0a 0 7s 7 0a 0 7 0 0a 0 4s 3", ROL, "x...x...x...x...", "....x.......x...", "xx.xxx.xxx.xxx.x",
       "..x...x...x...x."},
      {"0a x 0 7s 0 x 0a 3 0a x 0 7s 0 x 4a 3s", "x x 0 x x x 0 x x x 0 x x x 0 x", "x...x...x...x...",
       "....x.......x..x", "xx.xxx.xxx.xxx.x", "..x...x...x...x."},
      {"0a 2 4 7s 4 2 0 x 0a 2 4 7s 8 7 4 2", "x 0 x 0 x 0 x 0 x 3 x 3 x 4 x 4", "x...x...x...x.x.",
       "....x.......x...", "xxxxxxxxxxxxxxxx", "..x...x...x...x."},
      {"0a x x x 0 x x 0s 0 x x x 0a x x x", "0s x x x x x x x x x x x x x x x", "x...x...x...x...", NO,
       "x.x.x.x.x.x.x.x.", NO}}},
    {"Pfandfrei · hardtek", 176, 0, 65, 45, 1, 5, 0, 0, 2, 1,
     {{30, 82, 68, 28, 75, 62, 22, 12, 70}, {42, 62, 30, 0, 85}, {22, 32, 85, 90, 95}, {72, 18, 25, 60}, {75, 20, 55},
      {60, 35, 50}},
     {{"0a x 0 0 1s 0 x 0 0a x 0 0 7s 0 1 0", ROL, "x...x...x...x...", "....x.......x...", "xx.xxx.xxx.xxx.x",
       "..x...x...x...x."},
      {"0a 0 7s 0 1a 0 7s 0 0a 0 7s 0 1a 0 8s 7", ROL, "x...x...x...x.x.", "....x.......x.xx", "xxxxxxxxxxxxxxxx",
       "..x...x...x...x."},
      {"0a x x 0 x x 0s 1 0a x x 0 x x 3s 1", "0s x x x x x x x x x x x x x x x", NO, NO, "..x...x...x...x.", NO},
      {XX, ROL, "x...x...x...x...", NO, "x.x.x.x.x.x.x.x.", "..x...x...x...x."}}},
    {"Goutte · dorien 124", 124, 18, 45, 55, 2, 2, 2, 1, 1, 1,
     {{46, 66, 48, 52, 50, 22, 45, 30, 72}, {34, 28, 60, 30, 80}, {48, 40, 40, 10, 85}, {35, 40, 45, 65}, {50, 35, 55},
      {45, 60, 50}},
     {{"7a x 0 x 7 x 0 x 7a x 0 x 9s 7 0 x", "x x 0 x x x 0 x x x 0 x x x 0 x", "x...x...x...x...", "....x.......x...",
       "x.x.x.x.x.x.x.x.", "..............x."},
      {"0a 2 4 7s 4 2 0 x 0a 2 4 7s 8 7 4 2", "x 0 x 0 x 0 x 0 x 3 x 3 x 4 x 4", "x...x...x...x...",
       "....x.......x..x", "xx.xxx.xxx.xxx.x", "..x...x...x...x."},
      {"0a x x 0 4a x x 4 3a x x 3 2as 1 0 x", "0s x x x x x x x 3s x x x 4s x x x", NO, NO, "..x...x...x...x.", NO},
      {"0a x x x 0 x x 0s 0 x x x 0a x x x", "0s x x x x x x x x x x x x x x x", "x...x...x...x...", NO,
       "..x...x...x...x.", NO}}}};
#define NPRESETS (sizeof PRESETS / sizeof PRESETS[0])

static void load_preset(uint32_t i)
{
    const preset_t *p = &PRESETS[i];
    uint32_t k, t;
    song.magic = SONG_MAGIC;
    song.bpm = p->bpm;
    song.swing = p->swing;
    song.pump = p->pump;
    song.fb = p->fb;
    song.etime = p->etime;
    song.root = p->root;
    song.scale = p->scale;
    song.wave = p->wave;
    song.btype = p->btype;
    song.boct = p->boct;
    song.pat = 0;
    song.track = T_ACID;
    song.mute = 0;
    for (t = 0; t < NT; t++)
        for (k = 0; k < 9u; k++)
            song.prm[t][k] = p->prm[t][k];
    for (k = 0; k < 4u; k++)
        for (t = 0; t < NT; t++)
            parse_line(t, p->pat[k][t], song.st[k][t]);
}

static int song_ok(void)
{
    uint32_t t, k;
    if (song.magic != SONG_MAGIC || song.bpm < 70u || song.bpm > 200u || song.swing > 60u || song.pump > 100u ||
        song.fb > 90u || song.etime > 2u || song.root > 11u || song.scale > 3u || song.wave > 1u || song.btype > 4u ||
        song.boct > 2u || song.pat > 3u || song.track >= NT)
        return 0;
    for (t = 0; t < NT; t++)
        for (k = 0; k < 9u; k++)
            if (song.prm[t][k] > 100u)
                return 0;
    return 1;
}

/* --------------------------------------------------------------- melodies --- */
static uint32_t mel_rng = 0x9E3779B9u;
static uint32_t rnd(uint32_t n)
{
    mel_rng ^= mel_rng << 13;
    mel_rng ^= mel_rng >> 17;
    mel_rng ^= mel_rng << 5;
    return n ? mel_rng % n : 0;
}
#define PICK(a) ((a)[rnd(sizeof(a) / sizeof((a)[0]))])

static int32_t n_of(int32_t semi)          /* the scale degree nearest a semitone offset */
{
    int32_t L = SCALES[song.scale].n, n, best = 0, bd = 99;
    for (n = -L; n <= 2 * L; n++) {
        int32_t o = n >= 0 ? n / L : -((-n + L - 1) / L), v = 12 * o + SCALES[song.scale].iv[n - o * L];
        int32_t e = v > semi ? v - semi : semi - v;
        if (e < bd) {
            bd = e;
            best = n;
        }
    }
    return best;
}

/* a 4-step cell, repeated as AAAB, ABAC or AABB: simple lines that stick */
static void invent(uint32_t t)
{
    static const uint8_t R_A[7][4] = {{1, 0, 1, 1}, {1, 1, 0, 1}, {1, 0, 1, 0}, {1, 1, 1, 0}, {1, 0, 0, 1}, {1, 1, 1, 1},
                                      {1, 0, 1, 1}};
    static const int8_t SET[5][4] = {{0, 0, 0, 12}, {0, 0, 12, 7}, {0, 0, 3, 12}, {0, 0, 0, 7}, {0, 12, 10, 0}};
    static const uint8_t R_B[4][4] = {{0, 1, 1, 1}, {0, 0, 1, 0}, {0, 1, 0, 1}, {0, 1, 1, 0}};
    static const int8_t ANS_A[7] = {7, 5, 3, 12, 10, 15, 1}, ANS_B[5] = {7, 5, 3, -2, -5};
    static const char *const FORMS[4] = {"AAAB", "AAAB", "ABAC", "AABB"};
    uint8_t cell[3][4];
    uint32_t j, c;
    const char *form = FORMS[rnd(4)];
    uint8_t *st = song.st[song.pat][t];
    if (t == T_ACID) {
        const uint8_t *r = R_A[rnd(7)];
        const int8_t *set = SET[rnd(5)];
        for (j = 0; j < 4u; j++) {
            int32_t s = j == 0 ? 0 : set[rnd(4)];
            cell[0][j] = ST_MK(r[j], n_of(s), j == 0 || s == 12, s == 12 && rnd(2));
        }
    } else {
        const uint8_t *r = R_B[rnd(4)];
        for (j = 0; j < 4u; j++)
            cell[0][j] = ST_MK(r[j], 0, 0, 0);
    }
    for (c = 1; c < 3u; c++) {               /* the answers: one of the cell's steps after the first moves */
        uint32_t ons[4], no = 0, k;
        for (j = 0; j < 4u; j++) {
            cell[c][j] = cell[0][j];
            if (j && (cell[0][j] & ST_ON))
                ons[no++] = j;
        }
        k = no ? ons[rnd(no)] : 3u;
        cell[c][k] = ST_MK(1, n_of(t == T_ACID ? ANS_A[rnd(7)] : ANS_B[rnd(5)]), 1, 0);
    }
    for (j = 0; j < 16u; j++)
        st[j] = cell[form[j / 4u] == 'A' ? 0 : form[j / 4u] == 'B' ? 1 : 2][j % 4u];
}

static void vary(uint32_t t)
{
    static const uint8_t AT[11] = {12, 13, 14, 15, 4, 5, 6, 7, 13, 14, 15};
    static const int8_t NA[6] = {0, 12, 7, 3, 5, 10}, NB_[4] = {0, 7, 5, -2};
    uint8_t *s = &song.st[song.pat][t][AT[rnd(11)]];
    uint32_t r = rnd(10);
    if (!MEL(t)) {
        *s ^= ST_ON;
        return;
    }
    if (r < 6u)
        *s = (uint8_t)((*s & (ST_ACC | ST_SL)) | ST_ON | ((uint32_t)(n_of(t == T_ACID ? NA[rnd(6)] : NB_[rnd(4)]) + 8) & 31u));
    else if (r < 8u)
        *s ^= ST_ACC;
    else
        *s ^= ST_ON;
}

/* ----------------------------------------------------------------- engine --- */
/* gestures: held (bits), from the UI */
enum { G_DBL, G_ECHO, G_CUT, G_ROUL, G_RISE, G_UNDER, G_SOLO, G_OUVRE, G_BOUCLE, G_VAR, G_INV, NG };
static volatile uint32_t hold;
static volatile int32_t playing, cur_step = -1, queued = -1, transp;   /* transp: scale degrees (JEU) */
static volatile uint32_t step_count;      /* steps played since PLAY: the screen's pulse */

static float fm_tri(float ph) { return 4.0f * fm_fabsf(ph - 0.5f) - 1.0f; }
static inline float blep(float t, float dt)
{
    if (t < dt) {
        t /= dt;
        return t + t - t * t - 1.0f;
    }
    if (t > 1.0f - dt) {
        t = (t - 1.0f) / dt;
        return t * t + t + t + 1.0f;
    }
    return 0.0f;
}
static inline float saw(float ph, float dt) { return 2.0f * ph - 1.0f - blep(ph, dt); }
static inline float sqr(float ph, float dt)
{
    float p2 = ph + 0.5f;
    if (p2 >= 1.0f)
        p2 -= 1.0f;
    return (ph < 0.5f ? 1.0f : -1.0f) + blep(ph, dt) - blep(p2, dt);
}
static inline float shape(float x, float a)       /* the web's curve: (1+a)x / (1+a|x|), input clamped to +-1 */
{
    x = fm_clampf(x, -1.0f, 1.0f);
    return (1.0f + a) * x / (1.0f + a * fm_fabsf(x));
}

static uint32_t nz = 0x2545F491u;
static inline float noise(void)
{
    nz ^= nz << 13;
    nz ^= nz >> 17;
    nz ^= nz << 5;
    return (float)(int32_t)nz * (1.0f / 2147483648.0f);
}

/* the state-variable filter (topology-preserving): low, band and high from one */
typedef struct { float a1, a2, a3, k; } svf_c;
typedef struct { float ic1, ic2, v1, v2; } svf_s;
static inline void svf_set(svf_c *c, float fc, float k)
{
    float g = fm_tanf(3.14159265f * fm_clampf(fc, 16.0f, 19000.0f) / SR);
    c->k = k;
    c->a1 = 1.0f / (1.0f + g * (g + k));
    c->a2 = g * c->a1;
    c->a3 = g * c->a2;
}
static inline void svf_run(const svf_c *c, svf_s *s, float x)
{
    float v3 = x - s->ic2, v1 = c->a1 * s->ic1 + c->a2 * v3, v2 = s->ic2 + c->a2 * s->ic1 + c->a3 * v3;
    s->ic1 = 2.0f * v1 - s->ic1;
    s->ic2 = 2.0f * v2 - s->ic2;
    s->v1 = v1;
    s->v2 = v2;
}
#define SVF_HP(c, s, x) ((x) - (c)->k * (s)->v1 - (s)->v2)
static float k_of_db(float qdb) { return 1.0f / fm_db2lin(qdb); }   /* Web Audio's lowpass Q is in dB */

static float sm(float now, float to, float c) { return now + (to - now) * c; }
#define TAU(s) (1.0f - fm_expf(-1.0f / ((s) * SR)))           /* a per-sample one-pole coefficient */
#define TAUB(s) (1.0f - fm_expf(-(float)APP_BLOCK / ((s) * SR)))   /* the same, once a block */

static float fcA(float v) { return 40.0f * fm_exp2f(v * 8.6f); }
static float fcB(float v) { return 50.0f * fm_exp2f(v * 6.8f); }
static float kEnd(float v) { return 38.0f + v * 34.0f; }
static float kTau(float v) { return 0.04f + v * v * 0.5f; }
static float cTone(float v) { return 600.0f * fm_exp2f(v * 2.3f); }
static float hTone(float v) { return 4000.0f * fm_exp2f(v * 1.5f); }
static float mtof(float m) { return 440.0f * fm_exp2f((m - 69.0f) / 12.0f); }
#define PR(t, k) ((float)song.prm[t][k] * 0.01f)

/* the acid voice: saw / square, two lowpasses, the filter envelope in cents, VCA, shaper */
static struct {
    float ph, f, ft, glide;               /* glide: on while sliding into a note */
    float amp, peak, att;                 /* att: linear rise per sample, 0 when done */
    int32_t gate;                         /* samples to the note's release, -1 none (held) */
    int32_t rel;                          /* releasing */
    float env, env_k;                     /* cents, its per-sample decay */
    svf_s s1, s2;
    int32_t dbl_at, dbl_m, dbl_acc, dbl_gate;   /* the doubled second note: samples away, -1 none */
    float cut;                            /* the smoothed cutoff (Hz) */
    int32_t last_sl;
} A;
static void acid_note(float m, int acc, int glide, float gate_s)
{
    float a = PR(T_ACID, 4), dec = PR(T_ACID, 3);
    A.ft = mtof(m);
    if (!glide) {
        float tau = (0.025f + dec * dec * 0.55f) * (acc ? 1.0f - a * 0.5f : 1.0f);
        A.f = A.ft;
        A.glide = 0.0f;
        A.peak = acc ? 0.4f + 0.3f * a : 0.4f;
        A.amp = 0.0f;
        A.att = A.peak / (0.004f * SR);
        A.rel = 0;
        A.env = 300.0f + PR(T_ACID, 2) * 4600.0f + (acc ? a * 2600.0f : 0.0f);
        A.env_k = fm_expf(-1.0f / (tau * SR));
    } else {
        A.glide = 1.0f;
    }
    A.gate = gate_s > 0.0f ? (int32_t)(gate_s * SR) : -1;
}
static float a_glide_k;               /* the slide's per-sample coefficient (28 ms) */
static void acid_off(void) { A.rel = 1; A.gate = -1; A.att = 0.0f; }

/* the bass: one voice, its notes glide from the last when Glissé is up */
static struct {
    float ph, ph2, f, ft, gk;             /* gk: the glide's per-sample coefficient (1: none) */
    float amp, peak;
    int32_t t, gate;                      /* samples since the note, its release */
    svf_s s;
    float cut;
} B;
static void bass_note(float m, int acc, float gate_s)
{
    float g = PR(T_BASS, 3);
    B.ft = mtof(m);
    if (B.f > 0.0f && g > 0.02f)
        B.gk = TAU(g * g * 0.25f + 0.005f);
    else {
        B.gk = 1.0f;
        B.f = B.ft;
    }
    B.peak = (acc ? 1.0f : 0.78f) * (song.btype == 3 ? 0.55f : 0.8f);
    B.t = 0;
    B.gate = (int32_t)(gate_s * SR);
}

/* the drums */
static struct {
    float ph, f, r1, r2, g, gd;           /* the pitch's two ramps, the gain and its decay */
    int32_t t, on;
    float click, click_k;
    svf_c hc;
    svf_s hs;
} K;
static void kick_hit(void)
{
    float e = kEnd(PR(T_KICK, 0)), p = PR(T_KICK, 2), f0 = e * (3.0f + p * 2.5f);
    K.f = f0;
    K.r1 = fm_powf(e * 1.3f / f0, 1.0f / (0.06f * SR));
    K.r2 = fm_powf(1.0f / 1.3f, 1.0f / (0.24f * SR));
    K.t = 0;
    K.on = 1;
    K.g = 0.0f;
    K.gd = fm_expf(-1.0f / (kTau(PR(T_KICK, 1)) * SR));
    K.click = p * 0.45f;
    K.click_k = fm_powf(0.001f / 0.45f, 1.0f / (0.012f * SR));
    svf_set(&K.hc, 2500.0f, 1.3f);
}

typedef struct {
    float g, k, choke;
    int32_t left;
    svf_c c;
    svf_s s;
} hat_t;
static hat_t HC, HO;                      /* closed, open */
static void hat_hit(int open, float v)
{
    hat_t *h = open ? &HO : &HC;
    float tone = PR(open ? T_OPEN : T_HAT, 0), len = PR(open ? T_OPEN : T_HAT, 1);
    float L = open ? 0.12f + len * 0.8f : 0.015f + len * 0.13f;
    h->g = v * (open ? 0.32f : 0.26f);
    h->k = fm_powf(0.0006f / h->g, 1.0f / (L * SR));
    h->left = (int32_t)((L + 0.05f) * SR);
    h->choke = 1.0f;
    svf_set(&h->c, hTone(tone), 1.3f);
    if (!open && HO.left > 0)
        HO.choke = 0.999f;                  /* a closed hat chokes the open one (the decay starts) */
}

static struct {
    float g, k, v, len;
    int32_t t, left;
    svf_c c;
    svf_s s;
} C;
static void clap_hit(float v)
{
    C.v = v;
    C.len = 0.08f + PR(T_CLAP, 1) * 0.45f;
    C.t = 0;
    C.left = (int32_t)((0.033f + C.len + 0.06f) * SR);
    svf_set(&C.c, cTone(PR(T_CLAP, 0)), 1.0f / 0.9f);
}
static float clap_env(void)               /* three bursts, then the tail */
{
    static const int32_t AT[4] = {0, (int32_t)(0.011f * SR), (int32_t)(0.022f * SR), (int32_t)(0.033f * SR)};
    int32_t t = C.t, i;
    for (i = 0; i < 4; i++)
        if (t == AT[i]) {
            C.g = i < 3 ? C.v * 0.75f : C.v * 0.6f;
            C.k = i < 3 ? fm_powf(0.08f / 0.75f, 1.0f / (0.009f * SR)) : fm_powf(0.0005f / (C.v * 0.6f), 1.0f / (C.len * SR));
        }
    if (t < AT[3] && (t - AT[t >= AT[2] ? 2 : t >= AT[1] ? 1 : 0]) >= (int32_t)(0.009f * SR))
        return C.g;                         /* each burst holds at its floor until the next */
    C.g *= C.k;
    return C.g;
}

/* the pump */
static float duck = 1.0f, duck_k;
static int32_t duck_wait;

/* the echo (int16, in the pool) and the room */
#define DL_N 40000
static int16_t dl_buf[DL_N] PLAT_POOL;
static int32_t dl_w;
static float dl_time = 10000.0f, dl_fb, a_echo, c_echo;
static svf_c dl_c;
static svf_s dl_s;
#define RV_C 4
static const int32_t RV_CL[RV_C] = {1116, 1277, 1422, 1557}, RV_AL[4] = {556, 441, 579, 464};
static float rv_comb[1116 + 1277 + 1422 + 1557] PLAT_POOL, rv_ap[556 + 441 + 579 + 464] PLAT_POOL;
static int32_t rv_ci[RV_C], rv_ai[4];
static float rv_st[RV_C];

/* the rise, under water, the compressor */
static struct { float t, g, on; svf_c c; svf_s s; } R;
static float under_fc = 19000.0f, under_k = 0.92f;
static svf_c under_c;
static svf_s under_s[1];
static float comp_env, comp_g = 1.0f;
static float gain_now;

/* ---------------------------------------------------------- the sequencer --- */
static float seq_left;
static int32_t seq_step, boucle_base = -1, boucle_n;

static float d16(void) { return 60.0f / (float)song.bpm / 4.0f; }
static float midi_of(int32_t n, int32_t base)
{
    int32_t L = SCALES[song.scale].n, o, d;
    n += transp;
    o = n >= 0 ? n / L : -((-n + L - 1) / L);
    d = n - o * L;
    return (float)(base + (int32_t)song.root + 12 * o + SCALES[song.scale].iv[d]);
}

static void acid_step(uint32_t i, uint32_t p)
{
    uint8_t st = song.st[p][T_ACID][i];
    int on = (st & ST_ON) && !(song.mute >> T_ACID & 1u) && !(hold >> G_SOLO & 1u);
    float d = d16();
    if (!on) {
        if (A.last_sl)
            acid_off();
        A.last_sl = 0;
        return;
    }
    if (hold >> G_DBL & 1u) {
        acid_note(midi_of(ST_DEG(st), 36), (st & ST_ACC) != 0, 0, d * 0.3f);
        A.dbl_at = (int32_t)(d * 0.5f * SR);
        A.dbl_m = (int32_t)midi_of(ST_DEG(st), 36);
        A.dbl_acc = (st & ST_ACC) != 0;
        A.dbl_gate = (int32_t)(d * 0.3f * SR);
        A.last_sl = 0;
        return;
    }
    acid_note(midi_of(ST_DEG(st), 36), (st & ST_ACC) != 0, A.last_sl, (st & ST_SL) ? 0.0f : d * 0.55f);
    A.last_sl = (st & ST_SL) != 0;
}

static void bass_step(uint32_t i, uint32_t p)
{
    const uint8_t *b = song.st[p][T_BASS];
    float gate;
    if (!(b[i] & ST_ON) || (song.mute >> T_BASS & 1u))
        return;
    if (b[i] & ST_SL) {
        uint32_t k = 1;
        while (k < 16u && !(b[(i + k) % 16u] & ST_ON))
            k++;
        gate = (float)k * d16() * 0.97f;
    } else {
        gate = d16() * (0.25f + PR(T_BASS, 2) * 2.2f);
    }
    bass_note(midi_of(ST_DEG(b[i]), 24 + 12 * ((int32_t)song.boct - 1)), (b[i] & ST_ACC) != 0, gate);
}

static void play_step(uint32_t i)
{
    uint32_t p = song.pat, m = song.mute, h = hold;
    int brk = h >> G_CUT & 1u, so = h >> G_SOLO & 1u;
    if ((song.st[p][T_KICK][i] & ST_ON) && !(m >> T_KICK & 1u) && !brk) {
        kick_hit();
        duck = 1.0f - (float)song.pump * 0.008f;
        duck_wait = (int32_t)(0.015f * SR);
        duck_k = TAU(0.05f + 0.06f * (float)song.pump * 0.01f);
    }
    if (!(m >> T_CLAP & 1u) && !brk && !so) {
        if (h >> G_ROUL & 1u)
            clap_hit(0.25f + 0.75f * (float)i / 15.0f);
        else if (song.st[p][T_CLAP][i] & ST_ON)
            clap_hit(1.0f);
    }
    if ((song.st[p][T_OPEN][i] & ST_ON) && !(m >> T_OPEN & 1u) && !brk && !so)
        hat_hit(1, 0.9f);
    else if (!(m >> T_HAT & 1u) && !so && ((song.st[p][T_HAT][i] & ST_ON) || (h >> G_ROUL & 1u) || (h >> G_RISE & 1u)))
        hat_hit(0, (i & 1u) ? 1.0f : 0.6f);
    bass_step(i, p);
    acid_step(i, p);
}

static void seq_tick(void)                /* one step, now */
{
    uint32_t i;
    float d = d16() * SR, sw = (float)song.swing * 0.01f;
    if (seq_step == 0 && queued >= 0) {
        song.pat = (uint8_t)queued;
        queued = -1;
    }
    if (hold >> G_BOUCLE & 1u) {          /* Boucle: the beat it was held on, again and again */
        if (boucle_base < 0) {
            boucle_base = seq_step & ~3;
            boucle_n = 0;
        }
        i = (uint32_t)(boucle_base + (boucle_n++ & 3));
    } else {
        boucle_base = -1;
        i = (uint32_t)seq_step;
    }
    play_step(i);
    cur_step = (int32_t)i;
    step_count++;
    seq_left += (seq_step & 1) ? d * (1.0f - sw * 0.5f) : d * (1.0f + sw * 0.5f);
    seq_step = (seq_step + 1) & 15;
}

static void engine_init(void)
{
    uint32_t i;
    for (i = 0; i < DL_N; i++)
        dl_buf[i] = 0;
    for (i = 0; i < sizeof rv_comb / sizeof rv_comb[0]; i++)
        rv_comb[i] = 0.0f;
    for (i = 0; i < sizeof rv_ap / sizeof rv_ap[0]; i++)
        rv_ap[i] = 0.0f;
    svf_set(&dl_c, 2600.0f, 1.3f);
    a_glide_k = TAU(0.028f);
    A.dbl_at = -1;
    A.gate = -1;
    A.cut = 800.0f;
    B.cut = 400.0f;
    B.gk = 1.0f;
}

void app_render(int32_t *lr, uint32_t n, uint32_t master_q12)
{
    uint32_t i, j;
    uint32_t h = hold;
    float gain = (float)master_q12 / 4096.0f * 8300000.0f;
    /* the sound, read once a block, smoothed */
    float a_res = PR(T_ACID, 1), a_dist = PR(T_ACID, 5), a_vol = PR(T_ACID, 8);
    float ouvre = (h >> G_OUVRE & 1u) ? 0.35f : 0.0f;
    float a_k1 = k_of_db(0.8f + a_res * a_res * 23.0f), a_k2 = k_of_db(0.5f);
    float a_pre = 1.0f + a_dist * 2.5f, a_shp = a_dist * 55.0f, a_out = a_vol * (1.1f - a_dist * 0.35f);
    float b_drive = PR(T_BASS, 1), b_pre = 1.0f + b_drive * 3.0f, b_shp = b_drive * 40.0f;
    float b_out = PR(T_BASS, 4) * (1.0f - b_drive * 0.3f);
    float k_shp = PR(T_KICK, 3) * 30.0f, k_out = PR(T_KICK, 4) * 1.1f;
    float c_out = PR(T_CLAP, 3) * 1.1f, c_space = PR(T_CLAP, 2) * 1.1f;
    float h_out = PR(T_HAT, 2) * 1.1f, o_out = PR(T_OPEN, 2) * 1.1f;
    float a_space = PR(T_ACID, 7) * 0.9f;
    int echo_held = h >> G_ECHO & 1u;
    float dl_target = ETIME_BEATS[song.etime] * 60.0f / (float)song.bpm * SR;
    svf_c ac1, ac2, bc;
    float aw_dt;
    int under = h >> G_UNDER & 1u;
    if (dl_target > (float)(DL_N - 4))
        dl_target = (float)(DL_N - 4);
    A.cut = sm(A.cut, fcA(fm_minf(1.0f, PR(T_ACID, 0) + ouvre)), TAUB(0.015f));
    B.cut = sm(B.cut, fcB(PR(T_BASS, 0)), TAUB(0.015f));
    svf_set(&bc, B.cut, k_of_db(1.2f));
    a_echo = sm(a_echo, echo_held ? 0.9f : PR(T_ACID, 6) * 0.55f, TAUB(echo_held ? 0.02f : 0.015f));
    c_echo = sm(c_echo, echo_held ? 0.8f : 0.25f, TAUB(0.02f));
    dl_fb = sm(dl_fb, echo_held ? 0.75f : (float)song.fb * 0.01f, TAUB(0.02f));
    under_fc = sm(under_fc, under ? 380.0f : 19000.0f, TAUB(under ? 0.12f : 0.08f));
    under_k = sm(under_k, under ? 0.5f : 0.92f, TAUB(0.05f));
    svf_set(&under_c, under_fc, under_k);
    if (h >> G_RISE & 1u) {
        if (!R.on) {
            R.on = 1.0f;
            R.t = 0.0f;
        }
    } else {
        R.on = 0.0f;
    }
    if (R.on || R.g > 1e-4f) {
        float x = fm_minf(R.t / (8.0f * SR), 1.0f);
        svf_set(&R.c, 300.0f * fm_powf(30.0f, x), 1.0f / 1.4f);
    }
    if (!playing && cur_step >= 0)
        cur_step = -1;

    for (i = 0; i < n; i += 8u) {
        /* the acid filter follows its envelope 8 samples at a time */
        float fc1;
        A.env *= fm_powf(A.env_k, 8.0f);
        fc1 = A.cut * fm_exp2f(A.env * (1.0f / 1200.0f));
        svf_set(&ac1, fc1, a_k1);
        svf_set(&ac2, fc1 * 1.4f, a_k2);
        aw_dt = A.f / SR;
        for (j = i; j < i + 8u && j < n; j++) {
            float acid = 0.0f, bass = 0.0f, drums = 0.0f, dsend = 0.0f, rsend = 0.0f, mix, l, r, x, wet;
            int32_t k;
            /* the sequencer: a step when its time comes */
            if (playing) {
                if (seq_left <= 0.0f)
                    seq_tick();
                seq_left -= 1.0f;
            }
            /* acid */
            if (A.dbl_at >= 0 && A.dbl_at-- == 0) {
                acid_note((float)A.dbl_m, A.dbl_acc, 0, (float)A.dbl_gate / SR);
            }
            if (A.glide > 0.0f)
                A.f += (A.ft - A.f) * a_glide_k;
            if (A.att > 0.0f) {
                A.amp += A.att;
                if (A.amp >= A.peak) {
                    A.amp = A.peak;
                    A.att = 0.0f;
                }
            }
            if (A.gate >= 0 && A.gate-- == 0)
                A.rel = 1;
            if (A.rel)
                A.amp *= 0.99838f;            /* tau 14 ms */
            if (A.amp > 1e-5f) {
                float o;
                aw_dt = A.f / SR;
                A.ph += aw_dt;
                if (A.ph >= 1.0f)
                    A.ph -= 1.0f;
                o = song.wave ? sqr(A.ph, aw_dt) : saw(A.ph, aw_dt);
                svf_run(&ac1, &A.s1, o);
                svf_run(&ac2, &A.s2, A.s1.v2);
                acid = shape(A.s2.v2 * A.amp * a_pre, a_shp);
            }
            /* bass */
            if (B.gate > 0 || B.amp > 1e-5f) {
                float o, dt;
                if (B.gk < 1.0f)
                    B.f += (B.ft - B.f) * B.gk;
                dt = B.f / SR;
                B.ph += dt;
                if (B.ph >= 1.0f)
                    B.ph -= 1.0f;
                switch (song.btype) {
                case 0: o = fm_sin_turns(B.ph); break;
                case 1: o = fm_tri(B.ph); break;
                case 3: {
                    float d2 = dt * 1.01625f;        /* +-14 cents */
                    B.ph2 += d2;
                    if (B.ph2 >= 1.0f)
                        B.ph2 -= 1.0f;
                    o = saw(B.ph, dt) * 0.99f + saw(B.ph2, d2);
                    break;
                }
                case 4: o = sqr(B.ph, dt); break;
                default: o = saw(B.ph, dt); break;
                }
                if (B.t < (int32_t)(0.005f * SR))
                    B.amp += (B.peak - B.amp) / (float)((int32_t)(0.005f * SR) - B.t);
                else if (B.t < B.gate)
                    B.amp += (B.peak * 0.75f - B.amp) * (B.t > (int32_t)(0.02f * SR) ? 0.000189f : 0.0f);
                else
                    B.amp *= 0.99887f;        /* tau 20 ms */
                B.t++;
                if (B.t >= B.gate && B.amp < 1e-5f)
                    B.gate = 0;
                svf_run(&bc, &B.s, o * B.amp);
                bass = shape(B.s.v2 * b_pre, b_shp);
            }
            /* the pump on acid and bass */
            if (duck_wait > 0)
                duck_wait--;
            else
                duck += (1.0f - duck) * duck_k;
            acid *= duck;
            bass *= duck;
            /* kick */
            if (K.on) {
                float o;
                if (K.t < (int32_t)(0.06f * SR))
                    K.f *= K.r1;
                else if (K.t < (int32_t)(0.3f * SR))
                    K.f *= K.r2;
                K.ph += K.f / SR;
                if (K.ph >= 1.0f)
                    K.ph -= 1.0f;
                if (K.t < (int32_t)(0.002f * SR))
                    K.g += 1.0f / (0.002f * SR);
                else if (K.t > (int32_t)(0.02f * SR))
                    K.g *= K.gd;
                o = fm_sin_turns(K.ph) * K.g;
                if (K.click > 0.0005f) {
                    float nx = noise();
                    svf_run(&K.hc, &K.hs, nx);
                    o += SVF_HP(&K.hc, &K.hs, nx) * K.click;
                    K.click *= K.click_k;
                }
                drums += shape(o, k_shp) * k_out;
                if (++K.t > (int32_t)(3.0f * SR) || (K.t > (int32_t)(0.05f * SR) && K.g < 1e-5f))
                    K.on = 0;
            }
            /* hats */
            if (HC.left > 0) {
                float x0 = noise();
                svf_run(&HC.c, &HC.s, x0);
                drums += (x0 - HC.c.k * HC.s.v1 - HC.s.v2) * HC.g * h_out;
                HC.g *= HC.k;
                HC.left--;
            }
            if (HO.left > 0) {
                float x0 = noise();
                svf_run(&HO.c, &HO.s, x0);
                drums += (x0 - HO.c.k * HO.s.v1 - HO.s.v2) * HO.g * HO.choke * o_out;
                HO.g *= HO.k;
                if (HO.choke < 1.0f)
                    HO.choke *= 0.9972f;      /* tau 8 ms */
                HO.left--;
                if (HO.choke < 1e-4f)
                    HO.left = 0;
            }
            /* clap */
            if (C.left > 0) {
                float e = clap_env(), y;
                svf_run(&C.c, &C.s, noise());
                y = C.s.v1 * C.c.k * e;       /* the band, its peak at unity */
                drums += y * c_out;
                dsend += y * c_echo;
                rsend += y * c_space;
                C.t++;
                C.left--;
            }
            dsend += acid * a_echo;
            rsend += acid * a_space;
            /* the rise */
            if (R.on || R.g > 1e-4f) {
                float y;
                if (R.on) {
                    R.t += 1.0f;
                    R.g = 0.3f * fm_minf(R.t / (8.0f * SR), 1.0f);
                } else {
                    R.g *= 0.99955f;          /* tau 50 ms */
                }
                svf_run(&R.c, &R.s, noise());
                y = R.s.v1 * R.c.k * R.g;
                drums += y;
                dsend += y;
            }
            /* the echo: in, the loop's lowpass, feedback */
            dl_time += (dl_target - dl_time) * 0.0005f;
            {
                float rp = (float)dl_w - dl_time, fr, a0, a1;
                int32_t r0;
                if (rp < 0.0f)
                    rp += (float)DL_N;
                r0 = (int32_t)rp;
                fr = rp - (float)r0;
                a0 = (float)dl_buf[r0] * (1.0f / 8192.0f);
                a1 = (float)dl_buf[r0 + 1 < DL_N ? r0 + 1 : 0] * (1.0f / 8192.0f);
                svf_run(&dl_c, &dl_s, a0 + (a1 - a0) * fr);
                x = dsend + dl_s.v2 * dl_fb;
                dl_buf[dl_w] = (int16_t)fm_clampf(x * 8192.0f, -32767.0f, 32767.0f);
                if (++dl_w >= DL_N)
                    dl_w = 0;
            }
            /* the room: four combs, two allpasses a side */
            {
                float cs = 0.0f, in = rsend * 0.08f;
                float *cb = rv_comb;
                for (k = 0; k < RV_C; k++) {
                    float o = cb[rv_ci[k]];
                    rv_st[k] = o * 0.7f + rv_st[k] * 0.3f;
                    cb[rv_ci[k]] = in + rv_st[k] * 0.86f;
                    if (++rv_ci[k] >= RV_CL[k])
                        rv_ci[k] = 0;
                    cs += o;
                    cb += RV_CL[k];
                }
                l = cs;
                r = cs;
                cb = rv_ap;
                for (k = 0; k < 4; k++) {
                    float *v = k < 2 ? &l : &r, o = cb[rv_ai[k]];
                    cb[rv_ai[k]] = *v + o * 0.5f;
                    *v = o - *v;
                    if (++rv_ai[k] >= RV_AL[k])
                        rv_ai[k] = 0;
                    cb += RV_AL[k];
                }
            }
            mix = (acid * a_out + bass * b_out + drums + dl_s.v2) * 0.85f;
            wet = 0.55f;
            l = mix + l * wet;
            r = mix + r * wet;
            /* under water */
            if (under_fc < 18000.0f) {
                svf_run(&under_c, &under_s[0], (l + r) * 0.5f);
                l = r = under_s[0].v2;
            }
            /* the compressor (threshold -12 dB, ratio 5), then a soft ceiling */
            x = fm_maxf(fm_fabsf(l), fm_fabsf(r));
            comp_env += (x - comp_env) * (x > comp_env ? 0.0075f : 0.000189f);
            if ((j & 7u) == 0u)
                comp_g = comp_env > 0.25f ? fm_exp2f(fm_log2f(comp_env * 4.0f) * -0.8f) : 1.0f;
            gain_now += (gain - gain_now) * 0.004f;
            l = fm_tanhf(l * comp_g * 1.4f) * 0.8f;
            r = fm_tanhf(r * comp_g * 1.4f) * 0.8f;
            lr[2 * j] = (int32_t)(l * gain_now);
            lr[2 * j + 1] = (int32_t)(r * gain_now);
        }
    }
}

void app_panic(void)
{
    playing = 0;
    A.amp = 0.0f;
    A.gate = -1;
    B.amp = 0.0f;
    B.gate = 0;
    K.on = 0;
    HC.left = HO.left = C.left = 0;
}

static void transport(int on)
{
    if (on) {
        seq_step = 0;
        seq_left = 0.0f;
        A.last_sl = 0;
        B.f = 0.0f;
        step_count = 0;
        playing = 1;
    } else {
        playing = 0;
        queued = -1;
        acid_off();
        if (B.gate > B.t)
            B.gate = B.t;
    }
}

/* ------------------------------------------------------------- the store --- */
static void song_load(void)
{
    if (plat_store_load(OBJ_SONG, &song, sizeof song) != (int)sizeof song || !song_ok())
        load_preset(0);
}

void app_init(void)
{
    engine_init();
    song_load();
}

/* -------------------------------------------------------------- controls --- */
enum { K_P, K_WAVE, K_ETIME, K_BTYPE, K_BOCT, K_SWING, K_PUMP, K_FB, K_SCALE, K_ROOT, K_NONE };
enum { F_PC, F_HZA, F_HZB, F_KHZ, F_KMS, F_HZC, F_HZH };
typedef struct {
    uint8_t kind, idx, fmt;
    const char *label, *name, *help;
} ctl_t;
static const ctl_t CTL_ACID[] = {
    {K_P, 0, F_HZA, "Coupure", "Coupure", "Ouvre ou ferme le filtre. Fermé : sourd et rond. Ouvert : ça mord. Balaie-la pendant que ça tourne."},
    {K_P, 1, F_PC, "Réso", "Résonance", "Fait siffler le filtre autour de la coupure. Au-dessus de 85 % avec la Saturation à moitié : ça hurle."},
    {K_P, 2, F_PC, "Env.", "Enveloppe", "De combien le filtre s'ouvre à chaque note. À zéro : plat. À fond : chaque note fait « wow »."},
    {K_P, 3, F_PC, "Déclin", "Déclin", "Vitesse à laquelle le filtre se referme. Court : « tic tic » percussif. Long : « wouuu » qui traîne."},
    {K_P, 4, F_PC, "Accent", "Accent", "Force des pas accentués : plus fort et plus ouvert. À fond, ils claquent comme des coups de fouet."},
    {K_P, 5, F_PC, "Satur.", "Saturation", "Fait grésiller et grossir le son. À fond avec la Résonance haute : acid hard, très sale."},
    {K_P, 6, F_PC, "Écho", "Écho", "L'acide envoyée dans l'écho. Monte-le pendant les breaks, ou maintiens la touche Écho."},
    {K_P, 7, F_PC, "Espace", "Espace", "La réverbération : le son part au fond d'une grande salle. À fond, filtre fermé : vu du parking."},
    {K_P, 8, F_PC, "Volume", "Volume", "Niveau de l'acide dans le mix."},
    {K_WAVE, 0, 0, "Onde", "Onde", "La forme de l'oscillateur. Scie : l'acid classique, plein et brillant. Carré : plus creux, plus nasal."}};
static const ctl_t CTL_BASS[] = {
    {K_P, 0, F_HZB, "Coupure", "Coupure", "Fermée : grave rond, caché sous le kick. Ouverte : la basse grogne et s'entend partout."},
    {K_P, 1, F_PC, "Grain", "Grain", "Saturation de la basse : des harmoniques, donc elle s'entend même sur un petit haut-parleur."},
    {K_P, 2, F_PC, "Longueur", "Longueur", "Durée de chaque note. Court : rebondissant. Long : continu. Roulante + court : le groove techno."},
    {K_P, 3, F_PC, "Glissé", "Glissé", "Temps pour glisser d'une note à l'autre. À fond avec deux notes éloignées : sirène dans le grave."},
    {K_P, 4, F_PC, "Volume", "Volume", "Niveau de la basse dans le mix."},
    {K_BTYPE, 0, 0, "Son", "Son de basse", "Sub : grave pur. Rond : doux. Grogne : scie qui mord. Reese : deux scies qui frottent. Carré : creux."},
    {K_BOCT, 0, 0, "Octave", "Octave", "Profond : sous-grave. Grave : le réglage normal. Médium : la basse devient un riff."}};
static const ctl_t CTL_KICK[] = {
    {K_P, 0, F_KHZ, "Hauteur", "Hauteur", "La note du kick. Bas : il fait trembler. Haut : il tape plus sec. Accorde-le sur la tonique."},
    {K_P, 1, F_KMS, "Longueur", "Longueur", "Durée de la queue. À fond : un boom façon 808, qui laisse moins de place à la basse."},
    {K_P, 2, F_PC, "Attaque", "Attaque", "Le clic du début, qui fait passer le kick à travers tout le reste."},
    {K_P, 3, F_PC, "Dureté", "Dureté", "Saturation du kick. À fond et tempo à 150 : hard techno."},
    {K_P, 4, F_PC, "Volume", "Volume", "Niveau du kick."}};
static const ctl_t CTL_CLAP[] = {
    {K_P, 0, F_HZC, "Couleur", "Couleur", "Grave : clap épais. Aigu : clap fin et claquant."},
    {K_P, 1, F_PC, "Longueur", "Longueur", "Durée de la queue du clap."},
    {K_P, 2, F_PC, "Espace", "Espace", "Réverbération du clap. À fond pendant un break : le clap devient une cathédrale."},
    {K_P, 3, F_PC, "Volume", "Volume", "Niveau du clap."}};
static const ctl_t CTL_HAT[] = {
    {K_P, 0, F_HZH, "Brillance", "Brillance", "Couleur du charleston fermé. Bas : feutré. Haut : métallique."},
    {K_P, 1, F_PC, "Longueur", "Longueur", "Durée de chaque coup."},
    {K_P, 2, F_PC, "Volume", "Volume", "Niveau du charleston fermé."}};
static const ctl_t CTL_OPEN[] = {
    {K_P, 0, F_HZH, "Brillance", "Brillance", "Couleur du charleston ouvert."},
    {K_P, 1, F_PC, "Longueur", "Longueur", "Durée du souffle. Un charleston fermé le coupe net, comme sur une vraie batterie."},
    {K_P, 2, F_PC, "Volume", "Volume", "Niveau du charleston ouvert."}};
static const ctl_t CTL_GLO[] = {
    {K_SWING, 0, 0, "Swing", "Swing", "Retarde un pas sur deux : le groove balance. Entre 10 et 25 % ça roule, au-delà ça devient shuffle."},
    {K_PUMP, 0, 0, "Pompe", "Pompe", "À chaque kick, l'acide et la basse baissent puis remontent : c'est ce qui fait respirer le mix."},
    {K_FB, 0, 0, "Retours", "Retours d'écho", "Combien de fois l'écho se répète. Au-dessus de 70 % ça s'empile : garde un doigt sur Coupure."},
    {K_SCALE, 0, 0, "Gamme", "Gamme", "Les notes permises. Phrygien : sombre, très acid. Mineur, Dorien : chantant. Penta : jamais faux."},
    {K_ROOT, 0, 0, "Tonique", "Tonique", "La note de base du morceau. Tout se transpose avec : acide et basse restent ensemble."},
    {K_ETIME, 0, 0, "Temps", "Temps d'écho", "L'espacement des répétitions : 1/8, 3/16 (le pointé, qui rebondit) ou 1/4."}};
static const ctl_t *const CTLS[NT + 1] = {CTL_ACID, CTL_BASS, CTL_KICK, CTL_CLAP, CTL_HAT, CTL_OPEN, CTL_GLO};
static const uint8_t CTL_N[NT + 1] = {10, 7, 5, 4, 3, 3, 6};
#define GLO NT

static int32_t ctl_get(const ctl_t *c, uint32_t t)
{
    switch (c->kind) {
    case K_P: return song.prm[t][c->idx];
    case K_WAVE: return song.wave;
    case K_ETIME: return song.etime;
    case K_BTYPE: return song.btype;
    case K_BOCT: return song.boct;
    case K_SWING: return song.swing;
    case K_PUMP: return song.pump;
    case K_FB: return song.fb;
    case K_SCALE: return song.scale;
    case K_ROOT: return song.root;
    }
    return 0;
}
static void ctl_turn(const ctl_t *c, uint32_t t, int32_t e)
{
    int32_t v = ctl_get(c, t);
    switch (c->kind) {
    case K_P: song.prm[t][c->idx] = (uint8_t)clamp(v + e, 0, 100); break;
    case K_WAVE: song.wave = (uint8_t)clamp(v + e, 0, 1); break;
    case K_ETIME: song.etime = (uint8_t)clamp(v + e, 0, 2); break;
    case K_BTYPE: song.btype = (uint8_t)clamp(v + e, 0, 4); break;
    case K_BOCT: song.boct = (uint8_t)clamp(v + e, 0, 2); break;
    case K_SWING: song.swing = (uint8_t)clamp(v + e, 0, 60); break;
    case K_PUMP: song.pump = (uint8_t)clamp(v + e, 0, 100); break;
    case K_FB: song.fb = (uint8_t)clamp(v + e, 0, 90); break;
    case K_SCALE: song.scale = (uint8_t)clamp(v + e, 0, 3); break;
    case K_ROOT: song.root = (uint8_t)((v + e + 12) % 12); break;
    }
    song_dirty = 1;
}

/* --------------------------------------------------------------- text --- */
static uint32_t slen(const char *s)
{
    uint32_t n = 0;
    while (s[n])
        n++;
    return n;
}
static void cat(char *d, const char *s)
{
    while (*d)
        d++;
    while ((*d++ = *s++))
        ;
}
static void num(char *b, int32_t v)
{
    char t[12];
    int n = 0;
    uint32_t u = (uint32_t)(v < 0 ? -v : v);
    do
        t[n++] = (char)('0' + u % 10u);
    while ((u /= 10u) && n < 11);
    if (v < 0)
        *b++ = '-';
    while (n)
        *b++ = t[--n];
    *b = 0;
}
static void hz_text(char *b, float f)
{
    b[0] = 0;
    if (f < 999.5f) {
        num(b, (int32_t)(f + 0.5f));
        cat(b, " Hz");
    } else {
        int32_t d = (int32_t)(f / 100.0f + 0.5f);
        num(b, d / 10);
        cat(b, ",");
        num(b + slen(b), d % 10);
        cat(b, " kHz");
    }
}
static void ctl_text(const ctl_t *c, uint32_t t, char *b)
{
    int32_t v = ctl_get(c, t);
    float f = (float)v * 0.01f;
    b[0] = 0;
    switch (c->kind) {
    case K_P:
        switch (c->fmt) {
        case F_HZA: hz_text(b, fcA(f)); return;
        case F_HZB: hz_text(b, fcB(f)); return;
        case F_KHZ: hz_text(b, kEnd(f)); return;
        case F_HZC: hz_text(b, cTone(f)); return;
        case F_HZH: hz_text(b, hTone(f)); return;
        case F_KMS: num(b, (int32_t)(kTau(f) * 4000.0f + 0.5f)); cat(b, " ms"); return;
        }
        /* fall through */
    case K_SWING: case K_PUMP: case K_FB: num(b, v); cat(b, " %"); return;
    case K_WAVE: cat(b, WAVE_NAME[v]); return;
    case K_ETIME: cat(b, ETIME_NAME[v]); return;
    case K_BTYPE: cat(b, BTYPE_NAME[v]); return;
    case K_BOCT: cat(b, BOCT_NAME[v]); return;
    case K_SCALE: cat(b, SCALES[v].name); return;
    case K_ROOT: cat(b, NOTE_FR[v]); return;
    }
}
static int32_t ctl_frac(const ctl_t *c, uint32_t t, int32_t w)   /* the value as a length of w */
{
    static const int32_t MAX[K_NONE] = {100, 1, 2, 4, 2, 60, 100, 90, 3, 11};
    return ctl_get(c, t) * w / MAX[c->kind];
}

/* UTF-8 in the source, Latin-1 on the screen (the faces hold 32..255) */
static void lat1(char *o, const char *s, uint32_t max)
{
    uint32_t n = 0;
    while (*s && n + 1u < max) {
        uint32_t c = (uint8_t)*s++;
        if (c >= 0xC0u && c < 0xE0u && *s) {
            c = ((c & 0x1Fu) << 6) | ((uint8_t)*s++ & 0x3Fu);
        } else if (c >= 0xE0u && c < 0xF0u && s[0] && s[1]) {
            c = ((c & 0x0Fu) << 12) | (((uint8_t)s[0] & 0x3Fu) << 6) | ((uint8_t)s[1] & 0x3Fu);
            s += 2;
            c = c == 0x2019u ? '\'' : (c == 0x2013u || c == 0x2014u) ? '-' : '?';
        } else if (c >= 0x80u) {
            c = '?';
        }
        o[n++] = (char)c;
    }
    o[n] = 0;
}
static int32_t tx(int32_t x, int32_t y, const felucca_font_t *f, const char *s, uint16_t c)
{
    char b[160];
    lat1(b, s, sizeof b);
    return cv_text(x, y, f, b, c);
}
static int32_t tw(const felucca_font_t *f, const char *s)
{
    char b[160];
    lat1(b, s, sizeof b);
    return text_w(f, b);
}
/* s wrapped to width w, at most lines lines of height lh */
static void tx_wrap(int32_t x, int32_t y, int32_t w, int32_t lh, int32_t lines, const felucca_font_t *f, const char *s,
                    uint16_t c)
{
    char b[200], line[100];
    const char *p = b;
    lat1(b, s, sizeof b);
    while (*p && lines-- > 0) {
        const char *cut = 0, *q = p;
        uint32_t n;
        while (*q) {
            const char *e = q;
            while (*e && *e != ' ')
                e++;
            n = (uint32_t)(e - p);
            if (n >= sizeof line)
                break;
            memcpy(line, p, n);
            line[n] = 0;
            if (text_w(f, line) > w && cut)
                break;
            cut = e;
            if (!*e)
                break;
            q = e + 1;
        }
        if (!cut)
            cut = q;
        n = (uint32_t)(cut - p);
        if (n >= sizeof line)
            n = sizeof line - 1u;
        memcpy(line, p, n);
        line[n] = 0;
        if (lines == 0 && *cut) {             /* the last line, and more: it ends in an ellipsis-like dot */
            while (n > 0 && text_w(f, line) > w - 8) {
                line[--n] = 0;
            }
        }
        cv_text(x, y, f, line, c);
        y += lh;
        p = cut;
        while (*p == ' ')
            p++;
    }
}

/* -------------------------------------------------------------------- UI --- */
enum { M_PAS, M_JEU };
static const char *const GEST_NAME[NG] = {"Doubler", "Écho", "Coupure", "Roulement", "Montée", "Sous l'eau",
                                          "Solo basse", "Ouvre", "Boucle", "Variation", "Inventer"};
static const char *const GEST_HELP[NG] = {
    "Maintiens : chaque note d'acide est jouée deux fois. Ça accélère sans changer le tempo.",
    "Maintiens : l'acide et le clap partent dans un long écho qui se répète. Lâche : il s'éteint tout seul.",
    "Maintiens : le kick, le clap et l'open se taisent. Lâche sur le premier temps : le drop.",
    "Maintiens : roulement de clap qui monte et charleston à chaque pas. Parfait juste avant un drop.",
    "Maintiens : un souffle monte pendant 8 secondes. Lâche-le au sommet.",
    "Maintiens : tout le mix passe sous l'eau, filtré. Lâche : la lumière revient.",
    "Maintiens : il ne reste que le kick et la basse. Le moment pour respirer.",
    "Maintiens : le filtre de l'acide s'ouvre d'un coup. Lâche : il revient où tu l'avais laissé.",
    "Maintiens : le temps en cours se répète, façon bégaiement. Lâche : la boucle repart.",
    "Touche : change une ou deux notes de la piste. Le morceau évolue sans perdre son identité.",
    "Touche : une nouvelle mélodie, simple et accrocheuse, pour la piste Acide ou Basse."};
#define NPATB 4                           /* the pattern buttons: FX SEL ENV LFO */
static const uint8_t PAT_BTN[NPATB] = {B_FX, B_SEL, B_ENV, B_LFO};
static const char *const BTN_NAME[NB] = {"FX", "SEL", "ENV", "LFO", "EDIT", "GLO", "HOME", "SAVE", "ARP", "SEQ",
                                         "PLAY", "REC", "OCT-", "OCT+"};

static struct {
    uint32_t keys, btn;
    int32_t mode, page[NT + 1], glo, kb_oct;
    int32_t edit, edit_used, edit_was_on;  /* the step key held (-1 none); edited while held; it was on */
    int32_t jeu_key;                       /* JEU: the white key held (-1 none) */
    char help_t[64], help[200];
    uint32_t help_until, alert;
    int32_t preset, libi[NT];
    uint8_t dirty_top, dirty_grid, dirty_foot;
    int32_t shown_step;
    uint32_t shown_count;
} ui;

static void help(const char *t, const char *s, uint32_t ms)
{
    uint32_t i;
    for (i = 0; i + 1u < sizeof ui.help_t && t[i]; i++)
        ui.help_t[i] = t[i];
    ui.help_t[i] = 0;
    for (i = 0; i + 1u < sizeof ui.help && s && s[i]; i++)
        ui.help[i] = s[i];
    ui.help[i] = 0;
    ui.help_until = plat_ms() + ms;
    ui.alert = 0;
    ui.dirty_foot = 1;
}
static void alert(const char *t, const char *s)
{
    help(t, s, 3500u);
    ui.alert = 1;
}

void app_say(const char *a, const char *b)
{
    char t[96];
    help(a ? a : "", b ? b : "", 1500u);
    if (ann_on()) {
        t[0] = 0;
        cat(t, a ? a : "");
        if (b && b[0]) {
            cat(t, " ");
            cat(t, b);
        }
        ann_say(t, 0, ANN_NOW);
    }
}

static const uint8_t WK[16] = PLAT_WHITE_KEYS, BK[11] = PLAT_BLACK_KEYS;
static int32_t white_index(uint32_t k)
{
    int32_t i;
    for (i = 0; i < 16; i++)
        if (WK[i] == k)
            return i;
    return -1;
}
static int32_t black_index(uint32_t k)
{
    int32_t i;
    for (i = 0; i < 11; i++)
        if (BK[i] == k)
            return i;
    return -1;
}

static const ctl_t *page_ctl(int32_t slot, uint32_t *tr)
{
    uint32_t t = ui.glo ? GLO : song.track, i = (uint32_t)ui.page[t] * 4u + (uint32_t)slot;
    *tr = t;
    return i < CTL_N[t] ? &CTLS[t][i] : 0;
}
static int32_t npages(uint32_t t) { return (CTL_N[t] + 3) / 4; }

static void help_ctl(const ctl_t *c, uint32_t t)
{
    char v[24], h[64];
    ctl_text(c, t, v);
    h[0] = 0;
    cat(h, c->name);
    cat(h, "  ");
    cat(h, v);
    help(h, c->help, 4000u);
}

static void step_say(int32_t i)
{
    uint8_t s = song.st[song.pat][song.track][i];
    char h[64], v[12];
    h[0] = 0;
    cat(h, "Pas ");
    num(v, i + 1);
    cat(h, v);
    if (MEL(song.track) && (s & ST_ON)) {
        int32_t L = SCALES[song.scale].n, d = ST_DEG(s), o = d >= 0 ? d / L : -((-d + L - 1) / L);
        int32_t semi = (int32_t)song.root + SCALES[song.scale].iv[d - o * L];
        cat(h, " · ");
        cat(h, NOTE_FR[semi % 12]);
        if (s & ST_ACC)
            cat(h, " · accent");
        if (s & ST_SL)
            cat(h, " · glissé");
    }
    help(h, MEL(song.track) ? "OCT- / OCT+ : la note. REC : accent. ARP : glissé (la note se lie à la suivante)."
                            : "Touche à nouveau pour l'éteindre.", 3000u);
}

static void save_song(void)
{
    if (plat_store_save(OBJ_SONG, &song, sizeof song) == 0) {
        song_dirty = 0;
        help("Gardé", "Le morceau est en mémoire : il revient au prochain allumage.", 2000u);
    } else {
        alert("Sauvegarde impossible", "La mémoire n'a pas répondu. Réessaie dans un instant.");
    }
}

static void pattern_press(int32_t p)
{
    int32_t k, held = -1;
    for (k = 0; k < NPATB; k++)
        if (k != p && (ui.btn >> PAT_BTN[k] & 1u))
            held = k;
    if (held >= 0) {                      /* one held, another pressed: copy */
        uint32_t t, i;
        char h[32] = "Copie A vers A";
        for (t = 0; t < NT; t++)
            for (i = 0; i < 16u; i++)
                song.st[p][t][i] = song.st[held][t][i];
        song_dirty = 1;
        h[6] = (char)('A' + held);
        h[13] = (char)('A' + p);
        help(h, "Le pattern est copié. Change-le ensuite : la copie garde l'original intact.", 3000u);
        return;
    }
    if (playing && p != song.pat) {
        queued = p;
        help("Pattern en attente", "Il part à la fin de la mesure, pour rester dans le temps.", 2500u);
    } else {
        song.pat = (uint8_t)p;
        queued = -1;
        help(p == 0 ? "Pattern A" : p == 1 ? "Pattern B" : p == 2 ? "Pattern C" : "Pattern D",
             "A la boucle, B le sommet, C le break, D l'intro. Maintiens-en un, presse un autre : copie.",
             3000u);
    }
    song_dirty = 1;
    ui.dirty_grid = 1;
}

static void input(void)
{
    uint32_t keys = plat_keys(), btn = plat_buttons(), k, h = hold, now = plat_ms();
    int32_t e;
    uint32_t pressed = btn & ~ui.btn;
    int step_held = ui.edit >= 0 && MEL(song.track);
    /* buttons */
    for (k = 0; k < NB; k++) {
        if (!(pressed >> k & 1u))
            continue;
        switch (k) {
        case B_PLAY:
            transport(!playing);
            help(playing ? "Lecture" : "Arrêt", playing ? "SEQ : mode Jeu, les touches blanches transposent la boucle. Touches noires : les gestes."
                                                        : "Touche PLAY pour relancer, depuis le premier pas.", 2500u);
            break;
        case B_SEQ:
            ui.mode = !ui.mode;
            ui.edit = -1;
            ui.jeu_key = -1;
            transp = 0;
            help(ui.mode == M_JEU ? "Mode Jeu" : "Mode Pas",
                 ui.mode == M_JEU ? "Maintiens une touche blanche : la boucle monte ou descend dans la gamme. Fa du milieu : l'original."
                                  : "Les 16 touches blanches sont les 16 pas de la piste. Touche : allume ou éteint.",
                 4000u);
            break;
        case B_FX: pattern_press(0); break;
        case B_SEL: pattern_press(1); break;
        case B_ENV: pattern_press(2); break;
        case B_LFO: pattern_press(3); break;
        case B_EDIT: {
            uint32_t t = ui.glo ? GLO : song.track;
            char h2[32];
            ui.page[t] = (ui.page[t] + 1) % npages(t);
            h2[0] = 0;
            cat(h2, "Page ");
            num(h2 + slen(h2), ui.page[t] + 1);
            cat(h2, " / ");
            num(h2 + slen(h2), npages(t));
            help(h2, "K1 à K4 changent de rôle. EDIT encore : la page suivante.", 2000u);
            break;
        }
        case B_GLO:
            ui.glo = !ui.glo;
            help(ui.glo ? "Global" : TRACK_NAME[song.track],
                 ui.glo ? "K1-K4 : swing, pompe, retours, gamme. EDIT : tonique, temps d'écho. PRESET : un morceau."
                        : "K1 à K4 règlent le son de la piste. ALGO change de piste.", 3500u);
            break;
        case B_HOME:
            song.mute ^= (uint8_t)(1u << song.track);
            song_dirty = 1;
            help(song.mute >> song.track & 1u ? "Muet" : "Son", "HOME coupe ou rend le son de la piste choisie.", 2000u);
            break;
        case B_SAVE: save_song(); break;
        case B_REC:
            if (step_held) {
                song.st[song.pat][song.track][ui.edit] ^= ST_ACC;
                song.st[song.pat][song.track][ui.edit] |= ST_ON;
                ui.edit_used = 1;
                song_dirty = 1;
                step_say(ui.edit);
            } else {
                vary(song.track);
                song_dirty = 1;
                help("Variation", GEST_HELP[G_VAR], 3000u);
            }
            break;
        case B_ARP:
            if (step_held) {
                song.st[song.pat][song.track][ui.edit] ^= ST_SL;
                song.st[song.pat][song.track][ui.edit] |= ST_ON;
                ui.edit_used = 1;
                song_dirty = 1;
                step_say(ui.edit);
            } else if (MEL(song.track)) {
                invent(song.track);
                song_dirty = 1;
                help("Inventer", GEST_HELP[G_INV], 3000u);
            } else {
                invent(T_ACID);
                song_dirty = 1;
                help("Inventer · Acide", GEST_HELP[G_INV], 3000u);
            }
            break;
        case B_OCTDN:
        case B_OCTUP: {
            int32_t d = k == B_OCTUP ? 1 : -1;
            if (step_held) {
                uint8_t *s = &song.st[song.pat][song.track][ui.edit];
                int32_t deg = clamp(ST_DEG(*s) + d, -8, 23);
                *s = (uint8_t)((*s & (ST_ACC | ST_SL)) | ST_ON | (uint32_t)(deg + 8));
                ui.edit_used = 1;
                song_dirty = 1;
                step_say(ui.edit);
            } else if (ui.mode == M_JEU) {
                char h2[24] = "Octave ";
                ui.kb_oct = clamp(ui.kb_oct + d, -1, 1);
                cat(h2, ui.kb_oct > 0 ? "+1" : ui.kb_oct < 0 ? "-1" : "0");
                help(h2, "Le clavier transpose une octave plus haut ou plus bas.", 2000u);
            } else {
                song.root = (uint8_t)((song.root + 12 + (uint32_t)d) % 12u);
                song_dirty = 1;
                help_ctl(&CTL_GLO[4], GLO);
            }
            break;
        }
        }
        (void)BTN_NAME;
        ui.dirty_top = ui.dirty_grid = 1;
    }
    /* keys */
    for (k = 0; k < NKEYS; k++) {
        uint32_t bit = 1u << k;
        int32_t w = white_index(k), b = black_index(k);
        if ((keys & bit) && !(ui.keys & bit)) {             /* down */
            if (b >= 0) {
                if (b == G_VAR || b == G_INV) {
                    uint32_t t = MEL(song.track) ? song.track : T_ACID;
                    if (b == G_VAR)
                        vary(t);
                    else
                        invent(t);
                    song_dirty = 1;
                } else {
                    h |= 1u << b;
                }
                help(GEST_NAME[b], GEST_HELP[b], 3000u);
            } else if (ui.mode == M_JEU) {
                ui.jeu_key = w;
                transp = (w - 7) + ui.kb_oct * SCALES[song.scale].n;
            } else if (ui.edit < 0) {
                uint8_t *s = &song.st[song.pat][song.track][w];
                ui.edit = w;
                ui.edit_used = 0;
                ui.edit_was_on = (*s & ST_ON) != 0;
                if (!ui.edit_was_on) {
                    *s |= ST_ON;
                    song_dirty = 1;
                }
                step_say(w);
            }
            ui.dirty_grid = ui.dirty_top = 1;
        } else if (!(keys & bit) && (ui.keys & bit)) {      /* up */
            if (b >= 0) {
                h &= ~(1u << b);
            } else if (ui.mode == M_JEU) {
                if (ui.jeu_key == w) {
                    ui.jeu_key = -1;
                    transp = 0;
                }
            } else if (ui.edit == w) {
                if (ui.edit_was_on && !ui.edit_used) {
                    song.st[song.pat][song.track][w] &= (uint8_t)~ST_ON;
                    song_dirty = 1;
                }
                ui.edit = -1;
            }
            ui.dirty_grid = ui.dirty_top = 1;
        }
    }
    hold = h;
    /* encoders */
    for (k = 0; k < NE; k++) {
        if ((e = plat_enc((int)k)) == 0)
            continue;
        if (e > 1 || e < -1)
            e *= 2;                           /* a fast turn goes further */
        switch (k) {
        case EN_SELECT: {
            char h2[24];
            song.bpm = (uint8_t)clamp(song.bpm + e, 70, 200);
            song_dirty = 1;
            num(h2, song.bpm);
            cat(h2, " bpm");
            help(h2, "L'acid classique vit entre 125 et 140. À 150 et plus, ça devient de la hard.", 2500u);
            break;
        }
        case EN_ALGO:
            song.track = (uint8_t)((song.track + NT + (uint32_t)(e > 0 ? 1 : -1)) % NT);
            ui.edit = -1;
            ui.glo = 0;
            help(TRACK_NAME[song.track], MEL(song.track) ? "Une piste mélodique : touches blanches pour les pas, ARP invente une ligne."
                                                         : "Une piste de batterie : touches blanches pour les coups.", 2500u);
            break;
        case EN_PRESET:
            if (ui.glo) {
                ui.preset = (ui.preset + (int32_t)NPRESETS + (e > 0 ? 1 : -1)) % (int32_t)NPRESETS;
                load_preset((uint32_t)ui.preset);
                queued = -1;
                song_dirty = 1;
                ui.glo = 1;
                help(PRESETS[ui.preset].name, "Le morceau est chargé : A la boucle, B le sommet, C le break, D l'intro.", 3500u);
            } else {
                uint32_t t = song.track;
                ui.libi[t] = (ui.libi[t] + LIB_N[t] + (e > 0 ? 1 : -1)) % LIB_N[t];
                parse_line(t, LIB[t][ui.libi[t]].s, song.st[song.pat][t]);
                song_dirty = 1;
                help(LIB[t][ui.libi[t]].name, MEL(t) ? "Une ligne de la bibliothèque, dans la gamme du morceau. Tourne encore pour la suivante."
                                                     : "Un rythme de la bibliothèque. Tourne encore pour le suivant.", 3000u);
            }
            break;
        default: {
            uint32_t t;
            const ctl_t *c = page_ctl((int32_t)k - EN_K1, &t);
            if (c) {
                ctl_turn(c, t, (c->kind == K_P || c->kind == K_SWING || c->kind == K_PUMP || c->kind == K_FB)
                                   ? e : (e > 0 ? 1 : -1));
                help_ctl(c, t);
            }
        }
        }
        ui.dirty_top = ui.dirty_grid = ui.dirty_foot = 1;
    }
    if (ui.help_until && now >= ui.help_until) {
        ui.help_until = 0;
        ui.alert = 0;
        ui.dirty_foot = 1;
    }
    /* lights */
    {
        uint32_t lb = btn, lk = keys | (h ? 0u : 0u), p;
        int blink = (now / 250u) & 1u;
        if (playing)
            lb |= 1u << B_PLAY;
        if (ui.mode == M_JEU)
            lb |= 1u << B_SEQ;
        if (ui.glo)
            lb |= 1u << B_GLO;
        if (song.mute >> song.track & 1u)
            lb |= 1u << B_HOME;
        if (song_dirty)
            lb |= 1u << B_SAVE;
        lb |= 1u << PAT_BTN[song.pat];
        if (queued >= 0 && blink)
            lb |= 1u << PAT_BTN[queued];
        if (ui.mode == M_PAS) {
            for (p = 0; p < 16u; p++) {
                int on = (song.st[song.pat][song.track][p] & ST_ON) != 0;
                if ((int32_t)p == cur_step)
                    on = !on;
                if (on)
                    lk |= 1u << WK[p];
            }
        } else {
            lk |= 1u << WK[7];                /* the middle F: the loop as written */
        }
        for (p = 0; p < 11u; p++)
            if (h >> p & 1u)
                lk |= 1u << BK[p];
        plat_glow(1);
        plat_leds(lb, lk);
    }
    ui.keys = keys;
    ui.btn = btn;
}

void app_input_only(void) { input(); }

/* ---------------------------------------------------------------- drawing --- */
static void hline(int32_t x, int32_t y, int32_t w, uint16_t c) { cv_rect(x, y, w, 1, c); }
static void frame_rect(int32_t x, int32_t y, int32_t w, int32_t h, uint16_t c)
{
    cv_rect(x, y, w, 1, c);
    cv_rect(x, y + h - 1, w, 1, c);
    cv_rect(x, y, 1, h, c);
    cv_rect(x + w - 1, y, 1, h, c);
}

/* the head: title, tempo, the tracks (rows 0..71) */
static void draw_top(void)
{
    char t[16];
    int32_t x, i;
    cv_begin(240, 72, FOND);
    tx(12, 4, &FONT_PT, "Acide", INK);
    if (playing) {                        /* the pulse: a square on each beat */
        int on = (step_count > 0) && ((cur_step & 3) == 0);
        cv_rect(92, 30, 5, 5, on ? INK : PALE);
    } else {
        frame_rect(92, 30, 5, 5, PALE);
    }
    num(t, song.bpm);
    x = 196 - text_w(&FONT_PT, t);
    cv_text(x, 4, &FONT_PT, t, INK);
    tx(201, 12, &FONT_PL, "VN.8", GRIS);
    tx(201, 25, &FONT_PL, "bpm", PALE);
    hline(12, 44, 216, FILET);
    for (i = 0, x = 12; i < NT; i++) {
        int32_t xx = x, sel = !ui.glo && i == song.track, mu = song.mute >> i & 1u;
        tx(xx, 50, &FONT_PL, TRACK_NAME[i], sel ? INK : mu ? PALE : GRIS);
        if (sel)
            hline(xx, 66, tw(&FONT_PL, TRACK_NAME[i]), INK);
        if (mu)
            hline(xx, 58, tw(&FONT_PL, TRACK_NAME[i]), PALE);
        x += tw(&FONT_PL, TRACK_NAME[i]) + 11;
    }
    cv_blit(0, 0);
}

/* the steps, the patterns, the mode (rows 72..157) */
static void draw_grid(void)
{
    uint32_t t = song.track, p = song.pat, i;
    const uint8_t *st = song.st[p][t];
    int32_t cs = cur_step, x;
    char b[48], v[8];
    cv_begin(240, 86, FOND);
    for (i = 0; i < 16u; i++) {
        int32_t cx = 18 + (int32_t)i * 12 + (int32_t)(i / 4u) * 4;
        uint8_t s = st[i];
        int edit = ui.mode == M_PAS && (int32_t)i == ui.edit;
        if (MEL(t)) {
            /* the line drawn as notes: height by degree, accents taller, slides joined to the next */
            int32_t d = ST_DEG(s), y = 50 - clamp(d + 3, 0, 15) * 3;
            if (i == 0u)
                hline(18, 50 - 3 * 3, 204, TPALE);    /* the root */
            if (s & ST_ON) {
                int32_t hgt = (s & ST_ACC) ? 7 : 4;
                cv_rect(cx, y - hgt + 3, 9, hgt, INK);
                if (s & ST_SL)
                    cv_rect(cx + 9, y + 1, 3 + ((i & 3u) == 3u ? 4 : 0), 1, INK);
            } else {
                cv_rect(cx + 4, 51, 1, 1, PALE);
            }
            if (edit)
                frame_rect(cx - 2, 2, 13, 52, GRIS);
        } else {
            if (s & ST_ON)
                cv_rect(cx, 22, 9, 18, INK);
            else
                frame_rect(cx, 22, 9, 18, FILET);
            if (edit)
                frame_rect(cx - 2, 20, 13, 22, GRIS);
        }
        cv_rect(cx, 58, 9, (int32_t)i == cs ? 2 : 1, (int32_t)i == cs ? INK : FILET);
    }
    /* the patterns, the mode, the key */
    for (i = 0; i < 4u; i++) {
        char l[2] = {(char)('A' + i), 0};
        int32_t lx = 18 + (int32_t)i * 15;
        uint16_t c = i == p ? INK : (int32_t)i == queued ? GRIS : PALE;
        tx(lx, 66, &FONT_PL, l, c);
        if (i == p)
            hline(lx, 82, text_w(&FONT_PL, l), INK);
    }
    tx(86, 66, &FONT_PL, ui.mode == M_JEU ? "Jeu" : "Pas", INK);
    b[0] = 0;
    cat(b, NOTE_FR[song.root]);
    cat(b, " ");
    cat(b, SCALES[song.scale].name);
    if (ui.mode == M_JEU && transp) {
        cat(b, " · ");
        if (transp > 0)
            cat(b, "+");
        num(v, transp);
        cat(b, v);
    }
    x = 222 - tw(&FONT_PL, b);
    tx(x, 66, &FONT_PL, b, GRIS);
    cv_blit(0, 72);
}

/* the knobs, or the help (rows 158..239) */
static void draw_foot(void)
{
    uint32_t now = plat_ms(), i;
    cv_begin(240, 82, FOND);
    hline(12, 0, 216, FILET);
    if (ui.help_until && now < ui.help_until) {
        tx(12, 6, &FONT_PV, ui.help_t, ui.alert ? TERRE : INK);
        tx_wrap(12, 30, 216, 17, 3, &FONT_PS, ui.help, GRIS);
    } else {
        uint32_t t = ui.glo ? GLO : song.track;
        char b[32], v[8];
        for (i = 0; i < 4u; i++) {
            uint32_t tr;
            const ctl_t *c = page_ctl((int32_t)i, &tr);
            int32_t x = 12 + (int32_t)i * 56;
            char val[24];
            if (!c)
                continue;
            tx(x, 8, &FONT_PL, c->label, GRIS);
            ctl_text(c, tr, val);
            tx(x, 24, tw(&FONT_PV, val) > 52 ? &FONT_PS : &FONT_PV, val, INK);
            hline(x, 50, 48, FILET);
            cv_rect(x, 49, ctl_frac(c, tr, 48), 2, INK);
        }
        b[0] = 0;
        cat(b, ui.glo ? "Global" : TRACK_NAME[t]);
        cat(b, " · page ");
        num(v, ui.page[t] + 1);
        cat(b, v);
        cat(b, "/");
        num(v, npages(t));
        cat(b, v);
        tx(12, 60, &FONT_PL, b, PALE);
        tx(228 - tw(&FONT_PL, "K1 K2 K3 K4"), 60, &FONT_PL, "K1 K2 K3 K4", PALE);
    }
    cv_blit(0, 158);
}

void app_splash(void)
{
    int32_t w;
    cv_begin(240, 120, FOND);
    cv_blit(0, 0);
    cv_begin(240, 120, FOND);
    w = text_w(&FONT_PT, "Acide");
    cv_text((240 - w) / 2, 0, &FONT_PT, "Acide", INK);
    hline(100, 46, 40, FILET);
    w = tw(&FONT_PL, "VN.8");
    tx((240 - w) / 2, 56, &FONT_PL, "VN.8", GRIS);
    cv_blit(0, 80);
}

void app_ui_init(void)
{
    lcd_fill(0, 0, 240, 240, FOND);
    ui.edit = -1;
    ui.jeu_key = -1;
    ui.shown_step = -2;
    ui.dirty_top = ui.dirty_grid = ui.dirty_foot = 1;
    mel_rng ^= plat_ms() * 2654435761u + 1u;
    help("Bienvenue", "PLAY lance la boucle. Chaque bouton, touche ou molette s'explique ici quand tu le touches.", 6000u);
}

void app_frame(void)
{
    int32_t cs;
    input();
    ann_tick(plat_ms());
    cs = cur_step;
    if (cs != ui.shown_step) {
        ui.shown_step = cs;
        ui.dirty_grid = 1;
        if (cs < 0 || (cs & 3) == 0 || (cs & 3) == 1)
            ui.dirty_top = 1;               /* the pulse */
    }
    {
        static int32_t last_q = -2;
        if (queued != last_q) {
            last_q = queued;
            ui.dirty_grid = 1;
        }
    }
    if (ui.dirty_top) {
        ui.dirty_top = 0;
        draw_top();
    }
    if (ui.dirty_grid) {
        ui.dirty_grid = 0;
        draw_grid();
    }
    if (ui.dirty_foot) {
        ui.dirty_foot = 0;
        draw_foot();
    }
}

#ifdef PLAT_HOST
int app_expect(const char *what, int *got)
{
    if (!strcmp(what, "playing"))
        *got = playing;
    else if (!strcmp(what, "bpm"))
        *got = song.bpm;
    else if (!strcmp(what, "track"))
        *got = song.track;
    else if (!strcmp(what, "pat"))
        *got = song.pat;
    else if (!strcmp(what, "mode"))
        *got = ui.mode;
    else if (!strcmp(what, "root"))
        *got = song.root;
    else if (!strcmp(what, "transp"))
        *got = transp;
    else if (!strcmp(what, "dirty"))
        *got = song_dirty;
    else if (!strncmp(what, "step", 4))     /* stepN: the current track's step N, as stored */
        *got = song.st[song.pat][song.track][atoi(what + 4) & 15];
    else
        return 0;
    return 1;
}
#endif
