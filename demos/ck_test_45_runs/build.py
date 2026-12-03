#!/usr/bin/env python3
"""Cricket Kahani — 1877 and 1977: the first Test and the Centenary Test, both won by Australia by 45 runs (Melbourne Cricket Ground).
Vertical 1080x1920.   python3 build.py timeline, then python3 build.py [render|mix|cover]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py.
The sound cues are placed with the same fractions of each voice line that scenes.js uses (VR), so run the timeline step first."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../ck_kit')); import ckbuild
CUT = 0.66                                           # the end card starts at this fraction of the last voice line ("Agli kahani")
TL = json.load(open(f'{HERE}/timeline.json'))['shots'] if os.path.exists(f'{HERE}/timeline.json') else [{'vo_at': 0.15, 'vo': 6.0}] * 8
def R(i, f, off=0.0): return TL[i]['vo_at'] + TL[i]['vo'] * f + off      # seconds into shot i (same as VR in scenes.js)
def c(i, at, name, g, *arg): return (f's{i}', 'at', at, name, g) + arg
tC0, tC1 = R(2, 0.1), R(2, 0.37); HIT = [tC0 + 0.15 + j * (tC1 - tC0 - 0.15) / 5 for j in range(5)]      # Bannerman's strokes (s2)
tR0, tR1, tL0, tL1 = R(5, 0.27), R(5, 0.61), R(5, 0.67), R(5, 0.96)                                        # Randall's runs, Lillee's wickets (s5)
va = TL[7]['vo_at']; END = R(7, CUT); L7 = END - va; tQ = va + L7 * 0.6
CUES = [
    c(0, 0.03, 'whoosh', 0.5, 0.4), c(0, 0.12, 'pop', 0.3), c(0, R(0, 0.355), 'pop', 0.3), c(0, R(0, 0.55), 'ding', 0.26, 1047),
    c(0, R(0, 0.62), 'thud', 0.55), c(0, R(0, 0.62), 'impact_boom', 0.42, 1.2), c(0, R(0, 0.62, 0.16), 'thud', 0.45), c(0, R(0, 0.62, 0.45), 'thud', 0.5), c(0, R(0, 0.62, 0.8), 'pop', 0.3),
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.16, 'pop', 0.3), c(1, R(1, 0.25), 'pop', 0.3), c(1, R(1, 0.42), 'pop', 0.3),
    c(1, R(1, 0.75), 'thud', 0.45), c(1, R(1, 0.75), 'chime_up', 0.28), c(1, R(1, 0.75, 0.5), 'pop', 0.3), c(1, R(1, 0.75, 0.8), 'pop', 0.3),
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.06, 'pop', 0.3), c(2, 0.2, 'pop', 0.3),
] + [c(2, h, 'thud', 0.45) for h in HIT] + [c(2, h + 0.12, 'ticker_blip', 0.25) for h in HIT] + [
    c(2, R(2, 0.42), 'chime_up', 0.3), c(2, R(2, 0.42), 'cheer', 0.25), c(2, R(2, 0.42, 0.55), 'pop', 0.3),
    c(2, R(2, 0.76), 'bonk', 0.4), c(2, R(2, 0.76), 'thud', 0.5), c(2, R(2, 0.88), 'thud', 0.55),
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, 0.16, 'pop', 0.3), c(3, R(3, 0.2), 'ticker_blip', 0.3), c(3, R(3, 0.46), 'thud', 0.55), c(3, R(3, 0.46), 'impact_boom', 0.4, 1.2),
    c(3, R(3, 0.46, 0.45), 'pop', 0.3), c(3, R(3, 0.62), 'pop', 0.35), c(3, R(3, 0.8), 'ding', 0.28, 1319), c(3, R(3, 0.8), 'thud', 0.45), c(3, R(3, 0.8, 0.3), 'thud', 0.5), c(3, R(3, 0.8, 0.3), 'cheer', 0.28),
    c(4, 0.1, 'swoosh_news', 0.4, 0.8), c(4, 0.08, 'pop', 0.3), c(4, 0.3, 'cheer', 0.22), c(4, 0.25, 'whoosh', 0.35, 0.5), c(4, 0.65, 'thud', 0.4), c(4, 0.75, 'camera_shutter', 0.35),
    c(4, R(4, 0.56), 'whoosh', 0.35, 0.5), c(4, R(4, 0.56, 0.4), 'thud', 0.4), c(4, R(4, 0.56, 0.5), 'camera_shutter', 0.35), c(4, R(4, 0.8), 'thud', 0.55), c(4, R(4, 0.8), 'chime_up', 0.3), c(4, R(4, 0.8, 0.35), 'pop', 0.3),
    c(5, 0.1, 'swoosh_news', 0.35, 0.8), c(5, 0.06, 'thud', 0.5), c(5, tR0 - 0.35, 'pop', 0.3),
] + [c(5, tR0 + (tR1 - tR0) * i / 12, 'ticker_blip', 0.25) for i in range(12)] + [
    c(5, tR1, 'chime_up', 0.3), c(5, tR1 + 0.1, 'pop', 0.3), c(5, tL0 - 0.35, 'pop', 0.3),
] + [c(5, tL0 + (tL1 - tL0) * i / 11, 'thud', 0.38) for i in range(11)] + [
    c(5, tL0 + (tL1 - tL0) * 10 / 11, 'ding', 0.26, 1175),
    c(6, 0.1, 'swoosh_news', 0.4, 0.8), c(6, 0.06, 'thud', 0.5), c(6, 0.5, 'pop', 0.25), c(6, R(6, 0.44), 'pop', 0.35), c(6, R(6, 0.58), 'pop', 0.35),
    c(6, R(6, 0.72), 'thud', 0.55), c(6, R(6, 0.72), 'impact_boom', 0.45, 1.2), c(6, R(6, 0.72, 0.12), 'ding', 0.28, 1319), c(6, R(6, 0.72, 0.3), 'thud', 0.5), c(6, R(6, 0.72, 0.3), 'cheer', 0.45), c(6, R(6, 0.72, 0.55), 'pop', 0.3),
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, va + 0.05, 'pop', 0.35), c(7, va + L7 * 0.17, 'pop', 0.25), c(7, va + L7 * 0.3, 'pop', 0.3), c(7, va + 0.5, 'ticker_blip', 0.25), c(7, va + 0.8, 'ticker_blip', 0.25), c(7, va + 1.1, 'ding', 0.24, 1319),
    c(7, tQ, 'thud', 0.45), c(7, tQ + 0.35, 'pop', 0.3), c(7, tQ + 0.47, 'pop', 0.3), c(7, tQ + 0.59, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
PAUSE = 0.5                                          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
def tighten(src, dst, n=8, pfx='hi_t45', thr=0.012):
    import wave, numpy as np
    os.makedirs(dst, exist_ok=True)
    for i in range(n):
        w = wave.open(f'{src}/{pfx}_{i}.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).copy(); w.close()
        q = np.abs(x.astype(np.float32) / 32768) < thr; keep = np.ones(len(x), bool); j = 0; cap = int(PAUSE * sr)
        while j < len(x):
            if q[j]:
                k = j
                while k < len(x) and q[k]: k += 1
                if k - j > cap and j > 0 and k < len(x): keep[j + cap // 2: k - cap // 2] = False
                j = k
            else: j += 1
        o = wave.open(f'{dst}/{pfx}_{i}.wav', 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(x[keep].tobytes()); o.close()
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
ckbuild.run(__file__, out='CricketKahani_1877_1977_45_Runs.mp4', cues=CUES, music=('documentary', 80), prefix='hi_t45', gap=0.06, tail_end=1.5, cut=CUT)
