import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "I Died as a Mineral" (Masnavi, Book III, Story XVII, the Vakil of Bokhara, tr. Whinfield 1898)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['rumi', 'masnavi', 'third'], n3: ['plant', 'animal', 'human'], n3b: ['rise', 'ending'], n4: ['biology', 'soul', 'growing'], n6: ['maths', 'engineer'], n7: ['steward', 'ten', 'years'], n8: ['furious', 'back', 'forgiven'], n9: ['next', 'road', 'avoiding'], n10: ['today', 'label', 'cross', 'becoming'], n11: ['hardest', 'comments'], n12: ['awazzzz', 'rising'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
assert "RUMI'S VOICE" in b and "q1: 0, q2: 0" in b and "'avoiding']" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('dawn_lib.js').read() + '\n' + open('scenes_m.js').read())
print('built')
