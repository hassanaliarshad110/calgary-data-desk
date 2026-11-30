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
    'ur': dict(title1='بی بی فاطمہ زہرا (س) کی دعا', title2='پہلے پڑوسی، پھر گھر',
               ilal='علل الشرائع · شیخ صدوق', ilalSub='امام حسن (ع) کی روایت',
               night='شبِ جمعہ · اپنی محراب میں',
               ruku='رکوع اور سجدے میں', dawn='یہاں تک کہ صبح کی سفیدی نمایاں ہو گئی',
               men='مومن مرد', women='مومن عورتیں', names='نام لے لے کر', self='اپنے لیے: کچھ بھی نہیں',
               ask='اماں جان، آپ جیسے دوسروں کے لیے دعا کرتی ہیں، اپنے لیے کیوں نہیں کرتیں؟', askSub='امام حسن (ع) کا سوال',
               answer='میرے بیٹے، پہلے پڑوسی، پھر گھر', answerSub='بی بی فاطمہ (س) کا جواب · علل الشرائع',
               gloss='دعا میں پہلے دوسرے، پھر اپنا گھر',
               chainT='روایت کا سلسلہ', chain=['امام حسن (ع)', 'امام حسین (ع)', 'بی بی فاطمہ صغریٰ', 'امام زین العابدین (ع)'],
               second='دوسری روایت · امام موسیٰ کاظم (ع)', secondSub='اپنے آبا و اجداد (ع) کے واسطے سے · علل الشرائع',
               asked='اے اللہ کے نبی ﷺ کی بیٹی، آپ لوگوں کے لیے دعا کرتی ہیں، اپنے لیے نہیں؟',
               wasailSub='دعا میں دوسرے مومنوں کو پہلے رکھنا مستحب',
               mystic='بعض عرفا کی نظر میں', godFirst='پہلے اللہ، پھر جنت',
               brand='شیعہ وائس', ask2='آج رات آپ اپنی دعا میں سب سے پہلے کس کا نام لیں گے؟ کمنٹ میں لکھیں',
               next='کل: آیتیں گھر پہلے کیسے پہنچ جاتیں؟', nextSub='ننھے حسن ہر روز مسجد سے گھر آتے تھے'),
    'ar': dict(title1='دعاءُ فاطمةَ الزهراء (ع)', title2='الجارَ ثمّ الدار',
               ilal='علل الشرائع · الشيخ الصدوق', ilalSub='عن الإمام الحسن (ع)',
               night='ليلةَ جمعتها · في محرابها',
               ruku='راكعةً ساجدةً', dawn='حتّى اتّضح عمودُ الصبح',
               men='للمؤمنين', women='والمؤمنات', names='وتسمّيهم', self='ولا تدعو لنفسها بشيء',
               ask='يا أمّاه، لِمَ لا تدعين لنفسكِ كما تدعين لغيرك؟', askSub='سؤالُ الإمام الحسن (ع)',
               answer='', answerSub='جوابُ فاطمة (ع) · علل الشرائع',
               gloss='الآخرون أوّلاً في الدعاء، ثمّ أهلُ الدار',
               chainT='سندُ الرواية', chain=['الإمام الحسن (ع)', 'الإمام الحسين (ع)', 'فاطمة الصغرى', 'الإمام زين العابدين (ع)'],
               second='روايةٌ ثانية · الإمام موسى الكاظم (ع)', secondSub='عن آبائه (ع) · علل الشرائع',
               asked='يا بنتَ رسول الله ﷺ، إنّكِ تدعين للناس ولا تدعين لنفسك؟',
               wasailSub='استحبابُ تقديم المؤمنين على النفس في الدعاء',
               mystic='عند بعض العرفاء', godFirst='اللهُ قبل الجنّة',
               brand='شيعة فويس', ask2='من أوّلُ اسمٍ ستذكرونه في دعائكم الليلة؟ اكتبوا في التعليقات',
               next='غداً: كيف عرفت الآياتِ قبل عودة عليّ (ع)؟', nextSub='الحسنُ الصغير يعود من المسجد كلَّ يوم'),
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
