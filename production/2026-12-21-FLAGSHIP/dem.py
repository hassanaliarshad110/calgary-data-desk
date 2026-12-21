import math,urllib.request,io,json,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Z=12
def tx(lon): return (lon+180)/360*2**Z
def ty(lat): r=math.radians(lat); return (1-math.asinh(math.tan(r))/math.pi)/2*2**Z
W,E,S,N=-114.95,-113.75,50.80,51.35
x0,x1=int(tx(W)),int(tx(E)); y0,y1=int(ty(N)),int(ty(S)); print(x0,x1,y0,y1)
def g(a):
    x,y=a
    for k in range(4):
        try: return x,y,np.array(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',timeout=30).read())).convert('RGB')).astype(float)
        except Exception as e: err=e
    raise err
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with ThreadPoolExecutor(16) as p:
    for x,y,t in p.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]):
        A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=t[...,0]*256+t[...,1]+t[...,2]/256-32768
OL,OA=-114.0719,51.0447; KX=111320*math.cos(math.radians(OA)); KY=110574
def samp(x,y):
    lon=OL+x/KX; lat=OA+y/KY
    px=(tx(1)*0+((lon+180)/360*2**Z)-x0)*256-.5
    r=np.radians(lat); py=((1-np.arcsinh(np.tan(r))/math.pi)/2*2**Z-y0)*256-.5
    i=np.clip(np.floor(px).astype(int),0,A.shape[1]-2); j=np.clip(np.floor(py).astype(int),0,A.shape[0]-2); fx=px-i; fy=py-j
    return A[j,i]*(1-fx)*(1-fy)+A[j,i+1]*fx*(1-fy)+A[j+1,i]*(1-fx)*fy+A[j+1,i+1]*fx*fy
if __name__=='__main__':
    # grid: x -58..20 km, y -24..30 km, 75 m
    xs=np.arange(-56000,20001,75.); ys=np.arange(-24000,31001,75.); X,Y=np.meshgrid(xs,ys); H=samp(X,Y).astype(np.float32); print(H.shape,H.min(),H.max()); np.save('H.npy',H)
    geo=json.load(open('/home/claude/studio/motion/geo/calgary_base.json'))
    for r in geo['roads']:
        if 'Laurie' in r['name']:
            P=np.array([p for l in r['lines'] for p in l],float); h=samp(P[:,0],P[:,1]); print(r['name'],len(P),np.percentile(h,[0,10,25,50,75,90,100]).round()); 
            o=np.argsort(P[:,0]); print([(int(P[k,0]),int(P[k,1]),int(h[k])) for k in o[::max(1,len(o)//12)]])
    for n,v in geo['landmarks'].items(): print(n,int(samp(np.array([float(v['xy'][0])]),np.array([float(v['xy'][1])]))[0]),end='; ')
    for it in geo['communities']['items']:
        if it['name'].upper() in('BRENTWOOD','VARSITY','SILVER SPRINGS','DALHOUSIE','BOWNESS','MONTGOMERY','PARKDALE','EDGEMONT','RANCHLANDS','HAWKWOOD','SCENIC ACRES','TUSCANY','UNIVERSITY OF CALGARY','ST. ANDREWS HEIGHTS','HILLHURST','CHARLESWOOD','UNIVERSITY HEIGHTS','WILDWOOD','ALTADORE','SIGNAL HILL','CHARLESWOOD','UNIVERSITY DISTRICT','CAPITOL HILL'):
            P=np.array(it['polys'][0][0],float); h=samp(P[:,0],P[:,1]); print(it['name'],h.min().round(),np.median(h).round(),h.max().round())
    for n,la,lo in [('Foothills MC',51.0640,-114.1330),('Childrens',51.0747,-114.1466),('Cochrane',51.189,-114.467),('Bowmont',51.1035,-114.189)]:
        print(n,samp(np.array([(lo-OL)*KX]),np.array([(la-OA)*KY])))
