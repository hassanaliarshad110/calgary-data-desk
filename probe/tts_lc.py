import json, os, sys, subprocess, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'kokoro-onnx', 'soundfile'], check=True)
base = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
    if not os.path.exists(f): urllib.request.urlretrieve(base + f, f)
from kokoro_onnx import Kokoro
import soundfile as sf, numpy as np
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
J = json.load(open(os.path.join(os.path.dirname(__file__), 'tts_lines_lc.json')))
T = dict(zip(J['ids'], J['text']))
names = sorted(k.get_voices()) if hasattr(k, 'get_voices') else []
durs = {'voices_available': names}
os.makedirs(os.path.join(out, 'tests'), exist_ok=True)
hook = ' '.join(T[i] for i in ('h0', 'h1', 'h2')); para = ' '.join(T[i] for i in ('a0', 'a1', 'a2', 'a3', 'a4'))
cands = [v for v in ('am_michael', 'am_onyx', 'am_fenrir', 'bm_george', 'bm_lewis') if (not names or v in names)]
for v in cands:
    lang = 'en-gb' if v.startswith('b') else 'en-us'
    parts = []
    for txt in (hook, para):
        a, sr = k.create(txt, voice=v, speed=0.97, lang=lang); parts += [a, np.zeros(int(sr * 0.7), dtype=a.dtype)]
    sf.write(os.path.join(out, 'tests', f'voice-test {v}.wav'), np.concatenate(parts), sr)
blend = k.get_voice_style('am_michael') * 0.6 + k.get_voice_style('am_onyx') * 0.4
parts = []
for txt in (hook, para):
    a, sr = k.create(txt, voice=blend, speed=0.97, lang='en-us'); parts += [a, np.zeros(int(sr * 0.7), dtype=a.dtype)]
sf.write(os.path.join(out, 'tests', 'voice-test am_michael+am_onyx blend.wav'), np.concatenate(parts), sr)
for v in ('am_michael', 'bm_george'):
    lang = 'en-gb' if v.startswith('b') else 'en-us'
    os.makedirs(os.path.join(out, v), exist_ok=True); durs[v] = {}
    for i in J['ids'] + ['tag', 'tag2']:
        t = T.get(i) or J[i]
        sp = 1.12 if i.startswith('h') else 0.97
        a, sr = k.create(t, voice=v, speed=sp, lang=lang)
        sf.write(os.path.join(out, v, f'lc_{i}.wav'), a, sr); durs[v][i] = round(len(a) / sr, 3)
json.dump(durs, open(os.path.join(out, 'durs_lc.json'), 'w'))
print(durs)
