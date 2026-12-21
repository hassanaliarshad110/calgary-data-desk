#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "22 run, 1 gend: barish ka woh rule"; EN = "22 off 1 ball: the rain rule that changed cricket"
ROWS = [
 ("एक गेंद… और बाईस रन चाहिए! वर्ल्ड कप का सबसे अजीब स्कोरबोर्ड… वजह? बस बारह मिनट की बारिश!",
  "1 gend… aur 22 run chahiye! World Cup ka sabse ajeeb scoreboard… wajah? Bas 12 minute ki barish!",
  "One ball… and 22 runs needed! The strangest scoreboard of a World Cup… the reason? Just 12 minutes of rain!"),
 ("बाईस मार्च उन्नीस सौ बानवे, सिडनी। इंग्लैंड के सामने साउथ अफ़्रीका: उसका पहला वर्ल्ड कप।",
  "22 March 1992, Sydney. England ke saamne South Africa: uska pehla World Cup.",
  "22 March 1992, Sydney. England against South Africa, in their first World Cup."),
 ("इंग्लैंड: पैंतालीस ओवर में दो सौ बावन। ग्रेम हिक के तिरासी। साउथ अफ़्रीका तय वक़्त में पचास ओवर नहीं डाल पाया।",
  "England: 45 over mein 252. Graeme Hick ke 83. South Africa tay waqt mein 50 over nahin daal paaya.",
  "England: 252 in 45 overs. Graeme Hick made 83. South Africa did not bowl 50 overs in the allotted time."),
 ("जवाब में साउथ अफ़्रीका दो सौ इकतीस पर छह। तेरह गेंदों में बाईस रन चाहिए… तभी बारिश आ गई।",
  "Jawab mein South Africa 231 par 6. 13 gendon mein 22 run chahiye… tabhi barish aa gayi.",
  "In reply, South Africa were 231 for 6, needing 22 off 13 balls… and then the rain came."),
 ("बारह मिनट में दो ओवर कट गए। नियम: टारगेट से उतने ही रन घटेंगे, जितने इंग्लैंड के सबसे कम रन वाले दो ओवरों में बने थे… यानी सिर्फ़ एक!",
  "12 minute mein 2 over kat gaye. Rule: target se utne hi run ghatenge, jitne England ke sabse kam run wale 2 overon mein bane the… yaani sirf 1!",
  "In 12 minutes, 2 overs were lost. The rule: the target drops only by the runs England made in their 2 lowest-scoring overs… just 1!"),
 ("स्कोरबोर्ड पर आया: सात गेंदों में बाईस। फिर… एक गेंद में बाईस! असल में इक्कीस चाहिए थे, पर वो भी नामुमकिन।",
  "Scoreboard par aaya: 7 gendon mein 22. Phir… 1 gend mein 22! Asal mein 21 chahiye the, par woh bhi namumkin.",
  "The scoreboard showed: 22 off 7 balls. Then… 22 off 1 ball! It was really 21, but that was impossible too."),
 ("आख़िरी गेंद पर ब्रायन मैकमिलन ने एक रन लिया। इंग्लैंड उन्नीस रन से जीता। इसी मैच की वजह से बना नया हिसाब: डकवर्थ-लुईस।",
  "Aakhri gend par Brian McMillan ne 1 run liya. England 19 run se jeeta. Isi match ki wajah se bana naya hisaab: Duckworth-Lewis.",
  "Brian McMillan took a single off the last ball. England won by 19 runs. This match led to a new method: Duckworth-Lewis."),
 ("क्या साउथ अफ़्रीका के साथ नाइंसाफ़ी हुई? कमेंट में बताइए। अगली कहानी: दो हज़ार सात का टी ट्वेंटी फ़ाइनल और मिस्बाह का स्कूप। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Kya South Africa ke saath nainsaafi hui? Comment mein bataiye. Agli kahani: 2007 ka T20 final aur Misbah ka scoop. Follow aur subscribe kijiye!",
  "Was South Africa treated unfairly? Tell us in the comments. Next: the 2007 T20 final and Misbah's scoop. Follow and subscribe!"),
]
KEY = "hi_rain92"; RATE = "+25%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* England v South Africa, World Cup semi-final, Sydney, 22 March 1992 (Kaala Sach) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kaala Sach · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-21\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
