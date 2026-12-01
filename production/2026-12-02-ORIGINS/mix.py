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
import argparse
ap = argparse.ArgumentParser(); ap.add_argument('--voice'); ap.add_argument('--cues'); ap.add_argument('--dur', type=float); ap.add_argument('--out'); ap.add_argument('--music-gain', type=float, default=-20)
a = ap.parse_args(); a.music = 'library'
sfx.mix(a)
