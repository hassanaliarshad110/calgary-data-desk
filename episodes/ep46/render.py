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

LEAD, GAP, HOLD = 0.15, 0.3, 1.6   # v2: hook spoken at once; short gaps; end chips ride the last scene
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
    'ur': dict(hook1='دمشق کے بازار میں', hook2='ایک ننھی سی قبر', hookSub='دمشق · جامع اموی کے شمال میں',
               name='بی بی رقیہ (س)', daughter='امام حسین (ع) کی بیٹی سے منسوب',
               narr='روایات کے مطابق · قید میں', age='تقریباً تین برس',
               rebuilt='مزار کی تعمیرِ نو', year='١٣٢٣ هـ · 1905–06', today='آج: آئینوں سے سجا روضہ',
               old='ایک پرانی گواہی', when='قریب ۹۵۵ ہجری · 1548ء', book='ایک عالم کی تحریر · تسلیۃ المجالس',
               quote1='«یہ شہزادی کی قبر ہے»', quote2='حسین (ع) کی بیٹی',
               ask='کیا آپ نے یہ روضہ دیکھا ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: کامل الزیارات · ابن قولویہ',
               gold=['دمشق', 'قبر', 'رقیہ', 'حسین', 'تین', 'بابا', 'بیسویں', 'آئینوں', 'گواہی', 'پانچ', 'پتھر', 'شہزادی', 'کامل'],
               twistWord=['شہزادی']),
    'ar': dict(hook1='في سوقٍ بدمشق', hook2='قبرٌ صغير', hookSub='دمشق · شمال الجامع الأموي',
               name='السيدة رقية (ع)', daughter='تُنسب إلى بنت الإمام الحسين (ع)',
               narr='بحسب الروايات · في الأسر', age='نحو ثلاث سنين',
               rebuilt='إعادة بناء المرقد', year='١٣٢٣ هـ · 1905–06', today='اليوم: مرقدٌ تزيّنه المرايا',
               old='من أقدم الشواهد', when='نحو ٩٥٥ هـ · 1548م', book='شهادة عالم · تسلية المجالس',
               quote1='«هذا قبرُ أميرةٍ»', quote2='بنتِ الحسين (ع)',
               ask='هل زرتم مرقد السيدة رقية؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: كامل الزيارات · ابن قولويه',
               gold=['دمشق', 'قبرٌ', 'رقية', 'الحسين', 'الثالثة', 'أبيها', 'العشرين', 'المرايا', 'الشواهد', 'قرون', 'حجراً', 'أميرةٍ', 'كاملُ'],
               twistWord=['أميرةٍ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
TWIST_AT = {'ur': 6.6, 'ar': 7.5}   # scene 4: the stone's words begin (silencedetect on <lang>_4.wav)
STONE_AT = {'ur': 5.6, 'ar': 5.9}   # 'I saw a stone'
DATE_AT = {'ur': 2.45, 'ar': 2.7}   # end of the '…' pause
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], twistAt=TWIST_AT.get(lang), stoneAt=STONE_AT.get(lang), dateAt=DATE_AT.get(lang))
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
