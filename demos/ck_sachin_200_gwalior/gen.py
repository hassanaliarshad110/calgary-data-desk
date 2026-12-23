#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "200*: Sachin ka pehla double"; EN = "200*: the first men's ODI double hundred"
ROWS = [
 ("वनडे में दो सौ रन? उनतालीस साल तक पुरुषों के वनडे में कोई वहाँ नहीं पहुँचा। फिर आए सचिन।",
  "ODI mein 200 run? 39 saal tak purushon ke ODI mein koi wahan nahin pahuncha. Phir aaye Sachin.",
  "200 runs in an ODI? For 39 years nobody in men's ODIs got there. Then came Sachin."),
 ("चौबीस फ़रवरी दो हज़ार दस, ग्वालियर। भारत बनाम साउथ अफ़्रीका। छत्तीस साल के सचिन ओपनिंग करने उतरे।",
  "24 February 2010, Gwalior. Bharat banaam South Africa. 36 saal ke Sachin opening karne utre.",
  "24 February 2010, Gwalior. India v South Africa. Sachin, 36, walked out to open."),
 ("रिकॉर्ड था एक सौ चौरानवे: पाकिस्तान के सईद अनवर और ज़िम्बाब्वे के चार्ल्स कोवेंट्री। सचिन ने नब्बे गेंदों में शतक बनाया।",
  "Record tha 194: Pakistan ke Saeed Anwar aur Zimbabwe ke Charles Coventry. Sachin ne 90 gendon mein shatak banaya.",
  "The record was 194: Pakistan's Saeed Anwar and Zimbabwe's Charles Coventry. Sachin reached his hundred in 90 balls."),
 ("डेढ़ सौ के बाद क्रैम्प आए, पर रनर नहीं लिया। छियालीसवें ओवर में रिकॉर्ड टूटा… और सचिन ने बल्ला तक नहीं उठाया।",
  "150 ke baad cramp aaye, par runner nahin liya. 46th over mein record toota… aur Sachin ne balla tak nahin uthaya.",
  "After 150 came the cramps, but he took no runner. In the 46th over the record fell… and Sachin did not even raise his bat."),
 ("आख़िरी तीस गेंदों में सचिन को सिर्फ़ नौ मिलीं। धोनी छक्के लगा रहे थे… और सचिन एक सौ निन्यानवे पर खड़े थे।",
  "Aakhri 30 gendon mein Sachin ko sirf 9 milin. Dhoni chhakke laga rahe the… aur Sachin 199 par khade the.",
  "Of the last 30 balls Sachin got only 9. Dhoni was hitting sixes… and Sachin stood on 199."),
 ("पचासवाँ ओवर, तीसरी गेंद। पॉइंट की तरफ़ एक रन… दो सौ नॉट आउट! पुरुषों के वनडे का पहला दोहरा शतक।",
  "50th over, teesri gend. Point ki taraf ek run… 200 not out! Purushon ke ODI ka pehla dohra shatak.",
  "50th over, third ball. A single towards point… 200 not out! The first double hundred in men's ODIs."),
 ("एक सौ सैंतालीस गेंद, पच्चीस चौके, तीन छक्के। भारत एक सौ तिरपन रन से जीता। सचिन ने यह पारी भारत के लोगों के नाम की।",
  "147 gend, 25 chauke, 3 chhakke. Bharat 153 run se jeeta. Sachin ne yeh paari Bharat ke logon ke naam ki.",
  "147 balls, 25 fours, 3 sixes. India won by 153 runs. Sachin dedicated the innings to the people of India."),
 ("आज पुरुषों के वनडे में कई दोहरे शतक हैं… पर पहला हमेशा सचिन का रहेगा। सबसे महान वनडे पारी कौन सी? कमेंट में बताइए। अगली कहानी: मैक्सवेल के दो सौ एक। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aaj purushon ke ODI mein kai dohre shatak hain… par pehla hamesha Sachin ka rahega. Sabse mahaan ODI paari kaun si? Comment mein bataiye. Agli kahani: Maxwell ke 201. Follow aur subscribe kijiye!",
  "Today there are several double hundreds in men's ODIs… but the first will always be Sachin's. Which is the greatest ODI innings? Tell us in the comments. Next: Maxwell's 201. Follow and subscribe!"),
]
KEY = "hi_sachin200"; RATE = "+28%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Sachin Tendulkar's 200 not out, India v South Africa, 2nd ODI, Gwalior, 24 February 2010 (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-23\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
