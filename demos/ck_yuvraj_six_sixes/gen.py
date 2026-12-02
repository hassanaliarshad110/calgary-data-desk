#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "6 gend, 6 chhakke: Durban ki woh raat"; EN = "Six sixes in an over: the night in Durban"
ROWS = [
 ("एक ओवर, छह गेंद, छह छक्के! और इसकी शुरुआत हुई, एक बहस से।",
  "Ek over, 6 gend, 6 chhakke! Aur iski shuruaat hui, ek bahas se.",
  "One over, six balls, six sixes. And it all began with an argument."),
 ("उन्नीस सितंबर दो हज़ार सात, डरबन। पहला टी ट्वेंटी वर्ल्ड कप, भारत बनाम इंग्लैंड।",
  "19 September 2007, Durban. Pehla T20 World Cup: Bharat banaam England.",
  "19 September 2007, Durban. The first T20 World Cup: India v England."),
 ("दो हफ़्ते पहले, इंग्लैंड के मैस्करेनहास ने युवराज के एक ओवर में पाँच छक्के मारे थे।",
  "2 hafte pehle, England ke Mascarenhas ne Yuvraj ke ek over mein 5 chhakke maare the.",
  "Two weeks earlier, England's Dimitri Mascarenhas had hit five sixes in one over from Yuvraj Singh."),
 ("युवराज बताते हैं, उन्होंने फ़्लिंटॉफ़ को दो चौके मारे, तीखी बहस हुई, और अंपायर बीच में आए।",
  "Yuvraj batate hain: unhone Flintoff ko 2 chauke maare, teekhi bahas hui, aur umpire beech mein aaye.",
  "Yuvraj's own account: he hit Flintoff for two fours, a heated exchange followed, and the umpires stepped in."),
 ("अगला ओवर, इक्कीस साल के स्टुअर्ट ब्रॉड का। मिडविकेट, स्क्वेयर लेग, एक्स्ट्रा कवर, पॉइंट, मिडविकेट, और मिड ऑन!",
  "Agla over, 21 saal ke Stuart Broad ka. Midwicket, square leg, extra cover, point, midwicket, aur mid-on!",
  "The next over was 21-year-old Stuart Broad's. Midwicket, square leg, extra cover, point, midwicket again, and mid-on."),
 ("छह गेंद, छत्तीस रन। बारह गेंदों में पचास, टी ट्वेंटी इंटरनेशनल का सबसे तेज़ अर्धशतक। यह रिकॉर्ड सोलह साल टिका।",
  "6 gend, 36 run. 12 gendon mein 50: T20 International ka sabse tez ardhshatak. Yeh record 16 saal tika.",
  "Six balls, 36 runs. Fifty in 12 balls: the fastest fifty in T20 Internationals. That record stood for 16 years."),
 ("भारत अठारह रन से जीता। और ब्रॉड? हार नहीं मानी, छह सौ चार टेस्ट विकेट लेकर रिटायर हुए।",
  "Bharat 18 run se jeeta. Aur Broad? Haar nahi maani: 604 Test wicket lekar retire hue.",
  "India won by 18 runs. And Broad? He never gave up: he retired with 604 Test wickets."),
 ("आपका पसंदीदा छक्का कौन सा? कमेंट में बताइए। अगली कहानी, सौ साल, वही पैंतालीस रन। फ़ॉलो कीजिए!",
  "Aapka pasandida chhakka kaun sa? Comment mein bataiye. Agli kahani: 100 saal, wahi 45 run. Follow kijiye!",
  "Which six is your favourite? Tell us in the comments. Next: the same 45 runs, 100 years apart. Follow for more."),
]
KEY = "hi_yuv"; RATE = "+15%"
json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
open(f'{HERE}/caps.js', 'w').write("/* Yuvraj Singh's six sixes (Durban, 19 Sep 2007) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Record Book · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-02\n"
for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
