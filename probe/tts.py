import sys,os,time,urllib.request
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
UA={'User-Agent':'CalgaryInsight-OnThisDay/1.0'}
def get(u,n=5):
    err=b''
    for i in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=180).read()
        except Exception as e: err=('ERR '+repr(e)).encode(); time.sleep(4*(i+1))
    return err
I='CAH_1901121901'
for n,u in {'n0.jpg':f'https://archive.org/download/{I}/page/n0.jpg','n1.jpg':f'https://archive.org/download/{I}/page/n1.jpg','n2_s.jpg':f'https://archive.org/download/{I}/page/n2_w1200.jpg',
 'meta.json':f'https://archive.org/metadata/{I}','djvu.xml':f'https://archive.org/download/{I}/{I}_djvu.xml'}.items():
    b=get(u); open(f'{out}/{n}','wb').write(b); print(n,len(b),b[:80] if len(b)<500 else '')
