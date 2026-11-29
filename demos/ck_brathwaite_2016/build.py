#!/usr/bin/env python3
"""Cricket Kahani — Brathwaite's four sixes (World T20 final, Eden Gardens, Kolkata, 3 Apr 2016).
Vertical 1080x1920.   python3 build.py [timeline|render|mix|cover|all]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../ck_kit')); import ckbuild
# (shot, 'at' seconds | 'rel' fraction of the voice line, position, sound in render/audio.py, gain[, args])
L5 = [0.9, 2.75, 4.6, 6.4]  # when each six lands in s5 (seconds into the shot)
CUES = [
    ('s0', 'at', 0.03, 'whoosh', 0.5, 0.4),
    ('s0', 'at', 0.3, 'impact_boom', 0.4, 1.2),
    ('s0', 'at', 0.34, 'thud', 0.55),
] + [('s0', 'at', 1.2 + i * 0.12, 'ticker_blip', 0.22) for i in range(4)] + [
    ('s0', 'at', 3.2, 'riser', 0.16, 1.3),
] + [('s0', 'at', 4.0 + i * 0.09, 'pop', 0.3) for i in range(4)] + [('s0', 'at', 4.55 + i * 0.13, 'bonk', 0.4) for i in range(4)] + [
    ('s0', 'at', 4.55, 'cheer', 0.4),
    ('s0', 'at', 4.85, 'impact_boom', 0.45, 1.3),
    ('s1', 'at', 0.1, 'swoosh_news', 0.4, 0.8),
    ('s1', 'at', 0.18, 'pop', 0.3),
    ('s1', 'at', 1.94, 'pop', 0.3),
    ('s1', 'at', 3.45, 'thud', 0.45),
    ('s1', 'at', 3.75, 'chime_up', 0.3),
    ('s1', 'at', 4.98, 'whoosh', 0.4, 0.4),
    ('s1', 'at', 5.02, 'pop', 0.35),
    ('s2', 'at', 0.1, 'swoosh_news', 0.35, 0.8),
] + [('s2', 'at', 0.3 + i * 0.2, 'ticker_blip', 0.25) for i in range(3)] + [
    ('s2', 'at', 1.35, 'pop', 0.3),
    ('s2', 'at', 2.54, 'whoosh', 0.4, 0.4),
    ('s2', 'at', 3.9, 'impact_boom', 0.45, 1.3),
    ('s2', 'at', 3.9, 'thud', 0.5),
    ('s2', 'at', 4.25, 'pop', 0.3),
    ('s2', 'at', 5.92, 'bonk', 0.5),
    ('s2', 'at', 5.95, 'thud', 0.45),
    ('s2', 'at', 6.22, 'pop', 0.3),
    ('s3', 'at', 0.1, 'swoosh_news', 0.35, 0.8),
    ('s3', 'at', 0.15, 'pop', 0.3),
    ('s3', 'at', 1.91, 'ding', 0.3, 1047),
    ('s3', 'at', 3.88, 'heartbeat', 0.4),
    ('s3', 'at', 4.2, 'riser', 0.16, 0.85),
    ('s3', 'at', 5.05, 'impact_boom', 0.45, 1.3),
    ('s3', 'at', 5.05, 'thud', 0.5),
    ('s3', 'at', 5.45, 'pop', 0.3),
    ('s4', 'at', 0.1, 'swoosh_news', 0.35, 0.8),
    ('s4', 'at', 0.14, 'pop', 0.3),
    ('s4', 'at', 0.7, 'pop', 0.35),
    ('s4', 'at', 2.5, 'whoosh', 0.4, 0.4),
    ('s4', 'at', 2.52, 'pop', 0.35),
    ('s4', 'at', 4.26, 'thud', 0.5),
    ('s4', 'at', 4.28, 'ding', 0.3, 1227),
    ('s4', 'at', 5.1, 'heartbeat', 0.4),
    ('s4', 'at', 6.0, 'heartbeat', 0.45),
]
for l in L5: CUES += [('s5', 'at', max(0.02, l - 1.1), 'whoosh', 0.3, 0.3), ('s5', 'at', l - 0.75, 'slap', 0.5), ('s5', 'at', l - 0.75, 'bonk', 0.4), ('s5', 'at', l, 'impact_boom', 0.4, 1.1), ('s5', 'at', l, 'cheer', 0.45), ('s5', 'at', l + 0.05, 'ding', 0.28, 1047)]
CUES += [
    ('s5', 'at', 7.68, 'impact_boom', 0.5, 1.6),
    ('s5', 'at', 7.68, 'cheer', 0.6),
    ('s5', 'at', 7.78, 'chime_up', 0.32),
    ('s5', 'at', 8.3, 'cheer', 0.4),
    ('s6', 'at', 0.1, 'swoosh_news', 0.35, 0.8),
    ('s6', 'at', 0.15, 'pop', 0.3),
    ('s6', 'at', 0.3, 'cheer', 0.3),
    ('s6', 'at', 1.45, 'pop', 0.3),
    ('s6', 'at', 3.61, 'pop', 0.35),
    ('s6', 'at', 5.09, 'thud', 0.5),
    ('s6', 'at', 7.01, 'impact_boom', 0.45, 1.3),
    ('s6', 'at', 7.01, 'cheer', 0.5),
    ('s6', 'at', 7.1, 'chime_up', 0.3),
    ('s7', 'at', 0.1, 'swoosh_news', 0.45, 0.8),
    ('s7', 'at', 0.55, 'thud', 0.5),
    ('s7', 'at', 0.92, 'pop', 0.3),
    ('s7', 'at', 0.36, 'pop', 0.25),
    ('s7', 'at', 1.45, 'pop', 0.35),
    ('s7', 'at', 4.1, 'chime_up', 0.35),
    ('s7', 'at', 4.5, 'pop', 0.3),
    ('s7', 'at', 5.1, 'pop', 0.3),
    ('s7', 'at', 5.5, 'pop', 0.3),
]
ckbuild.run(__file__, out='CricketKahani_Brathwaite_4_Sixes_2016.mp4', cues=CUES, music=('documentary', 100), prefix='hi_brath', gap=0.08, tail_end=1.5, cut=0.46)
