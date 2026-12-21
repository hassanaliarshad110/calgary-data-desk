import sys,json,numpy as np
sys.path.insert(0,'/home/claude/dem')
from dem import samp
g=json.load(open('/home/claude/studio/motion/geo/calgary_base.json'))
A=np.array([-7900.,150.]);B=np.array([-2600.,7460.])   # south rim of the Bow valley -> Nose Hill
n=340;u=np.linspace(0,1,n);P=A+(B-A)*u[:,None];h=samp(P[:,0],P[:,1])
k=np.exp(-np.arange(-9,10)**2/2/3.2**2);k/=k.sum();hs=np.convolve(np.pad(h,9,mode='edge'),k,'valid')
best=None
for r in g['roads']:
    if 'Laurie' in r['name']:
        for l in r['lines']:
            for a,b in zip(l,l[1:]):
                for t in np.linspace(0,1,60):
                    q=np.array(a)+(np.array(b)-np.array(a))*t; d=np.hypot(*(P-q).T); i=d.argmin()
                    if best is None or d[i]<best[0]: best=(d[i],int(i),hs[i])
print(best,[int(x) for x in hs[::10]])
s=open('/home/claude/dem/terrain.js').read()+'window.PROF='+json.dumps({'h':[round(float(x),1) for x in hs],'jl':best[1]})+';'
open('assets/terrain.js','w').write(s)
