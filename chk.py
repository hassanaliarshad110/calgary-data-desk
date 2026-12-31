import sys,json,collections,re
src=open('eps.py').read();g={};ENV=json.load(open('env.json'))
exec(src[src.index("def W(n,s,nd"):src.index("SPK=")],g)
ep,d=sys.argv[1:3]; c=collections.Counter(re.split(r'[_/]',l.strip())[-2] for l in open(d+'/list.txt'))
def D(L,post,mn):
    t=0
    for x in L: t=(x[2] if len(x)>2 else t+x[1])+len(ENV[x[0]]['o'])/24
    return round(max(t+post,mn)*24)
bad=[(n,c.get(n),D(L,post,mn)) for n,s,nd,L,post,mn in g['EPS'][ep] if c.get(n,0)!=D(L,post,mn)]
print(ep,d,sum(c.values()),'frames; mismatches:',bad)
