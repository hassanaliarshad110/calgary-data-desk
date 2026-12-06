#!/usr/bin/env python3
"""Cricket Kahani — Shane Warne's "Ball of the Century" to Mike Gatting (England v Australia, 1st Ashes Test, Old Trafford, 4 June 1993).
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
tB0, tH0, tN0 = 0.84, 1.14, R(0, 0.6)
tO1, tV1, tD1 = R(1, 0.34), R(1, 0.6), R(1, 0.84)
tC2, tT2, tW2, tE2 = R(2, 0.3), R(2, 0.46), R(2, 0.62), R(2, 0.86)
tM3, tR3 = R(3, 0.3), R(3, 0.8)
tB4, tH4, t14, t34 = R(4, 0.47), R(4, 0.84), R(4, 0.1), R(4, 0.66)
tL5, tQ5 = R(5, 0.3), R(5, 0.76)
tA6, tS6, t346, tF6 = R(6, 0.3), R(6, 0.47), R(6, 0.56), R(6, 0.78)
va = TL[7]['vo_at']; END = R(7, CUT); L7 = END - va; tK7 = va + L7 * 0.31; tQ7 = va + L7 * 0.6; tC7 = va + L7 * 0.9
CUES = [
    # s0 hook: the ball at full speed, pitch, the off stump, then the name
    c(0, 0.02, 'whoosh', 0.5, 0.5), c(0, 0.04, 'pop', 0.3), c(0, 0.14, 'whoosh', 0.35, 0.6), c(0, tB0, 'thud', 0.4), c(0, tH0, 'bonk', 0.5), c(0, tH0, 'impact_boom', 0.45, 1.3),
    c(0, tH0 + 0.02, 'thud', 0.55), c(0, tH0 + 0.12, 'cheer', 0.4), c(0, tN0, 'thud', 0.6), c(0, tN0 + 0.05, 'ding', 0.26, 1175), c(0, tN0 + 0.55, 'pop', 0.3),
    # s1 the ground and the date
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.14, 'pop', 0.3), c(1, tO1, 'pop', 0.3), c(1, tV1, 'thud', 0.4), c(1, tD1, 'pop', 0.35), c(1, tD1 + 0.05, 'ding', 0.22, 1047),
    # s2 scoreboard, the ball changes hands
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.25, 'ticker_blip', 0.3), c(2, 0.5, 'ticker_blip', 0.3), c(2, tC2, 'pop', 0.3), c(2, tT2, 'whoosh', 0.3, 0.5), c(2, tT2 + 0.75, 'slap', 0.3),
    c(2, tW2, 'thud', 0.45), c(2, tW2 + 0.05, 'ding', 0.24, 1319), c(2, tE2, 'pop', 0.35),
    # s3 Gatting takes guard
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, 0.1, 'thud', 0.4), c(3, tM3, 'pop', 0.35), c(3, tM3 + 0.5, 'pop', 0.25), c(3, tR3, 'thud', 0.45),
] + [c(3, 0.3 + i * 1.21, 'bonk', 0.18) for i in range(max(1, int((TL[3]['dur'] - 0.5) / 1.21)))] + [
    # s4 slow motion: swerve, pitch, turn, the off stump
    c(4, 0.05, 'whoosh', 0.3, 1.2), c(4, 0.06, 'pop', 0.3), c(4, t14, 'pop', 0.3), c(4, tB4, 'thud', 0.5), c(4, tB4 + 0.05, 'pop', 0.35), c(4, tB4 + 0.5, 'pop', 0.25), c(4, tB4 + 0.1, 'whoosh', 0.25, 0.9),
    c(4, t34, 'pop', 0.3), c(4, tH4, 'bonk', 0.55), c(4, tH4, 'impact_boom', 0.5, 1.4), c(4, tH4 + 0.02, 'thud', 0.6), c(4, tH4 + 0.12, 'cheer', 0.5), c(4, tH4 + 0.3, 'thud', 0.45), c(4, tH4 + 0.35, 'camera_shutter', 0.3),
    # s5 stunned; later, the question
    c(5, 0.1, 'swoosh_news', 0.35, 0.8), c(5, 0.25, 'pop', 0.35), c(5, 0.35, 'thud', 0.4), c(5, 0.5, 'pop', 0.25), c(5, tL5, 'whoosh', 0.4, 0.7), c(5, tL5 + 0.1, 'chime_up', 0.22),
    c(5, tQ5, 'pop', 0.4), c(5, tQ5 + 0.05, 'ding', 0.2, 988),
    # s6 newspaper, result, series
    c(6, 0.1, 'swoosh_news', 0.4, 0.8), c(6, 0.15, 'whoosh', 0.35, 0.5), c(6, 0.6, 'thud', 0.4), c(6, 0.7, 'camera_shutter', 0.3), c(6, tA6, 'thud', 0.55), c(6, tS6, 'pop', 0.35),
] + [c(6, t346 + i * 0.09, 'ticker_blip', 0.2) for i in range(7)] + [
    c(6, t346 + 0.7, 'ding', 0.24, 1175), c(6, tF6, 'chime_up', 0.35), c(6, tF6, 'cheer', 0.35), c(6, tF6 + 0.3, 'pop', 0.3),
    # s7 708, the fluke, the question, the end card
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, 0.12, 'pop', 0.3),
] + [c(7, 0.2 + i * 0.13, 'ticker_blip', 0.2) for i in range(10)] + [
    c(7, 1.5, 'thud', 0.5), c(7, 1.55, 'ding', 0.26, 1319), c(7, tK7, 'thud', 0.45), c(7, tK7 + 0.1, 'pop', 0.3), c(7, tQ7, 'thud', 0.45), c(7, tQ7 + 0.4, 'pop', 0.3), c(7, tC7, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
PFX = 'hi_wbc'; PAUSE = 0.4                           # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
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
    ckbuild.run(__file__, out='CricketKahani_Warne_Ball_of_the_Century.mp4', cues=CUES, music=('documentary', 86), prefix=PFX, gap=0.06, tail_end=1.4, cut=CUT)
