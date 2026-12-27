import json, sys, wave, numpy as np
VD=json.load(open('/home/claude/sp_out/durs.json'))['v']
IDX={'Q':15,'C':16}
O={'wide':['L%d'%i for i in range(15)]+['Q','C'],'short':['L0','L1','L2','L3','L5','L7','L8','L9','L12','L13','Q','C']}
def sched(cut):
    order=O[cut]; t=.3; st=[]
    for i,id in enumerate(order):
        k=IDX[id] if id in IDX else int(id[1:])
        if id=='Q': g=.25
        elif i==len(order)-1: g=1.1
        elif cut=='wide' and id=='L6': g=.9
        elif cut=='short' and id=='L5': g=.8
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
        a,_=rd('/home/claude/sp_out/v_%d.wav'%k); i=int(round(s*sr)); out[i:i+len(a)]+=a[:len(out)-i]
    out=out[:int(round(total*sr))]
    w=wave.open('/home/claude/out/vo_%s.wav'%cut,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); w.close()
    open('edl_%s.txt'%cut,'w').write('\n'.join('%s %.2f-%.2f'%(id,s,s+VD[k]) for id,k,s in st)+'\ntotal %.3f\n'%total)
    print(cut,'total',round(total,3))
