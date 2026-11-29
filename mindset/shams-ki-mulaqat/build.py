import re
b = open('base.js').read()
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { h1: ['poet', 'stranger'], n2: ['konya', 'famous', 'teacher', 'four', 'hundred'], n3: ['shams', 'tabriz', 'wanderer', 'felt'], n4: ['inseparable', 'teaching', 'scandalized'], n5: ['drives', 'back', 'vanishes', 'good'], n6: ['love', 'longing', 'loss', 'poet'], n7: ['name', 'divan', 'shams'], q1: ['alchemist'], n8: ['take', 'gold', 'already', 'touch'], n9: ['essence', 'found', 'himself'], n10: ['change', 'book', 'one', 'person', 'teacher'], n11: ['morning', 'message', 'line', 'woke'], n12: ['shams', 'first', 'name'], n13: ['awazzzz', 'gold'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 8 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1' && false) continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "RUMI'S VOICE" in b and "q1: 8 }" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_s.js').read())
print('built')
