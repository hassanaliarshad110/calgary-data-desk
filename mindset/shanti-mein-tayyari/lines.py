# Awazzzz Mindset — evening Short, Dec 4 2026 — "The 'What If' Walk" (Machiavelli's Rules)
# Source: The Prince, Ch. 14 ("That Which Concerns a Prince on the Subject of the Art of War"), tr. W. K. Marriott (1908),
#         read in the Standard Ebooks edition (github.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott,
#         src/epub/text/chapter-14.xhtml; endnote 34 for Philopoemen's dates 252-183 BC).
# structure: history moment told as a mini-story (Philopoemen's peacetime walks and his what-if questions, in essence)
#            + quote card 1 (why: no unexpected circumstance in war) + our take (he did the thinking on a calm day)
#            + presentation example (answer the hardest question before the room) + quote card 2 (never stand idle in peace)
#            + twist (worry vs preparation) + ten-minute walk, three what-ifs action + comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"On a peaceful walk with friends... one man kept stopping to ask... what if the enemy were on that hill?","On a peaceful walk with friends... one man kept stopping to ask... what if the enemy were on that hill?"),
('n2',N,"It was peacetime. His name was Philopeemen... a Greek general, over two thousand years ago.","It was peacetime. His name was Philopoemen... a Greek general, over 2,000 years ago."),
('n3',N,"Machiavelli tells his story in chapter fourteen of The Prince. Who has the advantage here? How do we advance?","Machiavelli tells his story in chapter 14 of The Prince. Who has the advantage here? How do we advance?"),
('n4',N,"His friends gave their answers. He gave his... with reasons. Walk after walk.","His friends gave their answers. He gave his... with reasons. Walk after walk."),
('q1',Q,"There could never arise, in time of war, any unexpected circumstances that he could not deal with.",'"…there could never arise, in time of war, any unexpected circumstances that he could not deal with."'),
('n5',N,"He did the hard thinking... on a calm day. Not in the battle.","He did the hard thinking... on a calm day. Not in the battle."),
('n6',N,"Big presentation next week? Walk the room in your head. What's the toughest question they could ask? Answer it now... not in the room.","Big presentation next week? Walk the room in your head. What's the toughest question they could ask? Answer it now... not in the room."),
('n7',N,"Machiavelli ends the chapter with a rule.","Machiavelli ends the chapter with a rule."),
('q2',Q,"Never in peaceful times... stand idle.",'"…never in peaceful times stand idle…"'),
('n8',N,"This isn't worry. Worry asks what if... and freezes. Preparation asks what if... and answers.","This isn't worry. Worry asks what if... and freezes. Preparation asks what if... and answers."),
('n9',N,"So today, take a ten-minute walk. Ask three what-ifs about one thing that matters... and answer each one before you get home.","So today, take a 10-minute walk. Ask three what-ifs about one thing that matters... and answer each one before you get home."),
('n10',N,"Which what-if have you been avoiding? Tell me in the comments.","Which what-if have you been avoiding? Tell me in the comments."),
('n11',N,"Follow Awaaz... and stay one step ahead.","Follow Awazzzz... and stay one step ahead."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
