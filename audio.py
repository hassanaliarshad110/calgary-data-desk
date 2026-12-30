import sys; sys.argv=['x','27.5']; sys.path.insert(0,'/home/claude/susu')
import numpy as np, subprocess, wave
import musiclib as M
from musiclib import *
src=open('/home/claude/susu/mix.py').read().split('\n'); ns=dict(np=np,SR=SR,tt=tt,rng=np.random.default_rng(4))
exec('\n'.join(src[11:36]),ns)
SH=dict(s1=0,s2=4.5,s3=9.1,s4=12.5,s5=15.8,s6=19.7)
LN=[('s_bhaago',.30),('m_haaye',1.85),('q_mama',4.75),('q_hero',7.25),('m_mera',13.55),('q_secret',16.75),('m_isliye',20.15),('m_raaz',23.25)]
n=int(27.5*SR); V=np.zeros(n+SR*3); S=np.zeros(n+SR*3)
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
def ad(b,a,t,g=1): i=int(t*SR); a=a[:len(b)-i]; b[i:i+len(a)]+=a*g
for k,t in LN: ad(V,rd(f'a/{k}.wav'),t)
# music: tension -> suspense -> hero -> tender bansuri -> playful -> warm theme
for i in range(9): put(ghe(.55),i*.5,.8); put(na(.35),i*.5+.25,.6)
put(harmonium([hz(-12),hz(-11),hz(-5)],4.3,.7),0.05)
put(harmonium([hz(-12),hz(-5)],1.9,.6),4.5)
for i in range(12): put(dha_low(.3+.05*i),5.7+i*.07*(1.0),.6)
put(boom(1.),6.52,.75); put(cymbal(1.),6.52,.8); chaal(6.55,3,.62); chord('D',6.55,2.4,.8) if True else 0
for f,t,d in((0,8.9,.28),(4,9.15,.28),(7,9.4,.28),(12,9.65,.7)): put(bansuri(hz(f),d,.8),t)
put(boom(1.),10.45,.8); put(cymbal(.8),10.45,.7)
for f,t,d in((7,12.6,.8),(9,13.0,.5),(4,15.1,.35),(7,15.4,.6)): put(bansuri(hz(f),d,.55),t)
put(harmonium([hz(-12),hz(-8),hz(-5)],3.2,.45,.5),12.55)
for i,s in enumerate((0,4,2,5,4,7,5,4,2,0,2,-1,0)): put(pluck(hz(s-12),.4,.6),16.0+i*.27)
for i,s in enumerate((0,2,4,0,2,4,5,4)): put(pluck(hz(s-12),.4,.55),19.8+i*.33)
theme(22.75,.62,2,0); chord('D',22.75,2.2,.6); chord('G',25.0,1.0,.55); 
for i in range(7): put(na(.4),22.8+i*.577,.45); put(ghe(.4),22.8+i*.577+.288,.45)
put(harmonium([hz(-12),hz(-8),hz(-5),hz(0)],1.5,.7),25.75); put(ns['ding'](1760,1.),26.05,.25)
mu=M.out[:len(V)] if len(M.out)>=len(V) else np.pad(M.out,(0,len(V)-len(M.out)))
# sfx
t=np.arange(int(4.5*SR))/SR; f=150+45*np.sin(t*7)+70*np.clip(t-.8,0,1); ph=2*np.pi*np.cumsum(f)/SR; bz=(np.sign(np.sin(ph))*.4+np.sin(ph*2.02)*.4+np.sin(ph*3.1)*.2); bz=np.convolve(bz,np.ones(9)/9,'same')*np.interp(t,[0,.9,1.4,2.2,4.4,4.5],[.1,.35,1,.6,.8,0]); ad(S,bz,0,.085)
t2=np.arange(int(2.6*SR))/SR; f=np.interp(t2,[0,1.35,1.9,2.6],[190,280,170,35]); ph=2*np.pi*np.cumsum(f)/SR; ad(S,(np.sin(ph*2.02)*.5+np.sign(np.sin(ph))*.3)*np.interp(t2,[0,1.3,2.0,2.6],[.5,1,.6,0]),9.1,.08)
w=ns['whoosh']; ad(S,w(.6),1.15,.5); 
for q in(6.3,6.55,6.8): ad(S,w(.3),q,.35)
ad(S,ns['flush'](1.5),6.05,.32); ad(S,ns['sparkle'](.9),6.6,.45); ad(S,ns['thump'](70,.5),7.24,.6)
ad(S,w(1.1),9.3,.7); ad(S,ns['thump'](60,.6),10.45,.9); ad(S,ns['ding'](660,.5),10.46,.35); ad(S,ns['thump'](80,.4),11.45,.5)
ad(S,ns['sparkle'](.8),13.4,.18); ad(S,ns['pop'](500),16.3,.25); ad(S,ns['pop'](700),18.95,.2)
for i in range(6): ad(S,ns['thump'](110,.1),24.45+i*.15,.16)
ad(S,ns['ding'](1980,.7),25.75,.4); ad(S,ns['sparkle'](.7),25.8,.25)
r=np.random.default_rng(1); am=np.convolve(r.standard_normal(n+SR*3),np.ones(60)/60,'same'); ad(S,am*(1+.3*np.sin(np.arange(len(am))/SR*1.3)),0,.03)
L=int(.03*SR); e=np.sqrt(np.convolve(V**2,np.ones(L)/L,'same')); g=np.clip(e/.03,0,1); g=np.convolve(g,np.hanning(int(.25*SR))/np.hanning(int(.25*SR)).sum(),'same'); mu=mu/np.abs(mu).max()*.55; bed=(mu*(1-.78*g)+S*(1-.72*g)); 
from scipy.signal import butter,sosfilt
so=butter(4,[300,3400],'band',fs=SR,output='sos'); a,b=sosfilt(so,V),sosfilt(so,bed)
for k,t0 in LN:
    i=int(t0*SR); j=i+len(rd(f'a/{k}.wav')); print(k,round(20*np.log10(np.sqrt((a[i:j]**2).mean())/np.sqrt((b[i:j]**2).mean())),1),'dB over bed')
x=(V*1.15+bed)[:int(26.9*SR)]; x[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR)); x/=max(1,np.abs(x).max()/.97)
wave_=wave.open('mix.wav','wb'); wave_.setnchannels(1); wave_.setsampwidth(2); wave_.setframerate(SR); wave_.writeframes((x*32767).astype(np.int16).tobytes()); wave_.close()
