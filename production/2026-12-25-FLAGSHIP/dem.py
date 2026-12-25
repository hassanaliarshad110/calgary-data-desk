import math,urllib.request,io,json,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Z=15
OL,OA=-114.0719,51.0447; KX=111320*math.cos(math.radians(OA)); KY=110574
def tx(lon): return (lon+180)/360*2**Z
def ty(lat): r=math.radians(lat); return (1-math.asinh(math.tan(r))/math.pi)/2*2**Z
X0,X1,Y0,Y1=-4200,1400,1400,6200
W,E=OL+X0/KX,OL+X1/KX; S,N=OA+Y0/KY,OA+Y1/KY
x0,x1=int(tx(W)),int(tx(E)); y0,y1=int(ty(N)),int(ty(S)); print(x0,x1,y0,y1,(x1-x0+1)*(y1-y0+1))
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
def samp(x,y):
    lon=OL+x/KX; lat=OA+y/KY
    px=((lon+180)/360*2**Z-x0)*256-.5
    r=np.radians(lat); py=((1-np.arcsinh(np.tan(r))/math.pi)/2*2**Z-y0)*256-.5
    i=np.clip(np.floor(px).astype(int),0,A.shape[1]-2); j=np.clip(np.floor(py).astype(int),0,A.shape[0]-2); fx=px-i; fy=py-j
    return A[j,i]*(1-fx)*(1-fy)+A[j,i+1]*fx*(1-fy)+A[j+1,i]*(1-fx)*fy+A[j+1,i+1]*fx*fy
ST=10
xs=np.arange(X0,X1+1,ST,dtype=float); ys=np.arange(Y0,Y1+1,ST,dtype=float); XX,YY=np.meshgrid(xs,ys); H=samp(XX,YY).astype(np.float32)
print(H.shape,H.min(),H.max()); np.save('H.npy',H); json.dump({'x0':X0,'y0':Y0,'st':ST,'nx':len(xs),'ny':len(ys)},open('Hmeta.json','w'))
# profile across the coulee at x=-900
for y in range(2800,4400,100): print(y, round(float(samp(np.array([-900.]),np.array([float(y)]))[0]),1), end=' | ')
