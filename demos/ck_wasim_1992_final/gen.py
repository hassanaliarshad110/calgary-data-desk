#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Do gend, do jaadu: Wasim Akram 1992 final"; EN = "Two balls that won a World Cup: Wasim, 1992"
ROWS = [
 ("सिर्फ़ दो गेंदें… और वर्ल्ड कप फ़ाइनल का रुख़ बदल गया! गेंदबाज़: वसीम अकरम।",
  "Sirf do genden… aur World Cup final ka rukh badal gaya! Gendbaaz: Wasim Akram.",
  "Just two balls… and a World Cup final changed course! The bowler: Wasim Akram."),
 ("पच्चीस मार्च उन्नीस सौ बानवे, मेलबर्न। वर्ल्ड कप फ़ाइनल: पाकिस्तान बनाम इंग्लैंड। सत्तासी हज़ार से ज़्यादा दर्शक।",
  "25 March 1992, Melbourne. World Cup final: Pakistan banaam England. 87,000 se zyada darshak.",
  "25 March 1992, Melbourne. The World Cup final: Pakistan v England. More than 87,000 in the ground."),
 ("पहले पाकिस्तान: दो सौ उनचास रन। कप्तान इमरान ख़ान के बहत्तर… और आख़िर में वसीम के तेज़ तैंतीस।",
  "Pehle Pakistan: 249 run. Kaptaan Imran Khan ke 72… aur aakhir mein Wasim ke tez 33.",
  "Pakistan batted first: 249 runs. Captain Imran Khan made 72… and at the end, a quick 33 from Wasim."),
 ("इंग्लैंड उनहत्तर पर चार। फिर लैम्ब और फ़ेयरब्रदर ने पारी संभाली: एक सौ अड़तीस पर चार। अब छियानवे गेंदों में एक सौ बारह चाहिए।",
  "England 69 par 4. Phir Lamb aur Fairbrother ne paari sambhali: 138 par 4. Ab 96 gendon mein 112 chahiye.",
  "England were 69 for 4. Then Lamb and Fairbrother steadied the innings: 138 for 4. Now 112 were needed from 96 balls."),
 ("पैंतीसवाँ ओवर, गेंद वापस वसीम के हाथ में। पाँचवीं गेंद, राउंड द विकेट। वसीम के मुताबिक़: मिडल स्टंप से शुरू हुई, ऐंगल के उलट बाहर निकली… ऐलन लैम्ब बोल्ड!",
  "35vaan over, gend wapas Wasim ke haath mein. Paanchvi gend, round the wicket. Wasim ke mutabiq: middle stump se shuru hui, angle ke ulat baahar nikli… Allan Lamb bowled!",
  "The 35th over, and the ball was back in Wasim's hand. Fifth ball, round the wicket. By Wasim's account: it started on middle stump and went away against the angle… Allan Lamb bowled!"),
 ("अगली ही गेंद, सामने क्रिस लुईस: तेज़ी से अंदर आई, बल्ले का किनारा लिया… और स्टंप पर! एक सौ इकतालीस पर चार से… सीधे छह।",
  "Agli hi gend, saamne Chris Lewis: tezi se andar aayi, balle ka kinaara liya… aur stump par! 141 par 4 se… seedhe 6.",
  "The very next ball, to Chris Lewis: it cut in sharply, took the edge… and hit the stumps! From 141 for 4… straight to 6 down."),
 ("वसीम ने बाद में कहा: दोनों गेंदें प्लान थीं। साथी आक़िब जावेद बोले: परफ़ेक्ट रिवर्स स्विंग। इंग्लैंड दो सौ सत्ताईस पर ऑल आउट… पाकिस्तान बाईस रन से जीता: पहला वर्ल्ड कप!",
  "Wasim ne baad mein kaha: dono genden plan theen. Saathi Aaqib Javed bole: perfect reverse swing. England 227 par all out… Pakistan 22 run se jeeta: pehla World Cup!",
  "Wasim said later that both balls were planned. Team-mate Aaqib Javed called it perfect reverse swing. England all out for 227… Pakistan won by 22 runs: their first World Cup!"),
 ("तैंतीस रन, तीन विकेट: मैन ऑफ़ द मैच वसीम। उनकी सबसे जादुई गेंद कौन-सी? कमेंट में बताइए। अगली कहानी: ऐशेज़ असल में है क्या? फ़ॉलो और सब्सक्राइब कीजिए!",
  "33 run, 3 wicket: Man of the Match Wasim. Unki sabse jaadui gend kaun-si? Comment mein bataiye. Agli kahani: Ashes asal mein hai kya? Follow aur subscribe kijiye!",
  "33 runs, 3 wickets: Man of the Match, Wasim. Which is his most magical ball? Tell us in the comments. Next: what are the Ashes, really? Follow and subscribe!"),
]
KEY = "hi_wasim92"; RATE = "+42%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* " + TITLE + " (Legends) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-30\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
