#!/usr/bin/env python3
"""Writes ck_lines.json, caps.js and script.md from one table, so the three versions of every line stay in step."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Aluminium ka balla: jab Test 10 minute ruk gaya"; EN = "The aluminium bat that stopped a Test: Lillee, 1979"
ROWS = [
 ("टेस्ट मैच में… एल्युमिनियम का बल्ला! और इसी बल्ले ने दस मिनट तक खेल रोक दिया।",
  "Test match mein… aluminium ka balla! Aur isi balle ne 10 minute tak khel rok diya.",
  "In a Test match… an aluminium bat! And this bat stopped play for 10 minutes."),
 ("पंद्रह दिसंबर उन्नीस सौ उनासी, पर्थ। ऑस्ट्रेलिया बनाम इंग्लैंड। डेनिस लिली सुबह नया बल्ला लेकर उतरे।",
  "15 December 1979, Perth. Australia banaam England. Dennis Lillee subah naya balla lekar utre.",
  "15 December 1979, Perth. Australia v England. In the morning Dennis Lillee walked out with a new bat."),
 ("नाम था कॉमबैट: स्कूलों के लिए बना सस्ता बल्ला। और उस वक़्त नियमों में लकड़ी की कोई शर्त नहीं थी।",
  "Naam tha Combat: schoolon ke liye bana sasta balla. Aur us waqt niyamon mein lakdi ki koi shart nahin thi.",
  "It was called the Combat: a cheap bat made for schools. And at the time, the Laws did not say a bat had to be wood."),
 ("लिली ने इयान बोथम की गेंद ड्राइव की: तीन रन। कप्तान ग्रेग चैपल को लगा, यह चौका होना चाहिए था… और उन्होंने लकड़ी के बल्ले भिजवाए।",
  "Lillee ne Ian Botham ki gend drive ki: 3 run. Captain Greg Chappell ko laga, yeh chauka hona chahiye tha… aur unhone lakdi ke balle bhijwaye.",
  "Lillee drove Ian Botham: 3 runs. His captain Greg Chappell thought it should have been four… and sent out wooden bats."),
 ("इंग्लैंड के कप्तान माइक ब्रियरली ने अंपायरों से शिकायत की: यह बल्ला गेंद ख़राब कर रहा है। लिली अड़े रहे। खेल क़रीब दस मिनट रुका रहा।",
  "England ke captain Mike Brearley ne umpiron se shikayat ki: yeh balla gend kharab kar raha hai. Lillee adey rahe. Khel kareeb 10 minute ruka raha.",
  "England's captain Mike Brearley complained to the umpires: this bat is damaging the ball. Lillee would not budge. Play stopped for about 10 minutes."),
 ("आख़िर चैपल ख़ुद लकड़ी का बल्ला लेकर आए… और लिली ने ग़ुस्से में एल्युमिनियम का बल्ला दूर फेंक दिया।",
  "Aakhir Chappell khud lakdi ka balla lekar aaye… aur Lillee ne gusse mein aluminium ka balla door phenk diya.",
  "In the end Chappell came out himself with a wooden bat… and Lillee, in anger, hurled the aluminium bat away."),
 ("ऑस्ट्रेलिया टेस्ट जीत गया। पर कुछ महीने बाद नियम बदल गया: बल्ले का ब्लेड सिर्फ़ लकड़ी का होगा।",
  "Australia Test jeet gaya. Par kuch mahine baad niyam badal gaya: balle ka blade sirf lakdi ka hoga.",
  "Australia won the Test. But a few months later the Law changed: the blade of a bat must be made only of wood."),
 ("और उस बल्ले पर ब्रियरली ने लिखा: गुड लक विद द सेल्स! लिली सही थे या ग़लत? कमेंट में बताइए। अगली कहानी: सचिन के दो सौ नॉट आउट। फ़ॉलो और सब्सक्राइब कीजिए!",
  "Aur us balle par Brearley ne likha: Good luck with the sales! Lillee sahi the ya galat? Comment mein bataiye. Agli kahani: Sachin ke 200 not out. Follow aur subscribe kijiye!",
  "And on that bat Brearley wrote: Good luck with the sales! Was Lillee right or wrong? Tell us in the comments. Next: Sachin's 200 not out. Follow and subscribe!"),
]
KEY = "hi_lillee79"; RATE = "+25%"
if __name__ == '__main__':
    json.dump({KEY: {"voice": "hi-IN-MadhurNeural", "rate": RATE, "pitch": "+0Hz", "lines": [r[0] for r in ROWS]}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    js = lambda a: "[\n" + ",\n".join(" " + json.dumps(x, ensure_ascii=False) for x in a) + "\n];\n"
    open(f'{HERE}/caps.js', 'w').write("/* Dennis Lillee's aluminium bat, Australia v England, 1st Test, Perth, 15 December 1979 (Origin Story) — captions (Roman Hindi/Urdu + English), one per shot. Generated from the fact-checked script (gen.py). */\nconst CAP_R = " + js([r[1] for r in ROWS]) + "const CAP_E = " + js([r[2] for r in ROWS]))
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Origin Story · Short · voice hi-IN-MadhurNeural {RATE} (edge-tts) · vertical 1080x1920 · target 30–60 s · calendar date 2026-12-22\n"
    for i, r in enumerate(ROWS): md += f"\n## s{i}\n\n{r[0]}\n\n*{r[1]}*\n\nEN: {r[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md); print(sum(len(r[0]) for r in ROWS), [len(r[0]) for r in ROWS])
