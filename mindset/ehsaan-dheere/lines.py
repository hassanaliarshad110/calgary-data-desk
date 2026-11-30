# Awazzzz Mindset — morning Short, Dec 1 2026 — "Bad News: All at Once, or Bit by Bit?" (Machiavelli's Rules)
# Source: The Prince, Ch. 8 "Concerning Those Who Have Obtained a Principality by Wickedness", tr. W. K. Marriott (1908)
# structure: two-person dilemma (Coach A drips three cuts over three weeks / Coach B makes every hard call on day one,
#            then rebuilds with small wins) + the rule as a quote card + "knife in hand" gist + uncomfortable twist
#            (the rule comes from a chapter about men who seized power by crime; "empire, but not glory")
#            + "timing, never cruelty" commentary + apply-it-to-yourself morning action + A-or-B question
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Two coaches. Same bad news. One loses the team... one keeps it.","Two coaches. Same bad news. One loses the team... one keeps it."),
('n2',N,"Coach A must cut three players. One this week... one next week... one after that.","Coach A must cut three players. One this week... one next week... one after that."),
('n3',N,"Practice becomes a waiting room. Who's next?","Practice becomes a waiting room. Who's next?"),
('n4',N,"Coach B makes every hard call on day one... face to face.","Coach B makes every hard call on day one... face to face."),
('n5',N,"Then he rebuilds. A small win. Some praise. Every week.","Then he rebuilds. A small win. Some praise. Every week."),
('q1',Q,"Machiavelli saw this five hundred years ago... injuries ought to be done all at one time... benefits ought to be given little by little, so that the flavour of them may last longer.",'Machiavelli saw this five hundred years ago... "injuries ought to be done all at one time… benefits ought to be given little by little, so that the flavour of them may last longer."'),
('n6',N,"In essence... drag it out, and you're always holding the knife.","In essence... drag it out, and you're always holding the knife."),
('n7',N,"The uncomfortable part? He wrote this about men who seized power by crime.","The uncomfortable part? He wrote this about men who seized power by crime."),
('q2',Q,"Even he judged... such methods may gain empire, but not glory.",'Even he judged... "such methods may gain empire, but not glory."'),
('n8',N,"So take the timing, never the cruelty. Hard news once. Good things often.","So take the timing, never the cruelty. Hard news once. Good things often."),
('n9',N,"Try it on yourself. Today, hardest task first... one block, phone away.","Try it on yourself. Today, hardest task first... one block, phone away."),
('n10',N,"Then spread out the rewards. A walk. A coffee. A call.","Then spread out the rewards. A walk. A coffee. A call."),
('n11',N,"Coach A or Coach B... which one have you played for? Tell us below.","Coach A or Coach B... which one have you played for? Tell us below."),
('n12',N,"Follow Awaaz... one hard thing, done once.","Follow Awazzzz... one hard thing, done once."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
