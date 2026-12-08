import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "Perfume Nearly Killed Him" (Masnavi, Book IV, the tanner in the perfumers\' bazaar, tr. Whinfield 1898)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['tanner', 'stink'], n3: ['musk', 'kills'], n4: ['dung'], n6: ['furnace', 'wrong'], n7: ['myth', 'first'], n8: ['book', 'feed', 'tanner'], n9: ['trained', 'both'], n10: ['ten', 'stay'], n11: ['running'], n12: ['sweet', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert "RUMI'S VOICE" in b and "q1: 0 }" in b and "'dung'" in b and 'slice(0, 1)' in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('zhelpers.js').read() + '\n' + open('scenes_i.js').read())
print('built')
