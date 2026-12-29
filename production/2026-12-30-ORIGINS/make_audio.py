"""Join narration WAVs into the voice track with exactly the timing of scene.js (M.script: lead .3, gap .85 or the line's gap, tail).
   python3 make_audio.py film|1|2|3|4 OUT.wav   -> prints total seconds"""
import json, sys, subprocess, wave
sys.path.insert(0, '/home/claude/work')
import episode as E
SR = 24000; D = '/home/claude/sp_out'
which, out = sys.argv[1], sys.argv[2]
def pcm(p): return subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
sil = lambda s: b'\x00\x00' * int(round(s * SR))
if which == 'film':
    seq = [(f'v_{i}', E.L[i]['gap']) for i in E.FILM_LINES] + [('e_0', None)]; tail = 4.2
else:
    n = int(which); seq = [(f'v_{i}', E.L[i]['gap']) for i in E.PART_LINES[n]] + [(f'e_{n}', .7), (f'v_{E.PART_Q[n]}', None)]; tail = 1.6
data = sil(.3)
for k, (f, g) in enumerate(seq):
    data += pcm(f'{D}/{f}.wav'); last = k == len(seq) - 1
    data += sil(tail if last else (g if g is not None else (1.3 if which == 'film' else 1.0)))
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data)
print(out, round(len(data) / 2 / SR, 3))
