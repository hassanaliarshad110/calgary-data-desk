# Awazzzz Mindset — morning Short, Dec 15 2026 — "The Fortress That Couldn't Save Her" (Machiavelli's Rules)
# Source: The Prince, Ch. 20 ("Are Fortresses, and Many Other Things to Which Princes Often Resort, Advantageous or Hurtful?"),
#         tr. W. K. Marriott (1908), Standard Ebooks edition
#         (raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-20.xhtml);
#         copy in source_excerpts/. History: en.wikipedia.org/wiki/Caterina_Sforza (1488 assassination of Girolamo Riario,
#         Ravaldino, Borgia takes Forli 19 Dec 1499, fortress stormed 12 Jan 1500, Machiavelli met her July 1499).
# structure: HISTORY MOMENT — hook (the "impenetrable" fortress that failed) -> 1488: the walls work -> 1499: same walls,
#            the city gives itself up -> Machiavelli met her; his verdict on her (quote card 1) -> his general rule (quote 2)
#            -> in essence: outsiders always come to help a people who hate you -> modern: the gym contract nobody can cancel,
#            rival gym across the street = Borgia -> twist: he never says tear walls down; he blames trusting walls while
#            hated -> action (make one thing easier for one person who has to deal with you) -> comment q -> Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Her fortress was called impenetrable... and it still couldn't save her.","Her fortress was called impenetrable... and it still couldn't save her."),
('n2',N,"Forlee, fourteen eighty eight. The count is murdered. His widow, Katerina Sforza, holds the fortress... until Milan sends help.","Forlì, fourteen eighty eight. The count is murdered. His widow, Caterina Sforza, holds the fortress... until Milan sends help."),
('n3',N,"Eleven years later, Chezaray Borja comes. The city gives itself up... and the fortress falls within weeks.","Eleven years later, Cesare Borgia comes. The city gives itself up... and the fortress falls within weeks."),
('n4',N,"Same walls. But now, in Machiavelli's words, the people were her enemy... allied with foreigners.","Same walls. But now, in Machiavelli's words, the people were her enemy... allied with foreigners."),
('n5',N,"His verdict, in The Prince:","His verdict, in The Prince:"),
('q1',Q,"it would have been safer for her... not to have been hated by the people... than to have had the fortresses.",'"…it would have been safer for her… not to have been hated by the people than to have had the fortresses."'),
('n6',N,"His rule:","His rule:"),
('q2',Q,"the best possible fortress is... not to be hated by the people.",'"…the best possible fortress is—not to be hated by the people…"'),
('n7',N,"In essence: hate inside the walls finds help outside... sooner or later.","In essence: hate inside the walls finds help outside... sooner or later."),
('n8',N,"Picture a gym contract nobody can cancel. Members stay... resentful.","Picture a gym contract nobody can cancel. Members stay... resentful."),
('n9',N,"Then a rival opens across the street. That contract was the fortress... the rival is Borja.","Then a rival opens across the street. That contract was the fortress... the rival is Borgia."),
('n10',N,"The twist: walls aren't the problem. In essence, he blames whoever trusts them... and ignores being hated.","The twist: walls aren't the problem. In essence, he blames whoever trusts them... and ignores being hated."),
('n11',N,"This morning, make one thing easier for one person who has to deal with you.","This morning, make one thing easier for one person who has to deal with you."),
('n12',N,"Which company keeps you only because leaving is hard? Tell me below.","Which company keeps you only because leaving is hard? Tell me below."),
('n13',N,"Follow Awaaz... and be someone people would defend.","Follow Awazzzz... and be someone people would defend."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
