import sys,os,json,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from setmela import *
HERE=os.path.dirname(os.path.abspath(__file__)); ENV=json.load(open(HERE+'/env.json')); FPS=24
SH=[('s1',4.5),('s2',4.6),('s3',3.4),('s4',3.3),('s5',3.9),('s6',7.2)]
LN=dict(s1=[('sak','s_bhaago',.30),('mam','m_haaye',1.85)],s2=[('qas','q_mama',.25),('qas','q_hero',2.75)],s3=[],s4=[('mam','m_mera',1.05)],s5=[('qas','q_secret',.95)],s6=[('mam','m_isliye',.45),('mam','m_raaz',3.55)])
def kf(t,*K):
    K=[(a,A(b,float)) for a,b in K]
    if t<=K[0][0]: return K[0][1]
    for (a,u),(b,v) in zip(K,K[1:]):
        if t<=b: x=(t-a)/(b-a); x=x*x*(3-2*x); return u+(v-u)*x
    return K[-1][1]
def back(x): x=min(max(x,0),1); return 1+2.7*(x-1)**3+1.7*(x-1)**2
def st(t,a,b): x=min(max((t-a)/(b-a),0),1); return x*x*(3-2*x)
def talk(sh,who,t):
    for w,k,a in LN[sh]:
        i=(t-a)*FPS
        if w==who and 0<=i<len(ENV[k]['o'])-1:
            j=int(i); f=i-j; o=ENV[k]['o']; c=ENV[k]['c'][j]; v=o[j]*(1-f)+o[j+1]*f; return dict(open=.10+.80*v,wideM=max(0,c)*.6,oo=max(0,-c)*.55)
    return {}
def bl(t,ph=0,per=2.9): x=(t+ph)%per; return max(0,1-abs(x-.09)/.085)
def dsc(name,col,st_,ring=16,pw=1.6):
    r=np.linspace(0,1,ring); a=np.linspace(0,2*np.pi,49)[:-1]; V=np.stack([np.outer(r,np.cos(a)).ravel(),np.outer(r,np.sin(a)).ravel(),np.zeros(ring*48)],1); F=[(i*48+j,i*48+(j+1)%48,(i+1)*48+(j+1)%48,(i+1)*48+j) for i in range(ring-1) for j in range(48)]
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; n.nodes.clear(); o=n.nodes.new('ShaderNodeOutputMaterial'); mx=n.nodes.new('ShaderNodeMixShader'); tr=n.nodes.new('ShaderNodeBsdfTransparent'); em=n.nodes.new('ShaderNodeEmission'); at=n.nodes.new('ShaderNodeVertexColor'); at.layer_name='a'; mu=n.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'
    em.inputs[0].default_value=lin(col); em.inputs[1].default_value=st_; n.links.new(at.outputs[0],mu.inputs[0]); n.links.new(mu.outputs[0],mx.inputs[0]); n.links.new(tr.outputs[0],mx.inputs[1]); n.links.new(em.outputs[0],mx.inputs[2]); n.links.new(mx.outputs[0],o.inputs[0]); m.cycles.emission_sampling='NONE'
    ob=newmesh(name,V,F,m); ca=ob.data.color_attributes.new('a','FLOAT_COLOR','POINT'); q=np.repeat((1-r)**pw,48)*(1+.35*np.tile(np.sin(a*9),ring)*np.repeat(r>.05,48)); ca.data.foreach_set('color',np.stack([q,q,q,q*0+1],1).ravel()); ob.visible_shadow=False; return ob,mu
def init(sh):
    G=globals(); G['setu']=build_set(); G['Q']=Person(QASIM); G['S']=Person(SAKINA); G['Mm']=Person(MAMA); G['drn'],G['drr']=drone(); G['cape']=Cape(Q); G['crn']=crown(); G['aura'],G['auk']=dsc('aura','#ffc03a',2.2); G['ring'],G['rik']=dsc('ringf','#fff0b8',5,16,.6)
    pl=bpy.data.lights.new('gold','POINT'); pl.color=(1,.68,.22); pl.shadow_soft_size=.25; o=bpy.data.objects.new('gold',pl); C.scene.collection.objects.link(o); G['gl']=o
    m=mat('spark','#ffd24a',.4,emit=14); m.cycles.emission_sampling='NONE'; G['spk']=newmesh('spk',*merge([ball((0,0,0),1,6) for _ in range(46)]),m); G['spu']=len(ball((0,0,0),1,6)[0]); G['spb']=np.tile(ball((0,0,0),1,6)[0],(46,1)); G['sr']=np.random.default_rng(5).uniform(0,1,(46,5))
    m=mat('dust','#d9ae78',1); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Alpha'].default_value=.16; G['dst']=newmesh('dst',*merge([ball((0,0,0),1,10) for _ in range(18)]),m); G['dsb']=np.tile(ball((0,0,0),1,10)[0],(18,1)); G['dsn']=len(ball((0,0,0),1,10)[0]); dst.visible_shadow=False
    c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); C.scene.collection.objects.link(co); C.scene.camera=co; G['cam']=co
    # a soft key and rim that follow the action
    G['key']=area((-1.6,-3.2,2.8),(0,0,1),72,1.6,(1,.86,.68)); G['fil']=area((3.2,-2.6,1.6),(0,0,1),38,2.2,(.72,.78,1))
    rset()
def rset():
    r=C.scene.render; s=C.scene; r.engine='CYCLES'; s.cycles.samples=int(os.environ.get('SPP','24')); s.cycles.use_denoising=True; s.cycles.max_bounces=5; s.cycles.diffuse_bounces=2; s.cycles.glossy_bounces=2; s.cycles.transparent_max_bounces=10; s.cycles.sample_clamp_indirect=3; s.cycles.sample_clamp_direct=12; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03; r.use_persistent_data=True
    r.resolution_x=int(os.environ.get('W','1280')); r.resolution_y=r.resolution_x*9//16
    if os.environ.get('VERT')=='1': r.resolution_y=r.resolution_x*16//9
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.12; r.image_settings.file_format='JPEG'; r.image_settings.quality=95
def camset(p,to,lens,f=None,fd=None,shake=(0,0)):
    cam.location=p; aim(cam,A(to,float)+A([shake[0],0,shake[1]])); d=cam.data; d.lens=lens; d.dof.use_dof=f is not None
    if f: d.dof.aperture_fstop=f; d.dof.focus_distance=fd or float(np.linalg.norm(A(p,float)-A(to,float)))
    q=A(to,float); key.location=q+A([-1.7,-2.4,1.9]); aim(key,q); fil.location=q+A([2.6,-2.0,.7]); aim(fil,q)
def power(on,t,k=1.,flash=0):
    for o in(cape.o,crn,*crn.children,aura,spk): o.hide_render=not on
    ring.hide_render=flash<=0
    h=Q.world('head',A([0,.02,.495])); c=Q.world('chest')
    if on:
        up=nrm(Q.world('head',A([0,0,1.]))-Q.world('head')); crn.location=h+A([0,0,.012*math.sin(t*4)]); crn.rotation_euler=Vector((0,0,1)).rotation_difference(Vector(up)).to_euler(); crn.rotation_euler.rotate_axis('Z',t*.6); crn.scale=(k,)*3
        v=nrm(c-A(cam.location)); aura.location=c+v*.75; aim(aura,cam.location); aura.rotation_euler.rotate_axis('Z',t*.35); z=(1.25+.06*math.sin(t*6))*(k+1.2*flash); aura.scale=(z,)*3; auk.inputs[1].default_value=.55*min(1,k)
        i=np.arange(46); ph=(sr[:,0]+t*(.35+.5*sr[:,1]))%1; an=sr[:,2]*6.28+t*(1+sr[:,3]); rr=(.32+.35*sr[:,4])*(1+flash); sz=.010*np.sin(np.pi*ph)*(.5+sr[:,3])*k; ce=np.stack([rr*np.cos(an),rr*np.sin(an),-.42+1.25*ph],1)+c; Q.put(spk,spb*np.repeat(sz,spu)[:,None]+np.repeat(ce,spu,0))
    if flash>0: v=nrm(c-A(cam.location)); ring.location=c+v*.4; aim(ring,cam.location); ring.scale=((1-flash)*3+.6,)*3; rik.inputs[1].default_value=flash
    gl.location=c+A([-.15,-.55,.25]); gl.data.energy=(4.5*min(k,1) if on else 0)+85*flash; gl.hide_render=gl.data.energy<=0
def dust(c,t,k=1):
    dst.hide_render=not 0<t<1.1
    if 0<t<1.1:
        g=np.random.default_rng(2); a=g.uniform(0,6.28,18); r=(.12+.75*(1-(1-t/1.1)**2)*g.uniform(.6,1,18))*k; z=.05+.22*t*g.uniform(.3,1,18); sz=(.10+.20*t)*max(0,1-t/1.1)**.6*g.uniform(.6,1.2,18)*k; ce=np.stack([c[0]+r*np.cos(a),c[1]+r*np.sin(a)*.7,z],1); Q.put(dst,dsb*np.repeat(sz,dsn)[:,None]*A([1,1,.8])+np.repeat(ce,dsn,0))
def vis(p,on):
    for o in p.objs(): o.hide_render=not on
def breathe(t,ph=0): return dict(spine=(.02*math.sin(t*2.4+ph),0,.012*math.sin(t*1.3+ph)))
HIP=lambda k,x:(x*(k['shx']*1.35),-.05,k['hip']+.10)   # hand on hip (local)
# ---------------------------------------------------------------- acting
def s1(t):
    dp=kf(t,(0,(-3.4,5.0,4.6)),(1.0,(-1.5,1.9,2.35)),(1.55,(-.6,.5,2.02)),(2.3,(.25,.3,2.18)),(3.2,(-.55,.5,2.22)),(4.5,(.12,.1,1.86)))+A([.10*math.sin(t*9),.05*math.sin(t*7),.08*math.sin(t*11)]); drn(dp,(.35+.25*math.sin(t*8),.35*math.sin(t*6),1.0+.3*math.sin(t*5)),t)
    look=lambda p,yaw:(lambda d:(math.atan2(d[0],-d[1])-yaw,math.atan2(d[2],math.hypot(d[0],d[1]))))(dp-p)
    q=(-1.15,-.05,0); y,e=look(A(q)+A([0,0,.75]),.55); du=st(t,1.2,1.5)*(1-st(t,1.9,2.3))
    Q.pose(dict(t=t,pos=q,yaw=.55,hips=(0,0,-.07*du-.01),head=(-.45*e+.25*du,np.clip(y,-.7,.7)*.6,0),handR=kf(t,(0,(-.17,-.05,.27)),(1.2,(-.19,-.06,.30)),(1.5,(-.16,-.13,.62)),(2.1,(-.18,-.07,.30))),handL=kf(t,(0,(.17,-.05,.27)),(1.2,(.19,-.06,.30)),(1.5,(.16,-.13,.62)),(2.1,(.18,-.07,.30))),face=dict(gaze=(np.clip(y,-1,1)*.3,.25),wide=.8,brow=.6,browin=.35,open=.25+.25*du,oo=.5,smile=-.4,blink=bl(t,1)),spine=(.15*du,0,0)))
    s=(-1.75,.35,0); y,e=look(A(s)+A([0,0,1.15]),.7); pt=st(t,.1,.35)*(1-st(t,1.5,1.9))
    S.pose(dict(t=t,pos=s,yaw=.7,hips=(0,0,.015*abs(math.sin(t*9))*pt-.02),head=(-.4*e,np.clip(y,-.7,.7)*.5,0),handL=kf(t,(0,(.22,-.10,.60)),(.32,(.26,-.27,1.22)),(1.5,(.26,-.27,1.22)),(2.0,(.17,-.25,1.0))),handR=kf(t,(0,(-.22,-.05,.60)),(1.6,(-.22,-.05,.60)),(2.0,(-.17,-.25,1.0))),spine=(-.05*pt,0,0),face={**dict(gaze=(.1,.25),wide=.8,brow=.6,browin=.5,open=.3,smile=-.4,blink=bl(t,.4)),**talk('s1','sak',t)}))
    m=(1.05,.25,0); y,e=look(A(m)+A([0,0,1.45]),-.55); fr=st(t,1.4,1.85); wob=.012*math.sin(t*24)*fr
    Mm.pose(dict(t=t,pos=kf(t,(0,(1.05,.05,0)),(1.6,(1.05,.05,0)),(2.4,(1.12,.28,0))),yaw=-.35-.2*fr,hips=(wob,.02*fr,-.04*fr),spine=(-.10*fr,0,0),chest=(-.10*fr,0,wob),head=(-.42*e*(.3+.7*fr),np.clip(y,-.6,.6)*.6*fr,.04*math.sin(t*2)),handL=kf(t,(0,(.20,-.12,.72)),(1.45,(.20,-.12,.72)),(1.85,(.25,-.24,1.42))),handR=kf(t,(0,(-.14,-.23,1.02)),(1.45,(-.14,-.23,1.02)),(1.95,(-.25,-.24,1.36))),poleL=(.8,.3,-1),poleR=(-.8,.3,-1),footL=(.08,-.10*fr,.07),footR=(-.08,.10*fr,.07),face={**dict(gaze=(np.clip(y,-1,1)*.2*fr,.3*fr-.15*(1-fr)),wide=fr,brow=.9*fr,browin=.45*fr,smile=.5-1.0*fr,open=.35*fr,blink=bl(t,.2)),**talk('s1','mam',t)},wind=(0,.05,.0)))
    power(False,t); dust((0,0,0),-1); camset(kf(t,(0,(-.35,-4.5,.75)),(4.5,(-.05,-3.75,.85))),kf(t,(0,(-.15,0,1.45)),(1.5,(-.15,0,1.30)),(4.5,(.10,0,1.28))),30,4,4.2,(.012*math.sin(t*31)*fr*(t<2.6),.012*math.sin(t*37)*fr*(t<2.6)))
def s2(t):
    on=t>=2.02; sp=st(t,1.80,2.62); fl=max(0,1-abs(t-2.05)/.42)**1.5 if t>1.75 else 0; j=max(0,math.sin(math.pi*np.clip((t-1.85)/.85,0,1)))*.42; cr=st(t,1.15,1.55)*(1-st(t,1.72,1.86)); ld=max(0,1-abs(t-2.78)/.14)
    hs=st(t,2.5,2.74); sq=1-.12*ld-.07*cr+.12*(j>.02)*math.sin(math.pi*np.clip((t-1.85)/.4,0,1)); ov=math.exp(-max(0,t-2.78)*4)*math.sin(max(0,t-2.78)*18)*.10 if t>2.78 else 0
    a=dict(handL=(.17,-.05,.27),handR=(-.17,-.05,.27))
    hl=kf(t,(0,(.17,-.06,.28)),(.3,(.20,-.24,.44)),(.95,(.20,-.24,.44)),(1.45,(.10,-.16,.42)),(1.8,(.08,-.16,.44)),(2.1,(.31,-.03,.48)),(2.5,(.24,-.04,.45)),(2.74,(.165,-.06,.335)))
    hr_=kf(t,(0,(-.17,-.06,.28)),(.95,(-.18,-.06,.29)),(1.45,(-.10,-.16,.42)),(1.8,(-.08,-.16,.44)),(2.1,(-.31,-.03,.48)),(2.5,(-.24,-.05,.52)),(2.74,(-.25,-.10,.735)))
    w=.055*hs; ft=dict(footL=(.058+w,-.03*hs,.05+.05*(j>.05)*(1-hs)),footR=(-.058-w,.02*hs,.05+.09*(j>.05)*(1-hs)),footyawL=.35*hs,footyawR=-.35*hs)
    g=kf(t,(0,(.35,.15)),(.95,(.35,.12)),(1.1,(-.35,0)),(1.22,(.0,0)),(3,(0,0)))
    fc={**dict(gaze=tuple(g),wide=.7*(t<1.1),brow=.4*(t<1.0),browin=.4*(t<1.0)-.35*st(t,1.1,1.3),smile=-.4*(t<1.1)+.55*hs,open=.12*(t<1.0),lid=.12+.18*cr,blink=1.*(1.5<t<2.5)+bl(t,1.6,3.4)*(t>3)),**talk('s2','qas',t)}
    Q.pose(dict(t=t,pos=(-1.15,-.05,j),yaw=.25*(1-hs)-sp*4*math.pi*(t<2.62)+0*hs,scale=(2-sq,2-sq,sq) if abs(sq-1)>.001 else (1,1,1),hips=(0,0,-.06*cr-.05*ld-.018*hs),spine=(.22*cr-.08*hs,0,.04*hs+ov*.3),head=(.15*cr-.14*hs,0,ov),handL=hl,handR=hr_,fistL=t>1.2,fistR=t>1.2,poleR=(-1,.2,-.7),poleL=(1,.7,-.2),face=fc,jig=(ov*.25,0,-.03*ld),**ft))
    vis(S,False); vis(Mm,False); drr.location=(0,-30,0)
    k=back((t-2.05)/.45) if on else 1; power(on,t,k,fl); dust((-1.15,-.05),t-2.76,.8)
    if t<2.6: cape.o.hide_render=True; cape.X=None
    else: cape.step(1/FPS,(3.2*hs+.6,.9,1.4*(1-hs)+.9),t)
    p=kf(t,(0,(-.95,-2.1,.72)),(1.2,(-1.0,-1.55,.72)),(1.9,(-1.05,-1.75,.66)),(2.7,(-1.02,-2.55,.42)),(4.6,(-1.0,-2.25,.44))); camset(p,kf(t,(0,(-1.12,0,.68)),(1.8,(-1.14,0,.64)),(2.3,(-1.14,0,.84)),(2.8,(-1.12,0,.66)),(4.6,(-1.12,0,.68))),40,2.6,None,(.02*ld*math.sin(t*90),.03*ld*math.sin(t*77)))
    Q.pose_done=1
def s3(t):
    T=t; hit=1.35; x=st(t,.15,hit); land=st(t,hit+.55,hit+1.0); sl=min(t,hit)
    pq=kf(t,(0,(-3.3,-.75,.55)),(hit,(-.05,-.35,.58)),(hit+.35,(.20,-.28,.45)),(hit+.95,(.15,-.25,0)))
    ti=1.25*(1-st(t,hit-.15,hit+.5)); yw=1.45*(1-land)+.45*land
    dv=kf(t,(0,(-1.7,-.9,3.0)),(.55,(-.9,-.6,2.5)),(hit,(.42,-.30,1.33)))
    shk=math.exp(-max(0,t-hit)*5)*(t>hit); R0=rz(yw)@rx(ti); ga=pq+R0@A([0,-.07,1.13]) ; g=st(t,hit-.05,hit+.12); dp=dv*(1-g)+ga*g+A([.03,.02,.03])*math.sin(t*80)*(1-st(t,hit+.6,hit+1.2))*(t>hit)
    drn(dp,(.75*(1-g)+.12*g*math.sin(t*30)*(1-land),.2*math.sin(t*9)*(1-g),1.2),t,spin=1-st(t,hit+.4,hit+1.3)*.985)
    Lh=dp+rz(yw)@A([.15,0,-.06]); Rh=dp+rz(yw)@A([-.15,0,-.06]); lf=pq+R0@A([.20,-.03,.44]); fw=pq+R0@A([-.09,-.12,1.02]); r=st(t,hit-.3,hit)
    lk=st(t,hit,hit+.3)
    Q.pose(dict(t=t,pos=pq,yaw=yw,tilt=rx(ti),head=(-1.0*(1-st(t,hit-.1,hit+.5))-.25*land*0,0,0),handL=lf*(1-r)+Lh*r,handR=fw*(1-r)+Rh*r,worldL=True,worldR=True,fistL=t<hit-.2,fistR=t<hit-.2,poleL=(1,.3,-.4),poleR=(-1,.3,-.4),spine=(-.12*r,0,0),hips=(0,0,-.05*max(0,1-abs(t-hit-1.0)/.16)),footL=(.058,.05*(1-land),.05+.04*(1-land)),footR=(-.058,.0,.05),footpitchL=.9*(1-land),footpitchR=.9*(1-land),face=dict(browin=-.35,open=.45*(1-lk)+.0,smile=.2+.3*land,lid=.15,gaze=(0,.25*(1-land)),blink=bl(t,.8)),jig=(-.03*(1-lk),0,0)))
    c=1-0*t; pk=st(t,hit+1.2,hit+1.7)
    Mm.pose(dict(t=t,pos=(1.12,.28,0),yaw=-.55,hips=(.008*math.sin(t*26),.03,-.12),spine=(-.04,0,-.10),chest=(.20,-.2,-.12),head=(.32,.35,-.12),handL=(.10,-.42,1.36),handR=(-.19,-.41,1.33),poleL=(1,-.3,-.7),poleR=(-1,-.3,-.7),footL=(.09,-.12,.07),footR=(-.09,.08,.07),face=dict(blink=1,browin=.4,brow=-.1,open=.5,smile=-.9,wideM=.6),wind=(.05+.12*shk,.10,.03)))
    vis(S,False); power(True,t,1,max(0,1-abs(t-hit)/.25)*.26 if t>hit-.05 else 0); dust((.15,-.25),t-hit-.95,.9); vv=5*(1-land); cape.step(1/FPS,(-vv*2.2,.6,.8+.4*vv*.3),t)
    f=kf(t,(0,(-1.6,-3.7,1.15)),(hit,(.25,-3.5,1.05)),(3.4,(.45,-2.9,.95))); camset(f,kf(t,(0,(-1.0,0,1.35)),(hit,(.5,0,1.12)),(3.4,(.55,0,.98))),34,4,3.4,(.045*shk*math.sin(t*95),.045*shk*math.sin(t*83)))
def s4(t):
    o=st(t,.25,.95); look=st(t,.9,1.1); tr=.006*math.sin(t*20)
    Mm.pose(dict(t=t,pos=(1.12,.28,0),yaw=-.35,spine=(.02,0,0),chest=(.12*(1-o)+.06*st(t,2.4,3.1),0,0),head=(.26*(1-o)+.24*look+.0,.12*(1-o)-.12*look,.05*math.sin(t*1.4)+.06*st(t,1.2,1.8)),handL=kf(t,(0,(.10,-.36,1.36)),(.3,(.10,-.36,1.34)),(1.0,(.12,-.23,1.18)),(2.3,(.12,-.23,1.18)),(2.8,(.045+tr,-.235,1.315))),handR=kf(t,(0,(-.14,-.35,1.36)),(.4,(-.14,-.35,1.35)),(1.1,(-.14,-.22,1.16)),(2.3,(-.14,-.22,1.16)),(2.9,(-.045+tr,-.235,1.30))),poleL=(1,-.2,-.9),poleR=(-1,-.2,-.9),face={**dict(blink=kf(t,(0,1),(.55,1),(.85,.15),(.95,.0)).item() if t<1 else bl(t,1.15,1.7),wide=.95*look,brow=.35*look,browin=.5*look+.2,open=.10+.12*look+.25*st(t,2.7,3.0),oo=.4,smile=-.5*(1-look),gaze=(-.12*look,-.20*look)),**talk('s4','mam',t)},wind=(.02,.05,.01)))
    Q.pose(dict(pos=(.15,-.25,0),yaw=1)); vis(Q,False); vis(S,False); power(False,t); gl.hide_render=False; gl.location=(.62,-.62,1.12); gl.data.energy=7+2.0*math.sin(t*5); drr.location=(0,-30,0); dust((0,0,0),-1)
    camset(kf(t,(0,(.80,-1.75,1.36)),(3.3,(.86,-1.18,1.39))),kf(t,(0,(1.09,.2,1.40)),(3.3,(1.09,.2,1.43))),45,1.8,None)
def s5(t):
    gulp=st(t,.45,.6)*(1-st(t,.7,.85)); shy=st(t,.7,1.1); tw=.05*math.sin(t*3.2)*shy; cross=st(t,1.7,2.0); gr=st(t,2.9,3.2)
    Q.pose(dict(t=t,pos=(.15,-.25,0),yaw=.42+tw,hips=(.018*math.sin(t*3.2)*shy,0,-.03*cross-.012*abs(math.sin(t*11))*cross*(1-gr)),pelvis=(0,.12*math.sin(t*3.2)*shy,0),spine=(.05*shy,0,-.05*shy),head=(.10*shy-.10*gr,-.08*shy,.14*shy-.05*gr+.10*gulp*0),handL=kf(t,(0,(.19,-.06,.29)),(.7,(.19,-.06,.29)),(1.1,(.045,-.17,.33)),(2.7,(.045,-.17,.33)),(3.1,(.045,-.17,.33))),handR=kf(t,(0,(-.19,-.06,.29)),(.7,(-.19,-.06,.29)),(1.1,(-.035,-.18,.31)),(2.6,(-.035,-.18,.31)),(3.05,(-.20,.06,.80))),poleR=(-1,.5,-.2),poleL=(1,.6,-.5),footL=(.058-.028*cross,-.015,.05),footR=(-.058+.03*cross,.012,.05),footyawL=-.35*cross,footyawR=.35*cross,face={**dict(wide=.9*(1-shy),brow=.15,browin=.45,smile=-.2+.35*shy+.65*gr,open=.18*gulp+.55*gr,wideM=.8*gr,oo=.6*gulp,gaze=tuple(kf(t,(0,(.28,.22)),(.75,(.28,.22)),(.95,(-.35,-.12)),(1.7,(-.3,-.12)),(1.95,(.28,.20)),(3.9,(.28,.2)))),blink=max(bl(t,2.05,2.6),gr*.25)),**talk('s5','qas',t)},jig=(.004*math.sin(t*9),0,0)))
    vis(S,False); vis(Mm,False); drn((-.62,.25,.10),(.12,.28,.7),0,0); power(True,t,.92); dust((0,0,0),-1); cape.step(1/FPS,(-.4,.7,.15),t)
    camset(kf(t,(0,(.60,-2.35,.72)),(3.9,(.46,-1.92,.70))),(.15,-.22,.68),42,2.2,None)
def s6(t):
    hp=st(t,.0,.3)*(1-st(t,2.75,3.1)); kn=st(t,2.8,3.4); pat=.018*math.sin((t-3.5)*8)*st(t,3.5,3.7)*(1-st(t,5.6,5.9)); nod=.05*math.sin(t*9)*(.5<t<2.4)
    qh=.985
    Mm.pose(dict(t=t,pos=(.98-.15*kn,-.02,0),yaw=-.95+.12*kn,hips=(0,.03*kn,-.27*kn),pelvis=(.10*kn,0,0),spine=(.12*hp+.22*kn,0,0),chest=(.06*hp+.16*kn,0,0),head=(.18*hp-.06*kn+nod,.10-.0*kn,.10*kn+.05*math.sin(t*1.7)),handL=HIP(MAMA,1)*A([1,1,1])*(1-kn)+A([.20,-.16,.70])*kn if hp<.999 or kn>0 else HIP(MAMA,1),handR=(lambda a,b:a*(1-kn)+b*kn)(A(HIP(MAMA,-1),float),np.linalg.solve(rz(-.95+.12*kn),A([.20+pat,-.15,qh+.01])-A([.98-.15*kn,-.02,0]))),poleL=(1,.5,0),poleR=(-1,.5,-.1),footL=(.09,-.10*kn,.07),footR=(-.09,.10*kn,.07),footpitchR=.0,fistL=False,face={**dict(browin=-.30*hp+.35*kn,brow=.35*hp*(t>1.0)+.25*kn,smile=-.1*hp+.8*kn,wide=.25*hp,open=.05,gaze=(-.05,-.28*hp-.12*kn),blink=max(bl(t,.7,2.7),.22*kn)),**talk('s6','mam',t)},wind=(.0,.04,0)))
    up=st(t,3.3,3.8); gr=st(t,3.6,4.1); sh_=1-st(t,2.8,3.3); bn=.012*abs(math.sin(t*7))*st(t,5.3,5.6)
    Q.pose(dict(t=t,pos=(.18,-.12,bn*2),yaw=.75,hips=(0,0,-.012*sh_),spine=(.05*sh_-.03*up,0,0),head=(-.18-.06*up+.10*sh_*(t>1),.06,.08*sh_-.06*up+pat*2),handL=kf(t,(0,(.045,-.17,.33)),(3.4,(.045,-.17,.33)),(3.9,(.19,-.07,.29))),handR=kf(t,(0,(-.035,-.18,.31)),(3.4,(-.035,-.18,.31)),(3.9,(-.19,-.07,.29))),poleL=(1,.6,-.4),poleR=(-1,.6,-.4),face=dict(gaze=(.12,.28),browin=.55*sh_+.15*gr,brow=.35,wide=.45*sh_,smile=-.25*sh_+.95*gr,open=.10*sh_+.5*gr,wideM=.7*gr,blink=max(bl(t,.2,3.1),.18*gr)),jig=(pat*.8,0,-.012*st(t,3.45,3.6))))
    en=st(t,4.7,5.6); wk=math.sin(math.pi*np.clip((t-4.7)/.95,0,1)); ph=t*11; wi=st(t,6.0,6.12)*(1-st(t,6.65,6.8))
    vis(S,t>4.6); S.pose(dict(t=t,pos=(-2.2+1.42*en,.34,.02*abs(math.sin(ph))*wk),yaw=1.35*(1-st(t,5.3,5.7))+.30*st(t,5.3,5.7),footL=(.062,-.17*math.sin(ph)*wk,.06+.07*max(0,math.cos(ph))*wk),footR=(-.062,.17*math.sin(ph)*wk,.06+.07*max(0,-math.cos(ph))*wk),handL=kf(t,(5.4,(.22,-.10,.62)),(5.9,(.20,-.25,1.02))),handR=(-.22,-.05+.10*math.sin(ph)*wk,.62),poleL=(1,.3,-1),head=(.03,-.12*st(t,5.5,5.9),.14*st(t,5.8,6.1)),face=dict(smile=.95,open=.35*(1-wi)+.1,wideM=.4,brow=.3,blink=0,blinkL=wi,skew=-.6*wi,gaze=(-.10*st(t,5.6,5.9)+.2*(1-st(t,5.6,5.9)),0))))
    drn((-.62,.85,.10),(.12,.28,.7),0,0); power(True,t,.92); dust((0,0,0),-1); cape.step(1/FPS,(-.4,.6,.15),t)
    camset(kf(t,(0,(.70,-3.0,1.05)),(2.7,(.68,-2.75,1.02)),(3.6,(.55,-2.35,.92)),(4.9,(.50,-2.45,.92)),(6.0,(.16,-2.85,.92)),(7.2,(.14,-2.75,.92))),kf(t,(0,(.60,0,.98)),(2.7,(.60,0,.96)),(3.6,(.55,0,.86)),(4.9,(.50,0,.86)),(6.0,(.12,0,.88))),36,2.8,2.65)
if __name__=='__main__':
    sh,fr=sys.argv[1],sys.argv[2]; out=sys.argv[3] if len(sys.argv)>3 else 'out'; os.makedirs(out,exist_ok=True); init(sh); n=round(dict(SH)[sh]*FPS); T0=sum(d for q,d in SH[:[q for q,_ in SH].index(sh)])
    if ',' in fr or ':' not in fr: want=[int(x) for x in fr.split(',')]
    else: a,b=fr.split(':'); want=list(range(int(a),min(int(b),n)))
    import time
    for f in range(0,max(want)+1):
        t=f/FPS
        if f not in want and sh not in('s2','s3','s5','s6'): continue
        for p in(Q,S,Mm): vis(p,True)
        setu(T0+t); globals()[sh](t)
        for p in(Q,S,Mm):
            pass
        if f in want:
            # keep the right hand mesh for hidden people
            for p in(Q,S,Mm):
                if p.parts[0][0].hide_render:
                    for o in p.objs(): o.hide_render=True
            C.scene.render.filepath=f'{os.path.abspath(out)}/{sh}_{f:04d}.jpg'; q=time.time(); bpy.ops.render.render(write_still=True); print('OK',sh,f,round(time.time()-q,1),flush=True)
