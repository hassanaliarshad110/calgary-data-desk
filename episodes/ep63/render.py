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
TRIM = {'ur': 0.0, 'ar': 0.55}[lang]   # edge-tts leaves ~.9 s of silence after each Arabic line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='خلیفہ کا تحفہ…', hook2='ایک شیعہ عالم کو؟', hookSub='بغداد · چھٹی صدی ہجری',
               name='ابنِ شہر آشوب', place1='ساری · مازندران · ۴۸۸ ہجری', age='۸ سال', hifz='پورا قرآن حفظ', src1='صفدی (سنی سوانح نگار) کی روایت',
               shia='شیعہ استاد · شیخ طبرسی', sunni='سنی استاد · زمخشری',
               place3='بغداد · خلیفہ مقتفی کا دور', famous='خطبے مشہور!',
               caliph='خلیفہ مقتفی', twistBig='خلعت!', twistSub='عباسی خلیفہ کا انعام', laqab='لقب', title='رشید الدین',
               book='مناقب', bookSub='مناقبِ آلِ ابی طالب · فضائلِ اہلِ بیت',
               grave='حلب · جبلِ جوشن · ۵۸۸ ہجری', graveSub='مشہدِ محسن بن امام حسین (ع) کے قریب دفن',
               ask='کیا آپ نے مناقب پڑھی؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: سامرا کا سنہری گنبد',
               gold=['خلیفہ', 'تحفہ', 'شیعہ', 'آشوب', 'مازندران', 'آٹھ', 'قرآن', 'حفظ', 'سنی', 'زمخشری', 'بغداد', 'منبر', 'مشہور', 'مقتفی', 'خلعت', 'رشید', 'مناقب', 'سامرا', 'سنہری']),
    'ar': dict(hook1='هديّةُ الخليفة…', hook2='لعالِمٍ شيعيّ؟', hookSub='بغداد · القرن السادس الهجري',
               name='ابن شهرآشوب', place1='ساري · مازندران · ٤٨٨ هـ', age='٨ سنوات', hifz='حفظ القرآن كلَّه', src1='رواية الصفدي (مؤرّخ سنّي)',
               shia='من علماء الشيعة · الشيخ الطبرسي', sunni='من علماء السنّة · الزمخشري',
               place3='بغداد · عهد الخليفة المقتفي', famous='اشتهرت خُطَبُه!',
               caliph='الخليفة المقتفي', twistBig='خِلعة!', twistSub='هديّة الخليفة العبّاسي', laqab='لقب', title='رشيد الدين',
               book='المناقب', bookSub='مناقب آل أبي طالب · فضائل أهل البيت',
               grave='حلب · جبل الجوشن · ٥٨٨ هـ', graveSub='دُفن قرب مشهد المحسن بن الإمام الحسين (ع)',
               ask='هل قرأتم المناقب؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: قبّة سامرّاء الذهبيّة',
               gold=['هديّةُ', 'الخليفةِ', 'شيعيّ', 'آشوب', 'مازَنْدَران', 'القرآنَ', 'ثماني', 'الشيعة', 'السنّةِ', 'الزَّمَخْشَرِيّ', 'بغداد', 'المنبر', 'فاشتهرَ', 'المُقْتَفِي', 'خِلعةً', 'رشيدَ', 'المناقب', 'سامرّاءَ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect (-28dB d=.12): at8 = start of 'at the age of eight' (line 1), sunni = after the '…' (line 2),
           # fame = after the '…' (line 3), twist = on 'robe of honour' (line 4), title = start of 'a title too', ask = start of 'have you read it?' (line 5)
    'ur': dict(at8=3.42, sunni=2.57, fame=4.3, twist=3.45, title=5.05, ask=6.99),
    'ar': dict(at8=4.32, sunni=2.73, fame=4.32, twist=3.55, title=5.62, ask=5.94),   # Arabic says 'at eight' last: cut on 'memorised the Quran'
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on the robe of honour)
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
