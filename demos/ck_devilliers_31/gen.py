#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "31 gend mein 100: AB de Villiers"; EN = "A hundred in 31 balls: AB de Villiers"
ROWS = [
 ("इकतीस गेंदों में शतक! वनडे का सबसे तेज़ शतक… और बल्लेबाज़ उनतालीसवें ओवर में उतरा था!",
  "31 gendon mein shatak! ODI ka sabse tez shatak… aur ballebaaz 39ve over mein utra tha!",
  "A hundred in 31 balls! The fastest in ODIs… and the batter walked in in the 39th over!"),
 ("अठारह जनवरी दो हज़ार पंद्रह, जोहानिसबर्ग। वेस्ट इंडीज़ के ख़िलाफ़ हाशिम अमला और राइली रूसो: पहले विकेट के लिए दो सौ सैंतालीस रन।",
  "18 January 2015, Johannesburg. West Indies ke khilaaf Hashim Amla aur Rilee Rossouw: pehle wicket ke liye 247 run.",
  "18 January 2015, Johannesburg. Against West Indies, Hashim Amla and Rilee Rossouw: 247 for the first wicket."),
 ("ग्यारह ओवर, तीन गेंदें बाक़ी। कप्तान एबी डिविलियर्स ने सोचा, शायद डेविड मिलर को जाना चाहिए… पर उतरे ख़ुद।",
  "11 over, 3 gendein baaqi. Kaptaan AB de Villiers ne socha, shayad David Miller ko jaana chahiye… par utre khud.",
  "11 overs and 3 balls left. Captain AB de Villiers wondered if David Miller should go in… but went in himself."),
 ("सोलह गेंदों में पचास: तब तक वनडे का सबसे तेज़ अर्धशतक! सनथ जयसूर्या का सत्रह गेंदों का रिकॉर्ड टूटा।",
  "16 gendon mein 50: tab tak ODI ka sabse tez ardhshatak! Sanath Jayasuriya ka 17 gendon ka record toota.",
  "Fifty in 16 balls: the fastest ODI fifty up to then! Sanath Jayasuriya's 17-ball record was broken."),
 ("चालीस मिनट में… इकतीसवीं गेंद पर छक्का, शतक पूरा! कोरी एंडरसन का छत्तीस गेंदों का रिकॉर्ड भी टूटा।",
  "40 minute mein… 31vi gend par chhakka, shatak poora! Corey Anderson ka 36 gendon ka record bhi toota.",
  "In 40 minutes… a six off the 31st ball, and the hundred was up! Corey Anderson's 36-ball record was broken too."),
 ("चौवालीस गेंदों में एक सौ उनचास: नौ चौके, सोलह छक्के! साउथ अफ़्रीका चार सौ उनतालीस पर दो… एक सौ अड़तालीस रन से जीत।",
  "44 gendon mein 149: 9 chauke, 16 chhakke! South Africa 439 par 2… 148 run se jeet.",
  "149 off 44 balls: 9 fours, 16 sixes! South Africa 439 for 2… a win by 148 runs."),
 ("शाहिद अफ़रीदी का सैंतीस गेंदों का रिकॉर्ड सत्रह साल चला। एंडरसन का, बस एक साल सत्रह दिन। और एबी का? क़रीब बारह साल बाद भी क़ायम।",
  "Shahid Afridi ka 37 gendon ka record 17 saal chala. Anderson ka, bas 1 saal 17 din. Aur AB ka? Qareeb 12 saal baad bhi qaayam.",
  "Shahid Afridi's 37-ball record lasted 17 years. Anderson's, just 1 year and 17 days. And AB's? Nearly 12 years on, it still stands."),
 ("इकतीस से कम गेंदों में शतक कौन बनाएगा? कमेंट में बताइए। अगली कहानी: उन्नीस सौ बानवे का सेमीफ़ाइनल और बारिश का वो नियम। फ़ॉलो और सब्सक्राइब कीजिए!",
  "31 se kam gendon mein shatak kaun banayega? Comment mein bataiye. Agli kahani: 1992 ka semi-final aur barish ka woh rule. Follow aur subscribe kijiye!",
  "Who will make a hundred in fewer than 31 balls? Tell us in the comments. Next: the 1992 semi-final and that rain rule. Follow and subscribe!"),
]
KEY = "hi_abd31"; RATE = "+25%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* South Africa v West Indies, 2nd ODI, Wanderers, Johannesburg, 18 January 2015 (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-20\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
