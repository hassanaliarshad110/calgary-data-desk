import json,sys,collections,statistics as st
from datetime import datetime
from zoneinfo import ZoneInfo
S=sys.argv[1];Z=ZoneInfo('America/Edmonton');U=ZoneInfo('UTC')
L=[datetime.fromisoformat(x['start_dt_utc']).replace(tzinfo=U).astimezone(Z) for x in json.load(open(S+'/traffic_daily.json'))]
T=[datetime.fromisoformat(x['start_dt_utc']).replace(tzinfo=U).astimezone(Z) for x in json.load(open(S+'/traffic_today.json'))]
now=max(L+T);t=now.date();n=collections.Counter(x.date() for x in L);full=[v for d,v in n.items() if d<t and (t-d).days<=365]
m=collections.Counter(x.date() for x in L if x.time()<=now.time())
print(now,'today',n[t],len(set(T)),'max',max(full),'top',sorted(full)[-6:],'p99',sorted(full)[int(.99*len(full))],'median',st.median(full),'same-time rank',1+sum(v>m[t] for d,v in m.items() if d<t and (t-d).days<=365))
