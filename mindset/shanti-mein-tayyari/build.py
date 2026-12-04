import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "The \'What If\' Walk" (The Prince, Ch. 14, tr. Marriott)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['peacetime', 'philopoemen', 'greek'], n3: ['fourteen', 'advantage', 'advance'], n4: ['reasons', 'walk'], n5: ['calm', 'battle'], n6: ['presentation', 'toughest', 'answer', 'now'], n7: ['rule'], n8: ['worry', 'freezes', 'preparation', 'answers'], n9: ['today', 'ten', 'three', 'answer', 'home'], n10: ['what', 'comments'], n11: ['awazzzz', 'ahead'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'ahead']" in b and "Ch. 14" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_w.js').read())
print('built')
