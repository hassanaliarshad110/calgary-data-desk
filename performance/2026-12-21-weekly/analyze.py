# Weekly review Dec 21, 2026: posts published Mon Dec 14 - Sun Dec 20 (Calgary). Input: raw Metricool pulls (*.json) of Dec 21 ~11:20.
import json, statistics as st
from datetime import datetime, timedelta
from pathlib import Path
H=Path(__file__).parent
rows=lambda f: json.load(open(H/f))['rows']
cal=lambda t: datetime.strptime(t,"%Y%m%d%H%M%S")-timedelta(hours=6)
W0,W1=datetime(2026,12,14),datetime(2026,12,21); L0=datetime(2026,12,7)
med=lambda x: st.median(x) if x else None
F=lambda x: float(x) if x not in (None,'') else 0.0
# caption/title fragment(s) -> (label, slot, topic, hook, length s)
P=[
 (("one train station for three",),"On This Day 1909: one station for three railways","HISTORY","history","date-led",46.6),
 (("school flag","just any flag","School Flag"),"Alberta's new school flag rules","CIVIC","news","headline",44.7),
 (("Nanton",),"Heroes Ep 1 Pt 4: Lancaster in Nanton †","HEROES","history","story",None),
 (("feel that swing","Weather Swing"),"Right Now: felt that swing today?","RIGHTNOW","right-now: weather","you / today",26.5),
 (("Weaselhead",),"Calgary's only river delta started with a dam (Weaselhead)","PM","places","place with a twist",23.4),
 (("Alberta Hotel",),"On This Day 1906: Alberta Hotel not sold","HISTORY","history","date-led",49.6),
 (("Last Winter Under","last winter under this roof","last winter of Flames"),"Saddledome's last winter (flagship)","FLAGSHIP","places","last chance / headline",62.5),
 (("Last Winter: How",),"Saddledome film (YouTube)","FILM","places","-",None),
 (("ran into a fire to save an airman",),"Heroes Ep 2 Pt 1: teacher ran into a fire †","HEROES","history","story",None),
 (("Free fireworks","ringing in the new year","Free Fireworks"),"Right Now: free New Year's Eve fireworks","RIGHTNOW","right-now: event","you / what's coming",24.3),
 (("Built on the Open Prairie","where it began"),"Ogden Pt 1: giant rail shop on open prairie","ORIGINS","history","place with a twist",60.3),
 (("Prairie Rail Shop",),"Ogden Shops Origins film (YouTube)","FILM","history","-",466.6),
 (("Chestermere",),"On This Day 1910: railway to Chestermere never finished","HISTORY","history","date-led",40.4),
 (("Fares are going up","Transit Fares"),"Transit fares go up Jan 1","CIVIC","money and bills","you / today",40.6),
 (("Eleven o'clock",),"Heroes Ep 2 Pt 2: plane beside a school †","HEROES","history","story",None),
 (("bison trap",),"Slopes by Canada Olympic Park were a bison trap","PM","places","hidden past",20.4),
 (("before the sun","Sunrise at"),"Right Now: up before the sun?","RIGHTNOW","right-now: nature","you / today",23.2),
 (("Ogden bus",),"Ogden Pt 2: Ogden's streetcar and hotel","ORIGINS","history","you / place",63.7),
 (("phone line",),"On This Day 1903: phone line to Edmonton","HISTORY","history","date-led",43.5),
 (("Sold to a Railway","sold to a railway","rail yard for decades"),"Fort Calgary was sold to a railway (flagship)","FLAGSHIP","history","hidden past",61.1),
 (("What Happened to Fort",),"Fort Calgary film (YouTube)","FILM","history","-",71.5),
 (("Triple-A",),"Remember This: Calgary Cannons","NOSTALGIA","history","nostalgia / was once",34.5),
 (("For gallantry",),"Heroes Ep 2 Pt 3: George Medal †","HEROES","history","story",None),
 (("Marda Loop",),"Marda Loop's name: two people and a streetcar","PM","places","where the name comes from",24.9),
 (("plans for Friday","Friday, Then Snow"),"Right Now: plans for Friday? then snow","RIGHTNOW","right-now: weather","you / what's coming",19.8),
 (("naval guns","Naval Guns in"),"Ogden Pt 3: rail shop built naval guns","ORIGINS","history","hidden past",65.6),
 (("Dominion Fair",),"On This Day 1907: city voted on a big fair","HISTORY","history","date-led",46.1),
 (("Cloudy",),"Cloudy tap water soon","CIVIC","news","you / what's coming",44.9),
 (("cairn between",),"Heroes Ep 2 Pt 4: the cairn †","HEROES","history","story",None),
 (("trout","Trout"),"A million trout grow up in this park","PM","places","place with a twist",23.7),
 (("Carts out","Garbage Pickup"),"Right Now: Friday carts move","RIGHTNOW","right-now: city deadline","you / what's coming",24.7),
 (("hear that wind","Wind Today"),"Moment: did you hear that wind?","MOMENT","right-now: weather","you / today",27.5),
 (("complete story, in one film","Teacher Who Ran"),"Heroes Ep 2 full film †","HEROES","history","story",None),
 (("head office right there","Head Office Ended"),"Ogden Pt 4: railway's head office moved there","ORIGINS","history","you / place",72.6),
 (("pennies gone",),"On This Day 1901: pennies not wanted","HISTORY","history","date-led",42.7),
 (("wasn't allowed to stand","Peace Bridge you walk"),"Peace Bridge wasn't allowed to stand in the river (flagship)","FLAGSHIP","places","place with a twist",74.8),
 (("Peace Bridge Look Like",),"Peace Bridge film (YouTube)","FILM","places","-",81),
 (("Most Locals Don't Know",),"8 Surprising Stories, Vol. 1 (YouTube long)","YTLONG","places","list promise",367),
 (("Calgary campus","University campus","University's Campus"),"Mount Royal University campus was an airfield","PM","places","hidden past",21.0),
 (("plow map","Plow Map"),"Right Now: is your street on the plow map?","RIGHTNOW","right-now: map","you / map",28.7),
 (("almost no empty houses",),"On This Day 1900: almost no empty houses","HISTORY","history","date-led",47.4),
 (("heavy snow is expected",),"Moment: heavy snow expected tonight","MOMENT","right-now: weather","you / what's coming",29.5),
 (("Brickburn",),"A brick factory once stood in Edworthy Park","PM","places","hidden past",19.7),
 (("frozen pond",),"Right Now: stay off the frozen pond","RIGHTNOW","right-now: safety","you / today",27.2),
 (("Signal Hill",),"Signal Hill numbers (deferred Short of Dec 10)","PM","places","place with a twist",24),
]
def match(c):
    for fr,*r in P:
        if any(f in c for f in fr): return r
    raise SystemExit("no match: "+c[:80])
band=lambda l: "unknown" if l is None else "<=25 s" if l<=25 else "26-45 s" if l<=45 else "46-75 s" if l<=75 else ">75 s"
def tb(t):
    h=t.hour+t.minute/60
    for a,b in ((11,"before 11"),(12,"11-12"),(14,"12-14"),(17,"14-17"),(20,"17-20")):
        if h<a: return b
    return "20+"
def mk(t,c,**k):
    lab,slot,topic,hook,ln=match(c); return dict(t=t,label=lab,slot=slot,topic=topic,hook=hook,length=ln,band=band(ln),tb=tb(t),**k)
fb=[mk(cal(r[0]),r[1],views=int(F(r[2])),aw=int(F(r[4])),act=int(F(r[5])),likes=int(F(r[6]))) for r in rows('facebook.json') if W0<=cal(r[0])<W1]
ig=[mk(cal(r[0]),r[1],views=int(F(r[2])),reach=int(F(r[3])),aw=F(r[4]),skip=F(r[7]),shares=int(F(r[8])),saves=int(F(r[9])),comments=max(int(F(r[10]))-1,0),shk=F(r[8])/F(r[2])*1000) for r in rows('instagram.json') if W0<=cal(r[0])<W1]
allyt=rows('youtube.json')
yt=[mk(cal(r[0]),r[1],title=r[1],kind='short' if 'shorts' in r[1].lower() else 'long',views=int(F(r[2])),wm=F(r[3]),avd=int(F(r[4])),likes=int(F(r[5])),comments=int(F(r[6])),shares=int(F(r[7]))) for r in allyt if W0<=cal(r[0])<W1]
if __name__=='__main__':
    PREV=dict(fb=102892,ig=30025,yt=461)
    O=[]; pr=lambda *a:(O.append(" ".join(map(str,a))),print(*a))
    S=lambda L,k='views': sum(r[k] for r in L)
    a,b,c=S(fb),S(ig),S(yt); tot=a+b+c; pt=sum(PREV.values())
    pr(f"TOTAL {tot:,} (prev {pt:,}, {tot-pt:+,}, {(tot/pt-1)*100:+.1f}%)")
    for n,v,k,L in (('FB',a,'fb',fb),('IG',b,'ig',ig),('YT',c,'yt',yt)): pr(n,f"{v:,}",len(L),f"{(v/PREV[k]-1)*100:+.1f}%","median",med([r['views'] for r in L]))
    # fair comparison: Metricool lifetime of last week's posts today vs at last review
    lf=[r for r in rows('facebook.json') if L0<=cal(r[0])<W0]; li=[r for r in rows('instagram.json') if L0<=cal(r[0])<W0]
    pr("last week's posts today: FB",sum(int(F(r[2])) for r in lf),len(lf),"IG",sum(int(F(r[2])) for r in li),len(li))
    pr("last week FB >=10k now:",[(r[1].split('\n')[0][:60],int(F(r[2]))) for r in lf if F(r[2])>=10000])
    mo=[r for r in fb+ig if r['slot']=='MOMENT']; pr("MOMENT share of FB+IG:",S(mo),f"FB {S([r for r in fb if r['slot']=='MOMENT'])} IG {S([r for r in ig if r['slot']=='MOMENT'])}")
    big={}
    for r in fb+ig+yt: big[r['label']]=big.get(r['label'],0)+r['views']
    o=sorted(big.items(),key=lambda x:-x[1]); pr("combined top",o[:6]); pr("without biggest",tot-o[0][1],"vs prev 116930"); pr("without top 3",tot-sum(x[1] for x in o[:3]))
    reel={r['label'] for r in fb+ig}; pr("median reel video",med([big[l] for l in reel]),len(reel))
    pr("FB>=10k",[(r['label'],r['views']) for r in fb if r['views']>=10000])
    pr("IG median skip",med([r['skip'] for r in ig]),"shares",S(ig,'shares'),"per1k",round(S(ig,'shares')/b*1000,1),"saves",S(ig,'saves'))
    no=[r for r in ig if r['slot'] not in('HISTORY','HEROES')]; pr("IG excl On This Day+Heroes skip",med([r['skip'] for r in no]),len(no))
    pr("IG skip<45",len([1 for r in ig if r['skip']<45]),[(r['label'],r['skip']) for r in ig if r['skip']<45]); pr("IG 5+/1k",len([1 for r in ig if r['shk']>=5]),[(r['label'],round(r['shk'],1)) for r in ig if r['shk']>=5])
    pr("views-weighted watch FB",round(sum(r['views']*r['aw'] for r in fb)/a,1),"IG",round(sum(r['views']*r['aw'] for r in ig)/b,1))
    def g(L,key,val='views'):
        d={}
        for r in L: d.setdefault(r[key],[]).append(r[val])
        return " · ".join(f"{k} {med(v):,.1f} ({len(v)})" for k,v in sorted(d.items(),key=lambda x:-med(x[1])))
    for n,L in (('FB',fb),('IG',ig),('YT',yt)):
        for k in ('slot','topic','hook','band','tb'): pr(n,k,"|",g(L,k))
    for k in ('slot','topic','hook','band'): pr("IG skip",k,"|",g(ig,k,'skip'))
    pr("IG sh/1k slot |",g(ig,'slot','shk'))
    for n,L in (('FB',fb),('IG',ig),('YT',yt)):
        s=sorted(L,key=lambda r:-r['views']); pr(n,"TOP",[(r['label'],r['views']) for r in s[:3]],"BOTTOM",[(r['label'],r['views']) for r in s[-3:]])
    lo=[r for r in yt if r['kind']=='long']; sh=[r for r in yt if r['kind']=='short']
    pr("YT long",len(lo),S(lo),"wm",round(S(lo,'wm'),1),"weighted AVD",round(S(lo,'wm')*60/S(lo)),[(r['label'],r['avd'],r['views']) for r in lo if r['avd']>=120])
    pr("YT shorts",len(sh),S(sh),med([r['views'] for r in sh]),"YT all videos in period",sum(int(F(r[2])) for r in allyt),len(allyt),"last uploads",max(r['t'] for r in yt))
    ts=dict(EXT_URL=61,HASHTAGS=2,NOTIFICATION=8,NO_LINK_OTHER=45,PLAYLIST=1,RELATED_VIDEO=88,SHORTS=2791,SUBSCRIBER=935,YT_CHANNEL=245,YT_OTHER_PAGE=99,YT_PLAYLIST_PAGE=2,YT_SEARCH=1402)
    pr("YT traffic",sum(ts.values()),{k:f"{v/sum(ts.values())*100:.0f}%" for k,v in ts.items()})
    D='Mon Tue Wed Thu Fri Sat Sun'.split()
    for n in ('fb','ig','yt'):
        for d in sorted(json.load(open(H/f'best_{n}.json'))['data'],key=lambda d:d['dayOfWeek']):
            pr(n,D[d['dayOfWeek']-1],[(x['hourOfDay'],x['value']) for x in sorted(d['bestTimesByHour'],key=lambda x:-x['value'])[:5]])
    open(H/'analysis.txt','w').write("\n".join(O))
    T=[]
    T.append(f"#### Facebook Reels ({len(fb)}; sorted by views)\n\n| Post | Slot | Topic | Hook | Length | Posted (Calgary) | Views | Avg watch | Actions | Likes |\n|---|---|---|---|---|---|---|---|---|---|")
    ln=lambda r: f"{r['length']:.0f} s" if r['length'] else '?'
    for r in sorted(fb,key=lambda r:-r['views']): T.append(f"| {r['label']} | {r['slot']} | {r['topic']} | {r['hook']} | {ln(r)} | {r['t']:%a %H:%M} | **{r['views']:,}** | {r['aw']} s | {r['act']} | {r['likes']} |")
    T.append(f"\n#### Instagram Reels ({len(ig)}; sorted by views)\n\n| Post | Slot | Topic | Hook | Posted | Views | Avg watch | 3-s skip | Shares | per 1k views | Saves | Comments* |\n|---|---|---|---|---|---|---|---|---|---|---|---|")
    for r in sorted(ig,key=lambda r:-r['views']): T.append(f"| {r['label']} | {r['slot']} | {r['topic']} | {r['hook']} | {r['t']:%a %H:%M} | **{r['views']:,}** | {r['aw']:.1f} s | {r['skip']:.1f}% | {r['shares']} | {r['shk']:.1f} | {r['saves']} | {r['comments']} |")
    T.append(f"\n#### YouTube uploads with data ({len(yt)}; sorted by views)\n\n| Upload | Kind | Posted | Views | Avg view duration | Watch min | Likes | Comments |\n|---|---|---|---|---|---|---|---|")
    for r in sorted(yt,key=lambda r:-r['views']): T.append(f"| {r['label']} | {r['kind']} | {r['t']:%a %H:%M} | {r['views']} | {r['avd']} s | {r['wm']:.1f} | {r['likes']} | {r['comments']} |")
    open(H/'tables.md','w').write("\n".join(T)+"\n")
