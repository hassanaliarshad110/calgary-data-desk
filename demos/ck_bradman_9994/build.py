#!/usr/bin/env python3
"""Cricket Kahani — Bradman's last Test innings (The Oval, London, 14 Aug 1948): 4 runs short of a 100 average.
Vertical 1080x1920.   python3 build.py [timeline|render|mix|cover|all]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../ck_kit')); import ckbuild
# (shot, 'at' seconds | 'rel' fraction of the voice line, position, sound in render/audio.py, gain[, args])
CUES = [
    ('s0', 'at', 0.03, 'whoosh', 0.5, 0.4), ('s0', 'at', 0.3, 'thud', 0.5),
    ('s0', 'at', 1.53, 'impact_boom', 0.4, 1.2), ('s0', 'at', 1.56, 'ding', 0.28, 1047), ('s0', 'at', 2.3, 'pop', 0.25),
    ('s0', 'at', 4.06, 'riser', 0.16, 0.9), ('s0', 'at', 4.98, 'whoosh', 0.4, 0.4),
    ('s0', 'at', 5.4, 'bonk', 0.5), ('s0', 'at', 5.4, 'thud', 0.55), ('s0', 'at', 5.42, 'impact_boom', 0.45, 1.3),
    ('s1', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s1', 'at', 0.18, 'pop', 0.3), ('s1', 'at', 2.1, 'pop', 0.3),
    ('s1', 'at', 4.1, 'thud', 0.45), ('s1', 'at', 4.2, 'chime_up', 0.28),
    ('s2', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s2', 'at', 0.3, 'ticker_blip', 0.25), ('s2', 'at', 0.5, 'ticker_blip', 0.25),
    ('s2', 'at', 0.9, 'thud', 0.5), ('s2', 'at', 0.9, 'impact_boom', 0.4, 1.2), ('s2', 'at', 1.65, 'pop', 0.25),
    ('s2', 'at', 2.94, 'whoosh', 0.4, 0.4), ('s2', 'at', 3.77, 'impact_boom', 0.4, 1.2), ('s2', 'at', 3.8, 'ding', 0.28, 1047),
    ('s2', 'at', 5.31, 'pop', 0.35), ('s2', 'at', 5.36, 'chime_up', 0.28),
    ('s3', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s3', 'at', 0.15, 'pop', 0.3), ('s3', 'at', 0.3, 'cheer', 0.4), ('s3', 'at', 2.0, 'cheer', 0.3),
    ('s3', 'at', 3.3, 'pop', 0.3), ('s3', 'at', 4.85, 'pop', 0.3), ('s3', 'at', 6.01, 'cheer', 0.55), ('s3', 'at', 6.01, 'impact_boom', 0.4, 1.2), ('s3', 'at', 6.6, 'cheer', 0.4),
    ('s4', 'at', 0.1, 'swoosh_news', 0.35, 0.8),
] + [('s4', 'at', 0.35 + i * 0.13, 'ticker_blip', 0.2) for i in range(8)] + [
    ('s4', 'at', 1.45, 'ding', 0.28, 1047), ('s4', 'at', 1.55, 'pop', 0.25), ('s4', 'at', 1.75, 'pop', 0.25),
    ('s4', 'at', 3.35, 'thud', 0.45), ('s4', 'at', 3.4, 'pop', 0.3),
    ('s4', 'at', 4.5, 'impact_boom', 0.45, 1.3), ('s4', 'at', 4.5, 'thud', 0.5), ('s4', 'at', 4.95, 'pop', 0.25),
    ('s5', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s5', 'at', 0.12, 'pop', 0.3), ('s5', 'at', 0.65, 'pop', 0.3), ('s5', 'at', 2.35, 'pop', 0.3),
    ('s5', 'at', 3.15, 'whoosh', 0.3, 0.3), ('s5', 'at', 3.7, 'thud', 0.25), ('s5', 'at', 3.95, 'bonk', 0.45),
    ('s5', 'at', 5.0, 'heartbeat', 0.4), ('s5', 'at', 5.75, 'whoosh', 0.3, 0.3), ('s5', 'at', 6.35, 'thud', 0.25),
    ('s5', 'at', 6.65, 'slap', 0.55), ('s5', 'at', 6.65, 'bonk', 0.5), ('s5', 'at', 6.67, 'impact_boom', 0.5, 1.5),
    ('s5', 'at', 8.02, 'thud', 0.5), ('s5', 'at', 8.05, 'ding', 0.3, 523),
    ('s6', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s6', 'at', 0.2, 'camera_shutter', 0.35), ('s6', 'at', 0.9, 'pop', 0.25),
    ('s6', 'at', 1.8, 'thud', 0.45), ('s6', 'at', 2.6, 'pop', 0.25), ('s6', 'at', 4.5, 'riser', 0.16, 1.2),
    ('s6', 'at', 5.9, 'impact_boom', 0.5, 1.6), ('s6', 'at', 5.95, 'chime_up', 0.32), ('s6', 'at', 6.25, 'pop', 0.25), ('s6', 'at', 6.5, 'pop', 0.25),
    ('s7', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s7', 'at', 0.25, 'pop', 0.25), ('s7', 'at', 0.95, 'thud', 0.4), ('s7', 'at', 2.96, 'pop', 0.3),
    ('s7', 'at', 4.85, 'chime_up', 0.35), ('s7', 'at', 5.2, 'pop', 0.3), ('s7', 'at', 5.8, 'pop', 0.3), ('s7', 'at', 6.2, 'pop', 0.3),
]
ckbuild.run(__file__, out='CricketKahani_Bradman_99_94.mp4', cues=CUES, music=('documentary', 80), prefix='hi_brad', gap=0.1, tail_end=1.7, cut=0.52)
