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
    'ur': dict(hook1='ہر سال ایک عید…', hook2='مگر کس دن کی؟', hookSub='سید ابنِ طاؤس · حلہ',
               place1='شہر حلہ · ۵۸۹ ہجری', hasan='امام حسن (ع)', husayn='امام حسین (ع)', hasabayn='ذو الحسبین',
               place2='بغداد · خلیفہ مستنصر کا دربار', vizier='وزارت کی پیشکش', no='انکار!', toHilla='بغداد سے حلہ',
               place3='کربلا', iqbal='اقبال الاعمال', months='سال بھر کے اعمال · مہینہ بہ مہینہ', mafatih='مفاتیح الجنان',
               father='باپ: سید ابنِ طاؤس', son='بیٹا: محمد', twist='بلوغ کا دن!', eid='«عید کی طرح منانا»',
               dinar='دینار', perYear='عمر کے ہر سال کے دس · زندہ رہا تو', src4='ابنِ طاؤس · کشف المحجہ',
               endChip='سید ابنِ طاؤس · ۶۶۴ ہجری',
               ask_end='کیا آپ کا جشنِ تکلیف ہوا تھا؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: مسجد حنانہ، نجف',
               gold=['عید', 'حلہ', 'طاؤس', 'حسن', 'حسین', 'وزارت', 'انکار', 'بغداد', 'کربلا', 'اقبال', 'مہینہ', 'مفاتیح', 'بالغ', 'ڈیڑھ', 'دینار', 'صدقہ', 'تکلیف', 'حنانہ']),
    'ar': dict(hook1='عيدٌ كلَّ عام…', hook2='لأيِّ يوم؟', hookSub='السيّد ابن طاووس · الحلّة',
               place1='الحِلّة · سنة ٥٨٩ هـ', hasan='الإمام الحسن (ع)', husayn='الإمام الحسين (ع)', hasabayn='ذو الحَسَبَين',
               place2='بغداد · بلاط الخليفة المستنصر', vizier='عرضُ الوزارة', no='رَفَض!', toHilla='من بغداد إلى الحلّة',
               place3='كربلاء', iqbal='الإقبال بالأعمال الحسنة', months='أعمال السنة · شهراً شهراً', mafatih='مفاتيح الجنان',
               father='الأب: السيّد ابن طاووس', son='الابن: محمّد', twist='يومُ البلوغ!', eid='«اجعله عيداً»',
               dinar='ديناراً', perYear='عشرةٌ عن كلّ سنةٍ من عمره · إن بقي حيّاً', src4='ابن طاووس · كشف المحجّة',
               endChip='السيّد ابن طاووس · ت ٦٦٤ هـ',
               ask_end='متى كان يومُ تكليفك؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: مسجد الحنّانة، النجف',
               gold=['عيداً', 'الحِلّة', 'طاووس', 'حَسَنيٌّ', 'حُسَينيّ', 'الوزارة', 'فرفض', 'بغداد', 'كربلاءَ', 'الإقبال', 'شهراً', 'مفاتيحِ', 'بلوغِ', 'وخمسين', 'ديناراً', 'عشرةً', 'تكليفِك', 'الحَنّانة']),
}
for v in LABELS.values(): v['ask'] = v['ask_end']
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured with silencedetect (-28dB d=.12): no = after the '…' (line 2), iq = 'Iqbal' (line 3), maf = 'Mafatih' (line 3),
           # tw = after the first '…' (line 4: 'the day of maturity!'), coins = 'ten dinars…' (line 4)
    'ur': dict(no=2.4, iq=.85, maf=5.0, tw=1.35, coins=6.43),
    'ar': dict(no=2.79, iq=1.2, maf=5.3, tw=.3, coins=5.63),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['tw'])   # twist4 -> mix.py cue (riser + impact on 'the day of maturity!')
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
