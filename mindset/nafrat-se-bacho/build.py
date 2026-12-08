import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Why Nobody Takes Your 'No' Seriously\" (The Prince, Ch. 19, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['captain', 'six', 'groans', 'seven', 'skip'], n3: ['nobody', 'listens', 'bends'], n4: ['machiavelli', 'trap', '19'], n5: ['contempt', 'hate', 'word'], n6: ['fix', 'decisions', 'stick'], n7: ['fool', 'round', 'groan', 'everyone'], n8: ['hated', 'firm', 'listen', 'once', 'facts', 'groans'], n9: ['today', 'call', 'once', 'kindly', 'hold'], n10: ['word', 'bend'], n11: ['awazzzz', 'morning'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'kindly'" in b and "Ch. 19" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_n.js').read())
print('built')
