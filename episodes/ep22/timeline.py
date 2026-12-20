"""Episode 22 "Sakina Ki Diary" timeline (RETENTION STRUCTURE + the Nov 20 ending). Cold open at frame 0 = a dust-storm gust has ripped a page out of
Sakina's diary - "QASIM = SUSUMAN!" - and it flutters straight at Mama (matches the Ep 21 flash). Near-reads: Mama, Dada Abu (glasses on his
forehead), Zahra Miss reads it half aloud; then it sticks on the chai dhaba's big hanging signboard. Basim climbs the bench to get it and the
board's ropes are fraying (the real danger). Susuman catches the board; ESCALATION: Basim's foot is stuck, the wind turns and carries the page back
to Mama, the second rope snaps - "Pehle Basim... raaz baad mein!". Ammar props the board with bamboos; Baba, settling the dust with a bucket of
water, soaks the page just as Mama turns it over: the secret is washed away. Mama's own lesson: nobody reads a diary without asking.
Narrator only at the flush and in the closing lesson. Mama (never Ammi)."""
import json, wave
LINES = {
 'k0': ('SAKINA', 'Mera page!|Pakdo!'),
 'q0': ('QASIM', 'Baaji! Usmein to|hamara raaz likha hai!'),
 'a0': ('MAMA', 'Arre!|Ye kaisa kaagaz hai?'),
 'k1': ('SAKINA', 'Mama ne padh liya|to sab khatam!'),
 'da1': ('DADA ABU', 'Hain? Akhbar mein|ye kaisi khabar hai?'),
 'da2': ('DADA ABU', 'Mera chashma|kahan hai?'),
 'z1': ('ZAHRA MISS', 'Qasim... barabar...|Su...'),
 'b1': ('BASIM', 'Main pakadta hoon!'),
 'l1': ('LATIFA', 'Basim! Upar dekho!|Board hil raha hai!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Ruko! Pehle main|wo kaagaz dekhti hoon!'),
 'k2': ('SAKINA', 'Mamaaa... meri aankh mein|mitti chali gayiii...'),
 'a4': ('MAMA', 'Achha achha, ro mat!|Idhar dikhao!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'b2': ('BASIM', 'Bas... page|haath aane wala hai!'),
 'q1': ('QASIM', 'Basim! Board ke|neeche se hato!'),
 'l2': ('LATIFA', 'Rassi toot gayi!'),
 'q2': ('QASIM', 'Pakad liya!|Basim, bhaago!'),
 'b3': ('BASIM', 'Mera pair|phans gaya!'),
 'k3': ('SAKINA', 'Page Mama ke paas|jaa raha hai!'),
 'q3': ('QASIM', 'Pehle Basim...|raaz baad mein!'),
 'am1': ('AMMAR', 'Main baans lagata hoon!|Latifa, Basim ko nikalo!'),
 'bb1': ('BABA', 'Itni dhool?|Main paani chhidakta hoon!'),
 'a6': ('MAMA', 'Pakad liya! Dekhoon,|kya likha hai...'),
 'a7': ('MAMA', 'Ye kya kiya?|Sab kuch dhul gaya!'),
 'k4': ('SAKINA', 'Mama, wo meri|diary ka page tha...'),
 'a8': ('MAMA', 'Achha? Maaf karna beta! Kisi ki diary|bina pooche nahi padhte!'),
 'am2': ('AMMAR', 'Aandhi mein board ke neeche|kabhi mat khade ho!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'z2': ('ZAHRA MISS', 'Us page par to|Qasim ka naam tha na?'),
 'k5': ('SAKINA', 'Haan! Likha tha...|Qasim meri toffee kha gaya!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'b4': ('BASIM', 'Baba ka tiffin|upar udd gaya!'),
 'n3': ('NARR', 'Bachcho, kisi ki diary|bina pooche mat padho!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('k0', .25), ('q0', .2), ('a0', .3), ('k1', .5)], 0.3),
 ('why',     0.1, [('da1', .55), ('da2', .35), ('z1', 1.2), ('b1', .9), ('l1', 1.5)], 0.9),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k2', .5), ('a4', .4), ('jj', .5)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('b2', '@0.35'), ('q1', '@2.75'), ('l2', '@5.75'), ('q2', '@7.9'), ('b3', '@10.0'), ('k3', '@12.5'), ('q3', '@15.2'), ('am1', '@19.3'),
                   ('bb1', '@25.9'), ('a6', '@29.3'), ('a7', '@33.0'), ('k4', '@35.9'), ('a8', '@38.4'), ('am2', '@43.5')], 1.0),
 ('secret',  0.3, [('a5', 0), ('kn', .4), ('z2', .5), ('k5', 1.2), ('q6', .4)], 1.0),
 ('cliff',   0.5, [('b4', 0)], 1.2),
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
