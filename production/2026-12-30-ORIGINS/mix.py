"""sfx.py mix with the studio library's documentary bed (MUS-001, original, royalty-free) layered over the engine's 'story' pad.
   python3 mix.py --voice vo.wav --cues cues.json --dur D --out mix.wav"""
import sys, subprocess, numpy as np
sys.path.insert(0, '/home/claude/studio/motion/engine')
import sfx
LIB = '/home/claude/lib/assets/audio/music/documentary_calm_72bpm.wav'
_orig = sfx.music
def lib_bed(d):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', LIB, '-f', 's16le', '-ac', '1', '-ar', str(sfx.SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, '<i2').astype(np.float64) / 32768; n = int(d * sfx.SR); xf = int(2 * sfx.SR); out = np.zeros(n + len(a)); pos = 0
    ramp = np.linspace(0, 1, xf)
    while pos < n:
        seg = a.copy(); seg[:xf] *= ramp; seg[-xf:] *= ramp[::-1]; out[pos:pos + len(seg)] += seg; pos += len(a) - xf
    y = out[:n]; f = min(n, int(1.5 * sfx.SR)); y[-f:] *= np.linspace(1, 0, f)
    return y / (np.max(np.abs(y)) + 1e-9) * .8
def music(kind, d):
    if kind == 'library': return lib_bed(d) * .75 + _orig('story', d) * .35
    return _orig(kind, d)
sfx.music = music
_fx = sfx.fx
def fx(name, dur=None):
    if name == 'steam':  # locomotive chuffs: rhythmic filtered noise bursts plus a hiss
        d = dur or 3; t = sfx.t_(d); n = sfx.bandnoise(d, 600, 7000)
        rate = 2.2 + 1.2 * np.minimum(1, t / d); env = (np.sin(2 * np.pi * np.cumsum(rate) / sfx.SR) * .5 + .5) ** 6
        y = n * (env * .9 + .15) * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .6); return sfx.norm(y, .7)
    if name == 'rumble':  # low rail rumble
        d = dur or 3; t = sfx.t_(d); y = sfx.onepole(sfx.bandnoise(d, 30, 400, 'pink'), 220) * (.7 + .3 * np.sin(2 * np.pi * 3.1 * t) ** 2)
        return sfx.norm(y * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .8), .75)
    if name == 'bell':  # streetcar gong: two bright strikes
        d = dur or 1.6; t = sfx.t_(d); y = np.zeros_like(t)
        for at in (0, .32):
            tt = np.clip(t - at, 0, None); e = np.exp(-tt * 4) * (t >= at)
            y += e * (np.sin(2 * np.pi * 1320 * tt) + .5 * np.sin(2 * np.pi * 2710 * tt) + .3 * np.sin(2 * np.pi * 3960 * tt))
        return sfx.norm(y, .6)
    if name == 'clank':  # metal on metal in the shop
        d = dur or .8; t = sfx.t_(d); e = np.exp(-t * 9)
        y = e * (np.sin(2 * np.pi * 410 * t) + .7 * np.sin(2 * np.pi * 1130 * t) + .5 * np.sin(2 * np.pi * 2290 * t)) + sfx.bandnoise(d, 1500, 6000) * np.exp(-t * 40) * .8
        return sfx.norm(y, .7)
    if name == 'sea':  # low ocean wash with slow swells
        d = dur or 4; t = sfx.t_(d); y = sfx.onepole(sfx.bandnoise(d, 60, 1800, 'pink'), 700) * (.55 + .45 * np.sin(2 * np.pi * .18 * t) ** 2)
        return sfx.norm(y * np.minimum(1, t / .8) * np.minimum(1, (d - t) / 1.0), .7)
    return _fx(name, dur)
sfx.fx = fx
import argparse
ap = argparse.ArgumentParser(); ap.add_argument('--voice'); ap.add_argument('--cues'); ap.add_argument('--dur', type=float); ap.add_argument('--out'); ap.add_argument('--music-gain', type=float, default=-20)
a = ap.parse_args(); a.music = 'library'
sfx.mix(a)
