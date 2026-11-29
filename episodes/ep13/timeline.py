"""Episode 13 "Dadi Ki Kahani" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending): cold open on Dadi's birthday cake already tipping
off the table (matches the Ep 12 flash), no narrator before the flush; the narrator speaks only at the flush and in the closing lesson.
Writes timeline.js + timeline.json. Durations from aud/<id>.wav. Roman captions: Mama (never Ammi)."""
import json, wave
LINES = {
 'x2': ('DADI', 'Arre arre!|Mera cake gir raha hai!'),
 'bb1': ('BABA', 'Main pakadta hoon!'),
 'bb2': ('BABA', 'Bach gaya! Par mera munh cake ban gaya...|munh dho ke aata hoon!'),
 'd1': ('DADI', 'Basim! Maine kaha tha,|aangan mein ball mat khelo!'),
 's1': ('BASIM', 'Uff Dadi! Aap to bas|purani baatein karti ho!'),
 'm1': ('MAMA', 'Basim! Badon se|aise baat nahi karte!'),
 'd2': ('DADI', 'Koi baat nahi...|Main chhat se apna purana sandook laati hoon.'),
 'd3': ('DADI', 'Haaye! Jangla toot gaya!|Mere ghutne... main hil nahi sakti!'),
 'q1': ('QASIM', 'Dadi upar phans gayi...|aur sandook bhi gir raha hai!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Abhi?!|Chalo, main saath chalti hoon!'),
 'k2': ('SAKINA', 'Mamaaa... Baba ko bulaooo...|Dadi ko bachaooo...'),
 'a3': ('MAMA', 'Achha achha, rona band!|Baba ko bulati hoon!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q3': ('QASIM', 'Daro mat Dadi!|Main aa gaya!'),
 'b4': ('BASIM', 'Dadi gir rahi hain!'),
 'q4': ('QASIM', 'Pakad liya!'),
 'k3': ('SAKINA', 'Sandook khul gaya!|Dadi ki tasveerein ud rahi hain!'),
 'q5': ('QASIM', 'Ek bhi tasveer|nahi khoyegi!'),
 'bb3': ('BABA', 'Arre!|Ye sab kaise hua?!'),
 'd5': ('DADI', 'Koi SUPERHERO aaya tha...|mujhe hawa mein thaam liya!'),
 'kt': ('MAMA', 'Qasim! Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 's2': ('BASIM', 'Sorry Dadi!|Ab aapki kahani sunao na!'),
 'd6': ('DADI', 'Aao bachcho, baitho!|Jab main tumhare jitni thi...'),
 'v1': ('DANIEL', 'Breaking news! Mystery hero ne|Dadi ko seedhiyon par bachaya!'),
 'v2': ('AMARA', 'Aur unki saari|purani tasveerein bhi!'),
 'm2': ('MAMA', 'Ye sunehri roshni kaisi?!|Andar kaun hai?'),
 'n3': ('NARR', 'Bachcho, badon ki izzat karo,|unki baat suno aur unki madad karo!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('x2', .25), ('bb1', .1)], 1.15),
 ('why',     0.1, [('bb2', 0), ('d1', .25), ('s1', .25), ('m1', .25), ('d2', .25), ('d3', 1.7), ('q1', .3)], 0.3),
 ('gag',     0.3, [('qs', 0), ('pf', .2), ('a2', .2), ('k2', .4), ('a3', .5), ('jj', .25)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q3', '@0.8'), ('b4', '@4.8'), ('q4', '@7.8'), ('k3', '@10.7'), ('q5', '@14.2')], 6.6),
 ('secret',  0.5, [('bb3', 0), ('d5', .35), ('kt', .5), ('kn', .2), ('q6', .3), ('s2', .9)], 0.5),
 ('tv',      0.3, [('d6', 0), ('v1', .5), ('v2', .2)], 1.4),
 ('cliff',   0.3, [('m2', 0)], 0.9),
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
