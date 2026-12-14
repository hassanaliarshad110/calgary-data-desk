import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"The Fortress That Could Not Save Her\" (The Prince, Ch. 20, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['murdered', 'fortress', 'milan'], n3: ['eleven', 'cesare', 'borgia', 'gives', 'falls'], n4: ['same', 'enemy', 'foreigners'], n5: ['verdict'], n6: ['rule'], n7: ['hate', 'outside', 'sooner'], n8: ['cancel', 'resentful'], n9: ['rival', 'fortress', 'borgia'], n10: ['twist', 'problem', 'trusts', 'hated'], n11: ['morning', 'easier', 'one'], n12: ['company', 'leaving', 'below'], n13: ['awazzzz', 'defend'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
b = b.replace("if (w[2].replace(/[^A-Za-z]/g, '') === 'Awaaz') w[2] = 'Awazzzz';", "{ const SUB = { Awaaz: 'Awazzzz', Forlee: 'Forlì', Katerina: 'Caterina', Chezaray: 'Cesare', Borja: 'Borgia' }; const kk = w[2].replace(/[^A-Za-z]/g, ''); if (SUB[kk]) w[2] = w[2].replace(kk, SUB[kk]); }")
assert 'SUB = ' in b
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'resentful'" in b and "Ch. 20" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_q.js').read())
print('built')
