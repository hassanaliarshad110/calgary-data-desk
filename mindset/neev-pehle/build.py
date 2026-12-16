import re
b = open('base.js').read()
b = re.sub(r"^// ===== Awazzzz Mindset — .*?\n", "// ===== Awazzzz Mindset — \"Rising Fast Is Easy. Staying Up Is the Hard Part.\" (The Prince, Ch. 7, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D\n", b, count=1)
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['seven', 'two'], n3: ['sforza', 'duke', 'milan', 'own'], n4: ['cost', 'kept', 'little'], n5: ['borgia', 'father', 'pope'], n6: ['ended', 'lost', 'hard', 'late'], n7: ['luck'], n8: ['fly', 'underneath'], n9: ['viral', 'overnight', 'second'], n10: ['never', 'refuse', 'ready', 'once', 'foundations'], n11: ['late', 'hold', 'cost'], n12: ['today', 'fast', 'brick', 'skill', 'habit', 'trusts'], n13: ['before', 'ready', 'comments'], n14: ['build', 'awazzzz'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
old = "for (const id in LINES) { if (!act(id, 0.05) || id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];"
assert old in b
b = b.replace(old, "for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];")
old = "if (w[2].replace(/[^A-Za-z]/g, '') === 'Awaaz') w[2] = 'Awazzzz';"
assert old in b
b = b.replace(old, "{ const SUB = { Awaaz: 'Awazzzz' }; const kk = w[2].replace(/[^A-Za-z]/g, ''); if (SUB[kk]) w[2] = w[2].replace(kk, SUB[kk]); }")
open('mindset.js', 'w').write(b + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('helpers_m.js').read() + '\n' + open('scenes_f.js').read())
print('built')
