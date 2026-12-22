/* SPDX-License-Identifier: MIT
 * Copyright (C) 2026 VN.8 */
/* ACIDE VN.8 for the M-VAVE FM-1: a 303-style acid line, a bass, kick, clap and two hats on a 16-step sequencer,
 * four patterns, live gestures and transposition from the keys. Built on fm1-base (MPL-2.0, ../base).
 * This header is the app's half of the contract with the platform (device/unity.c, host/plat_host.c). */
#pragma once
#include <stdint.h>
#include "plat.h"

#define APP_NAME "ACIDE"
#define APP_SPLASH_RGB RGB(255, 255, 255)
#define APP_BLOCK 256u                   /* frames per audio block: 5.8 ms at 44.1 kHz */
#define APP_SPLASH                       /* the first screen: the VN.8 card */
void app_splash(void);

/* the store: the song (settings, sounds, four patterns) and the panel calibration (the platform's) */
enum { OBJ_SONG, OBJ_PANEL, OBJ_NOBJ };
#define APP_STORE_MAP {0xFC000u, 0xDC000u}

/* the contract: the platform calls these */
void app_init(void);
void app_render(int32_t *lr, uint32_t n, uint32_t master_q12);
void app_panic(void);
void app_ui_init(void);
void app_frame(void);
void app_input_only(void);
void app_say(const char *a, const char *b);

/* the host simulator's checks (host/plat_host.c "expect") */
#define APP_HOST_EXPECT
int app_expect(const char *what, int *got);
