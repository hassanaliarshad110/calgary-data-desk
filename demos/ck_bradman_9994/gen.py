#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Bradman ko sirf 4 run chahiye the… phir kya hua?"; EN = "Bradman needed 4 runs for a 100 average. Then this happened."
ROWS = [
 ("बस चार रन, और एवरेज होता पूरा सौ। लेकिन दूसरी ही गेंद पर, बोल्ड!",
  "Bas 4 run, aur average hota poora 100. Lekin doosri hi gend par, bowled!",
  "Just 4 more runs and his Test average would have been 100. Second ball: bowled."),
 ("चौदह अगस्त उन्नीस सौ अड़तालीस, लंदन का ओवल। डॉन ब्रैडमैन का आख़िरी टेस्ट।",
  "14 August 1948, London ka Oval. Don Bradman ka aakhri Test.",
  "14 August 1948, The Oval, London. Don Bradman's last Test."),
 ("इंग्लैंड सिर्फ़ बावन पर ऑल आउट। ऑस्ट्रेलिया, एक सौ सत्रह पर एक, और ब्रैडमैन मैदान में आए।",
  "England sirf 52 par all out. Australia, 117 par 1, aur Bradman maidan mein aaye.",
  "England were all out for 52. Australia were 117 for 1 when Bradman walked out to bat."),
 ("दर्शक खड़े होकर तालियाँ बजाते रहे। इंग्लैंड के कप्तान यार्डली ने हाथ मिलाया, और थ्री चियर्स दिलवाए।",
  "Darshak khade hokar taaliyan bajate rahe. England ke captain Yardley ne haath milaya, aur three cheers dilwaye.",
  "The crowd stood and applauded. England's captain Norman Yardley shook his hand and led three cheers."),
 ("करियर में छह हज़ार नौ सौ छियानवे रन। एवरेज सौ के लिए, बस चार रन और।",
  "Career mein 6,996 run. Average 100 ke liye, bas 4 run aur.",
  "6,996 Test runs in his career. For an average of 100, he needed just 4 more."),
 ("गेंदबाज़, लेग स्पिनर एरिक हॉलीज़। पहली गेंद, रोक ली। दूसरी, गुगली, और बोल्ड! ज़ीरो पर आउट!",
  "Gendbaaz, leg-spinner Eric Hollies. Pehli gend, rok li. Doosri, googly, aur bowled! Zero par out!",
  "The bowler: leg-spinner Eric Hollies. Bradman played the first ball. The second, a googly, bowled him for 0."),
 ("ऑस्ट्रेलिया पारी से जीता, दोबारा बल्लेबाज़ी नहीं मिली। एवरेज हमेशा के लिए, निन्यानवे पॉइंट नौ चार।",
  "Australia pari se jeeta, dobara batting nahi mili. Average hamesha ke liye: 99.94.",
  "Australia won by an innings, so he never batted again. His average stayed at 99.94 for ever."),
 ("क्या कोई इसके क़रीब भी पहुँचेगा? कमेंट में बताइए। अगली कहानियों में, युवराज के छह छक्के। फ़ॉलो कीजिए!",
  "Kya koi iske kareeb bhi pahunchega? Comment mein bataiye. Agli kahaniyon mein: Yuvraj ke 6 chhakke. Follow kijiye!",
  "Will anyone even get close to it? Tell us in the comments. Next: Yuvraj's six sixes, coming soon. Follow for more."),
]
KEY = "hi_brad"; RATE = "+12%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Bradman's last Test innings (The Oval, 14 Aug 1948) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-11-30\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
