# Awazzzz Mindset — evening Short, Dec 2 2026 — "Four Men, One Rule: Silence" (Rumi's Voice)
# Source: Masnavi, Book II, "Story of the Indian who quarrelled with his friend over a certain action
#         and was not aware that he too was afflicted with it" (the four men at prayer, ~vv. 3026-3034),
#         tr. R. A. Nicholson, The Mathnawi of Jalalu'ddin Rumi, vol. II (translation of Books I & II), London 1926
#         + Selected Poems from the Divani Shamsi Tabriz, Ode I, last verse, tr. R. A. Nicholson, Cambridge 1898
# structure: riddle hook ("how many kept it?") + fable as a countdown (four candles of silence go out one by one)
#            + the second man's own line as a quote card + "all four broken" + our commentary (one slip, three correctors)
#            + Rumi's moral line as card 2 + group-chat pile-on example + "silence is not joining the pile"
#            + Rumi's own poems end "I am silent" (card 3) + count-to-ten-then-privately action + "which number are you?"
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Four men. One rule... not a single word. How many kept it?","Four men. One rule... not a single word. How many kept it?"),
('n2',N,"It's a story in Rumi's Masnavi. Four men begin to pray... and during the prayer, no talking.","It's a story in Rumi's Masnavi. Four men begin to pray... and during the prayer, no talking."),
('n3',N,"The caller to prayer walks in. The first man forgets... and asks, is it time?","The caller to prayer walks in. The first man forgets... and asks, is it time?"),
('n4',N,"The second one snaps at him...","The second one snaps at him..."),
('q1',Q,"Hey, you have spoken, and so your prayer is null.",'"Hey, you have spoken, and (so) your prayer is null."'),
('n5',N,"The third scolds the second. And the fourth? He thanks God, out loud... that he's not like those three.","The third scolds the second. And the fourth? He thanks God, out loud... that he's not like those three."),
('n6',N,"All four prayers... broken.","All four prayers... broken."),
('n7',N,"Only one man slipped, by accident. The other three broke their silence... pointing at someone else's fault. In essence, Rumi says the fault-finders went further astray.","Only one man slipped, by accident. The other three broke their silence... pointing at someone else's fault. In essence, Rumi says the fault-finders went further astray."),
('q2',Q,"Oh, happy the soul that saw its own fault.",'"Oh, happy the soul that saw its own fault…"'),
('n8',N,"Picture a group chat. One typo... three replies fixing it. Four messages nobody needed.","Picture a group chat. One typo... three replies fixing it. Four messages nobody needed."),
('n9',N,"Silence isn't weakness. Sometimes it's just... not joining the pile. Rumi ends many of his poems with silence.","Silence isn't weakness. Sometimes it's just... not joining the pile. Rumi ends many of his poems with silence."),
('q3',Q,"I am silent.",'"I am silent."'),
('n10',N,"Today, when you spot someone's mistake, count to ten... and check your own side first. Still matters? Tell them... privately.","Today, when you spot someone's mistake, count to ten... and check your own side first. Still matters? Tell them... privately."),
('n11',N,"Which of the four are you? Just the number.","Which of the four are you? Just the number."),
('n12',N,"Follow Awaaz... and let silence do the work.","Follow Awazzzz... and let silence do the work."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
