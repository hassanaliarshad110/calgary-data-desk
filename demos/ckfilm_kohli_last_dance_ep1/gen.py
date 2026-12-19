#!/usr/bin/env python3
"""Cricket Kahani film — Kohli: Last Dance, Ep 1: the night an 18-year-old grew up.
Writes ck_lines.json (narration, Devanagari), caps.js (Roman Hindi/Urdu + English captions, one per sentence group)
and script.md from one table, so the three versions of every line stay in step.
A shot = one narration line = one scene. Each shot is a list of segments (dev, roman, english); a segment is one caption."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TITLE = "Kohli: Last Dance, Ep 1 — Woh raat jab 18 saal ka ladka bada ho gaya"
EN = "Kohli: Last Dance, Ep 1 — the night an 18-year-old grew up"
KEY = "hi_kld1"; VOICE = "hi-IN-MadhurNeural"; RATE = "+10%"
CH = {  # chapter cards (silent title cards) shown before the given shot
 3: ("1", "NAU SAAL KA LADKA", "A nine-year-old boy"),
 9: ("2", "KOTLA, DECEMBER 2006", "The Kotla, December 2006"),
 11: ("3", "RAAT KE TEEN BAJE", "Three in the morning"),
 14: ("4", "MAIN KHELNA CHAHTA HOON", "\"I want to play\""),
 16: ("5", "LAMBA KHELNA HAI", "\"We have to bat long\""),
 23: ("6", "MALAYSIA 2008", "Malaysia, 2008"),
 31: ("7", "BHARAT KI CAP", "The India cap"),
 36: ("8", "PEHLA SHATAK", "The first hundred"),
}
S = [
# ---- cold open
[("उन्नीस दिसंबर दो हज़ार छह। रात के क़रीब तीन बजे।", "19 December 2006. Raat ke qareeb 3 baje.", "19 December 2006. About three in the morning."),
 ("दिल्ली के एक घर में, अठारह साल के एक लड़के ने अपने पिता को खो दिया।", "Dilli ke ek ghar mein, 18 saal ke ek ladke ne apne pita ko kho diya.", "In a house in Delhi, an 18-year-old boy lost his father."),
 ("और कुछ ही घंटों बाद, वही लड़का बल्ला लेकर मैदान की तरफ़ चल पड़ा।", "Aur kuchh hi ghanton baad, wahi ladka balla lekar maidaan ki taraf chal pada.", "A few hours later, that same boy picked up his bat and set off for the ground.")],
[("उस लड़के का नाम था विराट कोहली।", "Us ladke ka naam tha Virat Kohli.", "The boy's name was Virat Kohli."),
 ("विराट ने बाद में कहा: उस दिन, खेल को लेकर मेरा नज़रिया बदल गया।", "Virat ne baad mein kaha: us din, khel ko lekar mera nazariya badal gaya.", "Virat said later: \"The way I approached the game changed that day.\""),
 ("कोहली: लास्ट डांस, पहला एपिसोड। वो रात, जब अठारह साल का लड़का बड़ा हो गया।", "Kohli: Last Dance, pehla episode. Woh raat, jab 18 saal ka ladka bada ho gaya.", "Kohli: Last Dance, episode one. The night an 18-year-old grew up."),
 ("आप देख रहे हैं क्रिकेट कहानी।", "Aap dekh rahe hain Cricket Kahani.", "You are watching Cricket Kahani.")],
[("सितंबर दो हज़ार छब्बीस में विराट ने दो हज़ार सत्ताईस के वर्ल्ड कप के बारे में कहा: मेरे लिए, यह भारत की तरफ़ से आख़िरी वर्ल्ड कप होगा।", "September 2026 mein Virat ne 2027 ke World Cup ke baare mein kaha: mere liye, yeh Bharat ki taraf se aakhri World Cup hoga.", "In September 2026 Virat said of the 2027 World Cup: \"For me, it's the last World Cup I'm going to play for India.\""),
 ("उस वर्ल्ड कप तक, हर महीने, हम उनके सफ़र का एक पड़ाव सुनाएँगे।", "Us World Cup tak, har mahine, hum unke safar ka ek padaav sunayenge.", "Until that World Cup, every month, we will tell one chapter of his journey."),
 ("और यह सफ़र शुरू होता है पश्चिमी दिल्ली से।", "Aur yeh safar shuru hota hai Pashchimi Dilli se.", "And that journey begins in West Delhi.")],
# ---- 1 a nine-year-old boy
[("विराट कोहली का जन्म पाँच नवंबर उन्नीस सौ अट्ठासी को हुआ। बचपन दिल्ली के उत्तम नगर में बीता।", "Virat Kohli ka janm 5 November 1988 ko hua. Bachpan Dilli ke Uttam Nagar mein beeta.", "Virat Kohli was born on 5 November 1988 and grew up in Uttam Nagar, Delhi."),
 ("पिता प्रेम कोहली वकील थे। माँ सरोज कोहली घर सँभालती थीं।", "Pita Prem Kohli vakeel the. Maa Saroj Kohli ghar sambhalti thin.", "His father, Prem Kohli, was a lawyer. His mother, Saroj Kohli, was a homemaker.")],
[("तीस मई उन्नीस सौ अट्ठानवे। कोच राजकुमार शर्मा ने वेस्ट दिल्ली क्रिकेट अकैडमी शुरू की।", "30 May 1998. Coach Rajkumar Sharma ne West Delhi Cricket Academy shuru ki.", "30 May 1998. Coach Rajkumar Sharma opened the West Delhi Cricket Academy."),
 ("सबसे पहले आने वालों में था नौ साल का विराट, अपने पिता और भाई के साथ।", "Sabse pehle aane walon mein tha 9 saal ka Virat, apne pita aur bhai ke saath.", "Among the first through the doors was nine-year-old Virat, with his father and brother."),
 ("घर से अकैडमी क़रीब तीन मील दूर थी। विराट साइकिल से आते थे, किट बैग हैंडल पर टँगा हुआ।", "Ghar se academy qareeb 3 meel door thi. Virat cycle se aate the, kit bag handle par tanga hua.", "The academy was about three miles from home. Virat would cycle there with his kitbag on the handlebars.")],
[("कोच राजकुमार याद करते हैं: वो बाउंड्री से विकेटकीपर तक थ्रो फेंकता था, जो उस उम्र में आम बात नहीं थी।", "Coach Rajkumar yaad karte hain: woh boundary se wicketkeeper tak throw phenkta tha, jo us umr mein aam baat nahi thi.", "Coach Rajkumar recalls: \"He used to throw the ball from the deep to the wicketkeeper, which was not common at that age.\""),
 ("और उसकी चाहत थी कि अपनी उम्र के बच्चों के साथ नहीं, बड़े लड़कों के साथ खेले।", "Aur uski chaahat thi ki apni umr ke bachchon ke saath nahi, bade ladkon ke saath khele.", "\"He had that ambition to play with the bigger boys and not in his age group.\"")],
[("फिर दिल्ली की एक जूनियर टीम के चयन का वक़्त आया।", "Phir Dilli ki ek junior team ke chayan ka waqt aaya.", "Then came selection for a Delhi junior team."),
 ("विराट के मुताबिक़, किसी ने उनके पिता से कहा: लड़के में क़ाबिलियत है, पर चयन पक्का करने के लिए कुछ और देना होगा।", "Virat ke mutabiq, kisi ne unke pita se kaha: ladke mein qabiliyat hai, par chayan pakka karne ke liye kuchh aur dena hoga.", "By Virat's account, someone told his father that the boy had the merit, but \"a little extra\" was needed to confirm his selection."),
 ("प्रेम कोहली का जवाब था: विराट को चुनना है, तो सिर्फ़ मेरिट पर चुनिए। मैं ऊपर से कुछ नहीं दूँगा।", "Prem Kohli ka jawab tha: Virat ko chunna hai, to sirf merit par chuniye. Main upar se kuchh nahi doonga.", "Prem Kohli's reply: \"If you want to select Virat then let it be purely on merit. I will give you nothing extra.\"")],
[("विराट बताते हैं: मैं बहुत रोया। मैं टूट गया था।", "Virat batate hain: main bahut roya. Main toot gaya tha.", "Virat says: \"I cried a lot. I was broken.\""),
 ("लेकिन उस वाक़ये से एक सबक़ मिला: पिता ने सही रास्ता बातों से नहीं, अपने काम से दिखाया।", "Lekin us waaqiye se ek sabaq mila: pita ne sahi raasta baaton se nahi, apne kaam se dikhaya.", "But he took a lesson from it: \"My father showed me the right way through his actions and not merely words.\"")],
[("मेहनत जारी रही। और दो हज़ार छह में, विराट दिल्ली की रणजी टीम तक पहुँच गए।", "Mehnat jaari rahi. Aur 2006 mein, Virat Dilli ki Ranji team tak pahunch gaye.", "The work went on, and in 2006 Virat reached Delhi's Ranji Trophy team."),
 ("उम्र अठारह साल। और फिर आया दिसंबर।", "Umr 18 saal. Aur phir aaya December.", "He was 18. And then came December.")],
# ---- 2 the Kotla, December 2006
[("सत्रह दिसंबर दो हज़ार छह। दिल्ली का फ़िरोज़ शाह कोटला। रणजी ट्रॉफ़ी: दिल्ली बनाम कर्नाटक।", "17 December 2006. Dilli ka Feroz Shah Kotla. Ranji Trophy: Dilli banaam Karnataka.", "17 December 2006. The Feroz Shah Kotla, Delhi. Ranji Trophy: Delhi v Karnataka."),
 ("कर्नाटक ने पहले बल्लेबाज़ी की, और चार सौ छियालीस रन बना दिए।", "Karnataka ne pehle ballebaazi ki, aur 446 run bana diye.", "Karnataka batted first and made 446.")],
[("जवाब में दिल्ली की पारी लड़खड़ा गई। उनसठ रन पर पाँच विकेट गिर चुके थे।", "Jawab mein Dilli ki pari ladkhada gayi. 59 run par 5 wicket gir chuke the.", "In reply Delhi stumbled: five wickets down for 59."),
 ("क्रीज़ पर थे अठारह साल के विराट, और विकेटकीपर पुनीत बिष्ट, जो अपना दूसरा ही रणजी मैच खेल रहे थे।", "Crease par the 18 saal ke Virat, aur wicketkeeper Punit Bisht, jo apna doosra hi Ranji match khel rahe the.", "At the crease were 18-year-old Virat and wicketkeeper Punit Bisht, who was playing only his second Ranji Trophy match."),
 ("दूसरे दिन का खेल ख़त्म हुआ: दिल्ली एक सौ तीन पर पाँच। विराट चालीस नॉट आउट।", "Doosre din ka khel khatm hua: Dilli 103 par 5. Virat 40 not out.", "At stumps on day two: Delhi 103 for 5. Virat 40 not out."),
 ("फ़ॉलो-ऑन का ख़तरा अब भी सिर पर था।", "Follow-on ka khatra ab bhi sar par tha.", "The follow-on still loomed.")],
# ---- 3 three in the morning
[("विराट घर लौटे। अगली सुबह फिर बल्लेबाज़ी करनी थी।", "Virat ghar laute. Agli subah phir ballebaazi karni thi.", "Virat went home. He had to bat again the next morning."),
 ("और उसी रात, क़रीब तीन बजे, उनके पिता प्रेम कोहली की तबीयत अचानक बिगड़ गई।", "Aur usi raat, qareeb 3 baje, unke pita Prem Kohli ki tabiyat achanak bigad gayi.", "And that night, at about 3 am, his father Prem Kohli was suddenly taken ill."),
 ("विराट ने बाद में बताया: हमें मदद नहीं मिल पाई। जब तक एम्बुलेंस आई, सब ख़त्म हो चुका था।", "Virat ne baad mein bataya: humein madad nahi mil paayi. Jab tak ambulance aayi, sab khatm ho chuka tha.", "Virat said later: \"We just couldn't get help. By the time ambulance and everything came, everything was already gone.\"")],
[("प्रेम कोहली नहीं रहे।", "Prem Kohli nahi rahe.", "Prem Kohli had died."),
 ("वही पिता, जो नौ साल के बेटे को ख़ुद अकैडमी लेकर गए थे।", "Wahi pita, jo 9 saal ke bete ko khud academy lekar gaye the.", "The father who had himself taken his nine-year-old son to the academy.")],
[("रात में ही विराट ने अपने कोच राजकुमार शर्मा को फ़ोन किया। कोच उस वक़्त ऑस्ट्रेलिया के सिडनी शहर में थे।", "Raat mein hi Virat ne apne coach Rajkumar Sharma ko phone kiya. Coach us waqt Australia ke Sydney shehar mein the.", "In the night Virat phoned his coach, Rajkumar Sharma, who was in Sydney, Australia."),
 ("राजकुमार याद करते हैं: वो रो रहा था, बस रो रहा था।", "Rajkumar yaad karte hain: woh ro raha tha, bas ro raha tha.", "Rajkumar recalls: \"He was crying, just crying.\""),
 ("मैंने पूछा, तुम क्या करना चाहते हो? उसने कहा, मैं बल्लेबाज़ी करना चाहता हूँ।", "Maine poochha, tum kya karna chahte ho? Usne kaha, main ballebaazi karna chahta hoon.", "\"I asked him what he wanted to do. He said he wanted to bat.\""),
 ("कोच ने उसे जाने को कहा। और यह भी, कि यही वक़्त है अपना किरदार दिखाने का।", "Coach ne use jaane ko kaha. Aur yeh bhi, ki yahi waqt hai apna kirdaar dikhane ka.", "The coach told him to go ahead, and that \"this is the time to show your character.\"")],
# ---- 4 "I want to play"
[("उन्नीस दिसंबर की सुबह। विराट कोटला के ड्रेसिंग रूम में पहुँचे।", "19 December ki subah. Virat Kotla ke dressing room mein pahunche.", "The morning of 19 December. Virat walked into the Kotla dressing room."),
 ("पुनीत बिष्ट को याद है: कमरे में सन्नाटा था, और एक कोने में बैठा था वो लड़का, आँखें भरी हुईं।", "Punit Bisht ko yaad hai: kamre mein sannata tha, aur ek kone mein baitha tha woh ladka, aankhein bhari huin.", "Punit Bisht remembers a silent room, and the boy sitting in a corner, his eyes welling up.")],
[("कप्तान मिथुन मन्हास ने पूछा: क्या हुआ, बेटा? विराट ने धीरे से कहा: मेरे पिता नहीं रहे।", "Kaptaan Mithun Manhas ne poochha: kya hua, beta? Virat ne dheere se kaha: mere pita nahi rahe.", "Captain Mithun Manhas asked: \"What's wrong, beta?\" \"I lost my father,\" Virat mumbled."),
 ("मन्हास ने कहा, घर जाओ। जवाब मिला: मैं खेलना चाहता हूँ।", "Manhas ne kaha, ghar jao. Jawab mila: main khelna chahta hoon.", "Manhas told him to go home. The answer: \"I want to play.\""),
 ("कोच चेतन चौहान ने भी घर लौटने का विकल्प दिया। पर चौहान के शब्दों में, वो अड़ा रहा।", "Coach Chetan Chauhan ne bhi ghar lautne ka vikalp diya. Par Chauhan ke shabdon mein, woh ada raha.", "Coach Chetan Chauhan also offered him the option to return home. In Chauhan's words, \"he was adamant.\"")],
# ---- 5 "we have to bat long"
[("खेल शुरू हुआ। विराट और पुनीत बिष्ट फिर क्रीज़ पर थे।", "Khel shuru hua. Virat aur Punit Bisht phir crease par the.", "Play began. Virat and Punit Bisht were back at the crease."),
 ("बिष्ट याद करते हैं: हमारी बात बहुत कम होती थी।", "Bisht yaad karte hain: hamari baat bahut kam hoti thi.", "Bisht recalls: \"We had very little conversation.\""),
 ("वो बस पास आकर इतना कहता: लंबा खेलना है, आउट नहीं होना है।", "Woh bas paas aakar itna kehta: lamba khelna hai, out nahi hona hai.", "\"He would just come and say, 'lamba khelna hai, out nahi hona hai'\": we have to bat long, we must not get out.")],
[("गेंद दर गेंद। ओवर दर ओवर।", "Gend dar gend. Over dar over.", "Ball by ball. Over by over."),
 ("विराट की पारी: दो सौ इक्यासी मिनट। दो सौ अड़तीस गेंदें। सोलह चौके।", "Virat ki pari: 281 minute. 238 gendein. 16 chauke.", "Virat's innings: 281 minutes. 238 balls. 16 fours."),
 ("और बिष्ट के साथ छठे विकेट के लिए एक सौ बावन रन की साझेदारी।", "Aur Bisht ke saath chhathe wicket ke liye 152 run ki saajhedaari.", "And a stand of 152 for the sixth wicket with Bisht.")],
[("स्कोर दो सौ ग्यारह। विराट नब्बे पर। शतक सिर्फ़ दस रन दूर।", "Score 211. Virat 90 par. Shatak sirf 10 run door.", "The score 211. Virat on 90. A hundred just ten runs away."),
 ("तभी बी अखिल की गेंद पर विकेट के पीछे कैच की अपील हुई। और अंपायर ने आउट दे दिया।", "Tabhi B Akhil ki gend par wicket ke peechhe catch ki appeal hui. Aur umpire ne out de diya.", "Then came an appeal for a catch behind off B Akhil. And the umpire gave him out."),
 ("बिष्ट ने बरसों बाद कहा: मेरे ख़याल से फ़ैसला विवादित था, और उसका शतक रह गया।", "Bisht ne barson baad kaha: mere khayal se faisla vivaadit tha, aur uska shatak reh gaya.", "Bisht said years later: \"I think he got a debatable decision and missed out on a hundred.\"")],
[("आउट होने के बाद, लंच के वक़्त, विराट ने फिर कोच को फ़ोन किया। कोच बताते हैं, वो फिर रो रहा था।", "Out hone ke baad, lunch ke waqt, Virat ne phir coach ko phone kiya. Coach batate hain, woh phir ro raha tha.", "After he was out, at lunch, Virat phoned his coach again. The coach says he was crying again."),
 ("लेकिन इस बार वजह कुछ और थी। उसने कहा: मुझे ग़लत आउट दिया गया है, मेरा सौ रह गया।", "Lekin is baar wajah kuchh aur thi. Usne kaha: mujhe galat out diya gaya hai, mera sau reh gaya.", "But this time for another reason. He said: \"Mujhe galat out diya gaya hai, mera sau reh gaya\": I was given out wrongly, I missed my hundred."),
 ("कोच के मुताबिक़, जिस लड़के ने रात में पिता को खोया था, वो दिन में एक अधूरे शतक के लिए रो रहा था।", "Coach ke mutabiq, jis ladke ne raat mein pita ko khoya tha, woh din mein ek adhoore shatak ke liye ro raha tha.", "By the coach's account, the boy who had lost his father in the night was crying, by day, over an unfinished hundred.")],
[("फिर विराट कोटला से निकल गए, पिता के अंतिम संस्कार के लिए, जबकि उनकी टीम अब भी मैदान पर जूझ रही थी।", "Phir Virat Kotla se nikal gaye, pita ke antim sanskar ke liye, jabki unki team ab bhi maidaan par joojh rahi thi.", "Then Virat left the Kotla for his father's last rites, even as his team battled on."),
 ("चाय के वक़्त कर्नाटक के खिलाड़ी दिल्ली के ड्रेसिंग रूम में आए, संवेदना जताने।", "Chai ke waqt Karnataka ke khiladi Dilli ke dressing room mein aaye, samvedna jatane.", "At tea, the Karnataka players came to the Delhi dressing room to offer their condolences.")],
[("पुनीत बिष्ट ने एक सौ छप्पन रन बनाए: उनका पहला शतक। दिल्ली तीन सौ आठ तक पहुँची।", "Punit Bisht ne 156 run banaye: unka pehla shatak. Dilli 308 tak pahunchi.", "Punit Bisht made 156, his maiden hundred. Delhi reached 308."),
 ("फ़ॉलो-ऑन टल गया। और मैच ड्रॉ रहा।", "Follow-on tal gaya. Aur match draw raha.", "The follow-on was avoided, and the match was drawn.")],
[("विराट कहते हैं: उसके बाद मेरा ध्यान और भी एक जगह टिक गया।", "Virat kehte hain: uske baad mera dhyaan aur bhi ek jagah tik gaya.", "Virat says: \"I think I became much more focussed after that.\""),
 ("बाक़ी चीज़ों की चाहत ख़त्म हो गई। सारी ताक़त एक ही काम में लगा दी: अपना सपना पूरा करना, और अपने पिता का सपना भी।", "Baaqi cheezon ki chaahat khatm ho gayi. Saari taaqat ek hi kaam mein laga di: apna sapna poora karna, aur apne pita ka sapna bhi.", "\"I lost total desire of wanting to do the other stuff and put all my energy into realizing my dream and my father's dream as well.\""),
 ("कोच राजकुमार के शब्दों में: पिता के जाने की वजह से विराट बहुत जल्दी बड़ा हो गया।", "Coach Rajkumar ke shabdon mein: pita ke jaane ki wajah se Virat bahut jaldi bada ho gaya.", "In coach Rajkumar's words: \"Virat matured very early because of his father's death.\"")],
# ---- 6 Malaysia 2008
[("चौदह महीने बाद। फ़रवरी दो हज़ार आठ। मलेशिया में अंडर-नाइनटीन वर्ल्ड कप।", "14 mahine baad. February 2008. Malaysia mein Under-19 World Cup.", "Fourteen months later. February 2008. The Under-19 World Cup in Malaysia."),
 ("भारत के कप्तान: विराट कोहली।", "Bharat ke kaptaan: Virat Kohli.", "India's captain: Virat Kohli."),
 ("टीम में थे रवींद्र जडेजा, मनीष पांडे और सौरभ तिवारी।", "Team mein the Ravindra Jadeja, Manish Pandey aur Saurabh Tiwary.", "The team included Ravindra Jadeja, Manish Pandey and Saurabh Tiwary.")],
[("ग्रुप में पहले पापुआ न्यू गिनी, फिर साउथ अफ़्रीका पर जीत।", "Group mein pehle Papua New Guinea, phir South Africa par jeet.", "In the group, wins over Papua New Guinea and then South Africa."),
 ("और वेस्ट इंडीज़ के ख़िलाफ़ कप्तान का बल्ला बोला: चौहत्तर गेंदों में सौ रन।", "Aur West Indies ke khilaaf kaptaan ka balla bola: 74 gendon mein 100 run.", "And against West Indies the captain's bat spoke: 100 off 74 balls."),
 ("दस चौके, चार छक्के। भारत पचास रन से जीता।", "10 chauke, 4 chhakke. Bharat 50 run se jeeta.", "Ten fours, four sixes. India won by 50 runs.")],
[("क्वार्टर-फ़ाइनल में इंग्लैंड को सात विकेट से हराया।", "Quarter-final mein England ko 7 wicket se haraya.", "England were beaten by seven wickets in the quarter-final."),
 ("सेमी-फ़ाइनल में सामने थी न्यूज़ीलैंड। कप्तान: केन विलियमसन।", "Semi-final mein saamne thi New Zealand. Kaptaan: Kane Williamson.", "In the semi-final came New Zealand. Their captain: Kane Williamson."),
 ("उसी टीम में थे टिम साउदी, ट्रेंट बोल्ट और कोरी एंडरसन।", "Usi team mein the Tim Southee, Trent Boult aur Corey Anderson.", "The same side had Tim Southee, Trent Boult and Corey Anderson.")],
[("कोहली ने गेंद थामी और दो विकेट लिए। उनमें से एक ख़ुद विलियमसन का: सैंतीस पर स्टंप आउट।", "Kohli ne gend thaami aur 2 wicket liye. Unmein se ek khud Williamson ka: 37 par stump out.", "Kohli took the ball and two wickets. One of them was Williamson himself: stumped for 37."),
 ("न्यूज़ीलैंड: दो सौ पाँच पर आठ। बारिश के बाद भारत को तैंतालीस ओवर में एक सौ इक्यानवे का लक्ष्य मिला।", "New Zealand: 205 par 8. Baarish ke baad Bharat ko 43 over mein 191 ka lakshya mila.", "New Zealand: 205 for 8. After rain, India's target became 191 in 43 overs."),
 ("कोहली ने तिरपन गेंदों में तैंतालीस रन बनाए। और भारत तीन विकेट से जीत गया, नौ गेंद बाक़ी रहते।", "Kohli ne 53 gendon mein 43 run banaye. Aur Bharat 3 wicket se jeet gaya, 9 gend baaqi rehte.", "Kohli made 43 off 53 balls, and India won by three wickets with nine balls to spare.")],
[("दो मार्च दो हज़ार आठ। कुआलालंपुर का किनरारा ओवल। फ़ाइनल: भारत बनाम साउथ अफ़्रीका।", "2 March 2008. Kuala Lumpur ka Kinrara Oval. Final: Bharat banaam South Africa.", "2 March 2008. The Kinrara Oval, Kuala Lumpur. The final: India v South Africa."),
 ("साउथ अफ़्रीका के कप्तान वेन पार्नेल ने टॉस जीतकर गेंदबाज़ी चुनी।", "South Africa ke kaptaan Wayne Parnell ne toss jeetkar gendbaazi chuni.", "South Africa's captain Wayne Parnell won the toss and chose to bowl."),
 ("और भारत की पूरी टीम एक सौ उनसठ पर सिमट गई। तन्मय श्रीवास्तव छियालीस। कप्तान कोहली उन्नीस।", "Aur Bharat ki poori team 159 par simat gayi. Tanmay Srivastava 46. Kaptaan Kohli 19.", "India were bowled out for 159. Tanmay Srivastava 46. Captain Kohli 19.")],
[("अब एक सौ उनसठ रन बचाने थे।", "Ab 159 run bachane the.", "Now 159 had to be defended."),
 ("साउथ अफ़्रीका सत्रह पर तीन। और तभी तेज़ बारिश आ गई। खेल क़रीब दो घंटे रुका रहा।", "South Africa 17 par 3. Aur tabhi tez baarish aa gayi. Khel qareeb 2 ghante ruka raha.", "South Africa were 17 for 3 when heavy rain arrived. Play stopped for about two hours."),
 ("नया लक्ष्य: पच्चीस ओवर में एक सौ सोलह। यानी बची हुई अट्ठानवे गेंदों में निन्यानवे रन।", "Naya lakshya: 25 over mein 116. Yaani bachi hui 98 gendon mein 99 run.", "The revised target: 116 in 25 overs. That meant 99 runs from the remaining 98 balls.")],
[("मैच आख़िरी ओवर तक गया। साउथ अफ़्रीका को चाहिए थे उन्नीस रन। गेंद सिद्धार्थ कौल के हाथ में।", "Match aakhri over tak gaya. South Africa ko chahiye the 19 run. Gend Siddarth Kaul ke haath mein.", "It went to the last over. South Africa needed 19. The ball was in Siddarth Kaul's hand."),
 ("पहली गेंद पर चौका।", "Pehli gend par chauka.", "A four off the first ball."),
 ("लेकिन अगली पाँच गेंदों में सिर्फ़ दो रन, और दो विकेट।", "Lekin agli 5 gendon mein sirf 2 run, aur 2 wicket.", "But the next five balls brought only two runs, and two wickets.")],
[("साउथ अफ़्रीका: एक सौ तीन पर आठ। भारत बारह रन से जीत गया, डकवर्थ-लुइस नियम से।", "South Africa: 103 par 8. Bharat 12 run se jeet gaya, Duckworth-Lewis niyam se.", "South Africa: 103 for 8. India won by 12 runs on the Duckworth-Lewis method."),
 ("प्लेयर ऑफ़ द मैच: अजितेश अरगल। पाँच ओवर, सात रन, दो विकेट।", "Player of the Match: Ajitesh Argal. 5 over, 7 run, 2 wicket.", "Player of the Match: Ajitesh Argal. Five overs, seven runs, two wickets."),
 ("भारत दूसरी बार अंडर-नाइनटीन वर्ल्ड चैंपियन बना। पहली बार: सन दो हज़ार में।", "Bharat doosri baar Under-19 world champion bana. Pehli baar: san 2000 mein.", "India were Under-19 world champions for the second time. The first: in 2000."),
 ("छह मैच, छह जीत। और ट्रॉफ़ी उठा रहा था उन्नीस साल का कप्तान।", "6 match, 6 jeet. Aur trophy utha raha tha 19 saal ka kaptaan.", "Six matches, six wins. And lifting the trophy was a 19-year-old captain.")],
# ---- 7 the India cap
[("उसी साल आईपीएल शुरू हुआ। अंडर-नाइनटीन खिलाड़ियों के लिए अलग ड्राफ़्ट रखा गया।", "Usi saal IPL shuru hua. Under-19 khiladiyon ke liye alag draft rakha gaya.", "The IPL began that same year, with a separate draft for the Under-19 players."),
 ("पहली पसंद दिल्ली के पास थी। दिल्ली ने तेज़ गेंदबाज़ प्रदीप सांगवान को चुना।", "Pehli pasand Dilli ke paas thi. Dilli ne tez gendbaaz Pradeep Sangwan ko chuna.", "Delhi had the first pick. They chose fast bowler Pradeep Sangwan."),
 ("दूसरी पसंद बैंगलोर की थी। उनके सीईओ चारु शर्मा बताते हैं: हमने चौथाई के चौथाई के चौथाई सेकंड में कह दिया: विराट कोहली, थैंक यू।", "Doosri pasand Bangalore ki thi. Unke CEO Charu Sharma batate hain: humne chauthai ke chauthai ke chauthai second mein keh diya: Virat Kohli, thank you.", "Bangalore had the second. Their CEO Charu Sharma recalls: \"We took about a quarter of a quarter of a quarter-second, and said, 'Virat Kohli, thank you.'\"")],
[("अठारह अगस्त दो हज़ार आठ। श्रीलंका का दांबुला। सचिन तेंदुलकर और वीरेंद्र सहवाग टीम में नहीं थे।", "18 August 2008. Sri Lanka ka Dambulla. Sachin Tendulkar aur Virender Sehwag team mein nahi the.", "18 August 2008. Dambulla, Sri Lanka. Sachin Tendulkar and Virender Sehwag were missing."),
 ("और उन्नीस साल के विराट कोहली को भारत की कैप मिली। कप्तान थे महेंद्र सिंह धोनी।", "Aur 19 saal ke Virat Kohli ko Bharat ki cap mili. Kaptaan the Mahendra Singh Dhoni.", "And 19-year-old Virat Kohli got his India cap. The captain was Mahendra Singh Dhoni."),
 ("विराट ने गौतम गंभीर के साथ पारी की शुरुआत की।", "Virat ne Gautam Gambhir ke saath pari ki shuruaat ki.", "Virat opened the innings with Gautam Gambhir.")],
[("बाईस गेंदों में बारह रन। फिर नुवान कुलसेकरा की गेंद पर एलबीडब्ल्यू।", "22 gendon mein 12 run. Phir Nuwan Kulasekara ki gend par LBW.", "Twelve runs off 22 balls. Then lbw to Nuwan Kulasekara."),
 ("भारत एक सौ छियालीस पर ऑल आउट। श्रीलंका आठ विकेट से जीत गई।", "Bharat 146 par all out. Sri Lanka 8 wicket se jeet gayi.", "India all out for 146. Sri Lanka won by eight wickets.")],
[("लेकिन सीरीज़ के चौथे वनडे में, कोलंबो में, विराट ने छियासठ गेंदों पर चौवन रन बनाए: पहला इंटरनेशनल अर्धशतक।", "Lekin series ke chauthe ODI mein, Colombo mein, Virat ne 66 gendon par 54 run banaye: pehla international ardhshatak.", "But in the fourth ODI of the series, in Colombo, Virat made 54 off 66 balls: his first international fifty."),
 ("भारत छियालीस रन से जीता। और श्रीलंका की ज़मीन पर पहली बार द्विपक्षीय वनडे सीरीज़ अपने नाम की।", "Bharat 46 run se jeeta. Aur Sri Lanka ki zameen par pehli baar dwipaksheey ODI series apne naam ki.", "India won by 46 runs, and with it their first bilateral ODI series in Sri Lanka.")],
[("अगले साल ऑस्ट्रेलिया में इमर्जिंग प्लेयर्स टूर्नामेंट हुआ। विराट ने सबसे ज़्यादा चार सौ पाँच रन बनाए, और फ़ाइनल में शतक भी।", "Agle saal Australia mein Emerging Players Tournament hua. Virat ne sabse zyada 405 run banaye, aur final mein shatak bhi.", "The next year, at the Emerging Players Tournament in Australia, Virat was the top scorer with 405 runs, including a hundred in the final.")],
# ---- 8 the first hundred
[("चौबीस दिसंबर दो हज़ार नौ। कोलकाता का ईडन गार्डन्स। भारत बनाम श्रीलंका, चौथा वनडे।", "24 December 2009. Kolkata ka Eden Gardens. Bharat banaam Sri Lanka, chautha ODI.", "24 December 2009. Eden Gardens, Kolkata. India v Sri Lanka, fourth ODI."),
 ("युवराज सिंह चोटिल थे। उनकी जगह विराट को टीम में वापस बुलाया गया था।", "Yuvraj Singh chotil the. Unki jagah Virat ko team mein wapas bulaya gaya tha.", "Yuvraj Singh was injured, and Virat had been recalled in his place."),
 ("श्रीलंका ने तीन सौ पंद्रह रन बनाए। उपुल थरंगा: एक सौ अठारह।", "Sri Lanka ne 315 run banaye. Upul Tharanga: 118.", "Sri Lanka made 315. Upul Tharanga: 118.")],
[("लक्ष्य तीन सौ सोलह। और चार ओवर के अंदर सहवाग और तेंदुलकर, दोनों आउट। स्कोर तेईस पर दो।", "Lakshya 316. Aur 4 over ke andar Sehwag aur Tendulkar, dono out. Score 23 par 2.", "The target 316. And inside four overs Sehwag and Tendulkar were both out. 23 for 2."),
 ("क्रीज़ पर आए विराट कोहली। दूसरे छोर पर गौतम गंभीर।", "Crease par aaye Virat Kohli. Doosre chhor par Gautam Gambhir.", "In came Virat Kohli. At the other end, Gautam Gambhir.")],
[("दोनों ने तीसरे विकेट के लिए दो सौ चौबीस रन जोड़े।", "Dono ne teesre wicket ke liye 224 run jode.", "Together they added 224 for the third wicket."),
 ("विराट कोहली: एक सौ चौदह गेंदों में एक सौ सात रन। ग्यारह चौके, एक छक्का।", "Virat Kohli: 114 gendon mein 107 run. 11 chauke, 1 chhakka.", "Virat Kohli: 107 off 114 balls. Eleven fours, one six."),
 ("इंटरनेशनल क्रिकेट में उनका पहला शतक।", "International cricket mein unka pehla shatak.", "His first hundred in international cricket."),
 ("गंभीर एक सौ पचास पर नाबाद रहे। भारत सात विकेट से जीता, ग्यारह गेंद बाक़ी रहते, और सीरीज़ भी जीत ली।", "Gambhir 150 par naabaad rahe. Bharat 7 wicket se jeeta, 11 gend baaqi rehte, aur series bhi jeet li.", "Gambhir finished 150 not out. India won by seven wickets with 11 balls to spare, and took the series.")],
[("प्लेयर ऑफ़ द मैच चुने गए गौतम गंभीर। लेकिन गंभीर ने अपना अवॉर्ड विराट को दे दिया।", "Player of the Match chune gaye Gautam Gambhir. Lekin Gambhir ne apna award Virat ko de diya.", "Gautam Gambhir was named Player of the Match. But Gambhir gave his award to Virat."),
 ("गंभीर ने बाद में कहा: अपना पहला इंटरनेशनल शतक आप हमेशा याद रखते हैं। मैं उसे उसके लिए ख़ास बनाना चाहता था।", "Gambhir ne baad mein kaha: apna pehla international shatak aap hamesha yaad rakhte hain. Main use uske liye khaas banana chahta tha.", "Gambhir said later: \"You will always remember your first international hundred… So I wanted to make it special for him.\"")],
[("कोटला की उस सुबह से ईडन की इस रात तक: तीन साल और पाँच दिन।", "Kotla ki us subah se Eden ki is raat tak: 3 saal aur 5 din.", "From that morning at the Kotla to this night at Eden Gardens: three years and five days."),
 ("जिस पिता ने नौ साल के बेटे को अकैडमी पहुँचाया था, वो उसे भारत के लिए खेलते नहीं देख पाए।", "Jis pita ne 9 saal ke bete ko academy pahunchaya tha, woh use Bharat ke liye khelte nahi dekh paaye.", "The father who took his nine-year-old to the academy did not live to see him play for India."),
 ("विराट कहते हैं: उनके जाने से मुझे एहसास हुआ कि मुझे अपनी ज़िंदगी में कुछ बनकर दिखाना है।", "Virat kehte hain: unke jaane se mujhe ehsaas hua ki mujhe apni zindagi mein kuchh bankar dikhana hai.", "Virat says: \"His death made me realise I had to make something of my life.\"")],
[("कोटला के वो नब्बे रन शतक नहीं बन सके। पर विराट कोहली की कहानी वहीं से शुरू होती है।", "Kotla ke woh 90 run shatak nahi ban sake. Par Virat Kohli ki kahani wahin se shuru hoti hai.", "Those 90 runs at the Kotla never became a hundred. But the story of Virat Kohli begins there."),
 ("आज वनडे क्रिकेट में सबसे ज़्यादा शतक उन्हीं के नाम हैं।", "Aaj ODI cricket mein sabse zyada shatak unhi ke naam hain.", "Today no one has more hundreds in ODI cricket."),
 ("और दो हज़ार सत्ताईस में, साउथ अफ़्रीका, ज़िम्बाब्वे और नामीबिया में, वो अपना आख़िरी वर्ल्ड कप खेलना चाहते हैं।", "Aur 2027 mein, South Africa, Zimbabwe aur Namibia mein, woh apna aakhri World Cup khelna chahte hain.", "And in 2027, in South Africa, Zimbabwe and Namibia, he hopes to play his last World Cup.")],
# ---- end card
[("आपकी नज़र में विराट के करियर का सबसे बड़ा मोड़ कौन सा था? कमेंट में ज़रूर बताइए।", "Aapki nazar mein Virat ke career ka sabse bada mod kaun sa tha? Comment mein zaroor bataiye.", "What do you think was the biggest turning point of Virat's career? Tell us in the comments."),
 ("अगला एपिसोड: राइवलरी फ़ाइल्स। शारजाह, उन्नीस सौ छियासी। आख़िरी गेंद, चार रन चाहिए, और जावेद मियाँदाद का छक्का।", "Agla episode: Rivalry Files. Sharjah, 1986. Aakhri gend, 4 run chahiye, aur Javed Miandad ka chhakka.", "Next episode: Rivalry Files. Sharjah, 1986. Last ball, four needed, and Javed Miandad's six."),
 ("क्रिकेट कहानी को सब्सक्राइब कीजिए, ताकि कोहली के सफ़र का अगला पड़ाव आपसे न छूटे।", "Cricket Kahani ko subscribe kijiye, taaki Kohli ke safar ka agla padaav aapse na chhoote.", "Subscribe to Cricket Kahani, so you don't miss the next chapter of Kohli's journey.")],
]
if __name__ == '__main__':
    lines = [' '.join(seg[0] for seg in shot) for shot in S]
    json.dump({KEY: {"voice": VOICE, "rate": RATE, "pitch": "+0Hz", "lines": lines}}, open(f'{HERE}/ck_lines.json', 'w'), ensure_ascii=False, indent=1)
    caps = [[{"d": len(seg[0]), "r": seg[1], "e": seg[2]} for seg in shot] for shot in S]
    open(f'{HERE}/caps.js', 'w').write("/* Kohli: Last Dance, Ep 1 — captions (Roman Hindi/Urdu + English), one per sentence group of each shot. Generated from the fact-checked script (gen.py). d = length of the spoken Devanagari text (used only to time the caption). */\nconst CAPS = " + json.dumps(caps, ensure_ascii=False, indent=0) + ";\nconst CHAPTERS = " + json.dumps({str(k): v for k, v in CH.items()}, ensure_ascii=False) + ";\n")
    md = f"# Cricket Kahani — {TITLE}\n\nEnglish title: {EN}\n\nSeries: Kohli: Last Dance · Long-form film · voice {VOICE} {RATE} (edge-tts) · widescreen 1920x1080 · target 8–12 min · calendar date 2026-12-20\n\nEach numbered shot is one narration line. Line 1 = spoken Hindi/Urdu (Devanagari, numbers as words), line 2 = Roman caption, EN = English caption.\n"
    for i, shot in enumerate(S):
        if i in CH: md += f"\n---\n\n### Chapter {CH[i][0]}: {CH[i][1]} ({CH[i][2]})\n"
        md += f"\n## s{i:02d}\n"
        for seg in shot: md += f"\n{seg[0]}\n\n*{seg[1]}*\n\nEN: {seg[2]}\n"
    open(f'{HERE}/script.md', 'w').write(md)
    w = sum(len(l.split()) for l in lines); print(len(S), 'shots', sum(len(s) for s in S), 'segments', w, 'words', sum(len(l) for l in lines), 'chars; longest line', max(len(l) for l in lines))
