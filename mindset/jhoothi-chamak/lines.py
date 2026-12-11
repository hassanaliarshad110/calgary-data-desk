# Awazzzz Mindset — morning Short, Dec 12 2026 — "Bold Promise or Patient Plan?" (Machiavelli's Rules)
# Source: Discourses on Livy, Book I, Ch. 53 ("That the people, deceived by a false show of advantage, often desire
#         what would be their ruin; and that large hopes and brave promises easily move them"),
#         tr. Ninian Hill Thomson (1883), Standard Ebooks edition
#         (github.com/standardebooks/niccolo-machiavelli_discourses-on-livy_ninian-hill-thomson, chapter-1-53.xhtml);
#         copy in source_excerpts/.
# History: Fabius' delaying strategy as dictator 217 BC (unpopular, cognomen Cunctator), Varro consul 216 BC, Cannae one of the worst
#          defeats in Roman history (Wikipedia: Fabian strategy, Gaius Terentius Varro, Battle of Cannae).
#          Varro's marketplace boasts are told "as Machiavelli tells it" (Wikipedia notes Varro may have been a scapegoat).
# structure: TWO-PERSON DILEMMA — "end it in a day" vs "wait": who gets your vote? -> Rome 216 BC, Fabius vs Varro ->
#            Cannae -> I.53 line on a quote card -> our reading (bold feels brave, patience looks weak) -> modern Varros
#            (fluent in a week / double your money) -> twist: the promiser often pays too — I.53 on generals whose promises failed, NOT Varro (second short quote) ->
#            action (ask what the cost is) -> comment question -> Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"One leader promises: I'll end this war in a day. The other says... wait. Who gets your vote?","One leader promises: I'll end this war in a day. The other says... wait. Who gets your vote?"),
('n2',N,"Rome, two hundred seventeen B.C. Hannibal is loose in Italy.","Rome, 217 BC. Hannibal is loose in Italy."),
('n3',N,"Fabius won't fight. He wears Hannibal down... and Rome mocks him as the Delayer.","Fabius won't fight. He wears Hannibal down... and Rome mocks him as the Delayer."),
('n4',N,"As Machiavelli tells it, Varro tells the marketplaces... he'll finish Hannibal the moment he's allowed.","As Machiavelli tells it, Varro tells the marketplaces... he'll finish Hannibal the moment he's allowed."),
('n5',N,"Next year, he's consul. Then comes Cannae... one of Rome's worst defeats.","Next year, he's consul. Then comes Cannae... one of Rome's worst defeats."),
('n6',N,"Machiavelli saw the pattern... Discourses, Book One, chapter fifty-three.","Machiavelli saw the pattern... Discourses, Book 1, chapter 53."),
('q1',Q,"A people deceived by a false show of advantage... will often labour for its own destruction.",'"…a people deceived by a false show of advantage will often labour for its own destruction…"'),
('n7',N,"A bold promise feels brave. Patience looks weak... even when patience saves you.","A bold promise feels brave. Patience looks weak... even when patience saves you."),
('n8',N,"Today's Varros: fluent in a week. Double your money by Friday. Loud promise... quiet cost.","Today's Varros: fluent in a week. Double your money by Friday. Loud promise... quiet cost."),
('n9',N,"The twist? It often burns the promiser too. Of generals who failed, Machiavelli writes:","The twist? It often burns the promiser too. Of generals who failed, Machiavelli writes:"),
('q2',Q,"All past services are cancelled by a present loss.",'"…all past services are cancelled by a present loss."'),
('n10',N,"Today, when something sounds amazing, ask: what's the cost nobody's mentioning?","Today, when something sounds amazing, ask: what's the cost nobody's mentioning?"),
('n11',N,"Which big promise fooled you once? Tell me below.","Which big promise fooled you once? Tell me below."),
('n12',N,"Follow Awaaz... and look past the shine.","Follow Awazzzz... and look past the shine."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
