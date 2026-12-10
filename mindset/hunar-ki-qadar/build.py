import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Notice the Talent\" (The Prince, Ch. 21, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['rule', '21'], n3: ['ability', 'people', 'good'], n4: ['café', 'barista', 'fixes', 'nothing'], n5: ['six', 'across', 'noticed'], n6: ['essence', 'build', 'trade', 'reward', 'honour'], n7: ['flatterers', 'empty', 'exact', 'skill'], n8: ['today', 'one', 'exactly', 'well'], n9: ['underrated', 'great'], n10: ['awazzzz', 'notice'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q1: 0 }" in b and "'notice'" in b and "Ch. 21" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_h.js').read())
print('built')
