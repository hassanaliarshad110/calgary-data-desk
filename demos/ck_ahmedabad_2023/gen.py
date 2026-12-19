#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Ahmedabad 2023: jab 92,000 log chup ho gaye"; EN = "Ahmedabad 2023: the day 92,000 fans fell silent"
ROWS = [
 ("बानवे हज़ार से ज़्यादा लोग… और पूरा स्टेडियम ख़ामोश! ये हुआ कैसे?",
  "92 hazaar se zyada log… aur poora stadium khamosh! Ye hua kaise?",
  "More than 92,000 people… and the whole stadium silent! How did it happen?"),
 ("उन्नीस नवंबर दो हज़ार तेईस, अहमदाबाद। वर्ल्ड कप फ़ाइनल: भारत बनाम ऑस्ट्रेलिया। भारत लगातार दस मैच जीतकर आया था।",
  "19 November 2023, Ahmedabad. World Cup final: Bharat banaam Australia. Bharat lagataar 10 match jeetkar aaya tha.",
  "19 November 2023, Ahmedabad. The World Cup final: India v Australia. India came in with 10 wins in a row."),
 ("एक दिन पहले ऑस्ट्रेलिया के कप्तान पैट कमिंस ने कहा था: खेल में इससे ज़्यादा तसल्ली किसी बात में नहीं, कि बड़ी भीड़ को ख़ामोश होते सुना जाए।",
  "Ek din pehle Australia ke kaptaan Pat Cummins ne kaha tha: “Khel mein isse zyada tasalli kisi baat mein nahin, ki badi bheed ko khamosh hote suna jaaye.”",
  "A day earlier Australia's captain Pat Cummins had said: “In sport there's nothing more satisfying than hearing a big crowd go silent.”"),
 ("रोहित शर्मा, इकतीस गेंदों में सैंतालीस… तभी ट्रैविस हेड ने पीछे दौड़ते हुए कमाल का कैच पकड़ा। बाद में विराट कोहली चौवन पर, कमिंस की गेंद पर बोल्ड।",
  "Rohit Sharma, 31 gendon mein 47… tabhi Travis Head ne peechhe daudte hue kamaal ka catch pakda. Baad mein Virat Kohli 54 par, Cummins ki gend par bowled.",
  "Rohit Sharma, 47 off 31 balls… then Travis Head, running back, held a stunning catch. Later Virat Kohli, on 54, was bowled by Cummins."),
 ("भारत दो सौ चालीस पर ऑल आउट। जवाब में ऑस्ट्रेलिया, सैंतालीस पर तीन… और स्टेडियम फिर गूँज उठा।",
  "Bharat 240 par all out. Jawab mein Australia, 47 par 3… aur stadium phir goonj utha.",
  "India all out for 240. In reply Australia were 47 for 3… and the stadium roared again."),
 ("पर ट्रैविस हेड डटे रहे: एक सौ बीस गेंदों में एक सौ सैंतीस… और मार्नस लाबुशेन के साथ एक सौ बानवे की साझेदारी।",
  "Par Travis Head date rahe: 120 gendon mein 137… aur Marnus Labuschagne ke saath 192 ki saajhedaari.",
  "But Travis Head stood firm: 137 off 120 balls… and a stand of 192 with Marnus Labuschagne."),
 ("ऑस्ट्रेलिया छह विकेट से जीता: छठा वर्ल्ड कप। दस जीत के बाद टूर्नामेंट में भारत की पहली हार… और अहमदाबाद में सन्नाटा।",
  "Australia 6 wicket se jeeta: chhatha World Cup. 10 jeet ke baad tournament mein Bharat ki pehli haar… aur Ahmedabad mein sannata.",
  "Australia won by 6 wickets: a sixth World Cup. After 10 wins, India's first defeat of the tournament… and silence in Ahmedabad."),
 ("उस फ़ाइनल का कौन सा पल आपको याद है? कमेंट में बताइए। अगली कहानी: एबी डिविलियर्स, इकतीस गेंदों में शतक। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Us final ka kaun sa pal aapko yaad hai? Comment mein bataiye. Agli kahani: AB de Villiers, 31 gendon mein shatak. Follow aur subscribe kijiye!",
  "Which moment of that final do you remember? Tell us in the comments. Next: AB de Villiers, a hundred in 31 balls. Follow and subscribe!"),
]
KEY = "hi_ahm23"; RATE = "+25%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* India v Australia, World Cup final, Narendra Modi Stadium, Ahmedabad, 19 November 2023 (Rivalry Files) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Rivalry Files · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-19\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
