#!/usr/bin/env python3
"""Sound for "Calgary, On This Day" (Dec 24, 1910, Ezra Riley's gift of land for an athletic ground): vintage voice treatment, music-box bed, vinyl crackle and projector hum.
All synthesised. Narration: studio-probe lane, Kokoro v1.0 am_michael 0.9, mastered to -18 LUFS per line (sp_out, v_0..6).
The music-box melody is a new original tune in F (a slow civic march); soft wind sits under the field scenes.
  python3 audio.py [VO_DIR] [OUT_DIR]   -> OUT_DIR/vo.wav, vo_vintage.wav, mix.wav  (needs cues.json from render.py --cues-out)
"""
import sys, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(HERE, '../../motion/engine'); CUES = os.path.join(HERE, 'cues.json')
SP = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/vo'; os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
SR = 48000; HOOK = 3.0
import json; D = json.load(open(os.path.join(HERE, 'durs.json')))['v']; LEAD, GAP, TAIL = .3, .12, 1.2   # same values as M.script in scene.js
START = [LEAD + sum(D[:i]) + GAP * i for i in range(len(D))]; CLOSE = START[-1]; DUR = round(START[-1] + D[-1] + TAIL, 3)
run = lambda *a: subprocess.run(a, check=True)
run('python3', f'{ENG}/voice.py', '--dir', SP, '--prefix', 'v', '--n', '7', '--lead', '0.3', '--gap', str(GAP), '--tail', str(TAIL), '--out', 'vo.wav')
# early-1900s broadcast colour, kept intelligible: band-pass 200-4500 Hz, gentle mid lift at 1.5 kHz, light compression and tube-style saturation
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'vo.wav', '-af',
    'highpass=f=200:p=2,lowpass=f=4500:p=2,equalizer=f=1500:t=q:w=1.1:g=4,equalizer=f=320:t=q:w=1:g=1.5,'
    'acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=4,volume=2.5dB,asoftclip=type=tanh,alimiter=limit=0.89', '-ar', str(SR), 'vo_vintage.wav')
run('python3', f'{ENG}/sfx.py', 'mix', '--voice', 'vo_vintage.wav', '--cues', CUES, '--music', 'none', '--dur', str(DUR), '--out', 'mix_core.wav')

rng = np.random.default_rng(1910); n = int(DUR * SR); t = np.arange(n) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(m, d=2.6, g=1.0):          # music-box comb tooth: fundamental plus two inharmonic partials, fast attack, long decay
    tt = np.arange(int(d * SR)) / SR; f = hz(m)
    return g * (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.6) + .35 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6) + .16 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 11)) * np.minimum(1, tt / .004)
beat = .31; mel = [  # an original slow march in F: (bar, beat, midi), 4 beats a bar
 (0,0,77),(0,2,81),(0,3,79),(1,0,77),(1,2,72),(2,0,74),(2,1,76),(2,2,77),(2,3,79),(3,0,81),(3,2,79),
 (4,0,82),(4,2,81),(4,3,79),(5,0,77),(5,2,74),(6,0,76),(6,1,77),(6,2,79),(6,3,76),(7,0,77),(7,2,72)]
bass = [53, 48, 50, 53, 46, 50, 48, 53]
music = np.zeros(n + 4 * SR)
def put(sig, at): i = int(at * SR); j = min(len(music), i + len(sig)); music[i:j] += sig[:j - i] if i < len(music) else 0
loop = 8 * 4 * beat; k = 0
while k * loop < DUR:
    for b, q, m in mel: put(bell(m, d=1.8, g=.8), k * loop + (b * 4 + q) * beat + .02)
    for b, m in enumerate(bass): put(bell(m, d=2.4, g=.5), k * loop + b * 4 * beat + .02); put(bell(m + 7, d=1.6, g=.28), k * loop + (b * 4 + 2) * beat + .02)
    k += 1
music = music[:n]
wow = 1 + .0  # (pitch wow is left out: it made the box sound out of tune under the voice)
genv = np.interp(t, [0, HOOK, HOOK + 1.2, CLOSE - .5, CLOSE + .8, DUR - 1.2, DUR], [1.0, 1.0, .42, .42, .9, .9, 0])
music = music / np.abs(music).max() * 10 ** (-23 / 20) * genv
# surface noise: sparse vinyl crackle + soft hiss; projector: mains hum and a 24-per-second sprocket flutter
cr = np.zeros(n); idx = rng.choice(n, int(DUR * 9), replace=False); cr[idx] = rng.uniform(-1, 1, len(idx)) * rng.uniform(.2, 1, len(idx)) ** 2
kern = np.exp(-np.arange(90) / 14.) * np.sin(np.arange(90) / 2.3); cr = np.convolve(cr, kern, 'same')
hiss = rng.standard_normal(n); hiss = np.convolve(hiss, np.ones(6) / 6, 'same')
hum = .6 * np.sin(2 * np.pi * 60 * t) + .3 * np.sin(2 * np.pi * 120 * t) + .12 * np.sin(2 * np.pi * 180 * t)
spr = (np.sin(2 * np.pi * 24 * t) > .93).astype(float) * rng.uniform(.6, 1, n); spr = np.convolve(spr * rng.standard_normal(n), np.exp(-np.arange(200) / 30.), 'same')
def clicks(a, b, rate):   # wire ticks: pairs of soft metallic ticks as the drawn wire and poles go up
    out = np.zeros(n); L = int(.05 * SR); tt = np.arange(L) / SR
    tick = (np.sin(2 * np.pi * 1900 * tt) + .6 * np.sin(2 * np.pi * 3100 * tt)) * np.exp(-tt * 140)
    x = a
    while x < b:
        for dx in (0, .11):
            i = int((x + dx) * SR)
            if i + L < n: out[i:i + L] += tick * rng.uniform(.7, 1)
        x += 1 / rate
    return out
def flips(a, b, nf):   # paper page flips: short filtered noise bursts
    out = np.zeros(n); L = int(.09 * SR); tt = np.arange(L) / SR
    for k in range(nf):
        i = int((a + (b - a) * k / max(1, nf - 1)) * SR); burst = rng.standard_normal(L) * np.exp(-tt * 45) * np.minimum(1, tt / .006)
        burst = np.convolve(burst, np.ones(4) / 4, 'same')
        if i + L < n: out[i:i + L] += burst * rng.uniform(.6, 1)
    return out
ch = np.zeros(n)
def step(at, g):           # footstep on hard snow: a low thump and a short crunch
    L = int(.2 * SR); tt = np.arange(L) / SR; i = int(at * SR); th = np.sin(2 * np.pi * 92 * tt) * np.exp(-tt * 34)
    cr1 = np.convolve(rng.standard_normal(L), np.ones(5) / 5, 'same') * np.exp(-((tt - .045) / .035) ** 2)
    if i + L < n: ch[i:i + L] += (th + 1.1 * cr1) * g
def chug(a, b, rate, g):    # steam train: soft exhaust chuffs (filtered noise bursts) at a steady beat
    L = int(.16 * SR); tt = np.arange(L) / SR; x = a; k = 0
    while x < b:
        i = int(x * SR); burst = np.convolve(rng.standard_normal(L), np.ones(9) / 9, 'same') * np.exp(-tt * 22) * np.minimum(1, tt / .01)
        if i + L < n: ch[i:i + L] += burst * g * (1 if k % 4 == 0 else .6)
        x += 1 / rate; k += 1
wind = np.convolve(rng.standard_normal(n), np.ones(400) / 400, 'same') * (.6 + .4 * np.sin(2 * np.pi * .13 * t)); ch += wind * np.interp(t, [0, HOOK, HOOK + .5, START[1], START[1] + .4, START[1] + D[1], START[1] + D[1] + .4, START[6], START[6] + .4, DUR], [1, 1, 0, 0, .8, .8, 0, 0, .7, .7])   # prairie wind under the hook, the field and the closing field
bed = ch / (np.abs(ch).max() + 1e-9) * 10 ** (-17 / 20) + music + cr / np.abs(cr).max() * 10 ** (-30 / 20) + hiss / np.abs(hiss).max() * 10 ** (-52 / 20) + hum * 10 ** (-47 / 20) + spr / np.abs(spr).max() * 10 ** (-44 / 20)
with wave.open('bed_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())
# the bed sits under the voice: gramophone band-limit on the music, ducked by the narration, then the whole film to -14 LUFS
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_core.wav', '-i', 'bed_raw.wav', '-i', 'vo_vintage.wav', '-filter_complex',
    f'[1:a]highpass=f=70,lowpass=f=5200,aformat=channel_layouts=stereo[b];[2:a]apad=whole_dur={DUR}[sc];'
    f'[b][sc]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450[bd];'
    f'[0:a][bd]amix=inputs=2:normalize=0:weights=1 1[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={DUR - 1.1}:d=1.1[o]',
    '-map', '[o]', '-t', str(DUR), '-ar', str(SR), '-ac', '2', 'mix.wav')
print('mix.wav')
