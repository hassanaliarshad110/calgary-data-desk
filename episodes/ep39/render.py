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
    'ur': dict(years='سال · ائمہ اہلِ بیت (ع) کی احادیث جمع کرنے میں', title1='شیخ کلینی: بیس سال، ایک کتاب',
               shaykh='صاحبِ الکافی', name='محمد بن یعقوب کلینی', ray='رے', kulayn='کلین', born='رے کے قریب ایک گاؤں · ایران',
               fifty='تقریباً پچاس اساتذہ سے حدیث سیکھی', ali='علی بن ابراہیم قمی', aliSub='سب سے اہم استاد · قم کے عالم',
               baghdad='بغداد', babKufa='بغداد · باب الکوفہ کے قریب', ghayba='غیبتِ صغریٰ', deputies='امامِ زمانہ (ع) کے چار نائبین کا دور',
               pq='ایک ایسی کتاب جو کافی ہو', pqRef='مقدمۂ الکافی · ایک ساتھی کی خواہش', najashi='نجاشی کے مطابق · بیس سال میں مکمل',
               kafiSub='محمد بن یعقوب کلینی', count='۱۶٬۰۰۰+', hadith='سولہ ہزار سے زیادہ احادیث · تین حصے',
               usul='عقائد اور اخلاق', furu='احکام', rawda='متفرق روایات',
               four='کتبِ اربعہ · شیعہ حدیث کی چار بنیادی کتابیں', oldest='الکافی ان میں سب سے پرانی ہے',
               mq='شیعہ کی سب سے عظیم اور مفید کتابوں میں سے', mqRef='شیخ مفید · الکافی کے بارے میں', thiqaSub='کلینی کا لقب',
               death='تین سو انتیس ہجری · بغداد', deathSub='نجاشی کے مطابق · باب الکوفہ کے قبرستان میں دفن',
               jami='جامع الاصول · ابنِ اثیر', jamiSub='اہلِ سنت کے عالم کی کتاب', mujaddid='کلینی: مذہبِ امامیہ کے مجدد',
               brand='شیعہ وائس', ask2='کیا آپ نے اصولِ کافی کی کوئی حدیث پڑھی ہے؟ کمنٹ میں لکھیں',
               next='کل: امام رضا (ع) کا روضہ، مشہد', nextSub='سناباد نامی ایک گاؤں، جو مشہد بن گیا'),
    'ar': dict(years='سنة · في جمع أحاديث أئمّة أهل البيت (ع)', title1='الشيخ الكليني: عشرون سنة، وكتابٌ واحد',
               shaykh='صاحب الكافي', name='محمد بن يعقوب الكُلَيني', ray='الرَّيّ', kulayn='كُلَين', born='قريةٌ قربَ الرَّيّ · إيران',
               fifty='تعلّم الحديث على نحو خمسين شيخاً', ali='عليّ بن إبراهيم القمّي', aliSub='أبرز شيوخه · عالمُ قمّ',
               baghdad='بغداد', babKufa='بغداد · قربَ باب الكوفة', ghayba='الغيبة الصغرى', deputies='عصر النوّاب الأربعة للإمام المهديّ (ع)',
               pq='كتاباً كافياً', pqRef='مقدّمة الكافي · طلبُ أحد الإخوان', najashi='بحسب النجاشيّ · في عشرين سنة',
               kafiSub='محمد بن يعقوب الكليني', count='+١٦٬٠٠٠', hadith='أكثر من ستّة عشر ألف حديث · في ثلاثة أقسام',
               usul='العقائد والأخلاق', furu='الأحكام', rawda='روايات متفرّقة',
               four='الكتب الأربعة عند الشيعة', oldest='والكافي أقدمها',
               mq='من أجلّ كتب الشيعة وأكثرِها فائدة', mqRef='الشيخ المفيد · عن الكافي', thiqaSub='لقب الكليني',
               death='سنة تسعٍ وعشرين وثلاثمئة · بغداد', deathSub='بحسب النجاشيّ · دُفن في مقبرة باب الكوفة',
               jami='جامع الأصول · ابن الأثير', jamiSub='من علماء أهل السنّة', mujaddid='الكليني: مجدّد مذهب الإماميّة',
               brand='شيعة فويس', ask2='هل قرأتم حديثاً من أصول الكافي؟ اكتبوا في التعليقات',
               next='غداً: حرم الإمام الرضا (ع) في مشهد', nextSub='قريةٌ اسمها سناباد، صارت مشهد'),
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
