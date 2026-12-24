import subprocess, numpy as np, json, wave
S='/home/claude/sp_out/'; D=[]
for i in range(7):
    sr=int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=sample_rate','-of','csv=p=0',f'{S}v_{i}.wav'],capture_output=True,text=True).stdout)
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'{S}v_{i}.wav','-f','s16le','-ac','1','-'],capture_output=True,check=True).stdout
    m=np.frombuffer(raw,'<i2')/32768; w=int(sr*.01); e=np.sqrt(np.convolve(m**2,np.ones(w)/w,'same')); on=np.where(e>10**(-45/20))[0]; lo,hi=on[0]/sr,(len(m)-on[-1])/sr
    q=e<10**(-42/20); runs=[];st=None
    for k in range(0,len(q),w):
        if q[k] and st is None: st=k
        if not q[k] and st is not None:
            if (k-st)/sr>.15: runs.append((round(st/sr,2),round((k-st)/sr,2)))
            st=None
    mm=[]; pos=0
    for a,d in runs:
        if d>.30 and a>.2:
            A=int((a+.13)*sr); B=int((a+d-.13)*sr); mm.append(m[pos:A]); pos=B
    mm.append(m[pos:]); m=np.concatenate(mm); s0=max(0,int((lo-.04)*sr)); s1=len(m)-max(0,int((hi-.08)*sr)); b=m[s0:s1].copy(); f=int(.02*sr); b[:f]*=np.linspace(0,1,f); b[-f:]*=np.linspace(1,0,f)
    with wave.open(f'v_{i}.wav','wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((b*32767).astype('<i2').tobytes())
    np.save(f'l{i}.npy',m); D.append(round(len(b)/sr,3)); print(i,sr,round(lo,3),round(hi,3),round(len(m)/sr,3),'->',D[-1],runs)
json.dump({'v':D},open('durs.json','w')); print(sum(D)+.3+6*.12+1.2)

# measured phrase starts (after each pause) for caption timing
for i in range(7):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'v_{i}.wav','-f','s16le','-ac','1','-'],capture_output=True).stdout; m=np.frombuffer(raw,'<i2')/32768; sr=24000; w=240; e=np.sqrt(np.convolve(m**2,np.ones(w)/w,'same')); q=e<10**(-42/20); st=None; r=[]
    for k in range(0,len(q),w):
        if q[k] and st is None: st=k
        if not q[k] and st is not None:
            if (k-st)/sr>.07: r.append((round(st/sr,2),round(k/sr,2)))
            st=None
    print(i,D[i],r)
