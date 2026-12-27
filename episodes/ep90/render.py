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

LEAD = 0.15; TAIL = {'ur': 0.2, 'ar': 0.13}[lang]; HOLD = {'ur': 0.8, 'ar': 0.5}[lang]   # ep76: a scene ends TAIL seconds after the last spoken word (measured), so no per-line TRIM is needed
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
    'ur': dict(hook1='ابنِ زیاد کا جیلر…', hook2='قیدی کیوں چھوڑے؟', saduq='روایت: شیخ صدوق، الامالی', kufa='کوفہ: دارالامارہ', prison='مسلم بن عقیل کے دو ننھے بیٹے', year='قید: تقریباً ایک سال',
               jailer='جیلر', q1='اللہ کے نبی ﷺ؟', q2='علی (ع)؟', yes='جیلر: ہاں', sons='«ہم مسلم بن عقیل کے بیٹے ہیں»', open='«قید کا دروازہ تمہارے لیے کھلا ہے»',
               house='ایک گھر میں پناہ', reward='ابنِ زیاد کا انعام', furat='فرات کا کنارہ', shrine='مزار: فرزندانِ مسلم (ع)', place='مسیب، عراق', names='محمد اور ابراہیم، فرزندانِ مسلم بن عقیل',
               ask_end='جیلر کے بارے میں آپ کیا کہیں گے؟', comment='کمنٹ کریں', follow='شیعہ وائس فالو کریں', next='کل: کوفہ کی مسجد', mute=[],
               gold=['جیلر', 'آزاد', 'کربلا', 'مسلم', 'عقیل', 'ننھے', 'کوفہ', 'سال', 'نبی', 'علی', 'قدموں', 'دروازہ', 'انعام', 'فرات', 'شہید', 'مسیب', 'مزار', 'کوفہ']),
    'ar': dict(hook1='سجّانُ ابنِ زياد…', hook2='لماذا حرّرهما؟', saduq='يُروى عن الشيخ الصدوق في الأمالي', kufa='الكوفة: دار الإمارة', prison='طفلا مسلم بن عقيل', year='في السجن: نحو سنة',
               jailer='السجّان', q1='أتعرفُ محمّداً ﷺ؟', q2='أتعرفُ عليّاً؟', yes='السجّان: نعم', sons='«نحنُ وَلَدا مسلمِ بنِ عقيل»', open='«بابُ السجنِ مفتوحٌ لكما»',
               house='لجآ إلى بيت', reward='جائزةُ ابنِ زياد', furat='شاطئ الفرات', shrine='مرقد طفلي مسلم (ع)', place='المسيّب، العراق', names='محمّد وإبراهيم، وَلَدا مسلم بن عقيل',
               ask_end='ما رأيكم في هذا السجّان؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مسجد الكوفة، مسجد الأنبياء', mute=[],
               gold=['سجّانُ', 'حرّرَ', 'كربلاء', 'طِفلانِ', 'لمسلمِ', 'عقيلٍ', 'الكُوفَةِ', 'سنة', 'السجّان', 'محمّداً', 'عليّاً', 'مسلمِ', 'عقيل', 'أقدامِهما', 'الباب', 'الجائزة', 'الفرات', 'المُسَيَّب', 'مرقدُهما', 'السجّان', 'الأنبياء']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
BEATS = {  # measured from the wavs: q = 2nd half of the hook; year = 'about a year'; q1 = the boy's question, q2 = 'and Ali'; sons = the boy's words; fell = after the '…' (riser ends, impact);
           # door = 'and opened the door'; caught = 'but for the reward'; furat = 'on the bank of the Euphrates'; shahid = 'were martyred'; today = 'today near al-Musayyib'
    'ur': dict(q=1.45, year=4.55, q1=2.61, q2=4.97, sons=3.08, fell=5.58, door=7.5, caught=1.1, furat=3.33, shahid=4.3, today=5.32),
    'ar': dict(q=2.0, year=5.3, q1=2.83, q2=4.57, sons=2.74, fell=5.44, door=7.8, caught=1.55, furat=4.01, shahid=4.4, today=6.36),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist3=BEATS[lang]['fell'])   # twist3 -> mix.py cue: riser into the 'fell at their feet' beat of scene 3, impact on it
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
