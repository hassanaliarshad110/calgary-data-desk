# Awazzzz Mindset — morning Short, Dec 16 2026 — "I Did Everything Right. Why Did They Pick Him?" (Machiavelli's Rules)
# Source: The Prince, Ch. 15 ("Concerning Things for Which Men, and Especially Princes, Are Praised or Blamed"),
#         tr. W. K. Marriott (1908), Standard Ebooks edition
#         (raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-15.xhtml);
#         copy in source_excerpts/.
# structure: VIEWER QUESTION ANSWERED — the question as hook ("I did everything right... so why him?") -> the
#            invisible-worker story (3 years, never late, best numbers; promotion goes to the Friday chatter) -> Machiavelli
#            c.1513 names the gap: others pictured states never seen (in essence) -> quote 1 (how one lives / ought to live)
#            -> quote 2 (neglects what is done -> ruin) -> in essence: the real world decides -> applied: the boss can't back
#            work she never sees; don't become the Friday guy, show the work and what it changed -> twist: his very next
#            line says a ruler must know how to do wrong; we stop there (see clearly, play clean) -> action (write one
#            "should" rule, check it against the last three times) -> comment q -> Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"I did everything right... so why did they pick him?","I did everything right... so why did they pick him?"),
('n2',N,"Three years. Never late. Best numbers on the team.","Three years. Never late. Best numbers on the team."),
('n3',N,"The promotion goes to the guy who chats with the boss... every Friday.","The promotion goes to the guy who chats with the boss... every Friday."),
('n4',N,"Machiavelli named this gap five centuries ago... in chapter fifteen of The Prince.","Machiavelli named this gap five centuries ago... in chapter fifteen of The Prince."),
('n5',N,"Other writers, he says, pictured states nobody had ever seen. He wanted the real thing.","Other writers, he says, pictured states nobody had ever seen. He wanted the real thing."),
('q1',Q,"how one lives is so far distant from how one ought to live...",'"…how one lives is so far distant from how one ought to live…"'),
('n6',N,"And ignoring that gap has a price.","And ignoring that gap has a price."),
('q2',Q,"he who neglects what is done for what ought to be done... sooner effects his ruin than his preservation.",'"…he who neglects what is done for what ought to be done, sooner effects his ruin than his preservation…"'),
('n7',N,"In plain words: the world you wish for won't protect you. The real one decides.","In plain words: the world you wish for won't protect you. The real one decides."),
('n8',N,"Here, the real rule is simple: your boss can't fight for work she never sees.","Here, the real rule is simple: your boss can't fight for work she never sees."),
('n9',N,"You don't need to become the Friday guy. Just make your best work visible... and say what it changed.","You don't need to become the Friday guy. Just make your best work visible... and say what it changed."),
('n10',N,"The part people skip: his very next sentence says a ruler must know how to do wrong. I stop there. See the game clearly... and play it clean.","The part people skip: his very next sentence says a ruler must know how to do wrong. I stop there. See the game clearly... and play it clean."),
('n11',N,"Today, write down one rule you trust... like, good work speaks for itself. Then check it against the last three times it was tested at work. Did it hold?","Today, write down one rule you trust... like, good work speaks for itself. Then check it against the last three times it was tested at work. Did it hold?"),
('n12',N,"Which should-rule has cost you the most? Put it in the comments.","Which \"should\" rule has cost you the most? Put it in the comments."),
('n13',N,"See it straight. Follow Awaaz.","See it straight. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
