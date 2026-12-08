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
    'ur': dict(hook1='بقیع کا گنبد', hook2='کہاں گیا؟', hookSub='جنت البقیع · مدینہ',
               built='قم کے ایک وزیر نے بنوایا', builtSub='کہا جاتا ہے · تقریباً ۴۹۰ ہجری',
               doors='دو دروازے', imams='چار امام (ع)', abbas='عباس · اللہ کے نبی ﷺ کے چچا',
               y1220='۱۲۲۰ ہجری', y1220Sub='بقیع کے سارے گنبد گرا دیے گئے',
               rebuilt='عثمانیوں نے دوبارہ بنایا · ۱۲۳۴ ہجری', y1344='۸ شوال ۱۳۴۴ ہجری', noDome='آج تک کوئی گنبد نہیں',
               ask='کیا آپ جانتے تھے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: تین اماموں کا شاگرد',
               gold=['گنبد', 'البقیع', 'بقیع', 'قم', 'وزیر', 'دروازوں', 'امام', 'عباس', 'وہابیوں', 'عثمانیوں', 'دوبارہ', 'پھر', 'آج', 'جانتے', 'اماموں']),
    'ar': dict(hook1='قُبّة البقيع', hook2='أين ذهبت؟', hookSub='البقيع · المدينة المنوّرة',
               built='بناها وزيرٌ من قُمّ', builtSub='يُقال · نحو ٤٩٠ هـ',
               doors='بابان', imams='أربعة أئمّة (ع)', abbas='العبّاس · عمّ رسول الله ﷺ',
               y1220='١٢٢٠ هـ', y1220Sub='هُدِمت قِباب البقيع كلّها',
               rebuilt='أعادها العثمانيّون · ١٢٣٤ هـ', y1344='٨ شوّال ١٣٤٤ هـ', noDome='بلا قُبّة حتّى اليوم',
               ask='هل كنتم تعرفون؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: تلميذ ثلاثة أئمّة',
               gold=['قُبّةٌ', 'البقيعِ', 'قرون', 'قُمّ', 'وزيرٌ', 'بابان', 'أئمّة', 'والعبّاسُ', 'الوهّابيّون', 'قِبابَ', 'العثمانيّون', 'ثانيةً', 'اليوم', 'أئمّة.']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect on <lang>_<i>.wav: inside = scene 2 second sentence (cut through the door); s3 = scene 3 "Wahhabis"/domes start falling;
           # s4 = scene 4 twist (after the '…' pause: "then about a hundred years ago" -> the dome falls, impact); now = scene 4 last sentence ("not built to this day")
    'ur': dict(inside=3.0, s3=2.0, s4=3.15, now=6.75),
    'ar': dict(inside=1.85, s3=2.0, s4=3.2, now=6.78),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['s4'])   # twist4 -> mix.py cue (riser + impact)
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
