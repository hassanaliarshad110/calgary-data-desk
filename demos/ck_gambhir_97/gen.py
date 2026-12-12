#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "2011 final: Gambhir ke 97 jo sab bhool gaye"; EN = "2011 final: the 97 everyone forgets"
ROWS = [
 ("दो हज़ार ग्यारह फ़ाइनल: धोनी का छक्का सबको याद है… पर उससे पहले के सत्तानवे रन?",
  "2011 final: Dhoni ka chhakka sabko yaad hai… par usse pehle ke 97 run?",
  "The 2011 final: everyone remembers Dhoni's six… but the 97 runs before it?"),
 ("दो अप्रैल दो हज़ार ग्यारह, वानखेड़े। श्रीलंका: दो सौ चौहत्तर, जयवर्धने नाबाद एक सौ तीन। भारत को चाहिए दो सौ पचहत्तर।",
  "2 April 2011, Wankhede. Sri Lanka: 274, Jayawardene naabaad 103. Bharat ko chahiye 275.",
  "2 April 2011, Wankhede, Mumbai. Sri Lanka 274 for 6, Mahela Jayawardene 103 not out. India need 275."),
 ("पारी की दूसरी ही गेंद: सहवाग आउट। फिर सचिन तेंदुलकर भी अठारह पर आउट। स्कोर: इकतीस पर दो।",
  "Pari ki doosri hi gend: Sehwag out. Phir Sachin Tendulkar bhi 18 par out. Score: 31 par 2.",
  "Second ball of the innings: Sehwag out, lbw to Malinga. Then Sachin Tendulkar goes too, for 18. India 31 for 2."),
 ("क्रीज़ पर गौतम गंभीर। पहले विराट कोहली के साथ तिरासी रन जोड़े।",
  "Crease par Gautam Gambhir. Pehle Virat Kohli ke saath 83 run jode.",
  "At the crease: Gautam Gambhir. First, he adds 83 with Virat Kohli."),
 ("फिर कप्तान धोनी, युवराज से पहले ख़ुद उतरे। गंभीर के साथ एक सौ नौ रन जोड़े।",
  "Phir captain Dhoni, Yuvraj se pehle khud utre. Gambhir ke saath 109 run jode.",
  "Then captain MS Dhoni walked in himself, ahead of Yuvraj Singh. With Gambhir, he added 109."),
 ("शतक सिर्फ़ तीन रन दूर… गंभीर आगे बढ़कर मारने गए, और थिसारा परेरा ने बोल्ड कर दिया! सत्तानवे रन, एक सौ बाईस गेंद।",
  "Shatak sirf 3 run door… Gambhir aage badhkar maarne gaye, aur Thisara Perera ne bowled kar diya! 97 run, 122 gend.",
  "Three short of a hundred… Gambhir charged down the pitch, and Thisara Perera bowled him! 97 off 122 balls."),
 ("तब जीत सिर्फ़ बावन रन दूर थी। धोनी ने छक्के से मैच ख़त्म किया: नाबाद इक्यानवे। अट्ठाईस साल बाद वर्ल्ड कप भारत का!",
  "Tab jeet sirf 52 run door thi. Dhoni ne chhakke se match khatm kiya: naabaad 91. 28 saal baad World Cup Bharat ka!",
  "By then India needed only 52. Dhoni finished it with a six: 91 not out. After 28 years, the World Cup was India's!"),
 ("दो हज़ार सात के टी-ट्वेंटी वर्ल्ड कप फ़ाइनल में भी भारत के टॉप स्कोरर गंभीर ही थे। आपके लिए दो हज़ार ग्यारह का हीरो कौन? कमेंट में बताइए। अगली कहानी: रोहित शर्मा के दो सौ चौंसठ। फ़ॉलो कीजिए!",
  "2007 ke T20 World Cup final mein bhi Bharat ke top scorer Gambhir hi the. Aapke liye 2011 ka hero kaun? Comment mein bataiye. Agli kahani: Rohit Sharma ke 264. Follow kijiye!",
  "In the 2007 T20 World Cup final too, India's top scorer was Gambhir, with 75. Who is your hero of the 2011 final? Tell us in the comments. Next: Rohit Sharma's 264. Follow for more."),
]
KEY = "hi_gambhir"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Gambhir's 97, 2011 World Cup final (Aakhri Gend) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Aakhri Gend · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-12\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
