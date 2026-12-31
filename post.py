import sys,os,json,subprocess,numpy as np,wave
ep,vert=sys.argv[1],int(sys.argv[2]); 
import types
# lightweight plan (no Blender needed)
src=open('eps.py').read(); g={}
ENV=json.load(open('env.json')); FPS=24
def ENVd(k): return len(ENV[k]['o'])/FPS
from lines import L as LINES
exec(src[src.index("def W(n,s,nd"):src.index("SPK=")],g); EPS=g['EPS']
def plan(e):
    out={}
    for n,s,nd,L,post,mn in EPS[e]:
        t=0;c={}
        for x in L: t=x[2] if len(x)>2 else t+x[1]; c[x[0]]=t; t+=ENVd(x[0])
        out[n]=dict(c=c,D=round(max(t+post,mn)*FPS)/FPS)
    return out
P=plan(ep); RM=dict(s_bhaago=('sak','Mama! Upar dekho!'),m_haaye=('mama','Haaye! Ye to seedha meri taraf aa raha hai!'),q_mama=('qas','Mama!'),q_hero=('qas','SUUU-SUUU-MAN!'),m_mera=('mama','Mera… Qasim?!'),q_secret=('qas','Mama… mujhe to bas suusuu aayi thi!'),m_isliye=('mama','To isliye… din mein ATHARAH baar?!'),m_raaz=('mama','Ye raaz… ab hum teeno ka hai.'))
MUTE={'a_n1','b_n1'}   # no narrator in the first 15 seconds
o=list(P); SEG=(o[:o.index('s4')+1]+['@recap']+o[o.index('s4')+1:] if ep=='fin' else o)+['@end']
if 'c1' in P: P['c1']['D']=2.75
if vert: SEG={'fin':['f7','s2','s3','s4','s5','s6'],'e1':['a0','a2','a3','a4','b5','b6','b7'],'e2':['c3','c7','c9','c12','c13','c14']}[ep]+['@vend']
SD={'@title':2.25,'@recap':9.25,'@end':12.0,'@vend':2.5}
TL={};T=0;lines=[]
for n in SEG:
    D=P[n]['D'] if n in P else SD[n]; TL[n]=(T,D)
    if n in P: lines+=[(k,T+a) for k,a in P[n]['c'].items() if k not in MUTE]
    if n=='@recap': lines+=[('f_n1',T+.25),('f_n2',T+3.65),('f_n3',T+6.85)]
    T+=D
TOT=T; 
# ---------------------------------------------------------------- sound
sys.argv=['x',str(TOT+1)]; sys.path.insert(0,'/home/claude/susu'); import musiclib as M; from musiclib import *
mx=open('/home/claude/susu/mix.py').read().split('\n'); ns=dict(np=np,SR=SR,tt=tt,rng=np.random.default_rng(4)); exec('\n'.join(mx[11:36]),ns); w_,thump,pop,ding,spark,flush_=[ns[k] for k in('whoosh','thump','pop','ding','sparkle','flush')]
n=int((TOT+3)*SR); Vv=np.zeros(n); Sx=np.zeros(n)
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
def ad(b,a,t,q=1.):
    i=int(max(t,0)*SR); a=a[:len(b)-i]; b[i:i+len(a)]+=a*q
VO={}
for k,t in lines: a=rd(f'a/{k}.wav'); r=np.sqrt((a[np.abs(a)>.01]**2).mean()); ad(Vv,a*.125/r,t); VO[k]=(t,t+len(a)/SR)
def fx(a,t,q=1.):   # effects never sit on a spoken line
    d=len(a)/SR; hit=[(s,e) for s,e in VO.values() if s<t+min(d,.35) and e>t]
    ad(Sx,a,t,q*(.10 if hit else 1))
def mood(kind,a,b):
    t=a; d=b-a
    if d<=.2: return
    if kind=='tension':
        put(harmonium([hz(-12),hz(-11),hz(-5)],d,.55),a); i=0
        while t<b-.1: put(ghe(.5),t,.7); put(na(.3),t+.25,.45); t+=.5
    elif kind=='play':
        sc=(0,4,2,5,4,7,5,4,2,0,2,-1,0); i=0
        while t<b-.15: put(pluck(hz(sc[i%13]-12),.4,.55),t); (i%2==0) and put(na(.35),t,.35); (i%4==2) and put(ghe(.4),t,.45); t+=.27; i+=1
    elif kind=='wonder':
        put(harmonium([hz(-12),hz(-5),hz(4)],d,.42,.5),a); sc=((7,.8),(9,.5),(12,1.0),(11,.5),(7,.9),(4,.6),(7,1.1)); i=0
        while t<b-.6: s,l=sc[i%7]; put(bansuri(hz(s),l,.42),t+.1); put(pluck(hz(s-12),.6,.25),t); t+=l; i+=1
    elif kind=='sad':
        put(harmonium([hz(-12),hz(-9),hz(-5)],d,.45,.4),a); sc=((3,1.0),(2,.6),(0,1.2),(-2,.8),(0,1.4)); i=0
        while t<b-.6: s,l=sc[i%5]; put(bansuri(hz(s),l,.5),t+.1); t+=l; i+=1
    elif kind=='hero':
        put(boom(.9),a,.7); put(cymbal(.9),a,.6); k=max(1,int(d/1.1)); chaal(a,max(1,round(d/2.2)),.55); sc=((0,.28),(4,.28),(7,.28),(12,.6),(9,.28),(7,.55)); i=0; t=a+.1
        while t<b-.4: s,l=sc[i%6]; put(bansuri(hz(s),l,.5),t); t+=l; i+=1
    elif kind=='villain':
        put(harmonium([hz(-17),hz(-12),hz(-11)],d,.7,.3),a); i=0
        while t<b-.1: put(ghe(.7),t,.9); (i%2) and put(pluck(hz((-12,-11,-9,-11)[i%4]),.4,.5),t+.2); t+=.6; i+=1
    elif kind=='warm': theme(a,.55,max(1,round(d/2.31)),0)
    elif kind=='dance':
        put(cymbal(.9),a,.6); chaal(a,max(1,round(d/2.2)),.62); theme(a,.62,max(1,round(d/2.31)),0)
MO={'f0':'tension','@title':'hero','@recap':'wonder','f1':'play','f2':'play','f3':'play','s1':'tension','f4':'sad','f5':'tension','f6':'wonder','f7':'wonder','s2':'hero','s3':'hero','s4':'wonder','s5':'play','s6':'warm','f8':'warm','f9':'wonder','f10':'wonder','f11':'wonder','f12':'hero','@end':'dance','@vend':'hero',
 'a0':'hero','a0b':'hero','a1':'wonder','a2':'wonder','a3':'wonder','a4':'wonder','a5':'wonder','a6':'hero','b1':'play','b2':'play','b3':'play','b4':'play','b5':'tension','b6':'hero','b7':'play','b8':'tension','b9':'play','b10':'play','b11':'sad','b12':'tension','b13':'tension','b14':'villain','b15':'villain','b16':'warm',
 'c0':'tension','c1':'sad','c2':'sad','c3':'villain','c4':'villain','c5':'sad','c6':'hero','c7':'villain','c8':'sad','c9':'wonder','c10':'wonder','c11':'wonder','c12':'hero','c13':'hero','c14':'hero','c15':'dance','c16':'warm','c17':'villain','c18':'tension'}
i=0; ks=list(TL)
while i<len(ks):
    j=i
    while j+1<len(ks) and MO[ks[j+1]]==MO[ks[i]] and not(MO[ks[i]]=='hero' and ks[j+1] in('c12','c14','s2')): j+=1
    a=TL[ks[i]][0]+(1.95 if ks[i]=='s2' else 0); b=TL[ks[j]][0]+TL[ks[j]][1]
    if ks[i]=='s2': mood('tension',TL['s2'][0],a)
    mood(MO[ks[i]],a,b); i=j+1
def at(s,o=0): return TL[s][0]+o
def buzz(d,f0,f1): t=tt(d); ph=2*np.pi*np.cumsum(np.interp(t,[0,d],[f0,f1])+18*np.sin(t*9))/SR; return (np.sin(ph*2)*.5+np.sin(ph*3.02)*.3)*np.interp(t,[0,.1,d-.1,d],[0,1,1,0])
def drip(): t=tt(.18); return np.sin(2*np.pi*(900*t+2600*t*t))*np.exp(-t*24)
def splash(d=1.4): t=tt(d); x=np.random.default_rng(2).standard_normal(len(t)); x=np.convolve(x,np.ones(7)/7,'same'); return x*np.exp(-t*2.2)*np.interp(t,[0,.03],[0,1])
def meow(): t=tt(.55); f=np.interp(t,[0,.15,.55],[520,820,480]); p=2*np.pi*np.cumsum(f)/SR; return (np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p))*np.sin(np.pi*t/.55)**.7*.4
F={'f0':[(buzz(.42,150,230),0,.12),(w_(.6),2.5,.4)],'@title':[(thump(60,.5),.05,.8),(spark(.8),.3,.4)],'@recap':[(w_(.3),3.5,.35),(w_(.3),6.6,.35),(spark(.9),8.75,.5)],'f2':[(pop(600),.12,.2)],'f3':[(ding(1320,.5),1.7,.3)],'s1':[(buzz(.28,160,200),0,.10),(w_(.45),1.38,.4)],'f5':[(w_(.2),.45,.3)],'f6':[(spark(.7),1.95,.4)],'s2':[(flush_(1.2),1.2,.28),(w_(.3),2.1,.4),(thump(70,.5),4.25,.5)],'s3':[(w_(1.0),.15,.6),(thump(60,.6),1.36,.9),(ding(660,.5),1.37,.3),(thump(80,.4),2.35,.5)],'s4':[(spark(.7),.75,.2)],'s5':[(pop(500),.45,.25),(pop(720),3.2,.2)],'s6':[(thump(110,.1),3.40,.15),(ding(1980,.7),6.05,.35)],
 'f9':[(thump(90,.3),1.3,.3),(spark(.9),2.98,.4)],'f11':[(spark(.7),2.5,.35)],'f12':[(w_(.6),.02,.6),(thump(60,.5),.45,.6)],'@end':[(ding(1320,.6),.3,.3)],'@vend':[(thump(60,.4),.05,.7)],
 'a0':[(w_(.6),.05,.6),(spark(.6),2.4,.3)],'a0b':[(pop(650),.1,.3)],'a2':[(spark(1.),2.3,.45)],'a4':[(ding(1320,.4),1.9,.25)],'a5':[(drip(),1.88,.5),(spark(.9),3.75,.5)],'a6':[(thump(80,.3),1.4,.4)],'b1':[(ding(990,.3),.1,.35)],'b4':[(pop(700),.1,.2),(pop(900),.3,.2),(pop(800),3.7,.2)],'b5':[(thump(60,.6),1.8,.7),(w_(.6),1.82,.7)],'b6':[(w_(.4),.0,.4)],'b7':[(thump(70,.5),.05,.9),(ding(1500,.4),.5,.25),(ding(1700,.4),.95,.2),(ding(1500,.4),1.4,.2)],'b8':[(thump(120,.15),.2,.3),(thump(120,.15),.5,.3),(thump(120,.15),.8,.3)],'b11':[(ding(1980,.6),4.75,.35)],'b12':[(drip(),.62,.6)],'b13':[(thump(50,.6),2.35,.7)],'b14':[(thump(50,.6),.05,.8)],'b16':[(pop(800),.1,.2),(ding(1980,.6),3.6,.3)],
 'c0':[(w_(.35),0,.5),(w_(.8),1.95,.6)],'c1':[(drip(),.2,.4)],'c2':[(drip(),2.5,.5)],'c3':[(thump(55,.6),.1,.8)],'c5':[(meow(),.02,.5),(meow(),2.45,.3)],'c6':[(flush_(.7),1.9,.25),(thump(70,.5),2.1,.7)],'c7':[(w_(.4),.05,.5),(pop(300),.75,.4),(pop(250),.95,.4),(thump(60,.5),1.5,.9)],'c9':[(spark(.5),3.3,.25)],'c10':[(spark(.8),2.1,.45)],'c12':[(thump(60,.6),2.45,.9),(spark(.9),2.6,.5)],'c13':[(w_(.3),.2,.5)],'c14':[(w_(.7),.1,.6),(pop(200),1.33,.8),(splash(1.5),1.36,.5),(splash(.7),3.4,.25)],'c15':[(splash(.5),.0,.2),(meow(),4.1,.3)],'c17':[(thump(50,.5),.05,.7)],'c18':[(thump(70,.4),.05,.5)]}
for s,L in F.items():
    if s in TL: [fx(a,at(s,o),q) for a,o,q in L]
mu=M.out[:n] if len(M.out)>=n else np.pad(M.out,(0,n-len(M.out))); mu=mu/np.abs(mu).max()*.62; Sx*=.8
G=np.ones(n)
for a,b in VO.values(): i,j=int((a-.12)*SR),int((b+.10)*SR); G[max(i,0):j]=.17
k=np.hanning(int(.22*SR)); k/=k.sum(); from scipy.signal import fftconvolve,butter,sosfilt
G=fftconvolve(G,k,'same'); bed=mu*G+Sx; band=butter(4,[300,3400],'band',fs=SR,output='sos'); vb,bb=sosfilt(band,Vv),sosfilt(band,bed); low=[]
for key,(a,b) in VO.items():
    i,j=int(a*SR),int(b*SR); r=20*np.log10(np.sqrt((vb[i:j]**2).mean())/np.sqrt((bb[i:j]**2).mean()+1e-12)); low.append((round(r,1),key))
print(ep,vert,'length',round(TOT,2),'quietest voice margins',sorted(low)[:3])
x=(Vv+bed)[:int(TOT*SR)]; x[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR)); x/=np.abs(x).max()/.95; name=f'{ep}{"v" if vert else ""}'
f=wave.open(name+'.wav','wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype(np.int16).tobytes()); f.close()
# ---------------------------------------------------------------- picture
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,HH=(1080,1920) if vert else (1920,1080); FD='/home/claude/susu/fonts/'
def bal(s):
    f=ImageFont.truetype(FD+'Baloo2.ttf',s)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
bang=lambda s: ImageFont.truetype(FD+'Bangers.ttf',s)
def big(d,xy,t,s,fill='#ffd21f',st='#3a0d10',an='mm',sw=None): d.text(xy,t,font=bang(s),fill=fill,stroke_width=sw or max(5,s//11),stroke_fill=st,anchor=an)
CH=dict(sak=('SAKINA','#1f9c8c'),mama=('MAMA','#d63f84'),qas=('QASIM','#d81f2b'),baba=('BABA','#5b6b80'),seth=('SUKHA SETH','#a86a10'),amara=('AMARA','#3b55b8'),nar=('','#000'))
OV=[]
def ov(im,a,b): fn=f'ov/{name}_{len(OV)}.png'; im.save(fn); OV.append((fn,a,b))
os.makedirs('ov',exist_ok=True)
def new(): im=Image.new('RGBA',(W,HH),(0,0,0,0)); return im,ImageDraw.Draw(im)
for key,(a,b) in VO.items():
    who,txt=RM[key] if key in RM else (LINES[key][0],LINES[key][2]); lab,c=CH[who]; im,d=new(); fs=58 if not vert else 62; f=bal(fs); wd=txt.split(); rows=['']
    for q in wd:
        if d.textlength((rows[-1]+' '+q).strip(),f)>(1500 if not vert else 900): rows.append(q)
        else: rows[-1]=(rows[-1]+' '+q).strip()
    y0=(985 if not vert else 820 if key=='b_v2' else 1400)-(len(rows)-1)*fs*1.12
    if lab: g_=bal(32); cw=d.textlength(lab,g_)+34; d.rounded_rectangle((W/2-cw/2,y0-86,W/2+cw/2,y0-40),16,fill=c); d.text((W/2,y0-63),lab,font=g_,fill='white',anchor='mm')
    for i,q in enumerate(rows): d.text((W/2,y0+i*fs*1.12),q,font=f,fill='white' if lab else '#ffe9a0',stroke_width=7,stroke_fill='#1a1020',anchor='mm')
    ov(im,a,b+.15)
def stick(t,a,b,xy,s,rot=-5,**k):
    im,d=new(); big(d,xy,t,s,**k); im=im.rotate(rot,center=xy,resample=Image.BICUBIC); ov(im,a,b)
def bar(a,b,p,lab='SUSU POWER'):
    im,d=new(); x0,y0=(W/2-330,70) if not vert else (W/2-330,230); big(d,(W/2,y0-8),lab,46,'#ffffff'); d.rounded_rectangle((x0,y0+28,x0+660,y0+72),22,fill='#1b1420',outline='#ffffff',width=5); 
    if p>0: d.rounded_rectangle((x0+7,y0+35,x0+7+646*max(p,.05),y0+65),15,fill='#ffc21f' if p>.2 else '#ff3b30')
    d.text((x0+690,y0+50),f'{int(p*100)}%',font=bal(44),fill='white',stroke_width=5,stroke_fill='#1b1420',anchor='lm') if not vert else d.text((W/2,y0+104),f'{int(p*100)}%',font=bal(44),fill='white',stroke_width=5,stroke_fill='#1b1420',anchor='mm'); ov(im,a,b)
HOOK={'fin':'AAJ MAMA KO PATA CHAL JAYEGA!','e1':'MAMA BHI HERO?!','e2':'POWER KHATAM?!'}[ep]; s0=SEG[0]; 
if vert:
    hh={'fin':['MAMA KO PATA','CHAL GAYA!'],'e1':['MAMA BHI','HERO THI?!'],'e2':['PAANI CHOR','VS SUSUMAN!']}[ep]
    im,d=new(); [big(d,(W/2,{'fin':210,'e1':1000,'e2':1000}[ep]+i*150),q,140,'#ffffff' if i==0 else '#ffd21f') for i,q in enumerate(hh)]; ov(im,0,2.3)
else: stick(HOOK,0,TL[s0][1],*(((W/2,120),104,-2) if ep=='fin' else ((420,850),104,-4) if ep=='e2' else ((440,170),100,-4)))
def S(s,t,a,b,xy,sz,**k):
    if s in TL: 
        if vert: xy=(W/2,330); sz=int(sz*.9); a=max(a,2.35) if s==s0 else a
        stick(t,at(s,a),at(s,b) if b else at(s,TL[s][1]),xy,sz,**k)
S('f3','18 BAAR!',P.get('f3',{}).get('c',{}).get('f_m2',0)+.75 if ep=='fin' else 0,None,(1450,300),170); S('s2','SUUU-SUUU-MAN!',2.75,4.5,(W/2,130),150); 
S('b1','USOOL #1',.5,None,(330,150),110); S('b4','USOOL #2',.5,None,(330,150),110); S('b7','DHADAAM!',.05,1.2,(1450,230),150); S('b16','AAJ KA SABAK: HAATH DHONA!',.2,None,(W/2,110),92,rot=-1); S('f8','AAJ KA SABAK: MAMA BABA KO BATAO!',.2,None,(W/2,105),84,rot=-1); S('c16','AAJ KA SABAK: PAANI BACHAO!',.2,None,(W/2,105),92,rot=-1); S('c3','1 BALTI = 1000 RUPAY!',1.8,None,(1350,190),110); S('c17','NAQLI SUSUMAN?!',1.7,None,(W/2,130),130); S('b14','SUKHA SETH',.1,1.6,(W/2,130),140,fill='#9dff5a',st='#10240a'); S('f12','MAMA BHI HERO?!',.6,3.2,(1330,220),120)
S('a1','EK RAAT PEHLE…',.15,2.3,(W/2,130),120,rot=-1); S('c1','NAL SOOKH GAYE!',.2,None,(W/2,130),120)
def tag(s,l1,l2):
    if s in TL and not vert: im,d=new(); big(d,(70,70),l1,50,'#ffffff',an='lm'); big(d,(70,140),l2,74,'#ffd21f',an='lm'); ov(im,at(s,.1),at(s,TL[s][1]))
tag('f1','SUSUMAN · SEASON 1 FINALE','MAMA KO PATA CHAL GAYA!'); tag('a2','SUSUMAN · SEASON 2 · EP 1','MAMA BHI HERO THI!'); tag('c2','SUSUMAN · SEASON 2 · EP 2','PAANI CHOR!')
if 'c0' in TL: bar(at('c0'),at('c0',TL['c0'][1]),0)
if 'c7' in TL: bar(at('c7'),at('c7',.7),.18); bar(at('c7',.7),at('c7',1.5),.05); bar(at('c7',1.5),at('c7',3.2),0)
if 'c12' in TL: bar(at('c12'),at('c12',2.4),.6); bar(at('c12',2.4),at('c12',TL['c12'][1]),1)
if 'c10' in TL: bar(at('c10',1.2),at('c10',TL['c10'][1]),.25)
if 'c11' in TL: bar(at('c11'),at('c11',TL['c11'][1]),.6)
if '@recap' in TL:
    im,d=new(); big(d,(60,75),'MAMA KO SAB YAAD AAYA…',64,'#ffffff',an='lm'); ov(im,at('@recap'),at('@recap',8.8)); 
    for i,q in enumerate(('16…','17…','18…?')): stick(q,at('@recap',7.0+i*.6),at('@recap',7.55+i*.6 if i<2 else 8.9),(1500,300),190)
SRC=f'out_{name}'
if not os.path.isdir(SRC): sys.exit()
def grab(shot,frac,out): subprocess.run(['ffmpeg','-v','error','-y','-ss',str(TL[shot][1]*frac if shot in TL else P[shot]['D']*frac),'-i',f'{SRC}/{shot}.mp4','-frames:v','1',out],check=True)
def card(kind):
    fn=f'ov/{name}_{kind}.png'; bg={'fin':('s4',.6),'e1':('a0',.7),'e2':('c14',.75)}[ep] if kind=='title' else {'fin':('s6',.75),'e1':('b16',.8),'e2':('c15',.4)}[ep] if not vert else {'fin':('s6',.75),'e1':('a4',.8),'e2':('c14',.75)}[ep]
    grab(bg[0],bg[1],'ov/t.png'); im=Image.open('ov/t.png').convert('RGB').resize((W,HH),Image.LANCZOS).filter(ImageFilter.GaussianBlur(16 if kind!='title' else 10)); ov_=Image.new('RGB',(W,HH),'#2a0a3a'); im=Image.blend(im,ov_,.42); d=ImageDraw.Draw(im); c=W/2
    if kind=='title':
        big(d,(c,330),'SUSUMAN',230,'#ffd21f','#8f0f1c',sw=18); t={'fin':('SEASON 1 FINALE','MAMA KO PATA CHAL GAYA!'),'e1':('SEASON 2 · EPISODE 1','MAMA BHI HERO THI!'),'e2':('SEASON 2 · EPISODE 2','PAANI CHOR!')}[ep]; big(d,(c,560),t[0],84,'#ffffff'); big(d,(c,730),t[1],130,'#ffffff','#d63f84')
    elif not vert:
        big(d,(c,110),{'fin':'SEASON 2 AA RAHA HAI!','e1':'AGLA EPISODE: PAANI CHOR!','e2':'AGLA EPISODE: NAQLI SUSUMAN!'}[ep],108)
        d.rounded_rectangle((70,250,1030,790),30,fill='#ffd21f'); d.rounded_rectangle((1100,250,1850,680),30,fill='#d63f84')
        if ep=='e2': grab('c17',.8,'ov/nx.png')
        nx=Image.open({'fin':'th/f12_0079.jpg','e1':'th/c3_0069.jpg','e2':'ov/nx.png'}[ep]).convert('RGB').resize((718,404),Image.LANCZOS); im.paste(nx,(1116,263)); big(d,(1475,765),'AGLE SOMWAR!',104,'#ffffff')
        d.rounded_rectangle((120,850,520,980),40,fill='#ffffff'); d.text((320,915),'LIKE',font=bal(78),fill='#1d6fe0',anchor='mm'); d.rounded_rectangle((560,850,1060,980),40,fill='#e3202b'); d.text((810,915),'SUBSCRIBE',font=bal(74),fill='white',anchor='mm'); d.text((1475,880),'Har Somwar naya 3D episode!',font=bal(54),fill='white',stroke_width=5,stroke_fill='#2a0a3a',anchor='mm')
    else: big(d,(c,700),'POORA EPISODE',150); big(d,(c,880),'YOUTUBE PAR!',150,'#ffffff'); big(d,(c,1120),'SUSUMAN',190,'#ffd21f','#8f0f1c',sw=16)
    im.save(fn); return fn
vin=[]; fc=''; 
for i,s in enumerate(SEG):
    if s in P: vin+=['-i',f'{SRC}/{s}.mp4']; fc+=f'[{i}:v]fps=24,scale={W}:{HH}:flags=lanczos,setsar=1,trim=duration={TL[s][1]},setpts=PTS-STARTPTS[v{i}];'
    elif s=='@recap': vin+=['-i','recap.mp4']; fc+=f'[{i}:v]fps=24,scale={W}:{HH},setsar=1,trim=duration={SD[s]},setpts=PTS-STARTPTS[v{i}];'
    else: fn=card({'@title':'title','@end':'end','@vend':'end'}[s]); vin+=['-loop','1','-t',str(SD[s]),'-r','24','-i',fn]; fc+=f"[{i}:v]zoompan=z='1+{0.0009 if s=='@vend' else 0}*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{HH}:fps=24,setsar=1[v{i}];"
N=len(SEG); fc+=''.join(f'[v{i}]' for i in range(N))+f"concat=n={N}:v=1,format=gbrp,split[a][b];[b]scale={W//4}:{HH//4},curves=all='0/0 0.74/0 1/0.85',gblur=8,scale={W}:{HH}[bl];[a][bl]blend=all_mode=screen:all_opacity=0.5,format=yuv420p,eq=saturation=1.07:contrast=1.03[g0];"
last='g0'; X=N+1
vin+=['-i',name+'.wav']
if '@end' in TL:
    cl={'fin':'s6','e1':'a6','e2':'c15'}[ep]; vin+=['-stream_loop','-1','-t','12','-i',f'{SRC}/{cl}.mp4']; X=N+2; fc+=f"[{N+1}:v]fps=24,scale=928:522,setsar=1,setpts=PTS-STARTPTS+{at('@end'):.3f}/TB[pp];[g0][pp]overlay=86:259:enable='gte(t,{at('@end'):.3f})':eof_action=pass[gp];"; last='gp'
for i,(fn,a,b) in enumerate(OV): vin+=['-i',fn]; fc+=f"[{last}][{X+i}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[g{i+1}];"; last=f'g{i+1}'
OUT={'fin':'Susuman_Ep28_Finale_Mama_Ko_Pata_Chal_Gaya','e1':'Susuman_S2E1_Mama_Bhi_Hero_Thi','e2':'Susuman_S2E2_Paani_Chor'}[ep]+('_Reel' if vert else '')+'.mp4'
if os.path.isdir(SRC):
    subprocess.run(['ffmpeg','-v','error','-y',*vin,'-filter_complex',fc.rstrip(';'),'-map',f'[{last}]','-map',f'{N}:a','-af','loudnorm=I=-14:TP=-1.3:LRA=11,aresample=44100','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',f'{TOT:.3f}','-movflags','+faststart',OUT],check=True); print(OUT)
