"""One-off fetch on the studio-probe lane (RIGHTNOW 2026-12-19): pre-post recheck of the ECCC forecast and City plan. tts.py is restored right after."""
import os, sys, re, time, urllib.request
out=os.path.join(sys.argv[1],'rn'); os.makedirs(out,exist_ok=True)
def get(u):
    for a in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 calgaryinsight.ca studio'}),timeout=90).read()
        except Exception as e: time.sleep(3)
    return b''
hr=time.gmtime().tm_hour
for h in (hr,hr-1,hr-2):
    b=f'https://dd.weather.gc.ca/today/citypage_weather/AB/{h%24:02d}/'; fs=re.findall(r'href="([^"]*s0000047_en\.xml)"',get(b).decode('utf8','ignore'))
    if fs: open(out+'/citypage.xml','wb').write(get(b+fs[-1])); open(out+'/url.txt','w').write(b+fs[-1]); break
open(out+'/plan.html','wb').write(get('https://www.calgary.ca/roads/conditions/sanding-plowing-priorities.html'))
open(out+'/alerts.json','wb').write(get('https://api.weather.gc.ca/collections/weather-alerts/items?f=json&bbox=-114.4,50.8,-113.8,51.25&limit=50'))
