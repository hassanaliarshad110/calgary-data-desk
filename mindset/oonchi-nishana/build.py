import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Aim Higher Than the Target\" (The Prince, Ch. 6, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['great', 'higher'], n3: ['archer', 'beyond'], n4: ['drop', 'short'], n6: ['fantasy', 'real', 'target'], n7: ['essence', 'greats', 'trace'], n8: ['two', 'levels', 'prepare', 'decide'], n9: ['title', 'theirs'], n10: ['limits', 'high', 'clouds'], n11: ['one', 'excellent', 'there'], n12: ['whose', 'below'], n13: ['awazzzz', 'higher'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q1: 0 }" in b and "'clouds'" in b and "Ch. 6" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_o.js').read())
print('built')
