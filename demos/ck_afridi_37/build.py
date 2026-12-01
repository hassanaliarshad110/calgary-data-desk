#!/usr/bin/env python3
"""Cricket Kahani — Shahid Afridi's 37-ball hundred (Pakistan v Sri Lanka, Nairobi, 4 Oct 1996), with the bat he says was Sachin Tendulkar's.
Vertical 1080x1920.   python3 build.py [timeline|render|mix|cover|all]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../ck_kit')); import ckbuild
# (shot, 'at' seconds after the shot starts | 'rel' fraction of the voice line, position, sound in render/audio.py, gain[, args])
SEQ = [int(c) for c in '0610400600661166264400661411041606024100']   # the innings ball by ball (Wisden match report)
def ball_f(i): return 0.30 + 0.26 * i / 17 if i < 18 else 0.572 + 0.108 * (i - 18) / 18 if i < 37 else 0.695 + 0.012 * (i - 37)
CUES = [
    ('s0', 'at', 0.03, 'whoosh', 0.5, 0.4), ('s0', 'at', 0.3, 'thud', 0.5), ('s0', 'at', 0.3, 'impact_boom', 0.42, 1.2),
    ('s0', 'rel', 0.36, 'whoosh', 0.45, 0.5), ('s0', 'rel', 0.41, 'pop', 0.25), ('s0', 'rel', 0.59, 'pop', 0.25),
    ('s0', 'rel', 0.82, 'thud', 0.55), ('s0', 'rel', 0.82, 'impact_boom', 0.4, 1.2), ('s0', 'rel', 0.83, 'ding', 0.28, 1047),
    ('s1', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s1', 'at', 0.18, 'pop', 0.3), ('s1', 'rel', 0.38, 'pop', 0.3),
    ('s1', 'rel', 0.7, 'thud', 0.45), ('s1', 'rel', 0.71, 'chime_up', 0.28), ('s1', 'rel', 0.72, 'cheer', 0.3),
    ('s2', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s2', 'at', 0.14, 'pop', 0.3), ('s2', 'rel', 0.17, 'pop', 0.3),
    ('s2', 'rel', 0.36, 'pop', 0.3), ('s2', 'rel', 0.37, 'chime_up', 0.25), ('s2', 'rel', 0.67, 'thud', 0.45), ('s2', 'rel', 0.86, 'bonk', 0.3),
    ('s3', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s3', 'at', 0.2, 'pop', 0.3), ('s3', 'rel', 0.24, 'whoosh', 0.3, 0.4), ('s3', 'rel', 0.32, 'pop', 0.3),
    ('s3', 'rel', 0.66, 'pop', 0.35), ('s3', 'rel', 0.74, 'magic_sparkle', 0.3, 1.2), ('s3', 'rel', 0.86, 'ding', 0.25, 1319),
    ('s4', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s4', 'at', 0.15, 'pop', 0.3),
] + [('s4', 'rel', ball_f(i), 'ticker_blip', 0.2) for i in range(40)] + [('s4', 'rel', ball_f(i), 'thud', 0.3) for i in range(40) if SEQ[i] == 6] + [
    ('s4', 'rel', 0.56, 'ding', 0.28, 1047), ('s4', 'rel', 0.68, 'impact_boom', 0.45, 1.3), ('s4', 'rel', 0.685, 'chime_up', 0.3), ('s4', 'rel', 0.685, 'cheer', 0.45),
    ('s4', 'rel', 0.82, 'pop', 0.3), ('s4', 'rel', 0.93, 'pop', 0.3),
    ('s5', 'at', 0.1, 'swoosh_news', 0.35, 0.8), ('s5', 'rel', 0.1, 'whoosh', 0.3, 0.4), ('s5', 'rel', 0.3, 'whoosh', 0.3, 0.4), ('s5', 'rel', 0.46, 'pop', 0.3),
] + [('s5', 'rel', 0.49 + (i + 0.55) * 0.35 / 11, 'bonk', 0.28) for i in range(11)] + [
    ('s5', 'rel', 0.9, 'impact_boom', 0.45, 1.3), ('s5', 'rel', 0.9, 'thud', 0.5), ('s5', 'rel', 0.91, 'chime_up', 0.3),
    ('s6', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s6', 'at', 0.2, 'camera_shutter', 0.35), ('s6', 'rel', 0.3, 'thud', 0.4), ('s6', 'rel', 0.34, 'pop', 0.3),
    ('s6', 'rel', 0.44, 'ding', 0.25, 1047), ('s6', 'rel', 0.7, 'thud', 0.45), ('s6', 'rel', 0.7, 'pop', 0.3), ('s6', 'rel', 0.97, 'pop', 0.3),
    ('s7', 'at', 0.1, 'swoosh_news', 0.4, 0.8), ('s7', 'at', 0.3, 'cheer', 0.3), ('s7', 'at', 1.25, 'pop', 0.35),
    ('s7', 'rel', 0.53, 'chime_up', 0.35), ('s7', 'rel', 0.58, 'pop', 0.3), ('s7', 'rel', 0.64, 'pop', 0.3), ('s7', 'rel', 0.69, 'pop', 0.3),
]
ckbuild.run(__file__, out='CricketKahani_Afridi_37_Ball_Hundred.mp4', cues=CUES, music=('documentary', 96), prefix='hi_afr', gap=0.06, tail_end=1.5, cut=0.53)
