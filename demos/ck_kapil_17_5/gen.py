#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "17 par 5… aur crease par Kapil Dev"; EN = "17 for 5, with Kapil Dev at the crease"
ROWS = [
 ("सत्रह रन पर पाँच विकेट! फिर आई वो पारी, जिसका कोई वीडियो नहीं है।",
  "17 run par 5 wicket! Phir aayi woh pari, jiska koi video nahi hai.",
  "17 for 5! Then came an innings of which no video exists."),
 ("अठारह जून उन्नीस सौ तिरासी, टनब्रिज वेल्स। वर्ल्ड कप: भारत बनाम ज़िम्बाब्वे।",
  "18 June 1983, Tunbridge Wells. World Cup: Bharat banaam Zimbabwe.",
  "18 June 1983, Tunbridge Wells. The World Cup: India v Zimbabwe."),
 ("गावस्कर ज़ीरो, श्रीकांत ज़ीरो। नौ रन पर चार विकेट, और कप्तान कपिल देव क्रीज़ पर आए।",
  "Gavaskar zero, Srikkanth zero. 9 run par 4 wicket, aur captain Kapil Dev crease par aaye.",
  "Gavaskar 0, Srikkanth 0. At 9 for 4, the captain, Kapil Dev, walked in."),
 ("जल्द ही सत्रह पर पाँच। यह मैच हारते, तो सेमीफ़ाइनल की राह बेहद मुश्किल हो जाती।",
  "Jald hi 17 par 5. Yeh match haarte, to semi-final ki raah behad mushkil ho jaati.",
  "Soon it was 17 for 5. Lose this match, and the road to the semi-finals would have become very difficult."),
 ("कपिल ने पहले पारी सँभाली, फिर हमला बोला: सोलह चौके, छह छक्के।",
  "Kapil ne pehle pari sambhali, phir hamla bola: 16 chauke, 6 chhakke.",
  "Kapil steadied the innings first, then attacked: 16 fours and 6 sixes."),
 ("एक सौ अड़तीस गेंदों में नाबाद एक सौ पचहत्तर! उस वक़्त वनडे में किसी बल्लेबाज़ का सबसे बड़ा स्कोर, और किसी भारतीय का पहला वनडे शतक।",
  "138 gendon mein naabaad 175! Us waqt ODI mein kisi ballebaaz ka sabse bada score, aur kisi Bharatiya ka pehla ODI shatak.",
  "175 not out from 138 balls! Then the highest individual score in ODIs, and the first ODI hundred by an Indian."),
 ("किरमानी के साथ नौवें विकेट के लिए नाबाद एक सौ छब्बीस रन। भारत दो सौ छियासठ, और जीत इकतीस रन से।",
  "Kirmani ke saath 9ven wicket ke liye naabaad 126 run. Bharat 266, aur jeet 31 run se.",
  "An unbroken 126 for the ninth wicket with Syed Kirmani. India 266, and a win by 31 runs."),
 ("पर यह मैच टीवी पर दिखाया ही नहीं गया। सात दिन बाद भारत वर्ल्ड चैंपियन बना। आपकी नज़र में वनडे की सबसे बड़ी पारी कौन सी है? कमेंट में बताइए। अगली कहानी: शेन वॉर्न की बॉल ऑफ़ द सेंचुरी। फ़ॉलो कीजिए!",
  "Par yeh match TV par dikhaya hi nahi gaya. 7 din baad Bharat world champion bana. Aapki nazar mein ODI ki sabse badi pari kaun si hai? Comment mein bataiye. Agli kahani: Shane Warne ki Ball of the Century. Follow kijiye!",
  "But this match was never shown on TV. Seven days later, India were world champions. Which is the greatest ODI innings for you? Tell us in the comments. Next: Shane Warne's Ball of the Century. Follow for more."),
]
KEY = "hi_kd83"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Kapil Dev's 175 not out, India v Zimbabwe, World Cup 1983 — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Underdog · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-05\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
