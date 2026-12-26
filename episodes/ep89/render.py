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

LEAD = 0.15; TAIL = {'ur': 0.2, 'ar': 0.13}[lang]; HOLD = {'ur': 0.8, 'ar': 0.5}[lang]   # ep76: a scene ends TAIL seconds after the last spoken word (measured), so no per-line TRIM is needed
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
    'ur': dict(hook1='کسریٰ کا محل…', hook2='یہ شہر کس کے نام؟', persia='ایران', temple='آتش کدہ', search='سچے دین کی تلاش',
               sold='غلام بنا کر بیچا گیا', medina='مدینہ', freed='آزاد!', khandaq='خندق کا دن', hadith='«سلمانُ منّا أهلَ البيت»',
               madain='مدائن', capital='ایوانِ کسریٰ: ایرانی بادشاہوں کا محل', gov='حاکمِ مدائن: سلمان', stipend='تنخواہ: صدقہ', baskets='گزارا: ٹوکریاں بُن کر',
               grave='سلمان فارسی', palace='ایوانِ کسریٰ', bigName='سلمان پاک!', pak='پاک = پاکیزہ', name='مزارِ حضرت سلمان فارسی',
               ask_end='سلمان کی کس بات سے متاثر ہیں؟', comment='کمنٹ کریں', follow='شیعہ وائس فالو کریں', next='کل: محقق کرکی اور جبل عامل کے علما', mute=['سلمان', 'پاک'],
               gold=['کسریٰ', 'محل', 'ایرانی', 'آتش', 'سچے', 'دین', 'غلام', 'مدینہ', 'آزاد', 'خندق', 'نبی', 'سلمان', 'اہلِ', 'مدائن', 'حاکم', 'بادشاہوں', 'صدقہ', 'ٹوکریاں', 'مزار', 'پاک', 'متاثر', 'کرکی']),
    'ar': dict(hook1='إيوانُ كسرى…', hook2='مدينةُ مَن؟', persia='بلاد فارس', temple='معبد النار', search='يبحث عن الدين الحق',
               sold='بِيعَ عبداً', medina='المدينة', freed='تحرّر!', khandaq='يوم الخندق', hadith='«سلمانُ منّا أهلَ البيت»',
               madain='المدائن', capital='إيوان كسرى: قصر ملوك الفرس', gov='والي المدائن: سلمان', stipend='عطاؤه: صدقة', baskets='عيشُه: صنعُ السِّلال',
               grave='سلمان الفارسي', palace='إيوان كسرى', bigName='سلمان باك!', pak='باك بالفارسية: الطاهر', name='مرقد سلمان الفارسي',
               ask_end='ماذا تعلّمتم من سلمان؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: المحقق الكركي وعلماء جبل عامل', mute=['سلمان', 'باك'],
               gold=['كِسرى', 'كسرى', 'إيوانُ', 'فارسيّ', 'النار', 'الحقّ', 'عبداً', 'المدينة', 'تحرّر', 'الخندق', 'رسولُ', 'سلمانُ', 'البيت', 'المدائن', 'الأكاسرة', 'بعطائِه', 'السِّلال', 'مرقدُه', 'سلمان', 'باك', 'الكَرَكيّ']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
BEATS = {  # measured: q = 2nd half of the hook; out = 'in search of the true religion'; free = 'there he was freed'; trench = 'on the day of the Trench'; said = the hadith;
           # tax = 'stipend…'; bask = 'baskets'; today = 'and today' after the … (riser ends, impact); name = 'Salman Pak'
    'ur': dict(q=1.94, out=3.12, free=3.89, trench=5.44, said=8.1, tax=4.69, bask=6.12, today=3.76, name=7.23),
    'ar': dict(q=1.44, out=3.06, free=3.47, trench=4.31, said=9.86, tax=3.9, bask=5.64, today=3.87, name=6.77),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['today'])   # twist4 -> mix.py cue: riser into the 'and today' beat of scene 4, impact on it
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
