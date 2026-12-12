# Awazzzz Mindset — morning Short, Dec 13 2026 — "Aim Above the Target" (Machiavelli's Rules)
# Source: The Prince, Ch. 6 ("Concerning New Principalities Which Are Acquired by One's Own Arms and Ability"),
#         tr. W. K. Marriott (1908), Standard Ebooks edition
#         (raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-6.xhtml);
#         copy in source_excerpts/.
# structure: MYTH VS FACT — "aim straight at your goal and you'll fall short" -> myth: realistic goals -> Machiavelli's archer
#            (target too far, direct aim sinks) -> quote card (aim higher than the mark) -> our reading (the high aim is a tool)
#            -> "in essence": follow the greats, your work will carry a trace of theirs -> modern example (new at work: study the
#            person two levels up) -> the detail people skip: the archer knows the limits of his bow (aim at the clouds and you
#            overshoot) -> action (define "excellent", not "done", for one task) -> comment question -> Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Aim straight at a far-off goal... and you'll probably fall short.","Aim straight at a far-off goal... and you'll probably fall short."),
('n2',N,'Everyone says: be realistic. Machiavelli, the great realist, says... aim higher.','Everyone says: be realistic. Machiavelli, the great realist, says... aim higher.'),
('n3',N,'In The Prince, he pictures an archer. The target is almost beyond his bow.','In The Prince, he pictures an archer. The target is almost beyond his bow.'),
('n4',N,'Aim right at it... and the arrow would drop short.','Aim right at it... and the arrow would drop short.'),
('n5',N,"So the clever archers, he writes...","So the clever archers, he writes..."),
('q1',Q,"take aim much higher than the mark... to be able with the aid of so high an aim... to hit the mark they wish to reach.",'"…take aim much higher than the mark… to be able with the aid of so high an aim to hit the mark they wish to reach."'),
('n6',N,"The high aim isn't fantasy. It's how you hit the real target.","The high aim isn't fantasy. It's how you hit the real target."),
('n7',N,'In essence, he says: follow the greats... even if you never equal them, your work carries their trace.','In essence, he says: follow the greats... even if you never equal them, your work carries their trace.'),
('n8',N,'New at work? Study someone two levels up... how they prepare, how they decide.','New at work? Study someone two levels up... how they prepare, how they decide.'),
('n9',N,'Their title can wait. Your work starts to look like theirs.','Their title can wait. Your work starts to look like theirs.'),
('n10',N,"The detail people skip: his archer knows his bow's limits. That tells him how high to aim... not the clouds.","The detail people skip: his archer knows his bow's limits. That tells him how high to aim... not the clouds."),
('n11',N,'This morning, pick one task. Decide what excellent looks like, not just done... and aim there.','This morning, pick one task. Decide what excellent looks like, not just done... and aim there.'),
('n12',N,'Whose work do you aim at? Comment below.','Whose work do you aim at? Comment below.'),
('n13',N,"Follow Awaaz... and aim higher.","Follow Awazzzz... and aim higher."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
