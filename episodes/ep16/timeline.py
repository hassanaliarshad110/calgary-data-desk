"""Episode 16 "Kinaare Ki Kashti" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending). Cold open at frame 0 = the little
wooden kashti with Basim in it already drifting away from the river bank at the family picnic, the rope trailing in the water (matches the Ep 15 flash).
Ahead: the old stone JHARNA (weir) where the river drops. Sakina's crying act keeps Mama by the dari (Qasim slips to the picnic-spot WC).
Escalation: Susuman has the rope — the old rope SNAPS, the boat spins to the jharna and tips, Basim falls (slow-mo catch), the empty boat goes over.
Ammar brings life jackets + a strong rope. No narrator before the flush; the narrator speaks only at the flush and in the closing lesson. Mama (never Ammi)."""
import json, wave
LINES = {
 'x1': ('LATIFA', 'Arre!|Kashti beh rahi hai!'),
 'b1': ('BASIM', 'Bachao!|Rassi khul gayi!'),
 'bb1': ('BABA', 'Basim, baithe raho!|Hilna mat!'),
 'm1': ('AMMAR', 'Aage jharna hai!|Wahan paani neeche girta hai!'),
 'd1': ('DADA ABU', 'Koi paani mein nahi utrega!|Bahut gehra hai!'),
 'a1': ('MAMA', 'Haaye! Basim ne|life jacket bhi nahi pehni!'),
 'm2': ('AMMAR', 'Main lambi rassi|laata hoon!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a3': ('MAMA', 'Abhi?!|Chalo, main saath chalti hoon!'),
 'k1': ('SAKINA', 'Mamaaa... mujhe dar lag raha haiii...|mera haath pakdooo...'),
 'a4': ('MAMA', 'Achha achha, ro mat!|Idhar aao meri jaan!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'b2': ('BASIM', 'Jharna aa raha hai!|Bachaooo!'),
 'q1': ('QASIM', 'Rassi pakad li!|Ghabrao mat, Basim!'),
 'b3': ('BASIM', 'Rassi toot gayi!'),
 'l1': ('LATIFA', 'Kashti jharne se|gir rahi hai!'),
 'q4': ('QASIM', 'Pakad liya!'),
 'q2': ('QASIM', 'Aur ye rahi|tumhari kashti!'),
 'm3': ('AMMAR', 'Aaj se sab life jacket pehnenge!|Aur kashti mazboot rassi se bandhegi!'),
 'q3': ('QASIM', 'Paani ke paas hamesha|bado ke saath raho, dost!'),
 'b4': ('BASIM', 'Shukriya, superhero!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'bb2': ('BABA', 'Maine dekha... ek superhero|paani ke upar udd raha tha!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'k2': ('SAKINA', 'Babaaa... mujhe bhi|kashti mein baithna haiii...'),
 'bb3': ('BABA', 'Bilkul nahi! Pehle life jacket,|phir Baba ke saath!'),
 'x2': ('BASIM', 'Arre!|Munni udd rahi hai!'),
 'n3': ('NARR', 'Bachcho, paani ke paas hamesha|bado ke saath raho,|aur life jacket pehno!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('x1', .25), ('b1', .25), ('bb1', .2)], 0.4),
 ('why',     0.2, [('m1', 0), ('d1', .3), ('a1', .3), ('m2', .3)], 0.4),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a3', .2), ('k1', .4), ('a4', .4), ('jj', .4)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('b2', '@1.0'), ('q1', '@3.2'), ('b3', '@12.0'), ('l1', '@14.0'), ('q4', '@18.3'), ('q2', '@25.8'), ('m3', '@28.0'),
                   ('q3', '@33.6'), ('b4', '@36.7')], 2.4),
 ('secret',  0.4, [('a5', 0), ('kn', .4), ('bb2', .4), ('q6', .3), ('k2', .5), ('bb3', .4)], 0.8),
 ('cliff',   0.4, [('x2', 0)], 1.6),
 ('endcard', 0.8, [('n3', 0)], 7.6),
]
def dur(i):
    try:
        w = wave.open(f'aud/{i}.wav'); return w.getnframes() / w.getframerate()
    except FileNotFoundError:
        print('MISSING', i); return 2.5
scenes, lines, t = [], {}, 0.0
for sid, pre, ls, post in PLAN:
    loc = pre
    for lid, gap in ls:
        if isinstance(gap, str): loc = max(loc, float(gap[1:]))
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
