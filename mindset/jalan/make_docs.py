from lines import L, SHORT
NB='The Mathnawi vol. II, 1926'; AU='https://archive.org/details/mathnawiofjalalu0002unse'; SE='https://standardebooks.org/ebooks/niccolo-machiavelli/discourses-on-livy/ninian-hill-thomson/text/chapter-3-30'
Q={'q1':(f'Masnavi Book II, "How the King sent away one of the two slaves and interrogated the other" (tr. R. A. Nicholson, {NB}), c. v. 877','source_excerpts/nicholson_bookII_envy_and_two_slaves.txt',AU),
'q2':('Masnavi Book II, same story (tr. Nicholson), c. v. 1015','source_excerpts/nicholson_bookII_envy_and_two_slaves.txt',AU),
'q3':('Masnavi Book II, "How the King made trial of the two slaves whom he had recently purchased" (tr. Nicholson), c. v. 845','source_excerpts/nicholson_bookII_envy_and_two_slaves.txt',AU),
'q4':('Masnavi Book II, c. vv. 803-804 (tr. Nicholson)','source_excerpts/nicholson_bookII_envy_and_two_slaves.txt',AU),
'q5':('Masnavi Book I, c. v. 435 (tr. Nicholson)','source_excerpts/nicholson_bookI_envy_vv429-436.txt',AU),
'q6':('Discourses on Livy, Book III, Ch. 30 (tr. Ninian Hill Thomson, 1883)','source_excerpts/thomson_discourses_III_30.txt',SE+' (also Project Gutenberg #10827)'),
'q7':('Discourses on Livy, Book III, Ch. 30 (tr. Thomson)','source_excerpts/thomson_discourses_III_30.txt',SE)}
d={i:c for i,s,t,c in L}
with open('script.txt','w') as f:
    f.write('LONG VIDEO (16:9) "Envy: Fire or Signal? Machiavelli vs Rumi | Mind vs Heart"\nChapters: 1 The King\'s Test (c1*), 2 Envy Looks Sideways (c2*), 3 The Man Who Tried to Be Nice (c3*), 4 How Camillus Did It (c4*), 5 Mind vs Heart (c5*), 6 One Move for Today (c6*)\n\n')
    for i,s,t,c in L:
        if not i.startswith('s'): f.write(f'[{i}]{" QUOTE" if s=="Q" else ""} {c}\n')
    f.write('\nSHORT (9:16, ~55 s, cut from the long) "A King Tested Two Servants With the Same Trick"\n')
    for i in SHORT: f.write(f'[{i}] {d[i]}\n')
with open('quotes.md','w') as f:
    f.write('# Quote table — jalan (Dec 6 2026)\n\n| id | on-screen quote | source | local excerpt | public-domain text |\n|---|---|---|---|---|\n')
    for k,(src,loc,url) in Q.items(): f.write(f'| {k} | {d[k]} | {src} | {loc} | {url} |\n')
    f.write('\nParaphrase marked "in essence": c2c (Book II: "no one was (ever) envious of God; (But) the person whom he deemed like himself—he would bear envy against him for that reason").\nParaphrase without quote marks: c1f (v. 874 "He (my fellow-servant) has always been veracious; I have not seen any one so truthful as he is"), c3c (III.30 "this often disables men from acting to the best advantage, not permitting them to obtain that authority which it is essential they should have in matters of importance"), c3g (III.30 second way: "For envy such as this there is no cure save by the death of those of whom it has taken possession" … "he must contrive other means to rid himself of rivals"; Soderini and Savonarola "could not or knew not how to vanquish this envy"), c4b (Livy as quoted in III.30: "nor did they account anything as taken from their own dignity which was added to his"), c4c/c4e (III.30 first way: "the approach of some flagrant danger", Camillus as the example).\nHistory: c3a/c3f Soderini gonfaloniere for life 1502-1512, forced into exile 1512 by pro-Medici conspirators; Machiavelli second chancellor 1498-1512, career ended with Soderini\'s fall and the Medici return (Wikipedia: Piero Soderini, source_excerpts/Piero_Soderini.wiki). c4d Camillus historicity doubted by modern scholars (Wikipedia: Marcus Furius Camillus). c1a Rumi in Konya, 13th century, Masnavi (Wikipedia: Rumi, source_excerpts/Rumi.wiki).\n')
