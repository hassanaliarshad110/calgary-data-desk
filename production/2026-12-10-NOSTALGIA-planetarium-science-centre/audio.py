#!/usr/bin/env python3
"""Sound for "Remember This, Calgary?" Ep 2 (Centennial Planetarium): Kokoro af_heart voice on top, a soft retro synth bed
(original, synthesised here: warm detuned saw pad on Fmaj7 / Dm7 / Bbmaj7 / Csus, a gentle 84 bpm arpeggio, light tape wow
and hiss), effects from cues.json; voice-ducked bed, whole mix to -14 LUFS (true peak -1.5).
  python3 audio.py VO_DIR OUT_DIR DUR CLOSE_START   (VO_DIR has v_0.wav..v_6.wav from the studio-probe lane; cues.json beside this file)
"""
import sys, os, subprocess, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.join(HERE, '../../motion/engine'); CUES = os.path.join(HERE, 'cues.json')
SP, OUT, DUR, CLOSE = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]); os.makedirs(OUT, exist_ok=True); os.chdir(OUT)
SR = 48000
run = lambda *a: subprocess.run(a, check=True)
run('python3', f'{ENG}/voice.py', '--dir', SP, '--prefix', 'v', '--n', '7', '--lead', '0.3', '--gap', '0.3', '--tail', '1.6', '--out', 'vo.wav')
run('python3', f'{ENG}/sfx.py', 'mix', '--voice', 'vo.wav', '--cues', CUES, '--music', 'none', '--dur', str(DUR), '--out', 'mix_core.wav')

rng = np.random.default_rng(1984); n = int(DUR * SR); t = np.arange(n) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
wow = 1 + .0025 * np.sin(2 * np.pi * .55 * t) + .001 * np.sin(2 * np.pi * 3.1 * t)   # tape wow and flutter
phase_mod = np.cumsum(wow) / SR

def saw(f, tt, ph, k=10):  # band-limited soft saw from the wow-warped clock
    return sum(np.sin(2 * np.pi * f * j * (ph if ph is not None else tt)) / j for j in range(1, k + 1))

beat = 60 / 84; bar = 4 * beat
prog = [(53, 57, 60, 64), (50, 53, 57, 60), (46, 50, 53, 57), (48, 53, 55, 60)]   # Fmaj7, Dm7, Bbmaj7, Csus4
music = np.zeros(n)
def put(sig, at, g=1.0):
    i = int(at * SR)
    if i >= n: return
    j = min(n, i + len(sig)); music[i:j] += sig[:j - i] * g
k = 0; at = 0.0
while at < DUR:
    ch = prog[k % 4]; L = int((bar + 1.0) * SR); tt = np.arange(L) / SR; i0 = int(at * SR); ph = phase_mod[i0:i0 + L] - phase_mod[i0] if i0 + L <= n else tt
    if len(ph) < L: ph = np.concatenate([ph, tt[len(ph):]])
    envp = np.minimum(1, tt / .6) * np.minimum(1, (bar + 1.0 - tt) / .9)
    pad = sum(saw(hz(m), tt, ph * (1 + d)) for m in ch for d in (-.003, .004)) / 8
    put(pad * envp, at, .22)
    put(np.sin(2 * np.pi * hz(ch[0] - 12) * tt) * envp, at, .25)                       # soft sub bass
    for s8 in range(8):                                                                 # 8th-note arpeggio, triangle-ish pluck
        m = ch[[0, 1, 2, 3, 2, 1, 2, 3][s8]] + 12; d = .5; ta = np.arange(int(d * SR)) / SR
        pl = (np.sin(2 * np.pi * hz(m) * ta) + .2 * np.sin(2 * np.pi * hz(m) * 3 * ta) / 3) * np.exp(-ta * 7) * np.minimum(1, ta / .004)
        put(pl, at + s8 * beat / 2, .10)
    k += 1; at += bar
# one-pole low-pass for a warm, slightly dull VHS top end
a = np.exp(-2 * np.pi * 3200 / SR); y = np.zeros_like(music); acc = 0.0
for i in range(n): acc = (1 - a) * music[i] + a * acc; y[i] = acc
music = y
genv = np.interp(t, [0, 3.0, 4.2, CLOSE - .4, CLOSE + .8, DUR - 1.2, DUR], [.95, .95, .5, .5, .85, .85, 0])
music = music / (np.abs(music).max() + 1e-9) * 10 ** (-22 / 20) * genv
hiss = np.convolve(rng.standard_normal(n), np.ones(5) / 5, 'same'); hiss = hiss / np.abs(hiss).max() * 10 ** (-54 / 20)
bed = music + hiss
with wave.open('bed_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())
run('ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_core.wav', '-i', 'bed_raw.wav', '-i', 'vo.wav', '-filter_complex',
    f'[1:a]highpass=f=60,aformat=channel_layouts=stereo[b];[2:a]aresample={SR},apad=whole_dur={DUR}[sc];'
    f'[b][sc]sidechaincompress=threshold=0.03:ratio=5:attack=25:release=450[bd];'
    f'[0:a][bd]amix=inputs=2:normalize=0:weights=1 1[m];[m]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={DUR - 1.0}:d=1.0[o]',
    '-map', '[o]', '-t', str(DUR), '-ar', str(SR), '-ac', '2', 'mix.wav')
print('mix.wav')
