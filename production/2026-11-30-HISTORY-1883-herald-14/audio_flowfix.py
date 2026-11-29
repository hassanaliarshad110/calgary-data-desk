#!/usr/bin/env python3
"""Sound for "Today in Calgary History": vintage voice treatment, music-box bed, vinyl crackle and projector hum. All synthesised.
  python3 audio.py VOICE_DIR      -> vo.wav, vo_vintage.wav, mix.wav  (needs cues.json from render.py --cues-out; VOICE_DIR holds a_0.wav ... a_7.wav)
"""
import sys, subprocess, wave, numpy as np
ENG = '../../motion/engine'; SP = sys.argv[1]; SR = 48000; DUR = 72.093; HOOK = 3.25; CLOSE = 66.186
run = lambda *a: subprocess.run(a, check=True)
run('python3', '../../motion/engine/place_lines.py', SP, 'a', '[0.30,7.02,17.65,27.68,40.87,48.91,61.77,66.19]', str(DUR), 'vo.wav')   # flow fix (Nov 29): each line placed at its original start, so the picture stays in sync
# early broadcast colour, kept intelligible: band-pass 200-4500 Hz, gentle mid lift at 1.5 kHz, light compression and tube-style saturation
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'vo.wav', '-af',
    'highpass=f=200:p=2,lowpass=f=4500:p=2,equalizer=f=1500:t=q:w=1.1:g=4,equalizer=f=320:t=q:w=1:g=1.5,'
    'acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=4,volume=2.5dB,asoftclip=type=tanh,alimiter=limit=0.89', '-ar', str(SR), 'vo_vintage.wav')
run('python3', f'{ENG}/sfx.py', 'mix', '--voice', 'vo_vintage.wav', '--cues', 'cues.json', '--music', 'none', '--dur', str(DUR), '--out', 'mix_core.wav')

rng = np.random.default_rng(1883); n = int(DUR * SR); t = np.arange(n) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(m, d=2.6, g=1.0):          # music-box comb tooth: fundamental plus two inharmonic partials, fast attack, long decay
    tt = np.arange(int(d * SR)) / SR; f = hz(m)
    return g * (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.6) + .35 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6) + .16 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 11)) * np.minimum(1, tt / .004)
beat = .74; mel = [  # an original slow waltz in G for this episode (episode 1's was in F): (bar, beat, midi)
 (0,0,79),(0,2,83),(1,0,81),(1,1,79),(1,2,76),(2,0,74),(2,1,76),(2,2,79),(3,0,81),
 (4,0,83),(4,2,79),(5,0,76),(5,1,79),(5,2,84),(6,0,83),(6,1,81),(6,2,78),(7,0,79)]
bass = [55, 60, 62, 62, 64, 60, 62, 55]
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
