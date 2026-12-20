"""Largest snowfall over 3 consecutive days inside December, per year, Calgary airport (ECCC daily Total Snow).
usage: python3 analyse.py <dir with hist_<year>_<station>.csv> <out.json>"""
import csv,glob,io,sys,json,datetime as D
m={}; st={}
for f in sorted(glob.glob(sys.argv[1]+'/hist_*.csv')):
    for r in csv.DictReader(io.StringIO(open(f,encoding='utf-8-sig').read())):
        if r['Month']!='12': continue
        s=r['Total Snow (cm)'].strip(); d=r['Date/Time']
        if s or d not in m: m[d]=float(s) if s else None; st[d]=f.split('_')[-1][:-4]
out=[]
for y in range(1926,2026):
    v=[m.get(f'{y}-12-{i:02d}') for i in range(1,32)]; best=None
    for a in range(29):
        w=v[a:a+3]
        if None in w: continue
        s=round(sum(w),1)
        if best is None or s>best['cm']: best={'cm':s,'first_day':a+1,'days':w}
    out.append({'year':y,**best,'missing_days':[i+1 for i,x in enumerate(v) if x is None]})
res={'source':'ECCC daily climate data, Total Snow (cm), stations 2205 (to 2012) and 50430 (from 2012)','years_20cm_or_more':[o for o in out if o['cm']>=20],'next':sorted([o for o in out if o['cm']<20],key=lambda o:-o['cm'])[:4],
'december_2026_total_snow_cm':{d:v for d,v in m.items() if d.startswith('2026-12') and v is not None},'per_year':out,'daily_total_snow_cm_december':{y:[m.get(f'{y}-12-{i:02d}') for i in range(1,32)] for y in range(1926,2026)}}
json.dump(res,open(sys.argv[2],'w'))
print(res['years_20cm_or_more'],res['next'],res['december_2026_total_snow_cm']); print([o['cm'] for o in out]); print([(o['year'],len(o['missing_days'])) for o in out if o['missing_days']])
