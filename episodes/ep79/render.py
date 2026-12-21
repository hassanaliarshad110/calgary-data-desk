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
    'ur': dict(hook1='پوری فقہ کی کتاب…', hook2='صرف سات دن میں!', jail='قید خانے میں؟', name='شہیدِ اول · محمد بن مکی', city='دمشق', letter='خراسان سے دعوت', book='اللمعة الدمشقیہ', src='اعیان الشیعہ · سید محسن امین', no='نہیں!',
               y782='۷۸۲ ھ میں کتاب لکھی گئی', y786='۷۸۶ ھ میں شہادت', friends='سنی علماء… ان کے دوست', day='دن', none='ایک بھی نہیں!', empty='سات دن… بند دروازہ', today='آج بھی درس میں',
               ask_end='اتفاق… یا کرامت؟', comment='کمنٹ کریں', follow='شیعہ وائس فالو کریں', next='کل: کعبے میں ولادت', mute=[],
               gold=['شہید', 'اول', 'دمشق', 'خراسان', 'سلطان', 'کتاب', 'قید', 'محسن', 'امین', 'نہیں', 'چار', 'دوستی', 'سنی', 'ڈر', 'ساتواں', 'حوزوں', 'کرامت', 'کعبے', 'اتفاق']),
    'ar': dict(hook1='كتابٌ في الفقهِ كلِّه…', hook2='في سبعةِ أيّامٍ فقط!', jail='في السِّجن؟', name='الشهيد الأوّل · محمد بن مكّي', city='دمشق', letter='دعوةٌ من خُراسان', book='اللُّمعة الدمشقيّة', src='أعيان الشيعة · السيّد محسن الأمين', no='لا!',
               y782='كُتِبَ سنةَ ٧٨٢ هـ', y786='واستُشهِدَ سنةَ ٧٨٦ هـ', friends='علماءُ السُّنّة… أصحابُه', day='اليوم', none='لا أحد!', empty='سبعةُ أيّام… وبابٌ مغلق', today='يُدرَّسُ إلى اليوم',
               ask_end='صُدفةٌ… أم كرامة؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: وليد الكعبة', mute=[],
               gold=['الشهيد', 'الأوّل', 'دمشق', 'خُراسان', 'سلطان', 'كتاب', 'السِّجن', 'محسن', 'الأمين', 'لا!', 'بأربع', 'السُّنّة', 'أخاف', 'فيراه', 'والسابع', 'الحوزات', 'كرامة', 'الكعبة', 'صُدفة']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
BEATS = {  # read off headtrim.py's pause list (scene 0 = wav time + LEAD): seven / jail = words of the hook; sultan = cut to the envoy, wrote = cut to the room; amin, no = the wall bursts, four = the dates; d3 / d7 = the spoken third and seventh day; fear = cut to night, see = the door trembles; none = cut outside the closed door (twist); still = cut to the seminary
    'ur': dict(seven=1.65, jail=3.10, sultan=2.78, wrote=5.5, amin=2.09, no=4.19, four=4.84, fear=4.62, see=6.1, d3=1.05, d7=2.07, none=4.69, rest=99, still=2.33),
    'ar': dict(seven=1.89, jail=3.71, sultan=3.46, wrote=6.42, amin=2.43, no=5.05, four=5.53, fear=4.6, see=6.3, d3=1.27, d7=2.16, none=3.05, rest=4.78, still=1.62),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['none'])   # twist4 -> mix.py cue (riser + impact on 'not a single person')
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
