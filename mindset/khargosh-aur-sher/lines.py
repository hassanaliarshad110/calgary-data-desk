# Awazzzz Mindset — evening Short, Dec 11 2026 — "The Lion Who Fought His Own Reflection" (Rumi's Voice)
# Source: Mathnawi, Book I, "The Lion and the Beasts" (the hare's stratagem and the well), tr. R. A. Nicholson
#   (The Mathnawi of Jalalu'ddin Rumi, vol. II = translation of Books I-II, E. J. W. Gibb Memorial, 1925/26), cross-checked
#   with E. H. Whinfield, Masnavi i Ma'navi (1898), Book I, Story V prose summary.
# structure: SECOND-PERSON GAME — the viewer is cast as the hare ("you're the lion's lunch"), the fable told fast,
#            the reversal (the hare only pointed; the lion's own rage killed him), Rumi turning to the reader (quote card),
#            his blue-glass image, a modern mirror example, one action, comment question, close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"You're a hare. Today... you're the lion's lunch.","You're a hare. Today... you're the lion's lunch."),
('n2',N,"A tale from Rumi's Masnavi, Book One. Each day, one animal must go to the lion.","A tale from Rumi's Masnavi, Book One. Each day, one animal must go to the lion."),
('n3',N,"On his day, the hare walks slowly... on purpose.","On his day, the hare walks slowly... on purpose."),
('n4',N,"Late, he tells the raging lion: another lion took my companion... he lives in that well.","Late, he tells the raging lion: another lion took my companion... he lives in that well."),
('n5',N,"The lion looks down. He sees a lion, with a plump hare at his side... and leaps in. To fight himself.","The lion looks down. He sees a lion, with a plump hare at his side... and leaps in. To fight himself."),
('n6',N,"The hare only pointed. Rage did the rest.","The hare only pointed. Rage did the rest."),
('n7',N,"Then Rumi turns to us.","Then Rumi turns to us."),
('q1',Q,"Many an iniquity that you see in others... is your own nature, reflected in them.",'"Many an iniquity that you see in others is your own nature (reflected) in them…"'),
('n8',N,"His image: blue glass over your eye... and the whole world looks blue.","His image: blue glass over your eye... and the whole world looks blue."),
('n9',N,"The friend you call selfish? Sometimes... that's the water, showing your own face.","The friend you call selfish? Sometimes... that's the water, showing your own face."),
('n10',N,"When someone gets on your nerves today, pause before you leap... and ask: do I do this too?","When someone gets on your nerves today, pause before you leap... and ask: do I do this too?"),
('n11',N,"Which habit bugs you most in other people? Answer in the comments... honestly.","Which habit bugs you most in other people? Answer in the comments... honestly."),
('n12',N,"Look before you leap... especially into a well. Follow Awaaz.","Look before you leap... especially into a well. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
