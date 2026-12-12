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
    'ur': dict(hook1='نظربندی کا گھر…', hook2='جو مزار بن گیا', hookSub='سامرا · امام علی نقی (ع)',
               place='۲۳۳ ہجری · متوکل نے مدینہ سے سامرا بلوایا', imam='امام علی نقی (ع)', seller='مسیحی مالک · دلیل بن یعقوب',
               years='برس · سامرا میں', watch='پہرے کے سائے میں',
               date='رجب ۲۵۴ ہجری · شہادت', rajabSub='بعض روایات: زہر', buried='اپنے ہی گھر میں دفن',
               second='۲۶۰ ہجری · امام حسن عسکری (ع) بھی یہیں', yearsRange='پہلی تدفین سے ۳۲۸ ہجری تک',
               twistBig='صرف ایک کھڑکی!', twistSub='زائرین کے لیے · کہا جاتا ہے',
               today='آج: سونے کا گنبد', todaySub='۲۳٬۰۰۰ سنہری اینٹیں', endName='حرمِ عسکریین · سامرا',
               ask='کیا آپ سامرا گئے ہیں؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: وہ فوجی شہر، جہاں دو امام رہے',
               gold=['نظربند', 'مزار', 'سامرا', 'نقی', 'مسیحی', 'خریدا', 'بیس', 'پہرے', 'رجب', 'زہر', 'دفن', 'عسکری', 'ستر', 'کھڑکی', 'گئے']),
    'ar': dict(hook1='بيتٌ حُبِسَ فيه إمام…', hook2='صارَ مَرقَدَه!', hookSub='سامرّاء · الإمام الهادي (ع)',
               place='٢٣٣ هـ · المتوكّل يستدعيه من المدينة', imam='الإمام علي الهادي (ع)', seller='المالك المسيحي · دليل بن يعقوب',
               years='عاماً في سامرّاء', watch='تحت الرقابة',
               date='رجب ٢٥٤ هـ · الشهادة', rajabSub='مسموماً بحسب بعض الروايات', buried='دُفن في بيته',
               second='٢٦٠ هـ · الإمام الحسن العسكري (ع)', yearsRange='من الدفن الأول حتى سنة ٣٢٨ هـ',
               twistBig='نافذةٌ فقط!', twistSub='للزائرين · كما يُقال',
               today='اليوم: قبّةٌ ذهبية', todaySub='٢٣٬٠٠٠ لَبِنة ذهبية', endName='مرقد الإمامين العسكريين · سامرّاء',
               ask='هل زرتم سامرّاء؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مدينة العسكر وبيوت الإمامين',
               gold=['حُبِسَ', 'مَرقَدَه', 'سامرّاء', 'الهادي', 'مسيحيّ', 'اشترى', 'عشرينَ', 'الرقابة', 'رجب', 'مسموماً', 'دُفِنَ', 'العسكريّ', 'سبعينَ', 'نافذة', 'زرتم']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect -28dB d=.12 on line 4: second = 'Imam Hasan Askari' (after 'baad,'), cut = start of 'and it is said', twist = after the '…'
    'ur': dict(second=0.95, cut=5.09, twist=8.4),
    'ar': dict(second=1.9, cut=4.57, twist=8.36),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'only a window')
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
