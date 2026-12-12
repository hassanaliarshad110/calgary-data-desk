# Awazzzz Mindset — evening Short, Dec 12 2026 — "I've Got It": The Donkey That Ate Promises (Rumi's Voice)
# Source: Mathnawi, Book II, "How the Sufi enjoined the servant to take care of his beast, and how the servant said
#   'La hawl'" (c. vv. 156-262), tr. R. A. Nicholson (The Mathnawi of Jalalu'ddin Rumi, vol. II = translation of
#   Books I-II, E. J. W. Gibb Memorial, 1925/26), cross-checked with E. H. Whinfield, Masnavi i Ma'navi (1898), Book II,
#   Story I prose summary.
# structure: CALL-AND-RESPONSE MONTAGE — quoted-phrase hook ("I've got it" = the most expensive words), the owner's
#            rapid list of instructions answered each time by the servant's brush-off (story quote), the empty stable
#            at night, the donkey falling at dawn, punchline ("his dinner was... I've got it"), the owner's sleepless
#            worry ("worry never fed a donkey"), Rumi's own advice a few lines later (quote card), a school example
#            (group-project slides), the "ask to see it" action, comment question, close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"I've got it. Maybe the most expensive words you'll hear.",'"I\'ve got it." Maybe the most expensive words you\'ll hear.'),
('n2',N,"In Rumi's Masnavi, a wandering Sufi asks a servant to feed his old donkey.","In Rumi's Masnavi, a wandering Sufi asks a servant to feed his old donkey."),
('n3',N,'Wet his barley... his teeth are shaky. Comb his back.','Wet his barley... his teeth are shaky. Comb his back.'),
('n4',N,"Every time, the servant cuts him off.","Every time, the servant cuts him off."),
('q1',Q,'Good gracious! Why this saying overmuch? These things have been my care since long ago.','"Good gracious! Why this saying overmuch? These things have been my care since long ago."'),
('n5',N,'Then he walks off... and never gives the stable a thought.','Then he walks off... and never gives the stable a thought.'),
('n6',N,'All night, the old donkey goes hungry.','All night, the old donkey goes hungry.'),
('n7',N,'At dawn, saddled... he falls on his face, again and again.','At dawn, saddled... he falls on his face, again and again.'),
('n8',N,"Everyone thinks he's ill. His dinner was... I've got it.",'Everyone thinks he\'s ill. His dinner was... "I\'ve got it."'),
('n9',N,'The owner dreamed of a wolf at his donkey. Worry never fed a donkey.','The owner dreamed of a wolf at his donkey. Worry never fed a donkey.'),
('n10',N,"Rumi's advice, right after:","Rumi's advice, right after:"),
('q2',Q,"Like a lion, hunt your prey yourself.",'"Like a lion, hunt your prey yourself."'),
('n11',N,'My take? Not trust nobody. Hand it off... just keep checking.','My take? Not "trust nobody". Hand it off... just keep checking.'),
('n12',N,"Group project. Chill, I'll do the slides. Midnight... no slides.","Group project. \"Chill, I'll do the slides.\" Midnight... no slides."),
('n13',N,"Today, pick one thing you've handed off. Don't ask if it's done... ask to see it.","Today, pick one thing you've handed off. Don't ask if it's done... ask to see it."),
('n14',N,"What's the costliest I've got it you've heard? Drop it in the comments.",'What\'s the costliest "I\'ve got it" you\'ve heard? Drop it in the comments.'),
('n15',N,'Check on your donkey. Follow Awaaz.','Check on your donkey. Follow Awazzzz.'),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
