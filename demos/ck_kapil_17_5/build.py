#!/usr/bin/env python3
"""Cricket Kahani — Kapil Dev's 175 not out (India v Zimbabwe, World Cup, Tunbridge Wells, 18 June 1983).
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
tV0 = R(0, 0.52)
tV1 = R(1, 0.6)
tW2 = [R(2, 0.0, 0.1), R(2, 0.2), R(2, 0.4), R(2, 0.52)]; tK2 = R(2, 0.68)
t17, tM3, tS3 = R(3, 0.1), R(3, 0.32), R(3, 0.6)
tA4, t16, t6 = R(4, 0.46), R(4, 0.66), R(4, 0.86)
tN5, tR5, tF5 = R(5, 0.27), R(5, 0.38), R(5, 0.74); tC5 = tN5
tP6, tB6, tJ6 = R(6, 0.36), R(6, 0.57), R(6, 0.8)
va = TL[7]['vo_at']; END = R(7, CUT); L7 = END - va; t77 = va + L7 * 0.26; tQ7 = va + L7 * 0.535; tC7 = va + L7 * 0.865
CUES = [
    c(0, 0.02, 'whoosh', 0.5, 0.4), c(0, 0.08, 'thud', 0.65), c(0, 0.08, 'impact_boom', 0.5, 1.3),
] + [c(0, 0.3 + i * 0.13, 'bonk', 0.3) for i in range(5)] + [
    c(0, tV0 - 0.15, 'whoosh', 0.35, 0.3), c(0, tV0, 'thud', 0.5), c(0, tV0 + 0.25, 'camera_shutter', 0.35), c(0, tV0 + 0.55, 'glitch', 0.22, 0.4),
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.16, 'pop', 0.3), c(1, R(1, 0.38), 'pop', 0.3), c(1, tV1, 'thud', 0.4), c(1, tV1 + 0.5, 'pop', 0.3),
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.12, 'pop', 0.3),
] + [x for tw in tW2 for x in (c(2, tw, 'bonk', 0.45), c(2, tw + 0.03, 'thud', 0.45), c(2, tw + 0.08, 'ticker_blip', 0.3))] + [
    c(2, tK2, 'whoosh', 0.35, 0.6), c(2, tK2 + 0.25, 'pop', 0.35), c(2, tK2 + 0.3, 'ding', 0.26, 1175),
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, t17, 'thud', 0.6), c(3, t17, 'impact_boom', 0.4, 1.2), c(3, t17 + 0.4, 'pop', 0.3),
    c(3, tM3, 'pop', 0.35), c(3, tM3 + 0.2, 'ticker_blip', 0.25), c(3, tM3 + 0.32, 'ticker_blip', 0.25), c(3, tM3 + 0.44, 'ticker_blip', 0.25), c(3, tM3 + 0.56, 'ticker_blip', 0.25),
    c(3, tS3, 'thud', 0.5), c(3, tS3 + 0.05, 'ding', 0.22, 880),
] + [c(3, 0.3 + i * 1.0, 'heartbeat', 0.3) for i in range(int(TL[3]['dur'] - 0.6))] + [
    c(4, 0.1, 'swoosh_news', 0.35, 0.8), c(4, 0.12, 'pop', 0.3),
] + [c(4, 0.4 + i * 0.3, 'ticker_blip', 0.16) for i in range(int((tA4 - 0.4) / 0.3))] + [
    c(4, tA4, 'whoosh', 0.45, 0.4), c(4, tA4, 'thud', 0.5),
] + [x for j in range(int((TL[4]['dur'] - tA4) / 0.8) + 1) for x in (c(4, tA4 + j * 0.8 + 0.2, 'bonk', 0.5), c(4, tA4 + j * 0.8 + 0.22, 'slap', 0.3), c(4, tA4 + j * 0.8 + 0.3, 'whoosh', 0.3, 0.5))] + [
    c(4, tA4 + 0.5, 'cheer', 0.35), c(4, t16, 'pop', 0.35), c(4, t16 + 0.7, 'ding', 0.24, 1047), c(4, t6, 'pop', 0.35), c(4, t6 + 0.5, 'ding', 0.26, 1319),
    c(5, 0.1, 'swoosh_news', 0.4, 0.8), c(5, 0.12, 'riser', 0.25, max(0.6, tC5 - 0.12)),
] + [c(5, 0.2 + i * 0.09, 'ticker_blip', 0.18) for i in range(int((tC5 - 0.2) / 0.09))] + [
    c(5, tC5, 'thud', 0.6), c(5, tC5, 'impact_boom', 0.5, 1.4), c(5, tC5 + 0.05, 'cheer', 0.5), c(5, tN5 + 0.3, 'pop', 0.3),
    c(5, tR5, 'whoosh', 0.3, 0.5), c(5, tR5 + 0.7, 'pop', 0.3), c(5, tR5 + 1.2, 'chime_up', 0.3),
    c(5, tF5, 'thud', 0.5), c(5, tF5 + 0.05, 'ding', 0.28, 1319),
    c(6, 0.1, 'swoosh_news', 0.4, 0.8), c(6, 0.14, 'pop', 0.3), c(6, tP6 - 0.2, 'pop', 0.35),
] + [c(6, tP6 - 0.1 + i * 0.1, 'ticker_blip', 0.18) for i in range(7)] + [
    c(6, tP6 + 0.7, 'ding', 0.24, 1175), c(6, tB6 - 0.25, 'whoosh', 0.4, 0.5), c(6, tB6 + 0.15, 'thud', 0.45), c(6, tB6 + 0.3, 'camera_shutter', 0.3),
    c(6, tJ6, 'thud', 0.55), c(6, tJ6 + 0.05, 'chime_up', 0.35), c(6, tJ6 + 0.05, 'cheer', 0.45), c(6, tJ6 + 0.5, 'pop', 0.3),
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, va + 0.05, 'glitch', 0.25, 0.5), c(7, va + 0.5, 'whoosh', 0.3, 0.4), c(7, va + 0.85, 'thud', 0.45), c(7, va + 0.9, 'pop', 0.3),
    c(7, t77, 'thud', 0.5), c(7, t77 + 0.05, 'chime_up', 0.35), c(7, t77 + 0.1, 'cheer', 0.5), c(7, t77 + 0.3, 'pop', 0.3),
    c(7, tQ7 - 0.2, 'whoosh', 0.3, 0.4), c(7, tQ7, 'pop', 0.35), c(7, tQ7 + 0.3, 'ding', 0.24, 1047), c(7, tC7, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
PFX = 'hi_kd83'; PAUSE = 0.4                          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
NCUT = 4                                             # the 4th sentence break in the last line is the one before "Agli kahani"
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
        nz = np.nonzero(~(np.abs(y.astype(np.float32) / 32768) < thr))[0]; a, b = nz[0], nz[-1]
        fr = [round((int(keep[:g].sum()) - a) / (b - a), 3) for g in gaps]; print(f'line {i}: {len(x) / sr:.2f}s -> {len(y) / sr:.2f}s, long pauses end at', fr)
        if i == n - 1 and len(gaps) >= NCUT: open(f'{HERE}/cut.txt', 'w').write(f'{fr[NCUT - 1]:.3f}')
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
    CUT = float(open(f'{HERE}/cut.txt').read())
if __name__ == '__main__':
    ckbuild.run(__file__, out='CricketKahani_Kapil_Dev_175_1983.mp4', cues=CUES, music=('documentary', 84), prefix=PFX, gap=0.06, tail_end=1.4, cut=CUT)
