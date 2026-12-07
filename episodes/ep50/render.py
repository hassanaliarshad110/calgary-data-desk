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

LEAD, GAP, HOLD = 0.15, 0.22, 1.4   # v2: hook spoken at once; short gaps; end chips ride the last scene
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
    'ur': dict(hook1='جس کی جھوٹی قسم', hook2='سے لوگ ڈرتے ہیں', hookSub='بلد، عراق · بغداد سے تقریباً 85 کلومیٹر شمال', src0='النجم الثاقب · میرزا نوری کے مطابق',
               name='سید محمد', nameSub='امام علی نقی (ع) کے بڑے بیٹے', built='مزار کی پہلی عمارت عضد الدولہ سے منسوب · چوتھی صدی ہجری',
               nextQ='اگلے امام؟', samarra='سامرا · امام علی نقی (ع) کا شہر',
               route='سامرا ← بلد · 252 ہجری', died='وفات: 29 جمادی الثانی، 252ھ',
               grief='غم سے کپڑے چاک…', twist1='اگلے امام', twist2='امام حسن عسکری (ع)', src4='شیعہ روایات · بحار الانوار 50: 245–246', illus='علامتی تصویر',
               lion='دُجَیل کا شیر', lionSub='بلد · صوبہ صلاح الدین، عراق',
               ask='کیا آپ نے سید محمد کی زیارت کی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: علی بن ابراہیم قمی کی تفسیر',
               gold=['قسم', 'عراقی', 'سید', 'محمد', 'نقی', 'امام', 'سامرا', 'بلد', 'باون', 'کپڑے', 'عسکری', 'شیر', 'دُجَیل', 'قمی'],
               twistWord=['وہی']),
    'ar': dict(hook1='اسمٌ يخشَون', hook2='الحلفَ به كاذبين', hookSub='بَلَد، العراق · نحو 85 كم شمال بغداد', src0='النجم الثاقب · الميرزا النوري',
               name='السيّد محمد', nameSub='الابن الأكبر للإمام الهادي (ع)', built='يُنسب أول بناءٍ للمرقد إلى عضد الدولة · القرن الرابع الهجري',
               nextQ='الإمامُ القادم؟', samarra='سامراء · مدينة الإمام الهادي (ع)',
               route='سامراء ← بَلَد · 252 هـ', died='وفاته: 29 جمادى الآخرة 252 هـ',
               grief='ممزَّقَ الثياب حزناً…', twist1='الإمامُ القادم', twist2='الحسن العسكري (ع)', src4='روايات شيعية · بحار الأنوار 50: 245–246', illus='صورة تمثيلية',
               lion='سَبُعُ الدُّجَيل', lionSub='بَلَد · محافظة صلاح الدين، العراق',
               ask='هل زرتم مرقد السيّد محمد؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: تفسير علي بن إبراهيم القمّي',
               gold=['اسمٌ', 'العراق', 'كاذبين', 'السيّد', 'محمد', 'الهادي', 'الإمامُ', 'سامراء', 'بَلَد', 'الثياب', 'العسكريّ', 'سَبُعَ', 'الدُّجَيْل', 'القُمّي'],
               twistWord=['إنه']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
TEAR_AT = {'ur': 2.92, 'ar': 3.86}     # scene 4: "clothes torn" (after the first '…' pause) — the doorway cloth tears (silencedetect on <lang>_4.wav)
TWIST_AT = {'ur': 5.03, 'ar': 6.55}    # scene 4: "he was the next Imam" — the light rises, impact
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], tearAt=TEAR_AT.get(lang), twistAt=TWIST_AT.get(lang))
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
    CFG['twist4'] = res.get('twist4'); json.dump(CFG, open(OUT / 'cfg.json', 'w'), ensure_ascii=False, indent=1)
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
