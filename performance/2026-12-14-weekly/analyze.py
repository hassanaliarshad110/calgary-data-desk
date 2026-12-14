import sys, statistics as st
from datetime import datetime, timedelta
sys.path.insert(0, '.')
from data import *

def cal(t): return datetime.strptime(t, "%Y%m%d%H%M%S") - timedelta(hours=6)
WEEK0, WEEK1 = datetime(2026,12,7), datetime(2026,12,14)
out=[]; P=out.append
med=lambda xs: st.median(xs) if xs else None

# ---------- Facebook ----------
fb=[]
for t,i,v,aw,act,lk in FB:
    c=cal(t)
    if not (WEEK0<=c<WEEK1): continue
    p=POSTS[i]; fb.append(dict(id=i,t=c,views=v,aw=aw,act=act,likes=lk,slot=p[1],topic=p[2],hook=p[3],length=p[4],label=p[0],inlog=p[6]))
ig=[]
for t,i,v,r,aw,vr,sk,sh,sv,cm in IG:
    c=cal(t)
    if not (WEEK0<=c<WEEK1): continue
    p=POSTS[i]; ig.append(dict(id=i,t=c,views=v,reach=r,aw=aw,skip=sk,shares=sh,saves=sv,comments=max(cm-1,0),
        shk=sh/v*1000,slot=p[1],topic=p[2],hook=p[3],length=p[4],label=p[0],trial=p[7]=='TRIAL_REEL'))
yt=[]
for t,i,kind,v,wm,avd,lk,cm,sh in YT:
    c=cal(t)
    if not (WEEK0<=c<WEEK1): continue
    key=i.split(' ')[0]; p=POSTS.get(key)
    yt.append(dict(id=i,t=c,kind=kind,views=v,wm=wm,avd=avd,likes=lk,comments=cm,shares=sh,
                   slot=p[1] if p else 'EXTRA',topic=p[2] if p else '-',hook=p[3] if p else '-',length=p[4] if p else None))

def band(l):
    if l is None: return "unknown"
    return "<=25 s" if l<=25 else "26-45 s" if l<=45 else "46-75 s" if l<=75 else ">75 s"
def tband(t):
    h=t.hour+t.minute/60
    return ("morning 9-11" if h<11 else "late morning 11-12" if h<12 else "midday 12-14" if h<14 else
            "afternoon 14-17" if h<17 else "evening 17-20" if h<20 else "night 20+")
for L in (fb,ig,yt):
    for r in L: r['band']=band(r.get('length')); r['tb']=tband(r['t'])

def groups(rows,key,val='views'):
    g={}
    for r in rows: g.setdefault(r[key],[]).append(r[val])
    return sorted(((k,len(v),med(v)) for k,v in g.items()), key=lambda x:-x[2])

fbt=sum(r['views'] for r in fb); igt=sum(r['views'] for r in ig); ytt=sum(r['views'] for r in yt)
tot=fbt+igt+ytt
P(f"TOTAL views on this week's posts {tot}: FB {fbt} ({len(fb)} reels)  IG {igt} ({len(ig)} reels)  YT {ytt} ({len(yt)} uploads with data)")
P(f"prev {PREV['total']} (FB {PREV['fb']} IG {PREV['ig']} YT {PREV['yt']}); change {tot-PREV['total']} ({(tot/PREV['total']-1)*100:+.1f}%) FB {(fbt/PREV['fb']-1)*100:+.1f}% IG {(igt/PREV['ig']-1)*100:+.1f}% YT {(ytt/PREV['yt']-1)*100:+.1f}%")
P(f"YT channel views in period, all videos: {sum(YT_ALL_VIEWS)} over {len(YT_ALL_VIEWS)} videos")
P(f"FB median {med([r['views'] for r in fb])}; IG median {med([r['views'] for r in ig])}; IG median skip {med([r['skip'] for r in ig]):.1f}% (prev {PREV['ig_skip']})")
P(f"IG shares {sum(r['shares'] for r in ig)} saves {sum(r['saves'] for r in ig)}; YT shares {sum(r['shares'] for r in yt)}; IG+YT shares {sum(r['shares'] for r in ig)+sum(r['shares'] for r in yt)} (prev {PREV['shares']}); IG saves prev {PREV['saves']}")
P(f"FB view-weighted avg watch {sum(r['views']*r['aw'] for r in fb)/fbt:.1f}s; IG {sum(r['views']*r['aw'] for r in ig)/igt:.1f}s")
P(f"FB posts >=10,000: {[ (r['label'],r['views']) for r in fb if r['views']>=10000]}")
# studio-log only
fbl=[r for r in fb if r['inlog']]
P(f"FB studio-log posts {len(fbl)} views {sum(r['views'] for r in fbl)}; extras {fbt-sum(r['views'] for r in fbl)}")

P("\n=== FACEBOOK per post ===")
for r in sorted(fb,key=lambda r:-r['views']):
    P(f"{r['views']:>6} | {r['aw']:>3}s | act {r['act']:>3} | likes {r['likes']:>3} | {r['t']:%a %H:%M} | {r['slot']:<9} | {r['topic']:<16} | {r['hook']:<20} | {r['length']} | {r['label']}")
for k in ('slot','topic','hook','band','tb'):
    P(f"FB median by {k}: " + "; ".join(f"{a} n={n} {m:,.0f}" for a,n,m in groups(fb,k)))

P("\n=== INSTAGRAM per post ===")
for r in sorted(ig,key=lambda r:-r['views']):
    P(f"{r['views']:>5} | {r['aw']:>5.1f}s | skip {r['skip']:>4.1f}% | sh {r['shares']:>2} ({r['shk']:>4.1f}/1k) | sv {r['saves']:>2} | cm {r['comments']} | {r['t']:%a %H:%M} | {r['slot']:<9} | {r['topic']:<18} | {r['hook']:<20} | {'TRIAL ' if r['trial'] else ''}{r['label']}")
for k in ('slot','topic','hook','band','tb'):
    P(f"IG median views by {k}: " + "; ".join(f"{a} n={n} {m:,.0f}" for a,n,m in groups(ig,k)))
    P(f"IG median skip by {k}: " + "; ".join(f"{a} n={n} {m:.1f}%" for a,n,m in sorted(groups(ig,k,'skip'),key=lambda x:x[2])))
under=[r for r in ig if r['skip']<45]; sh5=[r for r in ig if r['shk']>=5]
P(f"IG skip<45%: {len(under)}/{len(ig)} {[r['id'] for r in under]}; shares>=5/1k: {len(sh5)}/{len(ig)} {[ (r['id'],round(r['shk'],1)) for r in sh5]}")
P(f"IG overall shares per 1k views {sum(r['shares'] for r in ig)/igt*1000:.1f}")
tr=[r for r in ig if r['trial']]; nr=[r for r in ig if not r['trial'] and r['slot']=='RIGHTNOW']
P(f"Trial reels: {[(r['id'],r['views'],r['skip'],round(r['shk'],1)) for r in tr]}; normal RIGHTNOW reels median views {med([r['views'] for r in nr])} skip {med([r['skip'] for r in nr])} sh/1k {med([r['shk'] for r in nr]):.1f}")
rn=[r for r in ig if r['slot']=='RIGHTNOW']
P(f"RIGHTNOW total IG views {sum(r['views'] for r in rn)} shares {sum(r['shares'] for r in rn)} saves {sum(r['saves'] for r in rn)} median skip {med([r['skip'] for r in rn])}")

P("\n=== YOUTUBE per upload ===")
for r in sorted(yt,key=lambda r:-r['views']):
    P(f"{r['views']:>4} | {r['kind']:<5} | avd {r['avd']:>3}s | wm {r['wm']:>5.1f} | lk {r['likes']} cm {r['comments']} sh {r['shares']} | {r['t']:%a %H:%M} | {r['id']}")
longs=[r for r in yt if r['kind']=='long']; shorts=[r for r in yt if r['kind']=='short']
P(f"YT long: {len(longs)} views {sum(r['views'] for r in longs)} watch min {sum(r['wm'] for r in longs):.1f}; view-weighted AVD {sum(r['wm'] for r in longs)*60/max(sum(r['views'] for r in longs),1):.0f}s; >=120s: {[r['id'] for r in longs if r['avd']>=120]}")
P(f"YT shorts: {len(shorts)} views {sum(r['views'] for r in shorts)} median {med([r['views'] for r in shorts])}")
tt=sum(v for k,v in YT_TRAFFIC.items())
P("YT traffic sources (Metricool window): " + "; ".join(f"{k} {v} ({v/tt*100:.0f}%)" for k,v in sorted(YT_TRAFFIC.items(),key=lambda x:-x[1])))
P(f"YT subscribers {YT_SUBS}; need {100-YT_SUBS['2026-12-13']} more by Jan 31 (~7 weeks => ~{(100-YT_SUBS['2026-12-13'])/7:.0f}/week)")

P("\n=== top/bottom 3 ===")
for name,L in (('FB',fb),('IG',ig),('YT',yt)):
    s=sorted(L,key=lambda r:-r['views'])
    P(f"{name} top3: {[(r.get('label',r['id']),r['views']) for r in s[:3]]}")
    P(f"{name} bottom3: {[(r.get('label',r['id']),r['views']) for r in s[-3:]]}")

P("\n=== best times (top 3 hours per day) ===")
days='Mon Tue Wed Thu Fri Sat Sun'.split()
for name,B in (('FB',FB_BEST),('IG',IG_BEST),('YT',YT_BEST)):
    P(name+": "+" | ".join(f"{days[d-1]} "+",".join(f"{h}:00" for h in sorted(range(24),key=lambda h:-B[d][h])[:3]) for d in range(1,8)))
open('analysis.txt','w').write("\n".join(out)); print("\n".join(out))

# ---- combined per video (comparable with last week's "per video" table) ----
from collections import defaultdict
V=defaultdict(lambda: dict(fb=0,ig=0,yt=0))
for r in fb: V[r['id']]['fb']+=r['views']
for r in ig: V[r['id']]['ig']+=r['views']
for r in yt:
    k=r['id'].split(' ')[0]
    if k in POSTS and '(film)' not in r['id']: V[k]['yt']+=r['views']
    else: V[r['id']]['yt']+=r['views']
tots=sorted(((k,v['fb']+v['ig']+v['yt']) for k,v in V.items()), key=lambda x:-x[1])
reel=[t for k,t in tots if V[k]['fb'] or V[k]['ig']]
x=[f"\nCOMBINED videos {len(tots)} (reel videos {len(reel)}); median reel video {st.median(reel)} (prev {PREV['median']})",
   f"without biggest: {tot-tots[0][1]} vs prev 266612 ({(tot-tots[0][1])/266612*100-100:+.0f}%)",
   f"studio-calendar PM fun facts FB median: {med([r['views'] for r in fb if r['slot']=='PM'])}; flagships FB median {med([r['views'] for r in fb if r['slot']=='FLAGSHIP'])}",
   f"PM fun facts FB excl. Mount Royal (<1 day old): median {med([r['views'] for r in fb if r['slot']=='PM' and r['id']!='mountroyal'])}",
   f"IG excl. HISTORY/EXTRA/ORIGINS-EXTRA: median skip {med([r['skip'] for r in ig if r['slot'] not in ('HISTORY','EXTRA','ORIGINS-EXTRA')])}% n={len([r for r in ig if r['slot'] not in ('HISTORY','EXTRA','ORIGINS-EXTRA')])}",
   f"IG HISTORY (On This Day) views {sum(r['views'] for r in ig if r['slot']=='HISTORY')} median skip {med([r['skip'] for r in ig if r['slot']=='HISTORY'])}; FB HISTORY median {med([r['views'] for r in fb if r['slot']=='HISTORY'])}",
   f"Heroes (Hassan's/other task) FB {sum(r['views'] for r in fb if r['id'].startswith('heroes'))} IG {sum(r['views'] for r in ig if r['id'].startswith('heroes'))}"]
print("\n".join(x)); open('analysis.txt','a').write("\n".join(x)+"\n")
