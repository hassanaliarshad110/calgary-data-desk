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

LEAD, GAP, HOLD = 0.15, 0.3, 1.6   # v2: hook spoken at once; short gaps; end chips ride the last scene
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
    'ur': dict(hook1='اہلِ بیت سے جڑی', hook2='کون سی قبریں؟', hookSub='دمشق · ایک پرانا قبرستان',
               gate='باب الصغیر', gateSub='یعنی: چھوٹا دروازہ · پرانا دمشق',
               fizza='حضرت فضہ', fizzaSub='بی بی فاطمہ (س) کی کنیز · روایت کے مطابق',
               route='کربلا ← کوفہ ← دمشق', captive='اہلِ حرم · قید میں',
               near='اسی دروازے کے پاس…', n16='16', heads='کربلا کے سولہ شہیدوں کے سر', trad='روایت · ضریح میں سولہ عمامے، ان کی علامت',
               amin='سید محسن امین کے مطابق · ایک کتبہ', names=['حضرت عباس (ع)', 'علی اکبر (ع)', 'حبیب ابنِ مظاہر'], illus='علامتی تصویر',
               ask='کیا آپ نے باب الصغیر کی زیارت کی ہے؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: جنت البقیع · ایک قبرستان، چار امام',
               gold=['دمشق', 'قبرستان', 'اہلِ', 'باب', 'چھوٹا', 'فضہ', 'فاطمہ', 'کربلا', 'دمشق', 'سولہ', 'سر', 'کتبے', 'عباس', 'اکبر', 'حبیب', 'امام'],
               twistWord=['سولہ']),
    'ar': dict(hook1='أيُّ قبورٍ لأهلِ البيت', hook2='وأنصارِهم هنا؟', hookSub='دمشق · مقبرة قديمة',
               gate='الباب الصغير', gateSub='من أبواب دمشق القديمة',
               fizza='فِضّة', fizzaSub='خادمة الزهراء (ع) · كما يُروى',
               route='كربلاء ← الكوفة ← دمشق', captive='سبايا آل الحسين (ع)',
               near='قربَ هذا الباب…', n16='16', heads='رؤوس ستة عشر شهيداً من كربلاء', trad='يُقال · في الضريح ستّ عشرة عمامة رمزاً لها',
               amin='السيد محسن الأمين · نقش', names=['العباس (ع)', 'علي الأكبر (ع)', 'حبيب بن مظاهر'], illus='صورة تمثيلية',
               ask='هل زرتم مقبرة الباب الصغير؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: البقيع · أربعة أئمة في مقبرة واحدة',
               gold=['دمشق', 'أهلِ', 'الباب', 'فِضّة', 'الزهراء', 'كربلاء', 'سبايا', 'رؤوسُ', 'ستةَ', 'نقشاً', 'العباسُ', 'الأكبر', 'حبيبُ', 'أئمةٍ'],
               twistWord=['ستةَ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
TWIST_AT = {'ur': 3.75, 'ar': 4.05}    # scene 4: "sixteen" (after the '…' pause) — cut inside, "16" + impact (silencedetect on <lang>_4.wav)
STONE_AT = {'ur': 6.52, 'ar': 6.86}    # scene 4: "Sayyid Muhsin al-Amin" — camera drops to the inscribed stone
NAMES_AT = {'ur': [10.27, 10.62, 11.2], 'ar': [9.78, 10.98, 12.38]}  # scene 4: the three names
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], twistAt=TWIST_AT.get(lang), stoneAt=STONE_AT.get(lang), namesAt=NAMES_AT.get(lang))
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
    CFG['twist4'] = res.get('twist4'); json.dump(CFG, open(OUT / 'cfg.json', 'w'), ensure_ascii=False, indent=1)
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
