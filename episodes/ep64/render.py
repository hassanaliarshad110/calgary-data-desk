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
    'ur': dict(hook1='۸۰۰ سال پرانی شیعہ تفسیر…', hook2='اور الازہر!', hookSub='مجمع البیان · طبرسی',
               place1='مشہد · امام رضا (ع) کا شہر', title1='امین الاسلام', name='فضل بن حسن طبرسی', born='مشہد · ۴۶۸ یا ۴۶۹ ہجری',
               place2='سبزوار · زندگی کے آخری ۲۵ سال', sixty='۶۰+', wrote='قرآن کی تفسیر',
               parts=['قراءت', 'لغت', 'شانِ نزول', 'معنی'], schools='ہر اسلامی مسلک کے مفسروں کی رائے', title='مجمع البیان', vols='دس جلدیں',
               cairo='قاہرہ · دار التقریب', twistBig='الازہر کے دو شیخ!', sh1='شیخ عبدالمجید سلیم', sh2='شیخ محمود شلتوت · مقدمہ',
               grave='مشہد · وفات ۵۴۸ ہجری', graveSub='امام رضا (ع) کے حرم کے قریب دفن',
               ask='آپ کے گھر میں کون سی تفسیر ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: امام صادق (ع) کا نوجوان مناظر',
               gold=['آٹھ', 'شیعہ', 'تفسیر', 'الازہر', 'مشہد', 'رضا', 'طبرسی', 'سبزوار', 'ساٹھ', 'قرآن', 'قراءت', 'لغت', 'نزول', 'معنی', 'مسلک', 'مجمع', 'قاہرہ', 'شیخوں', 'مناظر']),
    'ar': dict(hook1='تفسيرٌ شيعيّ عمره ٨٠٠ عام…', hook2='والأزهر!', hookSub='مجمع البيان · الطبرسي',
               place1='مشهد · مدينة الإمام الرضا (ع)', title1='أمين الإسلام', name='الفضل بن الحسن الطبرسي', born='مشهد · ٤٦٨ أو ٤٦٩ هـ',
               place2='سبزوار · آخر ٢٥ سنة من عمره', sixty='+٦٠', wrote='تفسير القرآن',
               parts=['القراءة', 'اللغة', 'سبب النزول', 'المعنى'], schools='آراء المفسّرين من كلّ المذاهب', title='مجمع البيان', vols='عشرة أجزاء',
               cairo='القاهرة · دار التقريب', twistBig='شيخان للأزهر!', sh1='الشيخ عبد المجيد سليم', sh2='الشيخ محمود شلتوت · مقدّمة',
               grave='مشهد · تُوفّي ٥٤٨ هـ', graveSub='دُفن قرب حرم الإمام الرضا (ع)',
               ask='أيّ تفسيرٍ في بيتك؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: هشام بن الحكم · مناظر الإمام الصادق (ع)',
               gold=['شيعيٌّ', 'ثمانِمئةِ', 'والأزهر', 'مشهد', 'الرضا', 'الطَّبْرِسيّ', 'سَبزوار', 'الستّين', 'تفسيرَه', 'القراءةُ', 'اللغةُ', 'النزول', 'المعنى', 'المذاهب', 'مجمعَ', 'البيان', 'القاهرة', 'شيخانِ', 'للأزهر', 'مناظرُ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect (-28dB d=.12): here = start of 'here … was born' (line 1), sixty = start of 'after sixty' (line 2),
           # school = start of 'views of every school' (line 3), name = start of 'he named it' (line 3), print = start of the line 4 visuals' landing, twist = after the '…' (line 4)
    'ur': dict(here=3.7, sixty=3.96, parts=[1.24, 1.68, 2.08, 2.62], school=4.0, name=7.47, print=1.3, twist=3.47),
    'ar': dict(here=4.04, sixty=2.72, parts=[1.34, 2.36, 3.24, 4.69], school=5.68, name=8.34, print=1.58, twist=3.56),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'two Shaykhs of al-Azhar')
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
