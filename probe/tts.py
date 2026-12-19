import sys,os,json,re,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
out=sys.argv[1]; os.makedirs(out+'/txt',exist_ok=True)
UA={'User-Agent':'CalgaryInsight-OnThisDay/1.0'}
def get(u,n=4):
    for i in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=90).read()
        except Exception as e: err=e; time.sleep(3*(i+1))
    return ('ERR '+repr(err)).encode()
items=[];errs=[]
for y in range(1900,1970):
    q=f'date:{y}-12-19 AND mediatype:texts'
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','date'),('rows','300'),('output','json')])
    b=get(u)
    try:
        for d in json.loads(b)['response']['docs']: items.append({'y':y,**d})
    except Exception as e: errs.append([y,b[:200].decode('utf8','ignore')])
news=[d for d in items if re.match(r'^[A-Z0-9]{2,5}_\d{8,12}$',d['identifier'])]
json.dump({'news':news,'other':[d for d in items if d not in news],'errs':errs},open(out+'/items.json','w'),indent=0)
def f(d):
    i=d['identifier']; b=get(f'https://archive.org/download/{i}/{i}_djvu.txt'); open(f'{out}/txt/{i}.txt','wb').write(b); return i,len(b)
with ThreadPoolExecutor(6) as ex: r=list(ex.map(f,news))
json.dump(r,open(out+'/fetched.json','w'))
print(len(items),len(news),errs)
