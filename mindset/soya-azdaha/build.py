import re
b = open('base.js').read()
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { h1: ['dead', 'cold'], n2: ['masnavi', 'frozen'], n3: ['baghdad', 'idlers'], n4: ['sun', 'wakes', 'price'], n5: ['lust', 'hungry'], n6: ['willpower', 'circumstance', 'small', 'quiet'], n7: ['sun', 'bonus', 'title', 'win'], n8: ['cold', 'name', 'rule'], n9: ['snake', 'word'], n10: ['warm', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert "RUMI'S VOICE" in b and "q2: 0 }" in b and "'idlers'" in b and 'slice(0, 1)' in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\n' + open('helpers_b.js').read() + '\n' + open('zhelpers.js').read() + '\n' + open('scenes_s.js').read())
print('built')
