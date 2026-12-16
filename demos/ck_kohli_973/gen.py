#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "973 run, 4 shatak: Kohli ka 2016 IPL"; EN = "973 runs: Kohli's 2016 IPL"
ROWS = [
 ("एक आईपीएल सीज़न में नौ सौ तिहत्तर रन! और इससे पहले विराट कोहली के नाम टी-ट्वेंटी में एक भी शतक नहीं था…",
  "Ek IPL season mein 973 run! Aur isse pehle Virat Kohli ke naam T20 mein ek bhi shatak nahin tha…",
  "973 runs in one IPL season! And before it, Virat Kohli did not have a single T20 hundred…"),
 ("साल दो हज़ार सोलह। चौबीस अप्रैल, राजकोट: गुजरात लायंस के ख़िलाफ़ कप्तान कोहली का पहला टी-ट्वेंटी शतक, नाबाद सौ।",
  "Saal 2016. 24 April, Rajkot: Gujarat Lions ke khilaaf kaptaan Kohli ka pehla T20 shatak, naabaad 100.",
  "2016. 24 April, Rajkot: Royal Challengers Bangalore captain Kohli makes his first T20 hundred, 100 not out against Gujarat Lions."),
 ("फिर शतकों की झड़ी। सात मई: नाबाद एक सौ आठ। चौदह मई: एक सौ नौ, और डिविलियर्स के साथ दो सौ उनतीस की साझेदारी।",
  "Phir shatakon ki jhadi. 7 May: naabaad 108. 14 May: 109, aur de Villiers ke saath 229 ki saajhedaari.",
  "Then the hundreds kept coming. 7 May: 108 not out. 14 May: 109, in a stand of 229 with AB de Villiers."),
 ("अठारह मई। बाएँ हाथ में टाँके थे। फिर भी पचास गेंदों में एक सौ तेरह रन! एक सीज़न में चार शतक।",
  "18 May. Baayein haath mein taanke the. Phir bhi 50 gendon mein 113 run! Ek season mein 4 shatak.",
  "18 May. He had stitches in his left hand. He still made 113 off 50 balls! Four hundreds in one season."),
 ("सोलह मैच। नौ सौ तिहत्तर रन। चार शतक, सात अर्धशतक। औसत इक्यासी से ऊपर।",
  "16 match. 973 run. 4 shatak, 7 ardhshatak. Ausat 81 se oopar.",
  "16 matches. 973 runs. Four hundreds, seven fifties. An average above 81."),
 ("पुराना रिकॉर्ड था सात सौ तैंतीस रन: क्रिस गेल और माइकल हसी के नाम। कोहली उससे दो सौ चालीस रन आगे निकल गए।",
  "Purana record tha 733 run: Chris Gayle aur Michael Hussey ke naam. Kohli usse 240 run aage nikal gaye.",
  "The old record was 733 runs, shared by Chris Gayle and Michael Hussey. Kohli finished 240 runs past it."),
 ("लेकिन फ़ाइनल में बैंगलोर आठ रन से हार गया। रिकॉर्ड मिला, ट्रॉफ़ी नहीं। वो नौ साल बाद आई: दो हज़ार पच्चीस में।",
  "Lekin final mein Bangalore 8 run se haar gaya. Record mila, trophy nahin. Wo 9 saal baad aayi: 2025 mein.",
  "But in the final, Bangalore lost to Sunrisers Hyderabad by 8 runs. The record was his; the trophy was not. It came nine years later, in 2025."),
 ("दस साल बाद भी ये रिकॉर्ड क़ायम है। क्या कोई हज़ार रन बना पाएगा? कमेंट में बताइए। अगली कहानी: चार सौ चौंतीस रन का पीछा, वांडरर्स का पागल मैच। फ़ॉलो और सब्सक्राइब कीजिए!",
  "10 saal baad bhi ye record qaayam hai. Kya koi 1000 run bana paayega? Comment mein bataiye. Agli kahani: 434 run ka peechha, Wanderers ka pagal match. Follow aur subscribe kijiye!",
  "Ten years on, the record still stands. Will anyone ever make 1,000? Tell us in the comments. Next: chasing 434 at the Wanderers. Follow and subscribe!"),
]
KEY = "hi_k973"; RATE = "+24%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Virat Kohli's 973-run IPL season, 2016 (Kohli: Last Dance) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kohli: Last Dance · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-16\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
