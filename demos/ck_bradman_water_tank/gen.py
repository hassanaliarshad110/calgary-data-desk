#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Paani ki tanki, golf ball aur stump: Bradman ki training"; EN = "A golf ball, a stump and a water tank: how Bradman trained"
ROWS = [
 ("इस बच्चे के हाथ में बल्ला नहीं… स्टंप है। और गेंद? गोल्फ़ की! आगे चलकर यही बना… डॉन ब्रैडमैन।",
  "Is bachche ke haath mein balla nahin… stump hai. Aur gend? Golf ki! Aage chalkar yahi bana… Don Bradman.",
  "This boy isn't holding a bat… it's a stump. And the ball? A golf ball! He grew up to be… Don Bradman."),
 ("उन्नीस सौ ग्यारह। ब्रैडमैन परिवार ऑस्ट्रेलिया के बाउरल आया। घर के पीछे, ईंटों के गोल स्टैंड पर, पानी की टंकी थी।",
  "1911. Bradman parivaar Australia ke Bowral aaya. Ghar ke peechhe, eenton ke gol stand par, paani ki tanki thi.",
  "1911. The Bradman family moved to Bowral, Australia. Behind the house, on a round brick stand, stood a water tank."),
 ("डॉन अक्सर अकेले खेलते। गोल्फ़ बॉल टंकी के स्टैंड पर फेंकते… और लौटती गेंद को स्टंप से मारते। पीछे का दरवाज़ा: उनका विकेट।",
  "Don aksar akele khelte. Golf ball tanki ke stand par phenkte… aur lautti gend ko stump se maarte. Peechhe ka darwaza: unka wicket.",
  "Don often played alone. He threw a golf ball at the tank stand… and hit the rebound with a stump. The door behind him was his wicket."),
 ("गेंद तेज़ लौटती, हर बार अलग तरफ़। बल्ला क़रीब ग्यारह सेंटीमीटर चौड़ा होता है… और स्टंप? चार से भी कम!",
  "Gend tez lautti, har baar alag taraf. Balla qareeb 11 centimetre chauda hota hai… aur stump? 4 se bhi kam!",
  "The ball came back fast, a different way every time. A bat is about 11 cm wide… a stump? Under 4!"),
 ("वे घंटों यही करते। बाद में ब्रैडमैन ने माना: मेरे लिए यह बस मज़ा था… पर शायद नज़र की बेहतरीन ट्रेनिंग भी।",
  "Woh ghanton yahi karte. Baad mein Bradman ne maana: mere liye yeh bas maza tha… par shayad nazar ki behtareen training bhi.",
  "He kept at it for hours. Bradman said later: for me it was only fun… but probably great training for my eyesight too."),
 ("बारह साल की उम्र में, स्कूल के लिए पहला शतक: एक सौ पंद्रह नॉट आउट। पूरी टीम के रन? सिर्फ़ एक सौ छप्पन।",
  "12 saal ki umr mein, school ke liye pehla shatak: 115 not out. Poori team ke run? Sirf 156.",
  "At 12, his first hundred, for his school: 115 not out. The whole team's total? Just 156."),
 ("फिर टेस्ट क्रिकेट: बावन टेस्ट, छह हज़ार नौ सौ छियानवे रन। एवरेज निन्यानवे पॉइंट नौ चार… आज भी रिकॉर्ड।",
  "Phir Test cricket: 52 Test, 6,996 run. Average 99.94… aaj bhi record.",
  "Then Test cricket: 52 Tests, 6,996 runs. Average 99.94… still the record."),
 ("उन्नीस सौ बत्तीस की एक फ़िल्म में ब्रैडमैन ने यह खेल ख़ुद दिखाया। आप कर पाएँगे? कमेंट में बताइए। अगली कहानी: बॉक्सिंग डे उन्नीस सौ पंचानवे… मुरलीधरन को नो-बॉल क्यों? फ़ॉलो और सब्सक्राइब कीजिए!",
  "1932 ki ek film mein Bradman ne yeh khel khud dikhaya. Aap kar paenge? Comment mein bataiye. Agli kahani: Boxing Day 1995… Muralitharan ko no-ball kyun? Follow aur subscribe kijiye!",
  "In a 1932 film, Bradman showed the game himself. Could you do it? Tell us in the comments. Next: Boxing Day 1995… why was Muralitharan no-balled? Follow and subscribe!"),
]
KEY = "hi_bradmantank"; RATE = "+30%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Young Don Bradman's golf ball, stump and water tank game, Bowral, New South Wales (Origin Story) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Origin Story · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-25\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
