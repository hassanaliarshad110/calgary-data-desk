import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "The Coffee Round" (The Prince, Ch. 16, tr. Marriott)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { h1: ['respected'], n2: ['machiavelli', 'sixteen'], n3: ['favourite', 'never'], n4: ['borrows', 'treating'], n5: ['generosity', 'liberality'], n6: ['seen', 'dry'], n7: ['generous', 'help'], n8: ['stingy', 'complaints', 'hatred'], n9: ['giving', 'reputation'], n10: ['today', 'year', 'swap', 'keep'], n11: ['keep'], n12: ['awazzzz', 'lasts'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1' && GT < 2.1) continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'lasts']" in b and "Ch. 16" in b and "GT < 2.1" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_c.js').read())
print('built')
