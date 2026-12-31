"""Episode 27 "Chidiya Ghar Ka Jangla" timeline (RETENTION STRUCTURE + the Nov 20 ending; the LAST Season 1 episode made with this kit).
Cold open at frame 0 = the school trip at the chidiya ghar: Basim's red cap is caught on a bush in the bhaalu's khai, Basim already has a leg over the
railing, the bhaalu lumbers over - Zahra Miss: "Basim! Jangla mat phaando!" (matches the Ep 26 flash). Baba pulls him back, Dharmender runs for the
zoo staff, Mama video-calls Baba. Gag into Baba's phone + Sakina's tears on Zahra Miss get Qasim to the zoo washroom. Rescue: Basim is back over the
railing on the narrow ledge with a stick; Susuman calms the bhaalu; ESCALATION: the ledge crumbles and Basim falls into the khai (slow-mo cutaway
catch); the bhaalu ends up wearing the cap - "Bhaalu bhai, topi wapas karo!". Zahra Miss's lesson, Basim's sorry, Dharmender's tip; secret beat on
Mama's video call. Narrator only at the flush and in the closing lesson. Mama (never Ammi). Cliffhanger flash of Ep 28 (the Season 1 finale, made in
3D): the evening mela, a camera drone diving at Mama - "AGLE EPISODE MEIN... MAMA KO PATA CHAL JAYEGA!"."""
import json, wave
LINES = {
 'zm': ('ZAHRA MISS', 'Basim!|Jangla mat phaando!'),
 'b1': ('BASIM', 'Meri topi!|Bhaalu le jayega!'),
 'bb1': ('BABA', 'Basim! Topi se zyada|zaroori tum ho!'),
 'dh1': ('DHARMENDER', 'Main chidiya ghar wale|chacha ko bulata hoon!'),
 'a1': ('MAMA', 'Sab theek hai na?|Bachche kahan hain?'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'zm2': ('ZAHRA MISS', 'Line mein raho!|Koi akela nahi jayega!'),
 'k1': ('SAKINA', 'Misss... Qasim ko|suusuu aayi haiii...'),
 'zm3': ('ZAHRA MISS', 'Achha achha!|Washroom saamne hai, jaldi!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'k2': ('SAKINA', 'Baba, dekho! Basim|phir jangle ke paar!'),
 'q1': ('QASIM', 'Basim, ruko!|Hilna mat!'),
 'b2': ('BASIM', 'Bachao!|Kinara toot raha hai!'),
 'q2': ('QASIM', 'Pakad liya!'),
 'q3': ('QASIM', 'Bhaalu bhai,|topi wapas karo!'),
 'bb2': ('BABA', 'Basim! Tum theek ho?|Ye sunehra hero kaun tha?!'),
 'zm4': ('ZAHRA MISS', 'Jangla jaanwaron ke ghar ki hadd hai,|uske paar kabhi mat jaana!'),
 'b4': ('BASIM', 'Sorry Miss!|Ab kabhi nahi!'),
 'dh2': ('DHARMENDER', 'Kuch gir jaaye to chidiya ghar|walon ko bolo, khud mat jao!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'b3': ('BASIM', 'Ek sunehre superhero ne|mujhe bachaya!'),
 'bb3': ('BABA', 'Sunehra superhero?|Tumhe dhoop lag gayi hai!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'sk1': ('SAKINA', 'Mama!|Upar dekho!'),
 'n3': ('NARR', 'Bachcho, chidiya ghar mein jangle ke|paar kabhi mat jao!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('zm', .25), ('b1', .2)], 0.3),
 ('why',     0.1, [('bb1', 0), ('dh1', .3), ('a1', .6)], 0.8),
 ('gag',     0.3, [('qs', 0), ('pf', .2), ('zm2', .3), ('k1', .5), ('zm3', .3), ('jj', .9)], 0.9),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('k2', '@0.2'), ('q1', '@3.4'), ('b2', '@10.2'), ('q2', '@15.4'), ('q3', '@19.6')], 3.5),
 ('after',   0.5, [('bb2', 0), ('zm4', .4), ('b4', .3), ('dh2', .5)], 1.0),
 ('secret',  0.3, [('a5', 0), ('kn', .3), ('b3', .45), ('bb3', .35), ('q6', .45)], 1.9),
 ('cliff',   0.4, [('sk1', 0)], 2.1),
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
