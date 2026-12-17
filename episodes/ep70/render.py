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
TRIM = {'ur': 0.45, 'ar': 0.45}[lang]   # edge-tts leaves ~.9 s of silence after each line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='نجف کا پہلا گنبد…', hook2='کس نے بنوایا؟', hookSub='حرمِ امام علی (ع) · نجف اشرف',
               place1='الغری (نجف) · ایک چھپی قبر', secret='صرف اہلِ بیت (ع) اور خاص شیعہ جانتے تھے',
               src2='شیخ مفید · الارشاد', gaz='ہرن', stopBig='کتے پلٹ آئے!',
               oldman='بنی اسد کا ایک بوڑھا', safeBig='امان کی جگہ',
               who='شکار پر کون؟', harun='ہارون رشید!', caliph='عباسی خلیفہ', kazim='جس نے امام موسیٰ کاظم (ع) کو قید کیا',
               narr='ایک روایت (ابن طاؤس · فرحۃ الغری)', firstDome='پہلا گنبد: سرخ مٹی، اوپر سبز گھڑا', years='۱۷۰ یا ۱۷۵ ہجری',
               endChip='نجف اشرف · حرمِ امام علی (ع)',
               ask_end='کیا آپ نے نجف کی زیارت کی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: خواجہ نصیر الدین طوسی',
               gold=['گنبد', 'راز', 'اہلِ', 'بیت', 'مفید', 'کوفے', 'ہرن', 'ٹیلے', 'کتے', 'اسد', 'علی', 'امان', 'پناہ', 'ہارون', 'رشید', 'کاظم', 'روایت', 'نجف', 'طوسی']),
    'ar': dict(hook1='أوّلُ قُبّةٍ في النجف…', hook2='مَن شيّدها؟', hookSub='مرقد الإمام علي (ع) · النجف الأشرف',
               place1='الغَرِيّ (النجف) · قبرٌ مخفيّ', secret='لا يعرفه إلّا أهل البيت (ع) وخواصّ شيعتهم',
               src2='الشيخ المفيد · الإرشاد', gaz='الظِّباء', stopBig='رجعت الكلاب!',
               oldman='شيخٌ من بني أسد', safeBig='حَرَمٌ آمِن',
               who='مَن الصيّاد؟', harun='هارون الرشيد!', caliph='الخليفة العباسي', kazim='الذي سجن الإمام موسى الكاظم (ع)',
               narr='روايةٌ (ابن طاووس · فرحة الغري)', firstDome='أوّل قبّة: طينٌ أحمر وجرّةٌ خضراء', years='سنة ١٧٠ أو ١٧٥ هـ',
               endChip='النجف الأشرف · مرقد الإمام علي (ع)',
               ask_end='هل زرتَ مرقد أمير المؤمنين (ع)؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: نصير الدين الطوسي',
               gold=['قُبّةٍ', 'سِرّاً', 'أهلُ', 'المفيد', 'الكُوفَةِ', 'الظِّباءُ', 'تَلَّةٍ', 'الكلاب', 'أسد', 'عليٍّ', 'آمِناً', 'هارونُ', 'الرشيد', 'الكاظِم', 'قُبّةً', 'النجف', 'الطُّوسيّ']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with squeeze.py / silencedetect (-28dB d=.12): hookQ = after the '…' (line 0), stop = end of 'stopped…' (line 2),
           # quote = start of the old man's words (line 3), safe = 'whoever takes refuge' (line 3), twist = after the '…' (line 4), dome = 'one narration' (line 4)
    'ur': dict(hookQ=2.76, stop=4.5, quote=2.25, safe=6.73, twist=2.04, dome=6.24),
    'ar': dict(hookQ=3.0, stop=5.1, quote=2.03, safe=4.93, twist=1.78, dome=6.05),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'Harun al-Rashid!')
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
