import os, json, glob, subprocess, traceback
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('small.en', device='cpu', compute_type='int8')
os.makedirs('_o', exist_ok=True)
for f in sorted(glob.glob('a/*.opus')):
    try:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
        a = np.frombuffer(raw, dtype=np.float32).copy()
        segs, _ = m.transcribe(a, language='en', beam_size=5, word_timestamps=True, vad_filter=True)
        out = [{'s': round(s.start, 2), 'e': round(s.end, 2), 't': s.text.strip(),
                'w': [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for w in s.words]} for s in segs]
        json.dump(out, open('_o/' + os.path.basename(f)[:-5] + '.json', 'w'))
        print(f, len(out), flush=True)
    except Exception:
        open('_o/' + os.path.basename(f)[:-5] + '.err', 'w').write(traceback.format_exc()); print('ERR', f, flush=True)
