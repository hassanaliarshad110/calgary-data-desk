"""Awazzzz Mindset score: dark cinematic (low strings/pad drone, sparse piano, heartbeat kick, risers into quote
cards, soft boom on the twist), clearly audible, ducked ~45% under the voice. Writes mix_raw.wav (then loudnorm -14)."""
import numpy as np, json, wave
from scipy.signal import lfilter
SR = 44100
tl = json.load(open('timeline.json')); TOT = tl['total']; N = int(TOT * SR) + SR // 2
info = json.load(open('aud_info.json'))
rng = np.random.default_rng(1216)
def lp(x, a): return lfilter([1 - a], [1, -a], x)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N); R = np.zeros(N)
def add(sig, t0, g=1.0, pan=0.0):
    i = int(t0 * SR); 
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * g * (1 - pan); R[i:i + n] += sig[:n] * g * (1 + pan)
Ls = tl['lines']; st = lambda k: Ls[k]['start']; LINES_D = lambda k: Ls[k]['dur']
W_ = lambda k, i: st(k) + info[k]['words'][i][0]
q1_quote = st('q1'); twist = st('n6') - 0.05; lift = st('n7') - 0.3
BPM = 64; beat = 60 / BPM; bar = 4 * beat
dark = [(48, [0, 3, 7]), (44, [0, 4, 7]), (41, [0, 3, 7]), (43, [0, 4, 7])]     # Cm Ab Fm G
hope = [(51, [0, 4, 7]), (46, [0, 4, 7]), (48, [0, 3, 7]), (44, [0, 4, 7])]     # Eb Bb Cm Ab
nbar = int(TOT / bar) + 2
for b in range(nbar):
    t0 = b * bar; root, iv = (hope if t0 >= lift - 0.5 else dark)[b % 4]
    n = int(bar * SR) + SR; tt = np.arange(n) / SR
    env = np.minimum(1, tt / 1.2) * np.clip((bar + 1.0 - tt) / 1.0, 0, 1)
    # low drone (root + fifth), slightly saw-ish
    dr = np.zeros(n)
    for m, g in ((root - 12, 1.0), (root - 5, 0.5)):
        f = hz(m)
        for k in range(1, 6): dr += np.sin(2 * np.pi * f * k * tt + k) / k * g
    dr = lp(dr, 0.97) * env * 0.10 * (1 + 0.15 * np.sin(2 * np.pi * 0.25 * tt))
    add(dr, t0)
    # strings pad (chord, detuned, slow swell)
    pd = np.zeros(n)
    for v in iv:
        for det in (-0.25, 0.25):
            f = hz(root + 12 + v) + det
            pd += np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt) + 0.12 * np.sin(2 * np.pi * 3 * f * tt)
    pd = lp(pd, 0.9) * env * (0.028 if t0 < lift else 0.036)
    add(pd, t0, 1, -0.2); add(pd * 0.8, t0 + 0.03, 1, 0.25)
    # sparse piano motif (2 notes per bar, more after the lift)
    notes = [root + 24 + iv[2], root + 24 + iv[1]] if b % 2 == 0 else [root + 24, root + 24 + iv[2], root + 36]
    if t0 >= lift: notes = [root + 24 + iv[0], root + 24 + iv[1], root + 24 + iv[2], root + 36]
    for j, m in enumerate(notes):
        tn = t0 + j * (bar / len(notes)) + (0.0 if j == 0 else 0.05)
        nn = int(2.2 * SR); u = np.arange(nn) / SR; f = hz(m)
        pz = (np.sin(2 * np.pi * f * u) + 0.35 * np.sin(2 * np.pi * 2.002 * f * u) * np.exp(-u * 3) + 0.15 * np.sin(2 * np.pi * 3.01 * f * u) * np.exp(-u * 5)) * np.exp(-u * 1.6) * np.minimum(1, u / 0.004)
        add(pz * 0.05, tn, 1, 0.3 * (1 if j % 2 else -1))
# heartbeat kick (lub-dub on every beat after the hook), off during the quote card reveal peaks a little
for k in range(int(TOT / beat) + 1):
    t0 = k * beat
    if t0 > TOT - 1.0: break
    for off, g in ((0, 1.0), (0.17, 0.6)):
        nn = int(0.35 * SR); u = np.arange(nn) / SR; f = 45 + 55 * np.exp(-u * 30)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 10)
        add(s * 0.42 * g * (0.7 if t0 < st('n2') else 1.0), t0 + off)
def riser(end, d=2.0, g=0.3):
    nn = int(d * SR); u = np.arange(nn) / SR; x = rng.standard_normal(nn)
    sw = np.sin(2 * np.pi * np.cumsum(200 + 900 * (u / d) ** 2) / SR) * 0.25
    s = (lp(x, 0.8 - 0.5 * 0) * 0.7 + sw) * (u / d) ** 2.2
    add(s * g, end - d, 1, 0)
def boom(t, g=0.9):
    nn = int(2.2 * SR); u = np.arange(nn) / SR; f = 32 + 60 * np.exp(-u * 5)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 1.8) + lp(rng.standard_normal(nn), 0.95) * np.exp(-u * 4) * 0.5
    add(s * g, t)
def hit(t, g=0.35):  # soft orchestral-ish hit: low string stab + shimmer
    nn = int(2.5 * SR); u = np.arange(nn) / SR; s = np.zeros(nn)
    for m in (38, 50, 57, 62): s += np.sin(2 * np.pi * hz(m) * u)
    s = lp(s, 0.85) * np.exp(-u * 1.5) * np.minimum(1, u / 0.01)
    add(s * g, t)
def whoosh(t, d=0.7, g=0.25):
    nn = int(d * SR); x = rng.standard_normal(nn); u = np.arange(nn) / nn
    add(lp(x, 0.88) * np.sin(np.pi * u) ** 2 * g, t - d / 2, 1, 0.2)
def thud(t, g=0.5):
    nn = int(0.6 * SR); u = np.arange(nn) / SR
    s = np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-u * 40)) / SR) * np.exp(-u * 14) + lp(rng.standard_normal(nn), 0.6) * np.exp(-u * 60) * 0.4
    add(s * g, t)
for s_ in tl['scenes'][1:]: whoosh(s_['start'], 0.6, 0.18)
def clap(t, g=0.16, pan=0.0):
    nn = int(0.09 * SR); u = np.arange(nn) / SR; x = rng.standard_normal(nn)
    add(lp(x, 0.3) * np.exp(-u * 45) * g, t, 1, pan)
def ping(t, g=0.18, f=2400):  # small metallic ping (the needle)
    nn = int(0.8 * SR); u = np.arange(nn) / SR
    add((np.sin(2 * np.pi * f * u) + 0.5 * np.sin(2 * np.pi * f * 2.71 * u)) * np.exp(-u * 7) * g, t, 1, 0.3)
def shimmer(t, g=0.12, d=0.9):  # ink crumbling to dust
    nn = int(d * SR); u = np.arange(nn) / SR; s = np.zeros(nn)
    for k in range(8): s += np.sin(2 * np.pi * (1800 + 300 * k) * u + k) * np.exp(-((u - k * d / 10) ** 2) / 0.004)
    add(s * g * np.exp(-u * 2), t, 1, -0.2)
def pricks(t0, t1, g=0.09):
    t = t0
    while t < t1: clap(t, g, 0.4); t += 0.11
def Wp(k, p):  # time of first word in line k starting with prefix p
    ws = info[k]['words']
    for i, w in enumerate(ws):
        if w[2].lower().strip('.,?!"').startswith(p): return st(k) + w[0]
    return st(k)
def steps(t0, t1, g=0.07, dt=0.19):
    t = t0; k = 0
    while t < t1: clap(t, g, 0.35 if k % 2 else -0.35); t += dt; k += 1
def buzz(t0, d, g=0.05, pan=0.3):  # flies
    nn = int(d * SR); u = np.arange(nn) / SR; f = 190 + 25 * np.sin(2 * np.pi * 3.1 * u) + 15 * np.sin(2 * np.pi * 7.3 * u)
    sq = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)); s = lp(sq, 0.7) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * u)) * np.minimum(1, u / 0.2) * np.minimum(1, (d - u) / 0.3)
    add(s * g, t0, 1, pan)
def growl(t, d=1.4, g=0.3):
    nn = int(d * SR); u = np.arange(nn) / SR; x = lp(rng.standard_normal(nn), 0.97)
    s = x * (1 + 0.8 * np.sin(2 * np.pi * 28 * u)) * np.sin(np.pi * u / d); add(s * g * 3, t, 1, -0.1)
def gallop(t0, t1, g=0.12):
    t = t0
    while t < t1:
        for off in (0, 0.09, 0.2): thud(t + off, g)
        t += 0.42
def splashS(t, g=0.5):
    nn = int(1.6 * SR); u = np.arange(nn) / SR; x = rng.standard_normal(nn)
    hi = (x - lp(x, 0.5)) * np.exp(-u * 5) * 0.8; body = lp(x, 0.9) * np.exp(-u * 3)
    add((hi + body) * g, t, 1, 0.1); boom(t, g * 0.8)
def hiss(t, d=1.0, g=0.12):
    nn = int(d * SR); u = np.arange(nn) / SR; x = rng.standard_normal(nn); hi = x - lp(x, 0.6)
    add(hi * np.sin(np.pi * u / d) ** 1.5 * g, t, 1, 0.2)
def crackle(t0, d=0.8, g=0.08):  # ice crackle
    t = t0
    while t < t0 + d: clap(t, g * (0.5 + rng.random()), rng.uniform(-0.5, 0.5)); t += rng.uniform(0.03, 0.12)
boom(0.0, 0.6); crackle(0.3, 1.0, 0.06); hit(Wp('h1', 'cold'), 0.32); shimmer(Wp('h1', 'cold'), 0.12, 1.1)
shimmer(Wp('n2', 'masnavi'), 0.12, 1.0); steps(st('n2'), Wp('n2', 'finds'), 0.05, 0.26); crackle(Wp('n2', 'frozen'), 0.7, 0.07)
whoosh(Wp('n3', 'ties'), 0.5, 0.18); steps(Wp('n3', 'takes'), Wp('n3', 'idlers'), 0.05, 0.24); ping(Wp('n3', 'baghdad'), 0.1, 1800)
riser(Wp('n4', 'wakes'), 1.4, 0.2); hiss(Wp('n4', 'wakes') + 0.1, 1.2, 0.14); boom(Wp('n4', 'pays'), 0.6); thud(Wp('n4', 'pays'), 0.4)
shimmer(Wp('n5', 'essence'), 0.12, 1.0); thud(Wp('n5', 'hungry'), 0.25)
riser(q1_quote - 0.05, 1.2, 0.22); hit(q1_quote - 0.05, 0.36); crackle(Wp('q1', 'frozen'), 0.6, 0.06)
boom(twist, 0.45); hit(Wp('n6', 'circumstance'), 0.28); ping(Wp('n6', 'money'), 0.1, 2000); ping(Wp('n6', 'guy'), 0.1, 1700)
riser(Wp('n7', 'sun'), 1.0, 0.16); ping(Wp('n7', 'bonus'), 0.12, 2200); ping(Wp('n7', 'title'), 0.12, 2400); hit(Wp('n7', 'win'), 0.3)
riser(st('q2') - 0.05, 1.0, 0.2); hit(st('q2'), 0.3); hiss(Wp('q2', 'release'), 1.0, 0.1); boom(Wp('q2', 'prey'), 0.5)
crackle(Wp('n8', 'cold'), 0.5, 0.05); [clap(Wp('n8', 'rule') + 0.07 * k, 0.03, 0.3) for k in range(12)]; ping(Wp('n8', 'lands'), 0.1, 2200)
ping(Wp('n9', 'word'), 0.12, 2400)
shimmer(Wp('n10', 'warm'), 0.12, 1.0); boom(Wp('n10', 'follow') - 0.1, 0.4); hit(Wp('n10', 'follow') + 0.2, 0.3)
music = np.stack([L, R], 1)
def rd(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; w.close(); return a
V = np.zeros(N)
for k, l in Ls.items():
    a = rd(f'aud/{k}.wav'); i = int(l['start'] * SR); V[i:i + len(a)] += a[:N - i]
e = np.clip(lfilter([1 - 0.9994], [1, -0.9994], np.abs(V)) * 22, 0, 1)
g = 0.6 * (1 - 0.45 * e)            # bed clearly audible, ducked ~45% under the voice
music *= g[:, None]
fade = np.ones(N); fe = int((TOT - 0.8) * SR); fade[fe:] = np.linspace(1, 0, N - fe); music *= fade[:, None]
mix = music + V[:, None] * 1.0
mix = mix / max(1e-9, np.abs(mix).max()) * 0.95
w = wave.open('mix_raw.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
print('ok', round(TOT, 2), 'q1', round(q1_quote, 2), 'twist', round(twist, 2), 'lift', round(lift, 2))
