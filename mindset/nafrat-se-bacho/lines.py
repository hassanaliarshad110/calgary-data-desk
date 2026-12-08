# Awazzzz Mindset — morning Short, Dec 9 2026 — "Why Nobody Takes Your 'No' Seriously" (Machiavelli's Rules)
# Source: The Prince, Ch. 19 ("That One Should Avoid Being Despised and Hated"), tr. W. K. Marriott (1908),
#         Standard Ebooks edition (github.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott,
#         src/epub/text/chapter-19.xhtml); excerpt in source_excerpts/
# structure: QUESTION ANSWERED through a modern mini-story (a new team captain whose every rule bends; no fake viewer)
#            + Machiavelli's name for the trap (quote card 1: contempt for the fickle/irresolute) + contempt vs hate
#            + his fix (quote card 2: judgments irrevocable) + "so nobody plays you" read + balance from the same chapter (don't be hated)
#            + action (one small call, said once, held) + comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Why does nobody take your \"no\" seriously?","Why does nobody take your \"no\" seriously?"),
('n2',N,"Picture a new team captain. Practice at six, she says. Someone groans... so, seven. Someone else complains... fine, skip it.","Picture a new team captain. Practice at six, she says. Someone groans... so, seven. Someone else complains... fine, skip it."),
('n3',N,"By week three, nobody listens. Not because she's harsh... because every rule bends.","By week three, nobody listens. Not because she's harsh... because every rule bends."),
('n4',N,"Five hundred years ago, Machiavelli named this trap... in chapter nineteen of The Prince.","500 years ago, Machiavelli named this trap... in chapter 19 of The Prince."),
('q1',Q,"It makes him contemptible to be considered fickle, frivolous... irresolute.",'"It makes him contemptible to be considered fickle, frivolous… irresolute…"'),
('n5',N,"Contempt. Not hate... people simply stop counting your word.","Contempt. Not hate... people simply stop counting your word."),
('n6',N,"His fix? Let them see that your decisions stick.","His fix? Let them see that your decisions stick."),
('q2',Q,"Let him show that his judgments are irrevocable.",'"…let him show that his judgments are irrevocable…"'),
('n7',N,"Then, he says, nobody hopes to fool you... or get round you. If one groan changes your mind... everyone learns to groan.","Then, he says, nobody hopes to fool you... or get round you. If one groan changes your mind... everyone learns to groan."),
('n8',N,"Careful. The same chapter warns against being hated. Firm isn't harsh. Listen first... then decide once. New facts can change it. Groans can't.","Careful. The same chapter warns against being hated. Firm isn't harsh. Listen first... then decide once. New facts can change it. Groans can't."),
('n9',N,"Today, make one small call... a time, a price, a plan. Say it once, kindly. Then hold it.","Today, make one small call... a time, a price, a plan. Say it once, kindly. Then hold it."),
('n10',N,"Where does your word bend too easily?","Where does your word bend too easily?"),
('n11',N,"Follow Awaaz... one rule, every morning.","Follow Awazzzz... one rule, every morning."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
