# Awazzzz Mindset — morning Short, Nov 29 2026 — "The Habit That Saved Rome" (Machiavelli's Rules)
# Machiavelli: Discourses on Livy, Book III, Ch. 9, tr. Ninian Hill Thomson (1883) (Standard Ebooks edition of Thomson's text)
# structure: question hook + history moment (Fabius the Delayer vs Hannibal, then Scipio's Africa plan)
#            + verdict quote + workplace mirror (the careful one) + rule quote + "Rome had both" twist
#            + team-of-different-minds commentary + "take it to your opposite" action
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"What if your best habit... is your next mistake?","What if your best habit... is your next mistake?"),
('n2',N,"Ancient Italy. Hannibal has crushed Rome... twice.","Ancient Italy. Hannibal has crushed Rome... twice."),
('n3',N,"So Rome picks a careful general... Fabius Maximus. No big battles. Just patience... and time.","So Rome picks a careful general... Fabius Maximus. No big battles. Just patience... and time."),
('n4',N,"It works. Rome survives. They nickname him... the Delayer.","It works. Rome survives. They nickname him... the Delayer."),
('n5',N,"Years later, young Scipio wants to take the war to Africa... and end it. Fabius... fights the plan.","Years later, young Scipio wants to take the war to Africa... and end it. Fabius... fights the plan."),
('q1',Q,"Machiavelli's verdict... he perceived not that the times had changed.",'Machiavelli\'s verdict... "he perceived not that the times had changed."'),
('n6',N,"In essence... had it rested with Fabius, Hannibal might never have left Italy.","In essence... had it rested with Fabius, Hannibal might never have left Italy."),
('n7',N,"At work, you're the careful one. Double checks earned you trust... then the deadline jumps, and careful becomes slow.","At work, you're the careful one. Double checks earned you trust... then the deadline jumps, and careful becomes slow."),
('q2',Q,"He puts it plainly... a man's fortunes vary, because times change and he does not change with them.",'He puts it plainly... "a man\'s fortunes vary, because times change and he does not change with them."'),
('n8',N,"Yet Rome didn't lose. It had a Fabius for the waiting years... and a Scipio for the finish.","Yet Rome didn't lose. It had a Fabius for the waiting years... and a Scipio for the finish."),
('n9',N,"His deeper point? A people of many temperaments adapts... better than one ruler can.","His deeper point? A people of many temperaments adapts... better than one ruler can."),
('n10',N,"You need people near you... who see the season you can't.","You need people near you... who see the season you can't."),
('n11',N,"Today, take one problem you're stuck on... to the person least like you. Ask how they'd move.","Today, take one problem you're stuck on... to the person least like you. Ask how they'd move."),
('n12',N,"Fabius or Scipio... which are you? Tell us below.","Fabius or Scipio... which are you? Tell us below."),
('n13',N,"Follow Awaaz... and read the season.","Follow Awazzzz... and read the season."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
