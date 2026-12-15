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
    'ur': dict(hook1='سب سے کم عمر…', hook2='اور مناظرہ جیت گیا!', hookSub='ہشام بن حکم · امام صادق (ع) کے شاگرد',
               place1='منیٰ · حج کا موسم', elders='حمران بن اعین، ہشام بن سالم… سب بزرگ', name='ہشام · سب سے کم عمر', raised='سب بزرگوں سے آگے!', imam='امام جعفر صادق (ع)',
               place2='بصرہ کی جامع مسجد · جمعہ', amr='عمرو بن عبید · بصرہ کے مشہور استاد', hisham='ہشام بن حکم',
               eye='آنکھ', nose='ناک', ear='کان', heart='دل', leader='جسم کا رہنما: دل', ask3='اور انسان؟',
               silent='عمرو خاموش!', beside='اپنے پاس بٹھا لیا!', scrolls='ابراہیم (ع) اور موسیٰ (ع) کے صحیفے', src='الکافی، جلد ۱',
               endChip='ہشام بن حکم · امام صادق (ع) اور امام کاظم (ع) کے صحابی',
               ask='یہ دلیل کیسی لگی؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: علامہ حلی اور منگول دربار',
               gold=['عمر', 'جیت', 'ہشام', 'صادق', 'بزرگوں', 'اوپر', 'بصرہ', 'آنکھیں', 'دل', 'رہنما', 'انسانوں', 'خاموش', 'پاس', 'ابراہیم', 'موسیٰ', 'صحیفوں', 'منگول']),
    'ar': dict(hook1='أصغرُهم سِنًّا…', hook2='وانتصرَ في المناظرة!', hookSub='هشام بن الحكم · تلميذ الإمام الصادق (ع)',
               place1='منى · موسم الحجّ', elders='حمران بن أعين، هشام بن سالم… شيوخ', name='هشام · أصغرُهم سِنًّا', raised='فوقَ الشيوخ!', imam='الإمام جعفر الصادق (ع)',
               place2='جامع البصرة · يوم الجمعة', amr='عمرو بن عُبَيد · شيخ البصرة', hisham='هشام بن الحكم',
               eye='العين', nose='الأنف', ear='الأذن', heart='القلب', leader='إمامُ الجوارح: القلب', ask3='والناس؟',
               silent='سكتَ عمرو!', beside='وأجلسَه بجانبه!', scrolls='صُحُفُ إبراهيم وموسى (ع)', src='الكافي، ج ١',
               endChip='هشام بن الحكم · صاحب الإمامين الصادق والكاظم (ع)',
               ask='أقنعكَ الدليل؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: العلّامة الحلّي في بلاط المغول',
               gold=['أصغر', 'انتصر', 'هشام', 'الصادق', 'الشيوخ', 'البصرة', 'عمر', 'عَيْن', 'القلب', 'إمام', 'سكت', 'بجانبه', 'إبراهيم', 'موسى', 'صحف', 'المغول']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured (sv_info segments + silencedetect -28dB d=.12): lift = after the '…' (line 1), ask = start of Hisham's question (line 2),
           # nose/ear/heart/judge/arg/ask3 inside line 3, seat = after the '…', imam = start of 'the Imam smiled', scrolls = start of 'Ibrahim' (line 4)
    'ur': dict(lift=3.46, ask=3.75, nose=.15, ear=.3, heart=.45, judge=1.0, arg=2.61, ask3=5.48, seat=2.07, imam=4.78, scrolls=7.0),
    'ar': dict(lift=3.84, ask=3.76, nose=.15, ear=.3, heart=.5, judge=1.2, arg=3.22, ask3=6.14, seat=1.57, imam=4.0, scrolls=6.55),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['scrolls'])   # twist4 -> mix.py cue (riser + impact on 'the scrolls of Ibrahim and Musa')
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
