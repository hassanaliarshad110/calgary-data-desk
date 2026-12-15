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
    'ur': dict(hook1='۷۵۰ سال…', hook2='آج بھی درس میں!', hookSub='شرائع الاسلام · محقق حلی',
               place1='حلہ، عراق · ساتویں صدی ہجری', name='جعفر بن حسن حلی · ۶۰۲–۶۷۶ ھ', title='«المحقق»',
               book='شرائع الاسلام', masail='مسئلے · چار حصے · ۴۰۰ سے زیادہ شاگرد',
               tusi='خواجہ نصیر الدین طوسی', respect='احترام میں درس روک دیا!', cont='«درس جاری رکھیں»',
               place3='عراق والوں کے لیے: نماز میں ذرا بائیں', qibla='قبلہ', left='ذرا بائیں', haram='قبلے سے ہٹنا = حرام', wajib='قبلے کی طرف آنا = واجب', ask3='تو مستحب کیسے؟',
               twist='قبلے سے… قبلے ہی کی طرف!', haramZone='دور والوں کے لیے قبلہ: پورا حرم · بائیں جھکاؤ حرم ہی میں', kaaba='کعبہ',
               silent='طوسی خاموش!', risala='پھر محقق نے اس پر رسالہ لکھ کر طوسی کو بھیجا',
               endChip='محقق حلی · علامہ حلی کے ماموں اور استاد',
               ask='یہ جواب کیسا لگا؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: سامرا کا سنہری گنبد',
               gold=['۷۵۰', 'سات', 'آج', 'حلہ', 'محقق', 'شرائع', 'ہزار', 'طوسی', 'احترام', 'جاری', 'بائیں', 'حرام', 'واجب', 'مستحب', 'قبلے', 'خاموش', 'سامرا']),
    'ar': dict(hook1='عمرُه ٧٥٠ عامًا…', hook2='وما زالَ يُدرَّس!', hookSub='شرائع الإسلام · المحقّق الحلّي',
               place1='الحِلّة، العراق · القرن السابع الهجري', name='جعفر بن الحسن الحلّي · ٦٠٢–٦٧٦ هـ', title='«المحقّق»',
               book='شرائع الإسلام', masail='مسألة · أربعة أقسام · أكثر من ٤٠٠ تلميذ',
               tusi='الخواجة نصير الدين الطوسي', respect='قطعَ الدرسَ إجلالًا له!', cont='«أَتِمَّ الدرس»',
               place3='لأهل العراق: التياسر قليلًا في الصلاة', qibla='القبلة', left='التياسر', haram='من القبلة إلى غيرها = حرام', wajib='من غيرها إليها = واجب', ask3='فكيف يُستحبّ؟',
               twist='منها… إليها!', haramZone='قبلةُ البعيد: الحرم · والتياسر لا يخرج منه', kaaba='الكعبة',
               silent='فسكتَ الطوسي!', risala='ثم كتب المحقّق رسالةً في المسألة وأرسلها إليه',
               endChip='المحقّق الحلّي · خال العلّامة الحلّي وأستاذه',
               ask='أعجبكَ الجواب؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: قبّة سامرّاء الذهبيّة',
               gold=['٧٥٠', 'سبعمئة', 'يُدرَّس', 'الحِلّة', 'المحقِّق', 'شرائع', 'ألف', 'الطُّوسيّ', 'إجلال', 'أَتِمَّ', 'التياسر', 'فحرام', 'فواجب', 'منها', 'إليها', 'فسكت', 'سامرّاء']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured (sv_info segments + silencedetect): book = start of "Shara'i" (line 1); stop = start of "stopped the lesson", cont = Tusi's word (line 2);
           # left = "lean left", obj = start of Tusi's objection, waj = its second half; obj = start of Tusi's objection, ask = "so how recommended" (line 3); rev = start of the answer (the Haram starts to light), twist = the answer's second half ("to the qibla"), silent = "Tusi fell silent" (line 4)
    'ur': dict(book=3.15, stop=3.6, cont=6.02, left=2.3, obj=4.31, waj=6.16, ask=7.95, rev=1.9, twist=3.54, silent=5.33),
    'ar': dict(book=3.83, stop=2.9, cont=5.79, left=2.0, obj=4.7, waj=6.82, ask=7.95, rev=1.85, twist=2.75, silent=4.03),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'to the qibla')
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
