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

LEAD = 0.15; GAP = {'ur': 0.2, 'ar': 0.12}[lang]; HOLD = {'ur': 1.2, 'ar': 0.75}[lang]   # v2: hook at once; Arabic gaps/hold trimmed to stay under 50 s
TRIM = {'ur': 0.6, 'ar': 0.8}[lang]   # edge-tts leaves ~.9 s of silence after each line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='سب ڈر گئے…', hook2='سوائے دو کے!', why='کیوں؟',
               src='ابنِ شاکر · فوات الوفیات', tusi='نصیر الدین طوسی', tusiS='طوسی', hulagu='ہلاکو', place='مراغہ · ۶۵۷ ہجری',
               use='ستاروں کے علم کا فائدہ؟', basin='تانبے کا طشت', secret='کسی کو خبر نہیں…', boom='دھڑام!', still='کوئی اثر نہیں!',
               knew='وہ جانتے تھے!', moral='یہی اس علم کا فائدہ ہے', obsName='رصدگاہِ مراغہ', year='آغاز: ۶۵۷ ہجری',
               books='کتابیں', say='جیسا کہ بیان کیا جاتا ہے', endChip='خواجہ نصیر الدین طوسی · وفات ۶۷۲ ہجری',
               ask_end='آپ ہوتے تو ڈر جاتے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: روضۂ کاظمین',
               gold=['ڈر', 'دو', 'شاکر', 'نصیر', 'طوسی', 'رصدگاہ', 'ہلاکو', 'ستاروں', 'فائدہ', 'تانبے', 'طشت', 'بغیر', 'دہل', 'اثر', 'جانتے', 'علم', 'مراغہ', 'چار', 'لاکھ', 'کاظمین']),
    'ar': dict(hook1='خاف الجميع…', hook2='ما عدا اثنين!', why='لماذا؟',
               src='ابن شاكر · فوات الوفيات', tusi='نصير الدين الطوسي', tusiS='الطوسي', hulagu='هولاكو', place='مراغة · سنة ٦٥٧ هـ',
               use='ما فائدةُ علمِ النجوم؟', basin='وعاءٌ نحاسيّ', secret='لا أحدَ يعلم…', boom='دويٌّ هائل!', still='لم يتأثّرا!',
               knew='كانا يعلمان!', moral='هذه فائدةُ هذا العلم', obsName='مرصد مراغة', year='بدأ سنة ٦٥٧ هـ',
               books='كتاب', say='كما قيل', endChip='الخواجة نصير الدين الطوسي · ت ٦٧٢ هـ',
               ask_end='هل كنتَ ستخاف؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: الحرم الكاظميّ',
               gold=['الجميع', 'اثنَين', 'شاكر', 'نصيرُ', 'الطوسيّ', 'الطُّوسيّ', 'الطوسيَّ', 'مَرصَداً', 'مرصدُ', 'هولاكو', 'فائدةُ', 'النجوم', 'نُحاسيّاً', 'النُّحاسيّ', 'أحداً', 'فارتعبَ', 'يعلمان', 'العِلم', 'مَراغة', 'أربعَمئةِ', 'الكاظميّة']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # read off squeeze.py's pause list: hit0 = the crash in the hook, bas = the quote 'drop a basin' (line 2), sec = 'without telling anyone', hit = after
           # 'the basin fell…', calm = 'but Hulagu and al-Tusi' (line 3), knew = 'they already knew!', moral, obs = 'then at Maragheh', lib = 'and, they say' (line 4)
    'ur': dict(hit0=.72, bas=4.95, sec=7.6, hit=1.0, calm=2.45, knew=.87, moral=3.6, obs=5.7, lib=7.38),
    'ar': dict(hit0=.72, bas=4.3, sec=7.25, hit=1.75, calm=3.66, knew=1.15, moral=3.7, obs=5.85, lib=7.62),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['knew'])   # twist4 -> mix.py cue (riser + impact on 'they already knew!')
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
