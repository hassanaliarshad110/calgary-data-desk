"""One-off fetch on the studio-probe lane (RIGHTNOW 2026-12-19): street centreline for the plow map. tts.py is restored right after."""
import os, sys, re, json, gzip, time, urllib.request, urllib.parse
out=os.path.join(sys.argv[1],'rn'); os.makedirs(out,exist_ok=True)
UA={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) calgaryinsight.ca studio'}
log=[]
def get(url):
    for a in range(3):
        try:
            r=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=240); d=r.read()
            log.append(f'{time.strftime("%FT%TZ",time.gmtime())} {r.status} {len(d)} {url}'); return d
        except Exception as e: log.append(f'ERR {url} {e}'); time.sleep(4)
    return b'{}'
seen=[]
for q in ('street centreline','road centreline','streets'):
    c=json.loads(get('https://data.calgary.ca/api/catalog/v1?domains=data.calgary.ca&search_context=data.calgary.ca&limit=15&q='+urllib.parse.quote(q)))
    for r in c.get('results',[]):
        s=r['resource']; seen.append((s['id'],s['name'],s['type'],s.get('updatedAt')))
open(out+'/catalog.json','w').write(json.dumps(seen,indent=1))
cand=[s for s in seen if s[2]=='dataset' and re.search(r'street centre ?line|road centre ?line',s[1],re.I)]
for i,(sid,name,_,_) in enumerate(cand[:2]):
    m=get(f'https://data.calgary.ca/api/views/{sid}.json'); open(f'{out}/st{i}_meta.json','wb').write(m)
    d=get(f'https://data.calgary.ca/resource/{sid}.geojson?$limit=200000')
    try:
        g=json.loads(d); rows=[]
        for f in g['features']:
            gm=f.get('geometry')
            if not gm: continue
            ls=gm['coordinates'] if gm['type']=='MultiLineString' else [gm['coordinates']]
            rows.append({'p':f['properties'],'l':[[[round(x,5),round(y,5)] for x,y,*_ in l] for l in ls]})
        with gzip.open(f'{out}/st{i}.json.gz','wt') as h: json.dump(rows,h,separators=(',',':'))
        log.append(f'{sid} {name} rows {len(rows)}')
    except Exception as e: log.append(f'parse {sid} {e}')
open(out+'/log.txt','w').write('\n'.join(log))
