import os, sys, subprocess, asyncio, json
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'edge-tts'], check=True)
import edge_tts
TEXT = ("April 25th, 1906. Twenty-four men are about to decide where Alberta's capital will be. "
        "Calgary is the bigger town. It has the main railway line. "
        "Edmonton has something better... friends in Ottawa. And a map. "
        "This is the story of how a newspaper man, a pen, and a map took the capital away from Calgary. "
        "And why, a hundred and twenty years later, Alberta is fighting over a map again.")
V = [('1 Andrew (US, warm storyteller)', 'en-US-AndrewMultilingualNeural', '-6%', '-2Hz'),
     ('2 Brian (US, deep and calm)', 'en-US-BrianMultilingualNeural', '-6%', '-3Hz'),
     ('3 Christopher (US, authoritative)', 'en-US-ChristopherNeural', '-8%', '-3Hz'),
     ('4 Guy (US, news anchor)', 'en-US-GuyNeural', '-6%', '-2Hz'),
     ('5 Liam (Canadian)', 'en-CA-LiamNeural', '-6%', '-2Hz'),
     ('6 Ryan (British, BBC style)', 'en-GB-RyanNeural', '-6%', '-2Hz')]
res = {}
async def main():
    for label, name, rate, pitch in V:
        try:
            await edge_tts.Communicate(TEXT, name, rate=rate, pitch=pitch).save(os.path.join(out, f'Voice sample {label}.mp3')); res[label] = 'ok'
        except Exception as e:
            res[label] = repr(e)
asyncio.run(main())
json.dump(res, open(os.path.join(out, 'samples.json'), 'w'), indent=1); print(res)
