"""Render a Shia Voice episode.
usage: python3 render.py <lang> <audio_dir> preview <scene>:<t> [...]
       python3 render.py <lang> <audio_dir> full [scene ids]
"""
import json, sys, os, re, base64, subprocess, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent.resolve()
lang, adir, mode = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3]
lines = json.load(open(HERE / 'lines.json'))[lang]['lines']
info = json.load(open(adir / 'sv_info.json'))
durs = info[lang]['durs'] if lang in info else info['durs']

LEAD, GAP, HOLD = 0.8, 0.5, 3.0
REPL = {
    'ur': [('، سلام اللہ علیہا،', ' (س)،'), ('علیہما السلام', '(ع)'), ('علیہم السلام', '(ع)'), ('علیہ السلام', '(ع)'), ('سلام اللہ علیہا', '(س)')],
    'ar': [('عليهما السلام', '(ع)'), ('عليهم السلام', '(ع)'), ('عليها السلام', '(ع)'), ('عليه السلام', '(ع)')],
}
caps = []
for l in lines:
    l = re.sub(r'\[\[[^|\]]+\|[^|\]]+\|(.+?)\]\]', r'\1', l)  # dialogue markup -> words
    for a, b in REPL[lang]: l = l.replace(a, b)
    caps.append(l)
LABELS = {
    'ur': dict(title1='ولادت بی بی فاطمہ زہرا (س)', title2='بیس جمادی الثانی · مبارک ہو',
               kafi='الکافی · شیخ کلینی', kafiSub='اور دوسری شیعہ کتابیں',
               date='بیس جمادی الثانی', dateSub='بعثت کا پانچواں سال · مکہ',
               house='بی بی خدیجہ (س) کا گھر',
               bitha='بعثت', yShia='بعثت کا پانچواں سال', yShiaSub='الکافی · مشہور شیعہ قول',
               yMufid='بعثت کا دوسرا سال', yMufidSub='شیخ مفید',
               ySunni='بعثت سے پانچ سال پہلے', ySunniSub='اہلِ سنت کا مشہور قول · ابنِ سعد، بلاذری',
               occasion='مشہور روایت · بیٹے کی وفات کے بعد', abtarSub='عاص بن وائل کا طعنہ: جس کی نسل نہ ہو',
               shiaView='شیعہ مفسرین کے نزدیک', shiaViewSub='بی بی فاطمہ (س) سے کثیر اولاد',
               raziMeaning='کوثر: وہ نسل جو ہمیشہ رہے گی',
               raziQ='اہلِ بیت میں سے کتنے ہی قتل کیے گئے، پھر بھی دنیا ان سے بھری ہوئی ہے', raziRef='فخر الدین رازی · تفسیرِ کبیر',
               fatima='بی بی فاطمہ (س)', c1='امام حسن (ع)', c2='امام حسین (ع)', c3='بی بی زینب (س)', c4='بی بی ام کلثوم (س)',
               imamat='امامت بھی اسی نسل میں رہی', ummSub='اماموں کی ماں',
               dawud='سنن ابی داؤد', dawudSub='امّ المومنین عائشہ کی روایت',
               acts=['کھڑے ہو جاتے', 'ہاتھ تھامتے', 'چومتے', 'اپنی جگہ بٹھاتے'], same='اور وہ بھی یہی کرتیں',
               iran='ایران · بیس جمادی الثانی', days='یومِ خواتین · یومِ مادر', gifts='ماؤں، بیویوں اور بہنوں کو تحفے',
               brand='شیعہ وائس', ask2='آج کے دن آپ اپنی ماں یا بیٹی کے لیے کیا کریں گے؟ کمنٹ میں لکھیں',
               next='کل: بی بی فاطمہ، ایک بیٹی کے روپ میں', nextSub='جب بابا تکلیف میں گھر آتے، تو ننھی فاطمہ کیا کرتیں؟'),
    'ar': dict(title1='مولدُ فاطمةَ الزهراء (ع)', title2='العشرون من جمادى الآخرة · مباركٌ لكم',
               kafi='الكافي · الشيخ الكليني', kafiSub='وغيرُه من كتب الشيعة',
               date='العشرون من جمادى الآخرة', dateSub='السنة الخامسة بعد البعثة · مكّة',
               house='بيتُ السيّدة خديجة (ع)',
               bitha='البعثة', yShia='السنة الخامسة بعد البعثة', yShiaSub='الكافي · المشهور عند الشيعة',
               yMufid='السنة الثانية بعد البعثة', yMufidSub='الشيخ المفيد',
               ySunni='خمس سنوات قبل البعثة', ySunniSub='المشهور عند أهل السنّة · ابن سعد، البلاذري',
               occasion='في المشهور · بعد وفاة ابنٍ له ﷺ', abtarSub='وصفه العاصُ بنُ وائل: لا عقبَ له',
               shiaView='عند مفسّري الشيعة', shiaViewSub='ذرّيّةٌ كثيرةٌ من فاطمة (ع)',
               raziMeaning='الكوثر: ذرّيّتُه ﷺ الباقية',
               raziQ='كم قُتل من أهل البيت، ثمّ العالَمُ ممتلئٌ منهم', raziRef='الفخر الرازي · التفسير الكبير',
               fatima='فاطمة (ع)', c1='الإمام الحسن (ع)', c2='الإمام الحسين (ع)', c3='زينب (ع)', c4='أمّ كلثوم (ع)',
               imamat='ومن هذه الذرّيّة كانت الإمامة', ummSub='من كُناها',
               dawud='سنن أبي داود', dawudSub='عن أمّ المؤمنين عائشة',
               acts=['قام إليها', 'فأخذ بيدها', 'وقبّلها', 'وأجلسها في مجلسه'], same='وكانت تفعل مثل ذلك',
               iran='إيران · العشرون من جمادى الآخرة', days='يومُ المرأة · عيدُ الأمّ', gifts='هدايا للأمّهات والزوجات والأخوات',
               brand='شيعة فويس', ask2='ماذا ستفعلون اليوم لأمّهاتكم أو بناتكم؟ اكتبوا في التعليقات',
               next='غداً: فاطمةُ الابنة', nextSub='حين كان أبوها يعود إلى البيت متألّماً، فماذا كانت تفعل الصغيرة؟'),
}
scenes = []
for i, d in enumerate(durs):
    dur = (LEAD if i == 0 else 0) + d + GAP + (HOLD if i == len(durs) - 1 else 0)
    scenes.append(dict(dur=round(dur, 3)))
CFG = dict(lang=lang, caps=caps, durs=durs, lead=LEAD, scenes=scenes, labels=LABELS[lang])
OUT = HERE / f'out_{lang}'; OUT.mkdir(exist_ok=True)
json.dump(CFG, open(OUT / 'cfg.json', 'w'), ensure_ascii=False, indent=1)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    pg.goto((HERE / 'page.html').as_uri())
    ok = pg.evaluate('cfg => window.setup(cfg)', CFG)
    print('fonts ok', ok)
    if mode == 'preview':
        for spec in sys.argv[4:]:
            si, t = spec.split(':'); si = int(si); t = float(t)
            data = pg.evaluate('([s,t]) => window.frame(s,t,.9)', [si, t])
            fn = OUT / f'prev_{si}_{t:.1f}.jpg'; fn.write_bytes(base64.b64decode(data.split(',', 1)[1])); print(fn)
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
            if ff.wait() == 0: os.replace(tmp, final); print('scene', si, n, 'frames')
            else: print('FAILED scene', si)
    b.close()
