"""Assemble scene.js: src_a.js + the zoo and ring-road scenes from their own scene.js (wide cut) + src_b.js. python3 build.py [durs.json]"""
import json, sys, re, os
here=os.path.dirname(os.path.abspath(__file__)); P=os.path.dirname(here)
def mod(name, path, start, end, pre, ret, subs):
    s=open(path).read(); a=s.index(start); b=s.index(end); body=s[a:b]
    for x,y in subs:
        assert x in body,(name,x); body=body.replace(x,y)
    return f"// ===== from {os.path.relpath(path,P)} (cut=wide) =====\nconst {name} = (() => {{ const WIDE = true, THUMB = false, PR = {{}}; {pre}\n{body}\nreturn {ret}; }})();\n"
zoo=mod('ZOOCH',f'{P}/2026-12-05-FLAGSHIP/scene.js','// ---------- palette and places','const TRANS = {',
 "const L = { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }; const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };",
 '{ D, isleMap, above, ISLE_P, north, mapNote, src }',
 [('FROM THE DOMINION GOVERNMENT','FROM THE FEDERAL GOVERNMENT'),("'IN HOURS'","'IN ABOUT 10 HOURS'"),('1 HIPPO ROAMED THE BUILDING','LOBI THE HIPPO ROAMED THE BUILDING'),
  ("    chip(c, 'A PARK', WIDE ? 120 : 330, ease(t, .1, .45, 'outBack'), { bg: GRASSHI, color: NAVY });\n",''),
  ("M.text(c, '×' + swept, WIDE ? W - 200 : W - 200, WIDE ? 150 : 1450, { size: WIDE ? 130 : 140,","M.text(c, '×' + swept, CX + 360, 190, { size: 120,"),
  ("x0 = WIDE ? 120 : 40, x1 = WIDE ? 1800 : 1000, sx","x0 = -40, x1 = 1960, sx"),
  ("WIDE ? H - 78 : 1545","H - 40"),
  ("ISLE_C[1] + 320]","ISLE_C[1] + (o.lblY || 320)]"),("bg: 'rgba(7,13,24,.85)', color: '#ffe9b8'","bg: '#081428', color: '#ffe9b8'"),
  ("{ s: 'CALGARY', y: WIDE ? 110 : 120, size: WIDE ? 96 : 92 }, { s: 'ZOOLOGICAL SOCIETY', y: WIDE ? 220 : 230, size: WIDE ? 78 : 70, col: '#2f5d3a' }","{ s: 'THE ANIMAL PARK BECAME', y: 90, size: 60, col: '#3b4656' }, { s: 'THE CALGARY ZOO', y: 190, size: 108, col: '#2f5d3a' }"),
  ("{ s: 'founded 1929', y: WIDE ? 340 : 370, size: WIDE ? 56 : 58, w: 700, col: '#3b4656' }","{ s: '1929', y: 335, size: 70, w: 800, col: '#8a5a00' }"),
  ("    chip(c, 'THE CALGARY ZOO', WIDE ? 760 : 1150, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });\n",''),
  ("'Sources: Wilder Institute/Calgary Zoological Society financial statements · Calgary Heritage Initiative'","'Source: Calgary Heritage Initiative'")])
ring=mod('RINGCH',f'{P}/2026-12-13-FLAGSHIP/scene.js','// ---------- palette and places','const TRANS = {',
 "const L = { hookY: 120, hook: 116, stampY: 170, chip: 44, src: [48, H - 40], fov: 46, big: 120 };",
 '{ D, map, above, CITY, CITYH, north, mapCredit, all }',
 [("stamp(c, 'THE GAP', t, .3, CX, L.stampY, WIDE ? 100 : 120, RED)","stamp(c, 'STILL TO BUILD', t, .3, CX, L.stampY, 100, RED); chip(c, 'WEST + SOUTHWEST', L.stampY + 95, ease(t, .9, 1.25), { bg: '#ffffff', color: NAVY })"),("'THE ROUTE CROSSED'","'THE SOUTHWEST ROUTE CROSSED'"),
  ("M.source(c, base, L.src[0], L.src[1] - (extra ? (WIDE ? 34 : 56) : 0), { size: 19, maxW: WIDE ? 1500 : 860 }); if (extra) src(c, extra); }","M.source(c, (extra ? extra + ' · ' : '') + base, L.src[0], L.src[1], { size: 19, maxW: 1780 }); }"),
  ("WIDE ? H - 120 : 1330, { size: 28","880, { size: 28"),("WIDE ? H - 120 : 1330, { size: 26","880, { size: 26")])
b=open(f'{here}/src_b.js').read()
b=b.replace('/*LINES*/[]',json.dumps(json.load(open(f'{here}/lines.json'))['v'],ensure_ascii=False))
if os.path.exists(f'{here}/durs.json'):
    d=json.load(open(f'{here}/durs.json')); b=b.replace('/*DURS*/',json.dumps(d)+' || ')
open(f'{here}/scene.js','w').write(open(f'{here}/src_a.js').read()+zoo+ring+b)
print('ok')
