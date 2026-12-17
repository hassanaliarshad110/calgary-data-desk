"""Episode 21 "Lift Mein Phanse" timeline (RETENTION STRUCTURE, Nov 18 2026 + the Nov 20 ending). Cold open at frame 0 = the mall lift
jolting to a stop between floors 3 and 2, the bulb flickering, Dadi and Basim inside (matches the Ep 20 flash) — Basim: "Lift ruk gayi! Bachao!".
Basim tries to pry the door; Dadi stops him. Outside on floor 3 of the winter-sale mall: Sakina, Mama, Baba mashing the button, Ammar mistri
runs for the control room. "Mama! Suusuu aayi hai!" + Sakina's crying act ("mujhe gale lagao") hugs Mama's attention away while Qasim slips
to the mall washroom. Susuman flies into the shaft and lifts the cabin from below; ESCALATION: the brake slips and the cabin drops (slow-mo),
too heavy — Dadi has Basim press the yellow ALARM bell, Ammar hears it and locks the emergency brake, Susuman pushes the cabin up to floor 3,
Ammar opens the doors with the key. Daniel & Amara on the mall's big screen. No narrator before the flush; the narrator speaks only at the
flush and in the closing lesson. Mama (never Ammi)."""
import json, wave
LINES = {
 'bs': ('BASIM', 'Lift ruk gayi!|Bachao!'),
 'dd1': ('DADI', 'Haaye! Ye to do manzilon ke|beech mein atak gayi!'),
 'b1': ('BASIM', 'Main darwaza|khol deta hoon!'),
 'dd2': ('DADI', 'Nahi Basim!|Darwaze ko haath mat lagao!'),
 'k0': ('SAKINA', 'Mama! Dadi aur Basim|lift mein phans gaye!'),
 'a1': ('MAMA', 'Haaye! Lift to|beech mein ruk gayi hai!'),
 'bb1': ('BABA', 'Main button|dabata hoon!'),
 'bb2': ('BABA', 'Arre! Ye to|chal hi nahi raha!'),
 'am1': ('AMMAR', 'Bijli ka jhatka laga hai!|Main control room jaata hoon!'),
 'b2': ('BASIM', 'Andar to|andhera ho gaya!'),
 'qs': ('QASIM', 'Mama! Suusuu aayi hai!'),
 'pf': ('MAMA', 'Phir se?! Abhi to gaye the!'),
 'a2': ('MAMA', 'Abhi nahi Qasim!|Sab yahin ruko!'),
 'k1': ('SAKINA', 'Mamaaa... mujhe bahut dar|lag raha haiii... gale lagaooo...'),
 'a4': ('MAMA', 'Achha achha, ro mat!|Idhar aao!'),
 'jj': ('SAKINA', 'Jaa jaldi!'),
 'n2': ('NARR', 'Sirf Sakina jaanti hai...|har flush ke saath Qasim ban jata hai...'),
 'qp': ('QASIM', 'SUUU-SUUU-MAN!'),
 'q1': ('QASIM', 'Dadi, Basim!|Main aa raha hoon!'),
 'q2': ('QASIM', 'Ek... do... teen...|UTHAO!'),
 'b3': ('BASIM', 'Lift upar|ja rahi hai!'),
 'dd3': ('DADI', 'Haaye!|Neeche gir rahi hai!'),
 'q3': ('QASIM', 'Uff!|Bahut bhaari hai!'),
 'dd4': ('DADI', 'Basim!|Wo peeli ghanti dabao!'),
 'am2': ('AMMAR', 'Ghanti baji!|Emergency brake lagata hoon!'),
 'q4': ('QASIM', 'Ab upar chalo!'),
 'am3': ('AMMAR', 'Darwaza main kholta hoon!|Aaram se bahar aao.'),
 'am4': ('AMMAR', 'Lift mein phanso to ghanti dabao, ghabrao mat...|aur darwaza khud kabhi mat kholo!'),
 'dn': ('DANIEL', 'Mall ki lift mein phir dikha...|chhota sunehra hero!'),
 'ar': ('AMARA', 'Aakhir kaun hai|ye chhota hero?'),
 'a5': ('MAMA', 'Qasim!|Kahan the tum?'),
 'kn': ('QASIM', 'Kuch nahi Mama!'),
 'dd5': ('DADI', 'Ek chhota sa sunehra hero tha...|bilkul hamare Qasim jitna!'),
 'k2': ('SAKINA', 'Dadi, lift mein andhera tha na...|sab sapna laga hoga!'),
 'q6': ('QASIM', 'Achha?|Mujhe to suusuu aayi thi!'),
 'k3': ('SAKINA', 'Mera page!|Pakdo!'),
 'n3': ('NARR', 'Bachcho, lift mein phanso|to ghanti dabao,|aur ghabrao mat!~Video achhi lagi to|LIKE aur SUBSCRIBE karo!'),
}
# (scene, pre, [(line, gap_before | '@local_start')], post)
PLAN = [
 ('cold',    0.0, [('bs', .25), ('dd1', .3), ('b1', .35), ('dd2', .2)], 0.5),
 ('why',     0.1, [('k0', 0), ('a1', .3), ('bb1', .3), ('bb2', 1.6), ('am1', .4), ('b2', .5)], 0.6),
 ('gag',     0.2, [('qs', 0), ('pf', .2), ('a2', .2), ('k1', .5), ('a4', .4), ('jj', .5)], 1.1),
 ('power',   0.6, [('n2', 0), ('qp', .8)], 1.2),
 ('rescue',  0.0, [('q1', '@1.2'), ('q2', '@3.9'), ('b3', '@6.5'), ('dd3', '@9.5'), ('q3', '@12.3'), ('dd4', '@14.0'), ('am2', '@18.5'),
                   ('q4', '@22.3'), ('am3', '@27.4'), ('am4', '@32.8'), ('dn', '@39.3'), ('ar', '@42.9')], 1.0),
 ('secret',  0.4, [('a5', 0), ('kn', .4), ('dd5', .4), ('k2', .3), ('q6', .4)], 0.6),
 ('cliff',   0.5, [('k3', 0)], 1.8),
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
