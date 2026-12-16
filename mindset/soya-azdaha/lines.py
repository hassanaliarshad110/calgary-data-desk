# Awazzzz Mindset — evening Short, Dec 16 2026 — "Your Bad Habit Isn't Dead. It's Just Frozen. (Rumi)" (Rumi's Voice)
# Source: Masnavi i Ma'navi, Book III, Story IV (Moses and Pharaoh) — anecdote of the snake-catcher and the frozen snake,
#   and the verses "Comparison of fleshly lust to the snake", tr. E. H. Whinfield (2nd ed. 1898; sacred-texts msn03,
#   read via GitHub mirror). Nicholson's Book III (1930) is outside the pre-1929 rule, so only Whinfield is used.
# structure: SECOND-PERSON COLD OPEN + REFRAME — bold claim to the viewer ("not dead, cold") -> the fable in four fast
#            beats (mountain, Baghdad crowd, sun, waking) -> Rumi's own reading (the snake is the hungry self) with his
#            question on a small card -> the reframe twist (the cold was circumstance, not willpower) -> the warm days of
#            modern life -> key line as quote card -> one rule set while it's still cold -> one-word comment -> close.
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"That habit you swear is dead?... It's not dead. It's cold.","That habit you swear is dead?... It's not dead. It's cold."),
('n2',N,"In Rumi's Masnavi, a snake-catcher finds a large snake in the mountains... frozen stiff.","In Rumi's Masnavi, a snake-catcher finds a large snake in the mountains... frozen stiff."),
('n3',N,"Thinking it's dead, he ties it up... and takes it to Baghdad. The idlers crowd round to stare.","Thinking it's dead, he ties it up... and takes it to Baghdad. The idlers crowd round to stare."),
('n4',N,"The sun warms it. It wakes... and the crowd pays the price.","The sun warms it. It wakes... and the crowd pays the price."),
('n5',N,"Rumi calls that snake lust... in essence, the hungry self in all of us. And he asks:","Rumi calls that snake lust... in essence, the hungry self in all of us. And he asks:"),
('q1',Q,"How say you it is dead? It is only frozen...",'"How say you it is dead? It is only frozen…"'),
('n6',N,"So your cold was never willpower. It was circumstance. No money kept the spending small. Being the new guy kept the ego quiet.","So your cold was never willpower. It was circumstance. No money kept the spending small. Being the new guy kept the ego quiet."),
('n7',N,"Then the sun comes out. A bonus. A title. A big win.","Then the sun comes out. A bonus. A title. A big win."),
('q2',Q,"So long as that snake is frozen, it is well... When it finds release from frost... you become its prey.",'"So long as that snake is frozen, it is well; When it finds release from frost you become its prey."'),
('n8',N,"Today, while it's still cold, name one. And set its rule now... like where the bonus goes, before it lands.","Today, while it's still cold, name one. And set its rule now... like where the bonus goes, before it lands."),
('n9',N,"Which snake did you think was dead? One word... in the comments.","Which snake did you think was dead? One word... in the comments."),
('n10',N,"Mind the warm days. Follow Awaaz.","Mind the warm days. Follow Awazzzz."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
