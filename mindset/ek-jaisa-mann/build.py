import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Same Mind, Win or Lose\" (Discourses, Bk III, Ch. 31, tr. Thomson) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['machiavelli', 'two'], n3: ['cannae', 'hannibal', 'crushed', 'peace', 'old', 'fights'], n4: ['venice', '1509', 'luck', 'talent', 'half', 'four', 'begging'], n5: ['harder', 'stood', 'camillus'], n6: ['lesson'], n7: ['twist', 'fall', 'win', 'credit', 'never'], n8: ['striker', 'twice', 'skips', 'penalty', 'quit'], n9: ['fix', 'calm', 'hard', 'ready'], n10: ['today', 'score', 'usual', 'work', 'first'], n11: ['score', 'mood'], n12: ['awazzzz', 'same', 'morning'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];", "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
assert 'slice(0, 1)' in b and "q2: 0 }" in b and "'mood'" in b and "Ch. 31" in b
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_e.js').read())
print('built')
