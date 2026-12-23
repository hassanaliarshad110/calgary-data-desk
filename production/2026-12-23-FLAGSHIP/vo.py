import json, sys, wave, numpy as np
VD=json.load(open('/home/claude/sp_out/durs.json'))['v']
IDX={'L0':0,'L1':1,'L3':2,'L4':3,'L5':4,'L5b':5,'L6':6,'L6b':7,'L7':8,'L8':9,'L9':10,'L10':11,'Q':12,'C':13}
O={'wide':['L0','L1','L3','L4','L5','L5b','L6','L6b','L7','L8','L9','L10','Q','C'],'short':['L0','L1','L3','L4','L5','L5b','L6','L7','L8','L9','Q','C']}
def sched(cut):
    order=O[cut]; t=.3; st=[]
    for i,id in enumerate(order):
        k=IDX[id]
        if id=='Q': g=.25
        elif i==len(order)-1: g=1.1
        elif cut=='short': g=.24
        else: g=.4
        st.append((id,k,t)); t+=VD[k]+g
    return st,t
def rd(p):
    w=wave.open(p); sr=w.getframerate(); ch=w.getnchannels(); sw=w.getsampwidth(); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16 if sw==2 else np.int32).astype(np.float32)
    if ch>1: a=a.reshape(-1,ch).mean(1)
    return a/(32768 if sw==2 else 2**31), sr
if __name__=='__main__':
    cut=sys.argv[1]; st,total=sched(cut); _,sr=rd('/home/claude/sp_out/v_0.wav')
    out=np.zeros(int((total+.5)*sr),np.float32)
    for id,k,s in st:
        a,_=rd('/home/claude/sp_out/v_%d.wav'%k); i=int(s*sr); out[i:i+len(a)]+=a[:len(out)-i]
    out=out[:int(total*sr)]
    w=wave.open('/home/claude/out/vo_%s.wav'%cut,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); w.close()
    open('/home/claude/out/edl_%s.txt'%cut,'w').write('\n'.join('%s %.2f-%.2f'%(id,s,s+VD[k]) for id,k,s in st)+'\ntotal %.3f\n'%total)
    print(cut,'total',round(total,3))
