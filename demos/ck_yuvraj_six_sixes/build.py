#!/usr/bin/env python3
"""Cricket Kahani — Yuvraj Singh's six sixes in an over (India v England, ICC World Twenty20, Kingsmead, Durban, 19 Sep 2007).
Vertical 1080x1920.   python3 build.py [timeline|render|mix|cover|all]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../ck_kit')); import ckbuild
# (shot, 'at' seconds after the shot starts | 'rel' fraction of the voice line, position, sound in render/audio.py, gain[, args])
V0, V = 0.6, 0.15                                   # where the voice starts inside the first shot / the other shots
T6 = [V + x for x in (3.62, 4.2, 5.0, 5.95, 6.32, 7.0)]   # the six sixes land on these moments of s4 (same list as scenes.js)
HIT = [V + 2.55 + i * 0.3 for i in range(5)]        # the five sixes of the flashback (s2)
END = V + 8.907 * 0.47                              # the end card starts here in s7
CUES = [
    ('s0', 'at', 0.03, 'whoosh', 0.5, 0.4), ('s0', 'at', V0 + 0.69, 'pop', 0.3), ('s0', 'at', V0 + 1.3, 'thud', 0.55), ('s0', 'at', V0 + 1.3, 'impact_boom', 0.42, 1.2),
] + [('s0', 'at', V0 + 1.3 + i * 0.09, 'ticker_blip', 0.25) for i in range(6)] + [
    ('s0', 'at', V0 + 1.85, 'thud', 0.45), ('s0', 'at', V0 + 1.86, 'ding', 0.26, 1047), ('s0', 'at', V0 + 2.89, 'bonk', 0.32), ('s0', 'at', V0 + 3.07, 'bonk', 0.32), ('s0', 'at', V0 + 4.35, 'thud', 0.5),
    ('s1', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s1', 'at', 0.18, 'pop', 0.3), ('s1', 'at', V + 1.55, 'pop', 0.3), ('s1', 'at', V + 3.14, 'thud', 0.45), ('s1', 'at', V + 3.15, 'chime_up', 0.28),
    ('s1', 'at', V + 3.16, 'cheer', 0.3), ('s1', 'at', V + 4.66, 'pop', 0.35),
    ('s2', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s2', 'at', 0.12, 'pop', 0.3), ('s2', 'at', V + 1.66, 'pop', 0.3), ('s2', 'at', V + 2.2, 'ticker_blip', 0.25),
] + [('s2', 'at', h, 'thud', 0.42) for h in HIT] + [('s2', 'at', h + 0.2, 'ticker_blip', 0.25) for h in HIT] + [
    ('s2', 'at', V + 4.05, 'impact_boom', 0.4, 1.2), ('s2', 'at', V + 4.05, 'bonk', 0.3),
    ('s3', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s3', 'at', 0.14, 'pop', 0.3), ('s3', 'at', V + 1.29, 'pop', 0.3), ('s3', 'at', V + 2.25, 'thud', 0.4), ('s3', 'at', V + 2.26, 'ding', 0.22, 1047),
    ('s3', 'at', V + 2.75, 'thud', 0.4), ('s3', 'at', V + 2.76, 'ding', 0.22, 1175), ('s3', 'at', V + 3.43, 'bonk', 0.34), ('s3', 'at', V + 3.58, 'bonk', 0.34), ('s3', 'at', V + 4.6, 'whoosh', 0.3, 0.4),
    ('s3', 'at', V + 4.75, 'pop', 0.35), ('s3', 'at', V + 4.76, 'ding', 0.22, 1319),
    ('s4', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s4', 'at', V + 0.02, 'pop', 0.3), ('s4', 'at', V + 0.84, 'pop', 0.25),
] + [('s4', 'at', x - 0.5, 'thud', 0.55) for x in T6] + [('s4', 'at', x - 0.5, 'whoosh', 0.28, 0.45) for x in T6] + [('s4', 'at', x, 'ding', 0.26, 880 * 2 ** (i / 6)) for i, x in enumerate(T6)] + [
    ('s4', 'at', T6[0], 'cheer', 0.25), ('s4', 'at', T6[2], 'cheer', 0.3), ('s4', 'at', T6[4], 'cheer', 0.35), ('s4', 'at', T6[5], 'impact_boom', 0.45, 1.2), ('s4', 'at', T6[5], 'cheer', 0.5),
    ('s5', 'at', 0.05, 'swoosh_news', 0.35, 0.8),
] + [('s5', 'at', 0.08 + i * 0.07, 'ticker_blip', 0.25) for i in range(6)] + [
    ('s5', 'at', V + 0.62, 'thud', 0.5), ('s5', 'at', V + 0.62, 'impact_boom', 0.4, 1.2), ('s5', 'at', V + 2.21, 'thud', 0.45), ('s5', 'at', V + 2.22, 'chime_up', 0.28), ('s5', 'at', V + 3.77, 'pop', 0.35),
    ('s5', 'at', V + 5.3, 'pop', 0.3), ('s5', 'at', V + 7.32, 'whoosh', 0.3, 0.8), ('s5', 'at', V + 7.67, 'pop', 0.3), ('s5', 'at', V + 8.22, 'ding', 0.25, 1319),
    ('s6', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s6', 'at', 0.2, 'camera_shutter', 0.35), ('s6', 'at', 0.5, 'thud', 0.35), ('s6', 'at', V + 0.3, 'cheer', 0.25), ('s6', 'at', V + 2.57, 'pop', 0.35),
    ('s6', 'at', V + 3.91, 'thud', 0.45), ('s6', 'at', V + 4.95, 'whoosh', 0.35, 0.5), ('s6', 'at', V + 5.2, 'camera_shutter', 0.35), ('s6', 'at', V + 5.25, 'chime_up', 0.3),
    ('s7', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s7', 'at', V + 0.05, 'pop', 0.3), ('s7', 'at', V + 0.75, 'pop', 0.35), ('s7', 'at', V + 1.6, 'pop', 0.25),
    ('s7', 'at', END, 'cheer', 0.3), ('s7', 'at', END + 0.05, 'chime_up', 0.35), ('s7', 'at', END + 0.4, 'pop', 0.3), ('s7', 'at', END + 1.0, 'pop', 0.3), ('s7', 'at', END + 1.4, 'pop', 0.3),
]
ckbuild.run(__file__, out='CricketKahani_Yuvraj_Six_Sixes.mp4', cues=CUES, music=('documentary', 100), prefix='hi_yuv', gap=0.06, tail_end=1.5, cut=0.47)
