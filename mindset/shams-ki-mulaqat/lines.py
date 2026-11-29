# Awazzzz Mindset — morning Short, Nov 30 2026 — "The Stranger Who Made Rumi a Poet" (Rumi's Voice)
# History: Rumi meets Shams of Tabriz in Konya, late November 1244 (Nicholson 1898: 28 Nov 1244; Britannica: 30 Nov 1244)
# Quote: Selected Poems from the Divani Shamsi Tabriz, Ode XXXIX, tr. R. A. Nicholson (1898)
# structure: anniversary history moment ("782 years ago this week") told as a before/after transformation
#            + loss-made-the-poet turn + one quote card + "the gold was already there" commentary
#            + "one person, not a book" mirror + message-them action + "who is your Shams?" question
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"At thirty-seven, Rumi was not a poet. Then a stranger walked into his city.","At thirty-seven, Rumi was not a poet. Then a stranger walked into his city."),
('n2',N,"Seven hundred eighty-two years ago this week... Konya. Rumi is a famous teacher, with four hundred students.","782 years ago this week... Konya. Rumi is a famous teacher, with 400 students."),
('n3',N,"The stranger is Shams of Tabriz... a wanderer in coarse black felt.","The stranger is Shams of Tabriz... a wanderer in coarse black felt."),
('n4',N,"The two become inseparable. Rumi gives up his teaching... and his students are scandalized.","The two become inseparable. Rumi gives up his teaching... and his students are scandalized."),
('n5',N,"His circle drives Shams out of town. Rumi's son brings him back. Then, one night... Shams vanishes. For good.","His circle drives Shams out of town. Rumi's son brings him back. Then, one night... Shams vanishes. For good."),
('n6',N,"Love, longing... and loss. That is what turned a scholar into a poet.","Love, longing... and loss. That is what turned a scholar into a poet."),
('q1',Q,"In one ode, he borrows the alchemist's image... Copper, as soon as it is touched, becomes gold...",'In one ode, he borrows the alchemist\'s image... "Copper, as soon as it is touched, becomes gold..."'),
('n8',N,"My take? Shams brought no gold. It was already in Rumi... it only needed a touch.","My take? Shams brought no gold. It was already in Rumi... it only needed a touch."),
('n9',N,"In essence, as his son later wrote... Rumi found Shams in himself.","In essence, as his son later wrote... Rumi found Shams in himself."),
('n10',N,"Most of us change like that. Not from a book... from one person. The teacher who said, you can do this.","Most of us change like that. Not from a book... from one person. The teacher who said, you can do this."),
('n11',N,"This morning, if you can, message that person. One line. Tell them what they woke up in you.","This morning, if you can, message that person. One line. Tell them what they woke up in you."),
('n12',N,"Who is your Shams? Just a first name, below.","Who is your Shams? Just a first name, below."),
('n13',N,"Follow Awaaz... and pass the gold on.","Follow Awazzzz... and pass the gold on."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
