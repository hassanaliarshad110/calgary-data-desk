#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Reverse swing: purani gend ulti kyun ghoomti hai?"; EN = "Reverse swing: why does an old ball swing the 'wrong' way?"
ROWS = [
 ("पुरानी, घिसी हुई गेंद… और स्विंग उल्टी तरफ़! ये है रिवर्स स्विंग।",
  "Purani, ghisi hui gend… aur swing ulti taraf! Yeh hai reverse swing.",
  "An old, worn ball… that swings the opposite way. This is reverse swing."),
 ("नई गेंद उसी तरफ़ स्विंग होती है, जिधर उसकी सीम का रुख़ हो।",
  "Nayi gend usi taraf swing hoti hai, jidhar uski seam ka rukh ho.",
  "A new ball swings the way its seam is pointing."),
 ("मगर गेंद पुरानी और खुरदरी हो, रफ़्तार तेज़… तो वही गेंद सीम की उल्टी तरफ़ मुड़ जाती है!",
  "Magar gend purani aur khurdari ho, raftaar tez… to wahi gend seam ki ulti taraf mud jaati hai!",
  "But make the ball old and rough, and bowl it fast… and the same ball swings against the seam."),
 ("क्यों? तेज़ रफ़्तार पर सीम अपनी तरफ़ की हवा की परत को कमज़ोर कर देती है। वो पहले छूटती है, और गेंद उल्टी तरफ़ धकेल दी जाती है।",
  "Kyun? Tez raftaar par seam apni taraf ki hawa ki parat ko kamzor kar deti hai. Woh pehle chhootti hai, aur gend ulti taraf dhakel di jaati hai.",
  "Why? At high speed the seam weakens the layer of air on its own side. That layer lets go first, and the ball is pushed the other way."),
 ("वैज्ञानिक रबिंद्र मेहता के मुताबिक़, नई गेंद क़रीब एक सौ सैंतीस किलोमीटर प्रति घंटा से ऊपर ही रिवर्स होती है। खुरदरी गेंद, उससे कम पर।",
  "Scientist Rabindra Mehta ke mutabiq, nayi gend qareeb 137 km/h se oopar hi reverse hoti hai. Khurdari gend, usse kam par.",
  "According to scientist Rabindra Mehta, a new ball reverses only above about 137 km/h (85 mph). A rough ball does it at lower speeds."),
 ("इसके पायनियर माने जाते हैं पाकिस्तान के सरफ़राज़ नवाज़। मेलबर्न, उन्नीस सौ उनासी: तैंतीस गेंदों में एक रन देकर सात विकेट!",
  "Iske pioneer maane jaate hain Pakistan ke Sarfraz Nawaz. Melbourne, 1979: 33 gendon mein 1 run dekar 7 wicket!",
  "Pakistan's Sarfraz Nawaz is regarded as its pioneer. Melbourne, 1979: seven wickets for one run in 33 balls."),
 ("उनसे ये हुनर इमरान ख़ान तक पहुँचा, फिर वसीम अकरम और वक़ार यूनुस तक। उन्नीस सौ बानवे में इंग्लैंड में दोनों ने मिलकर तैंतालीस टेस्ट विकेट लिए।",
  "Unse yeh hunar Imran Khan tak pahuncha, phir Wasim Akram aur Waqar Younis tak. 1992 mein England mein dono ne milkar 43 Test wicket liye.",
  "From him the art reached Imran Khan, and then Wasim Akram and Waqar Younis. In England in 1992 the two took 43 Test wickets between them."),
 ("आपकी नज़र में रिवर्स स्विंग का सबसे बड़ा उस्ताद कौन? कमेंट में बताइए। अगली कहानी: लॉर्ड्स में नीदरलैंड्स का कमाल। फ़ॉलो कीजिए!",
  "Aapki nazar mein reverse swing ka sabse bada ustaad kaun? Comment mein bataiye. Agli kahani: Lord's mein Netherlands ka kamaal. Follow kijiye!",
  "In your view, who is the greatest master of reverse swing? Tell us in the comments. Next: the Netherlands' stunner at Lord's. Follow for more."),
]
KEY = "hi_rsx"; RATE = "+19%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Reverse swing (Cricket Science) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Cricket Science · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-07\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
