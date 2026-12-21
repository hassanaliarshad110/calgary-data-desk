"""usage: analyse.py <fetch folder>  Dec snowfall history (ECCC daily, CYYC, 1926-2025) + traffic same-time rank."""
import json,csv,io,glob,sys,collections,statistics as st
from datetime import datetime,date
from zoneinfo import ZoneInfo
S=sys.argv[1];D={}
for f in sorted(glob.glob(S+'/hist_*.csv')):
  for r in csv.DictReader(io.StringIO(open(f).read().lstrip('\ufeff'))):
    if r['Total Snow (cm)']: D[date.fromisoformat(r['Date/Time'])]=float(r['Total Snow (cm)'])
H={d:v for d,v in D.items() if 1926<=d.year<=2025}
top=lambda l,n=12: sorted(l,reverse=True)[:n]
o={}
o['dec21']=top([(v,str(d)) for d,v in H.items() if (d.month,d.day)==(12,21)]); o['dec21_years']=sum((d.month,d.day)==(12,21) for d in H)
o['december_days']=top([(v,str(d)) for d,v in H.items() if d.month==12],15); o['december_days_n']=sum(d.month==12 for d in H)
o['dec20_21_sum']=top([(round(v+H[date(d.year,12,20)],1),d.year) for d,v in H.items() if (d.month,d.day)==(12,21) and date(d.year,12,20) in H])
rec=sorted((d,v) for d,v in D.items() if d.year>=2015)
o['days_10cm_plus_since_2015']=[(str(d),v) for d,v in rec if v>=10]
Z=ZoneInfo('America/Edmonton'); U=ZoneInfo('UTC')
L=[datetime.fromisoformat(x['start_dt_utc']).replace(tzinfo=U).astimezone(Z) for x in json.load(open(S+'/traffic_daily.json'))]
now=max(L);t=now.date();n=collections.Counter(x.date() for x in L);full=[v for d,v in n.items() if d<t and (t-d).days<=365]
m=collections.Counter(x.date() for x in L if x.time()<=now.time())
o['traffic']={'as_of_local':str(now),'today':n[t],'full_days':len(full),'max':max(full),'top5':sorted(full)[-5:],'median':st.median(full),'same_time_rank':1+sum(v>m[t] for d,v in m.items() if d<t and (t-d).days<=365)}
json.dump(o,sys.stdout,indent=0)
