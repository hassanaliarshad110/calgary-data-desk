#!/usr/bin/env python3
"""Cricket Kahani film — Tied Test 1986 (Rivalry Files): India v Australia, Madras, 18–22 September 1986.
Writes ck_lines.json (narration, Devanagari), caps.js (Roman Hindi/Urdu + English captions, one per sentence group)
and script.md from one table, so the three versions of every line stay in step.
A shot = one narration line = one scene. Each shot is a list of segments (dev, roman, english); a segment is one caption."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Tied Test 1986: 5 din, 1488 run… aur score barabar | Rivalry Files"
EN = "The Tied Test, Madras 1986: five days, 1,488 runs, and the scores level | Rivalry Files"
KEY = "hi_tied86"; VOICE = "hi-IN-MadhurNeural"; RATE = "+10%"
CH = {  # chapter cards (silent title cards) shown before the given shot
 3: ("1", "BRISBANE 1960: PEHLA TIE", "Brisbane 1960: the first tie"),
 5: ("2", "MADRAS KI BHATTI", "The Madras furnace"),
 12: ("3", "KAPTAAN KA JAWAB", "The captain's reply"),
 15: ("4", "BORDER KA DAAO", "Border's gamble"),
 17: ("5", "AAKHRI DIN", "The last day"),
 21: ("6", "SWEATER WALA SPINNER", "The spinner in a sweater"),
 24: ("7", "AAKHRI OVER", "The last over"),
 28: ("8", "FAISLA", "The decision"),
}
S = [
# ---- cold open
[("बाईस सितंबर उन्नीस सौ छियासी। मद्रास। शाम के पाँच बजकर अठारह मिनट।", "22 September 1986. Madras. Shaam ke 5 bajkar 18 minute.", "22 September 1986. Madras. 5:18 in the evening."),
 ("पाँच दिन का खेल। चार पारियाँ। एक हज़ार चार सौ अट्ठासी रन।", "5 din ka khel. 4 paariyan. 1,488 run.", "Five days of cricket. Four innings. 1,488 runs."),
 ("और अब सब कुछ एक गेंद, और एक उँगली पर टिका है।", "Aur ab sab kuchh ek gend, aur ek ungli par tika hai.", "And now it all rests on one ball, and one finger.")],
[("अंपायर की उँगली उठी। और दोनों टीमों के रन बिल्कुल बराबर थे।", "Umpire ki ungli uthi. Aur dono teamon ke run bilkul barabar the.", "The umpire's finger went up. And the two teams had exactly the same number of runs."),
 ("ना भारत जीता, ना ऑस्ट्रेलिया। यह ड्रॉ नहीं था। यह टाई था।", "Na Bharat jeeta, na Australia. Yeh draw nahi tha. Yeh tie tha.", "India had not won. Nor had Australia. It was not a draw. It was a tie."),
 ("टेस्ट क्रिकेट के पूरे इतिहास में ऐसा सिर्फ़ दो बार हुआ है।", "Test cricket ke poore itihaas mein aisa sirf 2 baar hua hai.", "In the whole history of Test cricket, that has happened only twice."),
 ("राइवलरी फ़ाइल्स: टाइड टेस्ट, उन्नीस सौ छियासी। आप देख रहे हैं क्रिकेट कहानी।", "Rivalry Files: Tied Test, 1986. Aap dekh rahe hain Cricket Kahani.", "Rivalry Files: the Tied Test, 1986. You are watching Cricket Kahani.")],
[("पहले फ़र्क़ समझ लीजिए। ड्रॉ का मतलब है: वक़्त ख़त्म हो गया, और नतीजा नहीं निकला।", "Pehle farq samajh lijiye. Draw ka matlab hai: waqt khatm ho gaya, aur nateeja nahi nikla.", "First, the difference. A draw means time ran out and there was no result."),
 ("टाई का मतलब है: सारी पारियाँ पूरी हो गईं, आख़िरी विकेट भी गिर गया, और दोनों के रन बराबर हैं।", "Tie ka matlab hai: saari paariyan poori ho gayin, aakhri wicket bhi gir gaya, aur dono ke run barabar hain.", "A tie means every innings is complete, the last wicket has fallen, and the scores are equal."),
 ("ड्रॉ अक्सर होते हैं। टाई, क़रीब-क़रीब कभी नहीं।", "Draw aksar hote hain. Tie, qareeb-qareeb kabhi nahi.", "Draws happen often. Ties, almost never.")],
# ---- 1 Brisbane 1960
[("पहला टाई दिसंबर उन्नीस सौ साठ में हुआ। ब्रिस्बेन में, ऑस्ट्रेलिया और वेस्ट इंडीज़ के बीच।", "Pehla tie December 1960 mein hua. Brisbane mein, Australia aur West Indies ke beech.", "The first tie came in December 1960, in Brisbane, between Australia and West Indies."),
 ("ऑस्ट्रेलिया को जीत के लिए दो सौ तैंतीस रन चाहिए थे। आख़िरी ओवर शुरू हुआ तो छह रन बाक़ी थे, और तीन विकेट हाथ में।", "Australia ko jeet ke liye 233 run chahiye the. Aakhri over shuru hua to 6 run baaqi the, aur 3 wicket haath mein.", "Australia needed 233 to win. When the last over began they needed six, with three wickets in hand."),
 ("गेंदबाज़ थे वेस हॉल। और उस एक ओवर में तीनों विकेट गिर गए।", "Gendbaaz the Wes Hall. Aur us ek over mein teeno wicket gir gaye.", "The bowler was Wes Hall. And in that one over, all three wickets fell.")],
[("आख़िरी विकेट एक रन-आउट था। जो सोलोमन का थ्रो सीधा स्टंप पर लगा, और ऑस्ट्रेलिया दो सौ बत्तीस पर ऑल आउट।", "Aakhri wicket ek run-out tha. Joe Solomon ka throw seedha stump par laga, aur Australia 232 par all out.", "The last wicket was a run-out. Joe Solomon's throw hit the stumps direct, and Australia were all out for 232."),
 ("दोनों टीमों के रन बराबर। यह टेस्ट नंबर चार सौ अट्ठानवे था, और टेस्ट क्रिकेट का पहला टाई।", "Dono teamon ke run barabar. Yeh Test number 498 tha, aur Test cricket ka pehla tie.", "The scores were level. It was Test number 498, and Test cricket's first tie."),
 ("उस ऑस्ट्रेलियाई टीम के एक बल्लेबाज़ थे बॉब सिम्पसन, जिन्होंने पहली पारी में बानवे रन बनाए थे। यह नाम याद रखिए।", "Us Australian team ke ek ballebaaz the Bob Simpson, jinhone pehli paari mein 92 run banaye the. Yeh naam yaad rakhiye.", "One of the batters in that Australian team was Bob Simpson, who made 92 in the first innings. Remember that name.")],
# ---- 2 the Madras furnace
[("क़रीब छब्बीस साल बाद। अठारह सितंबर उन्नीस सौ छियासी। मद्रास का चेपॉक स्टेडियम।", "Qareeb 26 saal baad. 18 September 1986. Madras ka Chepauk stadium.", "Nearly 26 years later. 18 September 1986. Chepauk, Madras."),
 ("भारत के कप्तान कपिल देव। ऑस्ट्रेलिया के कप्तान एलन बॉर्डर। और ऑस्ट्रेलिया के कोच: वही बॉब सिम्पसन।", "Bharat ke kaptaan Kapil Dev. Australia ke kaptaan Allan Border. Aur Australia ke coach: wahi Bob Simpson.", "India's captain: Kapil Dev. Australia's captain: Allan Border. And Australia's coach: that same Bob Simpson."),
 ("ऑस्ट्रेलिया ने टॉस जीता और बल्लेबाज़ी चुनी।", "Australia ne toss jeeta aur ballebaazi chuni.", "Australia won the toss and chose to bat.")],
[("नंबर तीन पर उतरे डीन जोन्स। यह उनका सिर्फ़ तीसरा टेस्ट था।", "Number 3 par utre Dean Jones. Yeh unka sirf teesra Test tha.", "At number three came Dean Jones. It was only his third Test."),
 ("जोन्स के मुताबिक़, मैच से दो दिन पहले बॉर्डर ने उनसे कहा था: मैं चाहता हूँ कि तुम यहाँ ऑस्ट्रेलिया के लिए नंबर तीन पर खेलो। मुझे तुम्हारा खेल पसंद है।", "Jones ke mutabiq, match se 2 din pehle Border ne unse kaha tha: main chahta hoon ki tum yahan Australia ke liye number 3 par khelo. Mujhe tumhara khel pasand hai.", "By Jones's account, two days before the match Border told him: \"I want you to bat No. 3 for Australia here. I like the way you play.\""),
 ("पहले दिन डेविड बून ने एक सौ बाईस रन बनाए। दिन ख़त्म हुआ तो ऑस्ट्रेलिया दो विकेट पर दो सौ ग्यारह, और जोन्स छप्पन पर नाबाद।", "Pehle din David Boon ne 122 run banaye. Din khatm hua to Australia 2 wicket par 211, aur Jones 56 par naabaad.", "On day one David Boon made 122. At stumps Australia were 211 for 2, with Jones 56 not out.")],
[("दूसरे दिन असली इम्तिहान शुरू हुआ। मद्रास में पारा चालीस डिग्री के आस-पास था, और नमी क़रीब अस्सी फ़ीसदी।", "Doosre din asli imtihaan shuru hua. Madras mein paara 40 degree ke aas-paas tha, aur nami qareeb 80 feesadi.", "On day two the real test began. In Madras it was around 40 degrees, with humidity near 80 per cent."),
 ("जोन्स का शरीर जवाब देने लगा। पैरों में ऐंठन। और मैदान पर ही बार-बार उल्टियाँ।", "Jones ka shareer jawab dene laga. Pairon mein ainthan. Aur maidaan par hi baar-baar ultiyan.", "Jones's body began to give up. Leg cramps. And he was sick on the field, again and again."),
 ("फिर भी वो खेलते रहे।", "Phir bhi woh khelte rahe.", "Still he batted on.")],
[("जोन्स ने बाद में बताया: क़रीब एक सौ सत्तर पर मैं बाहर जाना चाहता था, क्योंकि उल्टियों की वजह से मैं हर ओवर में खेल रोक रहा था।", "Jones ne baad mein bataya: qareeb 170 par main bahar jaana chahta tha, kyunki ultiyon ki wajah se main har over mein khel rok raha tha.", "Jones recalled later: \"On about 170, I wanted to go off because I was stopping the game every over to be sick.\""),
 ("जोन्स के मुताबिक़ कप्तान बॉर्डर का जवाब था: कमज़ोर विक्टोरियन! मुझे यहाँ एक मज़बूत ऑस्ट्रेलियाई चाहिए। मुझे एक क्वींसलैंडर चाहिए।", "Jones ke mutabiq kaptaan Border ka jawab tha: kamzor Victorian! Mujhe yahan ek mazboot Australian chahiye. Mujhe ek Queenslander chahiye.", "By Jones's account, Border replied: \"You weak Victorian. I want a tough Australian out there. I want a Queenslander.\""),
 ("जोन्स विक्टोरिया के थे। और अगले बल्लेबाज़, ग्रेग रिची, क्वींसलैंड के। जोन्स ने कहा था: तो मैं रुक गया।", "Jones Victoria ke the. Aur agle ballebaaz, Greg Ritchie, Queensland ke. Jones ne kaha tha: to main ruk gaya.", "Jones was a Victorian. The next man in, Greg Ritchie, was a Queenslander. Jones said: \"So I stayed.\"")],
[("दो सौ दस रन। तीन सौ तीस गेंदें। आठ घंटे से ज़्यादा की बल्लेबाज़ी। सत्ताईस चौके, दो छक्के।", "210 run. 330 gendein. 8 ghante se zyada ki ballebaazi. 27 chauke, 2 chhakke.", "210 runs. 330 balls. More than eight hours at the crease. 27 fours and 2 sixes."),
 ("यह भारत में किसी ऑस्ट्रेलियाई बल्लेबाज़ का पहला टेस्ट दोहरा शतक था। और जोन्स का पहला टेस्ट शतक भी।", "Yeh Bharat mein kisi Australian ballebaaz ka pehla Test dohra shatak tha. Aur Jones ka pehla Test shatak bhi.", "It was the first Test double hundred by an Australian in India. And Jones's first Test hundred."),
 ("आउट होने के बाद उन्हें अस्पताल ले जाया गया। सलाइन ड्रिप चढ़ी, और रात अस्पताल में गुज़री।", "Out hone ke baad unhein aspataal le jaaya gaya. Saline drip chadhi, aur raat aspataal mein guzri.", "After he was out he was taken to hospital, put on a saline drip and kept there overnight.")],
[("जोन्स ने बाद में कहा: एक सौ बीस के बाद की पारी मुझे याद ही नहीं।", "Jones ne baad mein kaha: 120 ke baad ki paari mujhe yaad hi nahi.", "Jones said later: \"I can't remember a thing after 120 in that innings.\""),
 ("और कोच सिम्पसन ने कहा: मैंने डीन की पारी से ज़्यादा बहादुर पारी नहीं देखी।", "Aur coach Simpson ne kaha: maine Dean ki paari se zyada bahadur paari nahi dekhi.", "And coach Simpson said: \"I have not seen a braver innings than Dean's.\"")],
[("कप्तान बॉर्डर ने भी एक सौ छह रन बनाए। तीसरे दिन सुबह ऑस्ट्रेलिया ने पारी घोषित की: सात विकेट पर पाँच सौ चौहत्तर।", "Kaptaan Border ne bhi 106 run banaye. Teesre din subah Australia ne paari ghoshit ki: 7 wicket par 574.", "Captain Border made 106 as well. On the third morning Australia declared at 574 for 7."),
 ("यह उस वक़्त तक भारत में ऑस्ट्रेलिया का सबसे बड़ा टेस्ट स्कोर था।", "Yeh us waqt tak Bharat mein Australia ka sabse bada Test score tha.", "At that point it was Australia's highest Test total in India."),
 ("अब भारत के सामने पहाड़ था।", "Ab Bharat ke saamne pahaad tha.", "India now faced a mountain.")],
# ---- 3 the captain's reply
[("भारत ने तेज़ शुरुआत की, पर फिर तीन रन के अंदर तीन विकेट गिर गए। पैंसठ पर तीन।", "Bharat ne tez shuruaat ki, par phir 3 run ke andar 3 wicket gir gaye. 65 par 3.", "India started fast, then lost three wickets for three runs: 65 for 3."),
 ("श्रीकांत ने तिरपन, अज़हरुद्दीन ने पचास और रवि शास्त्री ने बासठ रन बनाए। पर विकेट गिरते रहे: दो सौ पैंतालीस पर सात।", "Srikkanth ne 53, Azharuddin ne 50 aur Ravi Shastri ne 62 run banaye. Par wicket girte rahe: 245 par 7.", "Srikkanth made 53, Azharuddin 50 and Ravi Shastri 62. But the wickets kept falling: 245 for 7."),
 ("फ़ॉलो-ऑन से बचने के लिए तीन सौ पचहत्तर चाहिए थे। यानी एक सौ तीस रन और, और सिर्फ़ तीन विकेट बाक़ी।", "Follow-on se bachne ke liye 375 chahiye the. Yaani 130 run aur, aur sirf 3 wicket baaqi.", "To avoid the follow-on India needed 375. That meant 130 more, with only three wickets left.")],
[("क्रीज़ पर थे कप्तान कपिल देव। और उन्होंने जवाबी हमला किया।", "Crease par the kaptaan Kapil Dev. Aur unhone jawabi hamla kiya.", "At the crease was the captain, Kapil Dev. And he counter-attacked."),
 ("सिर्फ़ एक सौ नौ गेंदों में शतक। कुल एक सौ उन्नीस रन, एक सौ अड़तीस गेंदों पर, इक्कीस चौकों के साथ।", "Sirf 109 gendon mein shatak. Kul 119 run, 138 gendon par, 21 chaukon ke saath.", "A hundred off just 109 balls. 119 in all, off 138 balls, with 21 fours."),
 ("चेतन शर्मा के साथ पचासी, और शिवलाल यादव के साथ सत्तावन रन जुड़े। फ़ॉलो-ऑन टल गया।", "Chetan Sharma ke saath 85, aur Shivlal Yadav ke saath 57 run jude. Follow-on tal gaya.", "He added 85 with Chetan Sharma and 57 with Shivlal Yadav. The follow-on was avoided.")],
[("भारत तीन सौ सत्तानवे पर ऑल आउट। ऑस्ट्रेलिया के ऑफ़ स्पिनर ग्रेग मैथ्यूज़ ने पाँच विकेट लिए: टेस्ट की एक पारी में पहली बार।", "Bharat 397 par all out. Australia ke off-spinner Greg Matthews ne 5 wicket liye: Test ki ek paari mein pehli baar.", "India were all out for 397. Australia's off-spinner Greg Matthews took five wickets: his first five-for in a Test innings."),
 ("ऑस्ट्रेलिया की बढ़त: एक सौ सतहत्तर रन।", "Australia ki badhat: 177 run.", "Australia's lead: 177 runs.")],
# ---- 4 Border's gamble
[("चौथे दिन का खेल ख़त्म हुआ तो ऑस्ट्रेलिया दूसरी पारी में पाँच विकेट पर एक सौ सत्तर पर था। कुल बढ़त: तीन सौ सैंतालीस।", "Chauthe din ka khel khatm hua to Australia doosri paari mein 5 wicket par 170 par tha. Kul badhat: 347.", "At stumps on day four Australia were 170 for 5 in their second innings. The overall lead: 347."),
 ("अब सवाल था: बॉर्डर और बल्लेबाज़ी करेंगे, या पारी घोषित करेंगे?", "Ab sawaal tha: Border aur ballebaazi karenge, ya paari ghoshit karenge?", "The question now: would Border bat on, or declare?"),
 ("पाँचवें दिन सुबह जवाब मिला। बॉर्डर ने उसी स्कोर पर पारी घोषित कर दी।", "Paanchve din subah jawab mila. Border ne usi score par paari ghoshit kar di.", "The answer came on the fifth morning. Border declared at the overnight score.")],
[("भारत को जीत के लिए तीन सौ अड़तालीस रन चाहिए थे। कम से कम सत्तासी ओवर में।", "Bharat ko jeet ke liye 348 run chahiye the. Kam se kam 87 over mein.", "India needed 348 to win, in a minimum of 87 overs."),
 ("हिसाब सीधा था: हर ओवर में ठीक चार रन।", "Hisaab seedha tha: har over mein theek 4 run.", "The sum was simple: exactly four runs an over."),
 ("यानी दोनों टीमें जीत सकती थीं। और दोनों हार भी सकती थीं।", "Yaani dono teamein jeet sakti thin. Aur dono haar bhi sakti thin.", "So either team could win. And either team could lose.")],
# ---- 5 the last day
[("सोमवार, बाईस सितंबर। श्रीकांत ने आते ही हमला किया: उनचास गेंदों पर उनतालीस रन।", "Somvaar, 22 September. Srikkanth ne aate hi hamla kiya: 49 gendon par 39 run.", "Monday, 22 September. Srikkanth attacked from the start: 39 off 49 balls."),
 ("लंच पर भारत एक विकेट पर चौरानवे।", "Lunch par Bharat 1 wicket par 94.", "At lunch India were 94 for 1."),
 ("दूसरे छोर पर थे सुनील गावस्कर। यह उनका लगातार सौवाँ टेस्ट था। ऐसा करने वाले वो दुनिया के पहले खिलाड़ी बने।", "Doosre chhor par the Sunil Gavaskar. Yeh unka lagataar 100vaan Test tha. Aisa karne wale woh duniya ke pehle khiladi bane.", "At the other end was Sunil Gavaskar, playing his 100th consecutive Test: the first player ever to do so.")],
[("गावस्कर और मोहिंदर अमरनाथ ने एक सौ तीन रन जोड़े। अमरनाथ ने इक्यावन बनाए।", "Gavaskar aur Mohinder Amarnath ne 103 run jode. Amarnath ne 51 banaye.", "Gavaskar and Mohinder Amarnath added 103. Amarnath made 51."),
 ("चाय तक भारत के सिर्फ़ दो विकेट गिरे थे, और स्कोर एक सौ नब्बे के आस-पास था।", "Chai tak Bharat ke sirf 2 wicket gire the, aur score 190 ke aas-paas tha.", "At tea India had lost only two wickets, with the score around 190."),
 ("जीत सामने दिख रही थी।", "Jeet saamne dikh rahi thi.", "Victory was in sight.")],
[("चाय के बाद गावस्कर नब्बे पर कैच हो गए।", "Chai ke baad Gavaskar 90 par catch ho gaye.", "After tea Gavaskar was caught for 90."),
 ("फिर भी, आख़िरी बीस ओवर शुरू हुए तो एक सौ अठारह रन चाहिए थे, और सात विकेट हाथ में थे।", "Phir bhi, aakhri 20 over shuru hue to 118 run chahiye the, aur 7 wicket haath mein the.", "Even so, when the last 20 overs began India needed 118 with seven wickets in hand."),
 ("पर अज़हरुद्दीन बयालीस पर आउट हुए, और कप्तान कपिल देव सिर्फ़ एक रन पर। दो सौ तिरपन पर पाँच।", "Par Azharuddin 42 par out hue, aur kaptaan Kapil Dev sirf 1 run par. 253 par 5.", "But Azharuddin fell for 42, and captain Kapil Dev for just 1. 253 for 5.")],
[("अब क्रीज़ पर आए रवि शास्त्री। शास्त्री याद करते हैं: मैंने अपनी पहली ही गेंद बाउंड्री पर पहुँचाई, और बॉर्डर समझ गए कि मुक़ाबला शुरू हो चुका है।", "Ab crease par aaye Ravi Shastri. Shastri yaad karte hain: maine apni pehli hi gend boundary par pahunchayi, aur Border samajh gaye ki muqabla shuru ho chuka hai.", "In came Ravi Shastri. He recalls: \"I hit my first ball to the boundary and AB knew it was game on.\""),
 ("चंद्रकांत पंडित ने सैंतीस गेंदों पर उनतालीस रन ठोके। दो सौ इक्यानवे पर छठा विकेट गिरा।", "Chandrakant Pandit ne 37 gendon par 39 run thoke. 291 par chhatha wicket gira.", "Chandrakant Pandit hit 39 off 37 balls. The sixth wicket fell at 291."),
 ("शास्त्री और चेतन शर्मा स्कोर को तीन सौ इकतीस तक ले गए। अब सिर्फ़ सत्रह रन चाहिए थे, और चार विकेट बाक़ी थे।", "Shastri aur Chetan Sharma score ko 331 tak le gaye. Ab sirf 17 run chahiye the, aur 4 wicket baaqi the.", "Shastri and Chetan Sharma took the score to 331. Only 17 more were needed, with four wickets left.")],
# ---- 6 the spinner in a sweater
[("ऑस्ट्रेलिया की उम्मीद दो स्पिनरों पर टिकी थी। ग्रेग मैथ्यूज़ नौवें ओवर से लगातार गेंदबाज़ी कर रहे थे।", "Australia ki ummeed 2 spinneron par tiki thi. Greg Matthews 9ve over se lagataar gendbaazi kar rahe the.", "Australia's hopes rested on two spinners. Greg Matthews had been bowling without a break since the ninth over."),
 ("और उस गर्मी में उन्होंने स्वेटर तक पहन रखा था।", "Aur us garmi mein unhone sweater tak pehen rakha tha.", "And in that heat, he had even put on a sweater."),
 ("दूसरे स्पिनर रे ब्राइट बीमार थे। फिर भी गेंदबाज़ी करने लौटे।", "Doosre spinner Ray Bright beemaar the. Phir bhi gendbaazi karne laute.", "The other spinner, Ray Bright, was ill. He still came back to bowl.")],
[("और ब्राइट ने मैच पलट दिया। चेतन शर्मा बाउंड्री पर कैच: तीन सौ इकतीस पर सात।", "Aur Bright ne match palat diya. Chetan Sharma boundary par catch: 331 par 7.", "And Bright turned the match. Chetan Sharma, caught on the boundary: 331 for 7."),
 ("उसी ओवर में किरण मोरे पहली ही गेंद पर एल बी डब्ल्यू: तीन सौ चौंतीस पर आठ।", "Usi over mein Kiran More pehli hi gend par LBW: 334 par 8.", "In the same over Kiran More was lbw first ball: 334 for 8."),
 ("शिवलाल यादव ने एक छक्का जड़ा, फिर ब्राइट ने उन्हें बोल्ड कर दिया: तीन सौ चवालीस पर नौ।", "Shivlal Yadav ne ek chhakka jada, phir Bright ne unhein bowled kar diya: 344 par 9.", "Shivlal Yadav hit a six, then Bright bowled him: 344 for 9.")],
[("चार रन चाहिए थे। आठ गेंदें बाक़ी थीं। और एक ही विकेट हाथ में।", "4 run chahiye the. 8 gendein baaqi thin. Aur ek hi wicket haath mein.", "Four runs needed. Eight balls left. One wicket in hand."),
 ("आख़िरी बल्लेबाज़ थे मनिंदर सिंह। उन्होंने ब्राइट की बची हुई दो गेंदें निकाल लीं।", "Aakhri ballebaaz the Maninder Singh. Unhone Bright ki bachi hui 2 gendein nikaal lin.", "The last man was Maninder Singh. He survived the two balls left in Bright's over."),
 ("अब आख़िरी ओवर। गेंद मैथ्यूज़ के हाथ में। स्ट्राइक पर रवि शास्त्री, जो पैंतालीस पर खेल रहे थे।", "Ab aakhri over. Gend Matthews ke haath mein. Strike par Ravi Shastri, jo 45 par khel rahe the.", "Now the last over. Matthews had the ball. On strike: Ravi Shastri, on 45.")],
# ---- 7 the last over
[("छह गेंदें। चार रन।", "6 gendein. 4 run.", "Six balls. Four runs."),
 ("पहली गेंद: शास्त्री ने रोक ली। कोई रन नहीं।", "Pehli gend: Shastri ne rok li. Koi run nahi.", "First ball: Shastri blocked it. No run."),
 ("दूसरी गेंद: शास्त्री ने लेग साइड पर ज़ोर से घुमाया। डीप में फ़ील्डिंग में चूक हुई, और दो रन मिल गए।", "Doosri gend: Shastri ne leg side par zor se ghumaya. Deep mein fielding mein chook hui, aur 2 run mil gaye.", "Second ball: Shastri swung hard to leg. There was a misfield in the deep, and they ran two."),
 ("अब चार गेंदें, दो रन।", "Ab 4 gendein, 2 run.", "Now four balls, two runs.")],
[("तीसरी गेंद: शास्त्री ने मिडविकेट की तरफ़ खेलकर एक रन ले लिया।", "Teesri gend: Shastri ne midwicket ki taraf khelkar 1 run le liya.", "Third ball: Shastri pushed to midwicket and took a single."),
 ("स्कोर बराबर। शास्त्री की सोच साफ़ थी: अब भारत हार नहीं सकता।", "Score barabar. Shastri ki soch saaf thi: ab Bharat haar nahi sakta.", "Scores level. Shastri's thinking was clear: now India could not lose."),
 ("पर जीत के लिए एक रन अब भी चाहिए था। तीन गेंदें बाक़ी। और स्ट्राइक पर: नंबर ग्यारह, मनिंदर सिंह।", "Par jeet ke liye 1 run ab bhi chahiye tha. 3 gendein baaqi. Aur strike par: number 11, Maninder Singh.", "But one run was still needed to win. Three balls left. And on strike: the number eleven, Maninder Singh.")],
[("चौथी गेंद: मनिंदर ने रोक ली।", "Chauthi gend: Maninder ne rok li.", "Fourth ball: Maninder kept it out."),
 ("पाँचवीं गेंद: पैड पर लगी। अपील हुई।", "Paanchvi gend: pad par lagi. Appeal hui.", "Fifth ball: it hit the pad. There was an appeal."),
 ("और अंपायर वी विक्रमराजू ने उँगली उठा दी। एल बी डब्ल्यू।", "Aur umpire V. Vikramraju ne ungli utha di. LBW.", "And umpire V. Vikramraju raised his finger. Lbw.")],
[("भारत तीन सौ सैंतालीस पर ऑल आउट। एक गेंद बाक़ी थी।", "Bharat 347 par all out. Ek gend baaqi thi.", "India all out for 347. One ball was left."),
 ("ना जीत, ना हार, ना ड्रॉ। एक हज़ार बावन टेस्ट मैचों में, सिर्फ़ दूसरा टाई।", "Na jeet, na haar, na draw. 1,052 Test matchon mein, sirf doosra tie.", "Not a win, not a loss, not a draw. In 1,052 Test matches, only the second tie."),
 ("और चेपॉक में मौजूद क़रीब तीस हज़ार दर्शक उसके गवाह बने।", "Aur Chepauk mein maujood qareeb 30,000 darshak uske gawah bane.", "And some 30,000 spectators at Chepauk were there to see it.")],
# ---- 8 the decision
[("पर कहानी यहाँ ख़त्म नहीं हुई। मनिंदर सिंह का कहना था कि गेंद पहले उनके बल्ले से लगी थी।", "Par kahani yahan khatm nahi hui. Maninder Singh ka kehna tha ki gend pehle unke balle se lagi thi.", "But the story did not end there. Maninder Singh maintained the ball had hit his bat first."),
 ("दूसरे अंपायर दारा दोतीवाला के मुताबिक़, खेल के बाद दोनों बल्लेबाज़ विक्रमराजू के साथ बहुत सख़्ती से पेश आए। विक्रमराजू का कहना था कि कुछ भी अनुचित नहीं कहा गया।", "Doosre umpire Dara Dotiwalla ke mutabiq, khel ke baad dono ballebaaz Vikramraju ke saath bahut sakhti se pesh aaye. Vikramraju ka kehna tha ki kuchh bhi anuchit nahi kaha gaya.", "By the other umpire Dara Dotiwalla's account, the two batters were \"very harsh\" on Vikramraju after play. Vikramraju said nothing untoward was said."),
 ("अंपायर विक्रमराजू अपनी बात पर हमेशा क़ायम रहे। उनके शब्द: बल्ला पैड के आस-पास भी नहीं था, और वो स्टंप के सामने थे। मुझे यक़ीन था कि वो आउट हैं।", "Umpire Vikramraju apni baat par hamesha qaayam rahe. Unke shabd: balla pad ke aas-paas bhi nahi tha, aur woh stump ke saamne the. Mujhe yaqeen tha ki woh out hain.", "Umpire Vikramraju always stood by his call. His words: \"The bat was nowhere near the pad, and he was covering the stumps. I was confident he was out.\"")],
[("दोतीवाला उस गेंद के वक़्त स्क्वेयर लेग पर थे। उन्होंने कहा: मुझे कोई आवाज़ नहीं सुनाई दी।", "Dotiwalla us gend ke waqt square leg par the. Unhone kaha: mujhe koi awaaz nahi sunayi di.", "Dotiwalla was at square leg for that ball. He said: \"I was at square leg and I did not hear any sound.\""),
 ("उस मैच के बाद विक्रमराजू ने फिर कभी टेस्ट में अंपायरिंग नहीं की। जून दो हज़ार छब्बीस में, बानवे साल की उम्र में, उनका निधन हुआ।", "Us match ke baad Vikramraju ne phir kabhi Test mein umpiring nahi ki. June 2026 mein, 92 saal ki umr mein, unka nidhan hua.", "After that match Vikramraju never umpired another Test. He died in June 2026, aged 92."),
 ("आउट, या नॉट आउट? इस एक फ़ैसले पर राय हमेशा बँटी रही।", "Out, ya not out? Is ek faisle par raay hamesha banti rahi.", "Out, or not out? On that one decision, opinion has always been divided.")],
[("डीन जोन्स के मुताबिक़, मैदान पर भी उलझन थी। उन्होंने बताया था: मद्रास में दो स्कोरबोर्ड थे। एक कह रहा था हम एक रन से आगे हैं, दूसरा कह रहा था स्कोर बराबर है।", "Dean Jones ke mutabiq, maidaan par bhi uljhan thi. Unhone bataya tha: Madras mein 2 scoreboard the. Ek keh raha tha hum 1 run se aage hain, doosra keh raha tha score barabar hai.", "By Dean Jones's account there was confusion on the field too. He recalled: \"There's two scoreboards at Madras, one said we were in front by one, and one said scores were level.\""),
 ("जोन्स ने याद किया था कि तब कोच बॉब सिम्पसन ने टीम को बताया: नहीं, यह टाई है।", "Jones ne yaad kiya tha ki tab coach Bob Simpson ne team ko bataya: nahi, yeh tie hai.", "Jones recalled that coach Bob Simpson then told the team: \"No, it's a tie.\""),
 ("सिम्पसन उन्नीस सौ साठ के टाई में खिलाड़ी थे, और उन्नीस सौ छियासी के टाई में कोच। टेस्ट क्रिकेट के दोनों टाई में मौजूद।", "Simpson 1960 ke tie mein khiladi the, aur 1986 ke tie mein coach. Test cricket ke dono tie mein maujood.", "Simpson was a player in the 1960 tie and the coach in the 1986 tie. He was there for both of Test cricket's ties.")],
[("मैन ऑफ़ द मैच दो खिलाड़ी बने: डीन जोन्स और कपिल देव।", "Man of the Match 2 khiladi bane: Dean Jones aur Kapil Dev.", "There were two Men of the Match: Dean Jones and Kapil Dev."),
 ("ग्रेग मैथ्यूज़ ने मैच में दस विकेट लिए, दो सौ उनचास रन देकर। उनके टेस्ट करियर में ऐसा बस यही एक बार हुआ।", "Greg Matthews ne match mein 10 wicket liye, 249 run dekar. Unke Test career mein aisa bas yahi ek baar hua.", "Greg Matthews took ten wickets in the match, for 249 runs. It was the only ten-wicket haul of his Test career."),
 ("रे ब्राइट ने आख़िरी पारी में पाँच विकेट लिए। और रवि शास्त्री अड़तालीस पर नाबाद लौटे।", "Ray Bright ne aakhri paari mein 5 wicket liye. Aur Ravi Shastri 48 par naabaad laute.", "Ray Bright took five wickets in the last innings. And Ravi Shastri finished 48 not out.")],
[("सीरीज़ के बाक़ी दोनों टेस्ट ड्रॉ रहे। तीन टेस्ट की सीरीज़ का नतीजा: शून्य, शून्य।", "Series ke baaqi dono Test draw rahe. 3 Test ki series ka nateeja: 0–0.", "The other two Tests of the series were drawn. The three-Test series finished 0–0."),
 ("डीन जोन्स ने आगे चलकर कहा: मेरे ख़याल से, टाइड टेस्ट से ऑस्ट्रेलियाई क्रिकेट का नया जन्म हुआ।", "Dean Jones ne aage chalkar kaha: mere khayal se, Tied Test se Australian cricket ka naya janm hua.", "Dean Jones said later: \"Personally, I think the tied Test marked the renaissance of Australian cricket.\""),
 ("और मनिंदर सिंह? तीस साल बाद उन्होंने कहा: टेस्ट क्रिकेट के इतिहास में सिर्फ़ दो टाई हैं, और मैं उनमें से एक का हिस्सा था।", "Aur Maninder Singh? 30 saal baad unhone kaha: Test cricket ke itihaas mein sirf 2 tie hain, aur main unmein se ek ka hissa tha.", "And Maninder Singh? Thirty years on he said: \"It is just two tied Tests in the history of Test match cricket and I was a part of it.\"")],
[("डीन जोन्स दो हज़ार बीस में दुनिया से चले गए। उम्र थी उनसठ साल।", "Dean Jones 2020 mein duniya se chale gaye. Umr thi 59 saal.", "Dean Jones died in 2020. He was 59."),
 ("पर मद्रास की वो दो सौ दस रन की पारी आज भी उनकी पहचान है।", "Par Madras ki woh 210 run ki paari aaj bhi unki pehchaan hai.", "But that 210 in Madras is still what he is known for.")],
[("उस शाम को अब चालीस साल हो चुके हैं। और तब से आज तक, एक भी टेस्ट टाई नहीं हुआ।", "Us shaam ko ab 40 saal ho chuke hain. Aur tab se aaj tak, ek bhi Test tie nahi hua.", "Forty years have passed since that evening. And in all that time, not one Test has been tied."),
 ("और अगले महीने कहानी उसी मैदान पर लौट रही है। शेड्यूल के मुताबिक़, उनतीस जनवरी दो हज़ार सत्ताईस से भारत और ऑस्ट्रेलिया चेन्नई के चेपॉक में टेस्ट खेलेंगे।", "Aur agle mahine kahani usi maidaan par laut rahi hai. Schedule ke mutabiq, 29 January 2027 se Bharat aur Australia Chennai ke Chepauk mein Test khelenge.", "And next month the story returns to the same ground. According to the schedule, India and Australia play a Test at Chepauk, Chennai, from 29 January 2027.")],
[("अब आपकी बारी। अगर आप रवि शास्त्री की जगह होते, तो तीसरी गेंद पर एक रन लेते, या जीत के लिए बड़ा शॉट खेलते? कमेंट में बताइए।", "Ab aapki baari. Agar aap Ravi Shastri ki jagah hote, to teesri gend par 1 run lete, ya jeet ke liye bada shot khelte? Comment mein bataiye.", "Now it's your turn. In Ravi Shastri's place, would you have taken the single off the third ball, or gone for the big shot to win? Tell us in the comments."),
 ("अगला एपिसोड: काला सच। मार्च दो हज़ार अठारह, केप टाउन। टीवी कैमरे ने एक फ़ील्डर के हाथ में एक छोटी पीली चीज़ पकड़ ली।", "Agla episode: Kaala Sach. March 2018, Cape Town. TV camera ne ek fielder ke haath mein ek chhoti peeli cheez pakad li.", "Next episode: Kaala Sach. March 2018, Cape Town. A TV camera caught a small yellow object in a fielder's hand."),
 ("क्रिकेट कहानी को सब्सक्राइब कीजिए। हर गेंद के पीछे एक कहानी।", "Cricket Kahani ko subscribe kijiye. Har gend ke peeche ek kahani.", "Subscribe to Cricket Kahani. Behind every ball, a story.")],
]

if __name__ == '__main__':
    lines = [' '.join(seg[0] for seg in shot) for shot in S]
    json.dump({KEY: {"voice": VOICE, "rate": RATE, "pitch": "+0Hz", "lines": lines}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    caps = [[{"d": len(seg[0]), "r": seg[1], "e": seg[2]} for seg in shot] for shot in S]
    open(f'{HERE}/caps.js', 'w').write("/* Tied Test 1986 — captions (Roman Hindi/Urdu + English), one per sentence group of each shot. Generated from the fact-checked script (gen.py). d = length of the spoken Devanagari text (used only to time the caption). */\nconst CAPS = " + json.dumps(caps, ensure_ascii=False, indent=0) + ";\nconst CHAPTERS = " + json.dumps({str(k): v for k, v in CH.items()}, ensure_ascii=False) + ";\n")
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Rivalry Files · Long-form film · voice {VOICE} {RATE} (edge-tts) · widescreen 1920x1080 · target 8–12 min · calendar date 2026-12-27\n\nEach numbered shot is one narration line. Line 1 = spoken Hindi/Urdu (Devanagari, numbers as words), line 2 = Roman caption, EN = English caption.\n"
    for i, shot in enumerate(S):
        if i in CH: md += f"\n---\n\n### Chapter {CH[i][0]}: {CH[i][1]} ({CH[i][2]})\n"
        md += f"\n## s{i:02d}\n"
        for seg in shot: md += f"\n{seg[0]}\n\n*{seg[1]}*\n\nEN: {seg[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md)
    import re
    w = sum(len(l.split()) for l in lines); ch = sum(len(re.sub(r'[\s।,:?!\-]', '', l)) for l in lines)
    print(len(S), 'shots', sum(len(s) for s in S), 'segments', w, 'words', ch, 'chars (no spaces) ~', round(ch / 10.09 / 60, 2), 'min of voice; longest line', max(len(l) for l in lines))
