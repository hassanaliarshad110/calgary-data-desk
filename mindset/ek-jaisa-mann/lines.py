# Awazzzz Mindset — morning Short, Dec 10 2026 — "Same Mind in Every Weather" (Machiavelli's Rules)
# Source: Discourses on Livy, Book III, Ch. 31 ("That strong republics and valiant men preserve through every change
#         the same spirit and bearing"), tr. Ninian Hill Thomson (1883), Standard Ebooks edition
#         (github.com/standardebooks/niccolo-machiavelli_discourses-on-livy_ninian-hill-thomson, chapter-3-31.xhtml),
#         cross-checked against Project Gutenberg #10827; excerpts in source_excerpts/
# structure: TWO-SIDES SPLIT / HISTORY CONTRAST — bold-claim hook (one win cocky, one loss quit) + Rome after Cannae
#            vs Venice after Vaila (harder blow, steadier people) + quote card 1 (Camillus, via Livy) + quote card 2
#            (Machiavelli's rule) + twist (the fall starts in the win) + everyday football example + his fix (training
#            on calm days, in essence) + action (usual work before checking any score) + question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"One win makes you cocky? Then one loss will make you quit.","One win makes you cocky? Then one loss will make you quit."),
('n2',N,"Machiavelli traced it... in two powers.","Machiavelli traced it... in two powers."),
('n3',N,"Rome, after Cannae. Hannibal had crushed them. Rome won't beg for peace... it arms even old men and slaves, and fights on.","Rome, after Cannae. Hannibal had crushed them. Rome won't beg for peace... it arms even old men and slaves, and fights on."),
('n4',N,"Venice, fifteen-oh-nine. It thought its luck was talent. One half-defeat... and in four days, it's begging the Pope.","Venice, 1509. It thought its luck was talent. One half-defeat... and in four days, it's begging the Pope."),
('n5',N,"Rome took the harder blow... and stood. Livy has the Roman leader Camillus say:","Rome took the harder blow... and stood. Livy has the Roman leader Camillus say:"),
('q1',Q,"My courage came not with my dictatorship... nor went with my exile.",'"My courage came not with my dictatorship nor went with my exile."'),
('n6',N,"Machiavelli's lesson:","Machiavelli's lesson:"),
('q2',Q,"A great man is constantly the same... through all vicissitudes of Fortune.",'"…a great man is constantly the same through all vicissitudes of Fortune…"'),
('n7',N,"The twist? The fall starts in the win... when you credit yourself with strengths you never built.","The twist? The fall starts in the win... when you credit yourself with strengths you never built."),
('n8',N,"A striker scores twice... and skips practice. Then misses one penalty... and wants to quit.","A striker scores twice... and skips practice. Then misses one penalty... and wants to quit."),
('n9',N,"His fix: train on the calm days... so the hard day finds you ready.","His fix: train on the calm days... so the hard day finds you ready."),
('n10',N,"Today, before you check any score... marks, sales, likes... do your usual work first.","Today, before you check any score... marks, sales, likes... do your usual work first."),
('n11',N,"Which score decides your mood? Tell me below.","Which score decides your mood? Tell me below."),
('n12',N,"Follow Awaaz... same mind, every morning.","Follow Awazzzz... same mind, every morning."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
