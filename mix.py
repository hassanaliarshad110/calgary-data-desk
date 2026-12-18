"""Build narration + ambience + score for one language:
    python3 mix.py <lang> <audio_dir> [episode_dir]   (default episodes/ep02)
Sound effects come from the episode's moods.json: "crackle": [[scene, level]], "thud": [[scene, fraction_of_scene | "beat name"]].
Renders write cfg.json into <episode_dir>/out_<lang> (or ep2_<lang> for ep02)."""
import json, sys, subprocess, numpy as np, wave, pathlib
lang, adir = sys.argv[1], pathlib.Path(sys.argv[2])
EP = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else pathlib.Path(__file__).parent / 'episodes' / 'ep02'
OUT = EP / f'out_{lang}' if (EP / f'out_{lang}').exists() else EP / f'ep2_{lang}'
MOODS = json.load(open(EP / 'moods.json'))
cfg = json.load(open(OUT / 'cfg.json'))
SR = 44100
starts, acc = [], 0.0
for s in cfg['scenes']: starts.append(acc); acc += s['dur']
total = acc
N = int(total * SR) + SR
vo = np.zeros(N, np.float32)
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
for i in range(len(cfg['scenes'])):
    a = load(adir / f'{lang}_{i}.wav'); st = int((starts[i] + (cfg['lead'] if i == 0 else 0)) * SR)
    vo[st:st + len(a)] += a[:N - st]
rng = np.random.default_rng(1)
t = np.arange(N) / SR
# wind: smoothed noise with slow swells
w = rng.standard_normal(N).astype(np.float32)
for k in (0.02, 0.02): w = np.convolve(w, np.ones(int(SR * k)) / int(SR * k), mode='same')
w = w / (np.abs(w).max() + 1e-9) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 9.0) ** 2)
# low drone (D) with slow beating
drone = (np.sin(2 * np.pi * 73.4 * t) * .5 + np.sin(2 * np.pi * 110.0 * t + .3) * .3 + np.sin(2 * np.pi * 146.8 * t) * .12) * (0.75 + 0.25 * np.sin(2 * np.pi * t / 7))
bed = w * 0.05
# fire crackle in scenes 4 and 6 (and the hook's last seconds)
def crackle(a, b, lvl):
    s, e = int(a * SR), int(b * SR); n = e - s
    c = np.zeros(n, np.float32); idx = rng.integers(0, n, int((b - a) * 70)); c[idx] = rng.uniform(-1, 1, len(idx))
    c = np.convolve(c, np.exp(-np.arange(200) / 30.0), mode='same')
    roar = rng.standard_normal(n).astype(np.float32); roar = np.convolve(roar, np.ones(400) / 400, mode='same') * 6
    env = np.minimum(1, np.minimum(np.arange(n) / (SR * 1.5), (n - np.arange(n)) / (SR * 1.5)))
    bed[s:e] += (c * .5 + roar * .3) * env * lvl
for sc_i, lvl in MOODS.get('crackle', []):
    crackle(starts[sc_i], starts[sc_i] + cfg['scenes'][sc_i]['dur'] - .2, lvl)
# FORMAT v2: cue points from cfg.json (e.g. "twist3" written by render.py) -> seconds into a scene
CUES = {int(k): cfg[v] for k, v in MOODS.get('cues', {}).items() if cfg.get(v) is not None}
for sc_i, sec in CUES.items():   # soft impact on the twist: low boom + short noise burst
    imp = starts[sc_i] + sec; s = int(imp * SR); n = int(SR * 1.6); tt = np.arange(n) / SR
    hit = (np.sin(2 * np.pi * 48 * tt) * 1.0 + np.sin(2 * np.pi * 96 * tt) * .25 + .35 * rng.standard_normal(n) * np.exp(-tt * 22)) * np.exp(-tt * 3.2)
    bed[s:s + n] += hit.astype(np.float32)[:max(0, N - s)] * MOODS.get('impact_gain', .5)
for sc_i, sec in CUES.items():   # riser into the twist: filtered noise swell + rising tone, ending on the impact
    L = MOODS.get('riser_len', 2.4); e = int((starts[sc_i] + sec) * SR); s = max(0, e - int(L * SR)); n = e - s; tt = np.arange(n) / SR; u = tt / max(L, 1e-3)
    nz = rng.standard_normal(n).astype(np.float32); k = max(2, int(SR * .004)); nz = nz - np.convolve(nz, np.ones(k) / k, mode='same')
    f = 180 * 2 ** (u * 2.6); ph = 2 * np.pi * np.cumsum(f) / SR
    rise = (nz * .22 + np.sin(ph) * .35 + np.sin(ph * 1.5) * .15) * (u ** 2.2)
    bed[s:e] += rise.astype(np.float32) * MOODS.get('riser_gain', .45)
for sc_i, frac in MOODS.get('thud', []):   # frac: fraction of the scene, or (ep69) the name of a measured beat in cfg['beats'] (seconds into the scene)
    imp = starts[sc_i] + (cfg['beats'][frac] if isinstance(frac, str) else cfg['scenes'][sc_i]['dur'] * frac); s = int(imp * SR); n = int(SR * 1.2); tt = np.arange(n) / SR
    thud = (np.sin(2 * np.pi * 55 * tt) + .5 * rng.standard_normal(n) * np.exp(-tt * 30)) * np.exp(-tt * 5)
    bed[s:s + n] += thud.astype(np.float32)[:max(0, N - s)] * .55
for sc_i, at, *lv in MOODS.get('clang', []):   # ep72: a large metal basin hitting stone: inharmonic partials, then fast small after-hits (the wobble). at = seconds or a beat name
    sec = cfg['beats'][at] if isinstance(at, str) else at; g0 = lv[0] if lv else .5
    for k, (dt, a) in enumerate([(0, 1), (.50, .42), (.80, .26), (.98, .17), (1.11, .12), (1.21, .09), (1.29, .07), (1.36, .05)]):
        s = int((starts[sc_i] + sec + dt) * SR); n = int(SR * (2.4 if k == 0 else 1.0)); tt = np.arange(n) / SR; f0 = 212 * (1 + .012 * k)
        ring = sum(np.sin(2 * np.pi * f0 * r * tt + p) * np.exp(-tt * d) * w for r, d, w, p in [(1, 1.6, .8, 0), (1.52, 2.1, .6, 1), (2.31, 2.6, .7, 2), (3.17, 3.4, .5, .5), (4.43, 4.5, .4, 1.4), (6.1, 7, .3, .3), (8.7, 11, .22, 2.2)])
        hit = ring * .42 + rng.standard_normal(n) * np.exp(-tt * 55) * .7
        m = min(n, N - s); bed[s:s + m] += (hit * a * g0).astype(np.float32)[:m]
# score (per-scene moods)
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from score import build_score
moods, imps = MOODS['moods'], {int(k): v * cfg['scenes'][int(k)]['dur'] for k, v in MOODS.get('impacts', {}).items()}
imps.update(CUES)
sc = build_score(starts, [s['dur'] for s in cfg['scenes']], moods, imps)
sc = np.pad(sc, (0, max(0, N - len(sc))))[:N]
# duck bed under voice
env = np.abs(vo); win = int(SR * .3); env = np.convolve(env, np.ones(win) / win, mode='same')
duck = 1 - 0.45 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
duck_m = 1 - 0.6 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
mix = vo * 1.0 + bed * duck * MOODS.get('bed_gain', 1.0) + sc * MOODS.get('score_gain', 0.30) * duck_m
fade = int(SR * 2.0); end = int(total * SR); mix = mix[:end]; mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / (np.abs(mix).max() + 1e-9) * 0.89
with wave.open(str(OUT / 'mix.wav'), 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print('total', round(total, 2), 's')
