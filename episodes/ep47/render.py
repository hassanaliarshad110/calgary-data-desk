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
    'ur': dict(hook1='ایک آگ…', hook2='جو عالم کو نجف لائی', hookSub='بغداد · پانچویں صدی ہجری',
               name='شیخ طوسی', born='پیدائش: طوس · ۳۸۵ ہجری', age='تئیس برس کی عمر میں بغداد', teacher='شیخ مفید اور سید مرتضیٰ کے شاگرد',
               caliph='عباسی خلیفہ القائم بامر اللہ', chair='علمِ کلام کی کرسی', students='تقریباً ۳۰۰ شاگرد',
               strife='بغداد · فرقہ وارانہ فساد', house='ان کا گھر', books='کتابیں', twist='اور وہی کرسی!', burnt='سب جلا دیا گیا',
               najaf='نجف اشرف', near='امام علی (ع) کے جوار میں', hawza='حوزۂ نجف', trad='شیعہ روایت: تقریباً ایک ہزار سال پرانا',
               death='وفات ۴۶۰ ہجری · وصیت کے مطابق اپنے گھر میں دفن', mosque='آج: مسجدِ شیخ طوسی، نجف',
               ask='آپ کو کیا سب سے حیران کن لگا؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: باب الصغیر · دمشق',
               gold=['آگ', 'نجف', 'طوسی', 'تئیس', 'بغداد', 'کرسی', 'تین', 'فساد', 'کتابیں', 'حوزہ', 'علی', 'الصغیر'],
               twistWord=['وہی']),
    'ar': dict(hook1='نارٌ…', hook2='قادت عالِماً إلى النجف', hookSub='بغداد · القرن الخامس الهجري',
               name='الشيخ الطوسي', born='وُلد في طوس · ٣٨٥ هـ', age='إلى بغداد في الثالثة والعشرين', teacher='تلميذ الشيخ المفيد والسيد المرتضى',
               caliph='الخليفة العباسي القائم بأمر الله', chair='كرسيّ علم الكلام', students='نحو ٣٠٠ طالب',
               strife='بغداد · فتنة طائفية', house='دارُه', books='كتبُه', twist='وذلك الكرسيّ نفسُه!', burnt='أُحرق كلّ شيء',
               najaf='النجف الأشرف', near='بجوار أمير المؤمنين (ع)', hawza='حوزة النجف', trad='بحسب التقليد الشيعي: نحو ألف عام',
               death='توفي ٤٦٠ هـ · دُفن في داره بوصيّته', mosque='واليوم: مسجد الشيخ الطوسي',
               ask='ما الذي أدهشكم في قصّته؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مقبرة باب الصغير · دمشق',
               gold=['نارٌ', 'النجف', 'الطوسي', 'طوس', 'بغداد', 'كرسيَّ', 'ثلاثمئةِ', 'الفتنةُ', 'الكرسيُّ', 'حوزتُها', 'المؤمنين', 'الصغير'],
               twistWord=['وذلك']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
TWIST_AT = {'ur': 5.66, 'ar': 5.75}   # scene 3: 'and that very chair' (silencedetect on <lang>_3.wav)
HOUSE_AT = {'ur': 3.75, 'ar': 3.85}
BOOKS_AT = {'ur': 4.25, 'ar': 4.76}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], twistAt=TWIST_AT.get(lang), houseAt=HOUSE_AT.get(lang), booksAt=BOOKS_AT.get(lang))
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
    CFG['twist3'] = res.get('twist3'); json.dump(CFG, open(OUT / 'cfg.json', 'w'), ensure_ascii=False, indent=1)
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
