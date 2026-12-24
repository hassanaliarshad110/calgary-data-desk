"""Episode 24 "Angeethi Ka Dhuan" timeline (RETENTION STRUCTURE + the Nov 20 ending). Cold open at frame 0 = winter night, smoke pours out under
Dada Abu's blue kamra door and from the roshandan while Sakina coughs and bangs on it (matches the Ep 23 flash). The coal angeethi is burning in his shut
room while he dozes under his razai; the kundi is bolted from inside. Officer Gill (night round): band kamre ka dhuan zehreela hota hai. Susuman comes in
through the back window: SUUSUU TORNADO spins the smoke out; ESCALATION: the wind fans the coals, a spark sets the razai alight - "Pehle Dada Abu... razai
baad mein!" - he lifts Dada Abu out and opens the kundi; Officer Gill smothers the fire with sand (adults step in); Latifa brings warm kambals instead of
the angeethi; Gill's lesson. Narrator only at the flush and in the closing lesson. Mama (never Ammi). Cliffhanger flash of Ep 25 (the cape in Mama's hands)."""
import json, wave
LINES = {
 'ks': ('SAKINA', 'Dada Abu ka kamra|dhuein se bhar gaya!'),
 'bb1': ('BABA', 'Abbu!|Darwaza kholiye!'),
 'a1': ('MAMA', 'Haaye! Angeethi|jala kar so gaye!'),
 'bb2': ('BABA', 'Andar se|kundi lagi hai!'),
 'k1': ('SAKINA', 'Dada Abu jaag hi|nahi rahe!'),
 'og1': ('OFFICER GILL', 'Band kamre ka dhuan|zehreela hota hai!'),
 'og2': ('OFFICER GILL', 'Bachche peeche!|Khidkiyan kholo!'),
 'bb3': ('BABA', 'Main peeche ki|khidki dekhta hoon!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Abhi nahi!|Dada Abu andar hain!'),
 'k2': ('SAKINA', 'Mamaaa... dhuein se meri|aankhen jal rahi haiin...'),
 'a4': ('MAMA', 'Haaye! Chalo,|thanda paani daalo!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Dada Abu!|Main aa gaya!'),
 'q2': ('QASIM', 'Dhuan,|bahar niklo!'),
 'k3': ('SAKINA', 'Chingaari!|Razai jal rahi hai!'),
 'q3': ('QASIM', 'Pehle Dada Abu...|razai baad mein!'),
 'og3': ('OFFICER GILL', 'Ret daalo!|Jaldi!'),
 'da1': ('DADA ABU', 'Hain? Main to bas thodi der|aankh band kar raha tha!'),
 'bb4': ('BABA', 'Abbu, band kamre mein angeethi|bahut khatarnaak hai!'),
 'lt1': ('LATIFA', 'Ye lijiye, garam kambal!|Angeethi ki zaroorat nahi!'),
 'og4': ('OFFICER GILL', 'Band kamre mein angeethi kabhi|mat jalao! Khidki khuli rakho!'),
 'og5': ('OFFICER GILL', 'Main baaki gharon mein|bhi dekhta hoon!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'da2': ('DADA ABU', 'Ek chhota sa sunehra hero|dhuan uda le gaya!'),
 'bb5': ('BABA', 'Qasim, tumne|kuch dekha?'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'm6': ('MAMA', 'Ye laal kapda|kiska hai?!'),
 'n3': ('NARR', 'Bachcho, band kamre mein kabhi angeethi|jala kar mat sona, khidki khuli rakho!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('ks', .25), ('bb1', .3), ('a1', .3)], 0.4),
 ('why',     0.1, [('bb2', 0), ('k1', .3), ('og1', .35), ('og2', .25), ('bb3', .35)], 0.6),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k2', .5), ('a4', .4), ('jj', .5)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@1.3'), ('q2', '@4.0'), ('k3', '@10.6'), ('q3', '@12.7'), ('og3', '@17.0')], 1.4),
 ('after',   0.8, [('da1', 0), ('bb4', .3), ('lt1', .4), ('og4', .4), ('og5', .3)], 1.0),
 ('secret',  0.3, [('a5', 0), ('kn', .4), ('da2', .5), ('bb5', .5), ('q6', .4)], 1.6),
 ('cliff',   0.5, [('m6', 0)], 2.0),
 ('endcard', 0.8, [('n3', 0)], 7.6),
]
def dur(i):
    try:
        w = wave.open(f'aud/{i}.wav'); return w.getnframes() / w.getframerate()
    except FileNotFoundError:
        print('MISSING', i); return 2.2
scenes, lines, t = [], {}, 0.0
for sid, pre, ls, post in PLAN:
    loc = pre
    for lid, gap in ls:
        if isinstance(gap, str):
            if loc > float(gap[1:]) + 1e-6: print('OVERLAP', lid, round(loc, 2), gap)
            loc = max(loc, float(gap[1:]))
        else: loc += gap
        d = dur(lid); sp, txt = LINES[lid]
        lines[lid] = {'scene': sid, 's': round(loc, 3), 'd': round(d, 3), 'abs': round(t + loc, 3), 'sp': sp, 'txt': txt}
        loc += d
    loc += post
    scenes.append({'id': sid, 'start': round(t, 3), 'dur': round(loc, 3)})
    t += loc
TL = {'scenes': scenes, 'lines': lines, 'total': round(t, 3)}
open('timeline.js', 'w').write('window.TL = ' + json.dumps(TL) + ';')
json.dump(TL, open('timeline.json', 'w'), indent=1)
print('total', round(t, 2)); [print(s['id'], s['start'], s['dur']) for s in scenes]
for k, l in lines.items(): print(' ', k, l['scene'], l['s'], round(l['s'] + l['d'], 2), 'abs', l['abs'])
