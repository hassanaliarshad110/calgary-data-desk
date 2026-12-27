"""Episode 25 "Mama Ke Haath Mein Cape" timeline (RETENTION STRUCTURE + the Nov 20 ending). Cold open at frame 0 = Basim's cycle, brakes gone,
racing down the dhalaan past the blue door ("Meri brake nahi lag rahi!") while the red cape blows off the roof clothesline and lands in Mama's hands
("Ye laal kapda kiska hai?!", matches the Ep 24 flash). Mama keeps the cape (Sakina's tears backfire: Mama dunks it in the soapy balti), so Qasim
flies with Sakina's pink dupatta tied on: it flies the wrong way. ESCALATION: the dupatta snags on the gali wire while a bus turns onto the main
road and Basim rolls at the zebra crossing - Officer Gill stops the bus, Susuman tears free and stops the cycle a hand's width short. Ammar finds
the snapped brake wire and fixes it; Gill's lesson. Narrator only at the flush and in the closing lesson. Mama (never Ammi). Cliffhanger flash of
Ep 26 (the pressure cooker about to blow)."""
import json, wave
LINES = {
 'bs1': ('BASIM', 'Meri brake|nahi lag rahi!'),
 'm6': ('MAMA', 'Ye laal kapda|kiska hai?!'),
 'q0': ('QASIM', 'Baaji!|Mera cape!'),
 'k0': ('SAKINA', 'Shhh! Suno...|Basim chilla raha hai!'),
 'am1': ('AMMAR', 'Basim! Neeche|badi sadak hai!'),
 'bs2': ('BASIM', 'Chappal se rok raha hoon...|ruk hi nahi rahi!'),
 'og1': ('OFFICER GILL', 'Ruko!|Sab gaadiyaan ruko!'),
 'bb1': ('BABA', 'Ye to Basim hai!|Main jaata hoon!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Pehle batao, ye laal|kapda kiska hai?'),
 'k1': ('SAKINA', 'Mamaaa... wo mera school|project ka kapda haiii...'),
 'a3': ('MAMA', 'Achha achha, mat ro!|Pehle ise dho deti hoon!'),
 'k2': ('SAKINA', 'Uff! Ye le,|mera dupatta!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Basim!|Main aa raha hoon!'),
 'q2': ('QASIM', 'Ye dupatta to|ulta udta hai!'),
 'bs3': ('BASIM', 'Aage bus hai!'),
 'og2': ('OFFICER GILL', 'Bus roko!|Roko!'),
 'q3': ('QASIM', 'Pakad liya!'),
 'bb2': ('BABA', 'Basim!|Tum theek ho?'),
 'bs4': ('BASIM', 'Haan... ek sunehra hero aaya|aur cycle rok di!'),
 'am2': ('AMMAR', 'Brake ka taar toota hua hai!|Abhi theek karta hoon.'),
 'og3': ('OFFICER GILL', 'Cycle chalane se pehle|brake check karo!'),
 'bs5': ('BASIM', 'Ab roz|check karunga!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'bb3': ('BABA', 'Basim keh raha hai, laal|kapde wala hero aaya tha!'),
 'a6': ('MAMA', 'Laal kapde wala?|Ye wala laal kapda?'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'k3': ('SAKINA', 'Mamaaa... mera project|geela ho gayaaa...'),
 'ck': ('SAKINA', 'Mama! Cooker|phatne wala hai!'),
 'n3': ('NARR', 'Bachcho, cycle chalane se pehle|brake zaroor check karo!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('bs1', .25), ('m6', '@2.75'), ('q0', .2)], 0.3),
 ('why',     0.1, [('k0', 0), ('am1', .45), ('bs2', .3), ('og1', .4), ('bb1', .45)], 0.7),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k1', .4), ('a3', .3), ('k2', 1.3), ('jj', .2)], 1.0),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@1.0'), ('q2', '@4.6'), ('bs3', '@13.4'), ('og2', '@15.0'), ('q3', '@21.6')], 2.6),
 ('after',   0.6, [('bb2', 0), ('bs4', .3), ('am2', .4), ('og3', .5), ('bs5', .4)], 1.4),
 ('secret',  0.3, [('a5', 0), ('kn', .3), ('bb3', .4), ('a6', .3), ('q6', .4), ('k3', .4)], 1.7),
 ('cliff',   0.4, [('ck', 0)], 1.5),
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
