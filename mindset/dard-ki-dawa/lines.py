# Awazzzz Mindset — morning Short, Dec 3 2026 — "The Lion With No Tail" (Rumi's Voice)
# Source: Masnavi, Book I, "How the man of Qazwin was tattooing the figure of a lion in blue on his shoulders, and (then)
#         repenting because of the (pain of the) needle-pricks" (vv. ~2981-3002), tr. R. A. Nicholson,
#         The Mathnawi of Jalalu'ddin Rumi, vol. II (translation of Books I & II), London 1926
# structure: paradox hook (asked for a lion, left with nothing) + fable told as a tattoo that loses one part per needle-prick
#            (tail, ear, belly) + the barber's own line as a quote card + our take (he never quit, he trimmed)
#            + "how goals die" (three everyday tails) + Rumi's moral line as card 2 + our reading (sting = the lion being drawn)
#            + do-the-skipped-piece-first action + "what's your tail?" + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"He wanted a lion on his shoulder... and ended up with no lion at all.","He wanted a lion on his shoulder... and ended up with no lion at all."),
('n2',N,"It's a story in Rumi's Masnavi. A man from Kazveen asks the barber... tattoo me a lion.","It's a story in Rumi's Masnavi. A man from Qazwin asks the barber... tattoo me a lion."),
('n3',N,"The needle goes in. He groans. Which part? The tail. Leave out the tail!","The needle goes in. He groans. Which part? The tail. Leave out the tail!"),
('n4',N,"Next, an ear. No ears, then. The belly? Let the lion have no belly!","Next, an ear. No ears, then. The belly? Let the lion have no belly!"),
('n5',N,"The barber stands there... fingers in his teeth. Then throws the needle down.","The barber stands there... fingers in his teeth. Then throws the needle down."),
('q1',Q,"Who ever saw a lion without tail and head and belly?",'"Who (ever) saw a lion without tail and head and belly?"'),
('n6',N,"The man never said, I quit. He cut one piece at a time... until there was no lion left.","The man never said, I quit. He cut one piece at a time... until there was no lion left."),
('n7',N,"That's how most goals die. Not with one big no... but with small, skip that part.","That's how most goals die. Not with one big no... but with small, skip that part."),
('n8',N,"The last ten minutes of practice. The hard chapter. The awkward call. Each one is a tail.","The last ten minutes of practice. The hard chapter. The awkward call. Each one is a tail."),
('n9',N,"Right after the story, Rumi writes...","Right after the story, Rumi writes..."),
('q2',Q,"O brother, endure the pain of the lancet.",'"O brother, endure the pain of the lancet…"'),
('n10',N,"For Rumi, enduring it frees you from your own worst self.","For Rumi, enduring it frees you from your own worst self."),
('n10b',N,"In any goal, the sting isn't proof of failure. Often... it's the lion being drawn.","In any goal, the sting isn't proof of failure. Often... it's the lion being drawn."),
('n11',N,"Today, pick the one piece you keep leaving out. Do it first. Ten minutes... before anything easy.","Today, pick the one piece you keep leaving out. Do it first. Ten minutes... before anything easy."),
('n12',N,"What's the tail you keep skipping? Name it in the comments.","What's the tail you keep skipping? Name it in the comments."),
('n13',N,"Follow Awaaz... and keep the whole lion.","Follow Awazzzz... and keep the whole lion."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
