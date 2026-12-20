"""Episode 22 audio: scene-aware desi score + SFX + DIALOGUE-FIRST mix (Hassan's sound rule, Nov 14 2026).
Writes stems (voice / music / sfx), checks every dialogue line (voice vs music+SFX, 300-3400 Hz, >= 10 dB; SFX peak >= 10 dB under voice peak),
fixes failing lines by extra ducking, and writes ep8_mix.wav (loudness set later to -14 LUFS / -1 dBTP with ffmpeg loudnorm)."""
import sys, json, wave, numpy as np
from scipy.signal import lfilter, butter, sosfilt
TL = json.load(open('timeline.json')); DUR = TL['total'] + .4
sys.argv = ['x', str(DUR)]
import musiclib as M
def _onepole(x, k): return lfilter([k], [1, -(1 - k)], np.asarray(x, np.float64)).astype(np.float32)
M.onepole = _onepole
M.shaker = lambda g=1.0: np.zeros(10, np.float32)          # v2: no shaker hiss (sounded like wheezing under the voices)
_slap = M.slap; M.slap = lambda g=1.0, d=.06: _slap(g * .35, d)
_rng_std = M.rng.standard_normal
def _bansuri(f, d, g=1.0, f_from=None, vib=1.0):
    x = M.tt(d); fr = np.full_like(x, f)
    if f_from: fr = f + (f_from - f) * np.exp(-x * 40)
    fr = fr * (1 + .006 * vib * np.clip(x / .25, 0, 1) * np.sin(2 * np.pi * 5.6 * x))
    ph = 2 * np.pi * np.cumsum(fr) / M.SR; s = np.sin(ph) + .18 * np.sin(2 * ph) + .06 * np.sin(3 * ph)
    return s * np.clip(x / .05, 0, 1) * np.clip((d - x) / .08, 0, 1) * g * .32          # v2: pure tone, no breath noise
M.bansuri = _bansuri
from musiclib import *
onepole = _onepole; bansuri = _bansuri; shaker = M.shaker; slap = M.slap
S = {s['id']: s['start'] for s in TL['scenes']}; D = {s['id']: s['dur'] for s in TL['scenes']}
Lb = TL['lines']; LA = lambda i: Lb[i]['abs']; LE = lambda i: Lb[i]['abs'] + Lb[i]['d']; LS_ = LA
bar = 8 * E
def groove(t0, t1, g=.8, chords=('D', 'A', 'G', 'D'), mel=True, mg=.5):
    n = int((t1 - t0) / bar)
    if n <= 0: return
    kaharwa(t0, n, g)
    for i in range(n): chord(chords[i % 4], t0 + i * bar, bar * .98, .5)
    if mel: theme(t0, mg, n)
def sarangi(f, d, g=1.0, f_from=None, vib=1.0):   # sad violin/sarangi: bright saw-ish tone, slow vibrato, slide
    x = tt(d); f0 = f_from or f; fr = f0 + (f - f0) * np.clip(x / .25, 0, 1); fr = fr * (1 + .012 * vib * np.sin(2 * np.pi * 5.5 * x) * np.clip(x / .2, 0, 1))
    ph = 2 * np.pi * np.cumsum(fr) / SR; s = sum(np.sin(n * ph) / n ** 1.2 for n in range(1, 9))
    s = onepole(s, .25); env = np.clip(x / .12, 0, 1) * np.clip((d - x) / .25, 0, 1)
    return (s * env * .35 * g).astype(np.float32)
def sadSting(t, g=.8):   # the crying-girl "sad violin": a descending sarangi sob
    for n, dd, o, slide in [(12, .45, 0, 14), (10, .45, .42, None), (8, .5, .84, None), (7, .9, 1.3, 8)]:
        put(sarangi(hz(n), dd, g, f_from=hz(slide) if slide else None, vib=1.6), t + o)


# ================= EPISODE 22 cues =================
RZ = dict(in0=2.2, in1=3.2, snap1=5.2, slow0=5.4, catch1=7.45, foot=9.75, loose=11.8, cutP=12.2, cutB=14.95, snap2=17.35, amIn=18.3, baans=22.5, free=23.55, off=24.5, mama=25.4, pk=29.35, flip0=30.5, flip1=31.0, throwB=31.3, splash=31.75, sorry=38.0, give=41.2, dh=43.15)
wS = S['why']; gust = LE('a0') - .15; gA = LE('da2') + .02; gB = LE('z1') + .02
def pulse(t0, t1, g=.24, f=600, st=E):
    t = t0
    while t < t1: put(na(g, f), t); t += st
# cold: hit on frame 0, running pulse, nervous harmonium, a bansuri swirl on every gust
put(boom(1.0), 0.0); put(cymbal(.9, 1.6), 0.0)
put(harmonium([hz(-12), hz(-5), hz(-1)], wS, .35, att=.25), 0.05); pulse(.3, wS, .24)
put(bansuri(hz(13), .4, .6, f_from=hz(6)), gust + .05); put(bansuri(hz(16), .5, .5, f_from=hz(9)), gust + .4)
# why: comic plucks for Dada Abu's glasses, suspended chord while Zahra Miss reads, low drone + tremolo for the rope
put(boom(.6), wS + .4)
for k in range(5): put(pluck(hz([0, 3, 5, 3, 7][k] + 12), .18, .45), LE('da1') + .04 + k * .07)
put(bansuri(hz(13), .5, .6, f_from=hz(6)), gA + .1)
put(harmonium([hz(-13), hz(-6), hz(-1)], LE('z1') - LA('z1') + .6, .4, att=.3), LA('z1') - .5)
put(bansuri(hz(15), .6, .6, f_from=hz(8)), gB + .1); pulse(gB + .1, S['gag'] - .2, .26, 620)
put(harmonium([hz(-24), hz(-17), hz(-13)], S['gag'] - LE('b1') - .1, .5, att=.4), LE('b1') + .1)
# gag
groove(S['gag'] - .1, LE('a2') + .2, .34, mel=True, mg=.28)
put(bansuri(hz(14), .14, .5), LA('pf') + .05); put(bansuri(hz(9), .35, .5, f_from=hz(14)), LA('pf') + .19)
for k in range(4): put(pluck(hz([7, 4, 0, -5][k] + 12), .16, .45), LE('a2') + .05 + k * .12)
sadSting(LA('k2') + .1, .7)
put(sarangi(hz(5), .9, .8, f_from=hz(9), vib=2), LE('k2') + .05)
for k in range(8): put(pluck(hz([0, 3, 5, 7, 10, 12, 10, 7][k]), .22, .55), LE('a4') + .1 + k * .16)
# power
p0 = S['power']; q = LA('qp')
t = p0 + .1; step = E / 2
while t < q - .5:
    put(na(.22 + .45 * (t - p0) / (q - p0), 560 + 180 * (t - p0) / (q - p0)), t); step = max(E / 4, step * .95); t += step
for i in range(9): put(harmonium([hz(i - 12), hz(i - 5)], .5, .22 + .05 * i, att=.05), p0 + .7 + i * (q - p0 - 1.3) / 9)
put(boom(1.0), q - .45); put(cymbal(1.0, 2.6), q - .45)
put(harmonium([hz(-12), hz(-8), hz(-5), hz(0), hz(4), hz(7)], 1.6, 1.2, att=.02), q - .45)
# rescue
r0 = S['rescue']; R = {k: r0 + v for k, v in RZ.items()}
put(harmonium([hz(-13), hz(-6)], 2.2, .35, att=.2), r0 + .05)
for n, dd, tt0 in [(0, .25, 0), (7, .25, .22), (12, .4, .44)]: put(bansuri(hz(n + 12), dd, .8), R['in0'] - .1 + tt0)
pulse(r0 + .3, R['snap1'] - .1, .24, 600)
put(boom(1.0), R['snap1']); put(cymbal(.8, 1.4), R['snap1'])
put(harmonium([hz(-24), hz(-17), hz(-13)], R['catch1'] - R['slow0'], .5, att=.2), R['slow0'])      # slow-mo
put(boom(1.0), R['catch1']); put(harmonium([hz(-12), hz(-5), hz(0)], .6, .7, att=.02), R['catch1'] + .03)
put(harmonium([hz(-12), hz(-11)], .5, .6, att=.02), LE('b3') + .05)
put(bansuri(hz(4), .6, .6, f_from=hz(14)), R['loose'])                                            # the wind turns
pulse(R['cutP'], R['cutB'], .26, 640, E / 2)
put(harmonium([hz(-13), hz(-10), hz(-6)], R['snap2'] - R['cutP'], .4, att=.3), R['cutP'])
put(boom(1.0), R['snap2']); put(cymbal(.9, 1.6), R['snap2'])
put(harmonium([hz(-13), hz(-10), hz(-6), hz(-1)], R['free'] - R['snap2'] - .3, .42, att=.2), R['snap2'] + .3)
t = R['snap2'] + .4; step = E
while t < R['free'] - .1:
    put(na(.25 + .3 * (t - R['snap2']) / (R['free'] - R['snap2']), 560 + 160 * (t - R['snap2']) / (R['free'] - R['snap2'])), t); step = max(E / 4, step * .965); t += step
put(boom(.9), R['free']); put(harmonium([hz(-12), hz(-5), hz(0), hz(4), hz(7)], 1.3, 1.0, att=.02), R['free'] + .02); put(cymbal(.6, 1.6), R['free'])
for k in range(6): put(pluck(hz([0, 4, 7, 12, 7, 4][k] + 12), .2, .5), R['mama'] - .1 + k * .1)                        # Baba's bucket: comic
pulse(R['mama'] + .6, R['pk'], .2, 580)
put(harmonium([hz(-13), hz(-6), hz(-1)], R['throwB'] - R['pk'], .45, att=.3), R['pk'])
for i in range(8): put(na(.3 + .05 * i, 600 + 30 * i), R['flip0'] + i * .1)
put(boom(1.0), R['splash']); put(cymbal(1.0, 1.8), R['splash'])
for k in range(7): put(pluck(hz([12, 10, 7, 5, 3, 0, -5][k] + 12), .18, .5), R['splash'] + .35 + k * .09)
put(harmonium([hz(-12), hz(-8), hz(-5), hz(0)], LE('a8') - LA('k4') + .3, .35, att=.4), LA('k4') - .2)                   # warm: Mama's lesson
put(bansuri(hz(7), .5, .45), LE('k4') + .02)
groove(R['dh'] - .1, S['secret'] - .1, .4, mel=True, mg=.35)
# secret
groove(S['secret'], LA('z2') - .2, .36, mel=True, mg=.3); groove(LA('k5') - .1, S['cliff'] - .2, .36, mel=True, mg=.3)
put(harmonium([hz(-13), hz(-6)], LE('z2') + 1.2 - LA('z2'), .3, att=.3), LA('z2') - .1)
for k in range(5): put(pluck(hz([7, 4, 7, 11, 14][k]), .2, .45), LE('z2') + .1 + k * .16)
put(harmonium([hz(-12), hz(-11)], .7, .45, att=.1), LE('z2') + .1)
for k in range(5): put(pluck(hz([12, 7, 12, 16, 19][k]), .2, .5), LE('q6') + .05 + k * .08)
c1 = S['cliff']
put(boom(1.0), c1); put(cymbal(.8, 1.4), c1)
put(harmonium([hz(-13), hz(-12), hz(-7)], D['cliff'] - .2, .7, att=.05), c1 + .05)
for k in range(10): put(na(.3 + .05 * k, 600 + 50 * k), c1 + .1 + k * .12)
e0 = S['endcard'] + .1
put(harmonium([hz(-12), hz(-5), hz(0), hz(4)], LE('n3') - e0 + .3, .4, att=.4), e0)
kaharwa(LE('n3') - 1.6, max(1, int((S['endcard'] + D['endcard'] - 1.8 - LE('n3') + 1.6) / bar)), .6, fill_last=False)
nb2 = max(1, int((S['endcard'] + D['endcard'] - 1.8 - e0) / bar))
for i in range(nb2): chord(('D', 'A', 'G', 'D')[i % 4], e0 + i * bar, bar * .98, .4)
theme(e0, .45, nb2)
fin = e0 + nb2 * bar
put(ghe(1.0), fin); put(na(1.0), fin); put(cymbal(.7, 1.8), fin)
put(harmonium([hz(-12), hz(-5), hz(0), hz(4), hz(7)], 1.4, 1.0, att=.02), fin); put(bansuri(hz(12), 1.2, .8), fin)
N = M.N; m = M.out[:N].copy()
fade = np.clip((DUR - np.arange(N) / SR) / 1.0, 0, 1); m *= fade
m = np.tanh(m * 1.4) / np.tanh(1.4); m /= np.abs(m).max() / .9
mus = m.astype(np.float32)
# ---------------- SFX ----------------
rng = np.random.default_rng(5)
sfx = np.zeros(N, np.float32); voice = np.zeros(N, np.float32)
def P(buf, a, t, g=1.0):
    i = int(t * SR); a = np.asarray(a, np.float32)[:max(0, N - i)]; buf[i:i + len(a)] += a * g
def rd(f):
    w = wave.open(f); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
def whoosh(d=.45): n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d); return onepole(n, .08) * np.sin(np.pi * x / d) ** 2 * 1.4
def thump(f=70, d=.5, g=1): x = tt(d); return np.sin(2 * np.pi * (f * x + f * 2 * (1 - np.exp(-x * 20)) / 20)) * np.exp(-x * 8) * g
def pop(f=900, d=.12): x = tt(d); return np.sin(2 * np.pi * f * x * (1 + 3 * x)) * np.exp(-x * 35)
def ding(f=1320, d=.8): x = tt(d); return (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 5) * .5
def sweep(f0, f1, d, g=.25):
    x = tt(d); f = f0 * (f1 / f0) ** (x / d); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .3 * np.sin(2 * ph)) * g * np.clip(x / .05, 0, 1) * np.clip((d - x) / .05, 0, 1)
def sparkle(d=.7):
    o = np.zeros(int(d * SR), np.float32)
    for i in range(7): s = ding(1500 + i * 230, .35) * .5; j = int(i * .07 * SR); o[j:j + len(s)] += s[:len(o) - j]
    return o
def flush(d=1.8):
    n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d)
    return onepole(n, .05) * (1 + .6 * np.sin(2 * np.pi * 7 * x)) * np.clip(x / .08, 0, 1) * np.exp(-x * 1.3) * 2.2 + np.sin(2 * np.pi * (180 + 80 * np.sin(2 * np.pi * 11 * x)) * x) * np.exp(-x * 2) * .15
def formant_voice(f0, d, F1, F2, g=1.0):
    x = tt(d); f = f0(x) if callable(f0) else np.full_like(x, f0); ph = 2 * np.pi * np.cumsum(f) / SR; s = np.zeros_like(x)
    for n in range(1, 16):
        fn = n * f; a = np.exp(-((fn - F1(x)) / 260) ** 2) + .7 * np.exp(-((fn - F2(x)) / 400) ** 2) + .05
        s += a * np.sin(n * ph)
    return s * g
def meow(d=.6, base=620):
    x0 = lambda x: base * (1 + .45 * np.sin(np.pi * np.clip(x / d, 0, 1)) - .25 * x / d)
    s = formant_voice(x0, d, lambda x: 1100 - 500 * x / d, lambda x: 2600 - 1300 * x / d)
    x = tt(d); return s * np.clip(x / .04, 0, 1) * np.clip((d - x) / .12, 0, 1) * .12
def bark():
    d = .17; x = tt(d); s = formant_voice(lambda x: 330 - 300 * x, d, lambda x: 900 + 0 * x, lambda x: 1700 + 0 * x)
    n = onepole(rng.standard_normal(len(x)), .3) * .5
    return (s * .1 + n * .3) * np.exp(-x * 12) * np.clip(x / .01, 0, 1)
def crack(n=4, sp=.05):
    o = np.zeros(int((n * sp + .2) * SR), np.float32)
    for i in range(n):
        c = rng.standard_normal(int(.03 * SR)); c = c - onepole(c, .3); c *= np.exp(-tt(.03) * 120); j = int(i * sp * SR * (1 + .3 * rng.random())); o[j:j + len(c)] += c[:len(o) - j] * .9
    return o
def thwack():
    x = tt(.25); return (np.sin(2 * np.pi * 900 * x) * .5 + np.sin(2 * np.pi * 1450 * x) * .4) * np.exp(-x * 40) + onepole(rng.standard_normal(len(x)), .5) * np.exp(-x * 60) * .6
def tuk(): x = tt(.12); return np.sin(2 * np.pi * 700 * x) * np.exp(-x * 60) * .7
def cheer(d=2.2):
    n = rng.standard_normal(int(d * SR)); x = tt(d); b = onepole(n, .25) - onepole(n, .03)
    env = np.clip(x / .15, 0, 1) * np.exp(-x * .9) * (1 + .3 * np.sin(2 * np.pi * 6 * x)); o = b * env * 1.2
    for k in range(6): j = int(rng.uniform(0, d - .5) * SR); v = formant_voice(lambda xx, f=rng.uniform(380, 600): f * (1 + .2 * xx), .35, lambda xx: 800 + 0 * xx, lambda xx: 1300 + 0 * xx) * .05 * np.exp(-tt(.35) * 3); o[j:j + len(v)] += v
    return o
def steps(t0, n, sp=.14, g=.25):
    for i in range(n): P(sfx, thump(150, .08, 1) * .6, t0 + i * sp, g); P(sfx, pop(400, .04) * .2, t0 + i * sp, g)
def boing(): return sweep(180, 520, .35, .3) * (1 + .5 * np.sin(2 * np.pi * 30 * tt(.35)))
def scratch(): x = tt(.4); n = onepole(rng.standard_normal(len(x)), .4); return n * np.abs(np.sin(2 * np.pi * (6 + 20 * x) * x)) * .8 * np.exp(-x * 3)
def rewind(d=1.6):
    x = tt(d); f = 900 + 600 * np.sin(2 * np.pi * 9 * x); return np.sin(2 * np.pi * np.cumsum(f) / SR) * .08 + whoosh(d) * .5
def coo(d=.9, f=190):   # pigeon "gutur-goo": three soft throaty syllables
    o = np.zeros(int(d * SR), np.float32)
    for j, (st, ln, ff) in enumerate([(0, .18, f * 1.1), (.22, .2, f * .95), (.46, .4, f)]):
        s = formant_voice(lambda x, ff=ff: ff * (1 - .15 * x / ln), ln, lambda x: 420 + 0 * x, lambda x: 900 + 0 * x) * .12
        x = tt(ln); s = s * np.sin(np.pi * np.clip(x / ln, 0, 1)) ** 1.5; i = int(st * SR); o[i:i + len(s)] += s[:len(o) - i]
    return o
def flap(n=6, sp=.07, g=1.0):
    o = np.zeros(int((n * sp + .2) * SR), np.float32)
    for i in range(n): w = whoosh(.06) * .8; j = int(i * sp * SR); o[j:j + len(w)] += w[:len(o) - j]
    return o * g
def slide(f0=500, f1=1400, d=.6): return sweep(f0, f1, d, .18)
def bell(n=3, sp=.16, f=2100):
    o = np.zeros(int((n * sp + .9) * SR), np.float32)
    for i in range(n):
        x = tt(.8); b = (np.sin(2 * np.pi * f * x) + .6 * np.sin(2 * np.pi * f * 2.76 * x) + .3 * np.sin(2 * np.pi * f * 5.4 * x)) * np.exp(-x * 6) * .4; j = int(i * sp * SR); o[j:j + len(b)] += b[:len(o) - j]
    return o
def rumble(d, g=1.0, rate=9.0):   # cart wheels on bricks: low noise + clacks
    n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d); o = onepole(onepole(n, .04), .05) * 4
    for k in range(int(d * rate)):
        j = int(rng.uniform(0, d - .05) * SR); c = thump(160 + 80 * rng.random(), .05) * .5; o[j:j + len(c)] += c[:len(o) - j]
    return o * g
def rattle(d, g=1.0):
    o = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * 14)):
        j = int(rng.uniform(0, d - .05) * SR); c = (np.sin(2 * np.pi * (700 + 500 * rng.random()) * tt(.04)) * np.exp(-tt(.04) * 80)) * .5; o[j:j + len(c)] += c[:len(o) - j]
    return o * g
def skid(d=2.4):
    n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d); b = n - onepole(n, .15)
    return onepole(b, .6) * (1 + .4 * np.sin(2 * np.pi * 23 * x)) * np.clip(x / .1, 0, 1) * np.exp(-x * .6) * 1.1
def whistle(d=.9):
    x = tt(d); f = 2600 + 120 * np.sign(np.sin(2 * np.pi * 28 * x)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * .22 * np.clip(x / .03, 0, 1) * np.clip((d - x) / .08, 0, 1) + onepole(rng.standard_normal(len(x)), .5) * .04
def birds(d, g=1.0):
    o = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * 1.6)):
        j = int(rng.uniform(0, max(.01, d - .4)) * SR); f0 = rng.uniform(2800, 4200); s = sweep(f0, f0 * rng.uniform(.7, 1.3), .12, .06); o[j:j + len(s)] += s[:len(o) - j]
    return o * g
def street(d, g=1.0):
    n = rng.standard_normal(int(d * SR)).astype(np.float32); return onepole(onepole(n, .01), .02) * 2.5 * g
def honk(d=.35): x = tt(d); return (np.sign(np.sin(2 * np.pi * 410 * x)) * .5 + np.sign(np.sin(2 * np.pi * 520 * x)) * .5) * .08 * np.clip((d - x) / .04, 0, 1)
def screech(d=.5, f=900):   # monkey "khiii!": rising-falling bright formant cry
    s = formant_voice(lambda x: f * (1 + .7 * np.sin(np.pi * np.clip(x / d, 0, 1))), d, lambda x: 1500 + 0 * x, lambda x: 3000 + 0 * x)
    x = tt(d); return s * np.clip(x / .02, 0, 1) * np.clip((d - x) / .1, 0, 1) * .14 * (1 + .3 * np.sin(2 * np.pi * 40 * x))
def chatter(n=5, sp=.11, f=700):
    o = np.zeros(int((n * sp + .3) * SR), np.float32)
    for i in range(n): s = screech(.09, f * (1 + .2 * rng.random())); j = int(i * sp * SR); o[j:j + len(s)] += s[:len(o) - j]
    return o
def buzz(d, g=1.0):   # transformer hum + crackles
    x = tt(d); o = (np.sign(np.sin(2 * np.pi * 100 * x)) * .05 + np.sin(2 * np.pi * 50 * x) * .08).astype(np.float32)
    for k in range(int(d * 10)):
        c = rng.standard_normal(int(.03 * SR)); c = (c - onepole(c, .3)) * np.exp(-tt(.03) * 120); j = int(rng.uniform(0, max(.01, d - .05)) * SR); o[j:j + len(c)] += c[:len(o) - j] * .45
    return o * g
def zap(d=.7):
    x = tt(d); n = rng.standard_normal(len(x)).astype(np.float32); return (n * .8 + np.sign(np.sin(2 * np.pi * 120 * x)) * .4) * np.exp(-x * 5) * (1 + np.sign(np.sin(2 * np.pi * 37 * x))) * .5
def munch(n=6, sp=.18):
    o = np.zeros(int((n * sp + .2) * SR), np.float32)
    for i in range(n): c = onepole(rng.standard_normal(int(.06 * SR)), .4) * np.exp(-tt(.06) * 40) * .6; j = int(i * sp * SR); o[j:j + len(c)] += c[:len(o) - j]
    return o
def creak(d=.6): x = tt(d); f = 180 + 120 * np.sin(2 * np.pi * 1.6 * x); return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .05 * np.clip(x / .05, 0, 1) * np.clip((d - x) / .1, 0, 1)).astype(np.float32)
def crowd(d, g=1.0):   # mela crowd murmur: band-limited noise + scattered voices + far bells
    n = rng.standard_normal(int(d * SR)).astype(np.float32); b = onepole(n, .12) - onepole(n, .02); o = b * 1.6
    for k in range(int(d * 2.5)):
        j = int(rng.uniform(0, max(.01, d - .4)) * SR); v = formant_voice(lambda xx, f=rng.uniform(140, 320): f * (1 + .1 * np.sin(6 * xx)), .3, lambda xx: 700 + 0 * xx, lambda xx: 1200 + 0 * xx) * .03 * np.sin(np.pi * np.clip(tt(.3) / .3, 0, 1)); o[j:j + len(v)] += v[:len(o) - j]
    return o * g
def sniffle(): x = tt(.35); n = rng.standard_normal(len(x)).astype(np.float32); return (n - onepole(n, .3)) * np.sin(np.pi * x / .35) ** 2 * .25
def megaphone(d=.25): return sweep(900, 1100, d, .05)
def squeal(d=.5): return sweep(2400, 2600, d, .03)
for lid, l in Lb.items():
    a = rd(f'aud/{lid}.wav'); act = a[np.abs(a) > .02]; r = np.sqrt(np.mean(act ** 2)) if len(act) else .1
    a = a * (.16 / r); pk = np.abs(a).max()
    if pk > .7: a = a * (.7 / pk)          # keep headroom; no clipping, no limiter needed on the voice
    P(voice, a, l['abs'])
# ambience: evening birds at home; mela crowd everywhere else
# v2: no continuous noise beds (crowd/birds) — they pumped under the ducking and sounded like wheezing.
# Every SFX is placed only in the GAPS between lines (P_gap trims anything that would touch a line).
SPANS = sorted((l['abs'] - .12, l['abs'] + l['d'] + .12) for l in Lb.values())
_P = P
def P(buf, a, t, g=1.0):
    if buf is not sfx: return _P(buf, a, t, g)
    a = np.asarray(a, np.float32); t1 = t + len(a) / SR
    for s0, s1 in SPANS:
        if s0 <= t < s1: return                       # starts inside a line: drop it
        if t < s0 < t1:                                 # runs into the next line: cut it before the line, 60 ms fade
            n = max(0, int((s0 - t) * SR)); a = a[:n].copy(); f = min(len(a), int(.06 * SR))
            if f: a[-f:] *= np.linspace(1, 0, f)
            break
    if len(a): _P(buf, a, t, g)
def moo(d=1.1, f0=118, g=1.0):   # cow "MOOO": low rising-falling throaty formant
    s = formant_voice(lambda x: f0 * (1 + .25 * np.sin(np.pi * np.clip(x / d, 0, 1)) - .1 * x / d), d, lambda x: 450 + 250 * np.clip(x / .3, 0, 1), lambda x: 850 + 0 * x)
    x = tt(d); return s * np.clip(x / .08, 0, 1) * np.clip((d - x) / .25, 0, 1) * .1 * g
def honks(t0, d, n, g=.5):
    for k in range(n):
        tt0 = t0 + rng.uniform(0, max(.01, d - .4)); f = rng.choice([1.0, .8, 1.25, .9])
        x = tt(.32); hk = (np.sign(np.sin(2 * np.pi * 410 * f * x)) * .5 + np.sign(np.sin(2 * np.pi * 520 * f * x)) * .5) * .08 * np.clip((.32 - x) / .04, 0, 1)
        P(sfx, onepole(hk, .35) * 1.6, tt0, g)
def engine(d, g=1.0):
    x = tt(d); return (np.sin(2 * np.pi * 42 * x) * .3 + np.sign(np.sin(2 * np.pi * 21 * x)) * .05) * np.clip(x / .2, 0, 1) * np.clip((d - x) / .3, 0, 1) * g

def chirp(n=2, f=3900, g=1.0):
    o = np.zeros(int((n * .11 + .15) * SR), np.float32)
    for i in range(n): s = sweep(f, f * 1.25, .07, .22); j = int(i * .11 * SR); o[j:j + len(s)] += s[:len(o) - j]
    return o * g
def splash(d=.7, g=1.0):
    n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d); b = n - onepole(n, .2)
    return onepole(b, .5) * np.exp(-x * 5) * np.clip(x / .01, 0, 1) * 1.3 * g
def plink(f=1500): x = tt(.25); return np.sin(2 * np.pi * f * x * (1 + .5 * np.exp(-x * 30))) * np.exp(-x * 18) * .5
def horn(d=.4): x = tt(d); return (np.sign(np.sin(2 * np.pi * 330 * x)) * .5 + np.sign(np.sin(2 * np.pi * 415 * x)) * .5) * .08 * np.clip((d - x) / .05, 0, 1)
def thorn(d=1.2, g=1.0):   # deep two-tone diesel horn "PAAAM"
    x = tt(d); env = np.clip(x / .05, 0, 1) * np.clip((d - x) / .2, 0, 1)
    s = sum(np.sign(np.sin(2 * np.pi * f * x)) * a for f, a in [(155, .5), (196, .4), (311, .15)])
    return onepole(s.astype(np.float32), .25) * env * .25 * g
def clack(d, rate=2.2, g=1.0):   # clickety-clack of wheels on rail joints (no noise bed)
    o = np.zeros(int(d * SR), np.float32); k = 0.0
    while k < d - .3:
        for dd in (0, .11):
            c = thump(120, .07, 1) * .6; c[:1323] += pop(500, .03)[:1323] * .25; j = int((k + dd) * SR); o[j:j + len(c)] += c[:len(o) - j]
        k += 1 / rate
    return o * g
def yelp(): return sweep(900, 1500, .18, .25) * np.exp(-tt(.18) * 6)
def whimper(): x = tt(.6); return sweep(1200, 800, .6, .12) * (1 + .5 * np.sin(2 * np.pi * 9 * x))
def brakes(d=1.2): return sweep(2800, 2400, d, .05) * (1 + .3 * np.sin(2 * np.pi * 31 * tt(d)))
def glass(d=.9):   # window shatter: noise burst + many bright tinkles
    o = np.zeros(int(d * SR), np.float32); n = rng.standard_normal(int(.25 * SR)).astype(np.float32); n = (n - onepole(n, .35)) * np.exp(-tt(.25) * 14) * 1.2; o[:len(n)] += n
    for i in range(22):
        f = rng.uniform(2500, 6500); s2 = np.sin(2 * np.pi * f * tt(.18)) * np.exp(-tt(.18) * 25) * .25; j = int(rng.uniform(.02, d - .2) * SR * (.4 + .6 * i / 22)); o[j:j + len(s2)] += s2[:len(o) - j]
    return o
def clang(d=1.0, f=420):   # metal pipe hit
    x = tt(d); return sum(np.sin(2 * np.pi * f * r * x) * a for r, a in [(1, .5), (2.76, .3), (5.4, .2), (8.9, .1)]) * np.exp(-x * 5) * .8
def bat_hit(): x = tt(.2); return (np.sin(2 * np.pi * 520 * x) * .6 + np.sin(2 * np.pi * 1180 * x) * .3) * np.exp(-x * 35) + onepole(rng.standard_normal(len(x)), .5) * np.exp(-x * 80) * .5
def cream(): x = tt(.35); n = onepole(rng.standard_normal(len(x)), .25); return n * np.exp(-x * 14) * 1.2 + thump(90, .35, 1) * .5
def paper(n=4, sp=.08):
    o = np.zeros(int((n * sp + .3) * SR), np.float32)
    for i in range(n): c = rng.standard_normal(int(.07 * SR)); c = (c - onepole(c, .4)) * np.sin(np.pi * tt(.07) / .07) * .25; j = int(i * sp * SR); o[j:j + len(c)] += c[:len(o) - j]
    return o
def bees(d, g=1.0, f=210):   # swarm buzz: detuned saw cluster with flutter (tonal, no noise bed); placed only in gaps
    x = tt(d); o = np.zeros(len(x), np.float32)
    for k, ff in enumerate([f, f * 1.03, f * .97, f * 1.5, f * 1.48]):
        fr = ff * (1 + .02 * np.sin(2 * np.pi * (5 + k) * x)); ph = 2 * np.pi * np.cumsum(fr) / SR; o += (2 * ((ph / (2 * np.pi)) % 1) - 1) * (.5 if k < 3 else .25)
    o = onepole(o, .35) * (1 + .4 * np.sin(2 * np.pi * 23 * x)) * np.clip(x / .1, 0, 1) * np.clip((d - x) / .2, 0, 1)
    return o * .06 * g
def shutter():
    a = thump(110, .3, 1.3).astype(np.float32) * .9; c = crack(2, .03); n = min(len(a), len(c)); a[:n] += c[:n] * .5; return a
def achoo():
    a = formant_voice(lambda x: 260 + 120 * x, .35, lambda x: 700 + 0 * x, lambda x: 1800 + 0 * x) * .08 * np.sin(np.pi * np.clip(tt(.35) / .35, 0, 1))
    n = rng.standard_normal(int(.5 * SR)).astype(np.float32); ch = (n - onepole(n, .2)) * np.exp(-tt(.5) * 6) * .9
    o = np.zeros(int(.9 * SR), np.float32); o[:len(a)] += a; o[int(.33 * SR):int(.33 * SR) + len(ch)] += ch; return o
def click(): x = tt(.08); return (np.sin(2 * np.pi * 1800 * x) * .5 + np.sin(2 * np.pi * 2900 * x) * .3) * np.exp(-x * 90) + thump(200, .08) * .4
def flow(d, g=1.0):   # water rush at the jharna: band-limited noise, ONLY placed in gaps (no continuous bed)
    n = rng.standard_normal(int(d * SR)).astype(np.float32); x = tt(d); b = onepole(n, .35) - onepole(n, .06)
    return b * np.clip(x / .2, 0, 1) * np.clip((d - x) / .3, 0, 1) * .5 * g
def snapR():
    a = crack(3, .03) * 1.2; b = thump(120, .2, 1) * .6; o = np.zeros(max(len(a), len(b)), np.float32); o[:len(a)] += a; o[:len(b)] += b; return o
def clay(g=1.0):   # matka "tok": hollow clay knock
    x = tt(.25); return (np.sin(2 * np.pi * 320 * x) * .6 + np.sin(2 * np.pi * 760 * x) * .3) * np.exp(-x * 22) * g + np.pad(thump(140, .15), (0, len(x) - len(thump(140, .15)))) * .3
def twang(d=.6):
    x = tt(d); f = 520 * np.exp(-x * 3) + 90; ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + .4 * np.sin(3 * ph)) * np.exp(-x * 4) * .5 + clang(d, 300) * .4
def gustS(d=.9, g=1.0):   # a short wind gust: tonal whistle sweep + soft whoosh (gaps only, never a bed)
    x = tt(d); w = np.sin(2 * np.pi * np.cumsum(420 + 260 * np.sin(np.pi * x / d)) / SR) * .12 * np.sin(np.pi * x / d) ** 2
    h = whoosh(d); n = min(len(w), len(h)); return (w[:n] + h[:n] * .9) * g
# cold
P(sfx, whoosh(.5), 0.0, 1.0); P(sfx, thump(55, .4, 1.2), 0.0, .8); P(sfx, paper(3, .06), 0.02, .7)
steps(LE('k0') + .02, 2, .1, .25); P(sfx, paper(4, .07), LE('q0') + .02, .6)
P(sfx, gustS(1.0), LE('a0') + .02, 1.0); P(sfx, paper(5, .07), LE('a0') + .1, .6)
P(sfx, gustS(.5), wS - .4, .6)
# why
P(sfx, thwack(), wS + .45, .6); P(sfx, paper(3, .06), wS + .4, .6)
P(sfx, boing(), LE('da1') + .02, .35)
P(sfx, gustS(1.0), gA, 1.0); P(sfx, paper(4, .07), LA('z1') - .4, .6)
P(sfx, gustS(.9), gB, 1.0); steps(LE('b1') + .05, 4, .1, .3); P(sfx, boing(), LE('b1') + .4, .5); P(sfx, creak(.6), LE('b1') + .85, .9)
P(sfx, creak(.5), LE('l1') + .05, 1.0); P(sfx, crack(3, .05), LE('l1') + .4, .5)
for i in range(3): P(sfx, pop(700 + i * 120, .1), LE('pf') - .3 + i * .1, .2)
P(sfx, whoosh(.3), LE('a2') + .02, .5)
P(sfx, ding(1600, .4), LE('a4') + .1, .45); P(sfx, sparkle(.5), LE('a4') + .3, .35)
P(sfx, whoosh(.9), LE('jj') + .05, 1.0); steps(LE('jj') + .1, 6, .1, .3); P(sfx, thump(80, .3), LE('jj') + .85, .8)
# power
P(sfx, flush(.5), p0 + .05, .5); P(sfx, sweep(200, 900, LE('n2') - p0 - .9, .1), p0 + .9)
P(sfx, thump(45, 1.2, 1.2), q - .45); P(sfx, whoosh(.8), q - .5, .9); P(sfx, sparkle(1.0), LE('qp') + .05, .6); P(sfx, whoosh(1.0), LE('qp') + .45, .8)
# rescue
P(sfx, creak(.3), r0, .8); P(sfx, whoosh(.5), R['in0'] + .13, .9)
P(sfx, creak(.5), LE('q1') + .03, .9); P(sfx, snapR(), R['snap1'] - .02, 1.2); P(sfx, twang(.5), R['snap1'] + .02, .6)
P(sfx, whoosh(.7), LE('l2') + .03, .8)
P(sfx, thump(60, .5, 1.4), R['catch1'], 1.0); P(sfx, clang(.4, 300), R['catch1'] + .02, .4)
P(sfx, thwack(), R['foot'] - .2, .7)
P(sfx, gustS(1.0), R['loose'] - .1, 1.1); P(sfx, paper(4, .07), R['loose'], .6)
P(sfx, gustS(.6), LE('k3') + .05, .7)
P(sfx, snapR(), R['snap2'] - .02, 1.3); P(sfx, thump(45, .8, 1.5), R['snap2'] + .08, 1.1); P(sfx, creak(.6), R['snap2'] + .5, .9); steps(R['amIn'], 6, .13, .35)
P(sfx, thump(120, .25, 1.2), R['free'] - .12, 1.0); P(sfx, thwack(), R['free'] + .03, .8); P(sfx, pop(700, .12), R['free'] + .18, .5); P(sfx, cheer(1.0), R['free'] + .3, .5); P(sfx, whoosh(.7), R['off'], .8)
for k in range(3): P(sfx, plink(1300 + 250 * k), R['mama'] + .05 + k * .13, .5)
for k in range(3): P(sfx, plink(1500 + 200 * k), LE('bb1') + .05 + k * .12, .4)
P(sfx, paper(3, .06), R['pk'] - .35, .6)
P(sfx, whoosh(.3), LE('a6') + .02, 1.0); P(sfx, splash(.9, 1.5), R['splash'] - .02, 1.4); P(sfx, thump(60, .4, 1.0), R['splash'], .7)
for k in range(4): P(sfx, plink(1100 + 180 * k), R['splash'] + .55 + k * .14, .45)
P(sfx, clang(.5, 520), R['splash'] + .5, .35)
P(sfx, sparkle(.5), LE('a7') + .05, .4); P(sfx, ding(1320, .6), LE('k4') + .03, .25)
P(sfx, sparkle(.5), LE('a8') + .03, .35); P(sfx, cheer(.7), LE('am2') + .05, .35)
# secret
s0 = S['secret']; steps(LA('a5') - .25, 2, .12, .2)
P(sfx, sparkle(.5), LE('kn') + .05, .35); P(sfx, boing(), LE('z2') + .3, .35)
P(sfx, pop(900, .12), LE('k5') + .03, .4); P(sfx, clang(.4, 900), LE('q6') + .14, .6); P(sfx, click(), LE('q6') + .12, 1.0); P(sfx, sparkle(.6), LE('q6') + .4, .4)
c1 = S['cliff']; P(sfx, whoosh(.45), c1, .9); P(sfx, creak(.4), c1 + .05, .8); P(sfx, clang(.35, 620), c1 + .05, .4)
P(sfx, creak(.5), LE('b4') + .05, .9); P(sfx, clang(.5, 700), LE('b4') + .2, .4); P(sfx, whoosh(.5), S['endcard'] - .3, .6)
cl = LA('n3') + 2.4 + 2.9; P(sfx, pop(1400, .08), cl, .5); P(sfx, ding(1320, .9), cl + .2, .25)

# ---------------- DIALOGUE-FIRST MIX ----------------
# sidechain: duck BOTH the score and the SFX under the voice (fast attack, smooth release)
sm = lambda x, n: np.convolve(x, np.ones(n) / n, 'same')
act = np.zeros(N, np.float32)
for l in Lb.values(): act[int((l['abs'] - .15) * SR):int((l['abs'] + l['d'] + .2) * SR)] = 1
duckM = sm(1 - .82 * act, int(.25 * SR)); duckS = np.ones(N, np.float32)      # music ducks smoothly over whole lines (no word-by-word pumping)
MUS_G, SFX_G = .36, .5
musS = mus * MUS_G * duckM; sfxS = sfx * SFX_G * duckS
for lid in ('n2',):   # the narrator speaks over the power build: keep the build well under him (pauses included)
    l = Lb[lid]; g = np.ones(N, np.float32); g[int((l['abs'] - .2) * SR):int((l['abs'] + l['d'] + .1) * SR)] = 10 ** (-6 / 20); g = sm(g, 4410); musS *= g; sfxS *= g
band = butter(4, [300, 3400], btype='band', fs=SR, output='sos')
def db(x): return 10 * np.log10(np.mean(x ** 2) + 1e-12)
def check():
    vb = sosfilt(band, voice); bb = sosfilt(band, musS + sfxS); res = {}
    for lid, l in Lb.items():
        i0, i1 = int(l['abs'] * SR), int((l['abs'] + l['d']) * SR)
        v = vb[i0:i1]; b = bb[i0:i1]
        # speech frames only (ignore the silent gaps inside a line)
        fr = 2205; idx = [k for k in range(0, len(v) - fr, fr) if db(v[k:k + fr]) > db(v) - 12]
        vv = np.concatenate([v[k:k + fr] for k in idx]) if idx else v; bb2 = np.concatenate([b[k:k + fr] for k in idx]) if idx else b
        sp = 20 * np.log10(np.abs(sfxS[i0:i1]).max() + 1e-9) - 20 * np.log10(np.abs(voice[i0:i1]).max() + 1e-9)
        res[lid] = (round(float(min(db(vv) - db(bb2), db(v) - db(b))), 1), round(float(sp), 1))   # worst of speech-frames and whole-span
    return res
for it in range(6):
    R = check(); bad = {k: v for k, v in R.items() if v[0] < 14.0 or v[1] > -10.5}
    print('pass', it, 'failing:', bad)
    if not bad: break
    for lid, (snr, sp) in bad.items():
        l = Lb[lid]; i0, i1 = int((l['abs'] - .15) * SR), int((l['abs'] + l['d'] + .15) * SR)
        g = np.ones(N, np.float32); cut = 10 ** (-(max(14.5 - snr, 1.5)) / 20); g[max(0, i0):i1] = cut; g = sm(g, 2205)
        musS *= g
        if sp > -10.5 or snr < 14: gs = np.ones(N, np.float32); gs[max(0, i0):i1] = 10 ** (-(max(sp + 11, 1.5)) / 20) if sp > -10.5 else cut; sfxS *= sm(gs, 2205)
R = check()
json.dump({'lines': R, 'rule': 'voice - (music+sfx) in 300-3400 Hz >= 10 dB; sfx peak <= voice peak - 10 dB'}, open('dialogue_check.json', 'w'), indent=1)
print('FINAL', R); print('min SNR', min(v[0] for v in R.values()), 'max sfx-peak rel', max(v[1] for v in R.values()))
mix = voice + musS + sfxS
mix /= np.abs(mix).max() / .89
def wr(fn, x):
    w = wave.open(fn, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
wr('ep22_mix.wav', mix); wr('stem_voice.wav', voice / np.abs(mix).max() * .9 if False else voice); wr('stem_bed.wav', musS + sfxS)
print('mix ok', round(DUR, 2))
