#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Ek taang par 201: Maxwell vs Afghanistan"; EN = "201* on one leg: Maxwell vs Afghanistan"
ROWS = [
 ("एक टाँग पर… दो सौ एक रन? वर्ल्ड कप दो हज़ार तेईस में ग्लेन मैक्सवेल ने लगभग यही किया।",
  "Ek taang par… 201 run? World Cup 2023 mein Glenn Maxwell ne lagbhag yahi kiya.",
  "201 runs… on one leg? At the 2023 World Cup, Glenn Maxwell very nearly did just that."),
 ("सात नवंबर, मुंबई। अफ़ग़ानिस्तान: दो सौ इक्यानवे। इब्राहिम ज़दरान का शतक… वर्ल्ड कप में अफ़ग़ानिस्तान का पहला।",
  "7 November, Mumbai. Afghanistan: 291. Ibrahim Zadran ka shatak… World Cup mein Afghanistan ka pehla.",
  "7 November, Mumbai. Afghanistan: 291. A hundred for Ibrahim Zadran… Afghanistan's first at a World Cup."),
 ("जवाब में ऑस्ट्रेलिया: इक्यानवे पर सात आउट! जीत अभी दो सौ एक रन दूर। क्रीज़ पर मैक्सवेल… और कप्तान पैट कमिंस।",
  "Jawab mein Australia: 91 par 7 out! Jeet abhi 201 run door. Crease par Maxwell… aur kaptaan Pat Cummins.",
  "In reply, Australia: 91 for 7! Victory still 201 runs away. At the crease, Maxwell… and captain Pat Cummins."),
 ("तैंतीस पर मैक्सवेल का आसान कैच छूटा। शतक के बाद क्रैम्प आए… वे ज़मीन पर गिर पड़े। ज़ैम्पा पैड पहनकर तैयार थे।",
  "33 par Maxwell ka aasaan catch chhoota. Shatak ke baad cramp aaye… woh zameen par gir pade. Zampa pad pehenkar taiyaar the.",
  "On 33, Maxwell was dropped off an easy chance. After his hundred came the cramps… he fell to the ground. Zampa was padded up, ready."),
 ("पर मैक्सवेल उठे। पैर हिल नहीं रहे थे… तो खड़े-खड़े चौके-छक्के। दूसरे छोर पर कमिंस: अड़सठ गेंदों में बारह रन।",
  "Par Maxwell uthe. Pair hil nahin rahe the… to khade-khade chauke-chhakke. Doosre chhor par Cummins: 68 gendon mein 12 run.",
  "But Maxwell got up. His feet would not move… so: fours and sixes, standing still. At the other end, Cummins: 12 runs off 68 balls."),
 ("सैंतालीसवाँ ओवर। जीत के लिए इक्कीस रन… और दोहरे शतक के लिए भी इक्कीस। फिर छक्का, छक्का, चौका… और छक्का!",
  "47th over. Jeet ke liye 21 run… aur dohre shatak ke liye bhi 21. Phir chhakka, chhakka, chauka… aur chhakka!",
  "The 47th over. 21 to win… and 21 for his double hundred too. Then six, six, four… and six!"),
 ("दो सौ एक नॉट आउट: एक सौ अट्ठाईस गेंद, इक्कीस चौके, दस छक्के। वनडे चेज़ का पहला दोहरा शतक। ऑस्ट्रेलिया सेमीफ़ाइनल में।",
  "201 not out: 128 gend, 21 chauke, 10 chhakke. ODI chase ka pehla dohra shatak. Australia semi-final mein.",
  "201 not out: 128 balls, 21 fours, 10 sixes. The first double hundred in an ODI chase. Australia into the semi-finals."),
 ("कमिंस ने इसे सबसे महान वनडे पारी कहा। और आप? कमेंट में बताइए। अगली कहानी: स्टंप, गोल्फ़ बॉल और पानी की टंकी… ब्रैडमैन की ट्रेनिंग। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Cummins ne ise sabse mahaan ODI paari kaha. Aur aap? Comment mein bataiye. Agli kahani: stump, golf ball aur paani ki tanki… Bradman ki training. Follow aur subscribe kijiye!",
  "Cummins called it the greatest ODI innings ever. And you? Tell us in the comments. Next: a stump, a golf ball and a water tank… how Bradman trained. Follow and subscribe!"),
]
KEY = "hi_maxwell201"; RATE = "+28%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Glenn Maxwell's 201 not out, Australia v Afghanistan, World Cup, Wankhede Stadium, Mumbai, 7 November 2023 (Aakhri Gend) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Aakhri Gend · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-24\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
