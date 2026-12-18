#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "18 December 2006 ki raat: papa nahin rahe… aur Virat batting karne gaya"; EN = "The night of Dec 18, 2006: his father died — and Virat went out to bat"
ROWS = [
 ("रात को पापा नहीं रहे… और सुबह अठारह साल का लड़का बल्लेबाज़ी करने उतर गया!",
  "Raat ko papa nahin rahe… aur subah 18 saal ka ladka ballebaazi karne utar gaya!",
  "His father died in the night… and in the morning the 18-year-old walked out to bat!"),
 ("अठारह दिसंबर दो हज़ार छह, दिल्ली का फ़िरोज़ शाह कोटला। रणजी ट्रॉफ़ी: कर्नाटक के चार सौ छियालीस के जवाब में दिल्ली, एक सौ तीन पर पाँच। विराट कोहली: चालीस नॉट आउट।",
  "18 December 2006, Dilli ka Feroz Shah Kotla. Ranji Trophy: Karnataka ke 446 ke jawab mein Dilli, 103 par 5. Virat Kohli: 40 not out.",
  "18 December 2006, the Feroz Shah Kotla, Delhi. In the Ranji Trophy, replying to Karnataka's 446, Delhi are 103 for 5. Virat Kohli: 40 not out."),
 ("उसी रात, क़रीब तीन बजे, उनके पापा प्रेम कोहली चल बसे।",
  "Usi raat, qareeb 3 baje, unke papa Prem Kohli chal base.",
  "That night, at about 3 am, his father Prem Kohli passed away."),
 ("सुबह विराट ने अपने कोच राजकुमार शर्मा को फ़ोन किया: मुझे लगता है, मुझे खेलना चाहिए। कप्तान मिथुन मन्हास ने कहा, घर जाओ… पर वो नहीं माने।",
  "Subah Virat ne apne coach Rajkumar Sharma ko phone kiya: “Mujhe lagta hai, mujhe khelna chahiye.” Kaptaan Mithun Manhas ne kaha, ghar jao… par wo nahin maane.",
  "In the morning Virat phoned his coach Rajkumar Sharma: “I think I should play.” Captain Mithun Manhas told him to go home… but he would not."),
 ("कुछ घंटे बाद वो फिर क्रीज़ पर थे। पुनीत बिष्ट के साथ एक सौ बावन की साझेदारी… और दो सौ अड़तीस गेंदों में नब्बे रन।",
  "Kuchh ghante baad wo phir crease par the. Punit Bisht ke saath 152 ki saajhedaari… aur 238 gendon mein 90 run.",
  "A few hours later he was back at the crease. A stand of 152 with Punit Bisht… and 90 runs off 238 balls."),
 ("आउट होने के बाद विराट, कोटला से पापा के अंतिम संस्कार के लिए निकले… और दिल्ली फ़ॉलो-ऑन से बच गई।",
  "Out hone ke baad Virat, Kotla se papa ke antim sanskar ke liye nikle… aur Dilli follow-on se bach gayi.",
  "Once he was out, Virat left the Kotla for his father's last rites… and Delhi went on to avoid the follow-on."),
 ("बाद में विराट ने कहा: मन में बस एक बात थी… देश के लिए खेलना है, और वो सपना पापा के लिए जीना है।",
  "Baad mein Virat ne kaha: “Mann mein bas ek baat thi… desh ke liye khelna hai, aur wo sapna papa ke liye jeena hai.”",
  "Virat said later: “I just had one thing in my mind: I have to play for my country and live that dream for my dad.”"),
 ("विराट की कौन सी पारी आपको सबसे याद है? कमेंट में बताइए। अगली कहानी: अहमदाबाद, दो हज़ार तेईस का वर्ल्ड कप फ़ाइनल। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Virat ki kaun si pari aapko sabse yaad hai? Comment mein bataiye. Agli kahani: Ahmedabad, 2023 ka World Cup final. Follow aur subscribe kijiye!",
  "Which Virat innings do you remember most? Tell us in the comments. Next: Ahmedabad, the 2023 World Cup final. Follow and subscribe!"),
]
KEY = "hi_k2006"; RATE = "+22%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Virat Kohli, Delhi v Karnataka, Ranji Trophy, Feroz Shah Kotla, 17-20 December 2006 (Kohli: Last Dance) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kohli: Last Dance · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-18\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
