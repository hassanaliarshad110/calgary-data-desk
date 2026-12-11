import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Bold Promise or Patient Plan?\" (Discourses I.53, tr. Thomson) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['hannibal', 'italy'], n3: ['fabius', 'mocks', 'delayer'], n4: ['varro', 'finish'], n5: ['consul', 'cannae', 'worst'], n6: ['pattern', 'discourses'], n7: ['bold', 'patience', 'saves'], n8: ['fluent', 'double', 'loud', 'quiet', 'cost'], n9: ['twist', 'burns'], n10: ['amazing', 'cost', 'nobody'], n11: ['promise', 'below'], n12: ['awazzzz', 'shine'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'shine'" in b and "I.53" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_j.js').read())
print('built')
