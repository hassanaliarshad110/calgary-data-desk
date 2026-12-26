/* Tied Test 1986 — captions (Roman Hindi/Urdu + English), one per sentence group of each shot. Generated from the fact-checked script (gen.py). d = length of the spoken Devanagari text (used only to time the caption). */
const CAPS = [
[
{
"d": 66,
"r": "22 September 1986. Madras. Shaam ke 5 bajkar 18 minute.",
"e": "22 September 1986. Madras. 5:18 in the evening."
},
{
"d": 57,
"r": "5 din ka khel. 4 paariyan. 1,488 run.",
"e": "Five days of cricket. Four innings. 1,488 runs."
},
{
"d": 45,
"r": "Aur ab sab kuchh ek gend, aur ek ungli par tika hai.",
"e": "And now it all rests on one ball, and one finger."
}
],
[
{
"d": 59,
"r": "Umpire ki ungli uthi. Aur dono teamon ke run bilkul barabar the.",
"e": "The umpire's finger went up. And the two teams had exactly the same number of runs."
},
{
"d": 57,
"r": "Na Bharat jeeta, na Australia. Yeh draw nahi tha. Yeh tie tha.",
"e": "India had not won. Nor had Australia. It was not a draw. It was a tie."
},
{
"d": 58,
"r": "Test cricket ke poore itihaas mein aisa sirf 2 baar hua hai.",
"e": "In the whole history of Test cricket, that has happened only twice."
},
{
"d": 76,
"r": "Rivalry Files: Tied Test, 1986. Aap dekh rahe hain Cricket Kahani.",
"e": "Rivalry Files: the Tied Test, 1986. You are watching Cricket Kahani."
}
],
[
{
"d": 80,
"r": "Pehle farq samajh lijiye. Draw ka matlab hai: waqt khatm ho gaya, aur nateeja nahi nikla.",
"e": "First, the difference. A draw means time ran out and there was no result."
},
{
"d": 92,
"r": "Tie ka matlab hai: saari paariyan poori ho gayin, aakhri wicket bhi gir gaya, aur dono ke run barabar hain.",
"e": "A tie means every innings is complete, the last wicket has fallen, and the scores are equal."
},
{
"d": 47,
"r": "Draw aksar hote hain. Tie, qareeb-qareeb kabhi nahi.",
"e": "Draws happen often. Ties, almost never."
}
],
[
{
"d": 89,
"r": "Pehla tie December 1960 mein hua. Brisbane mein, Australia aur West Indies ke beech.",
"e": "The first tie came in December 1960, in Brisbane, between Australia and West Indies."
},
{
"d": 112,
"r": "Australia ko jeet ke liye 233 run chahiye the. Aakhri over shuru hua to 6 run baaqi the, aur 3 wicket haath mein.",
"e": "Australia needed 233 to win. When the last over began they needed six, with three wickets in hand."
},
{
"d": 57,
"r": "Gendbaaz the Wes Hall. Aur us ek over mein teeno wicket gir gaye.",
"e": "The bowler was Wes Hall. And in that one over, all three wickets fell."
}
],
[
{
"d": 102,
"r": "Aakhri wicket ek run-out tha. Joe Solomon ka throw seedha stump par laga, aur Australia 232 par all out.",
"e": "The last wicket was a run-out. Joe Solomon's throw hit the stumps direct, and Australia were all out for 232."
},
{
"d": 88,
"r": "Dono teamon ke run barabar. Yeh Test number 498 tha, aur Test cricket ka pehla tie.",
"e": "The scores were level. It was Test number 498, and Test cricket's first tie."
},
{
"d": 110,
"r": "Us Australian team ke ek ballebaaz the Bob Simpson, jinhone pehli paari mein 92 run banaye the. Yeh naam yaad rakhiye.",
"e": "One of the batters in that Australian team was Bob Simpson, who made 92 in the first innings. Remember that name."
}
],
[
{
"d": 78,
"r": "Qareeb 26 saal baad. 18 September 1986. Madras ka Chepauk stadium.",
"e": "Nearly 26 years later. 18 September 1986. Chepauk, Madras."
},
{
"d": 98,
"r": "Bharat ke kaptaan Kapil Dev. Australia ke kaptaan Allan Border. Aur Australia ke coach: wahi Bob Simpson.",
"e": "India's captain: Kapil Dev. Australia's captain: Allan Border. And Australia's coach: that same Bob Simpson."
},
{
"d": 43,
"r": "Australia ne toss jeeta aur ballebaazi chuni.",
"e": "Australia won the toss and chose to bat."
}
],
[
{
"d": 58,
"r": "Number 3 par utre Dean Jones. Yeh unka sirf teesra Test tha.",
"e": "At number three came Dean Jones. It was only his third Test."
},
{
"d": 150,
"r": "Jones ke mutabiq, match se 2 din pehle Border ne unse kaha tha: main chahta hoon ki tum yahan Australia ke liye number 3 par khelo. Mujhe tumhara khel pasand hai.",
"e": "By Jones's account, two days before the match Border told him: \"I want you to bat No. 3 for Australia here. I like the way you play.\""
},
{
"d": 121,
"r": "Pehle din David Boon ne 122 run banaye. Din khatm hua to Australia 2 wicket par 211, aur Jones 56 par naabaad.",
"e": "On day one David Boon made 122. At stumps Australia were 211 for 2, with Jones 56 not out."
}
],
[
{
"d": 103,
"r": "Doosre din asli imtihaan shuru hua. Madras mein paara 40 degree ke aas-paas tha, aur nami qareeb 80 feesadi.",
"e": "On day two the real test began. In Madras it was around 40 degrees, with humidity near 80 per cent."
},
{
"d": 77,
"r": "Jones ka shareer jawab dene laga. Pairon mein ainthan. Aur maidaan par hi baar-baar ultiyan.",
"e": "Jones's body began to give up. Leg cramps. And he was sick on the field, again and again."
},
{
"d": 20,
"r": "Phir bhi woh khelte rahe.",
"e": "Still he batted on."
}
],
[
{
"d": 126,
"r": "Jones ne baad mein bataya: qareeb 170 par main bahar jaana chahta tha, kyunki ultiyon ki wajah se main har over mein khel rok raha tha.",
"e": "Jones recalled later: \"On about 170, I wanted to go off because I was stopping the game every over to be sick.\""
},
{
"d": 129,
"r": "Jones ke mutabiq kaptaan Border ka jawab tha: kamzor Victorian! Mujhe yahan ek mazboot Australian chahiye. Mujhe ek Queenslander chahiye.",
"e": "By Jones's account, Border replied: \"You weak Victorian. I want a tough Australian out there. I want a Queenslander.\""
},
{
"d": 102,
"r": "Jones Victoria ke the. Aur agle ballebaaz, Greg Ritchie, Queensland ke. Jones ne kaha tha: to main ruk gaya.",
"e": "Jones was a Victorian. The next man in, Greg Ritchie, was a Queenslander. Jones said: \"So I stayed.\""
}
],
[
{
"d": 89,
"r": "210 run. 330 gendein. 8 ghante se zyada ki ballebaazi. 27 chauke, 2 chhakke.",
"e": "210 runs. 330 balls. More than eight hours at the crease. 27 fours and 2 sixes."
},
{
"d": 98,
"r": "Yeh Bharat mein kisi Australian ballebaaz ka pehla Test dohra shatak tha. Aur Jones ka pehla Test shatak bhi.",
"e": "It was the first Test double hundred by an Australian in India. And Jones's first Test hundred."
},
{
"d": 88,
"r": "Out hone ke baad unhein aspataal le jaaya gaya. Saline drip chadhi, aur raat aspataal mein guzri.",
"e": "After he was out he was taken to hospital, put on a saline drip and kept there overnight."
}
],
[
{
"d": 64,
"r": "Jones ne baad mein kaha: 120 ke baad ki paari mujhe yaad hi nahi.",
"e": "Jones said later: \"I can't remember a thing after 120 in that innings.\""
},
{
"d": 74,
"r": "Aur coach Simpson ne kaha: maine Dean ki paari se zyada bahadur paari nahi dekhi.",
"e": "And coach Simpson said: \"I have not seen a braver innings than Dean's.\""
}
],
[
{
"d": 112,
"r": "Kaptaan Border ne bhi 106 run banaye. Teesre din subah Australia ne paari ghoshit ki: 7 wicket par 574.",
"e": "Captain Border made 106 as well. On the third morning Australia declared at 574 for 7."
},
{
"d": 64,
"r": "Yeh us waqt tak Bharat mein Australia ka sabse bada Test score tha.",
"e": "At that point it was Australia's highest Test total in India."
},
{
"d": 26,
"r": "Ab Bharat ke saamne pahaad tha.",
"e": "India now faced a mountain."
}
],
[
{
"d": 77,
"r": "Bharat ne tez shuruaat ki, par phir 3 run ke andar 3 wicket gir gaye. 65 par 3.",
"e": "India started fast, then lost three wickets for three runs: 65 for 3."
},
{
"d": 114,
"r": "Srikkanth ne 53, Azharuddin ne 50 aur Ravi Shastri ne 62 run banaye. Par wicket girte rahe: 245 par 7.",
"e": "Srikkanth made 53, Azharuddin 50 and Ravi Shastri 62. But the wickets kept falling: 245 for 7."
},
{
"d": 97,
"r": "Follow-on se bachne ke liye 375 chahiye the. Yaani 130 run aur, aur sirf 3 wicket baaqi.",
"e": "To avoid the follow-on India needed 375. That meant 130 more, with only three wickets left."
}
],
[
{
"d": 58,
"r": "Crease par the kaptaan Kapil Dev. Aur unhone jawabi hamla kiya.",
"e": "At the crease was the captain, Kapil Dev. And he counter-attacked."
},
{
"d": 97,
"r": "Sirf 109 gendon mein shatak. Kul 119 run, 138 gendon par, 21 chaukon ke saath.",
"e": "A hundred off just 109 balls. 119 in all, off 138 balls, with 21 fours."
},
{
"d": 81,
"r": "Chetan Sharma ke saath 85, aur Shivlal Yadav ke saath 57 run jude. Follow-on tal gaya.",
"e": "He added 85 with Chetan Sharma and 57 with Shivlal Yadav. The follow-on was avoided."
}
],
[
{
"d": 122,
"r": "Bharat 397 par all out. Australia ke off-spinner Greg Matthews ne 5 wicket liye: Test ki ek paari mein pehli baar.",
"e": "India were all out for 397. Australia's off-spinner Greg Matthews took five wickets: his first five-for in a Test innings."
},
{
"d": 38,
"r": "Australia ki badhat: 177 run.",
"e": "Australia's lead: 177 runs."
}
],
[
{
"d": 115,
"r": "Chauthe din ka khel khatm hua to Australia doosri paari mein 5 wicket par 170 par tha. Kul badhat: 347.",
"e": "At stumps on day four Australia were 170 for 5 in their second innings. The overall lead: 347."
},
{
"d": 62,
"r": "Ab sawaal tha: Border aur ballebaazi karenge, ya paari ghoshit karenge?",
"e": "The question now: would Border bat on, or declare?"
},
{
"d": 68,
"r": "Paanchve din subah jawab mila. Border ne usi score par paari ghoshit kar di.",
"e": "The answer came on the fifth morning. Border declared at the overnight score."
}
],
[
{
"d": 73,
"r": "Bharat ko jeet ke liye 348 run chahiye the. Kam se kam 87 over mein.",
"e": "India needed 348 to win, in a minimum of 87 overs."
},
{
"d": 37,
"r": "Hisaab seedha tha: har over mein theek 4 run.",
"e": "The sum was simple: exactly four runs an over."
},
{
"d": 56,
"r": "Yaani dono teamein jeet sakti thin. Aur dono haar bhi sakti thin.",
"e": "So either team could win. And either team could lose."
}
],
[
{
"d": 78,
"r": "Somvaar, 22 September. Srikkanth ne aate hi hamla kiya: 49 gendon par 39 run.",
"e": "Monday, 22 September. Srikkanth attacked from the start: 39 off 49 balls."
},
{
"d": 32,
"r": "Lunch par Bharat 1 wicket par 94.",
"e": "At lunch India were 94 for 1."
},
{
"d": 106,
"r": "Doosre chhor par the Sunil Gavaskar. Yeh unka lagataar 100vaan Test tha. Aisa karne wale woh duniya ke pehle khiladi bane.",
"e": "At the other end was Sunil Gavaskar, playing his 100th consecutive Test: the first player ever to do so."
}
],
[
{
"d": 72,
"r": "Gavaskar aur Mohinder Amarnath ne 103 run jode. Amarnath ne 51 banaye.",
"e": "Gavaskar and Mohinder Amarnath added 103. Amarnath made 51."
},
{
"d": 74,
"r": "Chai tak Bharat ke sirf 2 wicket gire the, aur score 190 ke aas-paas tha.",
"e": "At tea India had lost only two wickets, with the score around 190."
},
{
"d": 21,
"r": "Jeet saamne dikh rahi thi.",
"e": "Victory was in sight."
}
],
[
{
"d": 38,
"r": "Chai ke baad Gavaskar 90 par catch ho gaye.",
"e": "After tea Gavaskar was caught for 90."
},
{
"d": 84,
"r": "Phir bhi, aakhri 20 over shuru hue to 118 run chahiye the, aur 7 wicket haath mein the.",
"e": "Even so, when the last 20 overs began India needed 118 with seven wickets in hand."
},
{
"d": 90,
"r": "Par Azharuddin 42 par out hue, aur kaptaan Kapil Dev sirf 1 run par. 253 par 5.",
"e": "But Azharuddin fell for 42, and captain Kapil Dev for just 1. 253 for 5."
}
],
[
{
"d": 143,
"r": "Ab crease par aaye Ravi Shastri. Shastri yaad karte hain: maine apni pehli hi gend boundary par pahunchayi, aur Border samajh gaye ki muqabla shuru ho chuka hai.",
"e": "In came Ravi Shastri. He recalls: \"I hit my first ball to the boundary and AB knew it was game on.\""
},
{
"d": 86,
"r": "Chandrakant Pandit ne 37 gendon par 39 run thoke. 291 par chhatha wicket gira.",
"e": "Chandrakant Pandit hit 39 off 37 balls. The sixth wicket fell at 291."
},
{
"d": 106,
"r": "Shastri aur Chetan Sharma score ko 331 tak le gaye. Ab sirf 17 run chahiye the, aur 4 wicket baaqi the.",
"e": "Shastri and Chetan Sharma took the score to 331. Only 17 more were needed, with four wickets left."
}
],
[
{
"d": 101,
"r": "Australia ki ummeed 2 spinneron par tiki thi. Greg Matthews 9ve over se lagataar gendbaazi kar rahe the.",
"e": "Australia's hopes rested on two spinners. Greg Matthews had been bowling without a break since the ninth over."
},
{
"d": 46,
"r": "Aur us garmi mein unhone sweater tak pehen rakha tha.",
"e": "And in that heat, he had even put on a sweater."
},
{
"d": 60,
"r": "Doosre spinner Ray Bright beemaar the. Phir bhi gendbaazi karne laute.",
"e": "The other spinner, Ray Bright, was ill. He still came back to bowl."
}
],
[
{
"d": 75,
"r": "Aur Bright ne match palat diya. Chetan Sharma boundary par catch: 331 par 7.",
"e": "And Bright turned the match. Chetan Sharma, caught on the boundary: 331 for 7."
},
{
"d": 73,
"r": "Usi over mein Kiran More pehli hi gend par LBW: 334 par 8.",
"e": "In the same over Kiran More was lbw first ball: 334 for 8."
},
{
"d": 86,
"r": "Shivlal Yadav ne ek chhakka jada, phir Bright ne unhein bowled kar diya: 344 par 9.",
"e": "Shivlal Yadav hit a six, then Bright bowled him: 344 for 9."
}
],
[
{
"d": 61,
"r": "4 run chahiye the. 8 gendein baaqi thin. Aur ek hi wicket haath mein.",
"e": "Four runs needed. Eight balls left. One wicket in hand."
},
{
"d": 80,
"r": "Aakhri ballebaaz the Maninder Singh. Unhone Bright ki bachi hui 2 gendein nikaal lin.",
"e": "The last man was Maninder Singh. He survived the two balls left in Bright's over."
},
{
"d": 93,
"r": "Ab aakhri over. Gend Matthews ke haath mein. Strike par Ravi Shastri, jo 45 par khel rahe the.",
"e": "Now the last over. Matthews had the ball. On strike: Ravi Shastri, on 45."
}
],
[
{
"d": 18,
"r": "6 gendein. 4 run.",
"e": "Six balls. Four runs."
},
{
"d": 43,
"r": "Pehli gend: Shastri ne rok li. Koi run nahi.",
"e": "First ball: Shastri blocked it. No run."
},
{
"d": 99,
"r": "Doosri gend: Shastri ne leg side par zor se ghumaya. Deep mein fielding mein chook hui, aur 2 run mil gaye.",
"e": "Second ball: Shastri swung hard to leg. There was a misfield in the deep, and they ran two."
},
{
"d": 21,
"r": "Ab 4 gendein, 2 run.",
"e": "Now four balls, two runs."
}
],
[
{
"d": 61,
"r": "Teesri gend: Shastri ne midwicket ki taraf khelkar 1 run le liya.",
"e": "Third ball: Shastri pushed to midwicket and took a single."
},
{
"d": 60,
"r": "Score barabar. Shastri ki soch saaf thi: ab Bharat haar nahi sakta.",
"e": "Scores level. Shastri's thinking was clear: now India could not lose."
},
{
"d": 95,
"r": "Par jeet ke liye 1 run ab bhi chahiye tha. 3 gendein baaqi. Aur strike par: number 11, Maninder Singh.",
"e": "But one run was still needed to win. Three balls left. And on strike: the number eleven, Maninder Singh."
}
],
[
{
"d": 28,
"r": "Chauthi gend: Maninder ne rok li.",
"e": "Fourth ball: Maninder kept it out."
},
{
"d": 35,
"r": "Paanchvi gend: pad par lagi. Appeal hui.",
"e": "Fifth ball: it hit the pad. There was an appeal."
},
{
"d": 55,
"r": "Aur umpire V. Vikramraju ne ungli utha di. LBW.",
"e": "And umpire V. Vikramraju raised his finger. Lbw."
}
],
[
{
"d": 49,
"r": "Bharat 347 par all out. Ek gend baaqi thi.",
"e": "India all out for 347. One ball was left."
},
{
"d": 73,
"r": "Na jeet, na haar, na draw. 1,052 Test matchon mein, sirf doosra tie.",
"e": "Not a win, not a loss, not a draw. In 1,052 Test matches, only the second tie."
},
{
"d": 55,
"r": "Aur Chepauk mein maujood qareeb 30,000 darshak uske gawah bane.",
"e": "And some 30,000 spectators at Chepauk were there to see it."
}
],
[
{
"d": 87,
"r": "Par kahani yahan khatm nahi hui. Maninder Singh ka kehna tha ki gend pehle unke balle se lagi thi.",
"e": "But the story did not end there. Maninder Singh maintained the ball had hit his bat first."
},
{
"d": 160,
"r": "Doosre umpire Dara Dotiwalla ke mutabiq, khel ke baad dono ballebaaz Vikramraju ke saath bahut sakhti se pesh aaye. Vikramraju ka kehna tha ki kuchh bhi anuchit nahi kaha gaya.",
"e": "By the other umpire Dara Dotiwalla's account, the two batters were \"very harsh\" on Vikramraju after play. Vikramraju said nothing untoward was said."
},
{
"d": 143,
"r": "Umpire Vikramraju apni baat par hamesha qaayam rahe. Unke shabd: balla pad ke aas-paas bhi nahi tha, aur woh stump ke saamne the. Mujhe yaqeen tha ki woh out hain.",
"e": "Umpire Vikramraju always stood by his call. His words: \"The bat was nowhere near the pad, and he was covering the stumps. I was confident he was out.\""
}
],
[
{
"d": 89,
"r": "Dotiwalla us gend ke waqt square leg par the. Unhone kaha: mujhe koi awaaz nahi sunayi di.",
"e": "Dotiwalla was at square leg for that ball. He said: \"I was at square leg and I did not hear any sound.\""
},
{
"d": 127,
"r": "Us match ke baad Vikramraju ne phir kabhi Test mein umpiring nahi ki. June 2026 mein, 92 saal ki umr mein, unka nidhan hua.",
"e": "After that match Vikramraju never umpired another Test. He died in June 2026, aged 92."
},
{
"d": 52,
"r": "Out, ya not out? Is ek faisle par raay hamesha banti rahi.",
"e": "Out, or not out? On that one decision, opinion has always been divided."
}
],
[
{
"d": 157,
"r": "Dean Jones ke mutabiq, maidaan par bhi uljhan thi. Unhone bataya tha: Madras mein 2 scoreboard the. Ek keh raha tha hum 1 run se aage hain, doosra keh raha tha score barabar hai.",
"e": "By Dean Jones's account there was confusion on the field too. He recalled: \"There's two scoreboards at Madras, one said we were in front by one, and one said scores were level.\""
},
{
"d": 76,
"r": "Jones ne yaad kiya tha ki tab coach Bob Simpson ne team ko bataya: nahi, yeh tie hai.",
"e": "Jones recalled that coach Bob Simpson then told the team: \"No, it's a tie.\""
},
{
"d": 118,
"r": "Simpson 1960 ke tie mein khiladi the, aur 1986 ke tie mein coach. Test cricket ke dono tie mein maujood.",
"e": "Simpson was a player in the 1960 tie and the coach in the 1986 tie. He was there for both of Test cricket's ties."
}
],
[
{
"d": 52,
"r": "Man of the Match 2 khiladi bane: Dean Jones aur Kapil Dev.",
"e": "There were two Men of the Match: Dean Jones and Kapil Dev."
},
{
"d": 104,
"r": "Greg Matthews ne match mein 10 wicket liye, 249 run dekar. Unke Test career mein aisa bas yahi ek baar hua.",
"e": "Greg Matthews took ten wickets in the match, for 249 runs. It was the only ten-wicket haul of his Test career."
},
{
"d": 84,
"r": "Ray Bright ne aakhri paari mein 5 wicket liye. Aur Ravi Shastri 48 par naabaad laute.",
"e": "Ray Bright took five wickets in the last innings. And Ravi Shastri finished 48 not out."
}
],
[
{
"d": 81,
"r": "Series ke baaqi dono Test draw rahe. 3 Test ki series ka nateeja: 0–0.",
"e": "The other two Tests of the series were drawn. The three-Test series finished 0–0."
},
{
"d": 93,
"r": "Dean Jones ne aage chalkar kaha: mere khayal se, Tied Test se Australian cricket ka naya janm hua.",
"e": "Dean Jones said later: \"Personally, I think the tied Test marked the renaissance of Australian cricket.\""
},
{
"d": 121,
"r": "Aur Maninder Singh? 30 saal baad unhone kaha: Test cricket ke itihaas mein sirf 2 tie hain, aur main unmein se ek ka hissa tha.",
"e": "And Maninder Singh? Thirty years on he said: \"It is just two tied Tests in the history of Test match cricket and I was a part of it.\""
}
],
[
{
"d": 62,
"r": "Dean Jones 2020 mein duniya se chale gaye. Umr thi 59 saal.",
"e": "Dean Jones died in 2020. He was 59."
},
{
"d": 56,
"r": "Par Madras ki woh 210 run ki paari aaj bhi unki pehchaan hai.",
"e": "But that 210 in Madras is still what he is known for."
}
],
[
{
"d": 77,
"r": "Us shaam ko ab 40 saal ho chuke hain. Aur tab se aaj tak, ek bhi Test tie nahi hua.",
"e": "Forty years have passed since that evening. And in all that time, not one Test has been tied."
},
{
"d": 152,
"r": "Aur agle mahine kahani usi maidaan par laut rahi hai. Schedule ke mutabiq, 29 January 2027 se Bharat aur Australia Chennai ke Chepauk mein Test khelenge.",
"e": "And next month the story returns to the same ground. According to the schedule, India and Australia play a Test at Chepauk, Chennai, from 29 January 2027."
}
],
[
{
"d": 122,
"r": "Ab aapki baari. Agar aap Ravi Shastri ki jagah hote, to teesri gend par 1 run lete, ya jeet ke liye bada shot khelte? Comment mein bataiye.",
"e": "Now it's your turn. In Ravi Shastri's place, would you have taken the single off the third ball, or gone for the big shot to win? Tell us in the comments."
},
{
"d": 116,
"r": "Agla episode: Kaala Sach. March 2018, Cape Town. TV camera ne ek fielder ke haath mein ek chhoti peeli cheez pakad li.",
"e": "Next episode: Kaala Sach. March 2018, Cape Town. A TV camera caught a small yellow object in a fielder's hand."
},
{
"d": 60,
"r": "Cricket Kahani ko subscribe kijiye. Har gend ke peeche ek kahani.",
"e": "Subscribe to Cricket Kahani. Behind every ball, a story."
}
]
];
const CHAPTERS = {"3": ["1", "BRISBANE 1960: PEHLA TIE", "Brisbane 1960: the first tie"], "5": ["2", "MADRAS KI BHATTI", "The Madras furnace"], "12": ["3", "KAPTAAN KA JAWAB", "The captain's reply"], "15": ["4", "BORDER KA DAAO", "Border's gamble"], "17": ["5", "AAKHRI DIN", "The last day"], "21": ["6", "SWEATER WALA SPINNER", "The spinner in a sweater"], "24": ["7", "AAKHRI OVER", "The last over"], "28": ["8", "FAISLA", "The decision"]};
