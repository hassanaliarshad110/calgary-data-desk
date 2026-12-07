import sys, json, statistics as st
from datetime import datetime, timedelta
sys.path.insert(0, '.')
from data import V, PREV, FB_BEST, IG_BEST

rows = []
for name, slot, topic, hook, length, raw, fb, ig, yts, link, inlog in V:
    t = datetime.strptime(raw, "%Y%m%d%H%M%S") - timedelta(hours=6)
    fbv = fb[0] if fb else 0
    igv = ig[0] if ig else 0
    ytv = sum(y[0] for y in yts)
    total = fbv + igv + ytv
    w = []  # (views, avg watch) pairs for a view-weighted average watch
    if fb: w.append((fb[0], fb[1]))
    if ig: w.append((ig[0], ig[2]))
    for y in yts: w.append((y[0], y[1]))
    avg = sum(a*b for a, b in w) / sum(a for a, _ in w) if sum(a for a, _ in w) else None
    shares = (ig[5] if ig else 0) + sum(y[4] for y in yts)
    saves = ig[6] if ig else 0
    comments = max((ig[7] - 1), 0) if ig else 0  # minus our own first-comment link
    comments += sum(y[3] for y in yts)
    shr_k = (ig[5] / ig[1] * 1000) if ig and ig[1] else None
    if length is None: band = "unknown"
    elif length <= 25: band = "<=25 s"
    elif length <= 45: band = "26-45 s"
    elif length <= 75: band = "46-75 s"
    else: band = ">75 s"
    h = t.hour + t.minute/60
    tb = ("morning 9-11" if h < 11 else "late morning 11-12" if h < 12 else "midday 12-14" if h < 14
          else "afternoon 14-17" if h < 17 else "evening 17-20" if h < 20 else "night 20+")
    rows.append(dict(name=name, slot=slot, topic=topic, hook=hook, length=length, band=band, t=t, tb=tb,
                     total=total, fb=fbv, ig=igv, yt=ytv, avg=avg, skip=(ig[4] if ig else None), shares=shares,
                     saves=saves, comments=comments, shr_k=shr_k, link=link, inlog=inlog, fbavg=(fb[1] if fb else None)))

rows.sort(key=lambda r: -r['total'])
tot = sum(r['total'] for r in rows); fbt = sum(r['fb'] for r in rows); igt = sum(r['ig'] for r in rows); ytt = sum(r['yt'] for r in rows)
vids = [r for r in rows if r['fb'] or r['ig']]  # exclude YouTube-only long videos from medians
med = st.median(r['total'] for r in vids)
skips = [r['skip'] for r in rows if r['skip'] is not None]
out = []
P = out.append
P(f"TOTAL {tot} videos={len(rows)} (reel videos {len(vids)}) FB {fbt} IG {igt} YT {ytt}")
P(f"prev {PREV['total']} change {tot-PREV['total']} ({(tot/PREV['total']-1)*100:.1f}%)")
top = rows[0]
P(f"without biggest: {tot-top['total']}  prev without biggest 159253")
P(f"median video {med}; median IG skip {st.median(skips):.1f}")
P(f"shares IG+YT {sum(r['shares'] for r in rows)}  saves {sum(r['saves'] for r in rows)}  comments {sum(r['comments'] for r in rows)}")
P(f"studio-log videos only: {sum(r['total'] for r in rows if r['inlog'])} on {sum(1 for r in rows if r['inlog'])}")
P(f"PM fun facts FB median {st.median(r['fb'] for r in rows if r['slot']=='PM')}")
P("")
P("| Video | Slot | Topic | Hook type | Length | First post (Calgary) | Total | FB | IG | YT | Avg watch (all) | IG 3-s skip | Shares | IG saves | Comments* | IG shares per 1k reached | Link page |")
P("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
f = lambda x: f"{x:,}"
for r in rows:
    P("| {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} | {} |".format(
        r['name'] + ("" if r['inlog'] else " †"), r['slot'], r['topic'], r['hook'],
        (f"{r['length']:.0f} s" if r['length'] and r['length'] < 300 else ("~9 min" if r['length'] else "?")),
        r['t'].strftime("%a %H:%M"), ("**"+f(r['total'])+"**" if r is rows[0] or r is rows[1] or r is rows[2] else f(r['total'])),
        f(r['fb']) if r['fb'] else "–", f(r['ig']) if r['ig'] else "–", f(r['yt']) if r['yt'] else "–",
        f"{r['avg']:.1f} s" if r['avg'] else "–", f"{r['skip']:.1f}%" if r['skip'] is not None else "–",
        r['shares'], r['saves'], r['comments'], f"{r['shr_k']:.1f}" if r['shr_k'] is not None else "–", r['link']))
P("")
def group(key, label, rs):
    g = {}
    for r in rs: g.setdefault(r[key], []).append(r)
    P(f"**{label}**")
    for k, lst in sorted(g.items(), key=lambda kv: -st.median(x['total'] for x in kv[1])):
        sk = [x['skip'] for x in lst if x['skip'] is not None]
        aw = [x['avg'] for x in lst if x['avg']]
        P(f"| {k} | {len(lst)} | {st.median(x['total'] for x in lst):,.0f} | {st.median(x['fb'] for x in lst):,.0f} | {st.median(x['ig'] for x in lst):,.0f} | {st.median(sk):.0f}% | {st.median(aw):.1f} s |")
for key, label in [('slot','Slot'),('topic','Topic'),('hook','Hook'),('band','Length'),('tb','Time')]:
    group(key, label, vids)
P("")
P("TOP3: " + "; ".join(f"{r['name']} {r['total']}" for r in vids[:3]))
P("BOTTOM3: " + "; ".join(f"{r['name']} {r['total']}" for r in vids[-3:]))
# fun-fact time-of-post check (vs flagship same day)
P("PM fun facts:")
for r in sorted([r for r in rows if r['slot'] in ('PM','EXTRA')], key=lambda r: r['t']):
    P(f"  {r['t']:%a %H:%M} {r['name']}: FB {r['fb']} IG {r['ig']} skip {r['skip']}")
# best times
for nm, B in (("FB", FB_BEST), ("IG", IG_BEST)):
    P(nm + " best: " + "; ".join(f"{['','Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]} " + ", ".join(f"{h}:00" for h, _ in sorted(B[d].items(), key=lambda x: -x[1])[:2]) for d in range(1, 8)))
open('analysis.txt', 'w').write("\n".join(out))
print("\n".join(out))
