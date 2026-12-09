# Awazzzz Mindset — evening Short, Dec 9 2026 — "His Most Loyal Friend" (Rumi's Voice)
# Source: Masnavi, Book II, "The Fool who trusted the Bear" (c. vv. 1930-2035 and the conclusion c. vv. 2124-2130)
#         and the story just before it, "How an Amir harassed a sleeping man into whose mouth a snake had gone" (c. vv. 1878-1931);
#         tr. R. A. Nicholson, The Mathnawi of Jalalu'ddin Rumi, vol. II (translation of Books I & II), Gibb Memorial 1926.
# structure: COLD OPEN + REWIND + MIRROR STORY — bold-claim hook (his loyal friend smashed a stone into his face), rewind,
#            the tale told fast (dragon, grateful bear, ignored warning, flies, the stone), quote card (the love of a fool),
#            modern office example (the "defender" who replies-all), the mirror story Rumi places right before it (the rider who
#            beats a sleeper until he throws up a snake), our read (hurt-and-saved vs loved-and-crushed), one action
#            (ask before you act), question, close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"His loyal friend... smashed a stone into his face.","His loyal friend... smashed a stone into his face."),
('n2',N,"Rewind. A story from the Masnavi. A man saves a bear... from a dragon.","Rewind. A story from the Masnavi: a man saves a bear... from a dragon."),
('n3',N,"The grateful bear never leaves his side.","The grateful bear never leaves his side."),
('n4',N,"A passer-by warns him... drive it away. The man calls him jealous.","A passer-by warns him... drive it away. The man calls him jealous."),
('n5',N,"He naps. Flies land on his face. The bear swats... they come back.","He naps. Flies land on his face. The bear swats... they come back."),
('n6',N,"So the bear fetches a huge stone... and strikes at the flies.","So the bear fetches a huge stone... and strikes at the flies."),
('q1',Q,"The love of a fool is for sure the love of a bear. His hate is love... and his love is hate.",'"The love of a fool is for sure the love of a bear: his hate is love and his love is hate."'),
('n7',N,"Ever had a coworker defend you... with a reply-all to the whole office?","Ever had a coworker defend you... with a reply-all to the whole office?"),
('n8',N,"Right before this, Rumi tells the opposite. A rider sees a snake crawl into a sleeper's mouth... and beats him till he throws it up.","Right before this, Rumi tells the opposite. A rider sees a snake crawl into a sleeper's mouth... and beats him till he throws it up."),
('n9',N,"One man was hurt by a stranger... and saved. Another was loved by a friend... and crushed.","One man was hurt by a stranger... and saved. Another was loved by a friend... and crushed."),
('n10',N,"Before you help anyone today, ask one question. Do you want a fix... or an ear?","Before you help anyone today, ask one question: do you want a fix... or an ear?"),
('n11',N,"Who's the bear in your life... or were you the bear?","Who's the bear in your life... or were you the bear?"),
('n12',N,"The flies always come back. Choose who holds the stone. Follow Awaaz.","The flies always come back. Choose who holds the stone. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
