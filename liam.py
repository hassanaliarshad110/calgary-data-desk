import json, os, asyncio, subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'edge-tts', 'faster-whisper'], check=True)
import edge_tts
L = json.load(open('liam_lines.json')); out = '_o'; os.makedirs(out, exist_ok=True); durs = {}
async def main():
    for key in ('v', 's'):
        durs[key] = []
        for i, t in enumerate(L[key]):
            mp3 = f'{out}/{key}_{i}.mp3'
            await edge_tts.Communicate(t, L['voice'], rate=L['rate']).save(mp3)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', f'{out}/{key}_{i}.wav'], check=True); os.remove(mp3)
            d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{out}/{key}_{i}.wav'], capture_output=True, text=True).stdout)
            durs[key].append(round(d, 3))
import traceback
try:
    asyncio.run(main())
except Exception:
    open(f'{out}/tts_error.txt','w').write(traceback.format_exc())
json.dump(durs, open(f'{out}/durs.json', 'w'))
heard = {}
try:
    import numpy as np
    from faster_whisper import WhisperModel
    m = WhisperModel('small.en', device='cpu', compute_type='int8')
    for key in ('v', 's'):
        for i in range(len(L[key])):
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{out}/{key}_{i}.wav', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
            segs, _ = m.transcribe(np.frombuffer(raw, np.float32).copy(), language='en', beam_size=5); heard[f'{key}_{i}'] = ' '.join(s.text.strip() for s in segs)
except Exception as e:
    heard['error'] = repr(e)
json.dump(heard, open(f'{out}/heard.json', 'w'), indent=1); print(durs)
