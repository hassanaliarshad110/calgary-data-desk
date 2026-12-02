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
    'ur': dict(books='کتابیں · ایک ہی عالم کے قلم سے', title1='شیخ صدوق: امام کی دعا سے پیدائش',
               father='قم کے بڑے عالم', fatherName='علی بن بابویہ', wish='انہیں بیٹے کی آرزو تھی',
               qom='قم', baghdad='بغداد', ruh='حسین بن روح', ruhSub='امامِ زمانہ (ع) کے نائب · دعا کی درخواست',
               reply='ہم نے تمہارے لیے اللہ سے دعا کی ہے، تمہیں ایک بابرکت بیٹا عطا ہوگا', replyRef='کمال الدین · امام کا جواب',
               born='محمد بن علی بن بابویہ', bornSub='قم · تین سو پانچ ہجری کے بعد', pride='وہ فخر سے کہتے تھے: میں امام کی دعا سے پیدا ہوا',
               rey='رے', rukn='رکن الدولہ نے رے بلایا', mashhad='مشہد', kufa='کوفہ', mecca='مکہ', balkh='بلخ', samarqand='سمرقند',
               hadith='ہر شہر میں اساتذہ سے حدیث سنی', nishapur='نیشاپور', confused='لوگ غیبتِ امامِ زمانہ (ع) کے بارے میں الجھن میں تھے',
               kamalSub='غیبت پر ابتدائی کتابوں میں سے ایک', birthStory='اسی کتاب میں اپنی پیدائش کا قصہ بھی لکھا',
               ilaq='بلخ کا علاقہ · ایلاق', host='میزبان نے فقہ کی ایک جامع کتاب کی خواہش کی', faqihSub='اُس شخص کے لیے جس کے پاس کوئی فقیہ نہ ہو',
               four='کتبِ اربعہ · شیعہ حدیث کی چار بنیادی کتابیں', tusi='شیخ طوسی کے مطابق · تقریباً تین سو کتابیں',
               mufid='شیخ مفید', mufidSub='آپ کے شاگرد', saduqSub='یعنی بہت سچا',
               death='تین سو اکیاسی ہجری · رے', deathSub='ستر سال سے زیادہ عمر · حضرت عبدالعظیم حسنی کے روضے کے قریب دفن',
               rawi='روایت · تقریباً بارہ سو اڑتیس ہجری', found='بارش سے قبر میں دراڑ پڑی · جسم صحیح سالم ملا، ناخنوں پر مہندی کا رنگ',
               qajar='فتح علی شاہ قاجار نے مقبرہ دوبارہ تعمیر کروایا',
               brand='شیعہ وائس', ask2='آپ نے شیخ صدوق کی کون سی کتاب پڑھی ہے؟ کمنٹ میں لکھیں',
               next='کل: حضرت عبدالعظیم حسنی کا روضہ، رے', nextSub='شیخ صدوق کے پڑوس میں'),
    'ar': dict(books='كتاباً · بقلمِ عالمٍ واحد', title1='الشيخ الصدوق: وُلد بدعاء الإمام',
               father='من كبار علماء قمّ', fatherName='عليّ بن بابويه', wish='كان يتمنّى ولداً',
               qom='قمّ', baghdad='بغداد', ruh='الحسين بن روح', ruhSub='نائبُ إمام الزمان (ع) · طلبُ الدعاء',
               reply='قد دعونا اللهَ لك، وستُرزق ولداً ذكراً مباركاً', replyRef='كمال الدين · جوابُ الإمام',
               born='محمد بن عليّ بن بابويه', bornSub='قمّ · بعد سنة ثلاثمئة وخمس', pride='وكان يفتخر بأنّه وُلد بدعاء الإمام',
               rey='الرَّيّ', rukn='ركن الدولة دعاه إلى الرَّيّ', mashhad='مشهد', kufa='الكوفة', mecca='مكّة', balkh='بلخ', samarqand='سمرقند',
               hadith='يسمع الحديثَ من شيوخ كلّ بلد', nishapur='نيسابور', confused='الناس في حَيرةٍ من غيبة الإمام المهديّ (ع)',
               kamalSub='من أوائل الكتب في الغيبة', birthStory='وفيه روى قصّةَ ولادته',
               ilaq='إيلاق · قربَ بلخ', host='طلب منه مضيفُه كتاباً جامعاً في الفقه', faqihSub='لمن ليس عنده فقيه',
               four='الكتب الأربعة عند الشيعة', tusi='بحسب الشيخ الطوسيّ · نحوُ ثلاثمئة كتاب',
               mufid='الشيخ المفيد', mufidSub='من تلاميذه', saduqSub='لقبُه',
               death='سنة إحدى وثمانين وثلاثمئة · الرَّيّ', deathSub='جاوز السبعين · دُفن قربَ مرقد السيّد عبد العظيم الحسنيّ',
               rawi='يُروى · نحوَ سنة ١٢٣٨ هـ', found='تصدّع قبرُه من المطر · فوُجد جسدُه سليماً، وأثرُ الخضاب على أظافره',
               qajar='فتح علي شاه القاجاريّ أعاد بناءَ مرقده',
               brand='شيعة فويس', ask2='أيَّ كتابٍ للشيخ الصدوق قرأتم؟ اكتبوا في التعليقات',
               next='غداً: مرقد السيّد عبد العظيم الحسنيّ، الرَّيّ', nextSub='جارُ الشيخ الصدوق'),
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
