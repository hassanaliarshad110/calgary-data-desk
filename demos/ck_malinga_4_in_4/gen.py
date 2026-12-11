#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "4 gend, 4 wicket: Malinga ka jaadu"; EN = "Four wickets in four balls: Malinga, 2007"
ROWS = [
 ("जीत के लिए चाहिए सिर्फ़ चार रन… हाथ में पाँच विकेट… और फिर चार गेंद, चार विकेट!",
  "Jeet ke liye chahiye sirf 4 run… haath mein 5 wicket… aur phir 4 gend, 4 wicket!",
  "Just 4 runs to win… 5 wickets in hand… and then four balls, four wickets!"),
 ("अट्ठाईस मार्च दो हज़ार सात, गयाना। वर्ल्ड कप: श्रीलंका बनाम साउथ अफ़्रीका। स्कोर दो सौ छह पर पाँच।",
  "28 March 2007, Guyana. World Cup: Sri Lanka banaam South Africa. Score 206 par 5.",
  "28 March 2007, Guyana. World Cup: Sri Lanka v South Africa. Chasing 210, South Africa are 206 for 5."),
 ("गेंद लसिथ मलिंगा के हाथ में। पाँचवीं गेंद: शॉन पोलक बोल्ड! आख़िरी गेंद: एंड्रयू हॉल कवर पर कैच!",
  "Gend Lasith Malinga ke haath mein. Paanchvin gend: Shaun Pollock bowled! Aakhri gend: Andrew Hall cover par catch!",
  "Lasith Malinga has the ball. Fifth ball of the over: Shaun Pollock, bowled! Last ball: Andrew Hall, caught at cover!"),
 ("मलिंगा का अगला ओवर। पहली गेंद: छियासी रन पर खेल रहे जैक कैलिस विकेट के पीछे कैच… हैट्रिक!",
  "Malinga ka agla over. Pehli gend: 86 run par khel rahe Jacques Kallis wicket ke peeche catch… hat-trick!",
  "Malinga's next over. First ball: Jacques Kallis, batting on 86, caught behind… a hat-trick!"),
 ("और अगली ही गेंद… यॉर्कर! मखाया एनटिनी बोल्ड! इंटरनेशनल क्रिकेट में पहली बार: चार गेंद, चार विकेट!",
  "Aur agli hi gend… yorker! Makhaya Ntini bowled! International cricket mein pehli baar: 4 gend, 4 wicket!",
  "And the very next ball… a yorker! Makhaya Ntini, bowled! A first in international cricket: four wickets in four balls!"),
 ("अब चाहिए तीन रन, विकेट सिर्फ़ एक। फिर एक गेंद ऑफ़ स्टंप को छूते-छूते निकल गई!",
  "Ab chahiye 3 run, wicket sirf ek. Phir ek gend off stump ko chhoote-chhoote nikal gayi!",
  "Now 3 runs needed, with one wicket left. Then a ball missed the off stump by a whisker!"),
 ("आख़िर मलिंगा की ही गेंद पर रॉबिन पीटरसन के बल्ले का किनारा लगा… चौका! साउथ अफ़्रीका एक विकेट से जीत गया।",
  "Aakhir Malinga ki hi gend par Robin Peterson ke balle ka kinara laga… chauka! South Africa 1 wicket se jeet gaya.",
  "In the end, off Malinga himself, Robin Peterson got an edge… four! South Africa won by one wicket."),
 ("मलिंगा हारकर भी रिकॉर्ड बना गए, और दो हज़ार उन्नीस में यही कारनामा दोबारा किया। क्या ये सबसे ख़तरनाक स्पेल है? कमेंट में बताइए। अगली कहानी: दो हज़ार ग्यारह फ़ाइनल, गंभीर के सत्तानवे। फ़ॉलो कीजिए!",
  "Malinga haarkar bhi record bana gaye, aur 2019 mein yahi karnama dobara kiya. Kya yeh sabse khatarnak spell hai? Comment mein bataiye. Agli kahani: 2011 final, Gambhir ke 97. Follow kijiye!",
  "Malinga lost, but set a record, and in 2019 he did it again, in a T20I against New Zealand. Is this the deadliest spell ever? Tell us in the comments. Next: the 2011 final, Gambhir's 97. Follow for more."),
]
KEY = "hi_malinga"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Malinga: four wickets in four balls (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-11\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
