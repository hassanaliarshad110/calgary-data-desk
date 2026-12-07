# Awazzzz Mindset — morning Short, Dec 8 2026 — "Waiting to Be Called Back" (Machiavelli's Rules)
# Source: The Prince, Ch. 24 ("Why the Princes of Italy Have Lost Their States"), tr. W. K. Marriott (1908),
#         Standard Ebooks edition (github.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott,
#         src/epub/text/chapter-24.xhtml), cross-checked against Project Gutenberg #1232; excerpt in source_excerpts/
# History: Ludovico Sforza, Duke of Milan (Wikipedia, "Ludovico Sforza", Downfall and aftermath).
# structure: history moment told cold-open style (a duke who got his city back and lost it for good)
#            + Machiavelli refuses to blame luck (quote card 1) + his diagnosis in essence + quote card 2 (trusting someone to restore you)
#            + sport parallel (losing your starting spot, waiting for the coach to call you back) + last-resort point tied back to the hired Swiss
#            + one-line verdict + action (do the part nobody has to approve, today) + comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"He won his city back... then lost it for good.","He won his city back... then lost it for good."),
('n2',N,"Milan, fourteen ninety-nine. A French army is coming. Duke Ludovico Sforza doesn't make a stand. He flees.","Milan, 1499. A French army is coming. Duke Ludovico Sforza doesn't make a stand. He flees."),
('n3',N,"Months later, he hires Swiss soldiers... and takes Milan back.","Months later, he hires Swiss soldiers... and takes Milan back."),
('n4',N,"Then the Swiss won't fight. He's caught in disguise... and dies a prisoner in France.","Then the Swiss won't fight. He's caught in disguise... and dies a prisoner in France."),
('n5',N,"Machiavelli names the Duke of Milan... and won't blame luck.","Machiavelli names the Duke of Milan... and won't blame luck."),
('q1',Q,"Do not let our princes accuse fortune... but rather their own sloth.",'"…do not let our princes accuse fortune… but rather their own sloth…"'),
('n6',N,"In calm years, they never imagined change. When trouble came, they ran... and hoped to be called back.","In calm years, they never imagined change. When trouble came, they ran... and hoped to be called back."),
('q2',Q,"You would never wish to fall... because you trusted to be able to find someone later on to restore you.",'"…you would never wish to fall because you trusted to be able to find someone later on to restore you."'),
('n7',N,"Like losing your starting spot... and just waiting for the coach to call you back.","Like losing your starting spot... and just waiting for the coach to call you back."),
('n8',N,"Machiavelli calls that a last resort. A comeback that rests on others won't hold. Ludovico's rested on hired soldiers.","Machiavelli calls that a last resort. A comeback that rests on others won't hold. Ludovico's rested on hired soldiers."),
('n9',N,"Hope is a fine backup... and a terrible plan A.","Hope is a fine backup... and a terrible plan A."),
('n10',N,"Whatever you're hoping to get back... a spot, a client, a chance... do the part nobody has to approve. Today, before anyone calls.","Whatever you're hoping to get back... a spot, a client, a chance... do the part nobody has to approve. Today, before anyone calls."),
('n11',N,"What's the spot you're done waiting for?","What's the spot you're done waiting for?"),
('n12',N,"Win it back yourself... and follow Awaaz.","Win it back yourself... and follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
