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
    'ur': dict(rey='رے', hook1='رے میں ایک قبر کی زیارت', hook2='جیسے کربلا میں امام حسین (ع) کی زیارت',
               title1='حضرت عبدالعظیم حسنی کا روضہ، رے', title2='جس کی زیارت کو کربلا کی زیارت جیسا کہا گیا',
               d173='ایک سو تہتر ہجری', d173Sub='غالباً مدینہ میں ولادت · نسب امام حسن مجتبیٰ (ع) تک',
               narrated='امام جواد (ع) اور امام ہادی (ع) سے روایت', tawhid='کتاب التوحید', tawhidSub='شیخ صدوق · عقیدہ امام ہادی (ع) کے سامنے',
               marhaba='مرحبا اے ابوالقاسم، تم واقعی ہمارے ولی ہو',
               din='اے ابوالقاسم، خدا کی قسم، یہی اللہ کا وہ دین ہے جسے اس نے اپنے بندوں کے لیے پسند کیا ہے، اس پر ثابت قدم رہو',
               hadiRef='امام ہادی (ع) · کتاب التوحید، شیخ صدوق',
               salam='اپنے سوال عبدالعظیم حسنی سے پوچھو، اور انہیں میرا سلام کہو', salamRef='روایت · امام ہادی (ع)',
               samarra='سامرا', cellar='ایک شیعہ کے گھر کا تہہ خانہ', fast='دن کو روزہ · رات کو عبادت',
               kazimSon='امام موسیٰ کاظم (ع) کے ایک بیٹے کی قبر',
               d252='دو سو باون ہجری', d252Sub='رے میں بیماری کے بعد وفات',
               ruqaRef='غسل کے وقت لباس میں ملنے والا کاغذ',
               funeral='رے کے شیعوں نے بڑی شان سے جنازہ اٹھایا، اور قبر پر روضہ بنایا', karbala='کربلا',
               thawab='ثواب الاعمال', thawabSub='شیخ صدوق · امام ہادی (ع) سے روایت',
               karbalaQ='اگر تم اپنے پاس عبدالعظیم کی قبر کی زیارت کرو، تو ایسا ہے جیسے کربلا میں امام حسین (ع) کی زیارت کی',
               c3='تیسری صدی ہجری کا دوسرا حصہ', c3Sub='علوی حکمران محمد بن زید داعی · روضے کی مرمت',
               buyid='آلِ بویہ کا دور', gate='روضے کا شمالی دروازہ',
               c5='پانچویں صدی ہجری کا آخر', c5Sub='سلجوقی وزیر مجد الملک · قبر پر مقبرہ',
               safavid='صفوی دور · شاہ طہماسپ', courts='بڑی مرمت · صحن اور ایوان',
               d1270='بارہ سو ستر ہجری', d1270Sub='ناصر الدین شاہ قاجار · گنبد پر سونا',
               mirror='اندر کی دیواریں · آئینہ کاری',
               hamzeh='امام زادہ حمزہ سے منسوب مزار · امام رضا (ع) کے بھائی', tahir='امام زادہ طاہر · امام سجاد (ع) کی نسل سے',
               brand='شیعہ وائس', ask2='کیا آپ نے شاہ عبدالعظیم کی زیارت کی ہے؟ کمنٹ میں بتائیں',
               next='کل: سید مرتضیٰ علم الہدیٰ', nextSub='سید رضی کے بھائی · بغداد کے بڑے عالم'),
    'ar': dict(rey='الرَّيّ', hook1='زيارةُ قبرٍ في الرَّيّ', hook2='كزيارة الإمام الحسين (ع) في كربلاء',
               title1='مرقد السيّد عبد العظيم الحسنيّ، الريّ', title2='قبرٌ شُبّهت زيارتُه بزيارة كربلاء',
               d173='سنة ١٧٣ هـ', d173Sub='وُلد في المدينة على الأرجح · نسبُه إلى الإمام الحسن المجتبى (ع)',
               narrated='روى عن الإمامين الجواد والهادي (ع)', tawhid='كتاب التوحيد', tawhidSub='الشيخ الصدوق · عرضُ الدين على الإمام الهادي (ع)',
               marhaba='', din='', hadiRef='الإمام الهادي (ع) · التوحيد للشيخ الصدوق',
               salam='اسألوا عبدَ العظيم الحسنيّ، وأقرِئوه منّي السلام', salamRef='يُروى · عن الإمام الهادي (ع)',
               samarra='سامرّاء', cellar='سردابٌ في دار رجلٍ من الشيعة', fast='يصوم نهارَه · ويقوم ليلَه',
               kazimSon='قبرٌ لأحد أبناء الإمام موسى الكاظم (ع)',
               d252='سنة ٢٥٢ هـ', d252Sub='مرض وتوفّي في الريّ',
               ruqaRef='رُقعةٌ وُجدت في ثيابه عند تغسيله',
               funeral='شيّعه شيعةُ الريّ تشييعاً عظيماً، وبنوا على قبره مرقداً', karbala='كربلاء',
               thawab='ثواب الأعمال', thawabSub='الشيخ الصدوق · عن الإمام الهادي (ع)',
               karbalaQ='لو زرتَ قبرَ عبد العظيم عندكم، لكنتَ كمن زار الحسين (ع) في كربلاء',
               c3='النصف الثاني من القرن الثالث الهجريّ', c3Sub='الحاكم العلويّ محمّد بن زيد الداعي · تجديد المرقد',
               buyid='عهد البويهيّين', gate='البوّابة الشماليّة',
               c5='أواخر القرن الخامس الهجريّ', c5Sub='الوزير السلجوقيّ مجد الملك · مقبرةٌ على القبر',
               safavid='العهد الصفويّ · الشاه طهماسب', courts='ترميمٌ كبير · الصحون والأواوين',
               d1270='سنة ١٢٧٠ هـ', d1270Sub='ناصر الدين شاه القاجاريّ · تذهيب القبّة',
               mirror='الجدران من الداخل · أعمال المرايا',
               hamzeh='مرقدٌ يُنسب إلى الإمامزاده حمزة · أخي الإمام الرضا (ع)', tahir='الإمامزاده طاهر · من ذرّية الإمام السجّاد (ع)',
               brand='شيعة فويس', ask2='هل زرتم مرقدَ السيّد عبد العظيم الحسنيّ؟ اكتبوا في التعليقات',
               next='غداً: السيّد المرتضى علم الهدى', nextSub='أخو الشريف الرضيّ · من كبار علماء بغداد'),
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
