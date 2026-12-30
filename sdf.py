"""SDF modelling helpers -> smooth Blender meshes"""
import numpy as np, bpy
from skimage.measure import marching_cubes
A=np.array
def sm(a,b,k):                       # smooth union
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def ssub(a,b,k):                     # smooth a minus b
    h=np.clip(.5-.5*(a+b)/k,0,1); return a*(1-h)+(-b)*h+k*h*(1-h)
def sph(P,c,r): return np.linalg.norm(P-A(c),axis=-1)-r
def ell(P,c,r):
    r=A(r,float); q=(P-A(c)); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/r**2,axis=-1)
    return k0*(k0-1)/np.maximum(k1,1e-9)
def cap(P,a,b,ra,rb=None):           # tapered capsule
    rb=ra if rb is None else rb; a,b=A(a,float),A(b,float); d=b-a
    t=np.clip(((P-a)@d)/max(d@d,1e-9),0,1); return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def capz(P,a,b,ra,rb,sx=1,sy=1):     # capsule with elliptical section
    S=A([sx,sy,1.]); return cap(P/S,A(a)/S,A(b)/S,ra,rb)*min(sx,sy)
def torus(P,c,R,r,sy=1):
    q=P-A(c); q=q/A([1,sy,1]); return np.hypot(np.hypot(q[...,0],q[...,1])-R,q[...,2])-r
def boxr(P,c,h,r):
    q=np.abs(P-A(c))-A(h)+r; return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def mesh(name,f,lo,hi,res,mat=None,smooth_it=0):
    lo,hi=A(lo,float),A(hi,float); n=np.ceil((hi-lo)/res).astype(int)+1
    ax=[lo[i]+np.arange(n[i])*res for i in range(3)]
    P=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32)
    V=f(P); v,t,_,_=marching_cubes(V,0,spacing=(res,)*3); v=v+lo
    m=bpy.data.meshes.new(name); m.from_pydata(v.tolist(),[],t[:,::-1].tolist()); m.update()
    m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    if mat: m.materials.append(mat)
    # fix orientation if inside out
    vol=np.einsum('ij,ij->i',v[t[:,::-1][:,0]],np.cross(v[t[:,::-1][:,1]],v[t[:,::-1][:,2]])).sum()
    if vol<0: m.flip_normals()
    if smooth_it:
        s=o.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=smooth_it
    return o
