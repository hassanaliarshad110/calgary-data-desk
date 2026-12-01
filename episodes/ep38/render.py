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
    'ur': dict(title1='ننھے حسن (ع) اور وحی کی آیات', title2='بی بی فاطمہ (س) آیات پہلے سے کیسے جانتی تھیں؟',
               date='پندرہ رمضان · تین ہجری', dateSub='مدینہ · امام حسن (ع) کی ولادت',
               seven='زندگی کے پہلے سات سال · اللہ کے نبی ﷺ کی زندگی میں',
               shia='شیعہ روایات کے مطابق', majlis='نانا ﷺ کی مجلس میں وحی سنتے اور یاد کرتے', toMother='پھر گھر آ کر ماں کو سناتے',
               fq='میرا بیٹا حسن مسجد سے آ کر، جو کچھ میرے بابا نے فرمایا، سب مجھے سنا دیتا ہے', fqRef='بی بی فاطمہ (س)',
               oneDay='ایک دن', hide='امام علی (ع) چھپ کر بیٹھ گئے · حسن دیکھ نہ سکیں، وہ سن سکیں',
               falter='زبان بار بار رکنے لگی', hq='شاید کوئی بڑا میری بات سن رہا ہے', hqRef='امام حسن (ع)',
               embrace='گلے لگایا · پیشانی اور رخسار چومے',
               manaqib='مناقب · ابنِ شہر آشوب', manaqibSub='شیعہ روایت',
               bukhari='صحیح بخاری', bukhariSub='اہلِ سنت کی کتاب · منبر پر، حسن (ع) پہلو میں',
               sayyid='میرا یہ بیٹا سید ہے، یعنی سردار',
               brand='شیعہ وائس', ask2='آپ کے گھر میں بچوں کو قرآن کون سکھاتا ہے؟ کمنٹ میں بتائیں',
               next='کل: فدک، بی بی فاطمہ (س) کے بعد', nextSub='ایک خلیفہ نے فدک واپس کر دیا، پھر وہ دوبارہ لے لیا گیا۔ کیوں؟'),
    'ar': dict(title1='الحسنُ الصغير (ع) وآياتُ الوحي', title2='كيف كانت فاطمة (ع) تعرف الآيات قبل عليّ (ع)؟',
               date='الخامس عشر من رمضان · سنة ثلاثٍ للهجرة', dateSub='المدينة · مولد الإمام الحسن (ع)',
               seven='سنواتُه السبع الأولى · في حياة رسول الله ﷺ',
               shia='تروي مصادر الشيعة', majlis='في مجلس جدّه ﷺ يحفظ ما ينزل من الوحي', toMother='ثمّ يحدّث به أمَّه',
               fq='ابني الحسن يعود من المسجد، فيحدّثني بكلّ ما قاله أبي', fqRef='فاطمة الزهراء (ع)',
               oneDay='وفي يوم', hide='جلس عليّ (ع) حيث لا يراه الحسن · لكنّه يسمع',
               falter='لسانه يتعثّر', hq='لعلّ كبيراً يستمع إلى كلامي', hqRef='الإمام الحسن (ع) · ما معناه',
               embrace='احتضنه · وقبّل جبينه وخدّيه',
               manaqib='المناقب · ابن شهرآشوب', manaqibSub='رواية شيعية',
               bukhari='صحيح البخاري', bukhariSub='من كتب أهل السنّة · على المنبر، والحسن (ع) إلى جنبه',
               sayyid='صحيح البخاري · الحديث ٣٧٤٦',
               brand='شيعة فويس', ask2='مَن يعلّم الأطفال القرآن في بيتكم؟ اكتبوا في التعليقات',
               next='غداً: فدك بعد فاطمة (ع)', nextSub='خليفةٌ أعادها، ثمّ أُخذت من جديد. فلماذا؟'),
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
