# Awazzzz Mindset — morning Short, Dec 6 2026 — "Every Cure Made Her Sicker" (Rumi's Voice)
# Source: Masnavi, Book I, "The story of the king's falling in love with a handmaiden and buying her" and the sections
#         that follow (the physicians fail; the divine physician; the pulse and the towns; the thorn in the heart), c. vv. 36-170,
#         tr. R. A. Nicholson, The Mathnawi of Jalalu'ddin Rumi, vol. II (Books I & II), Gibb Memorial, 1926
#         (archive.org/details/mathnawiofjalalu0002unse, djvu text read in full around the passage).
# structure: MEDICAL MYSTERY / case file — hook (every cure made her sicker: why?) + first story of the Masnavi (the boast)
#            + quote card 1 (the more cures, the more illness) + the stranger examines her + quote card 2 (well in body, stricken in heart)
#            + for whom? pulse + home towns + Samarcand: pulse jumps + the sickness wasn't in her body (goldsmith) + Rumi's thorn-and-donkey image
#            + modern bad week (new app, planner, coffee = jumping) + our take (stop adding fixes, find the thorn)
#            + one-question action + one-word comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"The king's doctors... and every cure made her sicker. Why?","The king's doctors... and every cure made her sicker. Why?"),
('n2',N,"It's the first story in Rumi's Masnavi. A king's handmaiden falls ill... and his doctors boast a cure for every pain.","It's the first story in Rumi's Masnavi. A king's handmaiden falls ill... and his doctors boast a cure for every pain."),
('q1',Q,"The more cures and remedies they applied... the more did the illness increase.",'"The more cures and remedies they applied, the more did the illness increase."'),
('n3',N,"Then a stranger comes. A healer. He examines her... and sees what they missed.","Then a stranger comes. A healer. He examines her... and sees what they missed."),
('q2',Q,"Well in body... but stricken in heart.",'"well in body, but stricken in heart."'),
('n4',N,"But for whom? He sends everyone out... takes her pulse... asks about home.","But for whom? He sends everyone out... takes her pulse... asks about home."),
('n5',N,"Town after town... nothing. Then... Samarcand. Her pulse jumps.","Town after town... nothing. Then... Samarcand. Her pulse jumps."),
('n6',N,"The sickness wasn't in her body. She'd been parted from a goldsmith... in Samarcand.","The sickness wasn't in her body. She'd been parted from a goldsmith... in Samarcand."),
('n7',N,"Rumi adds a picture. A donkey with a thorn jumps... and the thorn goes deeper.","Rumi adds a picture. A donkey with a thorn jumps... and the thorn goes deeper."),
('n8',N,"That's us when work or a habit goes wrong. New app. New planner. More coffee. More jumping.","That's us when work or a habit goes wrong. New app. New planner. More coffee. More jumping."),
('n9',N,"When every fix fails... stop stacking new ones. Look for the thorn.","When every fix fails... stop stacking new ones. Look for the thorn."),
('n10',N,"Pick one problem you keep patching. Ask what changed... right before it started.","Pick one problem you keep patching. Ask what changed... right before it started."),
('n11',N,"Where's your thorn hiding right now? Drop it below.","Where's your thorn hiding right now? Drop it below."),
('n12',N,"Follow Awaaz... and find the thorn.","Follow Awazzzz... and find the thorn."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
