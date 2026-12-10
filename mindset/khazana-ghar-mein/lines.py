# Awazzzz Mindset — evening Short, Dec 10 2026 — "The Treasure Under His Own Floor" (Rumi's Voice)
# Source: Masnavi, Book VI, tr. E. H. Whinfield (Masnavi i Ma'navi, 2nd ed. 1898, abridged):
#   (a) the man of Baghdad who dreamt of a treasure in Egypt (Whinfield gives this tale as a prose summary only)
#   (b) Story VI "The Faqir and the Hidden Treasure" (verse: the bow drawn harder and harder; "the further a man shoots...")
# structure: JOURNEY MAP + SECOND TALE + REVERSAL — bold-claim hook (crossed a desert for treasure under his own house),
#            the tale told on a parchment map (dream, long road, beaten as a thief, the patrolman's own dream = his address),
#            Rumi's second treasure hunt in the same book (the bow drawn harder each day), quote card, our reversal
#            (the trip taught him the address; the mistake is never looking back home), modern dilemma (hunting courses
#            for a side hustle while friends keep asking for your help), one action tonight, question, close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,'He travelled to Egypt for a treasure... buried under his own house.','He travelled to Egypt for a treasure... buried under his own house.'),
('n2',N,"From Rumi's Masnavi, Book Six. A poor man in Baghdad dreams of a great treasure... in Egypt.","From Rumi's Masnavi, Book Six. A poor man in Baghdad dreams of a great treasure... in Egypt."),
('n3',N,"In Egypt, the patrol beats him... they think he's a thief.","In Egypt, the patrol beats him... they think he's a thief."),
('n4',N,"He tells them his dream. One scoffs. I've dreamed of treasure in Baghdad too... never fool enough to go.","He tells them his dream. One scoffs: I've dreamed of treasure in Baghdad too... never fool enough to go."),
('n5',N,"The spot he names... is the poor man's own house. He goes home... and there it is.","The spot he names... is the poor man's own house. He goes home... and there it is."),
('n6',N,'In the same book, another poor man is told... shoot an arrow, dig where it falls. Every day, he pulls the bow harder.','In the same book, another poor man is told: shoot an arrow, dig where it falls. Every day, he pulls the bow harder.'),
('q1',Q,"The further a man shoots, the further off he is... and the more removed from the treasure he seeks.",'"The further a man shoots, the further off he is, and the more removed from the treasure he seeks."'),
('n7',N,"Look again. The Baghdad man's trip is how he learned the address. Leaving wasn't his mistake... never looking home would have been.","Look again. The Baghdad man's trip is how he learned the address. Leaving wasn't his mistake... never looking home would have been."),
('n8',N,'Maybe you keep buying courses for a side hustle... while friends keep asking you to fix their CVs.','Maybe you keep buying courses for a side hustle... while friends keep asking you to fix their CVs.'),
('n9',N,'Tonight, write down three things people already come to you for. Dig there first.','Tonight, write down three things people already come to you for. Dig there first.'),
('n10',N,'What do people always ask you to help with? Tell me below.','What do people always ask you to help with? Tell me below.'),
('n11',N,"Before you buy the ticket... check under your own floor. Follow Awaaz.","Before you buy the ticket... check under your own floor. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
