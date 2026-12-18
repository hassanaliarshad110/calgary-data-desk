import sys,os,json,re,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
out=sys.argv[1]; os.makedirs(out+'/txt',exist_ok=True)
def get(u,n=4):
    for k in range(n):
        try:
            return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'calgaryinsight-research/1.0'}),timeout=90).read()
        except Exception as e:
            err=e; time.sleep(2*(k+1))
    print('FAIL',u,err); return None
def search(y):
    q=f'date:[{y}-12-18 TO {y}-12-20] AND mediatype:texts'
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','date'),('fl[]','collection'),('rows','500'),('output','json')])
    b=get(u)
    try: d=json.loads(b)['response']['docs']
    except Exception as e: print('bad',y,e); return y,[]
    return y,[x for x in d if re.match(r'^[A-Z0-9]{2,4}_\d{10}',x['identifier'])]
idx={}
with ThreadPoolExecutor(6) as ex:
    for y,d in ex.map(search,range(1900,1970)): idx[y]=d
json.dump(idx,open(out+'/index.json','w'),indent=0)
ids=[x['identifier'] for y in idx for x in idx[y] if x['identifier'][4:12][4:]=='1218' or (str(x.get('date',''))[5:10]=='12-18')]
ids=sorted(set(ids),key=lambda i:i[4:]); print(len(ids),ids)
def t(i):
    b=get(f'https://archive.org/download/{i}/{i}_djvu.txt')
    if b: open(f'{out}/txt/{i}.txt','wb').write(b)
    return i,bool(b)
with ThreadPoolExecutor(8) as ex: print(list(ex.map(t,ids)))
