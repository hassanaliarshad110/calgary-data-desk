# Awazzzz Mindset — morning Short, Dec 2 2026 — "The Parrot That Judged a Stranger" (Rumi's Voice)
# Source: Masnavi, Book I, "The story of the greengrocer and the parrot" (vv. 247-277),
#         tr. R. A. Nicholson, The Mathnawi of Jalalu'ddin Rumi, vol. II (translation of Books I & II), London 1926
# structure: myth vs fact (hook) + fable retold at a dawn bazaar shop + the parrot's own line as a quote card
#            + Rumi's explanation of the laughter as a second card + our commentary (the parrot was hurt, not stupid)
#            + modern example (quiet new teammate labelled "cold") + "same look, different story" + label-and-fact action
#            + first-impression comment question
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Myth: you're great at reading people. Truth? Often... you're reading yourself.","Myth: you're great at reading people. Truth? Often... you're reading yourself."),
('n2',N,"Rumi tells it with a parrot. A sweet-voiced green parrot... that watches over a shop.","Rumi tells it with a parrot. A sweet-voiced green parrot... that watches over a shop."),
('n3',N,"One day it flaps off its bench... and spills the bottles of rose oil. Its owner strikes it on the head. It goes bald... and silent.","One day it flaps off its bench... and spills the bottles of rose oil. Its owner strikes it on the head. It goes bald... and silent."),
('n4',N,"Three days, not a word. The owner regrets it... and tries everything.","Three days, not a word. The owner regrets it... and tries everything."),
('n5',N,"Then a bald dervish in a rough wool frock walks past... and the parrot screeches.","Then a bald dervish in a rough wool frock walks past... and the parrot screeches."),
('q1',Q,"How were you mixed up with the bald, O baldpate? Did you, then, spill oil from the bottle?",'"How were you mixed up with the bald, O baldpate? Did you, then, spill oil from the bottle?"'),
('n6',N,"The people nearby laugh... at the parrot. Rumi tells us why...","The people nearby laugh... at the parrot. Rumi tells us why..."),
('q2',Q,"it deemed the wearer of the frock to be like itself.",'"it deemed the wearer of the frock to be like itself."'),
('n7',N,"Here's my take. The parrot wasn't stupid. It was hurt... and it saw its own story on a stranger's head.","Here's my take. The parrot wasn't stupid. It was hurt... and it saw its own story on a stranger's head."),
('n8',N,"We do it too. A new teammate is quiet... so you decide she's angry with you. Because when you go quiet... you usually are.","We do it too. A new teammate is quiet... so you decide she's angry with you. Because when you go quiet... you usually are."),
('n9',N,"Same look... different story.","Same look... different story."),
('n10',N,"This morning, pick one person you've already labelled. Write the label... then one fact that doesn't fit.","This morning, pick one person you've already labelled. Write the label... then one fact that doesn't fit."),
('n11',N,"Which first impression did you get totally wrong? Drop it in the comments.","Which first impression did you get totally wrong? Drop it in the comments."),
('n12',N,"Follow Awaaz... and look twice.","Follow Awazzzz... and look twice."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
