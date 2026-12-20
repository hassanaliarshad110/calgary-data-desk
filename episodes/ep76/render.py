"""Render a Shia Voice FORMAT v2 (3D) episode.
usage: python3 render.py <lang> <audio_dir> preview <scene>:<t> [...]
       python3 render.py <lang> <audio_dir> full [scene ids]
       python3 render.py <lang> <audio_dir> thumb [scene:t]      -> out_<lang>/thumb_<lang>.jpg (hook text over a 3D frame)
The page is served over local HTTP from the repo root (ES modules + lib3d), WebGL via SwiftShader in headless Chromium."""
import json, sys, os, re, base64, subprocess, pathlib, threading, http.server, functools, socketserver
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent.resolve(); ROOT = HERE.parents[1]
lang, adir, mode = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3]
lines = json.load(open(HERE / 'lines.json'))[lang]['lines']
info = json.load(open(adir / 'sv_info.json'))
durs = info[lang]['durs'] if lang in info else info['durs']

LEAD = 0.15; TAIL = {'ur': 0.2, 'ar': 0.13}[lang]; HOLD = {'ur': 1.1, 'ar': 0.65}[lang]   # ep76: a scene ends TAIL seconds after the last spoken word (measured), so no per-line TRIM is needed
REPL = {
    'ur': [('، سلام اللہ علیہا،', ' (س)،'), ('علیہما السلام', '(ع)'), ('علیہم السلام', '(ع)'), ('علیہ السلام', '(ع)'), ('سلام اللہ علیہا', '(س)')],
    'ar': [('عليهما السلام', '(ع)'), ('عليهم السلام', '(ع)'), ('عليها السلام', '(ع)'), ('عليه السلام', '(ع)')],
}
caps = []
for l in lines:
    l = re.sub(r'\[\[[^|\]]+\|[^|\]]+\|(.+?)\]\]', r'\1', l)
    for a, b in REPL[lang]: l = l.replace(a, b)
    caps.append(l)
LABELS = {
    'ur': dict(hook1='امام علی (ع)', hook2='کس سے باتیں کر رہے تھے؟', wadi='وادی السلام · نجف', kafi='الکافی · جلد ۳', habba='حبہ عرنی', imam='امام علی (ع)', valleyChip='جو نظر نہیں آتے…',
               body='جسم؟', soul='روحیں؟', souls='روحیں!', any='مشرق ہو یا مغرب…', name='وادی السلام', ha='۹۱۷ ہیکٹر!', endChip='دنیا کا سب سے بڑا قبرستان',
               ask_end='آپ یہاں کس کے لیے فاتحہ پڑھیں گے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: میثم تمار کا مزار، کوفہ',
               mute=['جسم', 'روحیں', 'وادی'],
               gold=['علی', 'کوفہ', 'وادی', 'السلام', 'حبہ', 'چادر', 'امیر', 'مومن', 'پردہ', 'حلقوں', 'روحیں', 'روح', 'کہیں', 'قبرستان', 'بڑا', 'فاتحہ', 'میثم', 'تمار']),
    'ar': dict(hook1='الإمام علي (ع)', hook2='مع مَن كان يتحدّث؟', wadi='وادي السلام · النجف', kafi='الكافي · ج ٣', habba='حَبّة العُرَنيّ', imam='الإمام علي (ع)', valleyChip='مَن لا يُرَون…',
               body='أجسام؟', soul='أرواح؟', souls='أرواح!', any='في الشرق أو في الغرب…', name='وادي السلام', ha='٩١٧ هكتاراً!', endChip='أكبر مقبرة في العالم',
               ask_end='لمن تقرؤون الفاتحة هناك؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مرقد ميثم التمّار، الكوفة',
               mute=['أجسامٌ', 'أرواح', 'بوادي'],
               gold=['عليٌّ', 'الكوفة', 'وادي', 'السلام', 'حَبّة', 'العُرَنيّ', 'رداءَه', 'أميرَ', 'مؤمن', 'كُشِفَ', 'حِلَقاً', 'أرواح', 'لروحِه', 'مقبرةٍ', 'أكبرُ', 'الفاتحةَ', 'ميثمِ', 'التمّار']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
BEATS = {  # read off headtrim.py's pause list (scene 0 = wav time + LEAD): none = 'but no one…', wadi, stood = cut to the side view, sat, rose, spread, plea, believer, veil, circles,
           # body / soul = the two halves of the question, twist = 'Souls!', any = 'wherever a believer dies' (cut over the land), told, join = 'join Wadi al-Salam'
    'ur': dict(none=2.17, wadi=1.9, stood=3.1, sat=5.75, rose=6.15, spread=.35, plea=1.94, believer=2.14, veil=3.88, circles=5.12, body=1.31, soul=2.65, twist=4.70, any=5.5, told=7.95, join=9.59),
    'ar': dict(none=2.24, wadi=2.35, stood=3.76, sat=7.2, rose=8.12, spread=.35, plea=2.26, believer=2.37, veil=4.51, circles=5.61, body=.94, soul=1.62, twist=3.38, any=4.19, told=7.12, join=8.57),
}
def voiced(f, thr=10 ** (-40 / 20), gap=.22):   # ep73: the voiced stretches of a narration wav, so captions follow the voice and skip its pauses
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32); n = len(a) // 160; loud = np.sqrt(np.mean(a[:n * 160].reshape(n, 160) ** 2, 1)) > thr; out = []
    for i in np.where(loud)[0]:
        if out and i * .01 - out[-1][1] < gap: out[-1][1] = float(i * .01 + .01)
        else: out.append([float(i * .01), float(i * .01 + .01)])
    return [[round(x, 2), round(y, 2)] for x, y in out if y - x > .04]
VOICED = [voiced(adir / f'{lang}_{i}.wav') if (adir / f'{lang}_{i}.wav').exists() else None for i in range(len(durs))]
ENDS = [v[-1][1] if v else durs[i] - .9 for i, v in enumerate(VOICED)]
scenes = [dict(dur=round((LEAD if i == 0 else 0) + e + TAIL + (HOLD if i == len(durs) - 1 else 0), 3)) for i, e in enumerate(ENDS)]
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'Souls!')
OUT = HERE / f'out_{lang}'; OUT.mkdir(exist_ok=True)

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{port}/{HERE.relative_to(ROOT).as_posix()}/page.html'
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl']

with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.goto(URL); pg.wait_for_function('window.__ready === true', timeout=60000)
    res = pg.evaluate('cfg => window.setup(cfg)', CFG)
    print('setup', res)
    json.dump(CFG, open(OUT / 'cfg.json', 'w'), ensure_ascii=False, indent=1)
    if mode == 'preview':
        for spec in sys.argv[4:]:
            si, t = spec.split(':'); si = int(si); t = float(t)
            data = pg.evaluate('([s,t]) => window.frame(s,t,.9)', [si, t])
            fn = OUT / f'prev_{si}_{t:.1f}.jpg'; fn.write_bytes(base64.b64decode(data.split(',', 1)[1])); print(fn)
    elif mode == 'thumb':
        si, t = (sys.argv[4].split(':') if len(sys.argv) > 4 else ('0', '2.5'))
        pg.evaluate('c => window.setup(c)', {**CFG, 'thumb': True})
        data = pg.evaluate('([s,t]) => window.frame(s,t,.92)', [int(si), float(t)])
        (OUT / f'thumb_{lang}.jpg').write_bytes(base64.b64decode(data.split(',', 1)[1])); print(OUT / f'thumb_{lang}.jpg')
    else:
        ids = [int(x) for x in sys.argv[4:]] or list(range(len(scenes)))
        for si in ids:
            dur = scenes[si]['dur']; n = int(round(dur * 30))
            tmp, final = OUT / f'scene_{si}.tmp.mp4', OUT / f'scene_{si}.mp4'
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30', str(tmp)], stdin=subprocess.PIPE)
            for f in range(n):
                data = pg.evaluate('([s,t]) => window.frame(s,t)', [si, f / 30])
                ff.stdin.write(base64.b64decode(data.split(',', 1)[1]))
            ff.stdin.close()
            if ff.wait() == 0: os.replace(tmp, final); print('scene', si, n, 'frames', flush=True)
            else: print('FAILED scene', si)
    b.close()
srv.shutdown()
