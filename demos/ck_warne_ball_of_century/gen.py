#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Ball of the Century: Warne ki pehli Ashes gend"; EN = "Warne's first Ashes ball: the Ball of the Century"
ROWS = [
 ("एशेज़ में उसकी पहली ही गेंद… और वही कहलाई, बॉल ऑफ़ द सेंचुरी!",
  "Ashes mein uski pehli hi gend… aur wahi kehlayi, Ball of the Century!",
  "His very first ball in the Ashes… and it came to be called the Ball of the Century."),
 ("चार जून उन्नीस सौ तिरानवे, ओल्ड ट्रैफ़र्ड। एशेज़ का पहला टेस्ट, दूसरा दिन।",
  "4 June 1993, Old Trafford. Ashes ka pehla Test, doosra din.",
  "4 June 1993, Old Trafford. The first Ashes Test, day two."),
 ("इंग्लैंड अस्सी पर एक। कप्तान एलन बॉर्डर ने गेंद दी तेईस साल के लेग स्पिनर शेन वॉर्न को।",
  "England 80 par 1. Captain Allan Border ne gend di 23 saal ke leg-spinner Shane Warne ko.",
  "England were 80 for 1 when captain Allan Border handed the ball to Shane Warne, a 23-year-old leg-spinner."),
 ("सामने माइक गैटिंग, स्पिन खेलने के माहिर माने जाने वाले बल्लेबाज़, चार रन पर।",
  "Saamne Mike Gatting, spin khelne ke mahir maane jaane wale ballebaaz, 4 run par.",
  "Facing him was Mike Gatting, known as a fine player of spin, batting on 4."),
 ("गेंद हवा में लेग की तरफ़ मुड़ी, लेग स्टंप के बाहर टप्पा खाया… और घूमकर ऑफ़ स्टंप के ऊपरी हिस्से से जा टकराई!",
  "Gend hawa mein leg ki taraf mudi, leg stump ke bahar tappa khaya… aur ghoomkar off stump ke oopari hisse se ja takrayi!",
  "The ball swerved towards leg in the air, pitched outside leg stump… and spun back to hit the top of off stump."),
 ("गैटिंग हक्के-बक्के रह गए। वॉर्न के मुताबिक़, बाद में गैटिंग ने उनसे पूछा: वॉर्नी, ये हुआ क्या?",
  "Gatting hakke-bakke reh gaye. Warne ke mutabiq, baad mein Gatting ne unse poocha: Warnie, yeh hua kya?",
  "Gatting was left stunned. By Warne's account, Gatting later asked him: \"Warnie, what happened?\""),
 ("वॉर्न ने मैच में आठ विकेट लिए, ऑस्ट्रेलिया जीता। सीरीज़ में चौंतीस विकेट, और एशेज़ चार-एक से ऑस्ट्रेलिया के नाम।",
  "Warne ne match mein 8 wicket liye, Australia jeeta. Series mein 34 wicket, aur Ashes 4-1 se Australia ke naam.",
  "Warne took 8 wickets in the match and Australia won. He took 34 in the series, and Australia won the Ashes 4-1."),
 ("करियर ख़त्म हुआ सात सौ आठ टेस्ट विकेट पर, और वॉर्न ख़ुद उस गेंद को तुक्का कहते थे! आपकी नज़र में सबसे बेहतरीन गेंद कौन सी? कमेंट में बताइए। अगली कहानी: रिवर्स स्विंग का राज़। फ़ॉलो कीजिए!",
  "Career khatm hua 708 Test wicket par, aur Warne khud us gend ko tukka kehte the! Aapki nazar mein sabse behtareen gend kaun si? Comment mein bataiye. Agli kahani: reverse swing ka raaz. Follow kijiye!",
  "He finished with 708 Test wickets, and Warne himself called that ball a fluke. In your view, which is the best ball ever bowled? Tell us in the comments. Next: the secret of reverse swing. Follow for more."),
]
KEY = "hi_wbc"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Shane Warne's Ball of the Century, Old Trafford, 4 June 1993 — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-06\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
