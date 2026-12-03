# Awazzzz Mindset — evening Short, Dec 3 2026 — "I Died as a Mineral" (Rumi's Voice)
# Source: Masnavi, Book III, Story XVII "The Vakil of the Prince of Bokhara", section "The answer of the Vakil to those who
#         advised him not to court death by yielding himself up to his lord", tr. E. H. Whinfield, Masnavi i Ma'navi,
#         2nd ed., London (Trubner's Oriental Series) 1898, p. 159 (Book III vv. ~3901-3906 of the Persian)
# structure: viewer question answered ("why does growing up feel like losing?") + Rumi's line as card 1 + in-essence ladder
#            + card 2 + our reading (soul, not biology) + two everyday "old selves" + history twist (who speaks the lines:
#            the steward who ran for ten years and walked back) + our point + label-crossing action + question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Why does growing up... feel so much like losing something?","Why does growing up... feel so much like losing something?"),
('n2',N,"Rumi has an answer. It's in the third book of his Masnavi.","Rumi has an answer. It's in the third book of his Masnavi."),
('q1',Q,"I died as a mineral and arose a plant.",'"I died as a mineral and arose a plant…"'),
('n3',N,"Then plant to animal. Animal to human.","Then plant to animal. Animal to human."),
('n3b',N,"Every rise... began with an ending.","Every rise... began with an ending."),
('q2',Q,"Why then should I fear to become less by dying?",'"Why then should I fear to become less by dying?"'),
('n4',N,"He's not teaching biology. He's talking about the soul... growing.","He's not teaching biology. He's talking about the soul... growing."),
('n6',N,"The one who said, I'm bad at maths... had to go before the engineer arrived.","The one who said, I'm bad at maths... had to go before the engineer arrived."),
('n7',N,"And who says these lines in the story? A royal steward who ran from his prince... and hid for ten years.","And who says these lines in the story? A royal steward who ran from his prince... and hid for ten years."),
('n8',N,"His friends said the prince was still furious. He went back anyway... owned what he'd done... and was forgiven.","His friends said the prince was still furious. He went back anyway... owned what he'd done... and was forgiven."),
('n9',N,"Sometimes the next version of you... is waiting on the road you've been avoiding.","Sometimes the next version of you... is waiting on the road you've been avoiding."),
('n10',N,"Today, write down one old label you've outgrown. Cross it out... and write who you're becoming.","Today, write down one old label you've outgrown. Cross it out... and write who you're becoming."),
('n11',N,"Which old version of you was hardest to let go? Tell me in the comments.","Which old version of you was hardest to let go? Tell me in the comments."),
('n12',N,"Follow Awaaz... and keep rising.","Follow Awazzzz... and keep rising."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
