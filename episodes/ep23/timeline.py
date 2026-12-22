"""Episode 23 "Baba Ka Tiffin" timeline (RETENTION STRUCTURE + the Nov 20 ending). Cold open at frame 0 = at Ammar's building site the stuck
ghirni (motor pulley) has hooked Baba's forgotten tiffin and yanks it up the half-built house, swinging over the gali, lid flapping, dal dripping
on Officer Gill's cap (matches the Ep 22 flash). Baba's bus comes in 2 minutes; Ammar's motor is jammed; Basim runs UNDER the scaffold to catch it.
Susuman: the latch opens and the dal box falls (catch); ESCALATION: the hook slips, the tiffin hits the scaffold plank and the bricks tip over
Basim - "Pehle Basim... tiffin baad mein!"; Officer Gill catches the tiffin in his arms, Ammar switches the motor off (adults step in); the bus
arrives; Ammar's lesson. Narrator only at the flush and in the closing lesson. Mama (never Ammi). Cliffhanger flash of Ep 24 (angeethi smoke)."""
import json, wave
LINES = {
 'b4': ('BASIM', 'Baba ka tiffin|upar udd gaya!'),
 'og1': ('OFFICER GILL', 'Arre! Meri topi par|ye dal kahan se aayi?'),
 'bb1': ('BABA', 'Mera tiffin! Meri bus|do minute mein aa jayegi!'),
 'am1': ('AMMAR', 'Ghirni ki motor atak gayi!|Rassi rukti hi nahi!'),
 'k1': ('SAKINA', 'Usmein to Mama ki|biryani hai!'),
 'b1': ('BASIM', 'Main neeche se|pakad lunga!'),
 'am2': ('AMMAR', 'Basim! Banti imaarat ke|neeche nahi!'),
 'og2': ('OFFICER GILL', 'Sab peeche hato!|Eent gir sakti hai!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Abhi nahi!|Pehle Baba ka tiffin!'),
 'k2': ('SAKINA', 'Mamaaa... mere pair mein|kaanta chubh gayaaa...'),
 'a4': ('MAMA', 'Haay! Ro mat, ro mat!|Dikhao jaldi!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Basim!|Wahan se hato!'),
 'b2': ('BASIM', 'Bas ek second...|aa gaya, aa gaya!'),
 'q2': ('QASIM', 'Dal bach gayi!'),
 'k3': ('SAKINA', 'Eentein gir rahi hain!|Basim!'),
 'q3': ('QASIM', 'Pehle Basim...|tiffin baad mein!'),
 'og4': ('OFFICER GILL', 'Tiffin mera!|Pakad liya!'),
 'am3': ('AMMAR', 'Main motor|band karta hoon!'),
 'bb2': ('BABA', 'Mera tiffin?|Bus aa gayi!'),
 'og5': ('OFFICER GILL', 'Haazir hai, Baba ji! Thodi dal|meri topi mein hai!'),
 'am4': ('AMMAR', 'Banti hui imaarat ke neeche kabhi|mat khade ho! Bado ko bulao!'),
 'b3': ('BASIM', 'Sorry, Ammar Chacha!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'bb3': ('BABA', 'Koi sunehra superhero|mera tiffin bacha gaya!'),
 'b5': ('BASIM', 'Qasim, tumne|superhero dekha?'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'ks': ('SAKINA', 'Dada Abu ka kamra|dhuein se bhar gaya!'),
 'n3': ('NARR', 'Bachcho, banti hui imaarat ke neeche|kabhi mat khade ho, bado ko bulao!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('b4', .25), ('og1', .2), ('bb1', .3)], 0.3),
 ('why',     0.1, [('am1', .2), ('k1', .3), ('b1', .5), ('am2', .35), ('og2', .45)], 0.6),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k2', .5), ('a4', .4), ('jj', .5)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@0.5'), ('b2', '@2.2'), ('q2', '@6.6'), ('k3', '@8.5'), ('q3', '@10.5'), ('og4', '@13.9'), ('am3', '@16.1'),
                   ('bb2', '@19.9'), ('og5', '@22.3'), ('am4', '@27.6'), ('b3', '@32.0')], 1.0),
 ('secret',  0.3, [('a5', 0), ('kn', .4), ('bb3', .5), ('b5', .5), ('q6', .4)], 1.6),
 ('cliff',   0.5, [('ks', 0)], 1.0),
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
