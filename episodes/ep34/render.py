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
    'ur': dict(deeds4=['بھوکے کو کھانا', 'غریب کو کپڑے', 'غلام کو آزادی', 'پھر مالکن کے پاس واپس'],
               title1='بابرکت ہار', title2='بی بی فاطمہ (س) کا ہار',
               jabir='جابر بن عبداللہ انصاری کی روایت', jabirSub='شیعہ روایات · عصر کی نماز کے بعد', oldMan='ایک بوڑھا آدمی آیا',
               asks=['میں بھوکا ہوں', 'میرے پاس کپڑے نہیں', 'میں غریب ہوں'], dal='نیکی کا راستہ دکھانے والا، نیکی کرنے والے جیسا ہے', goFatima='فاطمہ کے گھر جاؤ',
               door='بلال اسے بی بی فاطمہ (س) کے دروازے تک لے گئے', fleece='صرف ایک مینڈھے کی کھال', fleeceSub='جس پر امام حسن (ع) اور امام حسین (ع) سوتے تھے', whatSkin='میں اس کھال کا کیا کروں؟',
               gift='حمزہ کی بیٹی فاطمہ کا دیا ہوا ہار', sell='اسے بیچ دو، شاید اللہ تمہیں اس سے بہتر عطا کرے',
               buyIt='عمار، اسے خرید لو', paid=['بیس دینار', 'دو سو درہم', 'ایک یمنی چادر', 'گھر تک سواری', 'روٹی اور گوشت'],
               perfume='خوشبو، اور یمنی کپڑا', sahm='عمار کا غلام: سہم', toFatima='ہار اور غلام، بی بی فاطمہ (س) کو', freed='اللہ کی خاطر آزاد',
               laugh='سہم ہنس پڑا', deeds5=['بھوکے کا پیٹ بھرا', 'بے لباس کو کپڑے', 'غریب کو غنی کیا', 'غلام کو آزاد کیا', 'اور مالکن کے پاس لوٹ آیا'],
               bihar='بحار الانوار · علامہ مجلسی', biharSub='جلد ۴۳ · جابر بن عبداللہ انصاری کی روایت',
               brand='شیعہ وائس', ask='اس واقعے کا سب سے خوبصورت لمحہ کون سا ہے؟ کمنٹ میں لکھیں',
               next='کل: «پہلے پڑوسی، پھر گھر»', nextSub='بی بی فاطمہ (س) کی دعا، جس پر ان کے بیٹے نے سوال کیا'),
    'ar': dict(deeds4=['أطعم جائعاً', 'كسا فقيراً', 'أعتق عبداً', 'ثمّ عاد إلى صاحبته'],
               title1='العِقدُ المبارك', title2='عِقدُ فاطمة الزهراء (ع)',
               jabir='عن جابر بن عبد الله الأنصاري', jabirSub='روايات الشيعة · بعد صلاة العصر', oldMan='فأقبل شيخٌ كبير',
               asks=['إنّي جائعٌ فأطعمني', 'وعارٍ فاكسُني', 'وفقيرٌ فأغنِني'], dal='', goFatima='انطلق إلى بيت فاطمة',
               door='فدلّه بلالٌ على بيت فاطمة (ع)', fleece='جلدُ كبشٍ فقط', fleeceSub='ينام عليه الحسن والحسين (ع)', whatSkin='فما أصنعُ بجلد الكبش؟',
               gift='عِقدٌ أهدته إليها فاطمةُ بنتُ حمزة', sell='بِعْهُ، لعلّ اللهَ يعوّضك به ما هو خيرٌ لك',
               buyIt='اشترِه يا عمّار', paid=['عشرون ديناراً', 'مئتا درهم', 'بُردةٌ يمانية', 'راحلةٌ إلى أهله', 'خبزُ البُرّ واللحم'],
               perfume='طيّبه، ولفّه في بُردةٍ يمانية', sahm='عبدُ عمّار: سهم', toFatima='العِقدُ والعبدُ لفاطمة (ع)', freed='أعتقته لوجه الله',
               laugh='فضحك سهم', deeds5=['أشبع جائعاً', 'وكسا عرياناً', 'وأغنى فقيراً', 'وأعتق عبداً', 'ثمّ رجع إلى صاحبه'],
               bihar='بحار الأنوار · العلّامة المجلسي', biharSub='الجزء ٤٣ · عن جابر بن عبد الله الأنصاري',
               brand='شيعة فويس', ask='أيُّ لحظةٍ في هذه القصّة أجملُ عندكم؟ اكتبوا في التعليقات',
               next='غداً: «الجارَ ثمّ الدار»', nextSub='دعاءُ فاطمة (ع) الذي سألها عنه ابنُها'),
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
