import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "What Will People Say?" (Masnavi Book II vs The Prince, Ch. 18)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['masnavi', 'donkey', 'feast'], n3: ['gone', 'whose'], q1: ['excuse'], n4: ['fear', 'crowd', 'own'], q2: ['mind'], n6: ['coldly', 'forgiven', 'dont', 'results'], n7: ['smirk', 'work', 'how'], n8: ['heart', 'essence', 'first', 'test', 'yours'], n9: ['results', 'yours'], n10: ['today', 'dropped', 'step', 'anyone'], n11: ['voice', 'below'], n12: ['awazzzz', 'song'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 4, q2: 5 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = 'MIND vs HEART';")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 5 }" in b and "MIND vs HEART" in b and "'song']" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_l.js').read())
print('built')
