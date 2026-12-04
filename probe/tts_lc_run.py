import os, sys, subprocess, asyncio, json
out = sys.argv[1]; os.makedirs(os.path.join(out, 'liam'), exist_ok=True)
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'edge-tts'], check=True)
import edge_tts
J = json.load(open(os.path.join(os.path.dirname(__file__), 'tts_lines_lc_liam.json')))
res = {}
async def one(text, voice, path, rate='-6%', pitch='-2Hz'):
    for k in range(3):
        try:
            await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(path); return 'ok'
        except Exception as e:
            err = repr(e); await asyncio.sleep(3)
    return err
async def main():
    for i, t in zip(J['ids'], J['text']):
        res[i] = await one(t, 'en-CA-LiamNeural', os.path.join(out, 'liam', f'lc_{i}.mp3'))
    res['announcer'] = await one(J['announcer'], 'en-US-GuyNeural', os.path.join(out, 'liam', 'lc_announcer_guy.mp3'), rate='+12%', pitch='+0Hz')
    full = ' '.join(J['text'])
    res['full'] = await one(full, 'en-CA-LiamNeural', os.path.join(out, 'Lost Capital - full narration (Liam).mp3'))
asyncio.run(main())
json.dump({'ids': J['ids'], 'text': J['text'], 'status': res}, open(os.path.join(out, 'liam_index.json'), 'w'), indent=1)
print(res)
