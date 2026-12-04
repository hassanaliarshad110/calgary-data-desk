import json, os, sys, subprocess, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'kokoro-onnx', 'soundfile'], check=True)
base = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
    if not os.path.exists(f): urllib.request.urlretrieve(base + f, f)
from kokoro_onnx import Kokoro
import soundfile as sf
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
J = json.load(open(os.path.join(os.path.dirname(__file__), 'tts_lines_lc.json')))
try:
    voice = k.get_voice_style('am_michael') * 0.6 + k.get_voice_style('am_onyx') * 0.4
    vname = 'am_michael*0.6+am_onyx*0.4'
except Exception as e:
    voice = 'am_michael'; vname = 'am_michael'
durs = {'voice': vname}
for i, t in zip(J['ids'], J['text']):
    sp = 1.16 if i.startswith('h') else 1.04
    a, sr = k.create(t, voice=voice, speed=sp, lang='en-us')
    sf.write(os.path.join(out, f'lc_{i}.wav'), a, sr)
    durs[i] = round(len(a) / sr, 3)
for key in ('tag', 'tag2'):
    a, sr = k.create(J[key], voice=voice, speed=1.0, lang='en-us')
    sf.write(os.path.join(out, f'lc_{key}.wav'), a, sr); durs[key] = round(len(a) / sr, 3)
for v in ('bm_george', 'am_fenrir'):
    a, sr = k.create(J['announcer'], voice=v, speed=1.12, lang='en-us')
    sf.write(os.path.join(out, f'lc_announcer_{v}.wav'), a, sr)
json.dump(durs, open(os.path.join(out, 'durs_lc.json'), 'w'))
print(durs)
