"""City of Calgary open data -> snowmap.js (local metres, same origin as motion/geo).
Priority routes 4v8s-3kss (as published Dec 18, 2026) + Street Centreline 4dx8-rtm5 (City-owned built streets; alleys, pedestrian bridges and private roads left out)."""
import json,gzip,math,sys
from shapely.geometry import LineString
from shapely.ops import linemerge, unary_union
KX=111320*math.cos(math.radians(51.0447)); KY=110574
xy=lambda p:((p[0]+114.0719)*KX,(p[1]-51.0447)*KY)
def pack(ls,tol):
    m=linemerge(ls) if len(ls)>1 else ls[0]; m=list(getattr(m,'geoms',[m])); o=[]
    for l in m:
        l=l.simplify(tol); o.append([round(v) for c in l.coords for v in c])
    return o
g=json.load(gzip.open(sys.argv[1])); D={}
for f in g['features']:
    D['p'+f['properties']['priority']]=pack([LineString([xy(p) for p in l]) for l in f['geometry']['coordinates'] if len(l)>1],4)
r=json.load(gzip.open(sys.argv[2])); st=[];prov=[]
for s in r:
    p=s['p']
    if p['ownership']!='Corporate' or p['ctp_class'] in('Lanes (Alleys)','PedestrianBridge','Historic Road Allowance'): continue
    L=[LineString([xy(q) for q in l]) for l in s['l'] if len(l)>1]
    n=p['name'] or ''
    if n in('DEERFOOT','STONEY',"TSUUT'INA") and p['ctp_class']=='Skeletal Road': prov+=L
    elif n.startswith('HWY') or (n=='TRANS CANADA'): continue   # provincial highways outside the City's network
    else: st+=L
D['st']=pack(st,5); D['prov']=pack(prov,6)
open('snowmap.js','w').write('window.SNOW='+json.dumps(D,separators=(',',':'))+';')
print({k:(len(v),sum(len(l)//2 for l in v)) for k,v in D.items()})
