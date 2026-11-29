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
    'ur': dict(title1='بی بی خدیجہ (س) کی تنہائی', title2='مکہ کی عورتیں نہ آئیں، پھر نور نے گھر بھر دیا',
               amali='الامالی · شیخ صدوق', amaliSub='مفضل بن عمر کی روایت · امام جعفر صادق (ع) سے',
               how='بی بی فاطمہ (س) کی ولادت کیسے ہوئی؟', howSub='مفضل بن عمر کا سوال',
               cut='مکہ کی عورتوں نے ناطہ توڑ لیا',
               noVisit='نہ گھر آتیں', noSalam='نہ سلام کرتیں', grief='سارا غم: اللہ کے نبی ﷺ کی فکر',
               speaks='بطن سے باتیں کرتیں، صبر دلاتیں', hid='بی بی خدیجہ (س) یہ بات چھپاتی تھیں',
               who='خدیجہ، کس سے باتیں کر رہی ہو؟', answer='یہ بچہ جو میرے بطن میں ہے، مجھ سے باتیں کرتا ہے، اور میرا دل بہلاتا ہے',
               girl='جبرئیل کی خوشخبری: بیٹی', pure='پاکیزہ اور بابرکت اولاد', imams='اس کی نسل سے امام',
               nuzhat='نزہۃ المجالس', nuzhatSub='اہل سنت کی کتاب · بطن سے باتیں کرنا',
               sent='قریش اور بنی ہاشم کی عورتوں کو پیغام', refuse='ہم نہیں آئیں گی، اور تمہارا کوئی کام نہیں کریں گی', refuseSub='قریش اور بنی ہاشم کی عورتوں کا جواب',
               sisters='غم نہ کیجیے خدیجہ، ہم آپ کے رب کی بھیجی ہوئی ہیں، ہم آپ کی بہنیں ہیں',
               names=['سارہ', 'آسیہ بنت مزاحم', 'مریم بنت عمران', 'کلثم، موسیٰ (ع) کی بہن'], seat='دائیں، بائیں، سامنے اور سرہانے',
               born='بی بی فاطمہ (س) دنیا میں آئیں', houses='نور مکہ کے گھروں تک جا پہنچا', kawthar='دس حوریں، کوثر کا پانی',
               shahada='اللہ کے سوا کوئی معبود نہیں، اور میرے بابا اللہ کے نبی ﷺ ہیں، سب نبیوں کے سردار', shahadaSub='ننھی فاطمہ (س) کی گواہی · الامالی، شیخ صدوق',
               brand='شیعہ وائس', ask='تنہائی میں انسان کا سب سے بڑا سہارا کیا ہوتا ہے؟ کمنٹ میں لکھیں',
               next='کل: بی بی فاطمہ زہرا (س) کی ولادت', nextSub='وہ بیٹی جنہیں بہت سے مفسرین کوثر کا مصداق کہتے ہیں'),
    'ar': dict(title1='وحدةُ خديجة (ع)', title2='لم تأتِها نساءُ مكّة، ثمّ امتلأ البيتُ نوراً',
               amali='الأمالي · الشيخ الصدوق', amaliSub='عن المفضّل بن عمر · عن الإمام الصادق (ع)',
               how='كيف كانت ولادةُ فاطمة؟', howSub='سؤالُ المفضّل بن عمر',
               cut='هجرتها نسوةُ مكّة',
               noVisit='لا يدخلن عليها', noSalam='ولا يسلّمن عليها', grief='جزعُها وغمُّها حذراً على رسول الله ﷺ',
               speaks='تحدّثها من بطنها وتصبّرها', hid='وكانت تكتم ذلك',
               who='يا خديجة، من تحدّثين؟', answer='الجنينُ الذي في بطني يحدّثني ويؤنسني',
               girl='جبرئيلُ يبشّر: أنّها أنثى', pure='النسلةُ الطاهرةُ الميمونة', imams='ومن نسلها أئمّة',
               nuzhat='نزهة المجالس', nuzhatSub='من كتب أهل السنّة · كانت تحدّث أمّها',
               sent='إلى نساء قريش وبني هاشم', refuse='فلسنا نجيء، ولا نلي من أمرك شيئاً', refuseSub='جوابُ نساء قريش وبني هاشم',
               sisters='لا تحزني يا خديجة، فإنّا رسلُ ربّكِ إليكِ، ونحن أخواتُكِ',
               names=['سارة', 'آسية بنت مزاحم', 'مريم بنت عمران', 'كلثم أخت موسى (ع)'], seat='عن يمينها، وعن يسارها، وبين يديها، ومن خلفها',
               born='وُلدت فاطمة (ع)', houses='أشرق النورُ حتّى دخل بيوتاتِ مكّة', kawthar='عشرٌ من الحور العين، وماءٌ من الكوثر',
               shahada='أشهد أن لا إله إلا الله، وأنّ أبي رسولُ الله سيّدُ الأنبياء', shahadaSub='شهادةُ فاطمة (ع) · أمالي الصدوق',
               brand='شيعة فويس', ask='ما أعظمُ سندٍ للإنسان في وحدته؟ اكتبوا في التعليقات',
               next='غداً: ولادةُ فاطمةَ الزهراء (ع)', nextSub='التي يراها كثيرٌ من المفسّرين مصداقَ الكوثر'),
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
