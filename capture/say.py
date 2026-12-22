"""Voice lane: Chatterbox (MIT) reads each unit several times, faster-whisper listens back, the cleanest take is kept."""
import sys, json, gzip, base64, os, re, difflib, subprocess
import torch, numpy as np, soundfile as sf
shard, n = int(sys.argv[1]), int(sys.argv[2]); TAKES = int(sys.argv[3]) if len(sys.argv) > 3 else 3
L = json.loads(gzip.decompress(base64.b64decode(open(os.path.join(os.path.dirname(__file__), 'lines.bin'), 'rb').read())))
L = L[shard::n]
torch.set_num_threads(4)
from chatterbox.tts import ChatterboxTTS
m = ChatterboxTTS.from_pretrained(device='cpu')
from faster_whisper import WhisperModel
w = WhisperModel('small.en', device='cpu', compute_type='int8')
os.makedirs('out', exist_ok=True)
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split()
for u in L:
    rep = []
    for k in range(TAKES):
        torch.manual_seed(100 * (k + 1) + 7)
        a = m.generate(u['text'], exaggeration=u['ex'] + (0, .06, -.05, .1)[k % 4], cfg_weight=u['cfg'], temperature=(.75, .7, .8, .65)[k % 4]).squeeze().numpy()
        f = f"out/{u['id']}_{k}.flac"; sf.write(f, a, m.sr)
        segs, _ = w.transcribe(f, word_timestamps=True, language='en')
        ws = [dict(w=x.word.strip(), s=round(x.start, 3), e=round(x.end, 3), p=round(x.probability, 3)) for s in segs for x in s.words]
        heard = ' '.join(x['w'] for x in ws)
        r = difflib.SequenceMatcher(None, norm(u['text']), norm(heard)).ratio()
        rep.append(dict(take=k, dur=round(len(a) / m.sr, 2), acc=round(r, 3), heard=heard, words=ws)); print(u['id'], k, rep[-1]['dur'], rep[-1]['acc'], heard, flush=True)
    json.dump(rep, open(f"out/{u['id']}.json", 'w'))
