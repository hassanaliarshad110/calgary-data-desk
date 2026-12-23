import json,csv,io,glob,sys,collections,statistics as st
from datetime import datetime,date,timedelta
from zoneinfo import ZoneInfo
S=sys.argv[1];D={}
for f in sorted(glob.glob(S+'/hist_*.csv')):
  for r in csv.DictReader(io.StringIO(open(f).read().lstrip('\ufeff'))):
    d=date.fromisoformat(r['Date/Time']); g=lambda k:float(r[k]) if r.get(k) else None
    rec={'max':g('Max Temp (°C)'),'min':g('Min Temp (°C)'),'snow':g('Total Snow (cm)'),'gust':r.get('Spd of Max Gust (km/h)')}
    if d in D: 
      for k,v in rec.items():
        if D[d].get(k) is None: D[d][k]=v
    else: D[d]=rec
H={d:v for d,v in D.items() if 1926<=d.year<=2025 and (d.month,d.day)==(12,23)}
for k in ('max','min','snow'):
  l=[(v[k],d.year) for d,v in H.items() if v[k] is not None]
  print(k,len(l),'top',sorted(l,reverse=True)[:6],'bottom',sorted(l)[:6])
print('2026 recent:')
for d in sorted(D):
  if d>=date(2026,12,12): print(d,D[d])
Z=ZoneInfo('America/Edmonton')
for day in ('20261222','20261223'):
  sw=json.load(open(f'{S}/swob_{day}.json'))
  for f in sorted(sw):
    e=sw[f]; t=f.split('/')[-1][:20]
    print(t, 'T',e.get('air_temp'),'mx',e.get('max_air_temp_pst1hr'),'mn',e.get('min_air_temp_pst1hr'),'gst',e.get('max_wnd_gst_spd_10m_pst1hr') or e.get('max_wnd_gst_spd_10m_pst10mts'),'wspd',e.get('avg_wnd_spd_10m_pst2mts'),'pcp6',e.get('pcpn_amt_pst6hrs'),'snd',e.get('snw_dpth'))
