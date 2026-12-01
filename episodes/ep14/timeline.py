"""Episode 14 "Mama Ko Shaq!" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending): cold open on Mama at the glowing WC door
(matches the Ep 13 flash) — the SECRET is in danger at frame 0; then the real danger: Dharmender pokes the madhumakhi chhatta, the swarm
traps Dada Abu in his razai. No narrator before the flush; the narrator speaks only at the flush and in the closing lesson.
Writes timeline.js + timeline.json. Durations from aud/<id>.wav. Roman captions: Mama (never Ammi)."""
import json, wave
LINES = {
 'm2': ('MAMA', 'Ye sunehri roshni kaisi?!|Andar kaun hai?'),
 'q1': ('QASIM', 'M-main hoon Mama!|Suusuu kar raha hoon!'),
 'a1': ('MAMA', 'To ye roshni kaisi?|Darwaza kholo!'),
 'k1': ('SAKINA', 'Mama! Wo... wo meri nayi|chamakne wali torch hai!'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'a2': ('MAMA', 'Hmm...|kuch to gadbad hai!'),
 'h1': ('DHARMENDER', 'Aaj to taaza|shahad milega!'),
 'da1': ('DADA ABU', 'Dharmender!|Chhatte ko mat chhedo!'),
 'h2': ('DHARMENDER', 'Bhaago sab!|Madhumakhiyaan aa gayin!'),
 'da2': ('DADA ABU', 'Arre!|Main razai mein phans gaya!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a3': ('MAMA', 'Is baar main|darwaze par khadi rahungi!'),
 'k2': ('SAKINA', 'Mamaaa... madhumakhi...|mujhe andar le chalooo...'),
 'a4': ('MAMA', 'Achha achha, rona band!|Chalo andar!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q4': ('QASIM', 'Pakad liya!'),
 'q2': ('QASIM', 'Madhumakhiyon, idhar aao!|Rani yahan hai!'),
 'g1': ('OFFICER GILL', 'Sab log andar jao!|Khidkiyan band karo!'),
 'a5': ('MAMA', 'Wo sunehri roshni...|phir se!'),
 'k3': ('SAKINA', 'Mama!|Khidki band karo!'),
 'a6': ('MAMA', 'Ye...|laal kapda?!'),
 'q3': ('QASIM', 'Ye lo, tumhara naya ghar!|Sab se door, sab se upar!'),
 'a8': ('MAMA', 'Qasim! Bahar niklo!|Aaj main dekh ke rahungi!'),
 'q7': ('QASIM', 'Mama?|Main to yahan hoon!'),
 'a9': ('MAMA', 'Aur wo roshni?!|Wo laal kapda?!'),
 'k4': ('SAKINA', 'Ye wali, Mama?'),
 'a10': ('MAMA', 'Hmm...|main nazar rakhungi!'),
 'da3': ('DADA ABU', 'Koi SUPERHERO aaya tha...|madhumakhiyon ko naya ghar de gaya!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'h3': ('DHARMENDER', 'Sorry Dada Abu!|Ab kabhi chhatta nahi chhedunga!'),
 'x1': ('BASIM', 'Arre! Meri patang|transformer par phans gayi!'),
 'n3': ('NARR', 'Bachcho, shahad ki makkhiyon ke|chhatte ko kabhi na chhedo!|Door raho, bado ko batao!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('m2', .25), ('q1', .2), ('a1', .2)], 0.3),
 ('why',     0.1, [('k1', 0), ('kn', .5), ('a2', .3), ('h1', .7), ('da1', .2), ('h2', 1.5), ('da2', 1.0)], 0.4),
 ('gag',     0.3, [('qs', 0), ('pf', .2), ('a3', .2), ('k2', .4), ('a4', .4), ('jj', .4)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q4', '@3.0'), ('q2', '@4.6'), ('g1', '@9.4'), ('a5', '@14.4'), ('k3', '@17.0'), ('a6', '@20.6'), ('q3', '@26.4')], 3.6),
 ('secret',  0.4, [('a8', 0), ('q7', .9), ('a9', .3), ('k4', .4), ('a10', .4), ('da3', .5), ('q6', .4), ('h3', .5)], 0.6),
 ('cliff',   0.4, [('x1', 0)], 0.8),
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
