#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "400 not out: Lara ka record jo aaj tak nahi toota"; EN = "400 not out: Lara's record still stands"
ROWS = [
 ("चार सौ रन… एक ही पारी में! टेस्ट क्रिकेट में ये आज तक सिर्फ़ एक बार हुआ है।",
  "400 run… ek hi paari mein! Test cricket mein yeh aaj tak sirf ek baar hua hai.",
  "400 runs… in a single innings! It has happened only once in Test cricket."),
 ("अप्रैल उन्नीस सौ चौरानवे, एंटीगा। ब्रायन लारा ने इंग्लैंड के ख़िलाफ़ तीन सौ पचहत्तर रन बनाए। टेस्ट का नया रिकॉर्ड।",
  "April 1994, Antigua. Brian Lara ne England ke khilaaf 375 run banaye. Test ka naya record.",
  "April 1994, Antigua. Brian Lara made 375 against England: a new Test record."),
 ("अक्टूबर दो हज़ार तीन। ऑस्ट्रेलिया के मैथ्यू हेडन ने तीन सौ अस्सी रन ठोक दिए। रिकॉर्ड लारा से छिन गया।",
  "October 2003. Australia ke Matthew Hayden ne 380 run thok diye. Record Lara se chhin gaya.",
  "October 2003. Australia's Matthew Hayden hammered 380 against Zimbabwe in Perth. The record was no longer Lara's."),
 ("सिर्फ़ छह महीने बाद, फिर वही एंटीगा, फिर वही इंग्लैंड। सीरीज़ में वेस्टइंडीज़ तीन-शून्य से पीछे, और कप्तान लारा क्रीज़ पर।",
  "Sirf 6 mahine baad, phir wahi Antigua, phir wahi England. Series mein West Indies 3-0 se peeche, aur kaptaan Lara crease par.",
  "Just six months later, in April 2004: Antigua again, England again. West Indies were 3-0 down in the series, and captain Lara was at the crease."),
 ("पहले दिन छियासी नाबाद। दूसरे दिन तीन सौ तेरह नाबाद। तीसरे दिन स्कोर तीन सौ चौहत्तर, सामने स्पिनर गैरेथ बैटी।",
  "Pehle din 86 naabaad. Doosre din 313 naabaad. Teesre din score 374, saamne spinner Gareth Batty.",
  "86 not out after day one. 313 not out after day two. On day three he was on 374, facing off-spinner Gareth Batty."),
 ("लारा आगे बढ़े… छक्का! तीन सौ अस्सी, हेडन के बराबर। अगली ही गेंद पर चौका… और रिकॉर्ड फिर लारा के नाम!",
  "Lara aage badhe… chhakka! 380, Hayden ke barabar. Agli hi gend par chauka… aur record phir Lara ke naam!",
  "Lara came down the pitch… six! 380, level with Hayden. Next ball, a swept four… and the record was Lara's again!"),
 ("फिर एक रन, और चार सौ पूरे! पाँच सौ बयासी गेंदें, क़रीब तेरह घंटे। खोया रिकॉर्ड वापस पाने वाले पहले बल्लेबाज़!",
  "Phir ek run, aur 400 poore! 582 gendein, qareeb 13 ghante. Khoya record wapas paane wale pehle ballebaaz!",
  "Then a single, and 400 was up! 582 balls, nearly 13 hours. He became the first batter to win the record back."),
 ("बाईस साल बाद भी ये रिकॉर्ड क़ायम है। क्या इसे कोई तोड़ पाएगा? कमेंट में बताइए। अगली कहानी: टूटे जबड़े के साथ कुंबले। फ़ॉलो कीजिए!",
  "22 saal baad bhi yeh record qayam hai. Kya ise koi tod paayega? Comment mein bataiye. Agli kahani: toote jabde ke saath Kumble. Follow kijiye!",
  "22 years on, the record still stands. Will anyone ever break it? Tell us in the comments. Next: Kumble bowls with a broken jaw. Follow for more."),
]
KEY = "hi_lara"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Lara's 400 not out (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-09\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
