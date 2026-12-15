import re
b = open('base.js').read()
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['masnavi', 'nets'], n3: ['minute', 'stream'], n4: ['dead', 'stream'], n5: ['wildly', 'caught'], n6: ['verdict'], n8: ['light', 'ashamed'], n9: ['march', 'learns', 'borrows', 'complains'], n11: ['mock', 'half', 'whole'], n12: ['today', 'question'], n13: ['fish'], n14: ['torch', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert "RUMI'S VOICE" in b and "q2: 0 }" in b and "'borrows'" in b and 'slice(0, 1)' in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\n' + open('helpers_b.js').read() + '\n' + open('zhelpers.js').read() + '\n' + open('scenes_f.js').read())
print('built')
