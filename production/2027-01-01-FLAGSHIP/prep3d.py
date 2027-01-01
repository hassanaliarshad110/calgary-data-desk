import json, math, re, collections
o_lat,o_lon=51.0447,-114.0719; kx=111320*math.cos(math.radians(o_lat)); ky=110574
geo=json.load(open('/home/claude/studio/motion/geo/calgary_base.json'))
BL=[i for i in geo['communities']['items'] if i['name']=='BELTLINE'][0]['polys']
def inside(r,x,y):
    c=False
    for i in range(len(r)):
        xi,yi=r[i]; xj,yj=r[i-1]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi)+xi: c=not c
    return c
def hull(pts):
    pts=sorted(set(pts))
    if len(pts)<3: return pts
    def cr(o,a,b): return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
    lo=[];up=[]
    for p in pts:
        while len(lo)>=2 and cr(lo[-2],lo[-1],p)<=0: lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up)>=2 and cr(up[-2],up[-1],p)<=0: up.pop()
        up.append(p)
    return lo[:-1]+up[:-1]
D=json.load(open('b3d.json')); out=[]; st=collections.Counter()
for b in D:
    nums=re.findall(r'(-?\d+\.\d+) (-?\d+\.\d+) (-?\d+\.?\d*)', b.get('polygon',''))
    pts=[(round((float(a)-o_lon)*kx,1),round((float(c)-o_lat)*ky,1)) for a,c,_ in nums]
    if len(pts)<3: st['nogeom']+=1; continue
    h=hull(pts); cx=sum(p[0] for p in h)/len(h); cy=sum(p[1] for p in h)/len(h)
    if not any(inside(p[0],cx,cy) for p in BL): st['out']+=1; continue
    y=b.get('min_space_ayoc'); y=int(float(y)) if y else 0
    hm=float(b.get('height_max') or 0)
    if b.get('stage')!='CONSTRUCTED': st['stage_'+str(b.get('stage'))]+=1
    st['yr' if y else 'noyr']+=1
    out.append([y, round(hm,1)]+[c for p in h for c in p])
print(st, len(out))
print('tallest', sorted([(o[1],o[0]) for o in out])[-12:])
dec=collections.Counter((o[0]//10*10) for o in out if o[0]); print(sorted(dec.items()))
print('>=60m by decade', sorted(collections.Counter(o[0]//10*10 for o in out if o[1]>=60).items()))
json.dump(out,open('b3d_beltline.json','w'))
# fill missing years from assessment lots (min unit year on the lot containing the centroid)
src=open('assets/beltline.js').read()
PARC=json.loads(re.search(r'window.PARC=(.*?);\n',src).group(1))
PR=[(p[0],[(p[i],p[i+1]) for i in range(1,len(p),2)]) for p in PARC]
def lotyear(x,y):
    for yr,r in PR:
        if inside(r,x,y): return yr
    return 0
fill=0; fin=[]
for o in out:
    h=[(o[i],o[i+1]) for i in range(2,len(o),2)]; cx=sum(p[0] for p in h)/len(h); cy=sum(p[1] for p in h)/len(h)
    if not o[0]:
        y=lotyear(cx,cy)
        if y: o[0]=y; fill+=1
    fin.append(o)
print('filled',fill,'still none',sum(1 for o in fin if not o[0]))
print('>=60m none', sorted([(o[1]) for o in fin if not o[0] and o[1]>=40]))
print('>=60m by decade', sorted(collections.Counter(o[0]//10*10 for o in fin if o[1]>=60).items()))
print('>=40m by decade', sorted(collections.Counter(o[0]//10*10 for o in fin if o[1]>=40).items()))
src=re.sub(r'window.BLD=.*?;\n','window.BLD='+json.dumps(fin,separators=(',',':'))+';\n',src)
open('assets/beltline.js','w').write(src)
