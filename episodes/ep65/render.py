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
TRIM = {'ur': 0.45, 'ar': 0.45}[lang]   # edge-tts leaves ~.9 s of silence after each line; cut .45 of it to stay under 50 s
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
    'ur': dict(hook1='حرمِ عسکریین میں…', hook2='عباسی خلیفہ کا کتبہ؟', hookSub='سامرا · امام علی نقی (ع) و امام حسن عسکری (ع)',
               place1='سامرا · معتصم کی فوجی چھاؤنی', names='امام علی نقی (ع) · امام حسن عسکری (ع)', watch='عباسیوں کی نگرانی میں',
               buried='اپنے گھر میں دفن', years='وفات: ۲۵۴ اور ۲۶۰ ہجری',
               y333='۳۳۳ ہجری', hamdani='حمدانی امیر ناصر الدولہ', first='حرم کی پہلی عمارت',
               y1905='۱۹۰۵ · سنہری گنبد مکمل', pieces='سونے کے ٹکڑے', shahs='ناصر الدین شاہ کا تحفہ · مظفر الدین شاہ کے دور میں مکمل',
               y606='۶۰۶ ہجری', who='مرمت کس نے کرائی؟', twistBig='عباسی خلیفہ الناصر!', caliph='الناصر لدین اللہ', stone='ساتھ کے سرداب کا کتبہ',
               endChip='سامرا · حرمِ امامین عسکریین (ع)',
               ask='اس نے ایسا کیوں کیا؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: محقق حلی اور شرائع الاسلام',
               gold=['حرم', 'عباسی', 'خلیفہ', 'کتبہ', 'سامرا', 'نقی', 'عسکری', 'نگرانی', 'دفن', 'حمدانی', 'ناصر', 'پہلی', 'سنہری', 'گنبد', 'بہتر', 'ہزار', 'سونے', 'الناصر', 'سرداب', 'حلی']),
    'ar': dict(hook1='في حرم العسكريَّين…', hook2='نقشٌ لخليفةٍ عبّاسي؟', hookSub='سامرّاء · مرقد الإمامين العسكريين (ع)',
               place1='سامرّاء · معسكر المعتصم', names='الإمام الهادي (ع) · الإمام العسكري (ع)', watch='تحت رقابة العبّاسيين',
               buried='دُفِنا في بيتهما', years='٢٥٤ و ٢٦٠ هـ',
               y333='٣٣٣ هـ', hamdani='الأمير الحمداني ناصر الدولة', first='أوّل عمارة للحرم',
               y1905='١٩٠٥ · اكتملت القبّة الذهبية', pieces='قطعة ذهبية', shahs='هديّة ناصر الدين شاه · اكتملت في عهد مظفّر الدين شاه',
               y606='٦٠٦ هـ', who='مَن رمّم الحرم؟', twistBig='الخليفة العبّاسي الناصر!', caliph='الناصر لدين الله', stone='نقشٌ في السرداب المجاور',
               endChip='سامرّاء · حرم الإمامين العسكريين (ع)',
               ask='لماذا فعل ذلك برأيكم؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: المحقق الحلّي وشرائع الإسلام',
               gold=['حَرَمِ', 'نَقشٌ', 'عبّاسيّ', 'سامرّاء', 'الهادي', 'العسكريّ', 'الرقابة', 'بيتِهما', 'الحَمْدانيّ', 'ناصرُ', 'أوّلَ', 'الذهبيّة', 'وسبعينَ', 'ألفَ', 'ستِّمئةٍ', 'العبّاسيُّ', 'الناصرُ', 'السرداب', 'الحِلّيّ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect (-28dB d=.12): buried = after the '…' (line 1), build = start of the name (line 2),
           # gold0/gold1 = gold sweep start/end (line 3, gold1 = end of the number), twist = after the '…' (line 4)
    'ur': dict(buried=6.48, build=2.2, gold0=.4, gold1=5.5, twist=4.36),
    'ar': dict(buried=6.06, build=2.06, gold0=.4, gold1=7.3, twist=5.07),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'the Abbasid caliph al-Nasir')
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
