#!/usr/bin/env python3
"""Sound for "Calgary, On This Day" (Dec 14, 1909, "One station for three railways": a union depot plan reported from Calgary): vintage voice treatment, music-box bed, vinyl crackle and projector hum.
All synthesised. Narration: studio-probe lane, Kokoro v1.0 am_michael 0.9 (hook x1.05, close x0.97), mastered to -18 LUFS per line (sp_out/v_0..7.wav).
The music-box melody is a new original tune for this episode (a gentle march-like tune in G, three beats per bar); soft rail clacks run under the hook as the drawn engines roll in (scene.js hookArt, 0-2.4 s).
  python3 audio.py [VO_DIR] [OUT_DIR]   -> OUT_DIR/vo.wav, vo_vintage.wav, mix.wav  (needs cues.json from render.py --cues-out)
"""
import sys, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(HERE, '../../motion/engine'); CUES = os.path.join(HERE, 'cues.json')
SP = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/sp_out'; os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
SR = 48000; DUR = 46.637; HOOK = 3.0; CLOSE = 39.424   # CLOSE = start of the spoken closing question
run = lambda *a: subprocess.run(a, check=True)
run('python3', f'{ENG}/voice.py', '--dir', SP, '--prefix', 'v', '--n', '8', '--lead', '0.3', '--gap', '0.25', '--tail', '1.8', '--out', 'vo.wav')
# early-1900s broadcast colour, kept intelligible: band-pass 200-4500 Hz, gentle mid lift at 1.5 kHz, light compression and tube-style saturation
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'vo.wav', '-af',
    'highpass=f=200:p=2,lowpass=f=4500:p=2,equalizer=f=1500:t=q:w=1.1:g=4,equalizer=f=320:t=q:w=1:g=1.5,'
    'acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=4,volume=2.5dB,asoftclip=type=tanh,alimiter=limit=0.89', '-ar', str(SR), 'vo_vintage.wav')
run('python3', f'{ENG}/sfx.py', 'mix', '--voice', 'vo_vintage.wav', '--cues', CUES, '--music', 'none', '--dur', str(DUR), '--out', 'mix_core.wav')

rng = np.random.default_rng(1909); n = int(DUR * SR); t = np.arange(n) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(m, d=2.6, g=1.0):          # music-box comb tooth: fundamental plus two inharmonic partials, fast attack, long decay
    tt = np.arange(int(d * SR)) / SR; f = hz(m)
    return g * (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.6) + .35 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6) + .16 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 11)) * np.minimum(1, tt / .004)
beat = .33; mel = [  # an original tune in G for this episode: (bar, beat, midi), 3 beats a bar
 (0,0,79),(0,1,83),(0,2,86),(1,0,84),(1,2,81),(2,0,83),(2,1,79),(2,2,76),(3,0,78),(3,2,74),
 (4,0,76),(4,1,79),(4,2,83),(5,0,81),(5,2,78),(6,0,79),(6,1,81),(6,2,83),(7,0,79)]
bass = [43, 48, 43, 50, 48, 50, 48, 43]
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
def flip(at, dur=.32):   # a paper calendar page turning: band-limited noise with a quick swell and a soft slap at the end
    L = int(dur * SR); tt = np.arange(L) / SR; nz = rng.standard_normal(L); nz = np.convolve(nz, np.ones(8) / 8, 'same')
    env = np.sin(np.pi * np.minimum(1, tt / dur)) ** 2; sig = nz * env; k = int(L * .85); sig[k:k + 600] += rng.standard_normal(min(600, L - k)) * np.exp(-np.arange(min(600, L - k)) / 90) * 2
    out = np.zeros(n); i = int(at * SR); j = min(n, i + L); out[i:j] = sig[:j - i]; return out
def drop(at):   # a folded paper ballot landing in a wooden box: a soft papery slap and a small hollow knock
    L = int(.22 * SR); tt = np.arange(L) / SR; nz = np.convolve(rng.standard_normal(L), np.ones(5) / 5, 'same')
    sig = nz * np.exp(-tt * 45) + .8 * np.sin(2 * np.pi * 170 * tt) * np.exp(-tt * 30)
    out = np.zeros(n); i = int(at * SR); j = min(n, i + L); out[i:j] = sig[:j - i]; return out
def knocks():   # hook: rail clacks (pairs of short metallic clicks) as the drawn engines roll in, 0.1-2.4 s
    out = np.zeros(n)
    for k in range(9):
        for dd in (0, .085):
            at = .1 + k * .26 + dd; L = int(.06 * SR); tt = np.arange(L) / SR
            sig = (np.sin(2 * np.pi * 1900 * tt) * .4 + np.convolve(rng.standard_normal(L), np.ones(4) / 4, 'same')) * np.exp(-tt * 90) * (.6 + .4 * k / 8)
            i = int(at * SR); j = min(n, i + L); out[i:j] += sig[:j - i]
    return out
ch = knocks()   # scene.js hookArt: engines roll in 0-2.4 s
bed = ch / (np.abs(ch).max() + 1e-9) * 10 ** (-24 / 20) + music + cr / np.abs(cr).max() * 10 ** (-30 / 20) + hiss / np.abs(hiss).max() * 10 ** (-52 / 20) + hum * 10 ** (-47 / 20) + spr / np.abs(spr).max() * 10 ** (-44 / 20)
with wave.open('bed_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())
# the bed sits under the voice: gramophone band-limit on the music, ducked by the narration, then the whole film to -14 LUFS
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_core.wav', '-i', 'bed_raw.wav', '-i', 'vo_vintage.wav', '-filter_complex',
    f'[1:a]highpass=f=70,lowpass=f=5200,aformat=channel_layouts=stereo[b];[2:a]apad=whole_dur={DUR}[sc];'
    f'[b][sc]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450[bd];'
    f'[0:a][bd]amix=inputs=2:normalize=0:weights=1 1[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={DUR - 1.1}:d=1.1[o]',
    '-map', '[o]', '-t', str(DUR), '-ar', str(SR), '-ac', '2', 'mix.wav')
print('mix.wav')
