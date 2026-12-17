#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "438: Wanderers ka sabse pagal match"; EN = "438: the craziest ODI ever, at the Wanderers"
ROWS = [
 ("पचास ओवर में चार सौ चौंतीस रन! मेन्स वनडे का नया रिकॉर्ड… और वो टीम फिर भी हार गई!",
  "50 over mein 434 run! Men's ODI ka naya record… aur wo team phir bhi haar gayi!",
  "434 runs in 50 overs! A new men's ODI record… and that team still lost!"),
 ("बारह मार्च दो हज़ार छह, जोहानसबर्ग का वांडरर्स। कप्तान रिकी पोंटिंग: एक सौ पाँच गेंदों में एक सौ चौंसठ रन।",
  "12 March 2006, Johannesburg ka Wanderers. Kaptaan Ricky Ponting: 105 gendon mein 164 run.",
  "12 March 2006, the Wanderers, Johannesburg. Australia's captain Ricky Ponting: 164 off 105 balls."),
 ("ऑस्ट्रेलिया: चार सौ चौंतीस। मेन्स वनडे में पहली बार चार सौ के पार। पुराना रिकॉर्ड: तीन सौ अट्ठानवे।",
  "Australia: 434. Men's ODI mein pehli baar 400 ke paar. Purana record: 398.",
  "Australia: 434. The first men's ODI total past 400. The old record was 398."),
 ("साउथ अफ़्रीका का ड्रेसिंग रूम उदास था। तभी जैक कैलिस बोले: ये चार सौ पचास की पिच है। वो पंद्रह रन कम रह गए!",
  "South Africa ka dressing room udaas tha. Tabhi Jacques Kallis bole: “Ye 450 ki pitch hai. Wo 15 run kam reh gaye!”",
  "South Africa's dressing room was sombre. Then Jacques Kallis said: “It's a 450 wicket. They're 15 short!”"),
 ("फिर हर्शल गिब्स का तूफ़ान: एक सौ ग्यारह गेंदों में एक सौ पचहत्तर रन! ग्रेम स्मिथ: पचपन गेंदों में नब्बे।",
  "Phir Herschelle Gibbs ka toofan: 111 gendon mein 175 run! Graeme Smith: 55 gendon mein 90.",
  "Then came the Herschelle Gibbs storm: 175 off 111 balls! Captain Graeme Smith: 90 off 55."),
 ("आख़िरी ओवर: ब्रेट ली। सात रन चाहिए, दो विकेट बाक़ी। हॉल का चौका… और अगली गेंद पर आउट! अब दो रन, आख़िरी विकेट।",
  "Aakhri over: Brett Lee. 7 run chahiye, 2 wicket baaqi. Hall ka chauka… aur agli gend par out! Ab 2 run, aakhri wicket.",
  "The last over, bowled by Brett Lee. Seven to win, two wickets left. Andrew Hall hits a four… and is out next ball! Now two runs, the last wicket."),
 ("एंटिनी का एक रन: स्कोर बराबर! फिर मार्क बाउचर का चौका। चार सौ अड़तीस! एक विकेट से जीत, एक गेंद बाक़ी।",
  "Ntini ka ek run: score barabar! Phir Mark Boucher ka chauka. 438! Ek wicket se jeet, ek gend baaqi.",
  "Makhaya Ntini takes a single: the scores are level! Then Mark Boucher hits a four. 438! A win by one wicket, with one ball left."),
 ("बीस साल बाद भी वनडे में इससे बड़ा रन-चेज़ नहीं हुआ। क्या ये रिकॉर्ड टूटेगा? कमेंट में बताइए। अगली कहानी: अठारह साल का विराट, जो पिता को खोकर भी बल्लेबाज़ी करने उतरा। फ़ॉलो और सब्सक्राइब कीजिए!",
  "20 saal baad bhi ODI mein isse bada run-chase nahin hua. Kya ye record tootega? Comment mein bataiye. Agli kahani: 18 saal ka Virat, jo pita ko khokar bhi ballebaazi karne utra. Follow aur subscribe kijiye!",
  "Twenty years on, no bigger ODI run chase has succeeded. Will this record ever be broken? Tell us in the comments. Next: 18-year-old Virat Kohli, who lost his father and still went out to bat. Follow and subscribe!"),
]
KEY = "hi_w438"; RATE = "+27%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* The 438 game: South Africa v Australia, the Wanderers, 12 March 2006 (Aakhri Gend) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Aakhri Gend · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-17\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
