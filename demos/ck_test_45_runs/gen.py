#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "1877 aur 1977: 100 saal baad bhi wahi 45 run"; EN = "1877 and 1977: the same result, 100 years apart"
ROWS = [
 ("सौ साल का फ़ासला, दो टेस्ट, और नतीजा बिल्कुल एक जैसा!",
  "100 saal ka faasla, 2 Test, aur nateeja bilkul ek jaisa!",
  "A hundred years apart, two Tests, and exactly the same result."),
 ("मार्च अठारह सौ सतहत्तर, मेलबर्न। ऑस्ट्रेलिया बनाम इंग्लैंड, जिसे आज पहला टेस्ट माना जाता है।",
  "March 1877, Melbourne. Australia banaam England, jise aaj pehla Test maana jaata hai.",
  "March 1877, Melbourne. Australia v England: the match now recognised as the first Test."),
 ("चार्ल्स बैनरमैन ने एक सौ पैंसठ रन बनाए, टेस्ट का पहला शतक। फिर उँगली पर गेंद लगी, और रिटायर हर्ट।",
  "Charles Bannerman ne 165 run banaye: Test ka pehla shatak. Phir ungli par gend lagi, aur retired hurt.",
  "Charles Bannerman made 165, the first Test hundred. Then a ball split his finger and he retired hurt."),
 ("इंग्लैंड को चाहिए थे एक सौ चौवन, पर टीम एक सौ आठ पर आउट। ऑस्ट्रेलिया पैंतालीस रन से जीता।",
  "England ko chahiye the 154, par team 108 par out. Australia 45 run se jeeta.",
  "England needed 154 to win, but were all out for 108. Australia won by 45 runs."),
 ("सौ साल बाद, मार्च उन्नीस सौ सतहत्तर। वही मैदान, वही टीमें: सेंटेनरी टेस्ट।",
  "100 saal baad, March 1977. Wahi maidan, wahi teamein: Centenary Test.",
  "A hundred years later, March 1977. The same ground, the same two teams: the Centenary Test."),
 ("टारगेट चार सौ तिरसठ। डेरेक रैंडल ने एक सौ चौहत्तर रन बनाए, पर डेनिस लिली ने मैच में ग्यारह विकेट लिए।",
  "Target 463. Derek Randall ne 174 run banaye, par Dennis Lillee ne match mein 11 wicket liye.",
  "The target: 463. Derek Randall made 174, but Dennis Lillee took 11 wickets in the match."),
 ("इंग्लैंड चार सौ सत्रह पर आउट। ऑस्ट्रेलिया फिर जीता, फिर ठीक पैंतालीस रन से!",
  "England 417 par out. Australia phir jeeta, phir theek 45 run se!",
  "England were all out for 417. Australia won again, and again by exactly 45 runs."),
 ("दो हज़ार सत्ताईस में इसी मैदान पर डेढ़ सौ साल का टेस्ट है। इस बार फ़र्क़ कितना? कमेंट में बताइए। अगली कहानी, जॉन्टी रोड्स की उड़ान। फ़ॉलो कीजिए!",
  "2027 mein isi maidan par 150 saal ka Test hai. Is baar farq kitna? Comment mein bataiye. Agli kahani: Jonty Rhodes ki udaan. Follow kijiye!",
  "In 2027 the same ground hosts the 150th Anniversary Test. What will the margin be this time? Tell us in the comments. Next: the flight of Jonty Rhodes. Follow for more."),
]
KEY = "hi_t45"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* 1877 and 1977: the first Test and the Centenary Test, both won by 45 runs — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Origin Story · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-03\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
