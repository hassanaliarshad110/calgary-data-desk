import json,os,sys,subprocess,urllib.request,asyncio
from lines import L,E,K
o='out'; os.makedirs(o,exist_ok=True)
base='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f in('kokoro-v1.0.onnx','voices-v1.0.bin'): urllib.request.urlretrieve(base+f,f)
from kokoro_onnx import Kokoro
import soundfile as sf,edge_tts
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin'); T="silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
async def ed(t,v,r,p,f):
    for i in range(6):
        try: return await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f)
        except Exception as e: print('retry',f,e); await asyncio.sleep(4)
for key,x in L.items():
    w,t=x[0],x[1]
    if w in K: a,sr=k.create(t,voice=K[w][0],speed=K[w][1],lang='hi'); sf.write('t.wav',a,sr); src,af='t.wav',K[w][2]+','+T
    else: v,r,p=E[w]; r,p=x[3] if len(x)>3 else (r,p); asyncio.run(ed(t,v,r,p,'t.mp3')); src,af='t.mp3',T
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',af+',loudnorm=I=-18:TP=-2,aresample=44100','-ac','1',f'{o}/{key}.wav'],check=True)
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8'); r={}
for key in L:
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{o}/{key}.wav','-ar','16000','a16.wav']); au=sf.read('a16.wav',dtype='float32')[0]
    s,i=m.transcribe(au,language='hi' if L[key][0] in K else 'ur'); r[key]=[round(i.duration,2),' '.join(q.text for q in s)]
json.dump(r,open(o+'/asr.json','w'),ensure_ascii=False,indent=0)
