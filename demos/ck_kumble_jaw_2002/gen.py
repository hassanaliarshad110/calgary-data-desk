#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Toote jabde ke saath bowling: Kumble 2002"; EN = "Bowling with a broken jaw: Kumble, 2002"
ROWS = [
 ("टूटा हुआ जबड़ा… चेहरे पर पट्टियाँ… और फिर भी लगातार चौदह ओवर गेंदबाज़ी!",
  "Toota hua jabda… chehre par pattiyan… aur phir bhi lagataar 14 over gendbaazi!",
  "A broken jaw… a bandaged face… and still 14 overs in a row!"),
 ("मई दो हज़ार दो, एंटीगा। वेस्टइंडीज़ बनाम भारत, चौथा टेस्ट। सीरीज़ एक-एक से बराबर।",
  "May 2002, Antigua. West Indies banaam Bharat, chautha Test. Series 1-1 se barabar.",
  "May 2002, Antigua. West Indies v India, the fourth Test, with the series level at 1-1."),
 ("अनिल कुंबले नंबर सात पर बल्लेबाज़ी करने आए। मर्विन डिलन की उठती हुई गेंद सीधे जबड़े पर लगी।",
  "Anil Kumble number 7 par ballebaazi karne aaye. Mervyn Dillon ki uthti hui gend seedhe jabde par lagi.",
  "Anil Kumble came in to bat at No. 7. A rising ball from fast bowler Mervyn Dillon hit him on the jaw."),
 ("कुंबले ने ख़ून थूका… और खेलते रहे। फिर पता चला: जबड़े में फ्रैक्चर। सर्जरी के लिए भारत लौटना तय हुआ।",
  "Kumble ne khoon thooka… aur khelte rahe. Phir pata chala: jabde mein fracture. Surgery ke liye Bharat lautna tay hua.",
  "Kumble spat out blood… and batted on. Then came the news: a fractured jaw. He was to fly home to India for surgery."),
 ("तीसरे दिन की शाम। सचिन तेंदुलकर की गेंद घूम रही थी। ये देखकर कुंबले ने फ़िज़ियो से कहा: मुझे मैदान पर ले चलो!",
  "Teesre din ki shaam. Sachin Tendulkar ki gend ghoom rahi thi. Yeh dekhkar Kumble ne physio se kaha: mujhe maidaan par le chalo!",
  "The third evening. Sachin Tendulkar was getting the ball to turn. Kumble saw it and told physio Andrew Leipus: get me out there!"),
 ("सिर और जबड़े पर पट्टियाँ बाँधे कुंबले मैदान पर उतरे… और लगातार चौदह ओवर फेंके। दिए सिर्फ़ उनतीस रन।",
  "Sar aur jabde par pattiyan baandhe Kumble maidaan par utre… aur lagataar 14 over phenke. Diye sirf 29 run.",
  "Strapped up around the head and jaw, Kumble walked out… and bowled 14 overs in a row, for just 29 runs."),
 ("सामने थे ब्रायन लारा। कुंबले की गेंद सीधी पैड पर… एल बी डब्ल्यू! लारा सिर्फ़ चार रन बनाकर आउट!",
  "Saamne the Brian Lara. Kumble ki gend seedhi pad par… LBW! Lara sirf 4 run banakar out!",
  "Facing him was Brian Lara. Kumble hit the pad, plumb in front… LBW! Lara was out for just 4."),
 ("विव रिचर्ड्स बोले: मैदान पर मेरी देखी सबसे बहादुर चीज़ों में से एक। आपके लिए क्रिकेट का सबसे बहादुर पल कौन सा है? कमेंट में बताइए। अगली कहानी: चार गेंद, चार विकेट, मलिंगा। फ़ॉलो कीजिए!",
  "Viv Richards bole: maidaan par meri dekhi sabse bahadur cheezon mein se ek. Aapke liye cricket ka sabse bahadur pal kaun sa hai? Comment mein bataiye. Agli kahani: 4 gend, 4 wicket, Malinga. Follow kijiye!",
  "Viv Richards said: one of the bravest things I've seen on the field of play. What is cricket's bravest moment for you? Tell us in the comments. Next: four balls, four wickets, Malinga. Follow for more."),
]
KEY = "hi_kumble"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Kumble bowls with a broken jaw (Legends) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-10\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
