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
    'ur': dict(hook1='منگول بادشاہ کا دربار…', hook2='اور سجدہ نہیں کیا!', hookSub='علامہ حلی · آٹھویں صدی ہجری',
               king='اولجایتو · منگول ایلخان', rows='سنی علما جمع', invite='علامہ حلی کو بھی بلایا گیا',
               allama='علامہ حلی · حلہ میں پیدا ہوئے، ۶۴۸ ھ', allamaShort='علامہ حلی',
               salam='«السلام علیکم!»', beside='بادشاہ کے برابر!',
               ask3='سجدہ کیوں نہیں؟', madina='اللہ کے نبی ﷺ', kings='بادشاہوں کے بادشاہ… پھر بھی صرف سلام', sajda='سجدہ صرف اللہ کو!',
               debate='پھر مناظرہ…', twist='بادشاہ شیعہ ہو گیا!', riwayat='مشہور روایت · علامہ مجلسی (ریحانۃ الادب)',
               coinsBig='سکوں پر اماموں کے نام', coins='۷۰۹ ھ · سکے اور خطبہ اماموں کے نام',
               endChip='علامہ حلی · ۶۴۸–۷۲۶ ھ · روضۂ امام علی (ع)، نجف میں دفن', ayat='پہلے عالم جنہیں «آیت اللہ» کہا گیا',
               ask='آپ ان کی جگہ ہوتے تو؟', comment='کمنٹ کریں', follow='فالو کریں · شیعہ وائس', next='کل: نجف میں امام علی (ع) کا پہلا روضہ',
               gold=['منگول', 'سجدہ', 'اولجایتو', 'علامہ', 'سلام', 'برابر', 'بادشاہوں', 'اللہ', 'مناظرہ', 'شیعہ', 'سکوں', 'اماموں', 'نجف']),
    'ar': dict(hook1='بلاطُ ملكٍ مغوليّ…', hook2='وعالِمٌ لم يسجُد!', hookSub='العلّامة الحلّي · القرن الثامن الهجري',
               king='أولجايتو · الإيلخان المغولي', rows='علماء السُّنّة', invite='ودعا العلّامةَ الحلّي',
               allama='العلّامة الحلّي · وُلد في الحِلّة ٦٤٨ هـ', allamaShort='العلّامة الحلّي',
               salam='«السلامُ عليكم!»', beside='إلى جانبِ الملك!',
               ask3='لِمَ لم تسجُد؟', madina='رسول الله ﷺ', kings='ملكُ الملوك… ويُسلَّم عليه', sajda='السجودُ لله وحدَه!',
               debate='ثمّ المناظرة…', twist='صارَ الملكُ شيعيًّا!', riwayat='الرواية المشهورة · العلّامة المجلسي (ريحانة الأدب)',
               coinsBig='النقودُ بأسماءِ الأئمّة', coins='٧٠٩ هـ · السكّة والخطبة بأسماء الأئمّة',
               endChip='العلّامة الحلّي · ٦٤٨–٧٢٦ هـ · مدفون في حرم الإمام علي (ع)، النجف', ayat='أوّلُ عالِمٍ لُقِّب بـ«آية الله»',
               ask='لو كنتَ مكانَه؟', comment='اكتبوا تعليقاً', follow='تابعوا شيعة فويس', next='غداً: أوّل بناء على قبر الإمام علي (ع)',
               gold=['مغوليّ', 'يسجُد', 'أولجايتو', 'العلّامة', 'فسلّمَ', 'جانبِه', 'الملوك', 'لله', 'المُناظرة', 'شيعيًّا', 'النقودُ', 'الأئمّة', 'عليّ']),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d - TRIM + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
BEATS = {  # measured (sv_info segments + silencedetect): call = start of "Allama al-Hilli" (line 1); salam = "greeted", sit = "and sat beside him" (line 2);
           # ans = start of the Allama's answer, sajda = "prostration is for Allah alone" (line 3); twist = "the king himself became Shia", coin = "coins" (line 4)
    'ur': dict(call=2.86, salam=1.25, sit=3.27, ans=3.67, sajda=8.65, twist=4.6, coin=6.97),
    'ar': dict(call=2.7, salam=1.63, sit=3.83, ans=3.11, sajda=7.77, twist=5.3, coin=7.81),
}
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang], beats=BEATS[lang], twist4=BEATS[lang]['twist'])   # twist4 -> mix.py cue (riser + impact on 'the king became Shia')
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
