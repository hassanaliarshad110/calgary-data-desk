# bake terrain grid for the scene: region x -46..14 km, y -16..24 km
import numpy as np, json, base64, sys
sys.path.insert(0,'/home/claude/dem')
from dem import samp
def bl(a,s):
    r=int(3*s)+1;k=np.exp(-np.arange(-r,r+1)**2/2/s/s);k/=k.sum()
    for ax in(0,1): a=np.apply_along_axis(lambda v:np.convolve(np.pad(v,r,mode='edge'),k,'valid'),ax,a)
    return a
x0,x1,y0,y1=-46000,16000,-17000,23000; st=125
xs=np.arange(x0,x1+1,st,float); ys=np.arange(y0,y1+1,st,float); X,Y=np.meshgrid(xs,ys); H=bl(samp(X,Y),.7)
q=np.round((H-900)*4).clip(0,65535).astype('<u2'); print(H.shape,H.min(),H.max())
# hillshade texture 31 m
tx=np.linspace(x0,x1,3100); ty=np.linspace(y1,y0,2000); TX,TY=np.meshgrid(tx,ty); T=bl(samp(TX,TY),2.2)
gy,gx=np.gradient(T,(ty[1]-ty[0]),(tx[1]-tx[0])); ex=7
nx,ny,nz=-gx*ex,-gy*ex,np.ones_like(gx); n=np.sqrt(nx**2+ny**2+nz**2); L=np.array([-.55,.6,.58]); sh=((nx*L[0]+ny*L[1]+nz*L[2])/n).clip(0,1)
from PIL import Image
Image.fromarray((sh*255).astype('uint8')).save('/home/claude/dem/shade.jpg',quality=88)
Image.fromarray(((T-900)/5.2).clip(0,255).astype('uint8')).save('/home/claude/dem/elev8.png')
# profile: from the Bow (in Bowness/Varsity side) north to Nose Hill top
A=np.array([-6100.,5200.]); 
open('/home/claude/dem/terrain.js','w').write('window.TERR='+json.dumps({'x0':x0,'x1':x1,'y0':y0,'y1':y1,'st':st,'nx':len(xs),'ny':len(ys),'b64':base64.b64encode(q.tobytes()).decode()})+';')
# preview flood
lv=1138; fl=(T<lv)
im=np.stack([sh*170+30]*3,-1); im[fl]=im[fl]*.35+np.array([30,110,200])*.65
Image.fromarray(im.clip(0,255).astype('uint8')).save('/home/claude/dem/prev.jpg')
