#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "1996: Sri Lanka ne cricket khelne ka tareeka badal diya"; EN = "1996: how Sri Lanka changed the game"
ROWS = [
 ("तीन ओवर में बयालीस रन! उन्नीस सौ छियानवे में वनडे ऐसे शुरू नहीं होते थे…",
  "3 over mein 42 run! 1996 mein ODI aise shuru nahin hote the…",
  "42 runs in three overs! In 1996, ODIs just did not start like this…"),
 ("तब पहले पंद्रह ओवर अक्सर सँभलकर खेले जाते थे। हालाँकि घेरे के बाहर सिर्फ़ दो फ़ील्डर रह सकते थे।",
  "Tab pehle 15 over aksar sambhalkar khele jaate the. Halaanki ghere ke bahar sirf 2 fielder reh sakte the.",
  "Back then, teams usually began with caution. Yet in the first 15 overs only two fielders were allowed outside the circle."),
 ("कप्तान अर्जुन रणतुंगा की श्रीलंका ने उल्टा किया। जयसूर्या और कालूवितरणा: पहली गेंद से हमला!",
  "Kaptaan Arjuna Ranatunga ki Sri Lanka ne ulta kiya. Jayasuriya aur Kaluwitharana: pehli gend se hamla!",
  "Arjuna Ranatunga's Sri Lanka did the opposite. Openers Sanath Jayasuriya and Romesh Kaluwitharana attacked from the very first ball!"),
 ("दिल्ली में भारत ने दो सौ इकहत्तर बनाए। जवाब में पहले तीन ओवर में बयालीस रन! श्रीलंका छह विकेट से जीता।",
  "Dilli mein Bharat ne 271 banaye. Jawab mein pehle 3 over mein 42 run! Sri Lanka 6 wicket se jeeta.",
  "In Delhi, India made 271, with Sachin Tendulkar's 137. The reply: 42 off the first three overs! Sri Lanka won by 6 wickets."),
 ("क्वार्टर फ़ाइनल में जयसूर्या: सिर्फ़ चवालीस गेंदों में बयासी रन। तेरहवें ओवर में ही स्कोर एक सौ तेरह!",
  "Quarter-final mein Jayasuriya: sirf 44 gendon mein 82 run. 13ve over mein hi score 113!",
  "In the quarter-final against England, Jayasuriya hit 82 off just 44 balls. By the 13th over the score was already 113!"),
 ("फ़ाइनल, लाहौर। ऑस्ट्रेलिया: दो सौ इकतालीस। दोनों ओपनर जल्दी आउट… पर अरविंद डी सिल्वा: नाबाद एक सौ सात!",
  "Final, Lahore. Australia: 241. Dono opener jaldi out… par Aravinda de Silva: naabaad 107!",
  "The final, Lahore, 17 March 1996. Australia: 241 for 7. This time both openers fell early… but Aravinda de Silva made 107 not out."),
 ("श्रीलंका सात विकेट से जीता। जो टीम पहले कभी वर्ल्ड कप सेमीफ़ाइनल तक नहीं पहुँची थी, वो चैंपियन बन गई!",
  "Sri Lanka 7 wicket se jeeta. Jo team pehle kabhi World Cup semi-final tak nahin pahunchi thi, wo champion ban gayi!",
  "Sri Lanka won by 7 wickets. A team that had never before reached a World Cup semi-final were the champions!"),
 ("और वनडे की शुरुआत हमेशा के लिए बदल गई। सबसे ख़तरनाक ओपनिंग जोड़ी कौन सी है? कमेंट में बताइए। अगली कहानी: गेंद स्विंग क्यों होती है? फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aur ODI ki shuruaat hamesha ke liye badal gayi. Sabse khatarnak opening jodi kaun si hai? Comment mein bataiye. Agli kahani: gend swing kyun hoti hai? Follow aur subscribe kijiye!",
  "And the way an ODI innings begins changed for good. Which is the most dangerous opening pair of all? Tell us in the comments. Next: why does a cricket ball swing? Follow and subscribe!"),
]
KEY = "hi_sl96"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* 1996: how Sri Lanka changed the way an ODI innings begins (Underdog) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Underdog · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-14\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
