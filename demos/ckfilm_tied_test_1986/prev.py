#!/usr/bin/env python3
"""Preview helper: python3 prev.py s00 s01 ...  -> prev/sheet_<first>.jpg (one frame near the end of every caption segment)
   python3 prev.py s07:3.2 -> single full-size frame prev/prev_s07_3.2.jpg"""
import os, sys, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../..')); P = f'{HERE}/prev'; os.makedirs(P, exist_ok=True)
tl = {s['id']: s for s in json.load(open(f'{HERE}/timeline.json'))['shots']}; specs = []
for a in sys.argv[1:]:
    if ':' in a: specs.append(a); continue
    s = tl[a]
    if s['kind'] == 'card': specs += [f'{a}:1.2', f'{a}:2.5']
    else: specs += [f"{a}:{round(max(sg[0] + 0.3, sg[1] - 0.08), 2)}" for sg in s['seg']] + [f"{a}:{round(s['dur'] - 0.05, 2)}"]
r = subprocess.run(['python3', f'{ROOT}/render/render.py', f'{HERE}/index.html', 'preview'] + specs, env=dict(os.environ, W='1920', H='1080', OUT=P), capture_output=True, text=True)
print('\n'.join(l for l in (r.stdout + r.stderr).splitlines() if 'prev_' not in l)[:3000])
if len(specs) > 1:
    files = [f"{P}/prev_{s.split(':')[0]}_{s.split(':')[1]}.jpg" for s in specs]; n = len(files); cols = 3; rows = -(-n // cols)
    open(f'{P}/l.txt', 'w').write(''.join(f"file '{f}'\nduration 1\n" for f in files))
    out = f"{P}/sheet_{sys.argv[1].split(':')[0]}.jpg"
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{P}/l.txt', '-vf', f'scale=640:360,tile={cols}x{rows}', '-frames:v', '1', '-q:v', '3', out], check=True); print(out, n, 'frames')
