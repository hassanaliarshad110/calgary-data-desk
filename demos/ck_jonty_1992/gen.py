#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Jonty Rhodes ki udaan: jab fielder superman ban gaya"; EN = "The run-out that made Jonty Rhodes famous"
ROWS = [
 ("एक फ़ील्डर हवा में उड़ा, और फ़ील्डिंग की सोच ही बदल गई!",
  "Ek fielder hawa mein uda, aur fielding ki soch hi badal gayi!",
  "One fielder flew through the air, and changed how the game thought about fielding."),
 ("आठ मार्च उन्नीस सौ बानवे, ब्रिस्बेन। वर्ल्ड कप: साउथ अफ़्रीका बनाम पाकिस्तान।",
  "8 March 1992, Brisbane. World Cup: South Africa banaam Pakistan.",
  "8 March 1992, Brisbane. The World Cup: South Africa v Pakistan."),
 ("बारिश के बाद पाकिस्तान का नया टारगेट: छत्तीस ओवर में एक सौ चौरानवे। एक सौ पैंतीस पर दो, इंज़माम अड़तालीस पर।",
  "Barish ke baad Pakistan ka naya target: 36 over mein 194. 135 par 2, Inzamam 48 par.",
  "After rain, Pakistan's new target: 194 from 36 overs. They were 135 for 2, with Inzamam-ul-Haq on 48."),
 ("गेंद पैड से लगकर पॉइंट की तरफ़ गई। इंज़माम रन के लिए निकले, कप्तान इमरान ख़ान ने मना किया।",
  "Gend pad se lagkar point ki taraf gayi. Inzamam run ke liye nikle, captain Imran Khan ne mana kiya.",
  "The ball came off the pad towards point. Inzamam set off for a run, but his captain Imran Khan declined it."),
 ("बैकवर्ड पॉइंट से दौड़े बाईस साल के जॉन्टी रोड्स। थ्रो नहीं, गेंद हाथ में लिए सीधे स्टंप पर छलाँग!",
  "Backward point se daude 22 saal ke Jonty Rhodes. Throw nahi, gend haath mein liye seedhe stump par chhalaang!",
  "In from backward point sprinted Jonty Rhodes, 22. He did not throw: ball in hand, he dived straight at the stumps."),
 ("तीनों स्टंप ज़मीन पर, इंज़माम रन आउट! रोड्स बोले: थ्रो में चांस पचास फ़ीसदी, गेंद हाथ में हो तो सौ फ़ीसदी।",
  "Teeno stump zameen par, Inzamam run out! Rhodes bole: throw mein chance 50 feesadi, gend haath mein ho to 100 feesadi.",
  "All three stumps down, Inzamam run out. Rhodes: a 50% chance of hitting if I threw, 100% with the ball in hand."),
 ("साउथ अफ़्रीका बीस रन से जीता। पर सत्रह दिन बाद, वही वर्ल्ड कप पाकिस्तान ने जीता।",
  "South Africa 20 run se jeeta. Par 17 din baad, wahi World Cup Pakistan ne jeeta.",
  "South Africa won by 20 runs. But 17 days later, Pakistan won that very World Cup."),
 ("दो हज़ार तेईस में आई सी सी के फ़ैन पोल ने इसे वर्ल्ड कप का सबसे बड़ा लम्हा चुना। इससे बेहतर फ़ील्डिंग देखी है? कमेंट में बताइए। अगली कहानी: सत्रह पर पाँच, और क्रीज़ पर कपिल देव। फ़ॉलो कीजिए!",
  "2023 mein ICC ke fan poll ne ise World Cup ka sabse bada lamha chuna. Isse behtar fielding dekhi hai? Comment mein bataiye. Agli kahani: 17 par 5, aur crease par Kapil Dev. Follow kijiye!",
  "In 2023, fans voting in an ICC poll named it the greatest World Cup moment. Seen better fielding? Tell us in the comments. Next: 17 for 5, with Kapil Dev at the crease. Follow for more."),
]
KEY = "hi_jr92"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Jonty Rhodes's run-out of Inzamam-ul-Haq, World Cup 1992 — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Legends · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-04\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
