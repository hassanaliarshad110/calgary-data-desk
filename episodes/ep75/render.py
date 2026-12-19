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

LEAD = 0.15; GAP = {'ur': 0.14, 'ar': 0.1}[lang]; HOLD = {'ur': 1.0, 'ar': 0.7}[lang]   # v2: hook at once; Arabic gaps/hold trimmed to stay under 50 s
TRIM = {'ur': 0.75, 'ar': 0.85}[lang]   # edge-tts leaves ~.9 s of silence after each line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='نو برس کی عمر…', hook2='اور قاضی لاجواب!', rajab='۱۰ رجب', wiladat='ولادتِ امام محمد تقی (ع) مبارک', rida='امام علی رضا (ع)', kafi='الکافی · شیخ کلینی', child='امام محمد تقی (ع)', isa='حضرت عیسیٰ (ع)',
               court='خلیفہ مامون کا دربار', judge='قاضی یحییٰ ابنِ اکثم', ihram='احرام میں شکار؟', q1a='حرم میں؟', q1b='یا باہر؟', q2a='جان بوجھ کر؟', q2b='یا غلطی سے؟', q3a='دن میں؟', q3b='یا رات میں؟', sides='پہلو، ایک سوال کے!',
               endChip='ولادتِ امام جواد (ع) مبارک', ask_end='انسان علم سے بڑا، یا عمر سے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: کمیل بن زیاد کا مزار، نجف',
               gold=['رجب', 'تقی', 'جواد', 'بابرکت', 'شیعوں', 'امام', 'حیران', 'عیسیٰ', 'نبی', 'مامون', 'اکثم', 'احرام', 'شکار', 'گیارہ', 'لڑکھڑا', 'علم', 'عمر', 'کمیل']),
    'ar': dict(hook1='ابنُ تسعِ سنين…', hook2='أعجزَ القاضي!', rajab='١٠ رجب', wiladat='مولد الإمام الجواد (ع)', rida='الإمام علي الرضا (ع)', kafi='الكافي · الشيخ الكليني', child='الإمام محمد الجواد (ع)', isa='النبيّ عيسى (ع)',
               court='مجلس الخليفة المأمون', judge='القاضي يحيى بن أكثم', ihram='صيدٌ في الإحرام؟', q1a='في الحِلّ؟', q1b='أم في الحرم؟', q2a='عمداً؟', q2b='أم خطأً؟', q3a='ليلاً؟', q3b='أم نهاراً؟', sides='سؤالاً من سؤالٍ واحد!',
               endChip='مولد الإمام الجواد (ع) مبارك', ask_end='أبالعلمِ يكبرُ الإنسان أم بالعمر؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مرقد كميل بن زياد، النجف',
               gold=['رجب', 'الجواد', 'بركةً', 'شيعتِنا', 'إماماً', 'فتحيّرَ', 'عيسى', 'نبيّاً', 'أكثمَ', 'المأمون', 'مُحرِمٍ', 'صيداً', 'أحدَ', 'عشرَ', 'فتلعثمَ', 'بالعلمِ', 'بالعمر', 'كُمَيْلِ']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # read off squeeze.py's pause list. mute = 'speechless' (hook, incl. LEAD), said = his father said (cut into the court), bless = 'more blessed', won = people astonished, isa = cut to the lone palm,
           # ask = the judge rises, q = his question (cut to the hunt), q1/out, q2/mist, q3/night = the three either/or pairs, haram = the precinct lights, dusk/dawn = night falls / day returns,
           # one = 'one question' (cut to the hall), elev = 'eleven' (TWIST), stam = the judge stammers
    'ur': dict(mute=2.6, said=3.35, bless=7.0, won=1.95, isa=4.92, ask=2.08, q=3.72, q1=1.44, out=2.05, q2=3.12, mist=3.88, q3=5.22, night=5.82, haram=1.44, dusk=5.9, dawn=99, one=6.66, elev=7.38, stam=9.65),
    'ar': dict(mute=1.85, said=3.62, bless=6.9, won=2.2, isa=5.5, ask=1.72, q=3.9, q1=1.55, out=2.28, q2=2.98, mist=3.72, q3=4.45, night=5.0, haram=2.28, dusk=4.45, dawn=5.02, one=5.9, elev=6.85, stam=8.42),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['elev'])   # twist4 -> mix.py cue (riser + impact on 'eleven')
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
