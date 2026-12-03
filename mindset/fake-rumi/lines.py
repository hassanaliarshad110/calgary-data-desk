# Awazzzz Mindset — morning Short, Dec 4 2026 — "That Rumi Quote Might Not Be Rumi" (Rumi's Voice)
# Source quotes: Masnavi, Book II, section "The true believer's stray camel" (vv. ~2928-2932), tr. R. A. Nicholson,
#         The Mathnawi of Jalalu'ddin Rumi, vol. II (translation of Books I & II), E. J. W. Gibb Memorial, 1926, p. 373
# Facts: Rozina Ali, The New Yorker, Jan 2017 (summarised by Poetry Foundation, Jan 9 2017); Religion News Service;
#        Jezebel investigation reprinted by Middle East Forum / Campus Watch (Keshavarz, Lewis on "Raise your words, not voice").
# structure: "Rumi or not?" quiz hook + fact-check (scholars couldn't confirm; editor admitted) + coin quote as the turn
#            + context (he meant people pretending to know the way) + money/work example + twist quote ("do not say all
#            is false") + check-the-book action + question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Raise your words, not voice. It's shared everywhere as Rumi... but did he ever write it?","Raise your words, not voice. It's shared everywhere as Rumi... but did he ever write it?"),
('n2',N,"Rumi wrote in Persian... over seven hundred and fifty years ago. Today he's often called America's best-selling poet.","Rumi wrote in Persian... over 750 years ago. Today he's often called America's best-selling poet."),
('n3',N,"And fame attracts fakes. Rumi scholars asked about that line... couldn't confirm it.","And fame attracts fakes. Rumi scholars asked about that line... couldn't confirm it."),
('n4',N,"One book of Rumi love poems? Even the man whose name is on the cover admitted... they weren't Rumi's words.","One book of \"Rumi\" love poems? Even the man whose name is on the cover admitted... they weren't Rumi's words."),
('n5',N,"Funny thing is... Rumi described this himself, in the second book of his Masnavi.","Funny thing is... Rumi described this himself, in the second book of his Masnavi."),
('q1',Q,"If there were no current... genuine coin in the world, how would it be possible to issue false coins?",'"If there were no current (genuine) coin in the world, how would it be possible to issue false coins?"'),
('n6',N,"He meant people who each claim to know the Way. But it fits quotes too. Nobody fakes worthless money.","He meant people who each claim to know the Way. But it fits quotes too. Nobody fakes worthless money."),
('n7',N,"Same at work. A fake review. A made-up number. They only fool us... because the real thing matters.","Same at work. A fake review. A made-up number. They only fool us... because the real thing matters."),
('n8',N,"But don't swing the other way. A few lines later, Rumi adds:","But don't swing the other way. A few lines later, Rumi adds:"),
('q2',Q,"Do not say, then, that all these utterances are false.",'"Do not say, then, that all these utterances are false."'),
('n9',N,"The real Rumi is still there... in old translations you can check.","The real Rumi is still there... in old translations you can check."),
('n10',N,"So today, before you share any quote... find the book it came from. No book? Don't post it.","So today, before you share any quote... find the book it came from. No book? Don't post it."),
('n11',N,"Which famous quote fooled you? Tell me in the comments.","Which famous quote fooled you? Tell me in the comments."),
('n12',N,"Follow Awaaz... for the real words.","Follow Awazzzz... for the real words."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
