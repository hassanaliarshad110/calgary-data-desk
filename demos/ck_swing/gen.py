#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Gend swing kyun hoti hai? Seam aur chamak ka khel"; EN = "Why does a cricket ball swing?"
ROWS = [
 ("गेंद ने पिच को छुआ तक नहीं… फिर भी हवा में मुड़ गई! आख़िर कैसे?",
  "Gend ne pitch ko chhua tak nahin… phir bhi hawa mein mud gayi! Aakhir kaise?",
  "The ball never touched the pitch… yet it curved in the air! How?"),
 ("राज़ है गेंद की सीम… और उसकी चमक। इसीलिए गेंदबाज़ गेंद की एक तरफ़ को चमकाते रहते हैं।",
  "Raaz hai gend ki seam… aur uski chamak. Isiliye gendbaaz gend ki ek taraf ko chamkaate rehte hain.",
  "The secret is the ball's seam… and its shine. That is why bowlers keep polishing one side of the ball."),
 ("गेंद छोड़ते वक़्त सीम सीधी नहीं, थोड़ी तिरछी रखी जाती है। और चमकदार हिस्सा आगे, बल्लेबाज़ की तरफ़।",
  "Gend chhodte waqt seam seedhi nahin, thodi tirchhi rakhi jaati hai. Aur chamakdaar hissa aage, ballebaaz ki taraf.",
  "At release the seam is not straight but slightly angled, with the shiny side in front, facing the batter."),
 ("चिकनी तरफ़ हवा गेंद को जल्दी छोड़ देती है। सीम वाली तरफ़ हवा में हलचल मचती है, और वो देर तक चिपकी रहती है।",
  "Chikni taraf hawa gend ko jaldi chhod deti hai. Seam wali taraf hawa mein halchal machti hai, aur woh der tak chipki rehti hai.",
  "On the smooth side the air lets go of the ball early. On the seam side the seam stirs the air up, and it clings to the ball for longer."),
 ("इसी फ़र्क़ से गेंद को बग़ल का धक्का लगता है। सीम स्लिप की तरफ़: आउटस्विंग। फ़ाइन लेग की तरफ़: इनस्विंग।",
  "Isi farq se gend ko baghal ka dhakka lagta hai. Seam slip ki taraf: outswing. Fine leg ki taraf: inswing.",
  "That difference pushes the ball sideways. Seam towards the slips: outswing. Towards fine leg: inswing."),
 ("नासा के वैज्ञानिक रबिंद्र मेहता के मुताबिक़, विंड टनल में सबसे ज़्यादा ज़ोर क़रीब एक सौ तेरह किलोमीटर प्रति घंटा पर मिला।",
  "NASA ke scientist Rabindra Mehta ke mutabiq, wind tunnel mein sabse zyada zor qareeb 113 km/h par mila.",
  "According to NASA scientist Rabindra Mehta, wind-tunnel tests found the biggest sideways force at about 113 km/h (70 mph), with the seam angled at 20 degrees."),
 ("और बादलों वाले दिन? दो हज़ार बारह की एक स्टडी में नमी और स्विंग का कोई रिश्ता नहीं मिला! वैज्ञानिकों का अंदाज़ा: बादल छाए हों, तो हवा ज़्यादा शांत रहती है।",
  "Aur baadalon wale din? 2012 ki ek study mein namee aur swing ka koi rishta nahin mila! Scientists ka andaza: baadal chhaye hon, to hawa zyada shaant rehti hai.",
  "And cloudy days? A 2012 study by researchers in Sheffield and Auckland found no link between humidity and swing! Their hypothesis: under cloud cover, the air is calmer."),
 ("आपके हिसाब से स्विंग का बादशाह कौन? कमेंट में बताइए। अगली कहानी: कोहली के नौ सौ तिहत्तर रन। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aapke hisaab se swing ka baadshah kaun? Comment mein bataiye. Agli kahani: Kohli ke 973 run. Follow aur subscribe kijiye!",
  "Who is the king of swing, in your view? Tell us in the comments. Next: Kohli's 973 runs. Follow and subscribe!"),
]
KEY = "hi_swg"; RATE = "+20%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Why a cricket ball swings (Cricket Science) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Cricket Science · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-15\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
