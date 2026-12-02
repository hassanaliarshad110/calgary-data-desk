import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "The Lion With No Tail" (Masnavi, Book I, the man of Qazwin and the lion tattoo, tr. Nicholson)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['rumi', 'masnavi', 'qazwin', 'lion'], n3: ['needle', 'groans', 'tail'], n4: ['ear', 'belly'], n5: ['teeth', 'needle'], n6: ['never', 'quit', 'piece', 'lion'], n7: ['goals', 'die', 'skip'], n8: ['ten', 'hard', 'awkward', 'tail'], n9: ['rumi'], n10: ['enduring', 'worst'], n10b: ['sting', 'failure', 'lion', 'drawn'], n11: ['today', 'first', 'ten'], n12: ['tail', 'comments'], n13: ['awazzzz', 'lion'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
assert "RUMI'S VOICE" in b and "q1: 0, q2: 0" in b and "'drawn']" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('parrot_lib.js').read() + '\n' + open('scenes_d.js').read())
print('built')
