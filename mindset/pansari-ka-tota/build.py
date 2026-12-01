import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "The Parrot That Judged a Stranger" (Masnavi, Book I, the greengrocer and the parrot, tr. Nicholson)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['rumi', 'parrot', 'shop'], n3: ['spills', 'rose', 'oil', 'strikes', 'bald', 'silent'], n4: ['three', 'regrets', 'everything'], n5: ['bald', 'dervish', 'screeches'], n6: ['parrot', 'why'], n7: ['take', 'stupid', 'hurt', 'own', 'story'], n8: ['quiet', 'angry', 'usually'], n9: ['same', 'different'], n10: ['morning', 'label', 'fact'], n11: ['first', 'wrong', 'comments'], n12: ['awazzzz', 'twice'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
assert "RUMI'S VOICE" in b and "q1: 0, q2: 0" in b and "'twice']" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('parrot_lib.js').read() + '\n' + open('scenes_p.js').read())
print('built')
