#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Refugee camp se World Cup tak: Afghanistan ki kahani"; EN = "From refugee camps to the World Cup: Afghanistan"
ROWS = [
 ("इस टीम ने क्रिकेट रिफ़्यूजी कैंप में सीखा… और एक दिन, वर्ल्ड कप में चैंपियन को हरा दिया!",
  "Is team ne cricket refugee camp mein seekha… aur ek din, World Cup mein champion ko hara diya!",
  "This team learned its cricket in refugee camps… and one day, it beat the champions at the World Cup!"),
 ("उन्नीस सौ अस्सी के दशक में, जंग से बचकर लाखों अफ़ग़ान पाकिस्तान पहुँचे। पेशावर के पास के कैंपों में बच्चों ने टेनिस बॉल से क्रिकेट सीखा।",
  "1980 ke dashak mein, jang se bachkar lakhon Afghan Pakistan pahunche. Peshawar ke paas ke campon mein bachchon ne tennis ball se cricket seekha.",
  "In the 1980s, millions of Afghans fled war and reached Pakistan. In the camps near Peshawar, children learned cricket with a tennis ball."),
 ("उन्नीस सौ पचानवे में अफ़ग़ानिस्तान क्रिकेट फ़ेडरेशन बना। फिर परिवार घर लौटे… और क्रिकेट भी साथ गया।",
  "1995 mein Afghanistan Cricket Federation bana. Phir parivaar ghar laute… aur cricket bhi saath gaya.",
  "In 1995 the Afghanistan Cricket Federation was formed. Then families went home… and cricket went with them."),
 ("दो हज़ार आठ: डिवीज़न फ़ाइव के फ़ाइनल में जर्सी पर दो विकेट से जीत… चढ़ाई शुरू। अगले ही साल, वनडे टीम का दर्जा।",
  "2008: Division Five ke final mein Jersey par 2 wicket se jeet… chadhaai shuru. Agle hi saal, ODI team ka darja.",
  "2008: a two-wicket win over Jersey in the Division Five final… and the climb began. The very next year, ODI status."),
 ("दो हज़ार पंद्रह: पहला वर्ल्ड कप, स्कॉटलैंड पर एक विकेट से पहली जीत। दो हज़ार सत्रह: टेस्ट टीम का दर्जा।",
  "2015: pehla World Cup, Scotland par 1 wicket se pehli jeet. 2017: Test team ka darja.",
  "2015: a first World Cup, and a first win, by one wicket, over Scotland. 2017: Test status."),
 ("पंद्रह अक्टूबर दो हज़ार तेईस, दिल्ली। वर्ल्ड कप में लगातार चौदह हार के बाद, सामने चैंपियन इंग्लैंड। अफ़ग़ानिस्तान ने बनाए दो सौ चौरासी।",
  "15 October 2023, Delhi. World Cup mein lagataar 14 haar ke baad, saamne champion England. Afghanistan ne banaye 284.",
  "15 October 2023, Delhi. After 14 World Cup defeats in a row, they faced the champions, England. Afghanistan made 284."),
 ("इंग्लैंड दो सौ पंद्रह पर ऑल आउट। मुजीब के तीन विकेट, राशिद ख़ान के तीन, और पेशावर के कैंपों में खेले मोहम्मद नबी के दो। उनहत्तर रन से जीत!",
  "England 215 par all out. Mujeeb ke 3 wicket, Rashid Khan ke 3, aur Peshawar ke campon mein khele Mohammad Nabi ke 2. 69 run se jeet!",
  "England all out for 215. Three wickets for Mujeeb, three for Rashid Khan, and two for Mohammad Nabi, who played in the camps of Peshawar. A win by 69 runs!"),
 ("उस वर्ल्ड कप में कुल चार जीत। अफ़ग़ानिस्तान का आपका पसंदीदा खिलाड़ी कौन? कमेंट में बताइए। अगली कहानी: वसीम अकरम की दो जादुई गेंदें। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Us World Cup mein kul 4 jeet. Afghanistan ka aapka pasandeeda khiladi kaun? Comment mein bataiye. Agli kahani: Wasim Akram ki do jaadui genden. Follow aur subscribe kijiye!",
  "Four wins in all at that World Cup. Who is your favourite Afghanistan player? Tell us in the comments. Next: Wasim Akram's two magic balls. Follow and subscribe!"),
]
KEY = "hi_afgcamp"; RATE = "+42%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Refugee camp se World Cup tak: Afghanistan ki kahani (Origin Story) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Origin Story · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-29\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
