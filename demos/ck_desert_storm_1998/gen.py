#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Desert Storm: retili aandhi aur Sachin"; EN = "Desert Storm: Sachin vs a sandstorm"
ROWS = [
 ("रेत की आँधी ने मैच रोक दिया… और जब खेल लौटा, तो असली तूफ़ान आया। नाम? सचिन तेंदुलकर।",
  "Ret ki aandhi ne match rok diya… aur jab khel lauta, to asli toofan aaya. Naam? Sachin Tendulkar.",
  "A sandstorm stopped the match… and when play came back, the real storm arrived. Its name? Sachin Tendulkar."),
 ("बाईस अप्रैल उन्नीस सौ अट्ठानवे, शारजाह। ऑस्ट्रेलिया: दो सौ चौरासी रन। माइकल बेवन नाबाद एक सौ एक, मार्क वॉ इक्यासी।",
  "22 April 1998, Sharjah. Australia: 284 run. Michael Bevan naabaad 101, Mark Waugh 81.",
  "22 April 1998, Sharjah. Australia: 284. Michael Bevan 101 not out, Mark Waugh 81."),
 ("भारत के सामने दो लक्ष्य थे। जीत के लिए दो सौ पचासी… और न्यूज़ीलैंड को रन रेट में पछाड़कर फ़ाइनल में जाने के लिए दो सौ चौवन।",
  "Bharat ke saamne do lakshya the. Jeet ke liye 285… aur New Zealand ko run rate mein pachhaadkar final mein jaane ke liye 254.",
  "India had two targets. 285 to win… and 254 to pass New Zealand on run rate and reach the final."),
 ("फिर रेत की आँधी आई। क़रीब पच्चीस मिनट खेल रुका, चार ओवर कट गए। नया हिसाब: छियालीस ओवर में जीत के लिए दो सौ छिहत्तर, फ़ाइनल के लिए दो सौ सैंतीस।",
  "Phir ret ki aandhi aayi. Qareeb 25 minute khel ruka, 4 over kat gaye. Naya hisaab: 46 over mein jeet ke liye 276, final ke liye 237.",
  "Then the sandstorm came. Play stopped for about 25 minutes and four overs were lost. The new sums: 276 in 46 overs to win, 237 for the final."),
 ("खेल लौटा… और चौबीस साल के सचिन ऑस्ट्रेलिया के गेंदबाज़ों पर टूट पड़े। पूरी पारी में नौ चौके, पाँच छक्के!",
  "Khel lauta… aur 24 saal ke Sachin Australia ke gendbaazon par toot pade. Poori paari mein 9 chauke, 5 chhakke!",
  "Play came back… and Sachin, aged 24, tore into Australia's bowlers. In the whole innings: nine fours, five sixes!"),
 ("एक सौ इकतीस गेंदों में एक सौ तैंतालीस रन। जब सचिन आउट हुए, स्कोर था दो सौ बयालीस… दो सौ सैंतीस पार। भारत फ़ाइनल में!",
  "131 gendon mein 143 run. Jab Sachin out hue, score tha 242… 237 paar. Bharat final mein!",
  "143 runs off 131 balls. When Sachin was out, the score was 242… past 237. India were in the final!"),
 ("भारत वह मैच हार गया, पर मैन ऑफ़ द मैच सचिन ही बने। दो दिन बाद, अपने पच्चीसवें जन्मदिन पर, फ़ाइनल में फिर शतक: एक सौ चौंतीस… और भारत चैंपियन!",
  "Bharat woh match haar gaya, par Man of the Match Sachin hi bane. Do din baad, apne 25ve janmdin par, final mein phir shatak: 134… aur Bharat champion!",
  "India lost that match, but Sachin was Man of the Match. Two days later, on his 25th birthday, another hundred in the final: 134… and India were champions!"),
 ("सचिन की सबसे महान वनडे पारी कौन-सी? कमेंट में बताइए। अगली कहानी: अफ़ग़ानिस्तान… रिफ़्यूजी कैंप से वर्ल्ड कप तक। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Sachin ki sabse mahaan ODI paari kaun-si? Comment mein bataiye. Agli kahani: Afghanistan… refugee camp se World Cup tak. Follow aur subscribe kijiye!",
  "Which is Sachin's greatest ODI innings? Tell us in the comments. Next: Afghanistan… from refugee camps to the World Cup. Follow and subscribe!"),
]
KEY = "hi_desert98"; RATE = "+41%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Desert Storm: Sachin Tendulkar 143, India v Australia, Sharjah, 22 April 1998 (Legends) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-28\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
