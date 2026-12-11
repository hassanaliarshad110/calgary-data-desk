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

LEAD = 0.15; GAP = {'ur': 0.3, 'ar': 0.18}[lang]; HOLD = {'ur': 1.6, 'ar': 1.0}[lang]   # v2: hook at once; Arabic gaps/hold trimmed to stay under 50 s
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
    'ur': dict(hook1='تیس ہزار حدیثیں…', hook2='ایک ہی امام سے!', hookSub='امام محمد باقر (ع) کے شاگرد',
               title='امام محمد باقر (ع) کے دو شاگرد', zur='زرارہ بن اَعیَن', mbm='محمد بن مسلم', kufa='دونوں کوفہ کے',
               years='۴ سال · مدینہ', hadith='حدیثیں سنیں', sadiq='امام جعفر صادق (ع) نے فرمایا', q1='اگر زرارہ نہ ہوتے…', zurDate='زرارہ · وفات ۱۴۸ ہجری',
               zurShort='زرارہ', imam='امام جعفر صادق (ع)', twist1='کیوں؟', twist2='حفاظت کے لیے!', taqiyya='رجالِ کشی کی روایت',
               endName='زرارہ · محمد بن مسلم', endSub='امام باقر و امام صادق (ع) کے شاگرد',
               ask='کیا حیران کن لگا؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: سامرا کا روضہ',
               gold=['تیس', 'ہزار', 'امام', 'زرارہ', 'مسلم', 'چار', 'مدینہ', 'حدیثیں', 'صادق', 'والد', 'مٹ', 'تنقید', 'کیوں', 'حفاظت', 'حیران', 'سامرا']),
    'ar': dict(hook1='ثلاثون ألف حديث…', hook2='من إمامٍ واحد!', hookSub='من تلاميذ الإمام الباقر (ع)',
               title='من تلاميذ الإمام الباقر (ع)', zur='زرارة بن أعين', mbm='محمد بن مسلم', kufa='كلاهما من الكوفة',
               years='٤ سنين · المدينة', hadith='حديثاً', sadiq='قال الإمام الصادق (ع)', q1='لولا زرارة…', zurDate='زرارة · تُوفّي ١٤٨ هـ',
               zurShort='زرارة', imam='الإمام الصادق (ع)', twist1='لماذا؟', twist2='ليحميَه!', taqiyya='رواية رجال الكشّي',
               endName='زرارة · محمد بن مسلم', endSub='تلميذا الإمامين الباقر والصادق (ع)',
               ask='ما الذي أدهشكم؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مرقد الإمامين في سامرّاء',
               gold=['ثلاثون', 'ألف', 'إمامٍ', 'الباقرِ', 'زُرارةُ', 'مسلم', 'المدينةِ', 'أربعَ', 'ثلاثينَ', 'الصادقُ', 'زُرارةُ،', 'ستذهب', 'يَعِيبُ', 'زُرارةَ', 'لماذا', 'ليحميَه', 'الأعداء', 'سامرّاء']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect -28dB d=.12: thirty = scene 2 after the '…' pause; quote = scene 3 after 'said:'; why = scene 4 'kyun?/limadha?'; protect = scene 4 after the '…' pause
    'ur': dict(thirty=3.9, quote=3.33, why=5.52, protect=6.73),
    'ar': dict(thirty=5.4, quote=4.1, why=5.56, protect=7.18),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['protect'])   # twist4 -> mix.py cue (riser + impact on 'to protect him')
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
