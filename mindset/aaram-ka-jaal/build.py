import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "Waiting to Be Called Back" (The Prince, Ch. 24, tr. Marriott)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { h1: ['back', 'good'], n2: ['1499', 'flees'], n3: ['months', 'swiss', 'back'], n4: ['fight', 'disguise', 'prisoner'], n5: ['machiavelli', 'luck'], n6: ['calm', 'change', 'ran', 'called'], n7: ['starting', 'coach'], n8: ['last', 'resort', 'hold', 'hired'], n9: ['backup', 'terrible'], n10: ['spot', 'client', 'chance', 'nobody', 'today'], n11: ['spot', 'done'], n12: ['yourself', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1' && GT < 2.1) continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'hired'" in b and "Ch. 24" in b and "GT < 2.1" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_m.js').read())
print('built')
