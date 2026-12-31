import sys
ep=sys.argv[1]; src=open('post.py').read(); src=src[:src.index("# ------")]
sys.argv=['x',ep,'0']; exec(src)
print(ep,' '.join(f'{k}@{int(v[0]//60)}:{int(v[0]%60):02d}' for k,v in TL.items()),TOT)
