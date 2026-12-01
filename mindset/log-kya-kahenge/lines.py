# Awazzzz Mindset — evening Short, Dec 1 2026 — "What Will People Say?" (Mind vs Heart)
# Sources: Masnavi Book II, Story I "The Sufi's Beast", tr. E. H. Whinfield (1898);
#          The Prince, Ch. 18, tr. W. K. Marriott (1908)
# structure: mini-story cold open (a man sings along at a feast to the news of his own loss) + fable retold
#            + the Sufi's own excuse as a quote card + Mind's answer (Machiavelli: "one judges by the result",
#            ruthless half explicitly rejected) + modern example (side business: smirks -> "how did you do it?")
#            + Heart's answer (Rumi: copying is only a first step, test it) + verdict + action + question
# (id, kind, tts_text, caption_text)  kind: N narration, Q quote read aloud
N='N'; Q='Q'
L=[
('h1',N,"He sang along with everyone... to the news of his own loss.","He sang along with everyone... to the news of his own loss."),
('n2',N,"From Rumi's Masnavi. A traveller's weak, neglected donkey gets sold by his companions... to pay for a feast.","From Rumi's Masnavi. A traveller's weak, neglected donkey gets sold by his companions... to pay for a feast."),
('n3',N,"The room chants, the donkey is gone! He joins in... never asking whose.","The room chants, the donkey is gone! He joins in... never asking whose."),
('q1',Q,"Next morning, his excuse... They were all singing the same words, so I felt impelled to sing them as well.",'Next morning, his excuse... "They were all singing the same words, so I felt impelled to sing them as well."'),
('n4',N,"That's the fear of what people will say... in one scene. We sing the crowd's song, and lose our own.","That's the fear of what people will say... in one scene. We sing the crowd's song, and lose our own."),
('q2',Q,"Machiavelli gives the Mind's answer... one judges by the result.","Machiavelli gives the Mind's answer... \"one judges by the result.\""),
('n6',N,"He meant it coldly. Win, and the means get forgiven. We don't buy that part... but talk does follow results.","He meant it coldly. Win, and the means get forgiven. We don't buy that part... but talk does follow results."),
('n7',N,"Start a side business, and people smirk. Make it work... and they ask how.","Start a side business, and people smirk. Make it work... and they ask how."),
('n8',N,"Rumi answers from the Heart. In essence... copying is only a first step. Test it, before you make it yours.","Rumi answers from the Heart. In essence... copying is only a first step. Test it, before you make it yours."),
('n9',N,"So let results talk... and make sure the song is yours.","So let results talk... and make sure the song is yours."),
('n10',N,"Today, pick one plan you dropped over what people might say. Take one small step... before telling anyone.","Today, pick one plan you dropped over what people might say. Take one small step... before telling anyone."),
('n11',N,"When you wonder what people will say... whose voice do you hear? Tell us below.","When you wonder what people will say... whose voice do you hear? Tell us below."),
('n12',N,"Follow Awaaz... and sing your own song.","Follow Awazzzz... and sing your own song."),
]
VOICE=dict(name='en-US-ChristopherNeural',rate='-8%',pitch='-6Hz')
if __name__=='__main__':
    import json
    json.dump([dict(id=i,text=t,**VOICE) for i,s,t,c in L],open('mind_lines.json','w'),ensure_ascii=False,indent=0)
    qw=sum(len(c.split('"')[1].split()) for i,s,t,c in L if s==Q)
    tw=sum(len(t.split()) for i,s,t,c in L)
    print(len(L), tw,'words', qw,'quoted words', round(100*qw/tw),'%')
    open('script.txt','w').write('\n'.join(f'{i} [{s}] {c}' for i,s,t,c in L)+'\n')
