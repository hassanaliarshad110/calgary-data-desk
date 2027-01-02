#!/usr/bin/env python3
"""Cricket Kahani — Kaala Sach: Newlands 2018, woh peela kaagaz (the yellow object, the umpires, the admission, sandpaper, the bans, the comeback).
Vertical 1080x1920.   python3 build.py timeline, then python3 build.py [render|mix|cover]
Scenes: scenes.js (this episode's own) on top of ../ck_kit/kit.js; steps and mix levels: ../ck_kit/ckbuild.py.
The timeline step caps the pauses inside each voice line and writes where they end (pauses.json, pz.js); scenes.js and cues.py
place pictures and sounds on those marks, so run the timeline step first."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../ck_kit')); import ckbuild
CUT = float(open(f'{HERE}/cut.txt').read()) if os.path.exists(f'{HERE}/cut.txt') else 0.5    # the end card starts at this fraction of the last voice line ("Agli kahani")
TL = json.load(open(f'{HERE}/timeline.json'))['shots'] if os.path.exists(f'{HERE}/timeline.json') else [{'vo_at': 0.15, 'vo': 6.0, 'dur': 6.3}] * 8
PZ = json.load(open(f'{HERE}/pauses.json')) if os.path.exists(f'{HERE}/pauses.json') else [[]] * 8
def R(i, f, off=0.0): return TL[i]['vo_at'] + TL[i]['vo'] * f + off      # seconds into shot i (same as VR in scenes.js)
def NP(i, f, tol=0.13):                                                  # the long pause of line i nearest to fraction f (same as NP in scenes.js)
    c = [p for p in PZ[i] if abs(p - f) < tol]; return min(c, key=lambda p: abs(p - f)) if c else f
def c(i, at, name, g, *arg): return (f's{i}', 'at', at, name, g) + arg
exec(open(f'{HERE}/cues.py').read()) if os.path.exists(f'{HERE}/cues.py') else None
CUES = globals().get('CUES', [])
PFX = 'hi_newlands'; PAUSE = 0.19                           # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
def tighten(src, dst, n=8, pfx=PFX, thr=0.012):
    import wave, numpy as np
    os.makedirs(dst, exist_ok=True); info = []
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
        info.append([round((int(keep[:g].sum()) - a) / (b - a), 3) for g in gaps])   # where each long pause ends, as a fraction of the line
    lines = json.load(open(f'{HERE}/ck_lines.json'))[pfx]['lines']; want = lines[n - 1].index('अगली') / len(lines[n - 1])
    cut = min(info[n - 1], key=lambda p: abs(p - want)) if info[n - 1] else want       # the long pause just before "Agli kahani"
    open(f'{HERE}/cut.txt', 'w').write(f'{cut:.3f}')
    json.dump(info, open(f'{HERE}/pauses.json', 'w')); open(f'{HERE}/pz.js', 'w').write('/* where the long pauses of each voice line end, as fractions of the line (build.py timeline) */\nconst PZ = ' + json.dumps(info) + ';\n'); print('pauses', info, 'cut', cut)
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
    CUT = float(open(f'{HERE}/cut.txt').read())
if __name__ == '__main__':
    ckbuild.run(__file__, out='CricketKahani_Newlands_2018_Peela_Kaagaz.mp4', cues=CUES, music=("documentary", 84), prefix=PFX, gap=0.15, tail_end=1.6, cut=CUT, crowd=True)
