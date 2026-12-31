"""SUSUMAN 3D cast: one skeleton, procedural bodies, faces and hair (Blender/bpy)."""
import numpy as np, bpy, math
from sdf import *
rng=np.random.default_rng(7)
C=bpy.context
def lin(h):
    h=h.lstrip('#'); c=A([int(h[i:i+2],16)/255 for i in (0,2,4)]); return tuple(np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4))+(1.,)
_M={}
def mat(name,col,rough=.6,metal=0,sss=0,sheen=0,bump=None,emit=0,coat=0):
    if name in _M: return _M[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    I=b.inputs; c=lin(col); I['Base Color'].default_value=c; I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.03,.012,.008); I['Subsurface Scale'].default_value=1
    if sheen: I['Sheen Weight'].default_value=sheen; I['Sheen Roughness'].default_value=.4
    if coat: I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.05
    if emit: I['Emission Color'].default_value=c; I['Emission Strength'].default_value=emit
    if bump:
        kind,sc,st=bump
        t=n.nodes.new('ShaderNodeTexNoise' if kind=='noise' else 'ShaderNodeTexWave'); t.inputs['Scale'].default_value=sc
        g=n.nodes.new('ShaderNodeTexCoord'); n.links.new(g.outputs['Generated' if kind=='wave' else 'Object'],t.inputs['Vector'])
        if kind=='wave': t.inputs['Distortion'].default_value=2.5
        u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=st; u.inputs['Distance'].default_value=.004
        n.links.new(t.outputs[0],u.inputs['Height']); n.links.new(u.outputs[0],b.inputs['Normal'])
    m.diffuse_color=c; _M[name]=m; return m
def rx(a): c,s=math.cos(a),math.sin(a); return A([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a): c,s=math.cos(a),math.sin(a); return A([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a): c,s=math.cos(a),math.sin(a); return A([[c,-s,0],[s,c,0],[0,0,1]])
def nrm(v): v=A(v,float); return v/max(np.linalg.norm(v),1e-9)
def basis(d,p):
    d=nrm(d); p=A(p,float); q=nrm(p-d*(p@d)); return np.stack([np.cross(q,d),q,d],1)
def newmesh(name,V,F,m,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata(np.asarray(V).tolist(),[],[list(map(int,f)) for f in F]); me.update()
    me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons)); me.materials.append(m)
    o=bpy.data.objects.new(name,me); C.scene.collection.objects.link(o); return o
def tube(pts,r,k=8,caps=True):
    P=A(pts,float); n=len(P); r=np.broadcast_to(r,(n,)); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]+1e-9
    u=np.cross(T[0],[.3,.5,.8]); u=nrm(u); V=[]
    for i in range(n):
        u=nrm(u-T[i]*(u@T[i])); w=np.cross(T[i],u); a=np.arange(k)*2*np.pi/k
        V.append(P[i]+r[i]*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w))
    V=np.concatenate(V); F=[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(n-1) for j in range(k)]
    if caps: F+= [tuple(range(k))[::-1],tuple((n-1)*k+j for j in range(k))]
    return V,F
def merge(L):
    V=[];F=[];o=0
    for v,f in L: V.append(v); F+=[tuple(i+o for i in q) for q in f]; o+=len(v)
    return np.concatenate(V),F
def usphere(nu=40,nv=28,t0=0,t1=math.pi):   # pole along -Y, polar angle t0..t1
    V=[];F=[]
    for i in range(nv+1):
        t=t0+(t1-t0)*i/nv
        for j in range(nu): a=2*np.pi*j/nu; V.append((math.sin(t)*math.cos(a),-math.cos(t),math.sin(t)*math.sin(a)))
    F=[(i*nu+j,i*nu+(j+1)%nu,(i+1)*nu+(j+1)%nu,(i+1)*nu+j) for i in range(nv) for j in range(nu)]
    return A(V),F
BN=['pelvis','spine','chest','neck','head','uarmL','farmL','handL','uarmR','farmR','handR','thighL','shinL','footL','thighR','shinR','footR']
BI={b:i for i,b in enumerate(BN)}
class Person:
    def __init__(s,spec):
        s.k=spec; s.parts=[]; s.J={}; k=spec
        J=s.J; J['pelvis']=A([0,0,k['hip']]); J['spine']=A([0,0,k['hip']+.35*(k['sh']-k['hip'])]); J['chest']=A([0,0,k['hip']+.7*(k['sh']-k['hip'])])
        J['neck']=A([0,0,k['neck']]); J['head']=A([0,0,k['neck']+.02])
        for sd,x in(('L',1),('R',-1)):
            S=A([x*k['shx'],0,k['sh']]); d=A([x*math.sin(.6),0,-math.cos(.6)])
            J['uarm'+sd]=S; J['farm'+sd]=S+d*k['ua']; J['hand'+sd]=S+d*(k['ua']+k['fa']); J['tip'+sd]=S+d*(k['ua']+k['fa']+.35*k['fa'])
            H=A([x*k['hipx'],0,k['hip']-.02]); J['thigh'+sd]=H; J['shin'+sd]=A([H[0],-.004,k['knee']]); J['foot'+sd]=A([H[0],0,k['ank']])
        s.build()
    # ---------- helpers
    def add(s,o,w):
        n=len(o.data.vertices); V=np.empty(n*3); o.data.vertices.foreach_get('co',V); V=V.reshape(-1,3)
        if isinstance(w,str): W=np.zeros((n,17)); W[:,BI[w]]=1
        else: W=w(V)
        s.parts.append([o,V,W]); return o
    def segw(s,bones,soft):
        J=s.J; nx={'pelvis':'spine','spine':'chest','chest':'neck','neck':'head'}
        def f(V):
            W=np.full((len(V),17),0.); D=[]
            for b in bones:
                a=J[b]; sd=b[-1]
                e={'uarm':'farm','farm':'hand','hand':'tip','thigh':'shin','shin':'foot'}.get(b[:-1])
                e=J[e+sd] if e else (J[nx[b]] if b in nx else a+A([0,-.06,0]))
                D.append(cap(V,a,e,0))
            D=np.stack(D,1); w=np.exp(-(D-D.min(1,keepdims=True))/soft); w/=w.sum(1,keepdims=True)
            for i,b in enumerate(bones): W[:,BI[b]]=w[:,i]
            return W
        return f
    def surf(s,x,z):
        x,z=np.broadcast_arrays(A(x,float),A(z,float)); y=np.full(x.shape,s.k['hc'][1]-s.k['hr'][1]*1.6)
        for _ in range(40): y=y+.9*np.clip(s.headf(np.stack([x,y,z],-1)),0,.1)
        return np.stack([x,np.minimum(y,s.k['hc'][1]+.0),z],-1)
    # ---------- build
    def build(s):
        k=s.k; J=s.J; res=k['res']; n=k['name']; hc=A(k['hc']); hr=A(k['hr']); R=hr[0]
        skin=mat(n+'skin',k['skin'],.48,sss=.12); 
        def headf(P):
            d=ell(P,hc,hr)
            for x in(-1,1): d=sm(d,sph(P,hc+A([x*.42*R,-.42*R,-.36*R]),.44*R),.3*R)
            d=sm(d,sph(P,hc+A([0,-.42*R,-.62*R]),.3*R),.3*R)
            d=sm(d,ell(P,hc+A([0,-.93*hr[1],-.2*R]),A([.13,.13,.105])*R*k.get('nose',1)),.09*R); return d
        s.headf=headf
        def full(P):
            d=headf(P)
            for x in(-1,1):
                e=ell(P,hc+A([x*hr[0]*.99,.02,-.1*R]),A([.09,.17,.24])*R); e=ssub(e,ell(P,hc+A([x*hr[0]*1.08,-.02,-.08*R]),A([.06,.09,.14])*R),.03*R); d=sm(d,e,.05*R)
            return sm(d,cap(P,J['neck']-A([0,0,.05]),hc-A([0,-.015,.5*R]),k['nr']),.022)
        s.add(mesh(n+'head',full,hc-hr*1.35-A([0,.02,.12]),hc+hr*1.3,res,skin,2),lambda V:s.neckw(V))
        # eyes
        s.eyes=[]; e=A(k['eye']); ec=A(k['eyec']); wh=mat('eyewhite','#ffffff',.12,coat=1); 
        iris=mat(n+'iris',k.get('iris','#4a2513'),.2,coat=1); iris2=mat(n+'iris2',k.get('iris2','#7a4522'),.2,coat=1); blk=mat('pupil','#050303',.1,coat=1); hl=mat('hl','#ffffff',.2,emit=2.5)
        V,F=usphere(48,40)
        for x in(-1,1):
            o=newmesh(n+'eye',V,F,wh)
            for m in(iris,iris2,blk): o.data.materials.append(m)
            th=np.repeat(np.arange(40)*math.pi/40,48); mi=np.where(th<.24*k.get('pup',1),3,np.where(th<.44,2,np.where(th<.52,1,0))); o.data.polygons.foreach_set('material_index',mi.astype(np.int32))
            g=newmesh(n+'gl',*usphere(14,10),hl); g2=newmesh(n+'gl2',*usphere(14,10),hl)
            Lv,Lf=usphere(40,20,0,math.pi/2)     # hemisphere facing -Y; rotated for lids
            up=newmesh(n+'lidU',Lv,Lf,skin); lo=newmesh(n+'lidL',Lv,Lf,skin)
            a=np.linspace(0,math.pi,24); la=tube(np.stack([np.cos(a),0*a,np.sin(a)],1)*1.07,(.045+.05*np.sin(a))*k.get('lash',.7),6); las=newmesh(n+'lash',*la,mat('lash','#120a08',.5))
            s.eyes.append(dict(x=x,o=o,g=g,g2=g2,up=up,lo=lo,lash=las,V=V,GV=usphere(14,10)[0],LV=Lv,AV=la[0],c=hc+A([x*ec[0],ec[1],ec[2]]),r=e))
        # brows, mouth
        t=np.linspace(0,1,12); s.brow=[newmesh(n+'brow',*tube(np.stack([t,t*0,t*0],1),.01,8),mat(n+'hair',k['hairc'],.45,bump=None)) for _ in(0,1)]
        gu,gv=33,9; s.gu,s.gv=gu,gv; Fg=[(j*gu+i,j*gu+i+1,(j+1)*gu+i+1,(j+1)*gu+i) for j in range(gv-1) for i in range(gu-1)]; z=np.zeros((gu*gv,3))
        s.mo=[newmesh(n+q,z,Fg,m) for q,m in(('mcav',mat('mcav','#4a0f12',.7)),('mteeth',mat('teeth','#fffaf0',.25,coat=.6)),('mtong',mat('tong','#d9545c',.45)))]
        lp=np.zeros((2*gu-2,3)); s.lip=newmesh(n+'lip',*tube(np.concatenate([np.stack([np.linspace(0,1,2*gu-1),np.zeros(2*gu-1),np.zeros(2*gu-1)],1)]),.01,8,False),mat(n+'lip',k['lip'],.4,sss=.1))
        s.blush()
        getattr(s,'hair_'+k['hairt'])(); getattr(s,'body_'+k['body'])(skin); s.hands(skin)
        s.setface({})
    def neckw(s,V):
        W=np.zeros((len(V),17)); z0=s.J['neck'][2]-.02; t=np.clip((V[:,2]-z0)/.05,0,1); W[:,BI['head']]=t; W[:,BI['chest']]=1-t; return W
    def blush(s):
        k=s.k; hc=A(k['hc']); R=k['hr'][0]
        m=mat('blush','#e0604f',.8); b=m.node_tree.nodes['Principled BSDF']
        if not b.inputs['Alpha'].is_linked:
            nt=m.node_tree; at=nt.nodes.new('ShaderNodeVertexColor'); at.layer_name='a'; nt.links.new(at.outputs['Color'],b.inputs['Alpha'])
        for x in(-1,1):
            r=np.linspace(0,1,8); a=np.linspace(0,2*np.pi,25)[:-1]; X=np.outer(r,np.cos(a)).ravel(); Z=np.outer(r,np.sin(a)).ravel()
            V=s.surf(hc[0]+x*.56*R+X*.24*R,hc[2]-.33*R+Z*.17*R)-A([0,.0018,0]); F=[(i*24+j,i*24+(j+1)%24,(i+1)*24+(j+1)%24,(i+1)*24+j) for i in range(7) for j in range(24)]
            o=newmesh(k['name']+'blush',V,F,m); ca=o.data.color_attributes.new('a','FLOAT_COLOR','POINT'); q=(1-np.repeat(r,24)**1.5)*.38; ca.data.foreach_set('color',np.stack([q,q,q,q*0+1],1).ravel()); o.visible_shadow=False; s.add(o,'head')
    # ---------- hair
    def hair_curly(s):
        k=s.k; hc=A(k['hc']); hr=A(k['hr']); n=k['name']; hm=mat(n+'hair',k['hairc'],.45)
        def line(d): # hairline height (unit dir z) by azimuth
            f=np.clip(-d[...,1],-1,1); return np.where(f>.35,.62,np.where(f>-.05,.62-(.35-f)*1.75,-.35))
        def capf(P):
            q=(P-hc)/hr; L=np.linalg.norm(q,axis=-1)+1e-9; d=q/L[...,None]; return np.maximum(ell(P,hc+A([0,.015,.02]),hr*A([1.07,1.09,1.1])),(line(d)-d[...,2])*.16)
        s.add(mesh(n+'scalp',capf,hc-hr*1.3,hc+hr*1.4,s.k['res'],hm,3),'head')
        L=[]; N=620; g=math.pi*(3-5**.5)
        for i in range(N):
            z=1-2*(i+.5)/N; a=g*i; r=math.sqrt(1-z*z); d=A([r*math.cos(a),r*math.sin(a),z])
            if z<line(d)-.02: continue
            top=max(0,z); b=hc+A([0,.012,.02])+hr*d*(1.06+.10*top+rng.uniform(-.02,.05)); ax=nrm(d+rng.normal(0,.35,3)); B=basis(ax,rng.normal(0,1,3))
            t=np.linspace(0,1,20); w=t*2*np.pi*rng.uniform(1.3,1.9)+rng.uniform(0,6); rr=hr[0]*rng.uniform(.13,.18)*(1-.45*t)
            P=b+(B@np.stack([rr*np.cos(w),rr*np.sin(w),(t*.17+.0)*hr[0]])).T; L.append(tube(P,hr[0]*(.062-.03*t),6))
        for i in range(17):  # swooping fringe curls over the forehead
            u=(i/16-.5)*2; x=u*.80*hr[0]; z0=hc[2]+hr[2]*(.86-.22*u*u); t=np.linspace(0,1,24)
            q=s.surf(np.clip(x+t*0,-.93*hr[0],.93*hr[0]),z0-t*hr[2]*(.20+.06*math.sin(i*2.3))); w=t*7+i*1.7
            q=q+np.stack([np.cos(w)*.10*hr[0]*(1-.3*t),-.05*hr[0]-.05*hr[0]*np.sin(w),np.sin(w)*.05*hr[0]],1); L.append(tube(q,hr[0]*(.075-.04*t),7))
        s.hairo=s.add(newmesh(n+'curls',*merge(L),hm),'head')
    def _smoothhair(s,front,low):
        k=s.k; hc=A(k['hc']); hr=A(k['hr']); n=k['name']; hm=mat(n+'hair',k['hairc'],.34)
        def f(P):
            q=(P-hc)/hr; L=np.linalg.norm(q,axis=-1)+1e-9; d=q/L[...,None]; fr=np.clip(-d[...,1],-1,1)
            ln=np.where(fr>.0,front+ .28*(1-np.abs(np.clip(d[...,0]/.75,-1,1)))-.55*np.clip(.5-fr,0,.5),low)
            shell=ell(P,hc+A([0,.012,.012]),hr*A([1.09,1.1,1.09])); 
            return -sm(-shell,-(ln-d[...,2])*.16,.02) if False else np.maximum(shell,(ln-d[...,2])*.15)
        return mesh(n+'hairm',f,hc-hr*1.35,hc+hr*1.45,k['res'],hm,4),hm
    def strands(s,mode,hm):
        k=s.k; hc=A(k['hc'])+A([0,.012,.012]); hr=A(k['hr']); L=[]; N=58
        for x in(-1,1):
            for i in range(N):
                p=i/(N-1); el=np.interp(p,[0,1],[.60,2.05]); d0=A([x*.03,-math.cos(el),math.sin(el)]); jt=rng.uniform(-1,1)
                if mode=='bun': d1=nrm((x*1.0,-.62+1.25*p,.16+.55*p)); d2=nrm((x*.10,.80,.60)); 
                else: d1=nrm((x*1.0,-.62+1.1*p,.62)); d2=nrm((x*1.0,-.22+1.5*p,-.42))
                t=np.linspace(0,1,18)[:,None]; q=(1-t)**2*d0+2*t*(1-t)*d1*1.25+t*t*d2; q/=np.linalg.norm(q,axis=1)[:,None]
                rad=1.095+.012*jt+.02*np.sin(t*np.pi); L.append(tube(hc+q*hr*rad,hr[0]*(.052+.012*jt)*np.sqrt(np.clip(1-(2*t[:,0]-1)**6,.05,1)),6))
        s.add(newmesh(k['name']+'strands',*merge(L),hm),'head')
    def hair_bun(s):
        k=s.k; hc=A(k['hc']); hr=A(k['hr']); o,hm=s._smoothhair(.42,-.45); s.add(o,'head'); s.strands('bun',hm)
        b=hc+A([0,hr[1]*.95,hr[2]*.72]); L=[]
        for j in range(5):
            t=np.linspace(0,2*np.pi,40); r=hr[0]*(.34-.055*j); L.append(tube(b+A([0,.012*j,.016*j])+np.stack([r*np.cos(t),.02*np.sin(t*1),r*np.sin(t)*.95],1),hr[0]*.15,10,False))
        s.add(newmesh(k['name']+'bun',*merge(L),hm),'head')
        gd=mat('gold','#e8a91c',.22,1)
        for x in(-1,1):
            c=hc+A([x*hr[0]*1.05,-.004,-.42*hr[2]]); L=[usphere(16,10)]; L=[(L[0][0]*.008+c,L[0][1])]; t=np.linspace(0,1,8); L.append(tube(c+np.stack([t*0,t*0,-.008-t*.028],1),.004+.013*t,14)); L.append(tube(c+A([0,0,-.038])+.015*np.stack([np.cos(t*6.3),np.sin(t*6.3),t*0],1),.0035,6)); s.add(newmesh('jhumka',*merge(L),gd),'head')
    def hair_long(s):
        k=s.k; hc=A(k['hc']); hr=A(k['hr']); o,hm=s._smoothhair(.42,-.6); s.add(o,'head'); s.strands('long',hm); L=[]
        for i in range(46):
            a=np.interp(i/45,[0,1],[-.25,math.pi+.25]); r=hr*1.06; p=hc+A([r[0]*math.cos(a)*1.0,r[1]*math.sin(a)*1.02,-.02]); t=np.linspace(0,1,16); ln=hr[2]*(1.35+.12*math.sin(i*1.9))
            q=p+np.stack([-.18*hr[0]*np.cos(a)*t**2+.008*np.sin(t*5+i),-.10*hr[1]*math.sin(a)*t,.35*hr[2]-ln*t*1.25],1); L.append(tube(q,hr[0]*.14*np.sqrt(np.clip(1-t**4,.04,1)),7))
        s.add(newmesh(k['name']+'locks',*merge(L),hm),'head')
    # ---------- bodies
    def arms_f(s,P,r0,r1,r2):
        J=s.J; d=None
        for sd in'LR':
            a=sm(cap(P,J['uarm'+sd],J['farm'+sd],r0,r1),cap(P,J['farm'+sd],J['hand'+sd]+(J['farm'+sd]-J['hand'+sd])*.06,r1,r2),.01); d=a if d is None else np.minimum(d,a)
        return d
    TB=['pelvis','spine','chest','uarmL','farmL','uarmR','farmR']
    def body_hoodie(s,skin):
        k=s.k; J=s.J; n=k['name']; q=k['bw']; h,sh=k['hip'],k['sh']; res=k['res']
        cloth=mat(n+'cloth',k['cloth'],.85,sheen=.35,bump=('noise',260,.25)); red=mat(n+'trim',k['trim'],.8,sheen=.3); wht=mat('white','#f6f4ef',.6); gd=mat('gold','#e8a91c',.22,1)
        def f(P):
            d=capz(P,(0,0,h+.03),(0,0,sh-.05),q*1.08,q*.95,1,.82); d=sm(d,s.arms_f(P,q*.46,q*.42,q*.38),.045)
            d=sm(d,torus(P,(0,.0,h-.01),q*.93,q*.17,.84),.02)                       # hem rib
            hd=ell(P,(0,q*.72,sh+.01),(q*.95,q*.52,q*.62)); d=sm(d,hd,.03)            # hood hanging at the back
            d=sm(d,torus(P,(0,-.004,sh+.015),q*.70,q*.24,.9),.03)
            pk=boxr(P,(0,-q*.88,h+.62*q),(q*.55,q*.10,q*.30),q*.1); d=sm(d,pk,.008); return np.where(np.abs(P[...,0])<q*1.35,np.maximum(d,h-.22*q-P[...,2]),d)
        lo=A([J['handR'][0]-.05,-.2,h-.1]); hi=A([J['handL'][0]+.05,.25,sh+.12]); s.add(mesh(n+'hoodie',f,lo,hi,res,cloth,2),s.segw(s.TB,q*.11))
        s.add(mesh(n+'inner',lambda P:sm(torus(P,(0,-.008,sh+.034),q*.62,q*.17,.9),ell(P,(0,-q*.70,sh-.035),(q*.30,q*.14,q*.42)),.012),(-q*1.3,-q*1.3,sh-.12),(q*1.3,q*1.3,sh+.09),res*.7,red,1),'chest')
        L=[]
        for x in(-1,1):
            t=np.linspace(0,1,12); P=np.stack([x*(q*.34+.0*t),-q*(.86+.16*np.sin(t*2.2)),sh-.02-t*q*.95],1); L.append(tube(P,.0065*q/.11,8)); u=usphere(12,8); L.append((u[0]*.0105*q/.11+P[-1],u[1]))
        s.add(newmesh(n+'strings',*merge(L),wht),'chest')
        for sd in'LR':
            a,b=J['farm'+sd],J['hand'+sd]; d=nrm(b-a); s.add(mesh(n+'cuff',lambda P:cap(P,b-d*q*.32,b-d*q*.02,q*.42),b-q*.95,b+q*.95,res*.7,red,1),'farm'+sd)
        if k.get('emblem'):
            c=A([0,-q*1.0,sh-q*1.42]); r=q*.24
            s.emb=s.add(mesh(n+'drop',lambda P:sm(ell(P,c,(r,r*.35,r)),capz(P,c,c+A([0,0,r*1.9]),r*.8,r*.05,1,.4),.01),c-r*2.3,c+r*2.3,r*.08,gd,1),'chest')
        s.legs(k['pants'],q*.50,q*.40,q*.42); s.shoes(skin)
        if k.get('kara'):
            a,b=J['farmR'],J['handR']; d=nrm(b-a); t=np.linspace(0,2*np.pi,40); B=basis(d,(0,1,0)); s.kara=s.add(newmesh('kara',*tube((b-d*q*.14)+(B@np.stack([np.cos(t),np.sin(t),0*t])).T*q*.46,q*.075,10,False),mat('silver','#dfe5ea',.15,1)),'farmR')
    def legs(s,col,r0,r1,r2):
        k=s.k; J=s.J; m=mat(k['name']+'pants',col,.85,sheen=.2,bump=('noise',200,.2)); h=k['hip']; q=k['bw']
        def f(P):
            d=ell(P,(0,0,h-.02),(q*.86,q*.66,q*.55))
            for sd in'LR': d=sm(d,sm(cap(P,J['thigh'+sd],J['shin'+sd],r0,r1),cap(P,J['shin'+sd],J['foot'+sd]+A([0,0,.02]),r1,r2),.01),.02)
            return np.maximum(d,P[...,2]-(k['hem']+.02)) if 'hem' in k else d
        s.add(mesh(k['name']+'pants',f,(-q*1.6,-q*1.3,k['ank']-r2),(q*1.6,q*1.3,h+q*.75),k['res'],m,2),s.segw(['pelvis','thighL','shinL','thighR','shinR'],q*.14))
    def shoes(s,skin):
        k=s.k; J=s.J; q=k['shoe']; n=k['name']
        up=mat(n+'shoe',k['shoec'],.45); so=mat(n+'sole',k['solec'],.6); st=mat(n+'strp',k['strp'],.5)
        for sd in'LR':
            a=J['foot'+sd]*A([1,1,0]); c=a+A([0,-q*.45,q*.42]); 
            s.add(mesh(n+'shoe',lambda P:np.maximum(sm(ell(P,c+A([0,-q*.35,-q*.05]),(q*.62,q*.95,q*.5)),ell(P,a+A([0,q*.12,q*.55]),(q*.52,q*.6,q*.62)),q*.3),q*.12-P[...,2]),a-A([q,q*2.2,.01]),a+A([q,q*1.1,q*1.5]),q*.07,up,1),'foot'+sd)
            s.add(mesh(n+'sole',lambda P:np.maximum(ell(P,a+A([0,-q*.45,q*.12]),(q*.70,q*1.33,q*.5)),np.abs(P[...,2]-q*.13)-q*.12),a-A([q,q*2.2,.02]),a+A([q,q*1.3,q*.6]),q*.06,so,1),'foot'+sd)
            t=np.linspace(-1.15,1.15,16); s.add(newmesh(n+'strp',*tube(a+np.stack([q*.60*np.sin(t),-q*.62-q*.10*np.cos(t)*0,q*.36+q*.47*np.cos(t)],1),q*.075,8),st),'foot'+sd)
    def body_kurta(s,skin):
        k=s.k; J=s.J; n=k['name']; q=k['bw']; h,sh=k['hip'],k['sh']; hem=k['hem']; res=k['res']
        cloth=mat(n+'cloth',k['cloth'],.7,sheen=.4,bump=('noise',240,.2)); gd=mat('gold','#e8a91c',.3,1)
        def f(P):
            d=capz(P,(0,0,h+.17),(0,0,sh-.07),q*.84,q*.98,1,.72); d=sm(d,capz(P,(0,0,h),(0,0,h+.17),q*1.08,q*.84,1,.78),.05)
            a=np.arctan2(P[...,1],P[...,0]); fl=1+.035*np.sin(a*9)*np.clip((h-P[...,2])/.25,0,1)
            z=np.clip((h-P[...,2])/(h-hem),0,1.1); rad=q*(1.08+.42*z)*fl; sk=(np.hypot(P[...,0],P[...,1]/.80)-rad)*.8; sk=np.maximum(sk,np.maximum(P[...,2]-h,hem-P[...,2])); d=sm(d,sk,.02)
            if k.get('belly'): d=sm(d,ell(P,(0,-q*.42,h+.13),(q*1.22,q*1.0,q*1.25)),.06)
            return sm(d,s.arms_f(P,q*.40,q*.33,q*.36),.04)
        lo=A([J['handR'][0]-.06,-.27,hem-.02]); hi=A([J['handL'][0]+.06,.27,sh+.1])
        sw=s.segw(s.TB,q*.14)
        def w(V):
            W=sw(V); t=np.clip((h+.02-V[:,2])/(h-hem),0,1); u=np.clip(V[:,0]/(q*.9)*.5+.5,0,1); sel=(V[:,2]<h+.02)&(np.abs(V[:,0])<q*1.9)
            X=np.zeros_like(W); g=.86*t; X[:,BI['pelvis']]=1-g; X[:,BI['thighL']]=g*u; X[:,BI['thighR']]=g*(1-u); return np.where(sel[:,None],X,W)
        s.add(mesh(n+'kurta',f,lo,hi,res,cloth,2),w); s.kw=w
        a=np.linspace(0,2*np.pi,90); z=hem+.012; rad=q*1.495*(1+.035*np.sin(a*9)); s.add(newmesh(n+'border',*tube(np.stack([rad*np.cos(a),rad*.80*np.sin(a),a*0+z],1),.010,8,False),gd),w)
        if k.get('male'): s.male_kurta(q,h,sh,n); s.legs(k['pants'],q*.62,q*.50,q*.34); s.shoes(skin); return
        t=np.linspace(-1,1,24); s.add(newmesh(n+'neckl',*merge([tube(np.stack([q*.52*t,-q*.62-.02*(1-t*t),sh+.02-.075*(1-t*t)],1),.006,8)]+[(usphere(12,8)[0]*.009+A([0,-q*.725,sh-.085-i*.032]),usphere(12,8)[1]) for i in range(3)]),gd),'chest')
        s.legs(k['pants'],q*.62,q*.50,q*.34); s.shoes(skin)
        for sd in'LR':
            a,b=J['farm'+sd],J['hand'+sd]; d=nrm(b-a); B=basis(d,(0,1,0)); t=np.linspace(0,2*np.pi,30); s.add(newmesh('bangle',*merge([tube(b+d*(.006-.011*i)+(B@np.stack([np.cos(t),np.sin(t),0*t])).T*q*.29,.0038,8,False) for i in range(1,3)]),gd),'farm'+sd)
        # dupatta: U over the chest, tails behind
        P=A([(-.17,.19,h-.10),(-.18,.17,h+.12),(-.165,.12,sh-.10),(-.135,.02,sh+.045),(-.105,-.10,sh-.05),(-.05,-.135,sh-.145),(0,-.142,sh-.175),(.05,-.135,sh-.145),(.105,-.10,sh-.05),(.135,.02,sh+.045),(.165,.12,sh-.10),(.18,.17,h+.12),(.17,.19,h-.10)])*A([q/.135,q/.135,1])
        from scipy.interpolate import CubicSpline
        cs=CubicSpline(np.linspace(0,1,13),P); m=90; nw=12; t=np.linspace(0,1,m); c=cs(t); T=cs(t,1); T/=np.linalg.norm(T,axis=1)[:,None]; out=c-A([0,.03,0]); out[:,2]=0; out/=np.linalg.norm(out,axis=1)[:,None]+1e-9
        out=out+A([0,0,1])*np.exp(-((c[:,2]-sh-.04)/.05)**2)[:,None]*1.2; out/=np.linalg.norm(out,axis=1)[:,None]; S=np.cross(T,out); S/=np.linalg.norm(S,axis=1)[:,None]
        u=np.linspace(-1,1,nw); wd=.058+.03*np.abs(2*t-1)**2; V=(c[:,None]+S[:,None]*(u*1)[None,:,None]*wd[:,None,None]+out[:,None]*(.008*np.sin(u*7+t[:,None]*9))[...,None]).reshape(-1,3)
        F=[(i*nw+j,i*nw+j+1,(i+1)*nw+j+1,(i+1)*nw+j) for i in range(m-1) for j in range(nw-1)]
        dm=mat(n+'dup',k['dup'],.55,sheen=.6); o=newmesh(n+'dupatta',V,F,dm); o.data.materials.append(gd); o.data.polygons.foreach_set('material_index',[int(j in(0,nw-2) or i in(0,1,m-3,m-2)) for i in range(m-1) for j in range(nw-1)])
        so=o.modifiers.new('t','SOLIDIFY'); so.thickness=.005
        def dw(V):
            W=np.zeros((len(V),17)); a=np.clip((V[:,2]-h)/(sh-.1-h),0,1); W[:,BI['chest']]=a; W[:,BI['pelvis']]=1-a; return W
        s.dup=s.add(o,dw); s.dupT=np.repeat(t,nw)
    def male_kurta(s,q,h,sh,n):
        k=s.k; wh=mat(n+'btn',k.get('btn','#f0ead8'),.4); L=[(usphere(12,8)[0]*.009+A([0,-q*(.70 if not k.get('belly') else .80)-.012*i*(2.6 if k.get('belly') else .2),sh-.05-i*.055]),usphere(12,8)[1]) for i in range(4)]
        t=np.linspace(-2.6,2.6,30); L.append(tube(np.stack([q*.50*np.sin(t),.0-q*.46*np.cos(t),sh+.045+.0*t],1),.016,8)); s.add(newmesh(n+'coll',*merge(L),mat(n+'coll',k.get('trimc',k['cloth']),.6)),'chest')
    def hair_short(s):
        k=s.k; hc=A(k['hc']); hr=A(k['hr']); R=hr[0]; n=k['name']; hm=mat(n+'hair',k['hairc'],.45)
        def f(P):
            q=(P-hc)/hr; d=q/(np.linalg.norm(q,axis=-1)[...,None]+1e-9); fr=np.clip(-d[...,1],-1,1); ln=np.where(fr>.0,.52-.50*np.clip(.45-fr,0,.45)*1.6,-.38+0*fr); ln=np.where((fr>-.25)&(fr<=0),np.minimum(ln,.16+1.6*fr),ln)
            sh_=ell(P,hc+A([.01,.012,.022]),hr*A([1.07,1.09,1.12])); a=P[...,0]*70/ (R/.17); sh_=sh_-.004*np.sin(a+6*d[...,1]); return np.maximum(sh_,(ln-d[...,2])*.15)
        s.add(mesh(n+'hs',f,hc-hr*1.35,hc+hr*1.45,k['res'],hm,2),'head'); mz=hc[2]+k['mz']*R
        if k.get('beard'):
            def g(P):
                x=np.abs(P[...,0]); top=P[...,2]-(hc[2]-.33*R+1.5*np.maximum(0,x-.60*R)); e=ell(P,(0,hc[1]-hr[1],mz-.03*R),(.36*R,.6*R,.135*R)); return np.maximum(np.maximum(s.headf(P)-.006,top),np.maximum(-e,P[...,1]-(hc[1]+.25*hr[1])))
            s.add(mesh(n+'beard',g,hc-hr*1.3-A([0,.02,.02]),hc+hr*1.3,k['res']*.8,mat(n+'beard',k['beard'],.8),1),'head')
        if k.get('glasses'):
            L=[]
            for x in(-1,1):
                a=np.linspace(0,2*np.pi,41); w,h_=k['eye'][0]*1.35,k['eye'][2]*1.10; sx=np.sign(np.cos(a))*np.abs(np.cos(a))**.45; sz=np.sign(np.sin(a))*np.abs(np.sin(a))**.45; y=hc[1]-hr[1]*1.08; L.append(tube(np.stack([x*k['eyec'][0]*1.02+w*sx,y+a*0+.10*np.abs(x*k['eyec'][0]+w*sx)*.6,hc[2]+k['eyec'][2]+h_*sz],1),.0055,8,False)); L.append(tube([(x*(k['eyec'][0]+w),y+.02,hc[2]+.01),(x*hr[0]*1.03,hc[1]-.02,hc[2]+.012),(x*hr[0]*1.04,hc[1]+.04,hc[2])],.005,6))
            L.append(tube([(-.02,hc[1]-hr[1]*1.11,hc[2]+.008),(0,hc[1]-hr[1]*1.14,hc[2]+.014),(.02,hc[1]-hr[1]*1.11,hc[2]+.008)],.005,6)); s.add(newmesh(n+'gls',*merge(L),mat('frame','#1b1b20',.25,coat=.6)),'head')
    def hair_pagri(s):
        s.hair_short(); k=s.k; hc=A(k['hc']); hr=A(k['hr']); R=hr[0]; n=k['name']; pm=mat(n+'pag',k['pagri'],.75,sheen=.5); gd=mat('gold','#e8a91c',.22,1); L=[]
        for j in range(6):
            a=np.linspace(0,2*np.pi,49); r=R*(1.10-.035*j+.03*(j==1)); tl=.16*(1 if j%2 else -1); L.append(tube(hc+np.stack([r*np.cos(a),r*.95*np.sin(a)+.01,R*(.50+.135*j)+tl*.35*R*np.cos(a)],1),R*(.17-.006*j),10,False))
        L.append((lambda g:(g[0]*A([R*.8,R*.75,R*.42])+hc+A([0,.01,R*1.18]),g[1]))(usphere(24,16))); s.add(newmesh(n+'pagri',*merge(L),pm),'head')
        c=hc+A([0,-hr[1]*1.17,R*.78]); s.add(newmesh(n+'jewel',*merge([(usphere(16,12)[0]*R*.13+c,usphere(16,12)[1])]),mat('ruby','#ff2038',.1,emit=.8,coat=1)),'head'); t=np.linspace(0,1,14); s.add(newmesh(n+'feather',*tube(c+np.stack([.05*R*np.sin(t*3),.12*R*t,R*(.1+.85*t)],1),R*.10*np.sin(np.pi*(t*.9+.08)),8),gd),'head')
        L=[]; mz=hc[2]+k['mz']*R+.17*R
        for x in(-1,1):
            t=np.linspace(0,1,26); X=x*(.03+.62*t-.10*np.clip(t-.75,0,1)*4*(t-.75))*R; Z=mz+R*(-.05*np.sin(t*3.0)+.42*np.clip(t-.45,0,1)**1.4); p=s.surf(np.clip(X,-.8*R,.8*R),Z)-A([0,.035*R,0]); p[:,1]-=.10*R*t; L.append(tube(p,R*(.095*(1-t)**.6+.012),8))
        s.add(newmesh(n+'mous',*merge(L),mat(n+'hair',k['hairc'],.4)),'head')
    # ---------- hands: open and fist versions
    def hands(s,skin):
        k=s.k; J=s.J; q=k['hand']; s.hd={}
        for sd,x in(('L',1),('R',-1)):
            w=J['hand'+sd]; d=nrm(J['tip'+sd]-w); B=np.stack([A([0,-1,0])*1.,np.cross(d,A([0,-1,0])),d],1)  # local x=front(thumb side), y=palm normal, z=down fingers
            for kind in('open','fist'):
                def f(P,kind=kind):
                    p=(P-w)@B; h=ell(p,(0,0,q*.55),(q*.48,q*.27,q*.55)); h=sm(h,cap(p,(0,0,-q*.35),(0,0,q*.2),q*.27),q*.2)
                    for i in range(4):
                        a=(i-1.5)*q*.25; ln=[.62,.72,.68,.52][i]*q; c=[-1,1][x>0]
                        if kind=='open': h=sm(h,sm(cap(p,(a,0,q*.85),(a*1.2,c*q*.05,q*.9+ln*.6),q*.135),cap(p,(a*1.2,c*q*.05,q*.9+ln*.6),(a*1.25,c*q*.16,q*.9+ln),q*.125),.004),q*.06)
                        else: h=sm(h,sm(cap(p,(a,0,q*.85),(a,c*q*.35,q*1.05),q*.15),cap(p,(a,c*q*.35,q*1.05),(a,c*q*.42,q*.6),q*.14),.004),q*.05)
                    h=sm(h,cap(p,(q*.35,0,q*.35),(q*.78,[-1,1][x>0]*q*.12,q*.85),q*.15,q*.12) if kind=='open' else cap(p,(q*.35,0,q*.35),(q*.40,[-1,1][x>0]*q*.45,q*.8),q*.16,q*.13),q*.1); return h
                c=w+d*q*.8; s.hd[sd+kind]=s.add(mesh(k['name']+'hand',f,c-q*2,c+q*2,q*.075,skin,1),'hand'+sd)
    # ---------- posing
    def setface(s,f):
        k=s.k; hc=A(k['hc']); R=k['hr'][0]; g=lambda a,b:f.get(a,b)
        gaze=g('gaze',(0,0)); bl=g('blink',0); wide=g('wide',0); lid=g('lid',k.get('lid',.0)); 
        s.H={}
        for e in s.eyes:
            r=e['r']*(1+.17*wide); c=e['c']; Rg=rz(gaze[0])@rx(-gaze[1]); f2=lambda V,o,sc=1.:s.H.__setitem__(o.name,(o,V*r*sc+c))
            f2(e['V']@Rg.T,e['o']); pp=[]
            bl=g('blink',0) if e['x']<0 else g('blinkL',g('blink',0)); up=np.interp(np.clip(bl+lid,0,1),[0,1],[1.30,-.30])-.28*wide; lo=np.interp(np.clip(bl+g('squint',0),0,1),[0,1],[-1.25,-.34])
            for q,(rr,kk,ob) in zip(((-.30,-1,.34),(.24,-1,-.26)),((.17,.93,'g'),(.075,.985,'g2'))):
                p=Rg@nrm(q); el=math.atan2(p[2],-p[1]); f2(e['GV']*rr*float(np.clip((up-el)/.12,0,1))+p*kk,e[ob])
            f2(e['LV']@rx(-math.pi/2+0).T@rx(math.pi/2-math.pi/2+0).T@np.eye(3),e['up'],1.05)
            # hemisphere pole pointing up/back: rotate so that its edge sits at elevation `up`
            f2(e['LV']@rx(-(math.pi/2+up)).T,e['up'],1.055); f2(e['LV']@rx(math.pi/2-lo).T,e['lo'],1.05)
            f2(e['AV']@rx(-(math.pi/2+up)+math.pi/2).T@np.eye(3),e['lash'],1.0)
        # brows
        br=k['brow']; t=np.linspace(0,1,12)
        for i,x in enumerate((-1,1)):
            ri=g('browin',k.get('bi',0)); ro=g('browout',0); rs=g('brow',0)
            X=x*(br['x0']+(br['x1']-br['x0'])*t)*R; Z=hc[2]+(br['z']+rs*.16+ri*.16*(1-t)**1.5+ro*.12*t+br['arc']*np.sin(np.pi*t**.8))*R
            P=s.surf(X,Z)-A([0,br['r']*R*.35,0]); V,_=tube(P,br['r']*R*(1-.75*t**2)*np.minimum(1,.55+t*3),8); s.H[s.brow[i].name]=(s.brow[i],V)
        # mouth
        o=g('open',0); w=(k['mw']*(1+.32*g('wideM',0)-.45*g('oo',0)))*R; sm_=g('smile',k.get('sm',.0)); mz=hc[2]+k['mz']*R; mx=g('skew',0)*R*.08
        u=np.linspace(-1,1,s.gu); arc=np.sqrt(np.clip(1-np.abs(u)**2.4,0,1)); cz=sm_*(np.abs(u)**1.8-.35)*.24*R; H=(o*.42)*R*(1+.25*g('oo',0)); top=mz+cz+arc*H*.28+.001; bot=mz+cz-arc*H*.80-.001; X=u*w+mx
        def patch(a,b,off): 
            v=np.linspace(0,1,s.gv)[:,None]; return s.surf(np.broadcast_to(X,(s.gv,s.gu)),a+(b-a)*v).reshape(-1,3)-A([0,off,0])
        s.H[s.mo[0].name]=(s.mo[0],patch(bot,top,.0015)); th=np.minimum(top-bot,.085*R*min(1,o*4)); tt=np.where(arc>.35,th,0)*min(1,max(0,(arc.min()+1))); s.H[s.mo[1].name]=(s.mo[1],patch(top-tt*np.clip((arc-.35)/.3,0,1),top,.0028))
        tg=np.clip((arc-.45)/.4,0,1)*(top-bot)*.38*min(1,o*2); s.H[s.mo[2].name]=(s.mo[2],patch(bot,bot+tg,.0024))
        lx=np.concatenate([X,X[::-1][1:]]); lz=np.concatenate([top,bot[::-1][1:]]); P=s.surf(lx,lz)-A([0,.002,0]); lr=k.get('lipr',.028)*R; V,_=tube(P,lr*np.concatenate([.5+.5*arc,(.5+.65*arc)[::-1][1:]]),8,False); s.H[s.lip.name]=(s.lip,V)
    def limb(s,a,l1,l2,tgt,pole):
        d=tgt-a; L=np.linalg.norm(d); L=min(max(L,abs(l1-l2)+1e-3),(l1+l2)*.9995); d=nrm(d); p=nrm(A(pole,float)-d*(A(pole,float)@d)); c=(l1*l1+L*L-l2*l2)/(2*l1*L); c=np.clip(c,-1,1); k=a+d*l1*c+p*l1*math.sqrt(1-c*c); return k,a+d*L
    def pose(s,p):
        """p: pos, yaw, tilt(R3), hipz, spine/chest/head (pitch,yaw,roll), handL/R world or local target, footL/R, elbow poles, face, scale"""
        J=s.J; k=s.k; g=lambda a,b:p.get(a,b); M={}
        sc=A(g('scale',(1,1,1)),float); R0=rz(g('yaw',0))@g('tilt',np.eye(3)); root=A(g('pos',(0,0,0)),float)
        E=lambda q:rz(q[1])@rx(q[0])@ry(q[2])
        ph=J['pelvis']+A(g('hips',(0,0,0)),float); Rp=E(g('pelvis',(0,0,0))); Rs=Rp@E(g('spine',(0,0,0))); Rc=Rs@E(g('chest',(0,0,0))); Rn=Rc@E(g('neck',(0,0,0))); Rh=Rn@E(g('head',(0,0,0)))
        ps=ph+Rp@(J['spine']-J['pelvis']); pc=ps+Rs@(J['chest']-J['spine']); pn=pc+Rc@(J['neck']-J['chest']); pd=pn+Rn@(J['head']-J['neck'])
        for b,r,o in(('pelvis',Rp,ph),('spine',Rs,ps),('chest',Rc,pc),('neck',Rn,pn),('head',Rh,pd)): M[b]=(r,o)
        for sd,x in(('L',1),('R',-1)):
            S=pc+Rc@(J['uarm'+sd]-J['chest']+A(g('shr'+sd,(0,0,0)),float)); t=g('hand'+sd,None); t=A((x*(k['shx']+.36*k['ua']),-.12*k['ua'],k['sh']-(k['ua']+k['fa'])*.96),float) if t is None else A(t,float)
            if g('world'+sd,False): t=np.linalg.solve(R0@np.diag(sc),t-root)
            pole=A(g('pole'+sd,(x*.5,1,-.2)),float); kn,en=s.limb(S,k['ua'],k['fa'],t,pole); rd=nrm(J['farm'+sd]-J['uarm'+sd]); rp=A([0,1,0])
            be=nrm(kn-(S+en)/2+pole*1e-3); BR=basis(rd,rp).T; Ru=basis(kn-S,be)@BR; Rf=basis(en-kn,be)@BR; M['uarm'+sd]=(Ru,S); M['farm'+sd]=(Rf,kn); M['hand'+sd]=(Rf@(g('hrot'+sd,np.eye(3))),en)
            T=pd*0+ph+Rp@(J['thigh'+sd]-J['pelvis']); f=g('foot'+sd,None); f=J['foot'+sd] if f is None else A(f,float)
            fy,fp=g('footyaw'+sd,0),g('footpitch'+sd,0)
            kp=rz(fy)@A([x*.12,-1,0]); kn,en=s.limb(T,k['hip']-.02-k['knee'],k['knee']-k['ank'],f,kp); be=nrm(kn-(T+en)/2+kp*1e-3); BR=basis((0,0,-1),(0,-1,0)).T
            M['thigh'+sd]=(basis(kn-T,be)@BR,T); M['shin'+sd]=(basis(en-kn,be)@BR,kn); M['foot'+sd]=(rz(fy)@rx(fp),en)
        s.M=M; s.R0=R0; s.root=root; s.sc=sc; s.setface(g('face',{}))
        RR=np.stack([M[b][0] for b in BN]); OO=np.stack([M[b][1]-M[b][0]@J[b] for b in BN])
        G=lambda X:(X*sc)@R0.T+root
        jig=A(g('jig',(0,0,0)),float)
        for o,V,W in s.parts:
            X=np.einsum('nb,bij,nj->ni',W,RR,V)+W@OO
            if o.name==getattr(s,'hairo',o).name and jig.any(): X=X+jig*np.clip((V[:,2:3]-k['hc'][2])/k['hr'][2]+.4,0,2)
            if getattr(s,'dup',None) is o: 
                tl=np.clip(np.abs(2*s.dupT-1)-.55,0,1)[:,None]/.45; tm=g('t',0); X=X+tl**1.5*(A(g('wind',(0,.03,0)))+A([.02*math.sin(tm*3.1),.02*math.sin(tm*4.3+1),0])+np.stack([.012*np.sin(V[:,2]*22+tm*7),.02*np.sin(V[:,2]*17+tm*6),0*V[:,2]],1))
            s.put(o,G(X))
        Rh,O=M['head'][0],M['head'][1]-M['head'][0]@J['head']
        for o,V in s.H.values(): s.put(o,G(V@Rh.T+O))
        for sd in'LR':
            fi=g('fist'+sd,False)
            for kd in('open','fist'): s.hd[sd+kd].hide_render=(kd=='fist')!=bool(fi)
    def put(s,o,X): o.data.vertices.foreach_set('co',np.ascontiguousarray(X,dtype=np.float32).ravel()); o.data.update()
    def world(s,b,off=(0,0,0)):
        r,o=s.M[b]; return ((o+r@A(off,float))*s.sc)@s.R0.T+s.root
    def objs(s): return [q[0] for q in s.parts]+[o for o,_ in s.H.values()]
QASIM=dict(name='qasim',res=.0065,hip=.27,sh=.485,neck=.515,shx=.105,ua=.125,fa=.115,hipx=.055,knee=.155,ank=.05,hc=(0,-.01,.745),hr=(.232,.205,.21),nr=.055,skin='#c68a5a',eye=(.066,.050,.078),eyec=(.092,-.158,.012),
  hairc='#1d0f0a',hairt='curly',lip='#a4583f',lipr=.02,mw=.27,mz=-.56,sm=.1,brow=dict(x0=.13,x1=.66,z=.44,arc=.07,r=.082),bi=-.62,lid=.10,body='hoodie',cloth='#17171d',trim='#d81f2b',pants='#24262f',bw=.112,emblem=1,kara=1,
  shoe=.062,shoec='#f4f2ee',solec='#ffffff',strp='#d81f2b',hand=.068)
SAKINA=dict(QASIM,name='sakina',res=.007,hip=.60,sh=.93,neck=.985,shx=.115,ua=.20,fa=.18,hipx=.062,knee=.33,ank=.06,hc=(0,-.01,1.175),hr=(.172,.16,.178),nr=.042,skin='#d39b72',eye=(.043,.034,.052),eyec=(.068,-.126,.004),hairc='#20120c',hairt='long',lip='#b8604f',mw=.27,
  brow=dict(x0=.17,x1=.64,z=.47,arc=.10,r=.045),bi=0,lid=.05,lash=1.0,cloth='#219b8b',trim='#17786c',pants='#23404f',bw=.118,emblem=0,kara=0,shoe=.066,solec='#ffffff',strp='#219b8b',hand=.055)
MAMA=dict(name='mama',res=.0075,hip=.80,sh=1.20,neck=1.265,shx=.135,ua=.25,fa=.225,hipx=.075,knee=.43,ank=.07,hc=(0,-.01,1.47),hr=(.178,.165,.188),nr=.040,skin='#b87a50',eye=(.042,.033,.049),eyec=(.070,-.130,.004),hairc='#100908',hairt='bun',lip='#a83c4a',lipr=.036,mw=.27,mz=-.56,sm=.15,
  brow=dict(x0=.17,x1=.66,z=.46,arc=.11,r=.042),lid=.10,lash=1.25,nose=.95,body='kurta',cloth='#177d78',dup='#e8498a',pants='#f1ebe0',bw=.135,hem=.44,shoe=.072,shoec='#7a3222',solec='#4a1d12',strp='#e8a91c',hand=.060)

BABA=dict(MAMA,name='baba',hip=.84,sh=1.29,neck=1.355,shx=.155,ua=.265,fa=.235,hipx=.08,knee=.45,hc=(0,-.01,1.565),hr=(.176,.165,.192),nr=.052,skin='#bd8054',eye=(.037,.030,.041),hairc='#14100e',hairt='short',lip='#9a5a45',lipr=.026,brow=dict(x0=.17,x1=.70,z=.47,arc=.07,r=.062),lash=.5,nose=1.15,
  cloth='#8b929c',trimc='#767d87',pants='#ece7da',bw=.150,hem=.58,male=1,beard='#2a1c15',glasses=1,shoec='#5a3726',solec='#2a1810',strp='#3a2418',hand=.066,jhumka=0)
SETH=dict(MAMA,name='seth',hip=.72,sh=1.13,neck=1.185,shx=.185,ua=.235,fa=.205,hipx=.095,knee=.39,hc=(0,-.02,1.40),hr=(.198,.18,.19),nr=.075,skin='#c98f5e',eye=(.040,.032,.042),eyec=(.074,-.142,.012),iris='#2f3d18',iris2='#7c8a2c',pup=.8,hairc='#15100d',hairt='pagri',lip='#8c4438',lipr=.026,mw=.34,mz=-.60,
  brow=dict(x0=.10,x1=.74,z=.40,arc=.10,r=.095),bi=-.6,lash=.4,lid=.22,nose=1.7,cloth='#c08a1e',trimc='#6d1f28',btn='#ffd34d',pants='#5b2a30',pagri='#8f1f34',bw=.175,hem=.50,male=1,belly=1,shoec='#6d1f28',solec='#2a0f12',strp='#e8a91c',hand=.070)
