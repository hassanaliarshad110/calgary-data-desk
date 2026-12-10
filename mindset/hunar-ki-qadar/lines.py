# Awazzzz Mindset — morning Short, Dec 11 2026 — "Notice the Talent" (Machiavelli's Rules)
# Source: The Prince, Ch. 21 ("How a prince should conduct himself so as to gain renown"), last two paragraphs,
#         tr. W. K. Marriott (1908), Standard Ebooks edition
#         (github.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott, chapter-21.xhtml); excerpt in source_excerpts/
#         + Ch. 23 title ("Concerning how flatterers should be avoided") for the twist.
# structure: ONE-LINE CHALLENGE — question hook (who's the most skilful person around you... do they know?) +
#            Ch. 21 line on a quote card + what "ability" excludes (our reading) + café mini-story (the unnoticed
#            barista leaves) + the rest of the paragraph in essence (build without fear, reward builders) + twist
#            (honour is not flattery: name the exact skill) + action (one specific sentence to one person) + question + Follow
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"Who's the most skilful person around you... and do they know you noticed?","Who's the most skilful person around you... and do they know you noticed?"),
('n2',N,"Machiavelli gave rulers a rule for this... in chapter twenty-one of The Prince.","Machiavelli gave rulers a rule for this... in chapter 21 of The Prince."),
('q1',Q,"A prince ought also to show himself a patron of ability... and to honour the proficient in every art.",'"A prince ought also to show himself a patron of ability, and to honour the proficient in every art."'),
('n3',N,"A patron of ability. Notice what he didn't say... not friends, not flatterers. People who are good at what they do.","A patron of ability. Notice what he didn't say... not friends, not flatterers. People who are good at what they do."),
('n4',N,"Picture a small café. The new barista quietly fixes the coffee everyone complained about. The owner says nothing.","Picture a small café. The new barista quietly fixes the coffee everyone complained about. The owner says nothing."),
('n5',N,"Six months later... she's making that coffee across the street. For someone who noticed.","Six months later... she's making that coffee across the street. For someone who noticed."),
('n6',N,"Machiavelli goes further. In essence: let people build and trade without fear... and reward whoever works to honour the city.","Machiavelli goes further. In essence: let people build and trade without fear... and reward whoever works to honour the city."),
('n7',N,"Careful. Two chapters later, he warns that courts are full of flatterers. So skip the empty good job. Name the exact skill.","Careful. Two chapters later, he warns that courts are full of flatterers. So skip the empty \"good job\". Name the exact skill."),
('n8',N,"Today, pick one person... a teammate, a classmate, your sister. Tell them exactly what they do well. One sentence.","Today, pick one person... a teammate, a classmate, your sister. Tell them exactly what they do well. One sentence."),
('n9',N,"Who's the most underrated person you know... and what are they great at?","Who's the most underrated person you know... and what are they great at?"),
('n10',N,"Follow Awaaz... and go notice someone today.","Follow Awazzzz... and go notice someone today."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
