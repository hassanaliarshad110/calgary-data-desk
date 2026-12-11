#!/usr/bin/env python3
"""Cricket Kahani — Record Book: Lasith Malinga, four wickets in four balls (Sri Lanka v South Africa, World Cup, Guyana, 28 March 2007).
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
exec(open(f'{HERE}/cues.py').read()) if os.path.exists(f'{HERE}/cues.py') else None
CUES = globals().get('CUES', [])
PFX = 'hi_malinga'; PAUSE = 0.28                          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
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
        if i == n - 1 and len(gaps) >= 4: open(f"{HERE}/cut.txt", "w").write(f"{info[-1][3]:.3f}")   # this line has a comma pause first, so the fourth long pause (after "…bataiye.") is the one before "Agli kahani"
    json.dump(info, open(f'{HERE}/pauses.json', 'w')); print('pauses', info)
if len(sys.argv) > 1 and sys.argv[1] == 'timeline':
    tighten(os.environ.get('CK_TTS', '/home/claude/ck/tts_out'), f'{HERE}/aud_src'); os.environ['CK_TTS'] = f'{HERE}/aud_src'
    CUT = float(open(f'{HERE}/cut.txt').read())
if __name__ == '__main__':
    ckbuild.run(__file__, out='CricketKahani_Malinga_4_in_4.mp4', cues=CUES, music=('documentary', 92), prefix=PFX, gap=0.06, tail_end=1.3, cut=CUT, crowd=True)
    if len(sys.argv) > 1 and sys.argv[1] == 'timeline':   # hold s3 for a beat after "hat-trick!" so the stamp can be read
        tl = json.load(open(f'{HERE}/timeline.json')); t = 0
        for s in tl['shots']:
            if s['id'] == 's3': s['dur'] = round(s['dur'] + 0.55, 3)
            s['start'] = round(t, 3); t += s['dur']
        tl['total'] = round(t, 3); json.dump(tl, open(f'{HERE}/timeline.json', 'w'), indent=1); print('total with the s3 hold', tl['total'])

