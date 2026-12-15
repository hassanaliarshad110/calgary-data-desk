"""Episode 20 "Dhund Mein Cycle" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending). Cold open at frame 0 = thick winter fog on
the main road at the bottom of the dhalaan gali: Dada Abu's cycle wobbles out of the fog straight at an OPEN gutter (manhole) nobody can see
(matches the Ep 19 flash) — Dharmender: "Dada Abu! Aage gaddha!". He brakes a hand's width short, can't see a thing, and a fog bank swallows him.
Sakina's crying act (her "lost" chappal) gets Mama searching the steps while Qasim slips into the house. Susuman can't see in the fog either ->
SUUSUU LIGHT: his gold glow clears the fog like a lamp. Escalation: the front wheel drops in, Dada Abu flies over the handlebar (slow-mo catch),
then a truck's headlights come out of the fog -> Susuman flares like a lighthouse, the truck brakes in time. Lid back on; Officer Gill hands out
reflective jackets. No narrator before the flush; the narrator speaks only at the flush and in the closing lesson. Mama (never Ammi)."""
import json, wave
LINES = {
 'x2': ('DHARMENDER', 'Dada Abu!|Aage gaddha!'),
 'd1': ('DADA ABU', 'Kaun? Kuch dikhai|nahi deta, beta!'),
 'k0': ('SAKINA', 'Dada Abu doodh lene nikle the...|aur gutter ka dhakkan khula hai!'),
 'a1': ('MAMA', 'Haaye! Is dhund mein to|haath ko haath sujhai nahi deta!'),
 'dd1': ('DADI', 'Maine kaha tha,|dhund chhatne do!'),
 'bb1': ('BABA', 'Main torch|laata hoon!'),
 'dh2': ('DHARMENDER', 'Dada Abu kahan gaye?|Kuch nahi dikh raha!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Ruko! Pehle ye topi pehno,|bahar bahut thand hai!'),
 'k1': ('SAKINA', 'Mamaaa... meri chappal dhund mein|kho gayiii... nayi wali thiii...'),
 'a4': ('MAMA', 'Achha achha, ro mat!|Main dhoondti hoon!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Arre! Dhund mein mujhe bhi|kuch nahi dikh raha!'),
 'q2': ('QASIM', 'Suusuu light...|ON!'),
 'q3': ('QASIM', 'Pakad liya,|Dada Abu!'),
 'd2': ('DADA ABU', 'Arre wah!|Roshni wala hero!'),
 'q4': ('QASIM', 'Pakad liya!'),
 'l1': ('LATIFA', 'Truck aa raha hai!|Use bhi kuch nazar nahi aa raha!'),
 'q5': ('QASIM', 'Truck ji, ruko!|Idhar dekho!'),
 'q7': ('QASIM', 'Dhakkan wapas!|Ab koi nahi girega!'),
 'og': ('OFFICER GILL', 'Dhund mein chamakne wali jacket pehno,|aur dheere chalo!'),
 'd3': ('DADA ABU', 'Ab main bhi|chamak raha hoon!'),
 'q8': ('QASIM', 'Dhund mein chamko,|aur dheere chalo, Dada Abu!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'd4': ('DADA ABU', 'Ek chamakta hua hero tha...|bilkul hamare Qasim jitna chhota!'),
 'k2': ('SAKINA', 'Dada Abu, aapka chashma to|dhund se bhara hai!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'bs': ('BASIM', 'Lift ruk gayi!|Bachao!'),
 'n3': ('NARR', 'Bachcho, dhund mein|chamakne wale kapde pehno,|aur dheere chalo!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('x2', .25), ('d1', .45)], 0.5),
 ('why',     0.1, [('k0', 0), ('a1', .3), ('dd1', .25), ('bb1', .3), ('dh2', 3.5)], 1.4),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k1', .5), ('a4', .4), ('jj', .5)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@1.6'), ('q2', '@4.4'), ('q3', '@8.4'), ('d2', '@10.4'), ('q4', '@15.8'), ('l1', '@17.6'), ('q5', '@20.9'),
                   ('q7', '@27.0'), ('og', '@30.4'), ('d3', '@34.6'), ('q8', '@37.0')], 3.0),
 ('secret',  0.4, [('a5', 0), ('kn', .4), ('d4', .4), ('k2', .3), ('q6', .4)], 0.6),
 ('cliff',   0.5, [('bs', 0)], 1.8),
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
