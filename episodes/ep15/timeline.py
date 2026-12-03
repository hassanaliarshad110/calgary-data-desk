"""Episode 15 "Rona Mana Hai!" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending). Cold open at frame 0 = Basim's red kite already
caught on the gali transformer, sparking, Basim yanking the manjha at the foot of the pole (matches the Ep 14 flash). Sakina's crying power FAILS
on Baba (he has a cold: blocked nose + ears), Qasim's own fake tears fail, it WORKS on Mama (so Qasim slips away) and on Officer Gill (who clears
the street). Escalation: the sparking wire snaps and falls into the lane; Gill gets the bijli switched off; Susuman re-hangs the dead wire.
No narrator before the flush; the narrator speaks only at the flush and in the closing lesson. Roman captions; Mama (never Ammi)."""
import json, wave
LINES = {
 'x1': ('BASIM', 'Arre! Meri patang|transformer par phans gayi!'),
 'b1': ('BASIM', 'Main khambe par chadh ke|utaar leta hoon!'),
 'h1': ('DHARMENDER', 'Basim, ruk!|Usmein bijli hai!'),
 'k1': ('SAKINA', 'Babaaa... Basim khambe par|chadh raha haiii...'),
 'bb1': ('BABA', 'Haan? Kya? Zor se bolo beta...|meri naak aur kaan dono band hain!'),
 'k2': ('SAKINA', 'Mera rona...|kaam hi nahi kar raha!'),
 'q1': ('QASIM', 'Main rota hoon!|Oon... oon... buaaa!'),
 'a2': ('MAMA', 'Qasim, aansu kahan hain?|Ye kya natak hai!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a3': ('MAMA', 'Abhi?!|Chalo, main saath chalti hoon!'),
 'k3': ('SAKINA', 'Mamaaa... Baba ko kaadha chahiyeee...|unki naak band haiii...'),
 'a4': ('MAMA', 'Achha achha, rona band!|Main kaadha banati hoon!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'b2': ('BASIM', 'Bas...|thoda sa aur...'),
 'q4': ('QASIM', 'Pakad liya!'),
 'q2': ('QASIM', 'Bijli ke khambe par|kabhi nahi chadhte, dost!'),
 'b3': ('BASIM', 'Par meri patang...'),
 'z1': ('ZAHRA MISS', 'Taar toot gaya!|Sab peeche hato!'),
 'k4': ('SAKINA', 'Gill Uncleee... sab ko peeche karooo...|taar mein bijli haiii...'),
 'g1': ('OFFICER GILL', 'Arre beti, ro mat! Sab log peeche!|Koi taar ko haath nahi lagayega!'),
 'g2': ('OFFICER GILL', 'Hello, bijli daftar?|Gali ki bijli abhi band karo!'),
 'q3': ('QASIM', 'Bijli band!|Ab taar wapas apni jagah!'),
 'q5': ('QASIM', 'Ye lo, tumhari patang!'),
 'b4': ('BASIM', 'Shukriya, superhero!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'bb2': ('BABA', 'Maine dekha... ek sunehra superhero!|Ya shayad... zukaam mein sapna tha!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'k5': ('SAKINA', 'Mamaaa...|mujhe bhi kulfi chahiyeee...'),
 'a6': ('MAMA', 'Bas! Aaj se is ghar mein...|RONA MANA HAI!'),
 'b5': ('BASIM', 'Sorry sab! Agli baar|seedha badon ko bolunga!'),
 'x2': ('LATIFA', 'Arre!|Kashti beh rahi hai!'),
 'n3': ('NARR', 'Bachcho, bijli ke taar mein phansi patang|kabhi khud mat utaaro,|seedha badon ko batao!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('x1', .25), ('b1', .25), ('h1', .2)], 0.4),
 ('why',     0.2, [('k1', 0), ('bb1', .3), ('k2', 1.2), ('q1', .3), ('a2', .3)], 0.4),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a3', .2), ('k3', .4), ('a4', .4), ('jj', .4)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('b2', '@1.0'), ('q4', '@3.9'), ('q2', '@5.2'), ('b3', '@8.4'), ('z1', '@12.4'), ('k4', '@15.4'), ('g1', '@19.3'), ('g2', '@25.6'),
                   ('q3', '@33.2'), ('q5', '@38.0'), ('b4', '@39.6')], 2.6),
 ('secret',  0.4, [('a5', 0), ('kn', .4), ('bb2', .4), ('q6', .3), ('k5', .5), ('a6', .4), ('b5', .6)], 0.6),
 ('cliff',   0.4, [('x2', 0)], 1.0),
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
