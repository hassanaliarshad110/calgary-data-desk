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
    'ur': dict(meaning='مشہد · یعنی شہادت کی جگہ', title1='امام رضا (ع) کا روضہ، مشہد', title2='سناباد سے مشہد تک',
               madinah='مدینہ', khurasan='خراسان', uyun='عیون اخبار الرضا', uyunSub='شیخ صدوق · امام علی (ع) سے روایت',
               bada='میرے جسم کا ایک حصہ خراسان کی زمین میں دفن ہوگا۔ جو غمزدہ اس کی زیارت کرے، اللہ اس کا غم دور کرے گا، اور جو گناہگار زیارت کرے، اللہ اس کے گناہ بخش دے گا',
               badaRef='اللہ کے نبی ﷺ · عیون اخبار الرضا',
               sanabad='سناباد · طوس کے قریب', humayd='حمید بن قحطبہ کا باغ اور محل', humaydSub='سناباد کا قلعہ نما محل اور باغ',
               harun='ہارون الرشید یہاں دفن ہوا', harunSub='ایک سو ترانوے ہجری · بقعۂ ہارونیہ',
               hakadha='میں اور وہ، یوں دفن ہوں گے', hakadhaRef='روایت · عیون اخبار الرضا',
               d203='دو سو تین ہجری', d203Sub='شیعہ روایات: مامون نے زہر دیا · مامون کے حکم سے ہارون کے پہلو میں دفن',
               place='امام رضا (ع) کی شہادت کی جگہ',
               c3='تیسری صدی ہجری کے آخری برس', alawi='علوی اور سادات قبر کے قریب آ بسے',
               d383='تین سو تراسی ہجری', d383Sub='غزنوی حکمران سبکتگین نے مشہد کو اجاڑ دیا · زائرین کو روک دیا',
               d400='چار سو ہجری', d400Sub='محمود غزنوی نے روضے کی تعمیر پھر شروع کروائی',
               seljuk='سلجوقی دور · سلطان سنجر', sanjar='روضے کی مرمت · ایک نیا گنبد',
               d617='چھ سو سترہ ہجری', d617Sub='منگولوں نے خراسان کو لوٹ لیا', ilkhan='ایلخانی دور · بڑے پیمانے پر تعمیرِ نو',
               battuta='قبر پر ایک عظیم اور خوبصورت گنبد ہے، اور دیواریں رنگین ٹائلوں سے سجی ہیں', battutaRef='ابنِ بطوطہ کا بیان',
               safavid='صفوی دور · گنبد پر سونا چڑھایا گیا', isfahan='اصفہان', mashhad='مشہد', days='دن پیدل · سولہ سو ایک عیسوی',
               abbas='شاہ عباس · اصفہان سے مشہد تک پیدل', nader='نادر شاہ · میناروں پر سونا',
               area='۱۲ لاکھ م²', areaSub='تقریباً بارہ لاکھ مربع میٹر · دنیا کی سب سے بڑی مساجد میں',
               visitors='۳ کروڑ', visitorsSub='ہر سال تقریباً تین کروڑ زائرین', cityName='شہرِ امام رضا (ع)',
               brand='شیعہ وائس', ask2='کیا آپ نے امام رضا (ع) کی زیارت کی ہے؟ اپنی یاد کمنٹ میں لکھیں',
               next='کل: شیخ مفید، بغداد کے استاد', nextSub='شیخ صدوق کے شاگرد'),
    'ar': dict(meaning='مَشهَد · أي مكانُ الشهادة', title1='مرقد الإمام الرضا (ع)، مشهد', title2='من سناباد إلى مشهد',
               madinah='المدينة', khurasan='خراسان', uyun='عيون أخبار الرضا', uyunSub='الشيخ الصدوق · عن الإمام عليّ (ع)',
               bada='', badaRef='رسول الله ﷺ · عيون أخبار الرضا',
               sanabad='سناباد · قربَ طوس', humayd='دارُ حُمَيد بن قَحطَبة الطائيّ وبستانُه', humaydSub='قصرٌ وبستانٌ في سناباد',
               harun='هنا دُفن هارون الرشيد', harunSub='سنة ١٩٣ هـ · البقعة الهارونيّة',
               hakadha='', hakadhaRef='يُروى · عيون أخبار الرضا',
               d203='سنة ٢٠٣ هـ', d203Sub='الروايات الشيعيّة: سمّه المأمون · دُفن بأمره إلى جانب هارون',
               place='مكانُ شهادة الإمام الرضا (ع)',
               c3='أواخر القرن الثالث الهجريّ', alawi='سكن العلويّون والسادة قربَ القبر',
               d383='سنة ٣٨٣ هـ', d383Sub='خرّب السلطانُ الغزنويّ سُبُكتِكين مشهد · ومنع الزائرين',
               d400='سنة ٤٠٠ هـ', d400Sub='محمود الغزنويّ أعاد إعمارَ الروضة',
               seljuk='العهد السلجوقيّ · السلطان سنجر', sanjar='رُمّم المرقد · وبدأ بناءُ قبّةٍ جديدة',
               d617='سنة ٦١٧ هـ', d617Sub='نهب المغولُ خراسان', ilkhan='العهد الإيلخانيّ · تجديدٌ واسع',
               battuta='قبّةٌ عظيمةٌ أنيقة، وجدرانٌ مزيّنةٌ بالبلاط الملوّن', battutaRef='وصفُ ابن بطّوطة',
               safavid='العهد الصفويّ · ذُهّبت القبّة', isfahan='أصفهان', mashhad='مشهد', days='يوماً مشياً · سنة ١٦٠١م',
               abbas='الشاه عبّاس · من أصفهان إلى مشهد على قدميه', nader='نادر شاه · تذهيبُ المآذن',
               area='١٫٢ مليون م²', areaSub='نحو مليونٍ ومئتي ألف متر مربّع · من أكبر المساجد في العالم',
               visitors='٣٠ مليون', visitorsSub='زائرٍ كلَّ عام تقريباً', cityName='مدينةُ الإمام الرضا (ع)',
               brand='شيعة فويس', ask2='هل زرتم الإمامَ الرضا (ع)؟ اكتبوا ذكرياتكم في التعليقات',
               next='غداً: الشيخ المفيد، معلّمُ بغداد', nextSub='تلميذُ الشيخ الصدوق'),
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
