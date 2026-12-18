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
    'ur': dict(hook1='امام علی کے غم میں…', hook2='ستون جھک گیا!', date='۴۰ ہجری · رات', route='کوفہ سے نجف', bier='امام علی (ع) کا جنازہ',
               src='شیخ طوسی · الامالی', sadiq='امام جعفر صادق (ع)', why='یہ جھکا کیوں ہے؟', bowed='غم سے جھک گیا', rak='دو رکعت نماز', ask1='یہ کیسی نماز ہے؟',
               head='یہاں سرِ حسین (ع)!', father='باپ کا جنازہ', son='بیٹے کا سر', ah='ہجری', name='مسجد حنانہ', said='کہتے ہیں: غم سے رونے والی جگہ',
               endChip='مسجد حنانہ · کوفہ اور نجف کے درمیان',
               ask_end='آپ نے یہ مسجد دیکھی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: ولادت امام محمد تقی (ع)',
               gold=['علی', 'ستون', 'جھک', 'چالیس', 'جنازہ', 'کوفہ', 'نجف', 'صادق', 'غم', 'رکعت', 'نماز', 'حسین', 'سر', 'باپ', 'بیٹے', 'بیس', 'حنانہ', 'تقی', 'ولادت']),
    'ar': dict(hook1='حُزناً على الإمام عليّ…', hook2='انحنى عمود!', date='سنة ٤٠ هـ · ليلاً', route='من الكوفة إلى النجف', bier='نعش الإمام عليّ (ع)',
               src='الشيخ الطوسي · الأمالي', sadiq='الإمام جعفر الصادق (ع)', why='لماذا مالَ؟', bowed='انحنى حُزناً', rak='صلّى ركعتين', ask1='ما هذه الصلاة؟',
               head='هنا رأسُ الحسين (ع)!', father='نعشُ الأب', son='رأسُ الابن', ah='هـ', name='مسجد الحنّانة', said='يُقال: من الحنين والبكاء',
               endChip='مسجد الحنّانة · بين الكوفة والنجف',
               ask_end='هل زرتَ هذا المسجد؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: ولادة الإمام الجواد (ع)',
               gold=['عليّ', 'عليٍّ', 'عمود', 'العمود', 'أربعينَ', 'نعشَ', 'نعشُ', 'الكوفةِ', 'النجف', 'الصادق', 'حُزناً', 'ركعتَين', 'الصلاة', 'الحسين', 'رأسُ', 'الأبِ', 'الابن', 'عشرينَ', 'الحَنّانة', 'الجواد', 'ولادةُ']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # read off squeeze.py's pause list: bow = the pillar starts to bend (just before the words), ans = 'he said' (line 2), bend = '…so it bowed', ask = the question (line 3),
           # here = after 'he said…' (line 4), father = 'first the father's bier', son = 'twenty years later', name = 'they say' (the mosque rises), title = its name is spoken
    'ur': dict(bow=1.75, ans=5.0, bend=6.9, ask=5.0, here=1.15, father=3.85, son=5.4, name=7.5, title=9.5),
    'ar': dict(bow=1.9, ans=5.0, bend=7.4, ask=5.7, here=.9, father=3.28, son=4.85, name=7.5, title=9.45),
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
CFG = dict(lang=lang, voiced=VOICED, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['here'])   # twist4 -> mix.py cue (riser + impact on 'here the head of my grandfather…')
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
