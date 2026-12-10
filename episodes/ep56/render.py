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
    'ur': dict(hook1='آج کے امام…', hook2='کس کے پہلو میں؟', hookSub='جنت البقیع · مدینہ',
               date='یکم رجب · ۵۷ ہجری', name='امام محمد باقر (ع)', city='مدینہ میں ولادت',
               husayn='امام حسین (ع)', father='والد · امام زین العابدین (ع)', sajjad='امام زین العابدین (ع)',
               hasan='امام حسن (ع)', mother='والدہ · جنابِ فاطمہ بنتِ حسن', baqir='امام محمد باقر (ع)', both='حسنی بھی · حسینی بھی',
               year='۱۱۴ ہجری · جنت البقیع', twist1='نانا کے پہلو میں!', twist2='امام حسن (ع)', nana='نانا · امام حسن (ع)',
               baqi='جنت البقیع', baqiSub='امام حسن · امام زین العابدین · امام باقر · امام صادق (ع)',
               ask='کیا آپ نے انہیں سلام کیا ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: امام باقر (ع) کے دو شاگرد',
               gold=['امام', 'باقر', 'رجب', 'ہجری', 'مدینہ', 'والد', 'زین', 'حسین', 'والدہ', 'فاطمہ', 'حسن', 'حسنی', 'حسینی', 'بقیع', 'دفن', 'نانا', 'پہلو', 'سلام', 'شاگرد']),
    'ar': dict(hook1='إمامُ اليوم…', hook2='بجانبِ مَن دُفِن؟', hookSub='البقيع · المدينة المنوّرة',
               date='١ رجب · ٥٧ هـ', name='الإمام محمد الباقر (ع)', city='وُلِدَ في المدينة',
               husayn='الإمام الحسين (ع)', father='أبوه · الإمام زين العابدين (ع)', sajjad='الإمام زين العابدين (ع)',
               hasan='الإمام الحسن (ع)', mother='أمُّه · فاطمة بنت الحسن', baqir='الإمام محمد الباقر (ع)', both='حسنيٌّ وحسينيّ',
               year='١١٤ هـ · البقيع', twist1='بجانبِ جدِّه لأمِّه!', twist2='الإمام الحسن (ع)', nana='جدُّه لأمِّه · الإمام الحسن (ع)',
               baqi='البقيع', baqiSub='الحسن · السجّاد · الباقر · الصادق (ع)',
               ask='هل سلّمتم عليه؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: تلميذانِ للإمام الباقر (ع)',
               gold=['الإمامُ', 'اليوم', 'رجب', 'وخمسين', 'الباقرُ', 'المدينة', 'أبوه', 'العابدين', 'الحسين', 'وأمُّه', 'فاطمةُ', 'الحسن', 'حسنيٌّ', 'وحسينيّ', 'البقيع', 'أبيه', 'جدِّه', 'لأمِّه', 'سلّمتم', 'الباقر']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect on <lang>_<i>.wav: merge = scene 3 "یوں/فهو"; father = scene 4 after the '…' pause; nana = the word نانا / جدّه
    'ur': dict(merge=4.76, father=4.62, nana=6.4),
    'ar': dict(merge=3.99, father=4.46, nana=6.0),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['nana'])   # twist4 -> mix.py cue (riser + impact)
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
