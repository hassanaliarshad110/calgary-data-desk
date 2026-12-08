# Awazzzz Mindset — evening Short, Dec 8 2026 — "Perfume Nearly Killed Him" (Rumi's Voice)
# Source: Masnavi, Book IV, Story I, section "Comparison of the world to a bath stove, and of piety to the hot bath",
#         and Whinfield's summary of the tale of the tanner in the perfumers' bazaar that follows it;
#         tr. E. H. Whinfield, Masnavi I Ma'navi, abridged, 2nd ed. 1898 (sacred-texts.com/isl/masnavi/msn04.htm).
# structure: MYTH vs FACT — question hook (why do good habits feel bad at first?) + the tale told fast (tanner used to the
#            stink of hides, walks into the perfumers' bazaar, the musk nearly kills him, the smell of dung brings him round)
#            + quote card (the stove-room line) + what the stove-room is + myth stated and broken ("not at first")
#            + phone/book example + our read (trained nose can be retrained) + ten minutes + one more minute + question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Why do good habits feel so bad... at first?","Why do good habits feel so bad... at first?"),
('n2',N,"Rumi tells of a tanner. All day he works with hides... and the stink is normal to him.","Rumi tells of a tanner. All day he works with hides... and the stink is normal to him."),
('n3',N,"One day he walks into the perfumers' bazaar. Musk, everywhere... and it nearly kills him.","One day he walks into the perfumers' bazaar. Musk, everywhere... and it nearly kills him."),
('n4',N,"What brings him round? The smell he's used to... dung.","What brings him round? The smell he's used to... dung."),
('q1',Q,"Whoso was born in the stove-room, and never saw purity... the smell of sweet musk is disagreeable to him.",'"Whoso was born in the stove-room and never saw purity, the smell of sweet musk is disagreeable to him."'),
('n6',N,"The stove-room is a bathhouse furnace. Live by the smoke long enough... and clean air feels wrong.","The stove-room is a bathhouse furnace. Live by the smoke long enough... and clean air feels wrong."),
('n7',N,"So here's a myth. If it's good for you, you'll enjoy it. Not at first.","So here's a myth: if it's good for you, you'll enjoy it. Not at first."),
('n8',N,"Phone in another room. Ten minutes into a book... your brain begs for the feed. That's the tanner in the bazaar.","Phone in another room. Ten minutes into a book... your brain begs for the feed. That's the tanner in the bazaar."),
('n9',N,"His nose wasn't broken... just trained. And training goes both ways.","His nose wasn't broken... just trained. And training goes both ways."),
('n10',N,"Today, give one good thing ten minutes, even if it feels strange. When you want to run... stay one more minute.","Today, give one good thing ten minutes, even if it feels strange. When you want to run... stay one more minute."),
('n11',N,"Which good thing do you keep running from? Write it in the comments.","Which good thing do you keep running from? Write it in the comments."),
('n12',N,"One more minute... that's when the musk starts to smell sweet. Follow Awaaz.","One more minute... that's when the musk starts to smell sweet. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
