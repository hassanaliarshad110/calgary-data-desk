"""One-off fetch on the studio-probe lane (RIGHTNOW 2026-12-19): snow priority routes + ECCC forecast. tts.py is restored right after."""
import os, sys, re, json, gzip, time, urllib.request
out=os.path.join(sys.argv[1],'rn'); os.makedirs(out,exist_ok=True)
UA={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) calgaryinsight.ca studio'}
log=[]
def get(url,fn=None,gz=False):
    for a in range(3):
        try:
            r=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=180); d=r.read()
            log.append(f'{time.strftime("%FT%TZ",time.gmtime())} {r.status} {len(d)} {url}')
            if fn:
                p=os.path.join(out,fn)
                (gzip.open(p+'.gz','wb') if gz else open(p,'wb')).write(d)
            return d
        except Exception as e:
            log.append(f'ERR {url} {e}'); time.sleep(4)
    return b''
get('https://data.calgary.ca/api/views/4v8s-3kss.json','ds_meta.json')
get('https://data.calgary.ca/api/views/fuea-eg5z.json','map_meta.json')
get('https://data.calgary.ca/resource/4v8s-3kss.json?$limit=3','ds_sample.json')
get('https://data.calgary.ca/resource/4v8s-3kss.geojson?$limit=200000','routes.geojson',gz=True)
for n,u in {'plan':'https://www.calgary.ca/roads/conditions/sanding-plowing-priorities.html','status':'https://www.calgary.ca/roads/conditions/snow-ice.html','faq':'https://www.calgary.ca/roads/conditions/snow-ice-faqs.html'}.items(): get(u,n+'.html')
hr=time.gmtime().tm_hour
for h in (hr,hr-1,hr-2):
    base=f'https://dd.weather.gc.ca/today/citypage_weather/AB/{h:02d}/'
    fs=re.findall(r'href="([^"]*s0000047_en\.xml)"',get(base).decode('utf8','ignore'))
    if fs:
        get(base+fs[-1],'citypage.xml'); open(out+'/citypage_url.txt','w').write(base+fs[-1]); break
get('https://api.weather.gc.ca/collections/weather-alerts/items?f=json&bbox=-114.4,50.8,-113.8,51.25&limit=50','alerts.json')
open(out+'/log.txt','w').write('\n'.join(log))
