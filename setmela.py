"""3D mela set, drone, crown, cape."""
from cast import *
from cast import _M
from mathutils import Vector
def box(c,h):
    c=A(c,float);h=A(h,float); V=[c+h*A(q) for q in((-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1))]; return A(V),[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def ball(c,r,n=14): V,F=usphere(n,n//2+2); return V*r+A(c),F
class Bag:
    def __init__(s): s.d={}
    def add(s,m,g): s.d.setdefault(m,[]).append(g)
    def out(s,n): return [newmesh(n+m,*merge(L),_M[m],m not in('wood','woodd','cream','red2')) for m,L in s.d.items()]
def area(loc,to,e,sz,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=sz; l.color=c; o=bpy.data.objects.new('l',l); o.location=loc; C.scene.collection.objects.link(o); aim(o,to); return o
def aim(o,to): o.rotation_euler=(Vector(to)-Vector(o.location)).to_track_quat('-Z','Y').to_euler()
def build_set():
    r=np.random.default_rng(3)
    P={'red2':'#d9322e','cream':'#fbeccb','teal2':'#1f9c94','yel':'#f7b718','pink2':'#ee5a94','blue2':'#3b78d8','grn':'#54ab47','purp':'#8a56c2','wood':'#a5693a','woodd':'#6d4224','org':'#f2802a'}
    for n,c in P.items(): mat(n,c,.7)
    for n,c in(('bulbw','#ffd27a'),('bulbr','#ff5a4a'),('bulbg','#7dffa0'),('bulbb','#6fb8ff')): 
        m=mat(n,c,.4,emit=9); m.cycles.emission_sampling='NONE'
    mat('wire','#30241f',.8); col=['red2','teal2','yel','pink2','blue2','grn','purp','org']; B=Bag()
    # ground
    g=newmesh('ground',[(-45,-14,0),(45,-14,0),(45,70,0),(-45,70,0)],[(0,1,2,3)],mat('ground','#c99a63',.95,bump=('noise',5,.6))); nt=_M['ground'].node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=.9; t.inputs['Detail'].default_value=8; cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=lin('#a9743f'); cr.color_ramp.elements[1].color=lin('#e0b67c'); cr.color_ramp.elements[0].position=.32; cr.color_ramp.elements[1].position=.68; tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],t.inputs['Vector']); nt.links.new(t.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],b.inputs['Base Color'])
    def stall(x,y,yaw,c1,c2,w=1.5):
        R=rz(yaw); o=A([x,y,0]); T=lambda g:(g[0]@R.T+o,g[1])
        for sx in(-1,1):
            for sy in(-1,1): B.add('woodd',T(box((sx*w,sy*.6,1.15),(.05,.05,1.15))))
        B.add('wood',T(box((0,-.55,.5),(w,.08,.5)))); B.add('woodd',T(box((0,-.55,1.02),(w+.08,.26,.035)))); B.add('cream',T(box((0,.62,1.2),(w,.02,1.2))))
        n=10
        for i in range(n):
            a=-w-.15+(2*w+.3)*i/n; b_=a+(2*w+.3)/n; m=c1 if i%2 else 'cream'
            V=[(a,.75,2.75),(b_,.75,2.75),(b_,-1.15,2.12),(a,-1.15,2.12)]; tt=np.linspace(0,math.pi,8); V+= [((a+b_)/2-(b_-a)/2*math.cos(q),-1.16,2.12-.20*math.sin(q)) for q in tt]
            B.add(m,T((A(V),[(0,1,2,3),tuple(range(4,12))])))
        for i in range(26):
            px=r.uniform(-w+.1,w-.1); B.add(col[r.integers(8)],T(ball((px,-.55+r.uniform(-.14,.14),1.12+r.uniform(0,.08)),r.uniform(.05,.1),10)))
        for i in range(9): B.add(col[r.integers(8)],T(ball((-w+.2+i*(2*w-.4)/8,.5,1.55+.35*(i%2)),.14,12)))
        for i in range(12): B.add('bulbw',T(ball((-w+i*2*w/11,-1.2,2.02-.05*math.sin(i*math.pi/2)),.032,8)))
    stall(-4.6,4.6,.45,'red2',0); stall(-1.0,6.6,.1,'teal2',0); stall(2.9,6.2,-.15,'pink2',0); stall(6.2,4.3,-.5,'yel',0); stall(-8.0,3.0,.8,'blue2',0); stall(9.4,2.4,-.9,'purp',0)
    # tents
    for x,y,R_,H,c in((-9,15,3,5.2,'red2'),(10.5,17,3.4,6,'blue2')):
        n=20
        for i in range(n):
            a,b_=2*np.pi*i/n,2*np.pi*(i+1)/n; p=lambda q,z,rr:(x+rr*math.cos(q),y+rr*math.sin(q),z); B.add(c if i%2 else 'cream',(A([p(a,0,R_*.92),p(b_,0,R_*.92),p(b_,2.4,R_),p(a,2.4,R_),(x,y,H)]),[(0,1,2,3),(3,2,4)]))
        B.add('yel',ball((x,y,H+.1),.22))
    B.out('set')
    # wheel (separate so it turns)
    W=Bag(); R_=4.6
    for y in(-.35,.35): 
        t=np.linspace(0,2*np.pi,49)
        for q in(R_,R_*.62): W.add('cream',tube(np.stack([q*np.cos(t),t*0+y,q*np.sin(t)],1),.055,6,False))
        for i in range(12): a=i*np.pi/6; W.add('red2',tube([(0,y,0),(R_*.5*math.cos(a),y,R_*.5*math.sin(a)),(R_*math.cos(a),y,R_*math.sin(a))],.04,6))
    for i in range(48): a=i*np.pi/24; W.add(['bulbw','bulbr','bulbg','bulbb'][i%4],ball((R_*math.cos(a),-.42,R_*math.sin(a)),.085,8))
    wo=W.out('wheel'); cars=[]
    for i in range(12):
        G=Bag(); G.add(col[i%8],(lambda q:(q[0]*A([1,1,.75])+A([0,0,-.55]),q[1]))(ball((0,0,0),.52,16))); G.add('cream',(lambda q:(q[0]*A([1,1,.35])+A([0,0,.12]),q[1]))(ball((0,0,0),.5,14))); o=G.out('car'); cars.append(o)
    S=Bag(); 
    for y in(-.6,.6):
        for x in(-1,1): S.add('blue2',tube([(0,y,5.6),(x*1.2,y,2.8),(x*2.4,y,0)],.10,8))
    st=S.out('stand'); wc=A([3.6,19,5.6])
    for o in st: o.location=(wc[0],wc[1],0)
    def wheel(t):
        for o in wo: o.location=wc; o.rotation_euler=(0,.12*t,0)
        for i,c in enumerate(cars):
            a=i*np.pi/6-.12*t
            for o in c: o.location=(wc[0]+R_*math.cos(a),wc[1],wc[2]+R_*math.sin(a)); o.rotation_euler=(0,.12*math.sin(t*1.5+i),0)
    # bulb strings + bunting
    B=Bag()
    for (x0,y0,z0),(x1,y1,z1),sag in(((-7,2.6,3.6),(1,5.6,3.7),.7),((1,5.6,3.7),(8,2.2,3.6),.7),((-8,7,4.4),(9,8.5,4.4),1.0),((-6,-.3,3.9),(6.5,1.5,3.9),.75)):
        t=np.linspace(0,1,40); Q=np.stack([x0+(x1-x0)*t,y0+(y1-y0)*t,z0+(z1-z0)*t-sag*4*t*(1-t)],1); B.add('wire',tube(Q,.010,5))
        for i in range(1,39):
            if i%2: B.add('bulbw',ball(Q[i]-A([0,0,.06]),.04,8))
            else: p=Q[i]; B.add(col[(i//2)%8],(A([p+(-.12,0,0),p+(.12,0,0),p+(0,.01,-.26)]),[(0,1,2)]))
    B.out('str')
    # balloons bunch and crowd
    B=Bag()
    for i in range(16): B.add(col[i%8],(lambda q:(q[0]*A([1,1,1.18])+A([-2.9+r.normal(0,.28),4.1+r.normal(0,.2),2.35+r.normal(0,.28)]),q[1]))(ball((0,0,0),.19,16)))
    B.out('bal'); crowd=[]
    for i in range(20):
        G=Bag(); m=col[r.integers(8)]; h=r.uniform(.8,1.08); G.add(m,tube([(0,0,.28*h),(0,0,.7*h),(0,0,1.05*h),(0,0,1.3*h)],[.23,.22,.18,.10],12)); mat('sk%d'%(i%3),['#b87a50','#c98e62','#8d5a3a'][i%3],.6); mat('hr','#17100c',.6); mat('lg','#3a4256',.8)
        G.add('sk%d'%(i%3),ball((0,-.01,1.47*h),.155,16)); G.add('hr',(lambda q:(q[0]*A([1.08,1.05,1])+A([0,.03,1.51*h]),q[1]))(ball((0,0,0),.158,16)))
        mat('cw_','#ffffff',.3); mat('ck_','#100c0a',.3); mat('cl_','#a04a44',.5); t_=np.linspace(-1,1,9); G.add('cl_',tube(np.stack([t_*.045,-.150+.012*t_*t_,1.47*h-.062+.022*t_*t_],1),.008,6))
        for x in(-1,1): G.add('cw_',ball((x*.055,-.128,1.47*h+.018),.036,12)); G.add('ck_',ball((x*.053,-.156,1.47*h+.016),.017,10))
        for x in(-1,1): G.add('lg',tube([(x*.09,0,.02),(x*.09,0,.2),(x*.08,0,.45)],.07,8)); G.add(m,tube([(x*.17,0,1.18*h),(x*.27,-.03,.95*h),(x*.26,-.12,.75*h)],.055,8))
        o=G.out('cr'); x=r.uniform(-8,8); y=r.uniform(7.6,12) if i>5 else r.uniform(4.2,5.4); x=x if i>5 else [-6.4,-3.0,.8,1.3,4.9,7.2][i]
        crowd.append((o,x,y,r.uniform(-1,1)*.35*(i>5),r.uniform(0,6)))
    def crowdt(t):
        for o,x,y,v,ph in crowd:
            for q in o: q.location=(x+v*t,y,.035*abs(math.sin(t*(5 if v else 2)+ph))); q.rotation_euler=(0,.03*math.sin(t*3+ph),(math.pi/2*np.sign(v) if v else math.sin(ph)*.6))
    # sky + lights
    w=bpy.data.worlds.new('w'); C.scene.world=w; w.use_nodes=True; n=w.node_tree; bg=n.nodes['Background']; tc=n.nodes.new('ShaderNodeTexCoord'); sp=n.nodes.new('ShaderNodeSeparateXYZ'); cr=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tc.outputs['Generated'],sp.inputs[0]); n.links.new(sp.outputs[2],cr.inputs[0]); n.links.new(cr.outputs[0],bg.inputs[0])
    e=cr.color_ramp.elements; e[0].position=0; e[0].color=lin('#ffc27a'); e[1].position=1; e[1].color=lin('#3f5fa8')
    for p,c in((.10,'#ffab80'),(.24,'#d98bb0'),(.45,'#7f86cc')): q=e.new(p); q.color=lin(c)
    bg.inputs[1].default_value=.85
    l=bpy.data.lights.new('sun','SUN'); l.energy=3.0; l.angle=.09; l.color=(1,.80,.56); o=bpy.data.objects.new('sun',l); C.scene.collection.objects.link(o); o.rotation_euler=(math.radians(52),0,math.radians(-38))
    area((4.5,4.5,3.8),(0,0,1),240,1.6,(1,.55,.38))
    # soft clouds
    m=mat('cloud','#ffd9c4',1,emit=.45); L=[]
    for cx,cy,cz in((-16,55,17),(9,60,20),(24,55,14),(-30,60,13)):
        for i in range(9): L.append(ball((cx+r.normal(0,2.6),cy,cz+abs(r.normal(0,.7))),r.uniform(.9,1.9),16))
    c=newmesh('clouds',*merge(L),m)
    def upd(t): wheel(t); crowdt(t); c.location.x=t*.15
    return upd
def drone():
    root=bpy.data.objects.new('drone',None); C.scene.collection.objects.link(root); body=mat('dbody','#f3f3f5',.25,coat=.5); dk=mat('ddark','#22242b',.4); rd=mat('dred','#e0202c',.3,emit=5); L=[]
    def ad(o): o.parent=root; return o
    ad(mesh('db',lambda P:sm(ell(P,(0,0,0),(.21,.25,.095)),ell(P,(0,-.05,.06),(.12,.15,.07)),.05),(-.3,-.3,-.15),(.3,.3,.18),.012,body,1))
    for x in(-1,1):
        for y in(-1,1): L.append(tube([(x*.1,y*.1,0),(x*.22,y*.22,.02),(x*.36,y*.34,.03)],.026,8)); L.append(tube([(x*.36,y*.34,0),(x*.36,y*.34,.04),(x*.36,y*.34,.09)],.036,10))
    L.append(ball((0,-.24,-.06),.085,20)); ad(newmesh('da',*merge(L),dk)); ad(newmesh('dl',*merge([ball((0,-.312,-.062),.040,14),ball((.12,-.21,.03),.022,8),ball((-.12,-.21,.03),.022,8)]),rd))
    rt=[]; bl=mat('blade','#2b2e36',.5); b=bl.node_tree.nodes['Principled BSDF']; b.inputs['Alpha'].default_value=.62
    for x in(-1,1):
        for y in(-1,1):
            V=[];F=[]
            for i in range(3):
                a=np.linspace(0,.75,7)+i*2.094; V0=len(V); V+=[(0,0,0)]+[(.23*math.cos(q),.23*math.sin(q),0) for q in a]; F+=[(V0,V0+j,V0+j+1) for j in range(1,7)]
            o=ad(newmesh('rot',V,F,bl)); o.location=(x*.36,y*.34,.10); rt.append(o)
    # tv badge
    ad(newmesh('tvb',*tube(A([(math.cos(q)*.075,-.02+math.sin(q)*.075,.104) for q in np.linspace(0,6.283,24)]),.012,6,False),mat('teal2','#1f9c94')))
    def upd(pos,rot,t,spin=1,sc=1):
        root.location=pos; root.rotation_euler=rot; root.scale=(sc,)*3
        for i,o in enumerate(rt): o.rotation_euler=(0,0,t*47*spin*(1,-1,-1,1)[i])
    return upd,root
class Cape:
    """verlet cloth cape pinned to the shoulders"""
    def __init__(s,p,ln=.44,col='#d3162a'):
        s.p=p; s.n=17; s.m=17; q=p.k['bw']; a=np.linspace(-1.35,1.35,s.n); sh=p.k['sh']; s.pin=np.stack([q*1.12*np.sin(a),q*.93*np.cos(a)-.0*a,sh+.018-.02*np.abs(a)],1)-p.J['chest']; s.ln=ln
        F=[(i*s.n+j,i*s.n+j+1,(i+1)*s.n+j+1,(i+1)*s.n+j) for i in range(s.m-1) for j in range(s.n-1)]; s.o=newmesh('cape',np.zeros((s.n*s.m,3)),F,mat('cape'+col,col,.5,sheen=.5)); so=s.o.modifiers.new('t','SOLIDIFY'); so.thickness=.006; su=s.o.modifiers.new('s','SUBSURF'); su.levels=su.render_levels=1; s.X=None
    def pins(s):
        r,o=s.p.M['chest']; return ((o+s.pin@r.T)*s.p.sc)@s.p.R0.T+s.p.root
    def step(s,dt,wind,t,sub=4):
        P=s.pins(); n,m=s.n,s.m; back=s.p.R0@s.p.M['chest'][0]@A([0,1.,0]); u=np.linspace(-1,1,n)
        if s.X is None:
            side=s.p.R0@A([1,0,0.]); f=np.linspace(0,1,m)[:,None,None]; s.X=P[None]+f*(A([0,0,-s.ln])*.95+back*.13+side*u[None,:,None]*.13); s.Y=s.X.copy(); s.rv=s.ln/(m-1); d0=np.linalg.norm(np.diff(P,axis=0),axis=1); s.rh=np.linspace(1,3.1,m)[:,None]*d0[None]
        h=dt/sub; c0,c1=[s.p.world(b) for b in('pelvis','chest')]; R=s.p.k['bw']*1.12*s.p.sc[0]
        for _ in range(sub):
            gust=A(wind,float)*(1+.35*math.sin(t*7)); f=np.zeros_like(s.X); f+=A([0,0,-5.5])+gust; ii=np.arange(m)[:,None]/m; f+=(np.sin(t*9-ii*7+u[None]*1.5)*ii*2.6)[...,None]*back; f+=(np.cos(t*6-ii*5)*ii*1.0)[...,None]*A([1,0,0])
            v=(s.X-s.Y)*.965; s.Y=s.X.copy(); s.X=s.X+v+f*h*h; t+=h
            for _ in range(14):
                s.X[0]=P; d=s.X[1:]-s.X[:-1]; L=np.linalg.norm(d,axis=2,keepdims=True); c=d*(1-s.rv/L)*.5; s.X[:-1]+=c; s.X[1:]-=c
                d=s.X[:,1:]-s.X[:,:-1]; L=np.linalg.norm(d,axis=2,keepdims=True); c=d*(1-s.rh[...,None]/L)*.32; s.X[:,:-1]+=c; s.X[:,1:]-=c
                a=c0-A([0,0,.22])*s.p.sc[2]; b=c1; ab=b-a; k=np.clip(((s.X-a)@ab)/(ab@ab),0,1)[...,None]; q=s.X-a-k*ab; L=np.linalg.norm(q,axis=2,keepdims=True); s.X=np.where(L<R,s.X+q/(L+1e-6)*(R-L),s.X); s.X[...,2]=np.maximum(s.X[...,2],.012)
            s.X[0]=P
        s.p.put(s.o,s.X.reshape(-1,3))
def crown():
    n=60; a=np.linspace(0,2*np.pi,n,endpoint=False); r=.105; zz=.045+.055*np.abs(((a/(2*np.pi)*5)%1)-.5)*2; V=np.concatenate([np.stack([q*np.cos(a),q*np.sin(a),z],1) for q,z in((r,a*0),(r*1.08,zz),(r*.98,zz),(r*.9,a*0))]); F=[(i*n+j,i*n+(j+1)%n,((i+1)%4)*n+(j+1)%n,((i+1)%4)*n+j) for i in range(4) for j in range(n)]
    o=newmesh('crown',V,F,mat('crownm','#ffc21f',.18,1,emit=.35),False); L=[ball((r*1.08*math.cos(q),r*1.08*math.sin(q),.108),.013,10) for q in np.arange(5)*2*np.pi/5]; g=newmesh('crownj',*merge(L+[ball((r*1.02*math.cos(q),r*1.02*math.sin(q),.026),.012,10) for q in np.arange(5)*2*np.pi/5+.63]),mat('ruby','#ff2038',.1,emit=.8,coat=1)); g.parent=o; return o
