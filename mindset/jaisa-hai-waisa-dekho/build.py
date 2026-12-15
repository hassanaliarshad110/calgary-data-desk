import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"I Did Everything Right. Why Him?\" (The Prince, Ch. 15, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['three', 'never', 'best'], n3: ['promotion', 'friday'], n4: ['machiavelli', 'gap', 'fifteen'], n5: ['pictured', 'nobody', 'real'], n6: ['gap', 'price'], n7: ['wish', 'real', 'decides'], n8: ['simple', 'fight', 'never', 'sees'], n9: ['friday', 'visible', 'changed'], n10: ['skip', 'wrong', 'stop', 'clearly', 'clean'], n11: ['today', 'rule', 'good', 'three', 'hold'], n12: ['should', 'cost', 'comments'], n13: ['straight', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
old = "for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];"
assert old in b
b = b.replace(old, "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
old = "if (w[2].replace(/[^A-Za-z]/g, '') === 'Awaaz') w[2] = 'Awazzzz';"
assert old in b
b = b.replace(old, "{ if (w[2] === 'should-rule') w[2] = '\"should\" rule'; const SUB = { Awaaz: 'Awazzzz' }; const kk = w[2].replace(/[^A-Za-z]/g, ''); if (SUB[kk]) w[2] = w[2].replace(kk, SUB[kk]); }")
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_r.js').read())
print('built')
