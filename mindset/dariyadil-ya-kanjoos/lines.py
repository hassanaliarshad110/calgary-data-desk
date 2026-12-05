# Awazzzz Mindset — evening Short, Dec 5 2026 — "The Coffee Round" (Machiavelli's Rules)
# Source: The Prince, Ch. 16 ("Concerning Liberality and Meanness"), tr. W. K. Marriott (1908),
#         read in the Standard Ebooks edition (github.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott,
#         src/epub/text/chapter-16.xhtml); excerpt in source_excerpts/prince_ch16_marriott.txt
# structure: two-person dilemma (the daily coffee buyer vs the one who never buys) told as a workplace story
#            + Machiavelli's word for generosity + quote card 1 (nothing wastes so rapidly) + quote card 2 (offended many, rewarded few)
#            + the quiet saver can help when it counts + the hard part (his "reproach without hatred", in essence)
#            + our own take (stop buying a reputation) + one-year test action + one-word comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"One guy buys coffee for the whole team... every day. Another never does. Who's more respected?","One guy buys coffee for the whole team... every day. Another never does. Who's more respected?"),
('n2',N,"Machiavelli asked a version of this... in chapter sixteen of The Prince.","Machiavelli asked a version of this... in chapter 16 of The Prince."),
('n3',N,"The coffee guy is everyone's favourite. But the bill comes every day... and never stops.","The coffee guy is everyone's favourite. But the bill comes every day... and never stops."),
('n4',N,"One morning, he can't pay. He borrows... from the people he was treating.","One morning, he can't pay. He borrows... from the people he was treating."),
('n5',N,"Machiavelli's word for generosity is liberality.","Machiavelli's word for generosity is liberality."),
('q1',Q,"There is nothing wastes so rapidly as liberality... for even whilst you exercise it, you lose the power to do so.",'"There is nothing wastes so rapidly as liberality, for even whilst you exercise it you lose the power to do so…"'),
('n6',N,"Give to be seen... and the giving runs you dry. That giver, he says, ends up...","Give to be seen... and the giving runs you dry. That giver, he says, ends up..."),
('q2',Q,"Having offended many... and rewarded few.",'"…having offended many and rewarded few…"'),
('n7',N,"The guy who never bought? Nobody called him generous. But when a teammate's car broke down... he could help.","The guy who never bought? Nobody called him generous. But when a teammate's car broke down... he could help."),
('n8',N,"The hard part? Machiavelli would rather be called stingy. Stingy brings complaints. Going broke... then grabbing to cover it? That brings hatred.","The hard part? Machiavelli would rather be called stingy. Stingy brings complaints. Going broke... then grabbing to cover it? That brings hatred."),
('n9',N,"My take? Keep giving. Stop buying a reputation.","My take? Keep giving. Stop buying a reputation."),
('n10',N,"Today, pick one thing you spend on to look generous. Could you still do it in a year? If not... swap it for something you can keep giving.","Today, pick one thing you spend on to look generous. Could you still do it in a year? If not... swap it for something you can keep giving."),
('n11',N,"What do you give that you can't keep up?","What do you give that you can't keep up?"),
('n12',N,"Follow Awaaz... and give what lasts.","Follow Awazzzz... and give what lasts."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
