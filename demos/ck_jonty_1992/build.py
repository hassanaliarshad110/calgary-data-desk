#!/usr/bin/env python3
"""Cricket Kahani — Jonty Rhodes's run-out of Inzamam-ul-Haq (South Africa v Pakistan, World Cup, Brisbane, 8 March 1992).
Vertical 1080x1920.   python3 build.py timeline, then python3 build.py [render|mix|cover]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py.
The sound cues are placed with the same fractions of each voice line that scenes.js uses (VR), so run the timeline step first."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../ck_kit')); import ckbuild
CUT = float(open(f'{HERE}/cut.txt').read()) if os.path.exists(f'{HERE}/cut.txt') else 0.7   # the end card starts at this fraction of the last voice line ("Agli kahani"); measured from the audio by the timeline step
TL = json.load(open(f'{HERE}/timeline.json'))['shots'] if os.path.exists(f'{HERE}/timeline.json') else [{'vo_at': 0.15, 'vo': 6.0, 'dur': 6.3}] * 8
def R(i, f, off=0.0): return TL[i]['vo_at'] + TL[i]['vo'] * f + off      # seconds into shot i (same as VR in scenes.js)
def c(i, at, name, g, *arg): return (f's{i}', 'at', at, name, g) + arg
tH0 = R(0, 0.62)
tV1 = R(1, 0.58)
tT2, tO2, tS2, tI2 = R(2, 0.2), R(2, 0.36), R(2, 0.6), R(2, 0.82)
tB3, tR3, tN3 = R(3, 0.06), R(3, 0.46), R(3, 0.8)
tT4, tG4, tJ4 = R(4, 0.55), R(4, 0.68), min(R(4, 0.9), TL[4]['dur'] - 0.5)
tH5, tQ5, t50, t100 = 0.4, R(5, 0.4), R(5, 0.56), R(5, 0.8)
t17, tP6, tW6 = R(6, 0.4), R(6, 0.62), R(6, 0.82)
va = TL[7]['vo_at']; END = R(7, CUT); L7 = END - va; tV7 = va + L7 * 0.34; tQ7 = va + L7 * 0.6
CUES = [
    c(0, 0.02, 'whoosh', 0.55, 0.5), c(0, 0.05, 'pop', 0.3), c(0, 0.35, 'pop', 0.25), c(0, tH0 - 0.25, 'whoosh', 0.35, 0.3),
    c(0, tH0, 'thud', 0.6), c(0, tH0, 'impact_boom', 0.45, 1.3), c(0, tH0 + 0.02, 'bonk', 0.35), c(0, tH0 + 0.1, 'cheer', 0.3), c(0, tH0 + 0.22, 'thud', 0.5),
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.16, 'pop', 0.3), c(1, R(1, 0.42), 'pop', 0.3), c(1, tV1, 'thud', 0.4), c(1, tV1 + 0.5, 'pop', 0.3), c(1, tV1 + 1.0, 'pop', 0.3),
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.15, 'thunder', 0.22, 2.4), c(2, 0.35, 'ticker_blip', 0.3), c(2, tT2, 'thud', 0.5), c(2, tT2 + 0.05, 'ding', 0.24, 1047), c(2, tO2, 'ticker_blip', 0.3), c(2, tS2 - 0.15, 'pop', 0.35),
] + [c(2, tS2 + i * 0.11, 'ticker_blip', 0.2) for i in range(8)] + [
    c(2, tS2 + 0.9, 'ding', 0.24, 1175), c(2, tI2, 'thud', 0.45), c(2, tI2 + 0.45, 'pop', 0.3),
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, 0.06, 'pop', 0.3), c(3, tB3, 'thud', 0.55), c(3, tB3 + 0.05, 'pop', 0.3), c(3, tR3, 'pop', 0.35), c(3, tR3 + 0.1, 'whoosh', 0.3, 0.4),
    c(3, tN3, 'bonk', 0.45), c(3, tN3 + 0.02, 'pop', 0.35), c(3, tN3 + 0.4, 'pop', 0.25),
    c(4, 0.1, 'swoosh_news', 0.35, 0.8), c(4, 0.06, 'pop', 0.3), c(4, 0.4, 'pop', 0.25),
] + [c(4, 0.25 + i * 0.21, 'footstep', 0.35, 'hard', i) for i in range(int((tJ4 - 0.25) / 0.21))] + [
    c(4, tT4, 'bonk', 0.35), c(4, tT4 + 0.15, 'slap', 0.25), c(4, tG4, 'pop', 0.3), c(4, tG4 + 0.2, 'ding', 0.26, 1319),
    c(4, tJ4 - 0.05, 'whoosh', 0.6, 0.6), c(4, tJ4, 'thud', 0.5),
    c(5, 0.02, 'whoosh', 0.45, 0.4), c(5, tH5, 'thud', 0.65), c(5, tH5, 'impact_boom', 0.5, 1.4), c(5, tH5 + 0.03, 'bonk', 0.4), c(5, tH5 + 0.08, 'slap', 0.3),
    c(5, tH5 + 0.1, 'cheer', 0.5), c(5, tH5 + 0.2, 'thud', 0.5), c(5, tH5 + 0.3, 'camera_shutter', 0.35), c(5, tH5 + 0.55, 'camera_shutter', 0.3), c(5, tH5 + 0.95, 'camera_shutter', 0.25),
    c(5, tQ5 - 0.05, 'pop', 0.3), c(5, tQ5, 'pop', 0.35),
] + [c(5, t50 + i * 0.1, 'ticker_blip', 0.18) for i in range(5)] + [c(5, t100 + i * 0.07, 'ticker_blip', 0.2) for i in range(8)] + [
    c(5, t100 + 0.6, 'chime_up', 0.32), c(5, t100 + 0.6, 'thud', 0.4),
    c(6, 0.1, 'swoosh_news', 0.4, 0.8), c(6, 0.15, 'whoosh', 0.35, 0.5), c(6, 0.6, 'thud', 0.4), c(6, 0.7, 'camera_shutter', 0.3),
    c(6, t17, 'thud', 0.55), c(6, tP6, 'whoosh', 0.35, 0.5), c(6, tP6 + 0.4, 'thud', 0.4), c(6, tP6 + 0.55, 'pop', 0.3),
    c(6, tW6, 'chime_up', 0.35), c(6, tW6, 'cheer', 0.4), c(6, tW6 + 0.3, 'pop', 0.3),
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, va + 0.05, 'pop', 0.35), c(7, va + 0.5, 'pop', 0.25),
] + [c(7, va + 0.5 + r * (tV7 - va - 0.5) / 5.4, 'ticker_blip', 0.25) for r in range(6)] + [
    c(7, tV7, 'thud', 0.5), c(7, tV7 + 0.05, 'ding', 0.28, 1319), c(7, tV7 + 0.6, 'pop', 0.3),
    c(7, tQ7, 'thud', 0.45), c(7, tQ7 + 0.4, 'pop', 0.3), c(7, va + L7 * 0.84, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
PFX = 'hi_jr92'; PAUSE = 0.4                          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
def tighten(src, dst, n=8, pfx=PFX, thr=0.012):
    import wave, numpy as np
    os.makedirs(dst, exist_ok=True)
    for i in range(n):
        w = wave.open(f'{src}/{pfx}_{i}.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).copy(); w.close()
        q = np.abs(x.astype(np.float32) / 32768) < thr; keep = np.ones(len(x), bool); j = 0; cap = int(PAUSE * sr); gaps = []
        while j < len(x):
            if q[j]:
                k = j
                while k < len(x) and q[k]: k += 1
                if k - j > cap and j > 0 and k < len(x): keep[j + cap // 2: k - cap // 2] = False; gaps.append(k - cap // 2)
                j = k
            else: j += 1
        y = x[keep]; o = wave.open(f'{dst}/{pfx}_{i}.wav', 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
        if i == n - 1 and len(gaps) >= 3:             # the third long pause in the last line is the one before "Agli kahani"
            nz = np.nonzero(~(np.abs(y.astype(np.float32) / 32768) < thr))[0]; a, b = nz[0], nz[-1]
            pos = int(keep[:gaps[2]].sum()); open(f'{HERE}/cut.txt', 'w').write(f'{(pos - a) / (b - a):.3f}')
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
    CUT = float(open(f'{HERE}/cut.txt').read())
if __name__ == '__main__':
    ckbuild.run(__file__, out='CricketKahani_Jonty_Rhodes_1992.mp4', cues=CUES, music=('documentary', 88), prefix=PFX, gap=0.06, tail_end=1.4, cut=CUT)
