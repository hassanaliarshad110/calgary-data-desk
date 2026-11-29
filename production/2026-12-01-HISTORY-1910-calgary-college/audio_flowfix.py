#!/usr/bin/env python3
"""Sound for "Today in Calgary History": vintage voice treatment, music-box bed, vinyl crackle and projector hum. All synthesised.
Episode 3 (Dec 1, 1910): the narration is already voiced (/home/claude/vo3/b_0..8.wav, Kokoro am_michael 0.9, -18 LUFS);
this only joins it with the scene's timing, treats it and mixes. The music-box melody is a new original tune for this episode.
  python3 audio.py [VO_DIR] [OUT_DIR]   -> OUT_DIR/vo.wav, vo_vintage.wav, mix.wav  (needs cues.json from render.py --cues-out)
"""
import sys, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(HERE, '../../motion/engine'); CUES = os.path.join(HERE, 'cues.json')
SP = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/vo3'; os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
SR = 48000; DUR = 70.457; HOOK = 3.25; CLOSE = 64.388   # CLOSE = start of the spoken closing question
run = lambda *a: subprocess.run(a, check=True)
run('python3', '../../motion/engine/place_lines.py', SP, 'b', '[0.30,8.11,14.53,25.59,34.08,44.30,47.61,58.65,64.39]', str(DUR), 'vo.wav')   # flow fix (Nov 29): each line placed at its original start, so the picture stays in sync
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
beat = .72; mel = [  # an original slow music-box tune in G for this episode (not episode 1's waltz in F): (bar, beat, midi)
 (0,0,74),(0,1,79),(0,2,83),(1,0,81),(1,1,79),(1,2,76),(2,0,74),(2,1,76),(2,2,79),(3,0,81),
 (4,0,83),(4,1,86),(4,2,83),(5,0,84),(5,1,81),(5,2,78),(6,0,79),(6,1,83),(6,2,81),(7,0,79)]
bass = [55, 60, 55, 62, 59, 62, 55, 55]
music = np.zeros(n + 4 * SR)
def put(sig, at): i = int(at * SR); j = min(len(music), i + len(sig)); music[i:j] += sig[:j - i] if i < len(music) else 0
loop = 8 * 3 * beat; k = 0
while k * loop < DUR:
    for b, q, m in mel: put(bell(m + (0 if k % 2 == 0 or b < 4 else 0), g=.8), k * loop + (b * 3 + q) * beat + .02)
    for b, m in enumerate(bass): put(bell(m, d=3, g=.5), k * loop + b * 3 * beat + .02)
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
bed = music + cr / np.abs(cr).max() * 10 ** (-30 / 20) + hiss / np.abs(hiss).max() * 10 ** (-52 / 20) + hum * 10 ** (-47 / 20) + spr / np.abs(spr).max() * 10 ** (-44 / 20)
with wave.open('bed_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())
# the bed sits under the voice: gramophone band-limit on the music, ducked by the narration, then the whole film to -14 LUFS
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_core.wav', '-i', 'bed_raw.wav', '-i', 'vo_vintage.wav', '-filter_complex',
    f'[1:a]highpass=f=70,lowpass=f=5200,aformat=channel_layouts=stereo[b];[2:a]apad=whole_dur={DUR}[sc];'
    f'[b][sc]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450[bd];'
    f'[0:a][bd]amix=inputs=2:normalize=0:weights=1 1[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={DUR - 1.1}:d=1.1[o]',
    '-map', '[o]', '-t', str(DUR), '-ar', str(SR), '-ac', '2', 'mix.wav')
print('mix.wav')
