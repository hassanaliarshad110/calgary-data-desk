# Awazzzz Mindset — evening Short, Dec 15 2026 — "Three Fish Saw the Net. The Busiest One Died." (Rumi's Voice)
# Source: Masnavi i Ma'navi, Book IV, Story V "The Three Fishes" and "The marks of the wise man, of the half wise,
#   and of the fool", tr. E. H. Whinfield (2nd ed. 1898; sacred-texts msn04, read via GitHub mirror).
#   Nicholson's Book IV (1930) is outside the pre-1929 rule, so only Whinfield's wording and summary are used.
# structure: THREE-WAY LINE-UP — the fable told as three fates (leave / play dead / swim in circles), Rumi's two
#            verdict lines as quote cards, his diagnosis of the fool (in essence), the same three people in an office,
#            a re-look at the half-wise fish, one action, comment question, close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Three fish saw the same danger. The one that died... was the busiest.","Three fish saw the same danger. The one that died... was the busiest."),
('n2',N,"Rumi's Masnavi, Book Four. Fishermen spot fish in a lake... and run home for their nets.","Rumi's Masnavi, Book Four. Fishermen spot fish in a lake... and run home for their nets."),
('n3',N,"The first fish doesn't wait a minute. It slips out by the stream.","The first fish doesn't wait a minute. It slips out by the stream."),
('n4',N,"The second waits for the nets, then floats... playing dead. Tossed into the stream.","The second waits for the nets, then floats... playing dead. Tossed into the stream."),
('n5',N,"The third swims wildly about... Caught.","The third swims wildly about... Caught."),
('n6',N,"Rumi's verdict:","Rumi's verdict:"),
('q1',Q,"The wise man... is he who possesses a torch of his own.",'"The wise man is he who possesses a torch of his own…"'),
('q2',Q,"He has no lamp wherewith to light himself on his way... nor half a lamp, which might recognize and seek light.",'"He has no lamp wherewith to light himself on his way, nor half a lamp which might recognize and seek light."'),
('n8',N,"In essence: no light of his own... and too ashamed to follow one.","In essence: no light of his own... and too ashamed to follow one."),
('n9',N,"At work, the old system dies in March. One colleague learns the new one tonight. One waits, then borrows her notes. One just complains.","At work, the old system dies in March. One colleague learns the new one tonight. One waits, then borrows her notes. One just complains."),
('n11',N,"Rumi doesn't mock the second fish. Half a lamp is enough... if it finds a whole one.","Rumi doesn't mock the second fish. Half a lamp is enough... if it finds a whole one."),
('n12',N,"Today, find someone who already made the change you're avoiding. Ask one question.","Today, find someone who already made the change you're avoiding. Ask one question."),
('n13',N,"Which fish were you, last time? Tell me below.","Which fish were you, last time? Tell me below."),
('n14',N,"Carry your own torch. Follow Awaaz.","Carry your own torch. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
