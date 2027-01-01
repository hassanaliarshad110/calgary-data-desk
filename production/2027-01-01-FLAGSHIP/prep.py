import json, math, collections, ast
o_lat,o_lon=51.0447,-114.0719; kx=111320*math.cos(math.radians(o_lat)); ky=110574
X=lambda p:(round((p[0]-o_lon)*kx,1),round((p[1]-o_lat)*ky,1))
geo=json.load(open('/home/claude/studio/motion/geo/calgary_base.json'))
BL=[i for i in geo['communities']['items'] if i['name']=='BELTLINE'][0]['polys']
def inside(r,x,y):
    c=False
    for i in range(len(r)):
        xi,yi=r[i]; xj,yj=r[i-1]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi)+xi: c=not c
    return c
def inBL(x,y): return any(inside(p[0],x,y) for p in BL)
def simp(pts,tol=1.0):
    if len(pts)<3: return pts
    out=[pts[0]]
    for p in pts[1:]:
        if math.hypot(p[0]-out[-1][0],p[1]-out[-1][1])>=tol: out.append(p)
    return out
# parcels -> lots
P=[]
for o in (0,10000,20000): P+=json.load(open(f'parcels_{o}.json'))
lots={}
for p in P:
    mp=p.get('multipolygon')
    if not mp: continue
    if isinstance(mp,str): mp=ast.literal_eval(mp)
    key=json.dumps(mp['coordinates'])
    L=lots.setdefault(key,{'coords':mp['coordinates'],'years':[],'n':0,'addr':p.get('address')})
    L['n']+=1
    if p.get('year_of_construction'): L['years'].append(int(float(p['year_of_construction'])))
PARC=[]
for L in lots.values():
    if not L['years']: continue
    y=min(L['years'])
    for poly in L['coords']:
        ring=simp([X(q) for q in poly[0]])
        if len(ring)>=3: PARC.append([y]+[c for q in ring for c in q])
print('parcels',len(PARC))
def pyear(x,y):
    for pr in PARC:
        r=[(pr[i],pr[i+1]) for i in range(1,len(pr),2)]
        if inside(r,x,y): return pr[0]
    return None
# buildings
BLD=[]; stat=collections.Counter()
for b in geo['buildings_downtown']['items']:
    fp=b['fp']; cx=sum(p[0] for p in fp)/len(fp); cy=sum(p[1] for p in fp)/len(fp)
    if not inBL(cx,cy): continue
    y=pyear(cx,cy)
    if y is None:
        # try vertices
        for p in fp:
            y=pyear(p[0]*0.8+cx*0.2,p[1]*0.8+cy*0.2)
            if y: break
    stat['yr' if y else 'none']+=1
    BLD.append([y or 0, round(b['h'],1)]+[c for q in fp for c in q])
print('buildings',stat, 'tall(>40m)',sum(1 for b in BLD if b[1]>40))
# streets
ST=[];LOOP=[]
for s in json.load(open('streets.json')):
    ln=s.get('line'); 
    if isinstance(ln,str): ln=ast.literal_eval(ln)
    if not ln: continue
    cls=s.get('ctp_class') or ''; lane=1 if cls=='Lanes (Alleys)' else 0
    maj=1 if cls in ('Arterial Street','Skeletal Road','Urban Boulevard','Parkway','Local Arterial','Primary Collector') else 0
    nm=s.get('full_name') or ''
    for part in ln['coordinates']:
        pts=[X(p) for p in part]
        ST.append([lane+2*maj]+[c for q in pts for c in q])
        # belt line loop roads: 12 AV SW (1 St SW..14 St SW), 17 AV SW, 14 ST SW (12..17 Av), 1 ST SW (12..17 Av)
        xs=[q[0] for q in pts]; ys=[q[1] for q in pts]; mx=sum(xs)/len(xs); my=sum(ys)/len(ys)
        if nm in ('12 AV SW','17 AV SW','14 ST SW','1 ST SW'): LOOP.append([nm]+[c for q in pts for c in q]+[round(mx),round(my)])
json.dump({'nm':0},open('/dev/null','w'))
# rail
RL=[]
for r in json.load(open('rail.json')):
    g=r['the_geom']; lines=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
    for l in lines: RL.append([c for q in (X(p) for p in l) for c in q])
out=f"window.PARC={json.dumps(PARC,separators=(',',':'))};\nwindow.BLD={json.dumps(BLD,separators=(',',':'))};\nwindow.ST={json.dumps(ST,separators=(',',':'))};\nwindow.RAIL={json.dumps(RL,separators=(',',':'))};\nwindow.LOOPRAW={json.dumps(LOOP,separators=(',',':'))};\n"
open('assets/beltline.js','w').write(out); print('bytes',len(out))
ys=collections.Counter(p[0]//10*10 for p in PARC); print(sorted(ys.items()))
