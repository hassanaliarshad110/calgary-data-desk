# Awazzzz Mindset — morning Short, Dec 17 2026 — "Rising Fast Is Easy. Staying Up Is the Hard Part." (Machiavelli's Rules)
# Source: The Prince, Ch. 7 ("Concerning New Principalities Which Are Acquired Either by the Arms of Others or by Good Fortune"),
#         tr. W. K. Marriott (1908), Standard Ebooks edition
#         (raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-7.xhtml);
#         copy in source_excerpts/.
# structure: TWO LIVES SIDE BY SIDE (history comparison) — bold claim hook (rising fast is easy, staying up is hard) ->
#            ch. 7 sets two men side by side -> Sforza: private man to Duke of Milan by his own ability; hard to win, kept
#            with little trouble (in essence) -> Borgia: rose on his father's power (the Pope); when it ended he lost his state
#            -> quote 1 (they fly up, trouble at the summit) -> "nothing underneath" + one modern picture (viral song, no
#            second song) -> twist: he does not say refuse luck; be ready at once and lay the foundations afterwards (in
#            essence) -> quote 2 (laid with trouble to the architect and danger to the building) -> action (one brick under
#            one fast win) -> comment q -> Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Rising fast is easy... Staying up is the hard part.","Rising fast is easy... Staying up is the hard part."),
('n2',N,"In chapter seven of The Prince, Machiavelli sets two men side by side.","In chapter seven of The Prince, Machiavelli sets two men side by side."),
('n3',N,"Francesco Sforza rose from private citizen to Duke of Milan... by his own ability.","Francesco Sforza rose from private citizen to Duke of Milan... by his own ability."),
('n4',N,"Every step cost him. But once he had it... he kept it with little trouble.","Every step cost him. But once he had it... he kept it with little trouble."),
('n5',N,"Cesare Borgia rose on his father's power... his father was the Pope.","Cesare Borgia rose on his father's power... his father was the Pope."),
('n6',N,"When that power ended... Borgia lost his state. He had built hard... but he built late.","When that power ended... Borgia lost his state. He had built hard... but he built late."),
('n7',N,"Machiavelli, on those who rise by luck:","Machiavelli, on those who rise by luck:"),
('q1',Q,"they have not any difficulties on the way up, because they fly... but they have many when they reach the summit.",'"…they have not any difficulties on the way up, because they fly, but they have many when they reach the summit."'),
('n8',N,"They fly up... before anything is built underneath.","They fly up... before anything is built underneath."),
('n9',N,"Like a song that goes viral overnight... with no second song behind it.","Like a song that goes viral overnight... with no second song behind it."),
('n10',N,"But he never says, refuse the lucky break. He says: be ready at once... and lay the foundations afterwards.","But he never says, refuse the lucky break. He says: be ready at once... and lay the foundations afterwards."),
('n11',N,"Late foundations can still hold... but they cost you.","Late foundations can still hold... but they cost you."),
('q2',Q,"they will be laid with trouble to the architect... and danger to the building.",'"…they will be laid with trouble to the architect and danger to the building."'),
('n12',N,"Today, pick one thing you got fast. Put one brick under it... a skill, a habit, or someone who trusts you.","Today, pick one thing you got fast. Put one brick under it... a skill, a habit, or someone who trusts you."),
('n13',N,"What did you get before you were ready for it? Tell me in the comments.","What did you get before you were ready for it? Tell me in the comments."),
('n14',N,"Build under it. Follow Awaaz.","Build under it. Follow Awazzzz."),
]
# n12 was voiced with "A role, a client, an audience." after "fast."; cut_n12.py trims it from the audio (keeps the Short under 60 s).
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
