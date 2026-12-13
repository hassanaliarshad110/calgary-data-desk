"""Episode 19 "Bakri Le Gayi Copy" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending). Cold open at frame 0 = Chameli the bakri
already running down the dhalaan gali with Qasim's blue homework copy in her mouth, pages flying, Qasim + Sakina chasing.
She leaps onto the matka-wala's thela (a pyramid of 10 matkas) at the top of the slope, the stone wedge pops out, and the thela starts to roll
down towards the gali kids at the chowk. Sakina's crying act keeps Mama busy (Qasim slips into the house). Escalation: Susuman stops the thela,
but the jolt topples the whole matka tower over the kids (slow-mo catch of every matka). Gill: tie the goat + chock the wheels.
Ending joke: at the school gate Zahra Miss doesn't believe "bakri kha gayi" until the goat walks in with the last page.
No narrator before the flush; the narrator speaks only at the flush and in the closing lesson. Mama (never Ammi)."""
import json, wave
LINES = {
 'q0': ('QASIM', 'Meri copy!|Bakri le gayi!'),
 'k0': ('SAKINA', 'Arre! Usmein to|tera homework hai!'),
 'g1': ('', 'MEHHH!'),
 'q1': ('QASIM', 'Kal Zahra Miss ko|homework dikhana hai!'),
 'd1': ('DHARMENDER', 'Arre! Bakri matkon ke|thele par chadh gayi!'),
 'a1': ('MAMA', 'Haaye! Thela neeche|bachchon ki taraf ludhak raha hai!'),
 'b1': ('BASIM', 'Thela neeche aa raha hai!|Bhaago!'),
 'bb1': ('BABA', 'Main thela|pakadta hoon!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Abhi?! Haath pakdo,|bahar bilkul nahi jaana!'),
 'k1': ('SAKINA', 'Mamaaa... mujhe bakri se|dar lag raha haiii... godi mein uthaooo...'),
 'a4': ('MAMA', 'Achha achha, ro mat!|Aao, godi mein aao!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'b2': ('BASIM', 'Thela ruk nahi raha!|Bachaooo!'),
 'q2': ('QASIM', 'Ruk ja, thele!|Bas!'),
 'g2': ('', 'MEHHH!'),
 'd2': ('DHARMENDER', 'Matke gir rahe hain!|Bachchon ke upar!'),
 'q4': ('QASIM', 'Pakad liya!'),
 'q5': ('QASIM', 'Ek, do, teen...|saare matke pakad liye!'),
 'q8': ('QASIM', 'Lo bakri rani, ghaas khao...|copy nahi!'),
 'g3': ('', 'MEHHH!'),
 'og': ('OFFICER GILL', 'Bakri ko rassi se baandho,|aur thele ke pahiye ke neeche patthar lagao!'),
 'q3': ('QASIM', 'Janwaron ko pyaar se|sambhalo, dost!'),
 'b4': ('BASIM', 'Shukriya, superhero!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'bb2': ('BABA', 'Maine dekha... ek superhero|hawa mein matke pakad raha tha!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'z1': ('ZAHRA MISS', 'Qasim,|homework kahan hai?'),
 'q7': ('QASIM', 'Miss...|bakri kha gayi!'),
 'z2': ('ZAHRA MISS', 'Bahane mat banao,|Qasim!'),
 'g4': ('', 'MEHHH!'),
 'z3': ('ZAHRA MISS', 'Achha...|sach mein bakri!'),
 'x2': ('DHARMENDER', 'Dada Abu!|Aage gaddha!'),
 'n3': ('NARR', 'Bachcho, janwaron ko|pyaar se sambhalo,|aur apni cheezein sambhal ke rakho!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('q0', .25), ('k0', .2), ('g1', .15)], 0.3),
 ('why',     0.1, [('q1', 0), ('d1', .35), ('a1', .35), ('b1', .3), ('bb1', .3)], 1.6),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k1', .4), ('a4', .4), ('jj', .4)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('b2', '@1.0'), ('q2', '@7.0'), ('g2', '@10.6'), ('d2', '@14.6'), ('q4', '@19.4'), ('q5', '@21.6'), ('q8', '@28.6'), ('g3', '@32.4'),
                   ('og', '@33.8'), ('q3', '@39.0'), ('b4', '@41.6')], 2.2),
 ('secret',  0.4, [('a5', 0), ('kn', .4), ('bb2', .4), ('q6', .3)], 0.5),
 ('school',  0.3, [('z1', 0), ('q7', .3), ('z2', .3), ('g4', .6), ('z3', .3)], 1.3),
 ('cliff',   0.4, [('x2', 0)], 1.6),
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
