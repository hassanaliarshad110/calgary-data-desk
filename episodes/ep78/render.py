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

LEAD = 0.15; TAIL = {'ur': 0.2, 'ar': 0.13}[lang]; HOLD = {'ur': 0.8, 'ar': 0.65}[lang]   # ep76: a scene ends TAIL seconds after the last spoken word (measured), so no per-line TRIM is needed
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
    'ur': dict(hook1='برسوں پانی دیا…', hook2='اپنی ہی سولی کو!', shrine='مزارِ میثم تمار · کوفہ', may='میثم · کھجور فروش', told='«اسی پر سولی دی جائے گی»', day='دن…', month='مہینے…', year='سال…', date60='سنہ ۶۰ ہجری، کوفہ',
               first='اسلام میں پہلی بار کسی کے منہ میں لگام', seven='سات آدمی', who='کون تھے وہ؟', sellers='کھجور بیچنے والے!', like='میثم ہی کی طرح',
               ask_end='آپ اس درخت کو پانی دیتے؟', comment='کمنٹ کریں', follow='شیعہ وائس فالو کریں', next='کل: نجف کا سنہری گنبد', mute=[],
               gold=['میثم', 'تمار', 'مزار', 'علی', 'کھجور', 'سولی', 'درخت', 'پانی', 'نماز', 'فضائل', 'لگام', 'پہرہ', 'سات', 'کوفہ', 'لیے', 'نجف']),
    'ar': dict(hook1='سقى نخلةً سنين…', hook2='وكانت خشبةَ صَلبِه!', shrine='مرقد ميثم التمّار · الكوفة', may='ميثم · بائع التمر', told='«ستُصلَبُ عليها»', day='أيّام…', month='شهور…', year='سنين…', date60='الكوفة · سنة ٦٠ هـ',
               first='أوّلُ مَن أُلجِمَ في الإسلام', seven='سبعة رجال', who='مَن هم؟', sellers='باعةُ تمر!', like='مثلَ ميثم',
               ask_end='هل كنتَ ستسقي تلك النخلة؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: قبّة النجف الذهبيّة', mute=[],
               gold=['ميثم', 'التمّار', 'مرقد', 'عليٌّ', 'عليٍّ', 'التمر', 'نخلة', 'النخلة', 'يُصلّي', 'ويسقيها', 'صلب', 'سيُصلَب', 'بفضائل', 'فأَلْجَموا', 'الحرس', 'سبعة', 'الكوفة', 'خُلِقْت', 'غُذِيت', 'النجف']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
BEATS = {  # read off headtrim.py's pause list (scene 0 = wav time + LEAD): gal = 'his own gallows'; dates = cut to the stall, imam = cut to the Imam's light, shown = the palm glows, hang = 'on this'; water = he pours, q1/q2 = the two halves of the quote;
           # tell = 'the virtues of Ali', gag = the bridle; seven = cut to the grove, carry = cut to the bier, who, ans = cut to the stalls (twist), like = 'just like Maytham'; ask5 = the viewer question; flip = 1 when the line names the date seller before the shrine (stall first, then the shrine from `dates` on)
    'ur': dict(gal=3.62, flip=1, dates=1.6, imam=3.45, shown=5.9, hang=7.37, water=3.2, q1=4.98, q2=6.45, tell=3.2, gag=5.32, seven=2.40, carry=4.16, who=5.54, ans=6.53, like=7.95, ask5=2.81),
    'ar': dict(gal=2.84, flip=0, dates=2.2, imam=3.95, shown=6.0, hang=7.85, water=3.4, q1=5.49, q2=6.62, tell=2.3, gag=5.78, seven=2.63, carry=4.71, who=5.70, ans=6.53, like=7.68, ask5=2.70),
}
def voiced(f, thr=10 ** (-40 / 20), gap=.22):   # ep73: the voiced stretches of a narration wav, so captions follow the voice and skip its pauses
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32); n = len(a) // 160; loud = np.sqrt(np.mean(a[:n * 160].reshape(n, 160) ** 2, 1)) > thr; out = []
    for i in np.where(loud)[0]:
        if out and i * .01 - out[-1][1] < gap: out[-1][1] = float(i * .01 + .01)
        else: out.append([float(i * .01), float(i * .01 + .01)])
    return [[round(x, 2), round(y, 2)] for x, y in out if y - x > .04]
VOICED = [voiced(adir / f'{lang}_{i}.wav') if (adir / f'{lang}_{i}.wav').exists() else None for i in range(len(durs))]
ENDS = [v[-1][1] if v else durs[i] - .9 for i, v in enumerate(VOICED)]
scenes = [dict(dur=round((LEAD if i == 0 else 0) + e + TAIL + (HOLD if i == len(durs) - 1 else 0), 3)) for i, e in enumerate(ENDS)]
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['ans'])   # twist4 -> mix.py cue (riser + impact on 'date sellers')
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
