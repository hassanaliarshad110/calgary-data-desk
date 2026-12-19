#!/usr/bin/env python3
"""Sound for "Calgary, On This Day" (Dec 19, 1901, "A Calgary paper wanted pennies gone."): vintage voice treatment, music-box bed, vinyl crackle and projector hum.
All synthesised. Narration: studio-probe lane, Kokoro v1.0 am_michael 0.9, mastered to -18 LUFS per line (sp_out/v_0..8.wav).
The music-box melody is a new original shop waltz in F; synthesised coin clinks follow the drops in the hook (scene.js HC) and the crate pour in scene 5 (scene.js pour).
  python3 audio.py [VO_DIR] [OUT_DIR]   -> OUT_DIR/vo.wav, vo_vintage.wav, mix.wav  (needs cues.json from render.py --cues-out)
"""
import sys, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(HERE, '../../motion/engine'); CUES = os.path.join(HERE, 'cues.json')
SP = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/sp_out'; os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
SR = 48000; DUR = 42.763; HOOK = 3.0; CLOSE = 38.90   # CLOSE = start of the spoken closing question
run = lambda *a: subprocess.run(a, check=True)
run('python3', f'{ENG}/voice.py', '--dir', SP, '--prefix', 'v', '--n', '9', '--lead', '0.3', '--gap', '0.2', '--tail', '1.5', '--out', 'vo.wav')
# early-1900s broadcast colour, kept intelligible: band-pass 200-4500 Hz, gentle mid lift at 1.5 kHz, light compression and tube-style saturation
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'vo.wav', '-af',
    'highpass=f=200:p=2,lowpass=f=4500:p=2,equalizer=f=1500:t=q:w=1.1:g=4,equalizer=f=320:t=q:w=1:g=1.5,'
    'acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=4,volume=2.5dB,asoftclip=type=tanh,alimiter=limit=0.89', '-ar', str(SR), 'vo_vintage.wav')
run('python3', f'{ENG}/sfx.py', 'mix', '--voice', 'vo_vintage.wav', '--cues', CUES, '--music', 'none', '--dur', str(DUR), '--out', 'mix_core.wav')

rng = np.random.default_rng(1901); n = int(DUR * SR); t = np.arange(n) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(m, d=2.6, g=1.0):          # music-box comb tooth: fundamental plus two inharmonic partials, fast attack, long decay
    tt = np.arange(int(d * SR)) / SR; f = hz(m)
    return g * (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.6) + .35 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6) + .16 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 11)) * np.minimum(1, tt / .004)
beat = .31; mel = [  # an original shop waltz in F: (bar, beat, midi), 3 beats a bar
 (0,0,77),(0,1,81),(0,2,84),(1,0,82),(1,2,81),(2,0,79),(2,1,82),(2,2,86),(3,0,84),
 (4,0,81),(4,1,79),(4,2,77),(5,0,74),(5,1,77),(5,2,79),(6,0,76),(6,1,79),(6,2,82),(7,0,81),(7,2,77)]
bass = [41, 46, 43, 48, 41, 46, 48, 41]
music = np.zeros(n + 4 * SR)
def put(sig, at): i = int(at * SR); j = min(len(music), i + len(sig)); music[i:j] += sig[:j - i] if i < len(music) else 0
loop = 8 * 3 * beat; k = 0
while k * loop < DUR:
    for b, q, m in mel: put(bell(m, d=1.8, g=.8), k * loop + (b * 3 + q) * beat + .02)
    for b, m in enumerate(bass): put(bell(m, d=2.4, g=.5), k * loop + b * 3 * beat + .02)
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
def clink(at, g=1.0, f0=3100):   # a copper coin on wood: three inharmonic rings over a short knock
    L = int(.42 * SR); tt = np.arange(L) / SR; i = int(at * SR)
    if i < 0 or i + L >= n: return
    f = f0 * rng.uniform(.88, 1.14); s = sum(a * np.sin(2 * np.pi * f * r * tt + rng.uniform(0, 6)) * np.exp(-tt * d) for a, r, d in ((1, 1, 14), (.6, 1.52, 18), (.35, 2.31, 26)))
    s = s * np.minimum(1, tt / .0015) + .9 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 55); ch[i:i + L] += s * g
ch = np.zeros(n)
for at in (.16, .5, .82, 1.1, 1.3): clink(at, 1.0); clink(at + .16, .35)      # scene.js HC landing times
P0 = 24.2; D5 = 6.792                                                         # scene.js pour(): scene 5 start and length
for u in np.arange(0, 1, 1 / 70): clink(P0 + D5 * .86 * (u * .84 + .13) + rng.uniform(-.03, .03), rng.uniform(.18, .42), 3600)
bed = ch / (np.abs(ch).max() + 1e-9) * 10 ** (-17 / 20) + music + cr / np.abs(cr).max() * 10 ** (-30 / 20) + hiss / np.abs(hiss).max() * 10 ** (-52 / 20) + hum * 10 ** (-47 / 20) + spr / np.abs(spr).max() * 10 ** (-44 / 20)
with wave.open('bed_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())
# the bed sits under the voice: gramophone band-limit on the music, ducked by the narration, then the whole film to -14 LUFS
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_core.wav', '-i', 'bed_raw.wav', '-i', 'vo_vintage.wav', '-filter_complex',
    f'[1:a]highpass=f=70,lowpass=f=5200,aformat=channel_layouts=stereo[b];[2:a]apad=whole_dur={DUR}[sc];'
    f'[b][sc]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450[bd];'
    f'[0:a][bd]amix=inputs=2:normalize=0:weights=1 1[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={DUR - 1.1}:d=1.1[o]',
    '-map', '[o]', '-t', str(DUR), '-ar', str(SR), '-ac', '2', 'mix.wav')
print('mix.wav')
