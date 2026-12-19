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
TRIM = {'ur': 0.6, 'ar': 0.8}[lang]   # edge-tts leaves ~.9 s of silence after each line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='یہ دادا اور پوتا…', hook2='کبھی نہیں ملے!', ah='ہجری', baghdad='بغداد · خلیفہ ہارون کا دور', kazim='امام موسیٰ کاظم (ع)', prison='ہارون رشید کی قید', twelve='تقریباً بارہ سال بعد…',
               madinah='مدینہ منورہ', jawad='امام محمد تقی (ع)', rajab='۱۰ رجب', wiladat='ولادت مبارک', route='مدینہ سے بغداد', age='عمر: ۲۵ برس', beside='دادا کے پہلو میں!', quraysh='مقابرِ قریش · بغداد',
               name='کاظمین', kazimS='دادا', jawadS='پوتا', endChip='کاظمین · بغداد',
               ask_end='کاظمین جا کر کیا دعا مانگیں گے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: وادی السلام، نجف',
               mute=['اپنے', 'پہلو', 'کاظمین'],
               gold=['دادا', 'پوتا', 'تراسی', 'بغداد', 'کاظم', 'قید', 'بارہ', 'مدینہ', 'تقی', 'جواد', 'رجب', 'معتصم', 'پچیس', 'پہلو', 'قبروں', 'کاظمین', 'وادی', 'السلام']),
    'ar': dict(hook1='جَدٌّ وحفيدُه…', hook2='لم يلتقيا قطّ!', ah='هـ', baghdad='بغداد · زمن هارون', kazim='الإمام موسى الكاظم (ع)', prison='في سجن هارون', twelve='بعد نحو ١٢ سنة…',
               madinah='المدينة المنوّرة', jawad='الإمام محمد الجواد (ع)', rajab='١٠ رجب', wiladat='المولد المبارك', route='من المدينة إلى بغداد', age='العمر: ٢٥ سنة', beside='بجوارِ جدِّه!', quraysh='مقابر قريش · بغداد',
               name='الكاظمين', kazimS='الجدّ', jawadS='الحفيد', endChip='الكاظمين · بغداد',
               ask_end='بماذا تدعون عند الكاظمين؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: وادي السلام، النجف',
               mute=['بجوارِ', 'الاسم', 'الكاظِمَين'],
               gold=['جدٌّ', 'جَدٌّ', 'جدِّه', 'حفيدُه', 'وثمانين', 'ببغداد', 'بغداد', 'الكاظمُ', 'سجنِ', 'اثنتَي', 'المدينة', 'الجواد', 'رجب', 'المعتصمُ', 'وعشرونَ', 'مَرقَدٌ', 'الكاظ', 'وادي', 'السلام']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # read off squeeze.py's pause list: met = 'never met', cell = cut into the prison, rise = 'martyred', born, rajab, year = 'that same year' (cut to Baghdad), age, gone = he left this world,
           # beside = 'beside his grandfather!' (TWIST), joined = 'one shrine joined them', name = 'hence the name' (the shrine rises), kaz = the name is spoken, two = the two Kazims
    'ur': dict(met=1.84, cell=2.55, rise=4.7, born=2.35, rajab=5.9, year=2.95, age=3.9, gone=5.3, beside=2.08, joined=5.34, name=6.6, kaz=8.0, two=9.03),
    'ar': dict(met=1.77, cell=2.6, rise=4.6, born=2.5, rajab=7.5, year=3.2, age=5.4, gone=4.3, beside=1.45, joined=4.63, name=6.6, kaz=8.38, two=8.9),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['beside'])   # twist4 -> mix.py cue (riser + impact on 'beside his grandfather!')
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
