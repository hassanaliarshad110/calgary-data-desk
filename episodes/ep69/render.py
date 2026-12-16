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
    'ur': dict(hook1='سامرا کا سنہری گنبد…', hook2='ایک صبح خاک!', hookSub='حرمِ امامین عسکریین (ع) · سامرا',
               place1='سامرا · عراق', names='امام علی نقی (ع) · امام حسن عسکری (ع)',
               date1='۲۲ فروری ۲۰۰۶ · ۲۳ محرم ۱۴۲۷ ہجری', boom='گنبد گر گیا',
               clear='۲۰۰۸ · ملبہ ہٹانے کا کام شروع', years='برسوں کی محنت', rose='گنبد پھر اٹھا', regild='پھر سے سونا',
               band='سونے کی پٹی · سورۂ فتح', ask='کس دن؟', twistBig='۲۳ محرم!', date2='۲۳ محرم ۱۴۳۹ ہجری · ۱۴ اکتوبر ۲۰۱۷', anniv='دھماکے کی برسی کے دن',
               dust='خاک…', starBig='ستارہ!', thurayya='ثریا',
               endChip='سامرا · حرمِ امامین عسکریین (ع)',
               ask_end='کیا آپ نے سامرا کی زیارت کی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: سید ابن طاؤس',
               gold=['سامرا', 'سنہری', 'گنبد', 'خاک', 'نقی', 'عسکری', 'تئیس', 'محرم', 'دھماکے', 'ملبہ', 'سونا', 'سونے', 'پٹی', 'سورۂ', 'فتح', 'ستارہ', 'طاؤس']),
    'ar': dict(hook1='قُبّةٌ ذهبيّة في سامرّاء…', hook2='صارت تُراباً!', hookSub='مرقد الإمامين العسكريين (ع) · سامرّاء',
               place1='سامرّاء · العراق', names='الإمام علي الهادي (ع) · الإمام الحسن العسكري (ع)',
               date1='٢٢ شباط ٢٠٠٦ · ٢٣ محرّم ١٤٢٧ هـ', boom='سقطت القبّة',
               clear='٢٠٠٨ · بدء رفع الركام', years='سنواتٌ من العمل', rose='عادت القبّة', regild='وعاد الذهب',
               band='حزامٌ من ذهب · سورة الفتح', ask='في أيّ يوم؟', twistBig='٢٣ محرّم!', date2='٢٣ محرّم ١٤٣٩ هـ · ١٤ تشرين الأول ٢٠١٧', anniv='في ذكرى التفجير',
               dust='ثَرى…', starBig='ثُرَيّا!', thurayya='الثُّرَيّا',
               endChip='سامرّاء · مرقد الإمامين العسكريين (ع)',
               ask_end='هل زرتَ مرقد العسكريَّين؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: السيّد ابن طاووس',
               gold=['ذهبيّةٌ', 'سامرّا', 'تُراباً', 'العسكريَّين', 'مُحَرَّم', 'انفجاران', 'القبّة', 'الرُّكام', 'الذهب', 'ذهب', 'سورةِ', 'الفتح', 'ثُرَيّا', 'ثَرى', 'طاووس']),
}
for v in LABELS.values(): v['ask'], v['ask4'] = v['ask_end'], v['ask']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect (-28dB d=.12): hookFall = 'dust' word (line 0), boom = after the '…' (line 2), rise = start of 'years' (line 3),
           # gold = after the '…' (line 3), band = start of line 4, ask = 'which day?', twist = after the '…' (line 4), star = after the '…' (line 5)
    'ur': dict(hookFall=2.85, boom=4.37, rise=2.36, gold=5.36, band=.3, ask=4.53, twist=6.01, star=2.84),
    'ar': dict(hookFall=3.3, boom=3.62, rise=1.48, gold=4.92, band=.25, ask=5.31, twist=7.18, star=2.14),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on '23 Muharram!')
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
