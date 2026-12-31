import os
import eng
from eng import *
from eng import _M
E_=G
VT=int(os.environ.get('VERT')=='1')   # wider framing for the vertical cut
def build(setn,need):
    g=globals()
    if setn=='mela':
        Z.init('x'); g.update(Q=Z.Q,S=Z.S,M=Z.Mm); eng.Q=Z.Q; g['upd']=Z.setu
    else:
        eng.Q=g['Q']=Person(QASIM); g.update(S=Person(SAKINA),M=Person(MAMA)); g['upd']=mkset('roof' if 'roof' in setn else 'gali',setn=='roofN')
        c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); C.scene.collection.objects.link(co); C.scene.camera=co; Z.cam=co; k=.85 if setn=='roofN' else 1
        Z.key=area((-1.6,-3.2,2.8),(0,0,1),58*k,1.6,(1,.88,.72) if k==1 else (1,.80,.58)); Z.fil=area((3.2,-2.6,1.6),(0,0,1),30*k,2.2,(.75,.85,1) if k==1 else (.45,.58,1))
        Z.rset()
    g['HQ']=Hero(Q,.44,'#d3162a','q'); g['P_']=[g['Q'],g['S'],g['M']]
    if 'B' in need: g['Bb']=Person(BABA); P_.append(Bb)
    if 'V' in need: g['Se']=Person(SETH); P_.append(Se)
    if 'm' in need: g['HM']=Hero(M,.80,'#c2247e','m',.85)
    if 'f' in need: g['HF']=Hero(Q,.44,'#1f7a3a','f')
    if 'c' in need: g['cat']=Cat()
    if 'k' in need: g['kar']=oldkara()
    if 's' in need: g['box_']=sandook()
    if 'T' in need: g['tk']=tanker()
    if 'b' in need: g['bks']=[bucket(cn,False) for cn in('blue2','red2','grn','yel','pink2')]
    for p in P_: p.pose({})
    wm=watermat(); g['tear']=Pts('tear',36,wm,8); g['wat']=Pts('wat',340,wm,6); g['drp']=Pts('drp',3,wm,14); bm=mat('bub','#eaf7ff',.05,coat=1); bm.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.45; g['bub']=Pts('bub',46,bm,10)
    m=mat('karaq','#dfe5ea',.15,1); Q.kara.data.materials[0]=m; g['km']=m.node_tree.nodes['Principled BSDF']; km.inputs['Emission Color'].default_value=lin('#ffcf4a')
    pl=bpy.data.lights.new('pl','POINT'); pl.color=(1,.72,.28); pl.shadow_soft_size=.08; o=bpy.data.objects.new('pl',pl); C.scene.collection.objects.link(o); g['PL']=o
def reset():
    for p in P_: Z.vis(p,False)
    for h in('HQ','HM','HF'):
        if h in globals(): globals()[h].off()
    for p in(tear,wat,drp,bub): p.off()
    km.inputs['Emission Strength'].default_value=0; PL.hide_render=True
    if 'kar' in globals(): kar.set(show=False)
    if 'box_' in globals(): box_((0,0,0),0,False)
    if 'cat' in globals(): cat.set((0,0,0),0,0,show=False)
    if 'tk' in globals(): tk.set(show=False)
    if 'bks' in globals(): [b.set(show=False) for b in bks]
def A2(P,*a,**k): Z.vis(P,True); act(P,*a,**k)
def glow(p,e,c=(1,.72,.28)): PL.hide_render=e<=0; PL.location=p; PL.data.energy=e; PL.data.color=c
def tears(P,t,on=1.,big=1.):
    L=[]; R=[]
    for x in(-1,1):
        o=P.world('head',A([x*P.k['eyec'][0]*1.25,P.k['eyec'][1]-.035+P.k['hc'][1],P.k['hc'][2]-P.k['neck']-.02-.01])); d=nrm(P.world('head',A([x*.55,-.62,.0]))-P.world('head'))
        for i in range(18): u=((i+t*16)%18)/18*.62; L.append(o+d*1.05*big*u+A([0,0,1.15*big*u-4.9*u*u])); R.append(.027*(1+.5*math.sin(i*2.3))*on*(u<.62))
    tear.set(L,A(R))
def kwor(): return Q.world('farmR',A([0,0,0]))*0+Q.world('handR')
def two(t,D,a,b): return kf(t,(0,a),(D,b))
MF=lambda P,z=0: P.k['hc'][2]+z      # face height
# ================================================================ FINALE (mela)
def f0(t,D,c):   # chase behind the diving drone
    A2(M,t,(1.05,.05,0),-.25,[(0,'idle'),(.7,'shock'),(1.6,'up')],[(0,'happy'),(.6,'shock')],look=Z.cam.location,shake=t>.7,ph=.3); Z.vis(S,False)
    p=kf(t,(0,(-1.9,-4.6,3.4)),(D,(.70,-1.35,1.78)))+A([.09*math.sin(t*10),0,.07*math.sin(t*13)]); Z.drn(p,(.50+.12*math.sin(t*9),.25*math.sin(t*8),.45),t,sc=.62); d=nrm(A([1.05,.05,1.35])-p); camset(p-d*1.35+A([.50,0,.40]),(1.05,.05,1.35),26,None,roll=.18*math.sin(t*3.1),shake=(.02*math.sin(t*50),.02*math.sin(t*43)))
def f1(t,D,c):   # tracking back in front of the family
    v=.55; y=1.2-v*t; A2(M,t,yaw=0,pose=[(0,'idle'),(c['f_m1']+.5,'pointup')],em=[(0,'happy'),(c['f_m1'],'smug')],who='mama',walk=(-1,(.45,1.2+v,0),D+1,(.45,y*0+1.2-v*(D+1),0)),look=(-.3,y-.6,.75)); A2(S,t,walk=(-1,(1.15,1.45+v,0),D+1,(1.15,1.45-v*(D+1),0)),em='happy',ph=1); 
    A2(Q,t,walk=(-1,(-.40,1.0+v,0),D+1,(-.40,1.0-v*(D+1),0)),em=[(0,'happy'),(c['f_m1']+2,'worry')],look=(.45,y,1.5),ph=2); camset((.1-.2*t/D,y-3.5,.72),(.35,y,1.02),34,3.2,3.4)
def f2(t,D,c):   # high close-up, wriggling
    w=math.sin(t*9); A2(Q,t,(0,0,0),.15,'fold','worry',who='qas',look=(.25,-1.0,1.6),side=.02*w,feet=dict(footL=(.028,-.015,.05),footR=(-.028,.012,.05),footyawL=-.35,footyawR=.35),shake=.6,face=dict(browin=.8)); camset(two(t,D,(.30,-1.9,1.35),(.24,-1.45,1.22)),(0,0,.70),40,2.2,roll=-.05)
def f3(t,D,c):   # from Qasim's eye level, Mama towering
    A2(M,t,(0,0,0),0,[(0,'hips'),(c['f_m2']+.55,'pointup')],[(0,'shock'),(c['f_m2']+.5,'smug')],who='mama',look=Z.cam.location,lean=.25); camset(two(t,D,(-.35,-1.55,.62),(-.22,-1.30,.70)),(0,0,1.36),24,3.5,roll=.06)
def f4(t,D,c):   # Sakina fountain
    k=ease(t,.1,.5); A2(S,t,(0,0,0),.05,[(0,'cry'),(.6,'shrug')],'cry',who='sak',look=(0,-3,1.7),shake=k); tears(S,t,k,1.1); camset(two(t,D,(.55,-1.85,1.05),(-.45,-1.6,1.22)),(0,0,1.13),36,2.8)
def f5(t,D,c):   # whip looks, dutch
    g=kf(t,(0,(-2,-2,.8)),(.5,(-2,-2,.8)),(.75,(2.4,-1.6,.9)),(1.5,(2.4,-1.6,.9)),(1.8,(.2,-2,1.0))); A2(Q,t,(0,0,0),0,[(0,'idle'),(1.7,'shrug')],'worry',who='qas',look=g,shake=.4); camset(two(t,D,(-.25,-1.75,.52),(.15,-1.35,.58)),(0,0,.72),34,2.4,roll=.10-.2*ease(t,.5,.8))
def f6(t,D,c):   # extreme close-up of the kara
    A2(Q,t,(0,0,0),0,'kara','awe',look='x' and (-.03,-.4,.5)); k=ease(t,.5,1.5); km.inputs['Emission Strength'].default_value=1.8*k*(.8+.2*math.sin(t*12)); p=Q.world('handR'); glow(p+A([0,-.14,.08]),2.2*k); camset(two(t,D,p+A([-.30,-.52,.16]),p+A([-.12,-.38,.12])),p+A([.01,0,.01]),55,1.4)
def f7(t,D,c):   # eyes
    A2(Q,t,(0,0,0),0,'fold',[(0,'worry'),(c['f_q3']+.1,'det')],who='qas',look=(.1,-3,.95)); glow((0,-.5,.45),2.5+math.sin(t*9)); camset(two(t,D,(.05,-1.15,.74),(0,-.72,.76)),(0,0,.745),38,1.6)
def f8(t,D,c):   # lesson to camera
    A2(M,t,(.25,.1,0),-.05,[(0,'idle'),(c['f_les']+.2,'pointup')],'happy',who='mama',look=Z.cam.location); A2(Q,t,(-.38,-.15,0),.05,[(0,'idle'),(c['f_les']+1.6,'cheer')],'happy',look=Z.cam.location,ph=1); A2(S,t,(.98,.25,0),-.2,'idle',[(0,'happy'),(D-1.3,'wink')],look=Z.cam.location,ph=2); camset(two(t,D,(.2,-3.5,1.0),(.2,-2.9,1.05)),(.25,0,1.0),34,3)
def f9(t,D,c):   # night, top down on the sandook
    o=ease(t,1.3,2.4); A2(M,t,(0,1.0,0),0,[(0,'reach')],'soft',look=(0,0,.2),kneel=1,lean=.25); box_((0,0,0),o); kar.set((0,-.02,.17),(0,0,t*.4)); kar.glow(.3+1.5*o); glow((0,0,.36),7*o); camset(two(t,D,(.05,-.55,2.75),(.35,-1.55,1.35)),(0,.18,.25),34,4,roll=.25*(1-t/D))
def f10(t,D,c):  # face lit from below, over the box
    kn=.0; A2(M,t,(0,.82,0),0,'hold','soft',who='mama',look=(0,-.05,.75),kneel=1); p=(M.world('handL')+M.world('handR'))/2+A([0,-.03,.05]); kar.set(p,(1.15,0,.3*math.sin(t))); kar.glow(1.6+.3*math.sin(t*7)); glow(p+A([0,-.06,.06]),4+.6*math.sin(t*7)); box_((0,0,0),1); camset(two(t,D,(-.75,-1.05,1.05),(-.35,-.80,1.12)),(0,.5,1.12),42,2)
def f11(t,D,c):  # kara in front, Mama's eyes behind (rack focus)
    A2(M,t,(0,.82,0),0,'hold',[(0,'soft'),(1.2,'proud')],look=(0,-1.2,1.05),kneel=1); kar.set((.0,.10,.97),(1.35,0,t*1.3),1.15); kar.glow(1.5); glow((0,.0,1.08),4); e=ease(t,.8,1.6); camset((.03,-.55,1.06),(0,.6,1.12),50,1.0,.66*(1-e)+1.16*e)
def f12(t,D,c):  # hero silhouette against the moon
    A2(M,t,(0,2.75,.9),.0,[(0,'hips'),(1.6,'hero')],'proud',look=(1,-6,3)); HM.on(t,back(t/.5),max(0,1-t/.4)*.6,wind=(3.5,.5,1.0)); camset(two(t,D,(-1.3,-1.9,.45),(-.7,-.9,.55)),(.15,2.75,2.05),30,None,roll=-.07)
# ================================================================ S2 E1
def a0(t,D,c):
    z=.75+.18*math.sin(t*1.8)+.5*ease(t,0,.8); A2(M,t,(.55,1.2,z),-.25,'fly','proud',look=(-.5,-1.2,.9),fly=1,tilt=.12); HM.on(t,1,wind=(2.2,1.2,.8)); A2(Q,t,(-.45,-.75,0),2.55,[(0,'idle'),(c['a_q1'],'shock')],'awe',who='qas',look=M); camset(two(t,D,(-1.05,-2.55,.34),(-.35,-2.35,.42)),(.18,.6,1.35),24,None,roll=.08)
def a0b(t,D,c): # reaction close-up
    A2(Q,t,(0,0,0),.2,'shock','awe',look=(.8,-1.6,2.6),face=dict(open=.7,oo=.2)); camset(two(t,D,(.35,-1.35,.95),(.22,-1.0,.88)),(0,0,.76),38,1.8)
def a1(t,D,c):  # crane down into the night roof
    A2(M,t,(0,.82,0),0,'idle','soft',look=(0,0,.2),kneel=1); A2(S,t,(.95,-.05,0),-1.2,[(0,'idle'),(c['a_s1'],'point')],'happy',who='sak',look=(0,0,.2) if t<c['a_s1']+.8 else M,ph=1); A2(Q,t,(-.85,-.1,0),1.1,'idle','happy',look=(0,0,.25),ph=2); box_((0,0,0),0); glow((-.6,-.9,1.5),16); camset(kf(t,(0,(1.6,-5.8,3.9)),(D*.7,(.5,-3.6,1.35)),(D,(.4,-3.4,1.25))),kf(t,(0,(0,1.5,1.7)),(D*.7,(.05,.1,.72))),30,None)
def a2(t,D,c):
    o=ease(t,c['a_m1']+.8,c['a_m1']+1.7); A2(M,t,(0,.82,0),0,'reach',[(0,'soft'),(.8,'smug')],who='mama',look=(-.5,-1,.9) if t<c['a_m1']+.9 else (0,0,.3),kneel=1); box_((0,0,0),o); kar.set((0,-.02,.17),(0,0,t*.4)); kar.glow(1.8*o); glow((0,-.05,.40),8*o); camset(two(t,D,(.8,-1.35,.62),(.45,-1.15,.78)),(0,.45,.92),34,2.4,roll=.05)
def a3(t,D,c):  # over the kids' shoulders
    A2(M,t,(0,.82,0),0,[(0,'hold'),(c['a_m2']+1.6,'hips')],[(0,'soft'),(c['a_m2']+1.5,'proud')],who='mama',look=(-.3,-.8,.85)); p=(M.world('handL')+M.world('handR'))/2; kar.set(p+A([0,-.05,.05]) if t<c['a_m2']+1.6 else (0,0,-3),(1.2,0,t)); kar.glow(1.6); glow((0,-.1,1.1),5); A2(Q,t,(-.42,-.75,0),2.85,'idle','awe',look=M); A2(S,t,(.52,-.78,0),3.5,'idle','awe',look=M,ph=1); camset(two(t,D,(-.9,-2.35,1.28),(-.35,-2.15,1.22)),(.02,.4,1.18),34,2.2,2.9)
def a4(t,D,c):
    A2(Q,t,(-.18,0,0),.1,[(0,'shock'),(c['a_q2']+.6,'cheer')],[(0,'awe'),(c['a_q2']+.7,'laugh')],who='qas',look=(.1,-2,1.5),hop=[c['a_q2']+.8]); A2(S,t,(.52,.22,0),-.1,'shock','awe',look=(.1,-2,1.5),ph=1); glow((0,-.8,.9),6); camset(two(t,D,(.25,-2.0,.62),(.05,-1.55,.72)),(.12,0,.86),32,2.2)
def a5(t,D,c):  # macro: drop falls on the kara
    A2(M,t,(0,.82,0),0,'hold','soft',who='mama',look=(0,0,.6),kneel=1); td=c['a_m3']+1.2; u=t-td; kar.set((0,-.35,.62),(.35,0,t*.5),1.2); k=ease(u,.33,.6); kar.glow(.3+2*k); glow((0,-.45,.72),9*k); z=.95-max(0,u)**2*3.2
    if z>.63: drp.set([(0.045,-.35,min(z,.95)-.0)],[.013])
    elif u<1.1: v=u-.32; a=np.arange(3)*2.1; drp.set(np.stack([.045+.12*v*np.cos(a),-.35+.12*v*np.sin(a),0*a+.64+.5*v-4*v*v],1),.007*max(0,1-v/.6))
    camset(two(t,D,(.28,-.95,.86),(-.12,-.88,.76)),(0,-.35,.635),50,1.6)
def a6(t,D,c):
    A2(M,t,(0,.5,0),0,[(0,'hips'),(c['a_m4']+.3,'hero')],'proud',who='mama',look=(-.2,-2,1.6)); A2(Q,t,(-.75,.05,0),.35,[(0,'idle'),(c['a_m4']+1.0,'cheer')],'laugh',look=M,hop=[c['a_m4']+1.1,c['a_m4']+1.55]); A2(S,t,(.78,.1,0),-.35,[(0,'idle'),(c['a_m4']+1.1,'cheer')],'laugh',look=M,hop=[c['a_m4']+1.25],ph=1); kar.set((0,0,-3)); glow((0,-1.2,.7),12); camset(two(t,D,(-.5,-2.7,.28),(.4,-2.6,.38)),(0,.3,1.12),26,None,roll=-.06)
def b1(t,D,c):  # orbit around the training line
    A2(M,t,(0,.6,0),0,[(0,'hips'),(c['a_m5']+.2,'pointup'),(c['a_m5']+1.7,'hold')],'proud',who='mama',look=(0,-1,.8)); A2(Q,t,(-.42,-.75,0),2.9,'idle','happy',look=M); A2(S,t,(.45,-.75,0),3.4,'idle','happy',look=M,ph=1); an=-.95+1.25*t/D; camset(orbit((0,0),3.7,an,1.15+.35*math.sin(t/D*3)),(0,.1,1.0),30,None)
def b2(t,D,c):
    A2(Q,t,(0,0,0),-.1,[(0,'idle'),(c['a_q3'],'think')],'worry',who='qas',look=(.25,-1.5,1.5),roll=.06,face=dict(skew=.6)); camset(two(t,D,(-.35,-1.5,.95),(-.3,-1.2,.9)),(0,0,.72),38,2)
def b3(t,D,c):
    A2(M,t,(0,0,0),0,[(0,'hips'),(c['a_m6']+.5,'point')],'smug',who='mama',look=Z.cam.location,lean=.3*ease(t,.3,.8)); camset(two(t,D,(.20,-1.25,1.15),(.08,-.92,1.25)),(0,-.1,1.40),32,2)
def b4(t,D,c):  # basin: profile close-up with bubbles
    A2(Q,t,(2.22,2.22,.26),2.15,[(0,'reach')],'laugh',look=(3.3,2.3,1.0)); A2(M,t,(1.55,2.35,0),1.15,[(0,'hips'),(c['a_m7']+.3,'pointup')],'happy',who='mama',look=Q); r=np.random.default_rng(3).uniform(0,1,(46,4)); p=(Q.world('handL')+Q.world('handR'))/2; ph=(r[:,0]+t*(.25+.3*r[:,1]))%1; bub.set(np.stack([p[0]+(r[:,2]-.5)*(.22+.5*ph),p[1]-.02+(r[:,3]-.5)*.2-.1*ph,p[2]+.02+.75*ph**1.3],1),(.014+.028*r[:,1])*np.sin(np.pi*np.clip(ph+.1,0,1)))
    wat.set([(2.35+.004*math.sin(i*3+t*20),2.70,1.02-.02*i) for i in range(9)],.016); camset(two(t,D,(4.0,1.35,1.25),(3.6,1.45,1.15)),(2.10,2.45,1.10),32,2.6)
def b5(t,D,c):  # launch pad: ground-level, looking past his shoes
    T=c['a_s2']; go=T+ENVd('a_s2')-.35; cr=.9*ease(t,.2,go); up=max(0,t-go)**2*9; sh=math.sin(t*38)*.3*cr*(t<go)
    A2(S,t,(.95,.35,0),-.7,[(0,'idle'),(T,'pointup'),(go,'cheer')],'happy',who='sak',look=Q if up<2 else (0,0,4)); A2(M,t,(-1.05,.45,0),.6,[(0,'fold'),(go,'cheer')],'happy',look=Q if up<2 else (0,0,4),ph=2); A2(Q,t,(0,0,up),0,[(0,'steer'),(go,'hero')],[(0,'det'),(go,'laugh')],look=(0,-2,1.4+up),kneel=cr*(t<go),lean=.35*(t<go),shake=sh*3); HQ.on(t,1,max(0,1-abs(t-go)/.25)*.35,wind=(.4,.9,.5) if t<go else (0,.3,-5)); camset((.55,-1.75,.16),(0,0,.62+.5*min(up,2.2)),22,None,roll=.05,shake=(.02*math.sin(t*60)*(abs(t-go)<.3),.02*math.sin(t*51)*(abs(t-go)<.3)))
def b6(t,D,c):  # flying beside him, camera rolls
    x=-3.5+2.4*t; T=c['a_q4']; wb=ease(t,T+1.2,T+1.9); z=3.3+.25*math.sin(t*2.2)+wb*.35*math.sin(t*9); A2(Q,t,(x,1.0,z),1.45,[(0,'fly'),(T+1.35,'up')],[(0,'laugh'),(T+1.3,'shock')],who='qas',fly=1,tilt=1.15-.5*wb*(1+math.sin(t*8))*.6,roll=.9*wb*math.sin(t*6),look=None); HQ.on(t,1,wind=(-9,.5,.5)); camset((x+.45-.5*t/D+.12*VT,-1.75-.5*VT,z+.28-.6*(t/D)),(x+.10+.22*VT,1.0,z+.12),30-7*VT,3.5,roll=.16*math.sin(t*1.6))
def b7(t,D,c):  # crash in the laundry, held by the hoodie
    h=.40; sw=.35*math.exp(-t*1.1)*math.sin(t*7); A2(Q,t,(-2.2+sw*.25,2.72,h+.52),sw*.4,'back',[(0,'shock'),(.9,'tired')],look=(-2.2,-2,1.2),roll=sw,feet=dict(footL=(.058,.0,.05+.03*math.sin(t*7)),footR=(-.058,.0,.05-.03*math.sin(t*7)))); HQ.on(t,1,wind=(0,.3,0),aura=.5); a=np.arange(5)*1.257+t*4; HQ.sp.set(np.stack([-2.2+sw*.25+.33*np.cos(a),2.72+.33*np.sin(a),0*a+h+1.62],1),.026); camset(two(t,D,(-1.9,-.6,1.55),(-2.1,.35,1.50)),(-2.2,2.7,1.45),34,None)
def b8(t,D,c):  # Baba arrives, shot between Mama and Qasim
    A2(Bb,t,(-3.2,.9,0),1.15,[(0,'idle'),(c['a_b1']+.3,'point')],'worry',who='baba',walk=(0,(-4.2,1.0,0),1.1,(-1.75,.6,0)),look=(-.4,.1,1.2)); A2(M,t,(.35,-.5,0),-1.9,'back','shock',look=Bb,ph=1); HM.on(t,1,wind=(.6,.2,.2),aura=0); HM.sp.off(); A2(Q,t,(-.45,-.85,0),-1.8,'idle','shock',look=Bb); camset(two(t,D,(1.35,-2.1,1.15),(1.0,-1.95,1.2)),(-1.0,.35,1.2),31,3.2,3.4,roll=-.06)
def b9(t,D,c):  # nervous close-up with sweat drops
    A2(M,t,(0,0,0),-.15,'back',[(0,'shock'),(c['a_m8'],'worry'),(c['a_m8']+1.0,'laugh')],who='mama',look=[(-1.2,-1.4,1.5),(1.2,-1.2,1.9)][int(t*1.6)%2],shake=.7); o=M.world('head',A([0,0,.24])); drp.set([o+A([.19,-.08,.05-.20*((t*1.1)%1)]),o+A([-.18,-.09,.02-.20*((t*1.1+.5)%1)])],.013); camset(two(t,D,(-.25,-1.15,1.42),(.05,-.85,1.45)),(0,0,1.43),36,1.8,roll=.07)
def b10(t,D,c):
    A2(Bb,t,(0,0,0),.1,'hips','worry',who='baba',look=(.4,-1.6,1.5),face=dict(browout=.9,skew=.7,smile=-.2,browin=-.3)); camset(two(t,D,(.3,-1.35,1.32),(.2,-.85,1.50)),(0,0,1.56),40,1.8)
def b11(t,D,c):
    T=c['a_b3']; k=ease(t,.1,.4)*(1-ease(t,T+.7,T+.9)); A2(S,t,(-.35,-.35,0),2.35-1.9*ease(t,T+.8,T+1.1),[(0,'cry'),(T+.8,'hips')],[(0,'cry'),(T+.8,'wink')],who='sak',look=Bb if t<T+.8 else Z.cam.location,shake=k); tears(S,t,k,1.0); A2(Bb,t,(.75,.55,0),-.75,[(0,'idle'),(T,'shrug')],[(0,'neutral'),(.5,'shock')],who='baba',look=S,shake=ease(t,T,T+.3)*.5); camset(two(t,D,(-1.75,-1.75,1.35),(-1.15,-1.9,1.30)),(.15,.05,1.22),32,None)
def b12(t,D,c): # macro on the dry tap, Qasim behind
    A2(Q,t,(1.72,2.15,0),1.75,[(0,'reach'),(c['a_q5']+.4,'shrug')],[(0,'happy'),(c['a_q5'],'worry')],who='qas',look=(2.35,2.7,1.0)) ; u=(t-.35); z=1.03-3.0*max(0,u)**2; drp.set([(2.35,2.70,z)],[.017 if z>.86 else 0]); camset(two(t,D,(2.72,1.95,1.16),(2.75,1.35,1.12)),(2.16,2.62,.97),30,2.6,.85 if t<c['a_q5']-.1 else 1.25)
def b13(t,D,c): # dolly zoom
    A2(M,t,(0,0,0),.05,[(0,'idle'),(c['a_m9'],'shock')],[(0,'worry'),(c['a_m9'],'shock')],who='mama',look=(0,-3,1.5)); u=t/D; d=2.9-1.9*u*u*(3-2*u); camset((0,-d,1.40),(0,0,1.42),22*d,None)
def b14(t,D,c): # the villain, worm's-eye
    A2(Se,t,(0,2.55,.92),.0,[(0,'hips'),(c['a_v1']+1.0,'up'),(c['a_v1']+2.6,'steer')],'evil',who='seth',look=Z.cam.location,shake=.5*(talk('','seth',t).get('open',0)>.3)); glow((0,1.6,1.2),16,(.4,1,.45)); camset(two(t,D,(.9,.35,.45),(-.5,.75,.62)),(0,2.5,2.18),24,None,roll=.14-.2*t/D)
def b15(t,D,c): # backs to camera, facing the tower
    A2(M,t,(.35,.7,0),3.05,'hips','det',look=(-5.2,24,9)); A2(Q,t,(-.35,.45,0),3.1,[(0,'idle'),(1.0,'point')],'det',look=(-5.2,24,9)); A2(S,t,(1.05,.55,0),3.2,'idle','worry',look=(-5.2,24,9)); camset(two(t,D,(1.2,-3.1,1.0),(1.5,-3.9,1.5)),(-.75,3.5,1.75),30,None)
def b16(t,D,c):
    A2(M,t,(.38,0,0),-.08,[(0,'idle'),(c['a_les']+.2,'pointup')],'happy',who='mama',look=Z.cam.location); A2(Q,t,(-.36,-.2,0),.08,[(0,'shrug'),(c['a_les']+1.5,'cheer')],'laugh',look=Z.cam.location,hop=[c['a_les']+1.6]); r=np.random.default_rng(3).uniform(0,1,(46,4)); ph=(r[:,0]+t*(.12+.2*r[:,1]))%1; bub.set(np.stack([(r[:,2]-.5)*3.2,-.8+1.6*r[:,3],.2+2.0*ph],1),(.02+.05*r[:,1])*np.sin(np.pi*ph)); camset(two(t,D,(.1,-3.0,.85),(.05,-2.5,1.0)),(.05,0,1.0),32,3)
# ================================================================ S2 E2
def c0(t,D,c):  # falling, camera above him, ground rushing
    z=7.2-1.9*t; A2(Q,t,(0,.4,z),.4+t*.8,'up','shock',who='qas',look=None,tilt=-1.25,roll=.25*math.sin(t*5),fly=0,shake=.6,feet=dict(footL=(.09,-.10+.05*math.sin(t*14),.12),footR=(-.09,-.08-.05*math.sin(t*14),.14))); HQ.on(t,1,wind=(1,1.0,7),aura=.35*max(0,math.sin(t*20))); HQ.cape.o.hide_render=True; camset((.35,-.35,z+1.9),Q.world('chest')+A([0,0,0]),26,None,roll=.5*math.sin(t*1.3))
def bk5(t,y=-.35,x0=-1.6,dx=.62):
    for i,b in enumerate(bks): b.set((x0+i*dx,y+.05*math.sin(i*2),0),(0,0,i))
def c1(t,D,c):  # dolly along the empty buckets to the dry tap
    bk5(t,2.75,.2,.42); cat.set((1.15,2.25,0),.5,t,hy=.4*math.sin(t)); A2(Bb,t,(3.25,2.5,0),-1.0,'think','tired',look=(2.4,3.1,1.0)); camset(kf(t,(0,(-1.0,1.35,.42)),(D,(1.9,.95,.95))),kf(t,(0,(.3,2.8,.25)),(D,(2.3,3.0,.78))),27,3)
def c2(t,D,c):
    b=bks[0]; A2(Bb,t,(-.15,0,0),.35,[(0,'hold')],[(0,'tired'),(c['b_b1']+.8,'worry')],who='baba',look=(.6,-1.2,1.3)); p=(Bb.world('handL')+Bb.world('handR'))/2; b.set(p+A([0,-.06,-.22]),(1.9*ease(t,c['b_b1']+.5,c['b_b1']+1.0),0,.2)); drp.set([(p[0]+.03,p[1]-.28,p[2]-.3-3*max(0,t-c['b_b1']-1.1)**2)],[.016*(t>c['b_b1']+1.1)]); A2(M,t,(.95,.35,0),-.35,'hips','worry',look=Bb,ph=1); camset(two(t,D,(-.9,-2.5,1.25),(-.5,-2.0,1.35)),(.3,0,1.25),34,2.6)
def seth_on(t,**k): tk.set((0,1.6,0),(0,0,0)); A2(Se,t,(-.35,1.6,1.88),0,**k)
def c3(t,D,c):
    seth_on(t,pose=[(0,'hips'),(c['b_v1']+.2,'up'),(c['b_v1']+1.6,'point')],em=[(0,'smug'),(c['b_v1']+1.5,'evil')],who='seth',look=(.4,-3,1)); camset(kf(t,(0,(2.2,-2.6,.35)),(D,(-.4,-1.5,.75))),kf(t,(0,(.5,1.6,1.5)),(D,(-.35,1.6,2.95))),24+14*t/D,None,roll=.08)
def c4(t,D,c):
    A2(M,t,(0,0,0),.1,[(0,'fold'),(c['b_m1']+1.3,'point')],[(0,'shock'),(c['b_m1']+1.1,'angry')],who='mama',look=(.5,-1.8,2.3)); camset(two(t,D,(.42,-1.45,1.6),(.20,-.85,1.52)),(0,0,1.42),36,1.9,roll=-.05)
def c5(t,D,c):  # cat's eye level
    bks[1].set((.28,-.1,0),(0,0,.4)); cat.set((0,0,0),.15,t,hy=.25*math.sin(t*1.2),hp=-.25-.2*math.sin(t*2)*.3); A2(S,t,(-.65,.45,0),.75,[(0,'idle'),(c['b_s1'],'point')],'sad',who='sak',look=(0,0,.3),kneel=1.1,lean=.2); camset(two(t,D,(.45,-1.25,.20),(.15,-.95,.26)),(-.12,.1,.42),28,2.2,1.05)
def c6(t,D,c):  # low hero angle + burst
    T=c['b_q2']; go=T+ENVd('b_q2')+.15; A2(Q,t,(0,0,.25*max(0,math.sin(math.pi*np.clip((t-go)/.5,0,1)))),.0,[(0,'fold'),(go,'hero')],'det',who='qas',look=(.3,-2,1.6)); fl=max(0,1-abs(t-go-.05)/.3)*(t>go-.2)
    if t>=go: HQ.on(t,back((t-go)/.35),fl*.8,wind=(2.5,.7,1))
    km.inputs['Emission Strength'].default_value=1.6*ease(t,go-.6,go); camset(two(t,D,(-.35,-1.7,.30),(-.1,-1.35,.34)),(0,0,.66),26,None,roll=.06)
def c7(t,D,c):  # over Seth's shoulder, power sputters
    seth_on(t,pose=[(0,'hips'),(c['b_v2']+.3,'point')],em='evil',who='seth',look=Q); Z.vis(Se,True); act(Se,t,(-.35,1.6,1.88),0+math.pi*0,pose=[(0,'hips'),(c['b_v2']+.3,'point')],em='evil',who='seth',look=(.1,-1.6,1.0)); u=min(t/1.0,1); h=1.5*math.sin(math.pi*min(t/1.5,1)) if t<1.5 else 0; A2(Q,t,(.10,-.75,h),math.pi*.95,[(0,'hero'),(.8,'up'),(1.5,'back')],[(0,'det'),(.7,'shock'),(1.6,'sad')],look=Se,shake=t<1.5,kneel=1.1*(t>1.5)); 
    HQ.on(t,1,wind=(0,.5,.3 if t<.8 else 5 if t<1.5 else 0),aura=(1 if math.sin(t*30)>0 else .15)*(t<1.4)); camset(two(t,D,(-1.45,2.75,3.75),(-1.30,2.6,3.6)),(.0,-1.0,1.35),24,None,roll=-.05)
def c8(t,D,c):  # high, lonely
    A2(Q,t,(0,0,0),.1,'fold','sad',who='qas',look=(.2,-1,.1) if t<c['b_q3'] else (.3,-1.2,1.6),kneel=1.3,lean=.2); HQ.on(t,1,wind=(0,.2,0),aura=0); HQ.sp.off(); camset(two(t,D,(.6,-2.0,2.2),(.35,-1.45,1.45)),(0,0,.52),34,None,roll=.08)
def c9(t,D,c):
    A2(Q,t,(-.42,0,0),.75,'idle',[(0,'sad'),(c['b_m2']+1.6,'soft')],look=M); HQ.on(t,1,wind=(0,.2,0),aura=0); HQ.sp.off(); A2(M,t,(.42,.05,0),-.85,[(0,'hold'),(c['b_m2']+.7,'pray')],'soft',who='mama',look=Q,kneel=1.6,lean=.1); camset(two(t,D,(-.75+.45*VT,-1.9-.35*VT,.95),(.35-.2*VT,-1.9-.35*VT,.90)),(0,0,.88),36-13*VT,2)
def c10(t,D,c): # Sakina's tears land on the kara
    T=c['b_s2']; k=ease(t,.2,.6); A2(S,t,(.38,.15,0),-.35,[(0,'cry')],'cry',who='sak',look=(-.3,-.8,.6)); tears(S,t,k,.75); A2(Q,t,(-.45,-.15,0),.6,'kara','awe',look=S); g=ease(t,T+.8,T+1.6); km.inputs['Emission Strength'].default_value=1.8*g; glow(Q.world('handR')+A([0,-.12,.1]),2.5*g); camset(two(t,D,(-.9,-1.75,.72),(-.35,-1.55,.9)),(.0,0,.88),30,None,roll=.08)
def c11(t,D,c):
    A2(Bb,t,(.4,.1,0),-.45,[(0,'hold')],'happy',who='baba',look=Q,lean=.3); p=(Bb.world('handR')+Bb.world('handL'))/2; bottle().set(p+A([0,-.06,-.10]),(.15,.25,0),1.15); A2(Q,t,(-.55,-.35,0),1.2,'kara','laugh',look=Bb); km.inputs['Emission Strength'].default_value=2; glow(Q.world('handR')+A([0,-.12,.1]),3); camset(two(t,D,(-1.35,-1.7,.55),(-1.15,-1.45,.62)),(.05,0,1.05),28,None)
def c12(t,D,c): # back to back, fast orbit
    T=c['b_m3']; go=T+ENVd('b_m3')-.45; fl=max(0,1-abs(t-go)/.35)*(t>go-.25); A2(M,t,(.22,.1,0),-.55,[(0,'fold'),(go,'hero')],[(0,'det'),(go,'proud')],who='mama',look=(1.2,-3,1.6)); A2(Q,t,(-.30,-.12,0),.55,[(0,'fold'),(go,'hero')],[(0,'det'),(go,'laugh')],look=(-1.2,-3,1.2)); km.inputs['Emission Strength'].default_value=2*(t<go)
    if t>=go: HM.on(t,back((t-go)/.4),fl*.8,wind=(2.4,.9,1)); HQ.on(t,back((t-go)/.4),fl*.8,wind=(-2.0,.9,1))
    an=-.9+1.5*ease(t,0,D); camset(orbit((0,0),2.9,an,.45),(0,0,1.02),26,None,roll=.08*math.sin(t*2))
def c13(t,D,c): # crash zoom on Seth
    seth_on(t,pose=[(0,'hips'),(.25,'shock')],em=[(0,'evil'),(.2,'shock')],who='seth',look=(.0,-4,3),shake=1); zf=ease(t,.25,.55); camset((.1,-2.9,2.35),(-.35,1.6,2.75+.45*zf),26+44*zf,None,roll=.10*zf,shake=(.01*math.sin(t*50),0))
def spout(t,o,n=340,v=5.2,s_=1.):
    r=np.random.default_rng(9).uniform(0,1,(n,4)); L=1.15; u=((r[:,0]*L+t)%L)*(1.)+0; ok=(t-u)>0; a=r[:,1]*6.283; h=(.35+1.6*r[:,2])*s_; vz=v*(.75+.35*r[:,3]); wat.set(np.stack([o[0]+h*np.cos(a)*u,o[1]+h*np.sin(a)*u,o[2]+vz*u-4.9*u*u],1),(.034+.045*r[:,3])*ok)
def c14(t,D,c): # they yank the lid: low wide, water bursts
    T=1.35; tk.set((0,1.6,0)); go=t>T; x=ease(t,0,1.1); A2(Q,t,kf(t,(0,(-3.4,.2,2.6)),(1.1,(-.42,1.35,2.15)),(T,(-.42,1.35,2.15)),(T+.5,(-1.1,.7,3.1))),1.2*(1-ease(t,.9,1.2)),[(0,'fly'),(1.0,'reach'),(T,'up')],[(0,'det'),(T,'laugh')],who='qas',fly=1,tilt=1.0*(1-x),look=None if t<1 else (0,-3,2.4)); HQ.on(t,1,max(0,1-abs(t-T)/.3)*.4*(t>T-.1),wind=(-5*(1-x),.8,.8)); A2(M,t,kf(t,(0,(3.6,.6,3.0)),(1.1,(.62,1.5,1.95)),(T,(.62,1.5,1.95)),(T+.5,(1.5,.9,2.8))),-1.2*(1-ease(t,.9,1.2)),[(0,'fly'),(1.0,'reach'),(T,'up')],[(0,'det'),(T,'laugh')],fly=1,tilt=1.0*(1-x),look=None if t<1 else (0,-3,2.4)); HM.on(t,1,wind=(5*(1-x),.8,.8))
    if go: spout(t-T,(0,1.6,1.95),v=6.0)
    camset(two(t,D,(.6,-3.6,.45),(-.3,-4.2,.7)),(0,1.4,2.2),22,None,shake=(.03*math.sin(t*55)*go,.03*math.sin(t*47)*go),roll=.05)
def rain(t,cx=0,cy=0): r=np.random.default_rng(4).uniform(0,1,(340,4)); ph=(r[:,0]+t*1.1)%1; wat.set(np.stack([cx+(r[:,1]-.5)*8,cy+(r[:,2]-.45)*6,4.4*(1-ph)],1),.010+.010*r[:,3],(1,1,4))
def c15(t,D,c): # everyone dances, crane + orbit
    bk5(t,.95,-1.9,.95); hp=[i*.46 for i in range(14)]; A2(Bb,t,(.75,.2,0),-.2+.3*math.sin(t*3),[(0,'up')],'laugh',who='baba',hop=[(q,.07,.30) for q in hp]); A2(M,t,(-.55,.35,0),.2+.3*math.sin(t*3+1),[(0,'cheer')],'laugh',hop=[(q+.2,.07,.30) for q in hp],ph=1); A2(S,t,(1.55,-.1,0),-.5+.4*math.sin(t*4),'up','laugh',hop=[(q+.1,.09,.30) for q in hp],ph=2); A2(Q,t,(-.05,-.75,0),t*2.4 if t>1 else 0,'up','laugh',hop=[(q,.13,.34) for q in hp],ph=3); cat.set((-1.35,-.55,0),.5,t,hp=.35,hy=.3*math.sin(t*3)); rain(t); an=.75-1.3*t/D; camset(orbit((0,0),4.3,an,.7+1.6*ease(t,0,D)),(.1,0,1.05),28,None)
def c16(t,D,c):
    A2(M,t,(.42,.05,0),-.08,[(0,'idle'),(c['b_les']+.2,'pointup')],'happy',who='mama',look=Z.cam.location); A2(Q,t,(-.30,-.2,0),.05,[(0,'idle'),(c['b_les']+1.6,'cheer')],'happy',look=Z.cam.location,ph=1); cat.set((-.86,.12,0),.25,t,hy=-.1,sc=1.15); camset(two(t,D,(.02,-3.1,.75),(.02,-2.65,.90)),(-.02,0,.90),32,3)
def c17(t,D,c): # the fake: reveal from boots up
    A2(Q,t,(0,3.72,3.02),0,[(0,'hips'),(1.7,'hero')],'evil',look=(0,-4,2.5),face=dict(blink=.35)); HF.on(t,1,wind=(3.2,.6,1),aura=0); HF.sp.off(); glow((0,2.9,3.2),10,(.35,1,.45)); u=ease(t,.3,D-.4); camset((.5-.4*u,1.55,2.75),(0,3.72,3.12+.68*u),30,None,roll=.10-.1*u)
def c18(t,D,c):
    A2(Q,t,(0,0,0),0,[(0,'shock'),(c['b_q5']+1.0,'point')],[(0,'shock'),(c['b_q5']+.8,'det')],who='qas',look=Z.cam.location); HQ.on(t,1,wind=(1.2,.6,.6),aura=.6); HQ.sp.off(); camset(two(t,D,(.3,-1.75,.72),(.03,-.92,.76)),(0,0,.75),34,1.9)
def ENVd(k): return len(Z.ENV[k]['o'])/FPS
# (shot, set, needs, [(line, gap before)], tail, minimum length)
def W(n,s,nd,L=(),post=.35,mn=0): return (n,s,nd,list(L),post,mn)
EPS={
'fin':[W('f0','mela','',[('f_a1',.45)],.2,2.9),W('f1','mela','',[('f_m1',.6)],.25),W('f2','mela','',[('f_q1',.35)],.35),W('f3','mela','',[('f_m2',.3)],.45),
 W('s1','mela','',[('s_bhaago',.30),('m_haaye',None,1.85)],0,4.5),W('f4','mela','',[('f_s2',.25)],.4,2.6),W('f5','mela','',[('f_q2',.55)],.3),W('f6','mela','',[('f_s3',.2)],.55,2.6),W('f7','mela','',[('f_q3',.35)],.35),
 W('s2','mela','',[('q_mama',.25),('q_hero',None,2.75)],0,4.6),W('s3','mela','',[],0,3.4),W('s4','mela','',[('m_mera',1.05)],0,3.3),W('s5','mela','',[('q_secret',.95)],0,3.9),W('s6','mela','',[('m_isliye',.45),('m_raaz',None,3.55)],0,7.2),W('f8','mela','',[('f_les',.35)],.7),
 W('f9','roofN','ks',[('f_n4',.3)],.5,3.8),W('f10','roofN','ks',[('f_m3',.4)],.45),W('f11','roofN','ks',[('f_n5',.35)],.5,3.0),W('f12','roofN','m',[('f_n6',.7)],1.6)],
'e1':[W('a0','roofD','m',[('a_q1',.7)],.3,3.2),W('a0b','roofD','',[],0,1.1),W('a1','roofN','ks',[('a_n1',.35),('a_s1',.55)],.35),W('a2','roofN','ks',[('a_m1',.3)],.6,3.4),W('a3','roofN','ks',[('a_m2',.35)],.3),W('a4','roofN','ks',[('a_q2',.3)],.6),W('a5','roofN','ks',[('a_m3',.35)],.6),W('a6','roofN','ks',[('a_m4',.3)],.8),
 W('b1','roofD','',[('a_m5',.5)],.4),W('b2','roofD','',[('a_q3',.3)],.3),W('b3','roofD','',[('a_m6',.25)],.35),W('b4','roofD','',[('a_m7',.6)],.5),W('b5','roofD','',[('a_s2',.35)],.75),W('b6','roofD','',[('a_q4',.4)],.35),W('b7','roofD','',[],0,2.3),
 W('b8','roofD','Bm',[('a_b1',.95)],.3),W('b9','roofD','m',[('a_m8',.35)],.35),W('b10','roofD','B',[('a_b2',.3)],.6),W('b11','roofD','B',[('a_s3',.25),('a_b3',.2)],.9),W('b12','roofD','',[('a_q5',1.0)],.4),W('b13','roofD','',[('a_m9',.35)],.5),W('b14','roofD','V',[('a_v1',.4)],.6),W('b15','roofD','',[('a_n2',.5)],.5),W('b16','roofD','',[('a_les',.35)],1.2)],
'e2':[W('c0','gali','',[('b_q1',.4)],.35,2.8),W('c1','gali','Bbc',[('b_n1',.5)],.5,3.4),W('c2','gali','Bb',[('b_b1',.4)],.6),W('c3','gali','VT',[('b_v1',.8)],.4),W('c4','gali','',[('b_m1',.3)],.35),W('c5','gali','bc',[('b_s1',.6)],.5),W('c6','gali','',[('b_q2',.35)],1.3),W('c7','gali','VT',[('b_v2',1.7)],.4),W('c8','gali','',[('b_q3',.8)],.5),W('c9','gali','',[('b_m2',.4)],.5),W('c10','gali','',[('b_s2',.45)],.8),W('c11','gali','Bb',[('b_b2',.35)],.5),W('c12','gali','m',[('b_m3',.5)],1.4),W('c13','gali','VT',[('b_v3',.6)],.35),W('c14','gali','mT',[('b_q4',2.0)],.9),W('c15','gali','Bbc',[('b_b3',.5)],2.2),W('c16','gali','c',[('b_les',.35)],.7),W('c17','gali','f',[('b_a1',.4)],.5),W('c18','gali','',[('b_q5',.3),('b_n2',.35)],1.4)]}
SPK={'q_':'qas','m_':'mama','s_':'sak'}
def who(k):
    if k in LINES: return LINES[k][0]
    return {'q':'qas','m':'mam','s':'sak'}[k[0]]
sys.path.insert(0,'/home/claude/s3d'); from lines import L as LINES
def plan(ep):
    out=[]; T=0
    for n,s,nd,L,post,mn in EPS[ep]:
        t=0; c={}
        for x in L: t=x[2] if len(x)>2 else t+x[1]; c[x[0]]=t; t+=ENVd(x[0])
        D=round(max(t+post,mn)*FPS)/FPS; out.append(dict(n=n,set=s,need=nd,c=c,T=T,D=D)); T+=D
    return out
def frame(sh,f):
    t=f/FPS; upd(sh['T']+t); eng.CUR[:]=[(who(k),k,a) for k,a in sh['c'].items()]; n=sh['n']
    if n in('s1','s2','s3','s4','s5','s6'):
        reset(); [Z.vis(p,True) for p in(Q,S,M)]; getattr(Z,n)(t)
        for p in P_:
            if p.parts[0][0].hide_render: Z.vis(p,False)
    else:
        reset()
        if sh['set']=='mela': Z.power(False,t); Z.drr.location=(0,-60,0); Z.dst.hide_render=True; Z.ring.hide_render=True; Z.cape.o.hide_render=True
        globals()[n](t,sh['D'],sh['c'])
        for p in P_:
            if p.parts[0][0].hide_render: Z.vis(p,False)
SIM={'s2','s3','s5','s6','f12','a0','b5','b6','b7','b8','c0','c6','c7','c8','c9','c12','c14','c17','c18'}
if __name__=='__main__':
    ep,sn,fr,out=sys.argv[1:5]; sh=[x for x in plan(ep) if x['n']==sn][0]; os.makedirs(out,exist_ok=True); build(sh['set'],sh['need']); n=round(sh['D']*FPS)
    if ':' in fr: a,b=map(int,fr.split(':')); want=list(range(a,min(b,n)))
    else: want=[min(n-1,int(float(x)*n) if '.' in x else int(x)) for x in fr.split(',')]
    import time
    for f in range(0 if sn in SIM else min(want),max(want)+1):
        if f not in want and sn not in SIM: continue
        frame(sh,f)
        if f in want: q=time.time(); C.scene.render.filepath=f'{os.path.abspath(out)}/{sn}_{f:04d}.jpg'; bpy.ops.render.render(write_still=True); print('OK',sn,f,round(time.time()-q,1),flush=True)
