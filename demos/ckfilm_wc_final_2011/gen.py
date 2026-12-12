#!/usr/bin/env python3
"""Cricket Kahani film: the 2011 World Cup final — that night at the Wankhede, told in full.
Writes ck_lines.json (narration, Devanagari), caps.js (Roman Hindi/Urdu + English captions, one per sentence group)
and script.md from one table, so the three versions of every line stay in step.
A shot = one narration line = one scene. Each shot is a list of segments (dev, roman, english); a segment is one caption."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "2011 World Cup final: Wankhede ki woh raat | poori kahani"
EN = "The 2011 World Cup final, told in full"
KEY = "hi_f2011"; VOICE = "hi-IN-MadhurNeural"; RATE = "+10%"
CH = {  # chapter cards (silent title cards) shown before the given shot
 2: ("1", "28 SAAL KA INTEZAAR", "A 28-year wait"),
 8: ("2", "TOSS, DO BAAR", "The toss, twice"),
 10: ("3", "MAHELA KA SHATAK", "Mahela's hundred"),
 19: ("4", "31 PAR 2", "31 for 2"),
 25: ("5", "KAPTAAN KA FAISLA", "The captain's call"),
 32: ("6", "AAKHRI CHHAKKA", "The last six"),
 39: ("7", "SACHIN KE LIYE", "For Sachin"),
}
S = [
# ---- cold open
[("दो अप्रैल दो हज़ार ग्यारह। वर्ल्ड कप फ़ाइनल।", "2 April 2011. World Cup final.", "2 April 2011. The World Cup final."),
 ("सचिन तेंदुलकर आउट। स्कोर इकतीस पर दो। और वानखेड़े में सन्नाटा।", "Sachin Tendulkar out. Score 31 par 2. Aur Wankhede mein sannata.", "Sachin Tendulkar is out. 31 for 2. And the Wankhede falls silent."),
 ("सामने वो लक्ष्य, जो वर्ल्ड कप फ़ाइनल में पहले कभी हासिल नहीं हुआ था।", "Saamne woh lakshya, jo World Cup final mein pehle kabhi haasil nahi hua tha.", "Ahead lay a target no team had ever chased in a World Cup final.")],
[("यह कहानी है उस रात की, जब अट्ठाईस साल का इंतज़ार ख़त्म हुआ।", "Yeh kahani hai us raat ki, jab 28 saal ka intezaar khatm hua.", "This is the story of the night a 28-year wait ended."),
 ("दो हज़ार ग्यारह का वर्ल्ड कप फ़ाइनल: वानखेड़े की वो रात।", "2011 ka World Cup final: Wankhede ki woh raat.", "The 2011 World Cup final: that night at the Wankhede."),
 ("आप देख रहे हैं क्रिकेट कहानी।", "Aap dekh rahe hain Cricket Kahani.", "You are watching Cricket Kahani.")],
# ---- 1 a 28-year wait
[("उन्नीस सौ तिरासी में भारत पहली बार वर्ल्ड चैंपियन बना था।", "1983 mein Bharat pehli baar world champion bana tha.", "In 1983 India became world champions for the first time."),
 ("फिर अट्ठाईस साल बीत गए। वर्ल्ड कप दोबारा नहीं आया।", "Phir 28 saal beet gaye. World Cup dobara nahi aaya.", "Then 28 years went by without another World Cup.")],
[("दो हज़ार ग्यारह में वर्ल्ड कप की मेज़बानी भारत, श्रीलंका और बांग्लादेश ने मिलकर की।", "2011 mein World Cup ki mezbaani Bharat, Sri Lanka aur Bangladesh ne milkar ki.", "In 2011 the World Cup was hosted jointly by India, Sri Lanka and Bangladesh."),
 ("और तब तक कोई भी टीम अपने ही देश में वर्ल्ड कप फ़ाइनल नहीं जीत पाई थी।", "Aur tab tak koi bhi team apne hi desh mein World Cup final nahi jeet paayi thi.", "And no team had yet won a World Cup final on home soil.")],
[("यह सचिन तेंदुलकर का छठा वर्ल्ड कप था।", "Yeh Sachin Tendulkar ka chhatha World Cup tha.", "It was Sachin Tendulkar's sixth World Cup."),
 ("उम्र सैंतीस साल। और फ़ाइनल उनके अपने शहर मुंबई में।", "Umr 37 saal. Aur final unke apne shehar Mumbai mein.", "He was 37. And the final was in his home city, Mumbai."),
 ("पाँच कोशिशों में यह ट्रॉफ़ी उनके हाथ नहीं आई थी।", "5 koshishon mein yeh trophy unke haath nahi aayi thi.", "In five attempts the trophy had eluded him."),
 ("सचिन ने बाद में बताया: उन्हें यक़ीन था कि यह उनका आख़िरी वर्ल्ड कप है।", "Sachin ne baad mein bataya: unhein yaqeen tha ki yeh unka aakhri World Cup hai.", "Sachin said later that he was sure this would be his last World Cup.")],
[("भारत ग्रुप में सिर्फ़ एक मैच हारा था: साउथ अफ़्रीका से।", "Bharat group mein sirf ek match haara tha: South Africa se.", "India had lost just one group match, to South Africa."),
 ("क्वार्टर-फ़ाइनल में ऑस्ट्रेलिया पर पाँच विकेट से जीत।", "Quarter-final mein Australia par 5 wicket se jeet.", "Then a five-wicket win over Australia in the quarter-final."),
 ("और सेमी-फ़ाइनल में पाकिस्तान पर उनतीस रन से जीत।", "Aur semi-final mein Pakistan par 29 run se jeet.", "And a 29-run win over Pakistan in the semi-final.")],
[("दूसरी तरफ़ थी श्रीलंका: उन्नीस सौ छियानवे की चैंपियन।", "Doosri taraf thi Sri Lanka: 1996 ki champion.", "On the other side were Sri Lanka, the 1996 champions."),
 ("क्वार्टर-फ़ाइनल में इंग्लैंड को दस विकेट से हराया।", "Quarter-final mein England ko 10 wicket se haraya.", "They beat England by ten wickets in the quarter-final."),
 ("और सेमी-फ़ाइनल में न्यूज़ीलैंड को पाँच विकेट से।", "Aur semi-final mein New Zealand ko 5 wicket se.", "And New Zealand by five wickets in the semi-final.")],
[("कप्तान कुमार संगकारा। महेला जयवर्धने। लसिथ मलिंगा।", "Captain Kumar Sangakkara. Mahela Jayawardene. Lasith Malinga.", "Captain Kumar Sangakkara. Mahela Jayawardene. Lasith Malinga."),
 ("और मुथैया मुरलीधरन, जिनका यह आख़िरी इंटरनेशनल मैच था।", "Aur Muttiah Muralitharan, jinka yeh aakhri international match tha.", "And Muttiah Muralitharan, playing his last international match.")],
# ---- 2 the toss, twice
[("ड्रामा टॉस से ही शुरू हो गया।", "Drama toss se hi shuru ho gaya.", "The drama began at the toss."),
 ("धोनी ने सिक्का उछाला। संगकारा ने कॉल दी। लेकिन शोर में मैच रेफ़री जेफ़ क्रो वो कॉल सुन ही नहीं पाए।", "Dhoni ne sikka uchhaala. Sangakkara ne call di. Lekin shor mein match referee Jeff Crowe woh call sun hi nahi paaye.", "Dhoni spun the coin. Sangakkara called. But in the noise, match referee Jeff Crowe did not hear the call."),
 ("टॉस दोबारा हुआ। इस बार संगकारा जीते, और पहले बल्लेबाज़ी चुनी।", "Toss dobara hua. Is baar Sangakkara jeete, aur pehle ballebaazi chuni.", "The toss was taken again. Sangakkara won it and chose to bat.")],
[("दोपहर ढाई बजे, दिन-रात का यह मुक़ाबला शुरू हुआ।", "Dopahar 2:30 baje, din-raat ka yeh muqabla shuru hua.", "At 2.30 in the afternoon, the day-night final began."),
 ("अंपायर थे पाकिस्तान के अलीम डार और ऑस्ट्रेलिया के साइमन टॉफ़ेल।", "Umpire the Pakistan ke Aleem Dar aur Australia ke Simon Taufel.", "The umpires were Pakistan's Aleem Dar and Australia's Simon Taufel.")],
# ---- 3 Mahela's hundred
[("ज़हीर ख़ान की शुरुआत लाजवाब थी।", "Zaheer Khan ki shuruaat laajawaab thi.", "Zaheer Khan began superbly."),
 ("पहले तीन ओवर: तीनों मेडन।", "Pehle 3 over: teenon maiden.", "His first three overs: all maidens."),
 ("चौथे ओवर की पहली गेंद पर उपुल थरंगा आउट। स्लिप में सहवाग का कैच।", "Chauthe over ki pehli gend par Upul Tharanga out. Slip mein Sehwag ka catch.", "First ball of his fourth over: Upul Tharanga out, caught by Sehwag at slip.")],
[("दस ओवर के बाद श्रीलंका सिर्फ़ इकतीस रन पर एक।", "10 over ke baad Sri Lanka sirf 31 run par 1.", "After ten overs Sri Lanka were only 31 for 1."),
 ("फिर हरभजन सिंह ने दिलशान को तैंतीस पर बोल्ड किया। स्कोर: साठ पर दो।", "Phir Harbhajan Singh ne Dilshan ko 33 par bowled kiya. Score: 60 par 2.", "Then Harbhajan Singh bowled Dilshan for 33. 60 for 2.")],
[("अब क्रीज़ पर आए महेला जयवर्धने।", "Ab crease par aaye Mahela Jayawardene.", "In walked Mahela Jayawardene."),
 ("कप्तान संगकारा के साथ उन्होंने बासठ रन जोड़े।", "Captain Sangakkara ke saath unhone 62 run jode.", "With his captain Sangakkara he added 62."),
 ("संगकारा अड़तालीस पर थे, जब युवराज सिंह की गेंद पर धोनी ने कैच लपक लिया। एक सौ बाईस पर तीन।", "Sangakkara 48 par the, jab Yuvraj Singh ki gend par Dhoni ne catch lapak liya. 122 par 3.", "Sangakkara was on 48 when he edged Yuvraj Singh to Dhoni. 122 for 3.")],
[("फिर युवराज की गेंद समरवीरा के पैड पर लगी। अंपायर ने नॉट आउट दिया।", "Phir Yuvraj ki gend Samaraweera ke pad par lagi. Umpire ne not out diya.", "Then Yuvraj struck Samaraweera on the pad. The umpire said not out."),
 ("भारत ने रिव्यू लिया, और फ़ैसला पलट गया।", "Bharat ne review liya, aur faisla palat gaya.", "India reviewed, and the decision was overturned."),
 ("ज़हीर ने कपुगेदरा को भी चलता किया। चालीस ओवर से पहले: एक सौ बयासी पर पाँच।", "Zaheer ne Kapugedera ko bhi chalta kiya. 40 over se pehle: 182 par 5.", "Zaheer removed Kapugedera too. Before the 40th over was done: 182 for 5.")],
[("लेकिन महेला डटे रहे। जोखिम कम, टाइमिंग लाजवाब।", "Lekin Mahela date rahe. Jokhim kam, timing laajawaab.", "But Mahela stood firm. Few risks, perfect timing."),
 ("पहले पचास रन, उनचास गेंदों पर।", "Pehle 50 run, 49 gendon par.", "His first fifty took 49 balls."),
 ("अगले पचास, सिर्फ़ पैंतीस गेंदों पर।", "Agle 50, sirf 35 gendon par.", "The next fifty, just 35."),
 ("शतक चौरासी गेंदों पर, ज़हीर को लगातार दो चौके लगाकर।", "Shatak 84 gendon par, Zaheer ko lagataar 2 chauke lagakar.", "A hundred off 84 balls, sealed with consecutive fours off Zaheer.")],
[("वर्ल्ड कप फ़ाइनल में शतक।", "World Cup final mein shatak.", "A hundred in a World Cup final."),
 ("नाबाद एक सौ तीन। अट्ठासी गेंद। तेरह चौके।", "Naabaad 103. 88 gend. 13 chauke.", "103 not out. 88 balls. 13 fours.")],
[("आख़िरी दस ओवर में श्रीलंका ने इक्यानवे रन बनाए।", "Aakhri 10 over mein Sri Lanka ne 91 run banaye.", "Sri Lanka made 91 in the last ten overs."),
 ("इनमें से तिरसठ रन आख़िरी पाँच ओवर के पावरप्ले में आए।", "Inmein se 63 run aakhri 5 over ke powerplay mein aaye.", "63 of them came in the batting powerplay, the last five overs."),
 ("नुवान कुलसेकरा के बत्तीस। और थिसारा परेरा के नौ गेंदों पर नाबाद बाईस।", "Nuwan Kulasekara ke 32. Aur Thisara Perera ke 9 gendon par naabaad 22.", "Nuwan Kulasekara made 32. Thisara Perera, 22 not out off nine balls."),
 ("पारी की आख़िरी गेंद: परेरा का छक्का।", "Pari ki aakhri gend: Perera ka chhakka.", "Last ball of the innings: Perera hits a six.")],
[("जिस ज़हीर ने तीन मेडन से शुरुआत की थी, उनके आख़िरी दो ओवर में पैंतीस रन गए।", "Jis Zaheer ne 3 maiden se shuruaat ki thi, unke aakhri 2 over mein 35 run gaye.", "Zaheer, who began with three maidens, went for 35 in his last two overs."),
 ("श्रीलंका: पचास ओवर में दो सौ चौहत्तर पर छह।", "Sri Lanka: 50 over mein 274 par 6.", "Sri Lanka: 274 for 6 in 50 overs.")],
[("भारत के सामने लक्ष्य: दो सौ पचहत्तर।", "Bharat ke saamne lakshya: 275.", "India's target: 275."),
 ("वर्ल्ड कप फ़ाइनल में इतना बड़ा लक्ष्य पहले कभी हासिल नहीं हुआ था।", "World Cup final mein itna bada lakshya pehle kabhi haasil nahi hua tha.", "No target this big had ever been chased in a World Cup final."),
 ("पिछले नौ फ़ाइनल में बाद में बल्लेबाज़ी करने वाली टीम सिर्फ़ दो बार जीती थी।", "Pichhle 9 final mein baad mein ballebaazi karne wali team sirf 2 baar jeeti thi.", "In nine previous finals, the side batting second had won only twice."),
 ("और फ़ाइनल में शतक बनाने वाला बल्लेबाज़ कभी हारा नहीं था।", "Aur final mein shatak banane wala ballebaaz kabhi haara nahi tha.", "And no one who scored a hundred in a final had ever lost.")],
# ---- 4 31 for 2
[("लसिथ मलिंगा। पारी की दूसरी ही गेंद।", "Lasith Malinga. Pari ki doosri hi gend.", "Lasith Malinga. Second ball of the innings."),
 ("वीरेंद्र सहवाग एल बी डब्ल्यू। रिव्यू लिया, पर फ़ैसला नहीं बदला।", "Virender Sehwag LBW. Review liya, par faisla nahi badla.", "Virender Sehwag lbw. He reviewed; the decision stood."),
 ("वही सहवाग, जो दो हज़ार तीन के फ़ाइनल में भारत के टॉप स्कोरर थे। स्कोर: शून्य पर एक।", "Wahi Sehwag, jo 2003 ke final mein Bharat ke top scorer the. Score: 0 par 1.", "The same Sehwag who top-scored for India in the 2003 final. 0 for 1.")],
[("सचिन तेंदुलकर ने दो चौके लगाए। चौदह गेंदों पर अठारह रन।", "Sachin Tendulkar ne 2 chauke lagaye. 14 gendon par 18 run.", "Sachin Tendulkar hit two fours: 18 off 14 balls."),
 ("फिर सातवें ओवर की पहली गेंद। मलिंगा, ऑफ़ स्टंप के बाहर।", "Phir 7ve over ki pehli gend. Malinga, off stump ke baahar.", "Then the first ball of the seventh over. Malinga, outside off stump.")],
[("बल्ले का किनारा… और संगकारा ने दाईं तरफ़ डाइव लगाकर कैच पकड़ लिया।", "Balle ka kinara… aur Sangakkara ne daayin taraf dive lagakar catch pakad liya.", "An edge… and Sangakkara dived to his right to take the catch."),
 ("सचिन आउट। इकतीस पर दो।", "Sachin out. 31 par 2.", "Sachin out. 31 for 2.")],
[("वानखेड़े का ज़्यादातर हिस्सा ख़ामोश हो गया।", "Wankhede ka zyadatar hissa khaamosh ho gaya.", "Most of the Wankhede went silent."),
 ("सचिन लौट रहे थे, अपने आख़िरी वर्ल्ड कप की आख़िरी पारी खेलकर।", "Sachin laut rahe the, apne aakhri World Cup ki aakhri pari khelkar.", "Sachin walked back, his last innings at his last World Cup over."),
 ("इस टूर्नामेंट में उनके चार सौ बयासी रन रहे।", "Is tournament mein unke 482 run rahe.", "He finished the tournament with 482 runs.")],
[("अब ज़िम्मेदारी गौतम गंभीर और विराट कोहली पर थी।", "Ab zimmedari Gautam Gambhir aur Virat Kohli par thi.", "Now it was up to Gautam Gambhir and Virat Kohli."),
 ("चौके कम, दौड़कर रन ज़्यादा।", "Chauke kam, daudkar run zyada.", "Few boundaries, plenty of running."),
 ("तिरानवे गेंदों पर तिरासी रन की साझेदारी।", "93 gendon par 83 run ki saajhedari.", "A stand of 83 off 93 balls.")],
[("फिर दिलशान ने अपनी ही गेंद पर एक हाथ से ग़ज़ब का कैच पकड़ा।", "Phir Dilshan ne apni hi gend par ek haath se ghazab ka catch pakda.", "Then Dilshan took a stunning one-handed catch off his own bowling."),
 ("कोहली पैंतीस पर आउट। एक सौ चौदह पर तीन।", "Kohli 35 par out. 114 par 3.", "Kohli out for 35. 114 for 3."),
 ("जीत अब भी एक सौ इकसठ रन दूर थी।", "Jeet ab bhi 161 run door thi.", "India still needed 161.")],
# ---- 5 the captain's call
[("अगला नंबर युवराज सिंह का माना जा रहा था, जो टूर्नामेंट में ज़बरदस्त फ़ॉर्म में थे।", "Agla number Yuvraj Singh ka maana ja raha tha, jo tournament mein zabardast form mein the.", "Yuvraj Singh, in superb form all tournament, was expected next."),
 ("लेकिन मैदान पर उतरे कप्तान महेंद्र सिंह धोनी।", "Lekin maidaan par utre captain Mahendra Singh Dhoni.", "But out walked the captain, Mahendra Singh Dhoni.")],
[("दाँव बड़ा था।", "Daanv bada tha.", "It was a gamble."),
 ("इस वर्ल्ड कप में फ़ाइनल से पहले धोनी का सबसे बड़ा स्कोर सिर्फ़ चौंतीस था।", "Is World Cup mein final se pehle Dhoni ka sabse bada score sirf 34 tha.", "Before the final, Dhoni's highest score at this World Cup was just 34.")],
[("वजह धोनी ने बाद में ख़ुद बताई।", "Wajah Dhoni ne baad mein khud bataayi.", "Dhoni explained it himself later."),
 ("धोनी के मुताबिक़, उस वक़्त मुरलीधरन गेंदबाज़ी कर रहे थे।", "Dhoni ke mutabiq, us waqt Muralitharan gendbaazi kar rahe the.", "By Dhoni's account, Muralitharan was bowling at the time."),
 ("और चेन्नई सुपर किंग्स के नेट्स में धोनी उन्हें बहुत खेल चुके थे।", "Aur Chennai Super Kings ke nets mein Dhoni unhein bahut khel chuke the.", "And Dhoni had faced him a lot in the Chennai Super Kings nets.")],
[("मैच के बाद धोनी ने कहा: यह एक बड़ा फ़ैसला था।", "Match ke baad Dhoni ne kaha: yeh ek bada faisla tha.", "After the match Dhoni said: \"It was a big decision…\""),
 ("अगर मैं ख़ुद ऊपर आता और रन नहीं बनाता, तो मुझसे पूछा जाता कि मैं पीछे क्यों नहीं रुका।", "Agar main khud upar aata aur run nahi banata, to mujhse poochha jaata ki main peechhe kyun nahi ruka.", "\"…if I promoted myself and didn't score runs I would be asked why I couldn't stay back?\"")],
[("रात में ओस भी थी, और गेंद गीली हो रही थी।", "Raat mein os bhi thi, aur gend geeli ho rahi thi.", "There was dew that night, and the ball was getting wet."),
 ("धोनी ने बावन गेंदों पर पचास पूरे किए।", "Dhoni ne 52 gendon par 50 poore kiye.", "Dhoni reached fifty off 52 balls."),
 ("गंभीर के साथ एक सौ अठारह गेंदों पर एक सौ नौ रन की साझेदारी।", "Gambhir ke saath 118 gendon par 109 run ki saajhedari.", "With Gambhir he added 109 off 118 balls.")],
[("गंभीर सत्तानवे पर पहुँच चुके थे। फ़ाइनल का शतक बस तीन रन दूर।", "Gambhir 97 par pahunch chuke the. Final ka shatak bas 3 run door.", "Gambhir had reached 97. A hundred in the final was three runs away."),
 ("थिसारा परेरा की गेंद पर वो क्रीज़ से बाहर निकले, बड़ा शॉट चूके, और बोल्ड हो गए।", "Thisara Perera ki gend par woh crease se baahar nikle, bada shot chooke, aur bowled ho gaye.", "He came down the pitch to Thisara Perera, missed the big shot, and was bowled."),
 ("एक सौ बाईस गेंद, नौ चौके। स्कोर: दो सौ तेईस पर चार।", "122 gend, 9 chauke. Score: 223 par 4.", "122 balls, nine fours. 223 for 4.")],
[("धोनी ने बाद में कहा: काश गौतम वो बड़ा शतक पूरा कर पाते।", "Dhoni ne baad mein kaha: kaash Gautam woh bada shatak poora kar paate.", "Dhoni said afterwards: \"I would have liked Gautam to go on and get that big hundred.\""),
 ("अब भारत को बावन गेंदों पर बावन रन चाहिए थे।", "Ab Bharat ko 52 gendon par 52 run chahiye the.", "India now needed 52 from 52 balls.")],
# ---- 6 the last six
[("अब धोनी के साथ थे युवराज सिंह।", "Ab Dhoni ke saath the Yuvraj Singh.", "Now Yuvraj Singh joined Dhoni."),
 ("दोनों ने कोई विकेट नहीं गिरने दिया, और रन आते रहे।", "Donon ne koi wicket nahi girne diya, aur run aate rahe.", "They did not lose another wicket, and the runs kept coming.")],
[("अड़तालीस ओवर ख़त्म। बारह गेंदों पर सिर्फ़ पाँच रन चाहिए।", "48 over khatm. 12 gendon par sirf 5 run chahiye.", "After 48 overs: five needed from 12 balls."),
 ("अगली गेंद पर युवराज ने एक रन लिया। अब चाहिए चार।", "Agli gend par Yuvraj ne ek run liya. Ab chahiye 4.", "Yuvraj took a single off the next ball. Four to win.")],
[("गेंदबाज़: नुवान कुलसेकरा। सामने: धोनी।", "Gendbaaz: Nuwan Kulasekara. Saamne: Dhoni.", "The bowler: Nuwan Kulasekara. On strike: Dhoni."),
 ("उनचासवें ओवर की दूसरी गेंद।", "49ve over ki doosri gend.", "Second ball of the 49th over.")],
[("धोनी का बल्ला घूमा… गेंद लॉन्ग-ऑन के ऊपर से… छक्का!", "Dhoni ka balla ghooma… gend long-on ke upar se… chhakka!", "Dhoni swings… over long-on… six!"),
 ("भारत छह विकेट से जीता, दस गेंदें बाक़ी रहते।", "Bharat 6 wicket se jeeta, 10 gendein baaqi rehte.", "India win by six wickets with ten balls to spare."),
 ("अट्ठाईस साल बाद, भारत फिर वर्ल्ड चैंपियन!", "28 saal baad, Bharat phir world champion!", "After 28 years, India are world champions again!")],
[("धोनी: नाबाद इक्यानवे, सिर्फ़ उनासी गेंदों पर।", "Dhoni: naabaad 91, sirf 79 gendon par.", "Dhoni: 91 not out off just 79 balls."),
 ("आठ चौके, दो छक्के। और प्लेयर ऑफ़ द मैच।", "8 chauke, 2 chhakke. Aur Player of the Match.", "Eight fours, two sixes. And Player of the Match."),
 ("युवराज के साथ नाबाद चौवन रन की साझेदारी, सिर्फ़ बयालीस गेंदों पर।", "Yuvraj ke saath naabaad 54 run ki saajhedari, sirf 42 gendon par.", "With Yuvraj, an unbroken stand of 54 off just 42 balls.")],
[("यह वर्ल्ड कप फ़ाइनल का सबसे बड़ा सफल रन चेज़ था।", "Yeh World Cup final ka sabse bada safal run chase tha.", "It was the highest successful run chase in a World Cup final."),
 ("और पहली बार किसी टीम ने अपने ही देश में वर्ल्ड कप फ़ाइनल जीता।", "Aur pehli baar kisi team ne apne hi desh mein World Cup final jeeta.", "And for the first time, a team had won a World Cup final on home soil.")],
[("प्लेयर ऑफ़ द टूर्नामेंट बने युवराज सिंह: तीन सौ बासठ रन, पंद्रह विकेट, और चार बार मैन ऑफ़ द मैच।", "Player of the Tournament bane Yuvraj Singh: 362 run, 15 wicket, aur 4 baar Man of the Match.", "Yuvraj Singh was Player of the Tournament: 362 runs, 15 wickets and four Man of the Match awards."),
 ("सबसे ज़्यादा रन: श्रीलंका के दिलशान, पूरे पाँच सौ।", "Sabse zyada run: Sri Lanka ke Dilshan, poore 500.", "Most runs: Sri Lanka's Dilshan, with 500."),
 ("सबसे ज़्यादा विकेट: ज़हीर ख़ान और पाकिस्तान के शाहिद अफ़रीदी, इक्कीस-इक्कीस।", "Sabse zyada wicket: Zaheer Khan aur Pakistan ke Shahid Afridi, 21-21.", "Most wickets: Zaheer Khan and Pakistan's Shahid Afridi, 21 each.")],
# ---- 7 for Sachin
[("जश्न शुरू हुआ। और साथियों ने सचिन तेंदुलकर को कंधों पर उठा लिया।", "Jashn shuru hua. Aur saathiyon ne Sachin Tendulkar ko kandhon par utha liya.", "The celebrations began. And his team-mates lifted Sachin Tendulkar onto their shoulders."),
 ("वानखेड़े का पूरा चक्कर।", "Wankhede ka poora chakkar.", "A lap of honour around the Wankhede.")],
[("विराट कोहली ने कहा: इन्होंने इक्कीस साल तक देश का बोझ उठाया है।", "Virat Kohli ne kaha: inhone 21 saal tak desh ka bojh uthaya hai.", "Virat Kohli said: \"He's carried the burden of the nation for 21 years.\""),
 ("अब वक़्त है कि हम इन्हें अपने कंधों पर उठाएँ।", "Ab waqt hai ki hum inhein apne kandhon par uthayein.", "\"So it's time we carried him on our shoulders.\"")],
[("सचिन बोले: वर्ल्ड कप जीतना मेरी ज़िंदगी का सबसे गर्व भरा पल है।", "Sachin bole: World Cup jeetna meri zindagi ka sabse garv bhara pal hai.", "Sachin said: \"Winning the World Cup is the proudest moment of my life.\""),
 ("मैं ख़ुशी के आँसू रोक नहीं पाया।", "Main khushi ke aansoo rok nahi paaya.", "\"I couldn't control my tears of joy.\""),
 ("छठी कोशिश में, अपने ही शहर में, ट्रॉफ़ी उनके हाथ में थी।", "Chhathi koshish mein, apne hi shehar mein, trophy unke haath mein thi.", "At the sixth attempt, in his own city, the trophy was his.")],
[("गौतम गंभीर ने कहा: सारा श्रेय सचिन तेंदुलकर को। हम उन्हीं के लिए खेले।", "Gautam Gambhir ne kaha: saara shrey Sachin Tendulkar ko. Hum unhi ke liye khele.", "Gautam Gambhir said: \"All credit goes to Sachin Tendulkar. We played for him.\""),
 ("युवराज सिंह बोले: बाद में बल्लेबाज़ी करने का दबाव बहुत होता है, लेकिन गौती और एम एस ने कमाल खेला।", "Yuvraj Singh bole: baad mein ballebaazi karne ka dabaav bahut hota hai, lekin Gauti aur MS ne kamaal khela.", "Yuvraj Singh said: \"Batting second is lot of pressure but Gauti and MS played outstandingly.\"")],
[("और श्रीलंका? हार में भी शान।", "Aur Sri Lanka? Haar mein bhi shaan.", "And Sri Lanka? Gracious in defeat."),
 ("कप्तान संगकारा ने कहा: मुझे सब पर गर्व है, ख़ासकर महेला पर, जिन्होंने इतने बड़े मौक़े पर शानदार शतक बनाया।", "Captain Sangakkara ne kaha: mujhe sab par garv hai, khaaskar Mahela par, jinhone itne bade mauqe par shaandaar shatak banaya.", "Captain Sangakkara said: \"Very proud of everyone, especially Mahela who rose up to the occasion and put up a great hundred.\"")],
[("महेला वर्ल्ड कप फ़ाइनल में शतक बनाकर हारने वाले पहले बल्लेबाज़ बने।", "Mahela World Cup final mein shatak banakar haarne wale pehle ballebaaz bane.", "Mahela became the first man to score a hundred in a World Cup final and lose."),
 ("और मुरलीधरन ने आठ ओवर में उनतालीस रन देकर, बिना विकेट के, इंटरनेशनल क्रिकेट को अलविदा कहा।", "Aur Muralitharan ne 8 over mein 39 run dekar, bina wicket ke, international cricket ko alvida kaha.", "And Muralitharan, wicketless for 39 from eight overs, said goodbye to international cricket."),
 ("उन्होंने कहा: थोड़ी मायूसी है, क्योंकि मेरा मक़सद वर्ल्ड कप जीतना था।", "Unhone kaha: thodi mayoosi hai, kyunki mera maqsad World Cup jeetna tha.", "He said: \"It was a little bit disappointing because my main aim was to win the World Cup.\"")],
[("महेला का शतक। गंभीर के सत्तानवे। धोनी का फ़ैसला। और वो आख़िरी छक्का।", "Mahela ka shatak. Gambhir ke 97. Dhoni ka faisla. Aur woh aakhri chhakka.", "Mahela's hundred. Gambhir's 97. Dhoni's call. And that final six."),
 ("वानखेड़े की वो रात, जब अट्ठाईस साल का इंतज़ार एक छक्के पर ख़त्म हुआ।", "Wankhede ki woh raat, jab 28 saal ka intezaar ek chhakke par khatm hua.", "That night at the Wankhede, when a 28-year wait ended with a six.")],
# ---- end card
[("आपके लिए उस फ़ाइनल का सबसे बड़ा पल कौन सा था? कमेंट में ज़रूर बताइए।", "Aapke liye us final ka sabse bada pal kaun sa tha? Comment mein zaroor bataiye.", "What was the biggest moment of that final for you? Tell us in the comments."),
 ("अगला एपिसोड: कोहली, लास्ट डांस। वो रात जब अठारह साल का लड़का बड़ा हो गया।", "Agla episode: Kohli, Last Dance. Woh raat jab 18 saal ka ladka bada ho gaya.", "Next episode: Kohli, Last Dance. The night an 18-year-old grew up."),
 ("क्रिकेट कहानी को सब्सक्राइब कीजिए, और अगली कहानी में मिलते हैं।", "Cricket Kahani ko subscribe kijiye, aur agli kahani mein milte hain.", "Subscribe to Cricket Kahani, and see you in the next story.")],
]
if __name__ == '__main__':
    lines = [' '.join(seg[0] for seg in shot) for shot in S]
    json.dump({KEY: {"voice": VOICE, "rate": RATE, "pitch": "+0Hz", "lines": lines}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    caps = [[{"d": len(seg[0]), "r": seg[1], "e": seg[2]} for seg in shot] for shot in S]
    open(f'{HERE}/caps.js', 'w').write("/* 2011 World Cup final — captions (Roman Hindi/Urdu + English), one per sentence group of each shot. Generated from the fact-checked script (gen.py). d = length of the spoken Devanagari text (used only to time the caption). */\nconst CAPS = " + json.dumps(caps, ensure_ascii=False, indent=0) + ";\nconst CHAPTERS = " + json.dumps({str(k): v for k, v in CH.items()}, ensure_ascii=False) + ";\n")
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Aakhri Gend · Long-form film · voice {VOICE} {RATE} (edge-tts) · widescreen 1920x1080 · target 8–12 min · calendar date 2026-12-13\n\nEach numbered shot is one narration line. Line 1 = spoken Hindi/Urdu (Devanagari, numbers as words), line 2 = Roman caption, EN = English caption.\n"
    for i, shot in enumerate(S):
        if i in CH: md += f"\n---\n\n### Chapter {CH[i][0]}: {CH[i][1]} ({CH[i][2]})\n"
        md += f"\n## s{i:02d}\n"
        for seg in shot: md += f"\n{seg[0]}\n\n*{seg[1]}*\n\nEN: {seg[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md)
    w = sum(len(l.split()) for l in lines); print(len(S), 'shots', sum(len(s) for s in S), 'segments', w, 'words', sum(len(l) for l in lines), 'chars; longest line', max(len(l) for l in lines))
