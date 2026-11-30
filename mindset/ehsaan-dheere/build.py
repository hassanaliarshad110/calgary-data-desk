import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "Bad News: All at Once, or Bit by Bit?" (The Prince, Ch. 8)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['three', 'week'], n3: ['waiting', 'next'], n4: ['every', 'day', 'face'], n5: ['rebuilds', 'win', 'praise', 'every'], q1: ['machiavelli', 'five'], n6: ['essence', 'drag', 'knife'], n7: ['uncomfortable', 'crime'], q2: ['judged'], n8: ['timing', 'never', 'once', 'often'], n9: ['today', 'hardest', 'block', 'phone'], n10: ['rewards', 'walk', 'coffee', 'call'], n11: ['which', 'below'], n12: ['awazzzz', 'once'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 7, q2: 3 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 3 }" in b and "'often']" in b and "Ch. 8)" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_c.js').read())
print('built')
