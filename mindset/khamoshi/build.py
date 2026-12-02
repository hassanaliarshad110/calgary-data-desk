import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "Four Men, One Rule: Silence" (Masnavi, Book II, the four men at prayer, tr. Nicholson; Divan Ode I)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['rumi', 'masnavi', 'talking'], n3: ['caller', 'forgets', 'time'], n4: ['snaps'], n5: ['scolds', 'fourth', 'loud'], n6: ['four', 'broken'], n7: ['slipped', 'fault', 'astray'], n8: ['typo', 'three', 'nobody'], n9: ['weakness', 'pile', 'silence'], n10: ['count', 'ten', 'own', 'privately'], n11: ['honest', 'number'], n12: ['awazzzz', 'silence'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0, q3: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
assert "RUMI'S VOICE" in b and "q3: 0" in b and "'privately']" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('scenes_k.js').read())
print('built')
