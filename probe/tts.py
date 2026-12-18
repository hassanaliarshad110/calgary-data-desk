import sys,os,json,re,time,urllib.request
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
def get(u,n=4):
    for k in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'calgaryinsight-research/1.0'}),timeout=180).read()
        except Exception as e: err=e; time.sleep(3*(k+1))
    print('FAIL',u,err)
J={'EDH_1907121801':['BY-LAW','26,000|overwhelm','Calgary Carries','BURN DEFEATED'],'CHR_1908121801':['60,000']}
import subprocess
subprocess.run('pip install -q pillow',shell=True); from PIL import Image; import io
for i,pats in J.items():
    m=get(f'https://archive.org/metadata/{i}'); d=json.loads(m); open(f'{out}/{i}_metadata.json','w').write(json.dumps(d.get('metadata'),indent=1))
    print([f['name'] for f in d['files']])
    x=get(f'https://archive.org/download/{i}/{i}_djvu.xml')
    if x: open(f'{out}/{i}_djvu.xml','wb').write(x)
    pages=re.split(r'<OBJECT ',x.decode('utf8','ignore'))[1:]; want={0}
    for k,p in enumerate(pages):
        t=' '.join(re.findall(r'>([^<>]+)</WORD>',p))
        if any(re.search(q,t) for q in pats): want.add(k)
    print(i,len(pages),want)
    for k in sorted(want):
        b=get(f'https://archive.org/download/{i}/page/n{k}.jpg')
        if not b: continue
        open(f'{out}/{i}_n{k}.jpg','wb').write(b); im=Image.open(io.BytesIO(b)); print(k,im.size,len(b))
