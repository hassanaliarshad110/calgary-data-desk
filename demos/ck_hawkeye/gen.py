#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Hawk-Eye kaise jaanta hai ki gend stump par lagti?"; EN = "How does Hawk-Eye know where the ball was going?"
ROWS = [
 ("गेंद पैड पर लगी… स्टंप तक पहुँची ही नहीं। फिर हॉक-आई को कैसे पता कि वह स्टंप पर लगती?",
  "Gend pad par lagi… stump tak pahunchi hi nahin. Phir Hawk-Eye ko kaise pata ki woh stump par lagti?",
  "The ball hit the pad… it never reached the stumps. So how does Hawk-Eye know it would have hit them?"),
 ("मैदान के चारों तरफ़ होते हैं छह या उससे ज़्यादा तेज़ कैमरे: हर सेकंड, आम टीवी कैमरे से कई गुना ज़्यादा तस्वीरें।",
  "Maidaan ke chaaron taraf hote hain 6 ya usse zyada tez camere: har second, aam TV camere se kai guna zyada tasveerein.",
  "Around the ground sit six or more high-speed cameras: every second, several times more pictures than a normal TV camera."),
 ("हर कैमरा गेंद को अलग कोण से देखता है। कंप्यूटर सबको मिलाकर निकालता है: हर पल गेंद ठीक कहाँ थी… थ्री-डी में।",
  "Har camera gend ko alag kon se dekhta hai. Computer sabko milaakar nikaalta hai: har pal gend theek kahan thi… 3D mein.",
  "Each camera sees the ball from a different angle. The computer combines them all to work out exactly where the ball was at every moment… in 3D."),
 ("यूँ गेंदबाज़ के हाथ से पैड तक पूरा रास्ता नप जाता है: रफ़्तार, उछाल, और गेंद कितना मुड़ी।",
  "Yun gendbaaz ke haath se pad tak poora raasta nap jaata hai: raftaar, uchhaal, aur gend kitna mudi.",
  "That way the whole path from the bowler's hand to the pad is measured: the speed, the bounce, and how much the ball moved."),
 ("पर पैड के बाद का रास्ता तो किसी ने देखा ही नहीं! कंप्यूटर उसी नापे हुए रास्ते को आगे बढ़ाता है… स्टंप तक। यानी यह एक अनुमान है।",
  "Par pad ke baad ka raasta to kisi ne dekha hi nahin! Computer usi naape hue raaste ko aage badhaata hai… stump tak. Yaani yeh ek anumaan hai.",
  "But nobody ever saw the path after the pad! So the computer carries that measured path forward… to the stumps. In other words, it is a prediction."),
 ("आईसीसी का कहना है: तकनीक में अनुमान शामिल है, इसलिए 'अंपायर्स कॉल' ज़रूरी है। नॉट आउट तभी पलटता है, जब आधे से ज़्यादा गेंद स्टंप के दायरे में हो।",
  "ICC ka kehna hai: technology mein anumaan shaamil hai, isliye 'Umpire's Call' zaroori hai. Not out tabhi palatta hai, jab aadhe se zyada gend stump ke daayre mein ho.",
  "The ICC says: the technology involves prediction, so 'umpire's call' is needed. A not-out is overturned only when more than half the ball is predicted to be inside the stump zone."),
 ("हॉक-आई पहली बार टीवी पर दिखा दो हज़ार एक में, लॉर्ड्स टेस्ट में। इसे बनाने वाले पॉल हॉकिन्स कहते हैं: हमारी तकनीक अंपायर्स कॉल के दायरे से कहीं ज़्यादा सटीक है।",
  "Hawk-Eye pehli baar TV par dikha 2001 mein, Lord's Test mein. Ise banaane waale Paul Hawkins kehte hain: hamari technology Umpire's Call ke daayre se kahin zyada sateek hai.",
  "Hawk-Eye first appeared on TV in 2001, in the Lord's Test. Its inventor Paul Hawkins says: our technology is far more accurate than the umpire's-call margin."),
 ("उनके मुताबिक़, आज शुरुआत से दोबारा बनाएँ तो शायद अंपायर्स कॉल की ज़रूरत ही न हो। आपकी राय: रहे… या हटे? कमेंट में बताइए। अगली कहानी: न्यूलैंड्स दो हज़ार अठारह का पीला काग़ज़। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Unke mutabiq, aaj shuruaat se dobara banaayein to shayad Umpire's Call ki zaroorat hi na ho. Aapki raay: rahe… ya hate? Comment mein bataiye. Agli kahani: Newlands 2018 ka peela kaagaz. Follow aur subscribe kijiye!",
  "According to him, build it again from scratch today and umpire's call would probably not be needed. Your view: should it stay… or go? Tell us in the comments. Next: the yellow paper of Newlands 2018. Follow and subscribe!"),
]
KEY = "hi_hawkeye"; RATE = "+42%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* " + TITLE + " (Cricket Science) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Cricket Science · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2027-01-01\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
