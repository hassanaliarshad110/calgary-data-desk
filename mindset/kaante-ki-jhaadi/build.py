import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "Every Tomorrow Waters the Thornbush" (Masnavi, Book II, the man who let his thornbush grow, tr. Nicholson 1926)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['thornbush', 'middle'], n3: ['bleed', 'tear', 'governor', 'dig'], n5: ['tomorrow', 'stronger'], n6: ['race', 'younger', 'older'], n7: ['email', 'two', 'apology', 'knot'], n8: ['habit', 'thornbush', 'foot'], n9: ['nothing', 'waters'], n10: ['lunch', 'reply', 'form', 'call'], n11: ['oldest', 'tug'], n12: ['awazzzz', 'today'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert "RUMI'S VOICE" in b and "q1: 0, q2: 0" in b and "'apology'" in b and 'slice(0, 1)' in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('dawn_lib.js').read() + '\n' + open('scenes_t.js').read())
print('built')
