#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Lord's mein Netherlands ne England ko hara diya!"; EN = "The Netherlands stun England at Lord's"
ROWS = [
 ("लॉर्ड्स में इंग्लैंड हार गया… नीदरलैंड्स से! और वो भी आख़िरी गेंद पर!",
  "Lord's mein England haar gaya… Netherlands se! Aur woh bhi aakhri gend par!",
  "England, beaten at Lord's… by the Netherlands. And off the very last ball."),
 ("पाँच जून, दो हज़ार नौ। टी-ट्वेंटी वर्ल्ड कप का पहला मैच। मेज़बान इंग्लैंड के सामने, नीदरलैंड्स।",
  "5 June 2009. T20 World Cup ka pehla match. Mezbaan England ke saamne, Netherlands.",
  "5 June 2009. The opening match of the World Twenty20: hosts England against the Netherlands."),
 ("इंग्लैंड ने एक सौ बासठ रन बनाए। ल्यूक राइट के इकहत्तर। मगर पूरी पारी में एक भी छक्का नहीं!",
  "England ne 162 run banaye. Luke Wright ke 71. Magar poori paari mein ek bhi chhakka nahin!",
  "England made 162 for 5. Luke Wright hit 71. But there was not a single six in the innings."),
 ("जवाब में टॉम डे ग्रोट ने सिर्फ़ तीस गेंदों में उनचास रन ठोक दिए। मैच आख़िरी ओवर तक पहुँच गया।",
  "Jawab mein Tom de Grooth ne sirf 30 gendon mein 49 run thok diye. Match aakhri over tak pahunch gaya.",
  "In reply, Tom de Grooth smashed 49 off just 30 balls. The game went to the final over."),
 ("आख़िरी ओवर, गेंदबाज़ स्टुअर्ट ब्रॉड। नीदरलैंड्स को चाहिए सात रन। पहली तीन गेंदों पर इंग्लैंड ने तीन मौक़े गँवा दिए।",
  "Aakhri over, gendbaaz Stuart Broad. Netherlands ko chahiye 7 run. Pehli teen gendon par England ne teen mauqe ganwa diye.",
  "The last over, bowled by Stuart Broad. The Netherlands needed seven. Off the first three balls England missed three chances: two run-outs and a return catch."),
 ("अब आख़िरी गेंद, और चाहिए दो रन। एडगर शिफ़रली ने गेंद सीधी ब्रॉड की तरफ़ खेली, और दौड़ पड़े।",
  "Ab aakhri gend, aur chahiye 2 run. Edgar Schiferli ne gend seedhi Broad ki taraf kheli, aur daud pade.",
  "Now the last ball, with two to win. Edgar Schiferli hit it straight back towards Broad, and ran."),
 ("ब्रॉड ने स्टंप्स पर थ्रो मारा… निशाना चूक गया! ओवरथ्रो पर दूसरा रन भी पूरा, और नीदरलैंड्स चार विकेट से जीत गया!",
  "Broad ne stumps par throw maara… nishana chook gaya! Overthrow par doosra run bhi poora, aur Netherlands 4 wicket se jeet gaya!",
  "Broad threw at the stumps… and missed. The overthrow gave them the second run, and the Netherlands won by four wickets."),
 ("क्या ये टी-ट्वेंटी वर्ल्ड कप का सबसे बड़ा उलटफेर है? कमेंट में बताइए। अगली कहानी: लारा के चार सौ नाबाद। फ़ॉलो कीजिए!",
  "Kya yeh T20 World Cup ka sabse bada ulatpher hai? Comment mein bataiye. Agli kahani: Lara ke 400 naabaad. Follow kijiye!",
  "Is this the biggest upset in T20 World Cup history? Tell us in the comments. Next: Brian Lara's 400 not out. Follow for more."),
]
KEY = "hi_nle"; RATE = "+19%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* The Netherlands stun England at Lord's (Underdog) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Underdog · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-08\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
