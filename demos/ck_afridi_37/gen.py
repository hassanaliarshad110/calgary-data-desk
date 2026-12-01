#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "37 gend mein shatak: Afridi kehte hain, balla Sachin ka tha!"; EN = "A 37-ball hundred. Afridi says the bat was Sachin's."
ROWS = [
 ("सैंतीस गेंदों में शतक! और बल्ला? अफ़रीदी कहते हैं, सचिन तेंदुलकर का था!",
  "37 gendon mein shatak! Aur balla? Afridi kehte hain, Sachin Tendulkar ka tha!",
  "A hundred in 37 balls. And the bat? Afridi says it was Sachin Tendulkar's."),
 ("चार अक्टूबर उन्नीस सौ छियानवे, नैरोबी। पाकिस्तान बनाम श्रीलंका।",
  "4 October 1996, Nairobi. Pakistan banaam Sri Lanka.",
  "4 October 1996, Nairobi. Pakistan v Sri Lanka."),
 ("शाहिद अफ़रीदी, ज़ख़्मी मुश्ताक़ अहमद की जगह आए थे। पहले मैच में बल्लेबाज़ी मिली ही नहीं।",
  "Shahid Afridi, zakhmi Mushtaq Ahmed ki jagah aaye the. Pehle match mein batting mili hi nahi.",
  "Shahid Afridi had come in for the injured Mushtaq Ahmed. In his first match he did not get to bat."),
 ("अफ़रीदी बताते हैं, वक़ार यूनुस ने उन्हें एक बल्ला दिया, और कहा, इससे खेलो, यह सचिन का बल्ला है।",
  "Afridi batate hain: Waqar Younis ne unhein ek balla diya, aur kaha, isse khelo, yeh Sachin ka balla hai.",
  "Afridi's own account: Waqar Younis gave him a bat and said, \"Play with this. It is Sachin's bat.\""),
 ("वनडे की पहली ही पारी, नंबर तीन पर। अठारह गेंदों में पचास, सैंतीस में सौ! ग्यारह छक्के, छह चौके।",
  "ODI ki pehli hi pari, number 3 par. 18 gendon mein 50, 37 mein 100! 11 chhakke, 6 chauke.",
  "His first innings in ODIs, at No. 3. Fifty in 18 balls, a hundred in 37. Eleven sixes and six fours."),
 ("पिछला रिकॉर्ड, जयसूर्या की अड़तालीस गेंद। और जयसूर्या की जो ग्यारह गेंदें खेलीं, उन पर इकतालीस रन!",
  "Pichhla record: Jayasuriya ki 48 gend. Aur Jayasuriya ki jo 11 gendein khelin, un par 41 run!",
  "The old record was Sanath Jayasuriya's 48 balls. And off the 11 balls he faced from Jayasuriya, Afridi hit 41 runs."),
 ("पाकिस्तान बयासी रन से जीता। रिकॉर्ड सत्रह साल से ज़्यादा टिका रहा, फिर कोरी एंडरसन ने छत्तीस गेंदों में शतक जड़ा।",
  "Pakistan 82 run se jeeta. Record 17 saal se zyada tika raha, phir Corey Anderson ne 36 gendon mein shatak jada.",
  "Pakistan won by 82 runs. The record stood for more than 17 years, until Corey Anderson's 36-ball hundred."),
 ("आपने सबसे तेज़ पारी कौन सी देखी? कमेंट में बताइए। अगली कहानी, युवराज के छह छक्के। फ़ॉलो कीजिए!",
  "Aapne sabse tez pari kaun si dekhi? Comment mein bataiye. Agli kahani: Yuvraj ke 6 chhakke. Follow kijiye!",
  "What is the fastest innings you have seen? Tell us in the comments. Next: Yuvraj's six sixes. Follow for more."),
]
KEY = "hi_afr"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Afridi's 37-ball hundred (Nairobi, 4 Oct 1996) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-01\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
