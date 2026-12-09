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

LEAD = 0.15; GAP = {'ur': 0.3, 'ar': 0.2}[lang]; HOLD = {'ur': 1.6, 'ar': 1.0}[lang]   # v2: hook at once; Arabic gaps/hold trimmed to stay under 50 s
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
    'ur': dict(hook1='ایک امام کو رشک تھا', hook2='اہلِ خراسان پر!', hookSub='کیوں؟',
               name='فضل بن شاذان', nameSub='نیشاپور · خراسان', works='تصانیف',
               exile='جلاوطن', gov='حاکمِ خراسان: عبداللہ بن طاہر', govEra='۲۱۴–۲۳۰ ہجری',
               imam='امام حسن عسکری (ع)', years='برسوں بعد', quote1='«اللہ فضل پر رحم کرے»', src='رجالِ کشی',
               narr='ایک روایت میں…', twist1='«مجھے اہلِ خراسان پر', twist2='رشک ہے»', twist3='کہ فضل ان کے درمیان ہیں',
               tomb='آرامگاہِ فضل بن شاذان', tombSub='نیشاپور · وفات ۲۶۰ ہجری', cem='بہشتِ فضل: انہی کے نام پر قبرستان',
               ask='کیا آپ نے زیارت کی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: امام باقر (ع) کی ولادت',
               gold=['امام', 'خراسان', 'رشک', 'فضل', 'شاذان', 'نیشاپور', 'اسّی', 'تصانیف', 'جلاوطن', 'حاکم', 'عسکری', 'رحم', 'روایت', 'درمیان', 'قبر', 'زیارت', 'باقر']),
    'ar': dict(hook1='إمامٌ يَغبِطُ', hook2='أهلَ خُراسان!', hookSub='لماذا؟',
               name='الفضل بن شاذان', nameSub='نيسابور · خُراسان', works='مُصنَّفاً',
               exile='منفيّ', gov='والي خُراسان: عبد الله بن طاهر', govEra='٢١٤–٢٣٠ هـ',
               imam='الإمام الحسن العسكري (ع)', years='بعد سنين', quote1='«رَحِمَ اللهُ الفَضل»', src='رجال الكشّي',
               narr='وفي رواية…', twist1='«أغبِطُ أهلَ خُراسان', twist2='بمكانِ الفَضل»', twist3='وكونِه بينَ أظهُرِهم',
               tomb='مرقد الفضل بن شاذان', tombSub='نيسابور · تُوفّي ٢٦٠ هـ', cem='«بهشت فضل»: مقبرة المدينة باسمه',
               ask='هل زرتم قبره؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: ولادة الإمام الباقر (ع)',
               gold=['إمامٌ', 'خُراسان', 'خراسان', 'الفَضلِ', 'الفَضل', 'شاذانَ', 'النَّيسابوريّ', 'وثمانينَ', 'نَفاهُ', 'والي', 'العسكريَّ', 'رَحِمَ', 'أغبِطُ', 'أظهُرِهم', 'نَيسابور', 'الباقرِ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect on <lang>_<i>.wav: quote = scene 3 start of the Imam's words; twist = scene 4 after the '…' pause
    'ur': dict(quote=3.87, twist=2.26),
    'ar': dict(quote=0.2, twist=2.67),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact)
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
