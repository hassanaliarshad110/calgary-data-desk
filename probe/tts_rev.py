import json, os, sys, subprocess, urllib.request, asyncio
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','kokoro-onnx','soundfile','edge-tts'],check=True)
base='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f in ('kokoro-v1.0.onnx','voices-v1.0.bin'):
    if not os.path.exists(f): urllib.request.urlretrieve(base+f,f)
from kokoro_onnx import Kokoro
import soundfile as sf, edge_tts
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
K=[('q_mama','मामा!','hf_beta',.95),('q_mama2','मामा…','hf_beta',.8),('q_hero','सूऽऽ सूऽऽ मैन!','hf_beta',.8),
('q_secret','मामा… मुझे तो बस… सूसू आई थी!','hf_beta',.98),('q_pakka','पक्का वाला राज़?','hf_beta',1.0),
('s_bhaago','मामा! ऊपर देखो!','hf_alpha',1.08)]
res={}
for i,t,v,s in K:
    a,sr=k.create(t,voice=v,speed=s,lang='hi'); sf.write(f'{out}/{i}.wav',a,sr); res[i]=len(a)/sr
E_=[('m_haaye','ہائے! یہ تو سیدھا میری طرف آ رہا ہے!','+10%','+15Hz'),('m_mera','میرا… قاسم؟','-18%','+0Hz'),
('m_isliye','تو اس لیے… دن میں اٹھارہ بار؟!','+4%','+8Hz'),('m_raaz','یہ راز… اب ہم تینوں کا ہے۔','-8%','+0Hz')]
async def m():
    for i,t,r,p in E_:
        await edge_tts.Communicate(t,'ur-PK-UzmaNeural',rate=r,pitch=p).save(f'{out}/{i}.mp3'); res[i]='ok'
asyncio.run(m()); json.dump(res,open(f'{out}/rev.json','w'))
print(res)
