import sys,os,time,urllib.request
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
UA={'User-Agent':'CalgaryInsight-OnThisDay/1.0'}
def get(u,n=5):
    err=b''
    for i in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=180).read()
        except Exception as e: err=('ERR '+repr(e)).encode(); time.sleep(4*(i+1))
    return err
I='CAH_1900122001'
L={f'n{k}.jpg':f'https://archive.org/download/{I}/page/n{k}.jpg' for k in range(0,8)}
L.update({'meta.json':f'https://archive.org/metadata/{I}','djvu.xml':f'https://archive.org/download/{I}/{I}_djvu.xml'})
for n,u in L.items():
    b=get(u); open(f'{out}/{n}','wb').write(b); print(n,len(b),b[:80] if len(b)<500 else '')
