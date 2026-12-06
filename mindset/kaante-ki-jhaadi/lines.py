# Awazzzz Mindset — morning Short, Dec 7 2026 — "Every 'Tomorrow' Waters the Thornbush" (Rumi's Voice)
# Source: Masnavi, Book II, "How the Governor commanded a certain man, saying, 'Root up the thornbush which you have
#         planted on the road'" and the lines that follow, c. vv. 1226-1241, tr. R. A. Nicholson, The Mathnawi of
#         Jalalu'ddin Rumi, vol. II (Books I & II), Gibb Memorial, 1926 (archive.org/details/mathnawiofjalalu0002unse).
# structure: RACE / time-lapse — bold-claim hook (every "tomorrow" grows something) + the fable told fast (plants the bush,
#            feet bleed, the Governor: dig it up, "some day") + time-lapse of tomorrows + Rumi's race (bush younger, digger older)
#            + quote card + modern email that grows from two lines to an apology + Rumi's point in essence (every bad habit)
#            + our take (waiting is not neutral: it waters the bush) + one small pull before lunch + comment = first tug + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Every time you say tomorrow... something grows.",'Every time you say "tomorrow"... something grows.'),
('n2',N,"In Rumi's Masnavi, a smooth-talking man plants a thornbush... in the middle of the road.","In Rumi's Masnavi, a smooth-talking man plants a thornbush... in the middle of the road."),
('n3',N,"Feet bleed. Clothes tear. The Governor says... dig it up. He answers:","Feet bleed. Clothes tear. The Governor says... dig it up. He answers:"),
('q1',Q,"Yes... I will dig it up some day.",'"Yes, I will dig it up some day."'),
('n5',N,"Tomorrow... and tomorrow. Meanwhile, the bush gets stronger.","Tomorrow... and tomorrow. Meanwhile, the bush gets stronger."),
('n6',N,"Rumi sees a race. The bush grows younger... the digger grows older.","Rumi sees a race. The bush grows younger... the digger grows older."),
('q2',Q,"It is growing younger, you older... be quick, and do not waste your time!",'"It is growing younger, you older: be quick and do not waste your time!"'),
('n7',N,"That email you're avoiding? Day one, it's two lines. Week three... it's an apology, an excuse, and a knot in your stomach.","That email you're avoiding? Day one, it's two lines. Week three... it's an apology, an excuse, and a knot in your stomach."),
('n8',N,"Rumi's point, in essence... every bad habit is a thornbush. And its thorns cut your own foot.","Rumi's point, in essence: every bad habit is a thornbush. And its thorns cut your own foot."),
('n9',N,"Here's my read. Waiting isn't doing nothing. Every tomorrow... waters the bush.",'Here\'s my read. Waiting isn\'t doing nothing. Every "tomorrow"... waters the bush.'),
('n10',N,"Before lunch today, pull up one small thornbush. One reply. One form. One call.","Before lunch today, pull up one small thornbush. One reply. One form. One call."),
('n11',N,"What's the oldest some day on your list? Type it out... that's your first tug.",'What\'s the oldest "some day" on your list? Type it out... that\'s your first tug.'),
('n12',N,"Follow Awaaz... and dig it up today.","Follow Awazzzz... and dig it up today."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
