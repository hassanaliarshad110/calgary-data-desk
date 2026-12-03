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
    'ur': dict(baghdad='بغداد', hook1='ایک ہزار سال پہلے · بغداد کا ایک گھر', hook2='مختلف مسالک کے علما · علمی مجلسیں اور مناظرے',
               title1='شیخ مفید: بغداد کا استاد', title2='استاد کا بیٹا، جو علما کا استاد بنا',
               fullName='محمد بن محمد بن نعمان', mufid='شیخ مفید', ukbara='عکبرا',
               d336='تین سو چھتیس، یا تین سو اڑتیس ہجری', d336Sub='عکبرا میں ولادت · بغداد کے شمال میں ایک قصبہ',
               mualim='ابن المعلم', mualimSub='والد معلم تھے · یعنی استاد کا بیٹا',
               buyid='آلِ بویہ کا بغداد', buyidSub='والد کے ساتھ بغداد آمد',
               teachers=['شیخ صدوق', 'ابن قولویہ', 'ابن جنید'], n56='۵۶', n56Sub='اساتذہ · کتاب اعیان الشیعہ کے مطابق',
               rummani='علی بن عیسیٰ رمانی', rummaniSub='معتزلی عالم · مناظرے میں لاجواب',
               letterSub='رمانی کا خط · مفید، یعنی فائدہ پہنچانے والا',
               shahr='ابن شہر آشوب کی روایت', shahrSub='یہ لقب امامِ زمانہ (ع) نے دیا',
               sessions='ان کے گھر میں علمی مجلسیں · مختلف مسالک کے علما', schools=['معتزلہ', 'زیدیہ', 'اسماعیلیہ'],
               nadim='ہمارے زمانے میں شیعہ متکلمین کی سرداری ان پر ختم ہے', nadimRef='ابن ندیم · کتاب الفہرست',
               exile='بغداد سے تین بار جلاوطنی', exileYears=['۳۹۲ یا ۳۹۳ ہجری', '۳۹۸ ہجری', '۴۰۹ ہجری'],
               ihd='ابن ابی الحدید', ihdSub='شرح نہج البلاغہ · شیخ مفید کا خواب',
               dreamQ='ان دونوں بچوں کو پڑھائیں', dreamRef='خواب میں بی بی فاطمہ (س) · امام حسن و امام حسین (ع) کے ساتھ',
               motherQ='یہ میرے بیٹے ہیں، میں انہیں آپ کے پاس لائی ہوں، تاکہ آپ انہیں فقہ پڑھائیں', motherRef='فاطمہ بنت ناصر · اگلے دن',
               students=['سید مرتضیٰ', 'سید رضی', 'شیخ طوسی', 'نجاشی'],
               n175='۱۷۵', n175Sub='کتابیں · نجاشی کے مطابق', n200='تقریباً ۲۰۰', n200Sub='کتابیں · شیخ طوسی کے مطابق',
               irshad='اماموں کی زندگی', muqnia='فقہ',
               d413='تین رمضان، چار سو تیرہ ہجری', d413Sub='بغداد · شیخ مفید کی وفات',
               n80='تقریباً ۸۰٬۰۰۰', n80Sub='نمازِ جنازہ · سید مرتضیٰ نے پڑھائی',
               tusiQ='دوست اور مخالف، سب روئے', tusiRef='شیخ طوسی · الفہرست',
               kaz='کاظمین', kazSub='پہلے گھر میں دفن · پھر دونوں اماموں کے قدموں کے قریب، استاد ابن قولویہ کے پاس',
               brand='شیعہ وائس', ask2='آپ نے شیخ مفید کی کون سی کتاب پڑھی ہے؟ کمنٹ میں بتائیں',
               next='کل: مسجد گوہر شاد، مشہد', nextSub='امام رضا (ع) کے روضے کے ساتھ · ملکہ گوہر شاد کی مسجد'),
    'ar': dict(baghdad='بغداد', hook1='قبل ألف عام · بيتٌ في بغداد', hook2='علماءُ من مذاهبَ مختلفة · مجالسُ ومناظرات',
               title1='الشيخ المفيد: معلّمُ بغداد', title2='ابنُ المعلّم الذي صار معلّمَ العلماء',
               fullName='محمّد بن محمّد بن النعمان', mufid='الشيخ المفيد', ukbara='عُكْبَرا',
               d336='سنة ٣٣٦ أو ٣٣٨ هـ', d336Sub='وُلد في عُكْبَرا · بلدة صغيرة شمالَ بغداد',
               mualim='ابن المعلّم', mualimSub='كان أبوه معلّماً',
               buyid='بغدادُ في عهد البويهيّين', buyidSub='انتقل مع أبيه إلى بغداد',
               teachers=['الشيخ الصدوق', 'ابن قولويه', 'ابن الجنيد'], n56='٥٦', n56Sub='شيخاً · بحسب أعيان الشيعة',
               rummani='عليّ بن عيسى الرمّاني', rummaniSub='عالمٌ معتزليّ · أفحمه في المناظرة',
               letterSub='رسالة الرمّاني · لقّبه فيها بالمفيد',
               shahr='يروي ابنُ شهرآشوب', shahrSub='أنّ اللقب منحه إيّاه إمامُ الزمان (ع)',
               sessions='مجالسُ العلم في داره · علماءُ من مذاهبَ مختلفة', schools=['المعتزلة', 'الزيديّة', 'الإسماعيليّة'],
               nadim='', nadimRef='ابن النديم · الفهرست',
               exile='نُفي من بغداد ثلاثَ مرّات', exileYears=['٣٩٢ أو ٣٩٣ هـ', '٣٩٨ هـ', '٤٠٩ هـ'],
               ihd='ابن أبي الحديد', ihdSub='شرح نهج البلاغة · رؤيا الشيخ المفيد',
               dreamQ='علِّمْ هذين الولدين', dreamRef='في المنام: السيّدة فاطمة (ع) · مع الحسن والحسين (ع)',
               motherQ='هذان ولداي، أحضرتُهما إليك لتعلّمَهما الفقه', motherRef='فاطمة بنت الناصر · في الغد',
               students=['السيّد المرتضى', 'الشريف الرضيّ', 'الشيخ الطوسيّ', 'النجاشيّ'],
               n175='١٧٥', n175Sub='كتاباً · بحسب النجاشيّ', n200='نحو ٢٠٠', n200Sub='بحسب الشيخ الطوسيّ',
               irshad='في سيرة الأئمّة', muqnia='في الفقه',
               d413='٣ رمضان ٤١٣ هـ', d413Sub='بغداد · وفاة الشيخ المفيد',
               n80='نحو ٨٠٬٠٠٠', n80Sub='صلّى عليه تلميذُه السيّد المرتضى',
               tusiQ='بكاه الصديقُ والمخالف', tusiRef='الشيخ الطوسيّ · الفهرست',
               kaz='الكاظميّة', kazSub='دُفن أوّلاً في داره · ثمّ عند قدمَي الإمامين، قربَ أستاذه ابن قولويه',
               brand='شيعة فويس', ask2='أيَّ كتابٍ للشيخ المفيد قرأتم؟ اكتبوا في التعليقات',
               next='غداً: مسجد كوهرشاد، مشهد', nextSub='بجوار مرقد الإمام الرضا (ع) · مسجد الملكة كوهرشاد'),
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
