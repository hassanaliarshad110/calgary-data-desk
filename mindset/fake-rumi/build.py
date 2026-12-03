import re
b = open('base.js').read()
b = b.replace('// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25)', '// ===== Awazzzz Mindset — "That Rumi Quote Might Not Be Rumi" (Masnavi, Book II, vv. 2929 + 2933, tr. Nicholson 1926)')
b = re.sub(r"const KEY = \{.*?\};", "const KEY = { n2: ['persian', 'best'], n3: ['fakes', 'confirm'], n4: ['cover', 'admitted', 'weren'], n5: ['masnavi', 'second'], n6: ['way', 'quotes', 'worthless'], n7: ['fake', 'made', 'real'], n8: ['swing', 'later'], n9: ['real', 'translations', 'check'], n10: ['today', 'book', 'post'], n11: ['fooled', 'comments'], n12: ['awazzzz', 'real'] };", b, flags=re.S)
b = re.sub(r"const NOCAP = \{.*?\};", "const NOCAP = { q1: 0, q2: 0 };", b)
b = b.replace("const s = \"MACHIAVELLI'S RULES\";", "const s = \"RUMI'S VOICE\";")
assert "RUMI'S VOICE" in b and "q1: 0, q2: 0" in b and "'translations'" in b
open('mindset.js', 'w').write(b + '\n' + open('rumi_lib.js').read() + '\nconst DRAW = {};\n' + open('helpers_b.js').read() + '\n' + open('dawn_lib.js').read() + '\n' + open('scenes_f.js').read())
print('built')
