#!/usr/bin/env python3
"""Cricket Kahani — Cricket Science: reverse swing (why an old ball swings against the seam, and the Pakistani fast bowlers who mastered it).
Vertical 1080x1920.   python3 build.py timeline, then python3 build.py [render|mix|cover]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py.
The sound cues are placed with the same fractions of each voice line that scenes.js uses (VR), so run the timeline step first."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../ck_kit')); import ckbuild
CUT = float(open(f'{HERE}/cut.txt').read()) if os.path.exists(f'{HERE}/cut.txt') else 0.6   # the end card starts at this fraction of the last voice line ("Agli kahani"); measured from the audio by the timeline step
TL = json.load(open(f'{HERE}/timeline.json'))['shots'] if os.path.exists(f'{HERE}/timeline.json') else [{'vo_at': 0.15, 'vo': 6.0, 'dur': 6.3}] * 8
def R(i, f, off=0.0): return TL[i]['vo_at'] + TL[i]['vo'] * f + off      # seconds into shot i (same as VR in scenes.js)
def c(i, at, name, g, *arg): return (f's{i}', 'at', at, name, g) + arg
va = TL[7]['vo_at']; END = R(7, CUT)
CUES = [
    # s0 hook: the old ball, the expected path, the path that flips, the name
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'pop', 0.3), c(0, 0.42, 'thud', 0.4), c(0, R(0, 0.12), 'whoosh', 0.3, 0.6), c(0, R(0, 0.42), 'slide_whistle', 0.2, 0.5, False),
    c(0, R(0, 0.42), 'bonk', 0.35), c(0, R(0, 0.42, 0.05), 'whoosh', 0.45, 0.5), c(0, R(0, 0.42, 0.4), 'pop', 0.3), c(0, R(0, 0.76), 'impact_boom', 0.45, 1.3), c(0, R(0, 0.76), 'thud', 0.55), c(0, R(0, 0.76, 0.08), 'ding', 0.26, 1175),
    # s1 pitch map: the new ball goes with the seam
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.2, 'pop', 0.3), c(1, R(1, 0.06), 'whoosh', 0.35, 1.2), c(1, R(1, 0.06, 0.68), 'pop', 0.35), c(1, R(1, 0.06, 1.3), 'bonk', 0.25), c(1, R(1, 0.6), 'ding', 0.22, 1047),
    # s2 from behind the bowler: old, rough, fast, against the seam, stumps
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, R(2, 0.1), 'pop', 0.3), c(2, R(2, 0.24), 'pop', 0.3), c(2, R(2, 0.4), 'pop', 0.35), c(2, R(2, 0.4), 'riser', 0.16, 0.9),
    c(2, R(2, 0.57), 'whoosh', 0.5, 0.9), c(2, R(2, 0.7), 'pop', 0.3), c(2, R(2, 0.86), 'bonk', 0.55), c(2, R(2, 0.86), 'impact_boom', 0.45, 1.3), c(2, R(2, 0.86, 0.02), 'thud', 0.55), c(2, R(2, 0.86, 0.1), 'cheer', 0.45), c(2, R(2, 0.86, 0.07), 'thud', 0.5),
    # s3 the air: the seam side lets go first, the push
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, 0.0, 'amb_wind', 0.16, 9), c(3, 0.1, 'pop', 0.3), c(3, R(3, 0.2), 'pop', 0.3), c(3, R(3, 0.4), 'thud', 0.4), c(3, R(3, 0.6), 'pop', 0.35), c(3, R(3, 0.6, 0.45), 'pop', 0.3),
    c(3, R(3, 0.8), 'whoosh', 0.45, 0.6), c(3, R(3, 0.8, 0.1), 'thud', 0.5), c(3, R(3, 0.8, 0.15), 'ding', 0.22, 1319),
    # s4 the dial
    c(4, 0.1, 'swoosh_news', 0.35, 0.8), c(4, 0.12, 'thud', 0.35), c(4, R(4, 0.24), 'pop', 0.3), c(4, R(4, 0.28), 'riser', 0.16, 1.6),
] + [c(4, R(4, 0.28) + i * 0.15, 'ticker_blip', 0.2) for i in range(12)] + [
    c(4, R(4, 0.5), 'thud', 0.5), c(4, R(4, 0.5, 0.05), 'ding', 0.26, 1175), c(4, R(4, 0.5, 0.15), 'pop', 0.3), c(4, R(4, 0.82), 'slide_whistle', 0.2, 0.6, False), c(4, R(4, 0.82, 0.05), 'pop', 0.35),
    # s5 Sarfraz Nawaz, then the Melbourne front page
    c(5, 0.1, 'swoosh_news', 0.4, 0.8), c(5, 0.1, 'thud', 0.4), c(5, R(5, 0.06), 'pop', 0.35), c(5, R(5, 0.06, 0.4), 'pop', 0.25), c(5, R(5, 0.45), 'whoosh', 0.4, 0.5), c(5, R(5, 0.45, 0.4), 'thud', 0.45), c(5, R(5, 0.45, 0.5), 'camera_shutter', 0.3),
] + [c(5, R(5, 0.68) + i * 0.13, 'bonk', 0.3) for i in range(7)] + [
    c(5, R(5, 0.68, 1.0), 'ding', 0.26, 1319), c(5, R(5, 0.93, -0.5), 'thud', 0.45), c(5, R(5, 0.93, -0.4), 'cheer', 0.4),
    # s6 the ball is passed on; England 1992
    c(6, 0.1, 'swoosh_news', 0.35, 0.8), c(6, 0.12, 'pop', 0.3), c(6, R(6, 0.06), 'whoosh', 0.3, 0.5), c(6, R(6, 0.06, 0.5), 'slap', 0.3), c(6, R(6, 0.06, 0.45), 'pop', 0.3), c(6, R(6, 0.28), 'whoosh', 0.3, 0.5), c(6, R(6, 0.28, 0.5), 'pop', 0.3), c(6, R(6, 0.28, 0.75), 'pop', 0.3),
    c(6, R(6, 0.53), 'swoosh_news', 0.35, 0.8), c(6, R(6, 0.53, 0.1), 'thud', 0.4), c(6, R(6, 0.53, 0.3), 'ticker_blip', 0.25), c(6, R(6, 0.53, 0.55), 'ticker_blip', 0.25),
    c(6, R(6, 0.8), 'impact_boom', 0.4, 1.2), c(6, R(6, 0.8, 0.05), 'ding', 0.26, 1175), c(6, R(6, 0.8, 0.1), 'cheer', 0.4), c(6, R(6, 0.8, 0.5), 'chime_up', 0.3),
    # s7 the question, the end card
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, 0.12, 'pop', 0.3),
] + [c(7, va + 0.25 + i * 0.25, 'pop', 0.3) for i in range(5)] + [
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
PFX = 'hi_rsx'; PAUSE = 0.36                          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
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
        if i == n - 1 and len(gaps) >= 2:             # the second long pause in the last line is the one before "Agli kahani"
            nz = np.nonzero(~(np.abs(y.astype(np.float32) / 32768) < thr))[0]; a, b = nz[0], nz[-1]
            pos = int(keep[:gaps[1]].sum()); open(f'{HERE}/cut.txt', 'w').write(f'{(pos - a) / (b - a):.3f}')
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
    CUT = float(open(f'{HERE}/cut.txt').read())
if __name__ == '__main__':
    ckbuild.run(__file__, out='CricketKahani_Reverse_Swing.mp4', cues=CUES, music=('documentary', 88), prefix=PFX, gap=0.06, tail_end=1.4, cut=CUT, crowd=True)
