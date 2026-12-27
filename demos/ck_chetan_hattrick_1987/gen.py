#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "3 gend, 3 wicket, teeno bowled: World Cup ki pehli hat-trick"; EN = "Three balls, three wickets, all bowled: the first World Cup hat-trick"
ROWS = [
 ("तीन गेंद, तीन विकेट… और तीनों बोल्ड! वर्ल्ड कप के इतिहास की पहली हैट्रिक। गेंदबाज़? इक्कीस साल के चेतन शर्मा।",
  "3 gend, 3 wicket… aur teeno bowled! World Cup ke itihaas ki pehli hat-trick. Gendbaaz? 21 saal ke Chetan Sharma.",
  "Three balls, three wickets… all bowled! The first hat-trick in World Cup history. The bowler? Chetan Sharma, aged 21."),
 ("इकतीस अक्टूबर उन्नीस सौ सत्तासी। नागपुर, वर्ल्ड कप: भारत बनाम न्यूज़ीलैंड। न्यूज़ीलैंड की पहले बल्लेबाज़ी।",
  "31 October 1987. Nagpur, World Cup: Bharat banaam New Zealand. New Zealand ki pehle ballebaazi.",
  "31 October 1987. Nagpur, the World Cup: India v New Zealand. New Zealand batted first."),
 ("इकतालीस ओवर के बाद: एक सौ बयासी पर पाँच। कप्तान कपिल देव ने गेंद चेतन को थमाई। पहली तीन गेंदें… ख़ाली।",
  "41 over ke baad: 182 par 5. Kaptaan Kapil Dev ne gend Chetan ko thamayi. Pehli teen genden… khaali.",
  "After 41 overs: 182 for 5. Captain Kapil Dev handed the ball to Chetan. The first three balls… dots."),
 ("चौथी गेंद: केन रदरफ़र्ड बोल्ड! पाँचवीं: इयान स्मिथ बोल्ड! चेतन के मुताबिक़ कपिल ने कहा… बस सीधी गेंद डालो।",
  "Chauthi gend: Ken Rutherford bowled! Paanchvi: Ian Smith bowled! Chetan ke mutabiq Kapil ne kaha… bas seedhi gend daalo.",
  "Fourth ball: Ken Rutherford, bowled! Fifth: Ian Smith, bowled! As Chetan tells it, Kapil said… just bowl it straight."),
 ("आख़िरी गेंद: यूअन चैटफ़ील्ड… बोल्ड! एक सौ बयासी पर पाँच से एक सौ बयासी पर आठ। वनडे में किसी भारतीय की भी पहली हैट्रिक।",
  "Aakhri gend: Ewen Chatfield… bowled! 182 par 5 se 182 par 8. ODI mein kisi Bharatiya ki bhi pehli hat-trick.",
  "Last ball: Ewen Chatfield… bowled! From 182 for 5 to 182 for 8. Also the first ODI hat-trick by an Indian."),
 ("पर कहानी बाक़ी थी। ग्रुप में ऑस्ट्रेलिया से ऊपर आने के लिए भारत को दो सौ बाईस रन… बयालीस ओवर, दो गेंद में चाहिए थे।",
  "Par kahani baaqi thi. Group mein Australia se upar aane ke liye Bharat ko 222 run… 42 over, 2 gend mein chahiye the.",
  "But the story wasn't over. To finish above Australia in the group, India needed 222 runs… in 42 overs and 2 balls."),
 ("भारत ने बत्तीस ओवर, एक गेंद में ही जीत लिया! श्रीकांत के पचहत्तर… और सुनील गावस्कर के नाबाद एक सौ तीन: वनडे करियर का इकलौता शतक।",
  "Bharat ne 32 over, 1 gend mein hi jeet liya! Srikkanth ke 75… aur Sunil Gavaskar ke naabaad 103: ODI career ka iklauta shatak.",
  "India won in just 32 overs and 1 ball! Srikkanth made 75… and Sunil Gavaskar 103 not out: the only hundred of his ODI career."),
 ("मैन ऑफ़ द मैच? दोनों: गावस्कर और चेतन। आपके लिए वर्ल्ड कप की सबसे यादगार हैट्रिक कौन-सी? कमेंट में बताइए। अगली कहानी: डेज़र्ट स्टॉर्म… रेत की आँधी और सचिन। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Man of the Match? Dono: Gavaskar aur Chetan. Aapke liye World Cup ki sabse yaadgaar hat-trick kaun-si? Comment mein bataiye. Agli kahani: Desert Storm… ret ki aandhi aur Sachin. Follow aur subscribe kijiye!",
  "Man of the Match? Both: Gavaskar and Chetan. Which World Cup hat-trick is the most memorable for you? Tell us in the comments. Next: Desert Storm… a sandstorm and Sachin. Follow and subscribe!"),
]
KEY = "hi_chetan87"; RATE = "+38%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* World Cup ki pehli hat-trick: Chetan Sharma, India v New Zealand, Nagpur, 31 October 1987 (Record Book) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-27\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
