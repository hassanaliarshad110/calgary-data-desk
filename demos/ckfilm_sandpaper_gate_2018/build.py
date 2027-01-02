#!/usr/bin/env python3
"""Cricket Kahani film — Kaala Sach Ep 1: Sandpaper-gate (South Africa v Australia, Newlands, Cape Town, March 2018). Widescreen 1920x1080.
    python3 build.py fake                 # provisional timeline from text lengths (for previews before the voice exists)
    python3 build.py timeline             # real timeline from the narration WAVs ($CK_TTS/hi_sandpaper_<i>.wav)
    python3 build.py render [scene ids]   # one MP4 per scene (2 workers)
    python3 build.py mix                  # voice + effects + music -> -14 LUFS, joined to the picture
    python3 build.py thumb                # 1280x720 thumbnail
Scenes: scenes_*.js on top of filmkit.js and sg.js. Narration: probe/tts_ck.py on the budget-probe GitHub Actions lane (edge-tts, free).
Mix levels come from channels/cricketkahani/package.json (Hassan's rule: music and effects LOW, voice clearly on top)."""
import os, sys, json, subprocess, re, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(ROOT, 'render')); sys.path.insert(0, HERE)
import gen
PFX = gen.KEY; N = len(gen.S); OUT = "CricketKahani_Film_Sandpaper_Gate.mp4"
SRC = os.environ.get('CK_TTS', '/home/claude/ck/tts_out'); AUD = os.path.join(HERE, 'aud')
PAUSE = 0.5          # edge-tts leaves ~0.9 s after every full stop: cap pauses inside a line at this
LEAD0, LEAD, TAIL, TAIL_END, CARD = 0.45, 0.3, 0.45, 4.0, 2.8
EXTRA = {}   # filled in below from cues.EXTRA: seconds held after the voice where the picture needs longer than the words
try:
    import cues as _cues; EXTRA = getattr(_cues, 'EXTRA', {})
except Exception: pass
PICKS = json.load(open(os.path.join(HERE, 'pauses.json'))) if os.path.exists(os.path.join(HERE, 'pauses.json')) else {}
step = sys.argv[1] if len(sys.argv) > 1 else 'all'


def sh(*a): print('+', ' '.join(a)); subprocess.run(a, check=True)
def rd(p):
    w = wave.open(p); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); return x, sr
def wr(p, x, sr):
    o = wave.open(p, 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
def weights(shot): return [len(re.sub(r'[\s।,:?!\-]', '', seg[0])) for seg in shot]


def assemble(durs, segs):
    shots, t = [], 0.0
    for i in range(N):
        if i in gen.CH:
            shots.append({'id': f'c{gen.CH[i][0]}', 'kind': 'card', 'dur': CARD, 'start': round(t, 3), 'ch': list(gen.CH[i])}); t += CARD
        lead = LEAD0 if i == 0 else LEAD; tail = TAIL_END if i == N - 1 else TAIL + EXTRA.get(i, 0)
        s = {'id': f's{i:02d}', 'kind': 'vo', 'line': i, 'vo_at': lead, 'vo': round(durs[i], 3), 'dur': round(lead + durs[i] + tail, 3), 'start': round(t, 3),
             'seg': [[round(lead + a, 3), round(lead + b, 3)] for a, b in segs[i]]}
        s['dur'] = round(round(s['dur'] * 30) / 30, 4); t += s['dur']; shots.append(s)
    json.dump({'shots': shots, 'total': round(t, 3)}, open(f'{HERE}/timeline.json', 'w'), indent=0); print('total', round(t, 2), 's =', round(t / 60, 2), 'min;', len(shots), 'scenes')


if step == 'fake':
    durs, segs = [], []
    for shot in gen.S:
        w = weights(shot); d = [x / 13.5 + 0.45 for x in w]; a = 0; sg = []
        for x in d: sg.append((a, a + x - 0.4)); a += x
        durs.append(a - 0.4); segs.append(sg)
    assemble(durs, segs)

if step in ('timeline', 'all'):
    os.makedirs(AUD, exist_ok=True); durs, segs = [], []
    for i, shot in enumerate(gen.S):
        x, sr = rd(f'{SRC}/{PFX}_{i}.wav'); thr = 0.012; q = np.abs(x) < thr
        nz = np.nonzero(~q)[0]; x = x[max(0, nz[0] - int(0.02 * sr)): nz[-1] + int(0.06 * sr)]; q = np.abs(x) < thr
        # cap long pauses and remember every pause (start, end) in the tightened audio
        keep = np.ones(len(x), bool); j = 0; cap = int(PAUSE * sr); runs = []
        while j < len(x):
            if q[j]:
                k = j
                while k < len(x) and q[k]: k += 1
                if j > 0 and k < len(x) and k - j > int(0.16 * sr):
                    if k - j > cap: keep[j + cap // 2: k - cap // 2] = False
                    runs.append((j, k))
                j = k
            else: j += 1
        y = x[keep]; pos = np.cumsum(keep) - 1; gaps = [(pos[a] / sr, pos[b - 1] / sr, (b - a) / sr) for a, b in runs]   # (start, end, original length)
        wr(f'{AUD}/v{i}.wav', y, sr); D = len(y) / sr; w = weights(shot); cum = np.cumsum(w) / sum(w); n = len(shot)
        # pick n-1 pauses in order: closest to where the text says the caption should change, longer pauses preferred
        bounds = []
        if str(i) in PICKS: bounds = [gaps[k] for k in PICKS[str(i)]]      # pauses.json: caption changes pinned to the sentence-ending pause (index into this line's pauses)
        elif n > 1:
            exp = [c * D for c in cum[:-1]]; m = len(gaps)
            if m >= n - 1:
                INF = 1e18; cost = np.full((n, m + 1), INF); cost[0, 0] = 0; back = {}
                for b in range(1, n):
                    for g in range(b, m + 1):
                        c = ((gaps[g - 1][0] + gaps[g - 1][1]) / 2 - exp[b - 1]) ** 2 - 0.6 * min(gaps[g - 1][2], 1.0)
                        best = min(range(b - 1, g), key=lambda p: cost[b - 1, p]); cost[b, g] = cost[b - 1, best] + c; back[(b, g)] = best
                g = int(np.argmin(cost[n - 1, n - 1:])) + n - 1; pick = []
                for b in range(n - 1, 0, -1): pick.append(g - 1); g = back[(b, g)]
                bounds = [gaps[p] for p in reversed(pick)]
            else: bounds = [(e - 0.15, e + 0.15, 0) for e in exp]; print('  line', i, ': too few pauses, captions timed by text length')
        sg = []; a = 0.0
        for b in bounds: sg.append((a, b[0])); a = b[1]
        sg.append((a, D)); durs.append(D); segs.append(sg)
        dev = max([abs((s[0] + (bounds[k - 1][1] - bounds[k - 1][0]) / 2 if k else 0) - (cum[k - 1] * D if k else 0)) for k, s in enumerate(sg)] + [0])
        print(f'line {i:2d}: {D:6.2f}s  segs {[round(s[0], 2) for s in sg]}  max shift from text estimate {dev:.2f}s')
    assemble(durs, segs)

if step in ('render', 'all'):
    tl = json.load(open(f'{HERE}/timeline.json')); ids = sys.argv[2:] or [s['id'] for s in tl['shots']]
    # two workers, balanced by duration
    D = {s['id']: s['dur'] for s in tl['shots']}; A, B, ta, tb = [], [], 0, 0
    for i in sorted(ids, key=lambda k: -D[k]):
        if ta <= tb: A.append(i); ta += D[i]
        else: B.append(i); tb += D[i]
    env = dict(os.environ, W='1920', H='1080', JPEG_Q='90')
    ps = [subprocess.Popen(['python3', os.path.join(HERE, 'frender.py'), f'{HERE}/index.html'] + g, env=env) for g in (A, B) if g]
    if any(p.wait() for p in ps): sys.exit('render failed')

if step in ('mix', 'all'):
    import audio as A
    from cues import CUES
    PK = json.load(open(os.path.join(ROOT, 'channels/cricketkahani/package.json')))['mix']
    tl = json.load(open(f'{HERE}/timeline.json')); S = {s['id']: s for s in tl['shots']}; T = tl['total']; M = A.Mix(T + 0.5)
    SFX = PK['sfx_scale']; _add = M.add; M.add = lambda x, at, g=1.0, voice=False: _add(x, at, g if voice else g * SFX, voice)
    for s in tl['shots']:
        if s['kind'] == 'vo': M.add_file(f'{AUD}/v{s["line"]}.wav', s['start'] + s['vo_at'], 1.0, voice=True)
    nz = A.noise(T); sw = 0.55 + 0.45 * np.sin(np.linspace(0, T * 0.9, len(nz))) ** 2
    def span(a, b): return S[a]['start'], S[b]['start'] + S[b]['dur']
    def mask(spans, xf=1.0):      # 1 inside the spans, 0 outside, with soft edges
        m = np.zeros(len(nz))
        for a, b in [span(*x) for x in spans]:
            n0, n1 = int(a * A.SR), min(len(nz), int(b * A.SR)); k = min(int(xf * A.SR), (n1 - n0) // 2); m[n0:n1] = 1; m[n0:n0 + k] = np.linspace(0, 1, k); m[n1 - k:n1] = np.linspace(1, 0, k)
        return m
    QUIET = set(getattr(_cues, 'QUIET', []))      # shots with no transition whoosh and no caption pops
    M.add(A.norm(A.bpf(nz, 300, 2500) * sw, 0.5) * mask(getattr(_cues, 'CROWD', [])), 0, PK['crowd_bed'])      # the crowd bed only where there is a crowd
    cheer = A.norm(A.bpf(A.noise(3.0), 400, 3500) * np.concatenate([np.linspace(0, 1, int(A.SR * 0.4)), np.linspace(1, 0, int(A.SR * 2.6))]), 0.6)
    cache = {}
    def snd(name, arg):
        k = (name, arg)
        if k not in cache: cache[k] = cheer if name == 'cheer' else getattr(A, name)(*arg)
        return cache[k]
    for s in tl['shots']:      # every scene: a soft transition; every chapter card: a sting
        if s['kind'] == 'card': M.add(snd('swoosh_news', (0.9,)), s['start'] + 0.02, 0.5); M.add(snd('impact_boom', (1.4,)), s['start'] + 0.3, 0.45); M.add(snd('chime_up', ()), s['start'] + 0.75, 0.3)
        elif s['start'] > 0 and s['id'] not in QUIET: M.add(snd('whoosh', (0.35,)), s['start'] + 0.02, 0.22)
    for s in tl['shots']:      # a soft pop when a caption group changes
        if s['kind'] == 'vo' and s['id'] not in QUIET:
            for a, b in s['seg'][1:]: M.add(snd('pop', ()), s['start'] + a, 0.16)
    for sid, seg, f, off, name, g, *arg in CUES:      # see cues.py
        s = S.get(sid)
        if not s: continue
        a, b = s['seg'][min(seg, len(s['seg']) - 1)]; at = s['start'] + a + (b - a) * f + off
        if 0 <= at < T: M.add(snd(name, tuple(arg)), at, g)
    # music: a documentary bed, with a suspense bed under the spans listed in cues.SUSPENSE
    bed = A.music_documentary(T + 1, bpm=84)
    for a, b in [span(*x) for x in getattr(_cues, 'SUSPENSE', [])]:
        sus = A.music_suspense(b - a + 1); n0, n1 = int(a * A.SR), int(b * A.SR); L = n1 - n0; xf = int(1.2 * A.SR); env = np.ones(L); env[:xf] = np.linspace(0, 1, xf); env[-xf:] = np.linspace(1, 0, xf)
        bed[n0:n1] = bed[n0:n1] * (1 - env) + sus[:L] * env * 0.9
    soft = mask(getattr(_cues, 'SOFT', []), 2.0); n = min(len(bed), len(soft)); bed[:n] *= 1 - 0.5 * soft[:n]      # the bed is halved under the press conferences
    M.music(bed, g=PK['music_gain'], duck=PK['music_duck'], fade_out=3.0); M.render(f'{HERE}/mix.wav')
    open(f'{HERE}/list.txt', 'w').write(''.join(f"file 'scene_{s['id']}.mp4'\n" for s in tl['shots']))
    sh('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{HERE}/list.txt', '-c', 'copy', f'{HERE}/silent.mp4')
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{HERE}/mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = json.loads(re.findall(r'\{[^{}]*\}', r)[-1])
    ln = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    sh('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{HERE}/mix.wav', '-af', ln, '-ar', '48000', f'{HERE}/mix_norm.wav')
    # one encode for hosting: GitHub file limit 100 MB, so crf 26 veryfast (the scene files are crf 18)
    sh('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{HERE}/silent.mp4', '-i', f'{HERE}/mix_norm.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', os.environ.get('CRF', '26'),
       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', f'{HERE}/{OUT}')
    print('wrote', OUT, round(os.path.getsize(f'{HERE}/{OUT}') / 1e6, 1), 'MB')

if step in ('thumb', 'all'):
    env = dict(os.environ, W='1920', H='1080')
    subprocess.run(['python3', os.path.join(ROOT, 'render/render.py'), f'{HERE}/index.html', 'still', 'thumb_1920.png', 'drawThumb()'], check=True, env=env)
    sh('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{HERE}/thumb_1920.png', '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', f'{HERE}/thumbnail.jpg')
