#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Newlands 2018: woh peela kaagaz"; EN = "Newlands 2018: the yellow paper"
ROWS = [
 ("टीवी कैमरे ने फ़ील्डर के हाथ में एक पीली चीज़ पकड़ी… और ऑस्ट्रेलिया के कप्तान पर एक साल का बैन लग गया!",
  "TV camere ne fielder ke haath mein ek peeli cheez pakdi… aur Australia ke kaptaan par ek saal ka ban lag gaya!",
  "A TV camera caught a yellow object in a fielder's hand… and Australia's captain was banned for a year!"),
 ("चौबीस मार्च दो हज़ार अठारह, केप टाउन। साउथ अफ़्रीका बनाम ऑस्ट्रेलिया, तीसरे टेस्ट का तीसरा दिन।",
  "24 March 2018, Cape Town. South Africa banaam Australia, teesre Test ka teesra din.",
  "24 March 2018, Cape Town. South Africa v Australia, day three of the third Test."),
 ("कैमरे में दिखा: कैमरन बैनक्रॉफ़्ट गेंद पर एक छोटी पीली चीज़ रगड़ रहे हैं… फिर उसे पतलून में छिपा लेते हैं।",
  "Camere mein dikha: Cameron Bancroft gend par ek chhoti peeli cheez ragad rahe hain… phir use patloon mein chhipa lete hain.",
  "The camera showed Cameron Bancroft rubbing a small yellow object on the ball… then hiding it down his trousers."),
 ("अंपायरों ने पूछा, तो उन्होंने चश्मे की काली थैली दिखा दी। गेंद नहीं बदली गई, पाँच रन की पेनल्टी भी नहीं लगी।",
  "Umpiron ne poochha, to unhone chashme ki kaali thaili dikha di. Gend nahin badli gayi, 5 run ki penalty bhi nahin lagi.",
  "When the umpires asked, he showed them a black sunglasses pouch. The ball was not changed, and no five-run penalty was given."),
 ("उसी शाम कप्तान स्टीव स्मिथ ने माना: योजना लंच में बनी थी। बैनक्रॉफ़्ट बोले: वह पीला टेप था। अगले दिन ऑस्ट्रेलिया तीन सौ बाईस रन से हारा।",
  "Usi shaam kaptaan Steve Smith ne maana: yojana lunch mein bani thi. Bancroft bole: woh peela tape tha. Agle din Australia 322 run se haara.",
  "That evening captain Steve Smith admitted the plan was made at lunch. Bancroft said it was yellow tape. Next day Australia lost by 322 runs."),
 ("चार दिन बाद क्रिकेट ऑस्ट्रेलिया की जाँच ने बताया: वह टेप नहीं था। वह था सैंडपेपर… यानी रेगमाल।",
  "Chaar din baad Cricket Australia ki jaanch ne bataya: woh tape nahin tha. Woh tha sandpaper… yaani regmaal.",
  "Four days later Cricket Australia's investigation found it was not tape. It was sandpaper."),
 ("जाँच के मुताबिक़ योजना डेविड वॉर्नर की थी, और स्मिथ ने जानकर भी नहीं रोकी। सज़ा: स्मिथ और वॉर्नर पर बारह महीने का बैन, बैनक्रॉफ़्ट पर नौ महीने।",
  "Jaanch ke mutabiq yojana David Warner ki thi, aur Smith ne jaankar bhi nahin roki. Saza: Smith aur Warner par 12 mahine ka ban, Bancroft par 9 mahine.",
  "The investigation found the plan was David Warner's, and Smith knew of it but did not stop it. The punishment: 12-month bans for Smith and Warner, nine months for Bancroft."),
 ("क़रीब सोलह महीने बाद, बैन के बाद पहले ही टेस्ट में, स्मिथ ने दोनों पारियों में शतक जड़े: एक सौ चौवालीस और एक सौ बयालीस। आपकी राय: सज़ा सही थी… या ज़्यादा? कमेंट में बताइए। अगली कहानी: जब ज़िम्बाब्वे ने ऑस्ट्रेलिया को हरा दिया। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Qareeb 16 mahine baad, ban ke baad pehle hi Test mein, Smith ne dono paariyon mein shatak jade: 144 aur 142. Aapki raay: saza sahi thi… ya zyada? Comment mein bataiye. Agli kahani: jab Zimbabwe ne Australia ko hara diya. Follow aur subscribe kijiye!",
  "About 16 months later, in his very first Test after the ban, Smith made a hundred in each innings: 144 and 142. Your view: was the punishment right… or too much? Tell us in the comments. Next: when Zimbabwe beat Australia. Follow and subscribe!"),
]
KEY = "hi_newlands"; RATE = "+42%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* " + TITLE + " (Kaala Sach) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kaala Sach · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2027-01-02\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
