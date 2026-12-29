"""Episode 26 "Cooker Ki Seeti" timeline (RETENTION STRUCTURE + the Nov 20 ending). Cold open at frame 0 = the rasoi: the pressure cooker on the
stove whistles non-stop, steam jets out, the lid bulges, Sakina at the door: "Mama! Cooker phatne wala hai!" (matches the Ep 25 flash). Mama is at
the gate chatting with Latifa; Dadi reaches for the hot cooker with bare hands ("Dadi, ruko! Garam hai!"). Gag + Sakina's tears get Dadi OUT of the
rasoi (kind use, wink). Susuman turns the gas off but the pressure keeps climbing; ESCALATION: the seeti blasts off and a steam jet roars at the
doorway where Dadi and Sakina peek in - CAPE KI DHAAL (slow-mo), then a cool gust; the needle drops. Mama: "Gas kisne band ki?!", Latifa's tip,
Daniel & Amara's rasoi-safety report on TV, Dadi saw "a golden child" - Mama: "Aapka chashma kahan hai?". Narrator only at the flush and in the
closing lesson. Mama (never Ammi). Cliffhanger flash of Ep 27 (Basim at the bhaalu enclosure)."""
import json, wave
LINES = {
 'ck': ('SAKINA', 'Mama! Cooker|phatne wala hai!'),
 'q0': ('QASIM', 'Baaji! Seeti|ruk hi nahi rahi!'),
 'lf1': ('LATIFA', 'Arre, ye seeti|kab se baj rahi hai?'),
 'a1': ('MAMA', 'Haaye! Mera cooker!|Main to bhool hi gayi!'),
 'dd1': ('DADI', 'Main seeti|utaar deti hoon...'),
 'k0': ('SAKINA', 'Dadi, ruko!|Garam hai!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Sab rasoi se bahar!|Main kapda laati hoon!'),
 'k1': ('SAKINA', 'Dadiii... mujhe|darr lag raha haiii...'),
 'dd2': ('DADI', 'Aa ja meri bachchi,|bahar chalte hain!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Pehle|gas band!'),
 'k2': ('SAKINA', 'Dadi,|peeche hato!'),
 'q2': ('QASIM', 'Cape ki dhaal!'),
 'q3': ('QASIM', 'Ab ise|thanda hone do!'),
 'a3': ('MAMA', 'Gas kisne|band ki?!'),
 'lf2': ('LATIFA', 'Cooker ko thanda|hone do, phir kholna!'),
 'dn': ('DANIEL', 'Rasoi safety! Garam cooker|ko kabhi haath mat lagao!'),
 'am': ('AMARA', 'Aur seeti na ruke,|to bado ko bulao!'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'dd3': ('DADI', 'Ek sunehra bachcha|khidki se uda tha!'),
 'a6': ('MAMA', 'Sunehra bachcha?|Aapka chashma kahan hai?'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'zm': ('ZAHRA MISS', 'Basim!|Jangla mat phaando!'),
 'n3': ('NARR', 'Bachcho, rasoi mein garam cheezon se|door raho, bado ko bulao!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('ck', .25), ('q0', .25)], 0.35),
 ('why',     0.1, [('lf1', 0), ('a1', .3), ('dd1', .8), ('k0', .2)], 1.0),
 ('gag',     0.3, [('qs', 0), ('pf', .2), ('a2', .3), ('k1', .7), ('dd2', .3), ('jj', 1.2)], 1.0),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@1.3'), ('k2', '@11.6'), ('q2', '@16.2'), ('q3', '@21.5')], 3.0),
 ('after',   0.5, [('a3', 0), ('lf2', .35), ('dn', .9), ('am', .3)], 1.1),
 ('secret',  0.3, [('a5', 0), ('kn', .3), ('dd3', .45), ('a6', .35), ('q6', .45)], 1.9),
 ('cliff',   0.4, [('zm', 0)], 1.1),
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
