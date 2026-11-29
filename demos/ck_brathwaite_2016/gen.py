#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Remember the name: Brathwaite ke 4 chhakke"; EN = "Four sixes to win a World Cup: Brathwaite, 2016"
ROWS = [
 ("आख़िरी ओवर, उन्नीस रन चाहिए। और फिर, चार गेंद, चार छक्के!",
  "Aakhri over, 19 run chahiye. Aur phir, 4 gend, 4 chhakke!",
  "Last over, 19 runs needed. Then: four balls, four sixes."),
 ("तीन अप्रैल दो हज़ार सोलह, कोलकाता। वर्ल्ड टी ट्वेंटी फ़ाइनल, इंग्लैंड बनाम वेस्ट इंडीज़।",
  "3 April 2016, Kolkata. World T20 final: England banaam West Indies.",
  "3 April 2016, Eden Gardens, Kolkata. The World T20 final: England v West Indies."),
 ("इंग्लैंड, एक सौ पचपन। जवाब में वेस्ट इंडीज़, ग्यारह पर तीन! क्रिस गेल भी आउट।",
  "England, 155. Jawab mein West Indies, 11 par 3! Chris Gayle bhi out.",
  "England made 155 for 9. In reply West Indies were 11 for 3, with Chris Gayle out for 4."),
 ("मार्लन सैमुअल्स डटे रहे, नाबाद पचासी। फिर भी आख़िरी ओवर में उन्नीस रन बाक़ी।",
  "Marlon Samuels date rahe, naabaad 85. Phir bhi aakhri over mein 19 run baaki.",
  "Marlon Samuels stood firm on 85 not out. Even so, 19 were still needed off the last over."),
 ("गेंदबाज़, बेन स्टोक्स। सामने कार्लोस ब्रैथवेट, अपने सिर्फ़ आठवें टी ट्वेंटी इंटरनेशनल में।",
  "Gendbaaz, Ben Stokes. Saamne Carlos Brathwaite, apne sirf 8ven T20 international mein.",
  "The bowler: Ben Stokes. On strike: Carlos Brathwaite, 27, playing only his eighth T20 international."),
 ("पहली गेंद, छक्का! दूसरी, छक्का! तीसरी, छक्का! चौथी, छक्का! वेस्ट इंडीज़ चैंपियन!",
  "Pehli gend, chhakka! Doosri, chhakka! Teesri, chhakka! Chauthi, chhakka! West Indies champion!",
  "First ball, six. Second, six. Third, six. Fourth, six. West Indies were champions."),
 ("ब्रैथवेट, दस गेंदों में नाबाद चौंतीस। कमेंट्री पर इयान बिशप: कार्लोस ब्रैथवेट! रिमेंबर द नेम!",
  "Brathwaite, 10 gendon mein naabaad 34. Commentary par Ian Bishop: Carlos Brathwaite! Remember the name!",
  "Brathwaite: 34 not out off 10 balls. Ian Bishop on commentary: \"Carlos Brathwaite! Remember the name!\""),
 ("आपका सबसे यादगार आख़िरी ओवर कौन सा है? अगली कहानी, ब्रैडमैन की आख़िरी टेस्ट पारी। फ़ॉलो कीजिए!",
  "Aapka sabse yaadgaar aakhri over kaun sa hai? Agli kahani: Bradman ki aakhri Test pari. Follow kijiye!",
  "Which last over is the most memorable for you? Next: Bradman's last Test innings. Follow for more."),
]
KEY = "hi_brath"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": "+12%", "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Brathwaite's four sixes (World T20 final 2016) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Aakhri Gend · Short · voice hi-IN-MadhurNeural +12% (edge-tts; +10% ran over 60 s) · vertical 1080x1920 · target 30–60 s · calendar date 2026-11-29\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
