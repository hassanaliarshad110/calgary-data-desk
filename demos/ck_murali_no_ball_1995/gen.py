#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Boxing Day 1995: Muralitharan ko no-ball kyun diya gaya?"; EN = "Boxing Day 1995: why was Murali no-balled?"
ROWS = [
 ("तीन ओवर में सात बार नो-बॉल! पर वजह पैर नहीं था… वजह थी कोहनी। और गेंदबाज़? मुथैया मुरलीधरन।",
  "3 over mein 7 baar no-ball! Par wajah pair nahin tha… wajah thi kohni. Aur gendbaaz? Muttiah Muralitharan.",
  "Seven no-balls in three overs! But not for his foot… for his elbow. And the bowler? Muttiah Muralitharan."),
 ("छब्बीस दिसंबर उन्नीस सौ पंचानवे। मेलबर्न, बॉक्सिंग डे टेस्ट: ऑस्ट्रेलिया बनाम श्रीलंका। मुरली तब तेईस साल के थे।",
  "26 December 1995. Melbourne, Boxing Day Test: Australia banaam Sri Lanka. Murali tab 23 saal ke the.",
  "26 December 1995. The Boxing Day Test in Melbourne: Australia v Sri Lanka. Murali was 23."),
 ("अंपायर डैरेल हेयर ने बोलर्स एंड से नो-बॉल पुकारा। उनकी नज़र में मुरली गेंद डाल नहीं रहे थे… थ्रो कर रहे थे।",
  "Umpire Darrell Hair ne bowler's end se no-ball pukara. Unki nazar mein Murali gend daal nahin rahe the… throw kar rahe the.",
  "Umpire Darrell Hair called no-ball from the bowler's end. In his view Murali wasn't bowling… he was throwing."),
 ("श्रीलंका ने मुरली का छोर बदल दिया। वहाँ न्यूज़ीलैंड के अंपायर स्टीव डन ने… एक बार भी नो-बॉल नहीं दिया।",
  "Sri Lanka ne Murali ka chhor badal diya. Wahan New Zealand ke umpire Steve Dunne ne… ek baar bhi no-ball nahin diya.",
  "Sri Lanka switched Murali to the other end. There, New Zealand's umpire Steve Dunne… did not call him once."),
 ("फिर साइंस आई। उन्नीस सौ छियानवे में पर्थ और हांगकांग में जाँच हुई: तब एक्शन पास। मुरली की बाँह जन्म से मुड़ी है… पूरी सीधी होती ही नहीं।",
  "Phir science aayi. 1996 mein Perth aur Hong Kong mein jaanch hui: tab action paas. Murali ki baanh janm se mudi hai… poori seedhi hoti hi nahin.",
  "Then came the science. In 1996 he was tested in Perth and Hong Kong, and the action was cleared then. Murali's arm is bent from birth… it cannot fully straighten."),
 ("दो हज़ार चार में आईसीसी की रिसर्च ने चौंका दिया: गेंद डालते वक़्त लगभग हर गेंदबाज़ की कोहनी थोड़ी-बहुत सीधी होती है!",
  "2004 mein ICC ki research ne chaunka diya: gend daalte waqt lagbhag har gendbaaz ki kohni thodi-bahut seedhi hoti hai!",
  "In 2004, ICC research stunned everyone: almost every bowler's elbow straightens a little in delivery!"),
 ("एक मार्च दो हज़ार पाँच से नया नियम: हर गेंदबाज़ के लिए पंद्रह डिग्री। क्योंकि इससे कम… नंगी आँख को दिखता ही नहीं।",
  "1 March 2005 se naya niyam: har gendbaaz ke liye 15 degree. Kyunki isse kam… nangi aankh ko dikhta hi nahin.",
  "From 1 March 2005, a new rule: 15 degrees for every bowler. Because anything less… the naked eye cannot see."),
 ("और मुरली? आठ सौ टेस्ट विकेट… वहाँ आज तक कोई और नहीं पहुँचा। पंद्रह डिग्री का नियम: सही या ग़लत? कमेंट में बताइए। अगली कहानी: वर्ल्ड कप की पहली हैट्रिक… किसने ली? फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aur Murali? 800 Test wicket… wahan aaj tak koi aur nahin pahuncha. 15 degree ka niyam: sahi ya galat? Comment mein bataiye. Agli kahani: World Cup ki pehli hat-trick… kisne li? Follow aur subscribe kijiye!",
  "And Murali? 800 Test wickets… no one else has got there. The 15-degree rule: right or wrong? Tell us in the comments. Next: the first World Cup hat-trick… who took it? Follow and subscribe!"),
]
KEY = "hi_muralinb"; RATE = "+34%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Boxing Day 1995: Muralitharan no-balled for throwing at the MCG, and the 15-degree rule that followed (Kaala Sach) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kaala Sach · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-26\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
