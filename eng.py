"""Susuman 3D episode engine: cast, sets, props, acting and camera helpers."""
import os,sys,json,math
import shots as Z
from shots import *
from setmela import *
from cast import *
from cast import _M
V=os.environ.get('VERT')=='1'
CUR=[]
G=globals()
def talk(sh,who,t):
    for w,k,a in CUR:
        i=(t-a)*FPS; e=Z.ENV[k]
        if w==who and 0<=i<len(e['o'])-1:
            j=int(i); f=i-j; c=e['c'][j]; v=e['o'][j]*(1-f)+e['o'][j+1]*f; return dict(open=.10+.80*v,wideM=max(0,c)*.6,oo=max(0,-c)*.55)
    return {}
Z.talk=talk
_cs=Z.camset
def camset(p,to,lens,f=None,fd=None,shake=(0,0),roll=0):
    _cs(p,to,lens*(1.5 if V else 1),f,fd,shake)
    q=A(to,float); bk=A(p,float)-q; bk[2]=0; bk=nrm(bk); rt=np.cross([0,0,1.],bk); Z.key.location=q-1.7*rt+2.4*bk+A([0,0,1.9]); aim(Z.key,q); Z.fil.location=q+2.6*rt+2.0*bk+A([0,0,.7]); aim(Z.fil,q)
    if roll: Z.cam.rotation_euler.rotate_axis('Z',roll)
Z.camset=camset
def ease(t,a,b): return st(t,a,b)
def orbit(c,r,a,z): return A([c[0]+r*math.sin(a),c[1]-r*math.cos(a),z])
# ------------------------------------------------------------ poses (body-relative)
def H(k,a,b,c):
    if k['name']=='qasim' and c>1: a,b,c=(math.copysign(2.5,a),-.30,1+.50*(c-1)) if abs(a)>1 else (math.copysign(max(.55,abs(a)),a),-1.0,.98)
    return A([a*k['shx'],b*(k['ua']+k['fa']),k['hip']+c*(k['sh']-k['hip'])])
def idl(k,x): return A([x*(k['shx']+.36*k['ua']),-.12*k['ua'],k['sh']-(k['ua']+k['fa'])*.96])
PO={ # (left),(right) hand, (fistL,fistR), poles
 'idle':(None,None,0,0),'hips':((1.45,-.10,.22),(-1.45,-.10,.22),1,1),'point':(None,(-.75,-.95,1.05),0,0),'pointL':((.75,-.95,1.05),None,0,0),'pointup':(None,(-2.1,-.50,1.30),0,0),
 'up':((2.35,-.3,1.80),(-2.35,-.3,1.80),0,0),'cheer':((2.0,-.4,1.70),(-2.0,-.4,1.70),1,1),'shock':((.66,-.72,1.10),(-.66,-.72,1.10),0,0),'hero':((1.45,-.10,.25),(-2.15,-.30,1.85),1,1),'fold':((-.45,-.52,.55),(.45,-.60,.66),1,1),
 'shrug':((2.2,-.45,.70),(-2.2,-.45,.70),0,0),'hold':((.62,-.80,.62),(-.62,-.80,.62),0,0),'cry':((.85,-.62,1.30),(-.85,-.62,1.30),1,1),'pray':((.12,-.72,.95),(-.12,-.72,.95),0,0),'think':((-.30,-.50,.42),(-.15,-.62,1.12),0,1),
 'fly':((.55,.30,-.10),(-1.9,-.35,1.72),1,1),'kara':((.10,-.78,.98),(-.35,-.80,.92),0,1),'lift':((.95,-.30,2.0),(-.95,-.30,2.0),0,0),'steer':((.8,-.8,.5),(-.8,-.8,.5),1,1),'back':((.35,.45,.05),(-.35,.45,.05),0,0),'wave':(None,(-2.1,-.35,1.65),0,0),'reach':((.45,-.98,.85),(-.45,-.98,.85),0,0)}
EM={'neutral':dict(smile=.1),'happy':dict(smile=.85,open=.12,brow=.2,squint=.25),'laugh':dict(smile=1,open=.6,wideM=.5,squint=.6,blink=.35,brow=.2),'sad':dict(smile=-.7,browin=.6,lid=.2),'worry':dict(smile=-.4,browin=.55,wide=.4,open=.08),'shock':dict(wide=1,brow=.35,browin=.35,open=.55,oo=.5,smile=-.2),
 'angry':dict(smile=-.5,browin=-.55,brow=-.12,lid=.2,squint=.25),'smug':dict(smile=.65,browin=-.35,lid=.32,skew=.5),'evil':dict(smile=.95,open=.35,wideM=.5,browin=-.7,lid=.2),'cry':dict(smile=-1,open=.7,wideM=.5,browin=.75,blink=.85),'proud':dict(smile=.6,browin=-.2,brow=.1,lid=.05),'soft':dict(smile=.55,browin=.3,lid=.22),'awe':dict(smile=.35,open=.35,wide=.9,brow=.35,browin=.2),'tired':dict(smile=-.35,lid=.45,browin=.4),'wink':dict(smile=.9,open=.1,blinkL=1,skew=-.5),'det':dict(smile=.1,browin=-.45,lid=.12)}
def PL_(n,s_):
    if n in('up','cheer','wave','pointup','hero','fly','point','pointL'): return A([.35*s_,.45,-1.]) if not(n=='hero' and s_>0) else A([1,.55,-.3])
    return A([s_,.55,-.5])
def seq(t,L,b=.26):
    L=[(0,L)] if isinstance(L,str) else L; cur=L[0][1]; prv=cur; T0=-9
    for a,n in L:
        if t>=a: prv,cur,T0=(cur if a>L[0][0] else n),n,a
    return prv,cur,min(1,max(0,(t-T0)/b)) if T0>0 else 1.
def hd(P,z=0): return P.world('head',A([0,0,P.k['hc'][2]-P.k['neck']-.02+z]))
def act(P,t,pos=(0,0,0),yaw=0,pose='idle',em='neutral',look=None,who=None,walk=None,hop=(),kneel=0,lean=0,tilt=0,roll=0,side=0,fly=0,run=0,face=None,wind=(0,.03,0),ph=0,shake=0,hsc=1,scale=1,b=.28,feet=None,head=(0,0,0)):
    k=P.k; pos=A(pos,float); p0,p1,x=seq(t,pose,b); e0,e1,y=seq(t,em,.22); x=min(1.12,back(x)) if x<1 else 1.; y=y*y*(3-2*y)
    def hand(n,i,s_): h=PO[n][i]; return idl(k,s_) if h is None else H(k,*h)
    hl=hand(p0,0,1)*(1-x)+hand(p1,0,1)*x; hr=hand(p0,1,-1)*(1-x)+hand(p1,1,-1)*x; fl,fr=PO[p1 if x>.5 else p0][2:4]
    F0,F1=EM[e0],EM[e1]; f={q:F0.get(q,0)*(1-y)+F1.get(q,0)*y for q in set(F0)|set(F1)}
    if 'lid' not in f: f['lid']=k.get('lid',0)
    tk=talk('',who,t) if who else {}; amp=tk.get('open',0)
    if tk: f.update(open=max(tk['open'],0),oo=tk['oo'],wideM=max(f.get('wideM',0)*.5,tk['wideM']))
    f['blink']=max(f.get('blink',0),bl(t,ph+.7,2.7+.3*(ph%1)))
    if face: f.update(face)
    if amp: hl=hl+A([0,-.03,.05])*amp*math.sin(t*7+ph); hr=hr+A([0,-.04,.07])*amp*math.sin(t*6.1+ph+1)
    if p1=='wave': hr=hr+A([.12*math.sin(t*11),0,0])*k['shx']/.12
    ft={}; bob=0; sw=0
    if walk:
        a,q0,b_,q1=walk; u=min(max((t-a)/(b_-a),0),1); q0,q1=A(q0,float),A(q1,float); pos=q0+(q1-q0)*u; mv=0<u<1
        d=q1-q0; 
        if mv: yaw=math.atan2(d[0],-d[1])
        L=np.linalg.norm(d)/(b_-a); stp=(.30 if not run else .42)*k['hip']; w=2*math.pi*L/(4*stp); c=t*w
        if mv:
            sw=1; ft=dict(footL=(k['hipx'],-stp*math.sin(c),k['ank']+.45*stp*max(0,math.cos(c))),footR=(-k['hipx'],stp*math.sin(c),k['ank']+.45*stp*max(0,-math.cos(c))),footpitchL=.5*max(0,-math.sin(c))*.8,footpitchR=.5*max(0,math.sin(c))*.8); bob=.035*k['hip']*abs(math.cos(c))*(1+run)
            s_=.42*(k['ua']+k['fa']); 
            if p1=='idle': hl=hl+A([0,s_*math.sin(c),.18*s_*(1+run*2)]); hr=hr+A([0,-s_*math.sin(c),.18*s_*(1+run*2)]); fl=fr=1
    j=0; sq=1
    for h in hop:
        a,ht,du=h if isinstance(h,tuple) else (h,.10,.32); u=(t-a)/du
        if 0<u<1: j+=4*ht*u*(1-u); sq*=1+.05*math.sin(math.pi*u)
        elif 1<=u<1.4 or -.3<u<=0: sq*=1-.06
    pos=pos+A([0,0,j]); idz=-.008*(1+math.sin(t*2.1+ph))*k['hip']/.6
    hw=(0,0)
    if look is not None:
        T=look if not isinstance(look,Person) else hd(look); hpos=pos+A([0,0,k['hc'][2]*scale]); d=A(T,float)-hpos; ya=(math.atan2(d[0],-d[1])-yaw+math.pi)%(2*math.pi)-math.pi; pi_=math.atan2(d[2],math.hypot(d[0],d[1])); ya=np.clip(ya,-1.25,1.25); pi_=np.clip(pi_,-.8,.8); hw=(ya*.62,pi_*.55); f['gaze']=(float(np.clip(ya*.42,-.42,.42)),float(np.clip(pi_*.5,-.32,.32)))
    if feet: ft.update(feet)
    kn=kneel*k['hip']*.36; sk=shake*.012*math.sin(t*42)
    if kneel: ft.setdefault('footL',(k['hipx']*1.2,-.16*k['hip']*kneel,k['ank'])); ft.setdefault('footR',(-k['hipx']*1.2,.14*k['hip']*kneel,k['ank']))
    if fly: ft=dict(footL=(k['hipx'],.10,k['ank']+.10*k['hip']+.03*math.sin(t*8)),footR=(-k['hipx'],.05,k['ank']+.03*math.sin(t*8+2)),footpitchL=.9,footpitchR=.9)
    lk_t=tilt; hl=hl-A([0,0,kn]); hr=hr-A([0,0,kn])
    P.pose(dict(t=t,pos=pos,yaw=yaw,tilt=rx(lk_t)@ry(roll),scale=(scale/math.sqrt(sq),scale/math.sqrt(sq),scale*sq),hips=(side*.5+sk,0,bob+idz-kn),pelvis=(0,.10*math.sin(t*1.1+ph)*(not sw),side),spine=(.6*lean+.02*math.sin(t*2.1+ph),0,-side*.8+sk),chest=(.4*lean+.03*amp,.05*math.sin(t*1.3+ph)*(not sw),0),
      head=(-hw[1]-.6*lean*(look is None)*.3+.07*amp*math.sin(t*8.3+ph)+head[0]-lk_t*.75*(fly>0),hw[0]+head[1],.045*math.sin(t*1.7+ph)+head[2]),handL=hl,handR=hr,fistL=bool(fl),fistR=bool(fr),poleL=PL_(p0,1)*(1-min(x,1))+PL_(p1,1)*min(x,1),poleR=PL_(p0,-1)*(1-min(x,1))+PL_(p1,-1)*min(x,1),face=f,wind=wind,jig=(.004*math.sin(t*9)*(amp+.2),0,-.25*(sq-1)),**ft))
# ------------------------------------------------------------ particles
class Pts:
    def __init__(s,name,n,m,k=8,sm_=True): g=ball((0,0,0),1,k); s.n=n; s.b=np.tile(g[0],(n,1)); s.k=len(g[0]); s.o=newmesh(name,*merge([g]*n),m,sm_); s.o.hide_render=True
    def set(s,c,r,st_=(1,1,1)):
        c=np.asarray(c,float); r=np.broadcast_to(r,(len(c),)); X=np.zeros((s.n,3)); R=np.zeros(s.n); X[:len(c)]=c; R[:len(c)]=r; put(s.o,s.b*np.repeat(R,s.k)[:,None]*A(st_)+np.repeat(X,s.k,0)); s.o.hide_render=len(c)==0 or float(np.max(r))<=1e-5
    def off(s): s.o.hide_render=True
def put(o,X): o.data.vertices.foreach_set('co',np.ascontiguousarray(X,dtype=np.float32).ravel()); o.data.update()
def watermat():
    m=mat('water','#4db8f5',.06,coat=1); m.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.82; return m
class Hero:
    def __init__(s,P,ln,col,nm,crs=1.):
        s.P=P; s.cape=Cape(P,ln,col); s.crn=crown(); s.crs=crs; s.nm=nm; s.aura,s.k=dsc('aura'+nm,'#ffc03a' if nm!='m' else '#ff9ad0',2.2); s.ring,s.rk=dsc('ring'+nm,'#fff0b8',5,16,.6); m=mat('spark','#ffd24a',.4,emit=14); m.cycles.emission_sampling='NONE'; s.sp=Pts('sp'+nm,40,m,6); s.r=np.random.default_rng(5).uniform(0,1,(40,5)); s.off()
        pl=bpy.data.lights.new('g'+nm,'POINT'); pl.color=(1,.68,.22); pl.shadow_soft_size=.25; s.l=bpy.data.objects.new('g'+nm,pl); C.scene.collection.objects.link(s.l); s.l.hide_render=True
    def off(s):
        for o in(s.cape.o,s.crn,*s.crn.children,s.aura,s.ring): o.hide_render=True
        s.sp.off(); 
        if hasattr(s,'l'): s.l.hide_render=True
    def on(s,t,k=1.,flash=0,wind=(0,.8,.2),aura=1.,step=True):
        P=s.P; z0=P.k['hc'][2]; sz=z0/.745
        for o in(s.cape.o,s.crn,*s.crn.children): o.hide_render=k<=0
        s.aura.hide_render=aura<=0 or k<=0; s.ring.hide_render=flash<=0
        c=P.world('chest'); up=nrm(P.world('head',A([0,0,1.]))-P.world('head')); s.crn.location=P.world('head',A([0,.015,(P.k['hc'][2]-P.k['neck']-.02)+P.k['hr'][2]*(1.27 if P is Q else 1.13)])); s.crn.rotation_euler=Vector((0,0,1)).rotation_difference(Vector(up)).to_euler(); s.crn.scale=(max(k,.01)*s.crs*float(P.sc[0]),)*3
        v=nrm(c-A(Z.cam.location)); s.aura.location=c+v*(.75 if P is Q else .6); aim(s.aura,Z.cam.location); s.aura.rotation_euler.rotate_axis('Z',t*.35); q=(1.2+.06*math.sin(t*6))*(k+1.2*flash)*sz**.6*aura; s.aura.scale=(q,)*3; s.k.inputs[1].default_value=.5*min(1,k)
        r=s.r; ph=(r[:,0]+t*(.35+.5*r[:,1]))%1; an=r[:,2]*6.28+t*(1+r[:,3]); rr=(.32+.35*r[:,4])*(1+flash)*sz**.6; sz_=.009*np.sin(np.pi*ph)*(.5+r[:,3])*k*sz**.4; s.sp.set(np.stack([rr*np.cos(an),rr*np.sin(an),(-.42+1.25*ph)*sz**.8],1)+c,sz_)
        if flash>0: s.ring.location=c+v*.4; aim(s.ring,Z.cam.location); s.ring.scale=((1-flash)*3+.6,)*3; s.rk.inputs[1].default_value=flash
        s.l.location=c+A([-.15,-.55,.25]); s.l.data.energy=4.5*min(k,1)*(aura>0)+85*flash; s.l.hide_render=False
        if step: s.cape.step(1/FPS,wind,t)
# ------------------------------------------------------------ props
class Cat:
    def __init__(s):
        o=mat('catw','#f8f1e4',.8,sheen=.5); g=mat('cato','#ee9440',.8,sheen=.5); bk=mat('catb','#17120f',.3); pk=mat('catp','#ec8c93',.6); gr=mat('cate','#79c24a',.15,coat=1); wh=mat('eyewhite','#fff',.12); s.r=bpy.data.objects.new('cat',None); s.h=bpy.data.objects.new('cath',None); s.h.parent=s.r; s.h.location=(0,-.045,.245)
        for e in(s.r,s.h): C.scene.collection.objects.link(e)
        def f(P):
            d=ell(P,(0,.02,.115),(.085,.10,.125))
            for x in(-1,1): d=sm(d,cap(P,(x*.04,-.075,.03),(x*.035,-.05,.15),.026,.03),.02); d=sm(d,ell(P,(x*.075,.04,.05),(.045,.08,.055)),.02)
            return d
        a=mesh('catbody',f,(-.16,-.14,-.01),(.16,.16,.27),.007,o,1); a.parent=s.r; b=mesh('catpatch',lambda P:np.maximum(f(P)-.003,ell(P,(.03,.09,.17),(.08,.08,.09))),(-.16,-.14,0),(.16,.18,.28),.007,g,1); b.parent=s.r
        def hf(P):
            d=ell(P,(0,0,.06),(.105,.088,.088)); d=sm(d,ell(P,(0,-.07,.035),(.045,.035,.03)),.03)
            for x in(-1,1): d=sm(d,cap(P,(x*.062,.01,.115),(x*.082,.012,.165),.034,.006),.012)
            return d
        c=mesh('cathead',hf,(-.15,-.14,-.05),(.15,.12,.20),.006,o,1); c.parent=s.h; c=mesh('cathp',lambda P:np.maximum(hf(P)-.003,ell(P,(.07,.0,.13),(.07,.09,.075))),(-.15,-.14,-.05),(.16,.12,.20),.006,g,1); c.parent=s.h; s.ey=[]
        for x in(-1,1):
            for r,y,m in((.031,-.070,wh),(.026,-.078,gr),(.015,-.094,bk)): e=newmesh('ce',*(lambda q:(q[0]*A([1,.6,1.15])*r,q[1]))(ball((0,0,0),1,18)),m); e.parent=s.h; e.location=(x*.043,y,.075); s.ey.append(e)
        e=newmesh('cn',*ball((0,-.106,.044),.011,10),pk); e.parent=s.h; L=[tube([(x*.02,-.10,.036+z*.006),(x*.075,-.105,.036+z*.02),(x*.115,-.09,.035+z*.032)],.0016,5) for x in(-1,1) for z in(-1,0,1)]; e=newmesh('cw',*merge(L),bk); e.parent=s.h; s.tl=newmesh('ct',*tube(np.zeros((14,3))+np.arange(14)[:,None]*.01,.02,8),g); s.tl.parent=s.r
    def set(s,pos,yaw,t,hy=0,hp=0,hr_=0,show=True,sc=1.):
        for o in[*s.r.children_recursive]: o.hide_render=not show
        s.r.location=pos; s.r.rotation_euler=(0,0,yaw); s.r.scale=(sc,)*3; s.h.rotation_euler=(-hp,hr_,hy); b=max(.08,1-bl(t,.4,2.3)); 
        for e in s.ey: e.scale=(1,1,b)
        u=np.linspace(0,1,14); put(s.tl,tube(np.stack([.06*np.sin(u*2.5)+.07*u*math.sin(t*2.6),.09+.13*u-.05*u*u,.035+.20*u**1.6],1),.022*(1-.45*u),8)[0])
class Obj:   # simple rigid prop made of (material,geometry) pieces
    def __init__(s,name,B): s.r=bpy.data.objects.new(name,None); C.scene.collection.objects.link(s.r); s.o=B.out(name); [setattr(o,'parent',s.r) for o in s.o]
    def set(s,pos=(0,0,0),rot=(0,0,0),sc=1,show=True):
        s.r.location=pos; s.r.rotation_euler=rot; s.r.scale=(sc,)*3
        for o in s.o: o.hide_render=not show
def ring3(R,r,k=10,n=40): t=np.linspace(0,2*np.pi,n); return tube(np.stack([R*np.cos(t),R*np.sin(t),0*t],1),r,k,False)
def oldkara():
    m=mat('karag','#ffc928',.2,1,emit=.3); B=Bag(); B.add('karag',ring3(.048,.0085)); o=Obj('okara',B)
    def glow(v): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v
    o.glow=glow; return o
def sandook():
    mat('tr','#7a3b1d',.55); B=Bag(); L=Bag(); w,d,h=.36,.22,.20; mat('gold','#e8a91c',.3,1); mat('velvet','#8c1733',.9,sheen=.6)
    for c,q in(((0,-d,h/2),(w,.018,h/2)),((0,d,h/2),(w,.018,h/2)),((-w,0,h/2),(.018,d,h/2)),((w,0,h/2),(.018,d,h/2)),((0,0,.02),(w,d,.02))): B.add('tr',box(c,q))
    B.add('velvet',ball((0,0,0),1,18)) if 0 else B.add('velvet',box((0,0,.10),(w-.02,d-.02,.03)))
    for x in(-.24,.24): B.add('gold',box((x,-d-.012,h/2),(.022,.010,h/2)))
    B.add('gold',box((0,-d-.02,h-.04),(.045,.014,.045))); a=np.linspace(0,math.pi,14); V=[];F=[]
    for x in(-w-.02,w+.02): V+= [(x,-(d+.02)*math.cos(q)-d,.13*math.sin(q)) for q in a]
    F=[(i,i+1,14+i+1,14+i) for i in range(13)]+[tuple(range(14))[::-1],tuple(range(14,28))]; L.add('tr',(A(V),F)); 
    for x in(-.24,.24): L.add('gold',tube([(x,-(d+.025)*math.cos(q)-d,.135*math.sin(q)) for q in a],.014,6))
    b,l=Obj('sbox',B),Obj('slid',L)
    def set_(pos,op,show=True): b.set(pos,show=show); l.set(A(pos)+A([0,d,h]),(-op*1.9,0,0),show=show)
    return set_
def bucket(cn='blue2',water=True):
    B=Bag(); n=28; a=np.linspace(0,2*np.pi,n,endpoint=False); V=np.concatenate([np.stack([r*np.cos(a),r*np.sin(a),0*a+z],1) for r,z in((.085,0),(.125,.22),(.115,.22),(.078,.012))]); B.add(cn,(V,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(3) for j in range(n)]+[tuple(range(n))[::-1],tuple(range(3*n,4*n))])); B.add('cream',(ring3(.125,.008,8)[0]+A([0,0,.22]),ring3(.125,.008,8)[1]))
    t=np.linspace(0,math.pi,16); B.add('steel',tube(np.stack([.125*np.cos(t),.0*t-.05*np.sin(t),.20+.13*np.sin(t)],1),.005,6)); 
    if water: watermat(); B.add('water',(np.stack([.108*np.cos(a),.108*np.sin(a),0*a+.17],1),[tuple(range(n))]))
    return Obj('bucket',B)
_BT=[]
def bottle():   # Baba's water bottle (one shared object)
    if not _BT:
        B=Bag(); n=28; a=np.linspace(0,2*np.pi,n,endpoint=False); mat('btl','#4fb4ea',.12,coat=1); mat('lbl','#ffffff',.5)
        pr=((.001,0),(.052,.004),(.058,.03),(.058,.17),(.048,.205),(.024,.235),(.022,.255),(.001,.256)); lathe=lambda P: (np.concatenate([np.stack([r*np.cos(a),r*np.sin(a),0*a+z],1) for r,z in P]),[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(P)-1) for j in range(n)])
        B.add('btl',lathe(pr)); B.add('lbl',lathe(((.0588,.075),(.0605,.078),(.0605,.128),(.0588,.131)))); B.add('red2',lathe(((.030,.243),(.033,.246),(.033,.283),(.028,.290),(.001,.291))))
        _BT.append(Obj('bottle',B))
    return _BT[0]
def tanker():
    B=Bag(); mat('tk','#2c6fb3',.35,coat=.5); mat('tkd','#1b2028',.6); mat('chrome','#dfe5ea',.15,1); mat('glass','#9fd0e8',.05,coat=1); mat('lampy','#ffe9a8',.3,emit=3)
    x=np.linspace(-1.25,1.25,14); r=.62*np.minimum(1,(1-(np.abs(x)/1.33)**8))**.5; B.add('tk',tube(np.stack([x,0*x,0*x+1.25],1),r,36)); 
    for q in(-1.0,-.35,.35,1.0): B.add('yel',(lambda g:(g[0][:,[2,0,1]]+A([q,0,1.25]),g[1]))(ring3(.628,.022,8,48)))
    B.add('tkd',box((.25,0,.56),(1.75,.42,.07))); B.add('red2',box((1.95,0,1.0),(.42,.56,.52))); B.add('red2',box((2.42,0,.80),(.16,.54,.28))); B.add('glass',box((2.06,-.565,1.24),(.24,.012,.20))); B.add('glass',box((2.375,0,1.28),(.012,.46,.20))); B.add('chrome',box((2.60,0,.60),(.05,.58,.07)))
    for y in(-.4,.4): B.add('lampy',ball((2.59,y,.86),.08,14))
    for wx in(-.85,-.25,1.95):
        for y in(-.50,.50): B.add('tkd',(lambda g:(g[0][:,[0,2,1]]+A([wx,y,.33]),g[1]))(ring3(.24,.105,12))); B.add('chrome',ball((wx,y*1.06,.33),.12,14))
    B.add('chrome',tube([(-1.32,0,1.0),(-1.55,0,1.0),(-1.6,0,.9)],.05,10)); B.add('yel',ball((0,0,1.92),.14,16))
    return Obj('tanker',B)
def mkset(kind,night):
    r=np.random.default_rng(11); P={'wallst':'#f2b28c','red2':'#d9322e','cream':'#fbeccb','teal2':'#1f9c94','yel':'#f7b718','pink2':'#ee5a94','blue2':'#3b78d8','grn':'#54ab47','purp':'#8a56c2','wood':'#a5693a','woodd':'#6d4224','org':'#f2802a','steel':'#c9d0d6','wallc':'#f0d3a0','wallb':'#7fb8c9','wallp':'#e9a58c','wallg':'#a9c48f','doorb':'#2f73b8','leaf':'#4c9a3c','leaf2':'#74b84a','trunk':'#7a5232','tankk':'#22262c','pot':'#b85a32','rope':'#d8c49a','winl':'#ffd98a','wind':'#3c5566'}
    for n,c in P.items(): mat(n,c,.75 if n not in('steel',) else .25,1 if n=='steel' else 0)
    if night: b=_M['winl'].node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value=lin('#ffc35a'); b.inputs['Emission Strength'].default_value=4; _M['winl'].cycles.emission_sampling='NONE'
    m=mat('bulbw','#ffd27a',.4,emit=9 if night else 2.5); m.cycles.emission_sampling='NONE'; col=['red2','teal2','yel','pink2','blue2','grn','purp','org']; B=Bag(); w=mat('wire','#30241f',.8)
    fl=mat('floor','#cf8f62' if kind=='gali' else '#d9835c',.85); nt=fl.node_tree; bk=nt.nodes.new('ShaderNodeTexBrick'); tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],bk.inputs['Vector']); bk.inputs['Scale'].default_value=2.2 if kind=='gali' else 1.5; c1,c2,c3=('#c88657','#b87449','#8f6242') if kind=='gali' else ('#dc8a62','#cf7a52','#a8623f'); bk.inputs['Color1'].default_value=lin(c1); bk.inputs['Color2'].default_value=lin(c2); bk.inputs['Mortar'].default_value=lin(c3); bk.inputs['Mortar Size'].default_value=.015
    if kind=='roof': bk.offset=0; bk.inputs['Row Height'].default_value=.5; bk.inputs['Brick Width'].default_value=.5
    nt.links.new(bk.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']); newmesh('floor',[(-30,-14,0),(30,-14,0),(30,30 if kind=='gali' else 3.3,0),(-30,30 if kind=='gali' else 3.3,0)],[(0,1,2,3)],fl)
    def win(x,y,z,s_=.38,sh='grn'):
        B.add('winl' if (night or r.random()<.25) else 'wind',box((x,y-.02,z),(s_*.7,.03,s_))); 
        for q in(-1,1): B.add(sh,box((x+q*s_*1.05,y-.07,z),(s_*.32,.025,s_*1.05)))
        B.add('cream',box((x,y-.08,z-s_*1.15),(s_*1.5,.08,.045)))
    def house(x,y,w_,h,c,dz=0,tank=True):
        B.add(c,box((x,y+1.6,h/2+dz),(w_,1.6,h/2))); B.add('cream',box((x,y+1.6,h+.08+dz),(w_+.08,1.68,.08)))
        for i in range(int(w_/1.1)*2): win(x-w_+.75+i*(2*w_-1.5)/max(1,int(w_/1.1)*2-1),y,dz+h-1.15,.34,['grn','blue2','red2','teal2'][r.integers(4)])
        if tank: B.add('tankk',tube([(x+w_*.45,y+1.3,h+dz+.1),(x+w_*.45,y+1.3,h+dz+.5),(x+w_*.45,y+1.3,h+dz+1.0),(x+w_*.45,y+1.3,h+dz+1.12)],[.42,.42,.42,.2],24))
    bul=[]
    def tree(x,y,s_=1.):
        t=np.linspace(0,1,10); B.add('trunk',tube(np.stack([x+.15*np.sin(t*3),0*t+y,t*2.6*s_],1),.20*s_*(1-.45*t),12))
        for i in range(60): a=r.uniform(0,6.28); q=r.uniform(0,1)**.5*1.45*s_; B.add('leaf' if i%3 else 'leaf2',ball((x+q*math.cos(a),y+q*math.sin(a)*.8,(3.1+r.uniform(-.6,.9)*(1.2-q/2))*s_),r.uniform(.28,.46)*s_,10))
    def pot(x,y,s_=1.):
        B.add('pot',tube([(x,y,0),(x,y,.12*s_),(x,y,.24*s_),(x,y,.27*s_)],[.10*s_,.14*s_,.17*s_,.17*s_],16))
        for i in range(14): a=r.uniform(0,6.28); B.add('leaf2' if i%2 else 'leaf',ball((x+.13*s_*math.cos(a),y+.13*s_*math.sin(a),(.36+r.uniform(0,.22))*s_),.075*s_,8))
        for i in range(4): a=r.uniform(0,6.28); B.add(['pink2','yel','red2'][i%3],ball((x+.17*s_*math.cos(a),y+.17*s_*math.sin(a)-.03,(.48+r.uniform(0,.14))*s_),.04*s_,8))
    def charpai(x,y):
        for sx in(-1,1):
            for sy in(-1,1): B.add('woodd',tube([(x+sx*.85,y+sy*.38,0),(x+sx*.85,y+sy*.38,.42)],.04,10))
        for sy in(-1,1): B.add('wood',tube([(x-.85,y+sy*.38,.34),(x+.85,y+sy*.38,.34)],.032,8))
        for sx in(-1,1): B.add('wood',tube([(x+sx*.85,y-.38,.34),(x+sx*.85,y+.38,.34)],.032,8))
        for i in range(17): B.add('rope',tube([(x-.82+i*.1025,y-.37,.345),(x-.82+i*.1025,y+.37,.345)],.022,5))
        B.add('pink2',(lambda g:(g[0]*A([.20,.30,.09])+A([x-.6,y,.45]),g[1]))(ball((0,0,0),1,16)))
    def line(x0,x1,y,z):
        t=np.linspace(0,1,20); B.add('rope',tube(np.stack([x0+(x1-x0)*t,0*t+y,z-.25*4*t*(1-t)],1),.008,5)); x=x0+.4; i=0
        while x<x1-.6:
            w_=r.uniform(.25,.42); h=r.uniform(.4,.7); u=np.linspace(0,1,7); zz=lambda q:z-.25*4*((q-x0)/(x1-x0))*(1-(q-x0)/(x1-x0)); V=[(x+w_*a,y+.03*math.sin(a*9+b_*3),zz(x+w_*a)-h*b_) for b_ in(0,.5,1) for a in u]; B.add(col[r.integers(8)],(A(V),[(b_*7+a,b_*7+a+1,b_*7+8+a,b_*7+7+a) for b_ in range(2) for a in range(6)])); x+=w_+.13; i+=1
    if kind=='gali':
        B.add('wallc',box((0,3.75,1.45),(5.2,.15,1.45))); B.add('wallb',box((0,3.58,.45),(5.2,.03,.45))); B.add('cream',box((0,3.72,2.95),(5.3,.24,.07)))
        B.add('cream',box((-2.35,3.58,1.05),(.52,.05,1.05))); B.add('doorb',box((-2.35,3.53,1.0),(.43,.04,.98)))
        for z in(.55,1.45): B.add('blue2',box((-2.35,3.48,z),(.30,.02,.32)))
        B.add('gold2',ball((-2.05,3.46,1.0),.04,10)) if 0 else B.add('yel',ball((-2.05,3.46,1.0),.04,10)); win(.2,3.58,1.75,.42); win(3.6,3.58,1.75,.42,'teal2')
        house(-7.6,4.5,2.4,5.2,'wallp'); house(-2.2,6.8,2.6,5.6,'wallg'); house(3.6,6.4,2.5,6.2,'wallb'); house(8.9,4.6,2.6,4.8,'wallc'); house(-13,3,2.4,4.6,'wallb'); house(14,3,2.6,5.4,'wallp')
        for x,w_,h,c in((-9,2.6,4.6,'wallp'),(-3.4,2.7,5.4,'wallb'),(2.4,2.6,4.4,'wallc'),(8.2,2.8,5.6,'wallg'),(14,2.6,4.6,'wallb'),(-14.6,2.6,5.2,'wallc')):
            B.add(c,box((x,-12.4,h/2),(w_,1.4,h/2))); B.add('cream',box((x,-12.4,h+.08),(w_+.08,1.48,.08))); B.add('doorb' if x<0 else 'red2',box((x,-10.97,1.0),(.45,.04,1.0)))
            for i in(-1,1):
                for z in(1.6,3.6): B.add('wind',box((x+i*1.5,-10.98,z),(.3,.03,.42))); [B.add('grn' if x<3 else 'yel',box((x+i*1.5+q*.45,-10.93,z),(.13,.025,.45))) for q in(-1,1)]
        tree(5.4,2.7,1.05); pot(-1.35,3.2); pot(-3.3,3.2,1.1); pot(1.35,3.2,.9); charpai(-4.5,1.9); line(-5.0,3.9,2.75,2.75)
        for x in(2.4,): B.add('wallb',box((x,3.35,.42),(.34,.24,.42))); B.add('cream',box((x,3.33,.86),(.40,.30,.03))); B.add('steel',tube([(x,3.5,1.16),(x,3.24,1.16),(x,3.12,1.13),(x,3.10,1.04)],.028,10)); B.add('steel',tube([(x-.07,3.27,1.24),(x+.07,3.27,1.24)],.016,8)); B.add('steel',tube([(x,3.27,1.16),(x,3.27,1.24)],.014,8))
    else:
        B.add('wallc',box((0,3.35,.42),(7.5,.09,.42))); B.add('cream',box((0,3.35,.87),(7.55,.15,.05)))
        for i in range(26): B.add('wallb',box((-6.9+i*.55,3.245,.42),(.10,.02,.26)))
        for x,y,w_,h,c in((-9,6,2.4,1.9,'wallp'),(-4.2,8.5,2.3,2.7,'wallb'),(.8,7.4,2.1,1.6,'wallg'),(5.0,8.8,2.4,3.1,'wallc'),(9.6,6.2,2.4,2.2,'wallb'),(-14,10,3,3.4,'wallg'),(14.5,10,3,3.9,'wallp')): house(x,y,w_,h,c)
        for sx in(-1,1):
            for sy in(-1,1): B.add('steel',tube([(4.0+sx*.4,2.35+sy*.4,0),(4.0+sx*.4,2.35+sy*.4,1.05)],.035,8))
        B.add('tankk',tube([(4.0,2.35,1.05),(4.0,2.35,1.6),(4.0,2.35,2.15),(4.0,2.35,2.3)],[.62,.62,.62,.28],30)); 
        for z in(1.25,1.55,1.85): B.add('tankk',(ring3(.63,.025,8)[0]+A([4.0,2.35,z]),ring3(.63,.025,8)[1]))
        B.add('wallb',box((2.35,2.95,.42),(.34,.24,.42))); B.add('cream',box((2.35,2.93,.86),(.40,.30,.03))); B.add('steel',tube([(2.35,3.12,1.16),(2.35,2.84,1.16),(2.35,2.72,1.13),(2.35,2.70,1.04)],.028,10)); B.add('steel',tube([(2.28,2.87,1.24),(2.42,2.87,1.24)],.016,8)); B.add('steel',tube([(2.35,2.87,1.16),(2.35,2.87,1.24)],.014,8))
        charpai(-3.6,2.2); line(-6.2,1.2,2.95,2.35); pot(-1.7,2.95); pot(1.3,2.95,.9); pot(5.3,2.9,1.1)
        for sx in(-6.2,1.2): B.add('woodd',tube([(sx,2.95,0),(sx,2.95,2.45)],.035,8))
        B.add('doorb',box((-6.9,1.6,1.0),(.05,.5,1.0)))
        B.add('wallst',box((-7.9,1.6,1.3),(.97,1.15,1.3))); B.add('cream',box((-7.9,1.6,2.66),(1.12,1.3,.07))); B.add('cream',box((-6.92,1.6,1.04),(.04,.6,1.06))); B.add('steel',box((-6.83,1.98,.98),(.035,.05,.05)))   # stair room around the door
    # string of bulbs
    t=np.linspace(0,1,32); Q_=np.stack([-6+12*t,3.0-.5*np.sin(np.pi*t),3.35-.8*4*t*(1-t)*.6],1); B.add('wire',tube(Q_,.008,5)); [B.add('bulbw',ball(q-A([0,0,.05]),.036,8)) for q in Q_[1:-1]]
    # water tower on the skyline (Seth's den)
    X,Y=(-5.2,24) if kind=='roof' else (-5.0,26)
    for a in np.arange(6)*np.pi/3: B.add('steel',tube([(X+2.0*math.cos(a),Y+2.0*math.sin(a),0),(X+1.5*math.cos(a),Y+1.5*math.sin(a),7.2)],.11,8))
    B.add('wallb',tube([(X,Y,7.0),(X,Y,7.6),(X,Y,9.6),(X,Y,10.4),(X,Y,10.9)],[.6,2.3,2.5,1.7,.15],30)); B.add('red2',(ring3(2.5,.12,8)[0]+A([X,Y,8.6]),ring3(2.5,.12,8)[1]))
    B.out('set'+kind); kites=[]
    if not night:
        for i in range(6):
            K=Bag(); K.add(col[i],(A([(0,0,.42),(.34,0,0),(0,0,-.42),(-.34,0,0)]),[(0,1,2,3)])); K.add(col[(i+3)%8],(A([(0,.0,-.42),(.12,0,-.62),(-.12,0,-.62)]),[(0,1,2)])); kites.append((K.out('kite'),r.uniform(-10,10),r.uniform(12,20),r.uniform(5.5,10),r.uniform(0,6)))
    wd=bpy.data.worlds.new('w'); C.scene.world=wd; wd.use_nodes=True; n=wd.node_tree; bg=n.nodes['Background']; tc=n.nodes.new('ShaderNodeTexCoord'); sp=n.nodes.new('ShaderNodeSeparateXYZ'); cr=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tc.outputs['Generated'],sp.inputs[0]); n.links.new(sp.outputs[2],cr.inputs[0]); n.links.new(cr.outputs[0],bg.inputs[0]); e=cr.color_ramp.elements; e[0].position=0; e[1].position=.6
    e[0].color,e[1].color=(lin('#3d4f8f'),lin('#0d1433')) if night else (lin('#d9f0ff'),lin('#4a9be8')); bg.inputs[1].default_value=.55 if night else .95
    l=bpy.data.lights.new('sun','SUN'); l.angle=.06; l.energy,l.color=(.7,(.55,.68,1)) if night else (3.6,(1,.93,.80)); o=bpy.data.objects.new('sun',l); C.scene.collection.objects.link(o); o.rotation_euler=(math.radians(48),0,math.radians(-34 if not night else 40))
    if night:
        L=[ball((r.uniform(-45,45),70,r.uniform(9,48)),r.uniform(.07,.17),6) for _ in range(110)]; newmesh('stars',*merge(L),mat('star','#ffffff',1,emit=5)); _M['star'].cycles.emission_sampling='NONE'; newmesh('moon',*ball((13,68,25),3.2,40),mat('moonm','#fff3d0',1,emit=1.6)); area((-1.6,1.2,2.6),(0,0,.6),42,.5,(1,.72,.38))
    else:
        L=[]
        for cx,cy,cz in((-18,60,20),(8,62,24),(26,58,17),(-34,60,14)):
            for i in range(9): L.append(ball((cx+r.normal(0,2.8),cy,cz+abs(r.normal(0,.8))),r.uniform(1.0,2.1),16))
        newmesh('clouds',*merge(L),mat('cloud','#ffffff',1,emit=.35))
    def upd(t):
        for os_,x,y,z,p in kites:
            for o in os_: o.location=(x+.8*math.sin(t*.5+p),y,z+.35*math.sin(t*.9+p)); o.rotation_euler=(.3,.35*math.sin(t*.8+p),0)
    return upd
