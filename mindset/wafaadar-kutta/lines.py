# Awazzzz Mindset — morning Short, Dec 5 2026 — "He Never Lost a Camel" (Rumi's Voice)
# Source: Masnavi, Book II, "Explaining the moral of the story of the person seeking (the lost) camel" (vv. ~2975-3010),
#         tr. R. A. Nicholson, The Mathnawi of Jalalu'ddin Rumi, vol. II (Books I & II), Gibb Memorial, 1926
#         (archive.org/details/mathnawiofjalalu0002unse, djvu text read in full around the passage).
# structure: hook question (a man searching for a camel he never lost) + mini-story told in sequence (true seeker,
#            pretender who wants a share, copies him, runs with him, finds his own forgotten camel) + quote card 1
#            ("Till I found it...") + our take (not praising the trick; the running carried him) + run-club example
#            + quote card 2 (sincerity -> seeking, seeking -> sincerity) + our reading (start first, feeling follows)
#            + twenty-minute action beside someone who's all in + comment question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"He pretended he'd lost a camel... so why did he end up finding one?","He pretended he'd lost a camel... so why did he end up finding one?"),
('n2',N,"Book Two of Rumi's Masnavi. One man has really lost his camel... and the clues people give him are wrong.","Book Two of Rumi's Masnavi. One man has really lost his camel... and the clues people give him are wrong."),
('n3',N,"A second man joins him. I've lost a camel too! It's a lie... or so he thinks. He wants a share of this one.","A second man joins him. \"I've lost a camel too!\" It's a lie... or so he thinks. He wants a share of this one."),
('n4',N,"He copies every word. Wherever the owner runs... he runs.","He copies every word. Wherever the owner runs... he runs."),
('n5',N,"Then, out in the desert, he sees a camel grazing. His own... the one he'd forgotten he'd lost.","Then, out in the desert, he sees a camel grazing. His own... the one he'd forgotten he'd lost."),
('q1',Q,"Till I found it... I was not seeking it.",'"Till I found it, I was not seeking it."'),
('n6',N,"Rumi isn't praising the trick. But the running took him... to what was already his.","Rumi isn't praising the trick. But the running took him... to what was already his."),
('n7',N,"Like joining the early run club, just because your friend goes. Then one cold morning... the run is yours.","Like joining the early run club, just because your friend goes. Then one cold morning... the run is yours."),
('n8',N,"Later, he tells the real seeker...","Later, he tells the real seeker..."),
('q2',Q,"Thy sincerity led thee to seek... my seeking led me to a feeling of sincerity.",'"Thy sincerity led thee to seek; my seeking led me to a feeling of sincerity."'),
('n9',N,"We wait to feel ready... then start. In this story, the start came first. The feeling followed.","We wait to feel ready... then start. In this story, the start came first. The feeling followed."),
('n10',N,"This morning, give twenty minutes to something you're only half sure about... next to someone who's all in.","This morning, give 20 minutes to something you're only half sure about... next to someone who's all in."),
('n11',N,"What did you start for the wrong reason... that became yours?","What did you start for the wrong reason... that became yours?"),
('n12',N,"Follow Awaaz... and keep moving.","Follow Awazzzz... and keep moving."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
