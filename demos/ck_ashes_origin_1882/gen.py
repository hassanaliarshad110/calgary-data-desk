#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Ashes asal mein hai kya? Ek akhbaar ki nakli 'shok khabar'"; EN = "What are the Ashes? It began as a mock obituary"
ROWS = [
 ("ऐशेज़ का मतलब है राख… और यह नाम एक अख़बार के मज़ाक़ से निकला!",
  "Ashes ka matlab hai raakh… aur yeh naam ek akhbaar ke mazaaq se nikla!",
  "'Ashes' means exactly that: ashes… and the name came from a newspaper's joke!"),
 ("उनतीस अगस्त अठारह सौ बयासी, लंदन का ओवल। इंग्लैंड को जीत के लिए चाहिए थे सिर्फ़ पचासी रन।",
  "29 August 1882, London ka Oval. England ko jeet ke liye chahiye the sirf 85 run.",
  "29 August 1882, The Oval, London. England needed only 85 runs to win."),
 ("लेकिन सामने थे फ़्रेड स्पॉफ़र्थ, 'द डीमन': मैच में चौदह विकेट! इंग्लैंड सतहत्तर पर ऑल आउट… ऑस्ट्रेलिया सात रन से जीता।",
  "Lekin saamne the Fred Spofforth, 'The Demon': match mein 14 wicket! England 77 par all out… Australia 7 run se jeeta.",
  "But in the way stood Fred Spofforth, 'The Demon': 14 wickets in the match! England all out for 77… Australia won by 7 runs."),
 ("इंग्लैंड अपने घर में पहली बार ऑस्ट्रेलिया से हारा था। कुछ दिन बाद 'स्पोर्टिंग टाइम्स' ने छापी… एक नक़ली शोक ख़बर।",
  "England apne ghar mein pehli baar Australia se haara tha. Kuch din baad 'Sporting Times' ne chhaapi… ek nakli shok khabar.",
  "England had lost to Australia at home for the first time. A few days later the Sporting Times printed… a mock obituary."),
 ("लिखा था: इंग्लिश क्रिकेट की प्यार भरी याद में, जिसकी मौत ओवल में हुई। और नीचे: लाश जलाई जाएगी… और राख ऑस्ट्रेलिया ले जाई जाएगी।",
  "Likha tha: English cricket ki pyaar bhari yaad mein, jiski maut Oval mein hui. Aur neeche: laash jalaayi jaayegi… aur raakh Australia le jaayi jaayegi.",
  "It read: in affectionate remembrance of English cricket, which died at The Oval. And below: the body will be cremated… and the ashes taken to Australia."),
 ("कुछ हफ़्ते बाद इंग्लैंड के कप्तान आइवो ब्लाइ ऑस्ट्रेलिया के लिए निकले: वही राख वापस लाने। तीन मैचों की सीरीज़ जीती: दो-एक से।",
  "Kuch hafte baad England ke kaptaan Ivo Bligh Australia ke liye nikle: wahi raakh wapas laane. 3 matchon ki series jeeti: 2-1 se.",
  "A few weeks later England's captain Ivo Bligh set off for Australia: to bring those ashes back. He won the three-match series 2-1."),
 ("वहीं उन्हें तोहफ़े में मिला मिट्टी का एक नन्हा कलश: बस साढ़े दस सेंटीमीटर ऊँचा। अंदर क्या है? माना जाता है, एक गिल्ली की राख… पक्का कोई नहीं जानता।",
  "Wahin unhein tohfe mein mila mitti ka ek nanha kalash: bas 10.5 centimetre ooncha. Andar kya hai? Maana jaata hai, ek gilli ki raakh… pakka koi nahin jaanta.",
  "There he was given a tiny terracotta urn: just 10.5 centimetres tall. What is inside? Believed to be the ashes of a bail… nobody knows for sure."),
 ("और यह कलश कभी ट्रॉफ़ी था ही नहीं: एक निजी तोहफ़ा, जिसका घर है लॉर्ड्स का म्यूज़ियम। आपकी सबसे यादगार ऐशेज़ सीरीज़ कौन-सी? कमेंट में बताइए। अगली कहानी: हॉक-आई कैसे काम करता है? फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aur yeh kalash kabhi trophy tha hi nahin: ek niji tohfa, jiska ghar hai Lord's ka museum. Aapki sabse yaadgaar Ashes series kaun-si? Comment mein bataiye. Agli kahani: Hawk-Eye kaise kaam karta hai? Follow aur subscribe kijiye!",
  "And this urn was never a trophy at all: a personal gift, whose home is the museum at Lord's. Which Ashes series do you remember most? Tell us in the comments. Next: how does Hawk-Eye work? Follow and subscribe!"),
]
KEY = "hi_ashes82"; RATE = "+42%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* " + TITLE + " (Origin Story) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Origin Story · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-31\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
