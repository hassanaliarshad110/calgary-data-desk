import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "The Habit That Saved Rome" (Discourses III.9)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['italy', 'hannibal', 'twice'], n3: ['careful', 'fabius', 'patience', 'time'], n4: ['survives', 'delayer'], n5: ['scipio', 'africa', 'plan'], q1: ['verdict'], n6: ['essence', 'italy'], n7: ['careful', 'trust', 'deadline', 'slow'], q2: ['plainly'], n8: ['fabius', 'scipio', 'finish'], n9: ['many', 'better'], n10: ['people', 'season'], n11: ['today', 'least', 'move'], n12: ['fabius', 'scipio', 'below'], n13: ['awazzzz', 'season'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 2, q2: 4 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 4 }" in b and "'season'] }" in b and "III.9)" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_w.js').read())
print('built')
