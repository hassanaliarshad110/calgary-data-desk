import re
b = open('base.js').read()
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['bear', 'dragon'], n3: ['grateful', 'side'], n4: ['passer', 'jealous'], n5: ['flies', 'back'], n6: ['stone', 'strikes'], n7: ['defend', 'reply'], n8: ['opposite', 'snake', 'beats'], n9: ['stranger', 'saved', 'friend', 'crushed'], n10: ['question', 'fix', 'ear'], n11: ['bear'], n12: ['flies', 'stone', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert "RUMI'S VOICE" in b and "q1: 0 }" in b and "'dragon'" in b and 'slice(0, 1)' in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('zhelpers.js').read() + '\n' + open('scenes_b.js').read())
print('built')
