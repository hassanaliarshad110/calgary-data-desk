#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "264: Rohit Sharma vs Sri Lanka"; EN = "264: Rohit's record against Sri Lanka"
ROWS = [
 ("वनडे की एक पारी में दो सौ चौंसठ रन! और ये बल्लेबाज़ चार रन पर आउट हो सकता था…",
  "ODI ki ek pari mein 264 run! Aur ye ballebaaz 4 run par out ho sakta tha…",
  "264 runs in a single ODI innings! And this batter could have been out for just 4…"),
 ("तेरह नवंबर दो हज़ार चौदह, ईडन गार्डन्स, कोलकाता। भारत बनाम श्रीलंका। रोहित शर्मा उंगली की चोट के बाद लौटे थे।",
  "13 November 2014, Eden Gardens, Kolkata. Bharat banaam Sri Lanka. Rohit Sharma ungli ki chot ke baad laute the.",
  "13 November 2014, Eden Gardens, Kolkata. India v Sri Lanka, 4th ODI. Rohit Sharma was back in the side after a broken finger."),
 ("रोहित चार रन पर थे। गेंद हवा में गई, थर्ड मैन पर थिसारा परेरा के हाथों में… और कैच छूट गया!",
  "Rohit 4 run par the. Gend hawa mein gayi, third man par Thisara Perera ke haathon mein… aur catch chhoot gaya!",
  "Rohit was on 4. The ball flew to third man, into Thisara Perera's hands… and the catch went down!"),
 ("फिर रोहित ने सँभलकर खेला। शतक आया पूरी सौ गेंदों में।",
  "Phir Rohit ne sambhalkar khela. Shatak aaya poori 100 gendon mein.",
  "Then Rohit settled in. His hundred came off exactly 100 balls."),
 ("और फिर तूफ़ान! अगली सिर्फ़ तिहत्तर गेंदों में एक सौ चौंसठ रन। कुल तैंतीस चौके और नौ छक्के।",
  "Aur phir toofan! Agli sirf 73 gendon mein 164 run. Kul 33 chauke aur 9 chhakke.",
  "And then the storm! 164 runs off just the next 73 balls. In all: 33 fours and 9 sixes."),
 ("सहवाग का दो सौ उन्नीस का वर्ल्ड रिकॉर्ड टूट गया। रोहित पारी की आख़िरी गेंद पर आउट हुए: दो सौ चौंसठ रन, एक सौ तिहत्तर गेंद।",
  "Sehwag ka 219 ka world record toot gaya. Rohit pari ki aakhri gend par out hue: 264 run, 173 gend.",
  "Virender Sehwag's world record of 219 was gone. Rohit was out off the last ball of the innings: 264 off 173 balls."),
 ("भारत: चार सौ चार। श्रीलंका की पूरी टीम: दो सौ इक्यावन। यानी अकेले रोहित से भी तेरह रन कम!",
  "Bharat: 404. Sri Lanka ki poori team: 251. Yaani akele Rohit se bhi 13 run kam!",
  "India: 404 for 5. Sri Lanka, all out: 251. That is 13 fewer than Rohit made on his own! India won by 153 runs."),
 ("आज तक वनडे में इससे बड़ा स्कोर कोई नहीं बना। क्या ये रिकॉर्ड कभी टूटेगा? कमेंट में बताइए। अगली कहानी: उन्नीस सौ छियानवे, जब श्रीलंका ने क्रिकेट खेलने का तरीक़ा बदल दिया। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aaj tak ODI mein isse bada score koi nahin bana. Kya ye record kabhi tootega? Comment mein bataiye. Agli kahani: 1996, jab Sri Lanka ne cricket khelne ka tareeka badal diya. Follow aur subscribe kijiye!",
  "To this day, nobody has made a bigger score in an ODI. Will this record ever be broken? Tell us in the comments. Next: 1996, when Sri Lanka changed cricket. Follow and subscribe!"),
]
KEY = "hi_rohit"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Rohit Sharma's 264 v Sri Lanka, Eden Gardens 2014 (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-13\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
