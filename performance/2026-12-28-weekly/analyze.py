# Weekly review Dec 28, 2026: posts published Mon Dec 21 - Sun Dec 27 (Calgary). Input: raw Metricool pulls (*.json) of Dec 28 ~11:20.
import json, statistics as st
from datetime import datetime, timedelta
from pathlib import Path
H=Path(__file__).parent
rows=lambda f: json.load(open(H/f))['rows']
cal=lambda t: datetime.strptime(t,"%Y%m%d%H%M%S")-timedelta(hours=6)
W0,W1=datetime(2026,12,21),datetime(2026,12,28); L0=datetime(2026,12,14)
med=lambda x: st.median(x) if x else None
F=lambda x: float(x) if x not in (None,'') else 0.0
# caption/title fragment(s) -> (label, slot, topic, hook, length s)
P=[
 (("suit of newspapers",),"On This Day 1912: walk the world in a suit of newspapers","HISTORY","history","date-led",48.1),
 (("Lost Glacial Lake",),"Glacial Lake Calgary film (YouTube)","FILM","places","-",71.7),
 (("bottom of a lake","old lake bed","Ever Under a Lake"),"NW Calgary was the bottom of a lake (flagship)","FLAGSHIP","places","place with a twist",65.0),
 (("feel that snow today","Snowiest December 21"),"Moment: snowiest Dec 21 on record","MOMENT","right-now: weather","you / today",25.8),
 (("emperor's temple",),"Chinatown's blue dome modelled on an emperor's temple","PM","places","place with a twist",24.6),
 (("water main breaks","Bearspaw Feeder"),"Bearspaw feeder main replaced","CIVIC","news","you / today",41.6),
 (("Going sledding","Sled in a Calgary"),"Right Now: where you can sled (22 hills)","RIGHTNOW","right-now: city info","you / what's coming",27.3),
 (("City Hall's architect",),"On This Day 1909: City Hall's architect let go","HISTORY","history","date-led",39.7),
 (("curved on purpose","That curve is there","Bow Tower in Calgary Curved"),"The Bow is curved on purpose","PM","places","why it looks like that",20.1),
 (("Street parking is free","Street Parking Free"),"Right Now: free street parking at Christmas","RIGHTNOW","right-now: city info","you / what's coming",24.4),
 (("Town That Became International",),"Forest Lawn Origins film (YouTube)","FILM","history","-",487.9),
 (("once its own town","Its Own Town"),"Forest Lawn Pt 1: once its own town","ORIGINS","places","this was all of it",None),
 (("provincial administrator","Run by the Province"),"Forest Lawn Pt 2: run by the province","ORIGINS","history","hidden past",None),
 (("first mosque","First Mosque"),"Forest Lawn Pt 3: Calgary's first mosque","ORIGINS","history","hidden past",None),
 (("town with its own mayor",),"Forest Lawn Pt 4: a town with its own mayor","ORIGINS","history","you / place",None),
 (("largest steel pipe",),"On This Day 1911: world's largest steel pipe order","HISTORY","history","date-led",48.8),
 (("Heritage Park Buildings Come From",),"Heritage Park film (YouTube)","FILM","places","-",72.7),
 (("Built Somewhere Else","village was built somewhere","Half of that village"),"Heritage Park: half the village built elsewhere (flagship)","FLAGSHIP","places","place with a twist",65.1),
 (("police chief","Police Chief"),"Scam call that sounds like the police chief","CIVIC","news","you / question",44.9),
 (("Looked outside today","White Christmas"),"Right Now: white Christmas, 18 cm on the ground","RIGHTNOW","right-now: weather","you / today",29.4),
 (("wild cat","Bobcats"),"A wild cat lives in Calgary's neighbourhoods (bobcats)","PM","nature","place with a twist",21.5),
 (("athletic ground","Athletic"),"On This Day 1910: land given for an athletic ground","HISTORY","history","date-led",42.5),
 (("used to be a football stadium","Skatepark Was a Football"),"Remember This: skatepark was a football stadium","NOSTALGIA","places","nostalgia / was once",32.0),
 (("Christmas Eve chinook",),"Moment: Christmas Eve chinook","MOMENT","right-now: weather","you / today",30.4),
 (("Real tree in your living room",),"Right Now: free Christmas tree drop-off","RIGHTNOW","right-now: city info","you / what's coming",24.0),
 (("from Wisconsin",),"Eau Claire's name came from Wisconsin","PM","places","where the name comes from",18.4),
 (("four power plants",),"On This Day 1913: four power plants","HISTORY","history","date-led",44.4),
 (("Dump: Calgary's North Hill Coulee",),"Confederation Park film (YouTube)","FILM","places","-",80.4),
 (("informal dump","Informal Dump"),"Confederation Park was once a dump (flagship)","FLAGSHIP","places","hidden past",62.9),
 (("data breach","Data Breach"),"Alberta government data breach","CIVIC","news","you / question",42.6),
 (("World Juniors",),"Right Now: Canada's world junior captain is a Flames pick","RIGHTNOW","right-now: sport","headline",24.5),
 (("Elbow River begins","starts at this mountain lake"),"The Elbow River starts at this mountain lake","PM","places","where it comes from",20.0),
 (("She was six","Last Christmas in England"),"Heroes Ep 3 part: she wrote to the Tanks †","HEROES","history","story",None),
 (("Merry-Go-Round",),"Heroes Ep 3 film: Fred McCall †","HEROES","history","story",None),
 (("Christmas road race",),"On This Day 1907: Christmas road race","HISTORY","history","date-led",43.9),
 (("outdoor rinks",),"Right Now: most outdoor rinks still closed","RIGHTNOW","right-now: city info","you / what's coming",24.6),
 (("wasn't part of Calgary until","wasn't Calgary until"),"Walden wasn't Calgary until this century","PM","places","this was all of it",24.6),
 (("land for a new ranch",),"On This Day 1901: land for a new ranch","HISTORY","history","date-led",41.8),
 (("brick by brick",),"King Eddy taken apart brick by brick (flagship)","FLAGSHIP","places","place with a twist",52.2),
 (("Flames last night","Flames Beat"),"Right Now: Flames won, both goals from defencemen","RIGHTNOW","right-now: sport","headline",26.0),
 (("family's homestead",),"Riley Park was a family's homestead","PM","places","hidden past",22.0),
 (("meaning to text","Hardest Text"),"Christmas message: the hardest text †","EXTRA","other","you / question",None),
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
    PREV=dict(fb=256945,ig=107834,yt=896)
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
    o=sorted(big.items(),key=lambda x:-x[1]); pr("combined top",o[:6]); pr("without biggest",tot-o[0][1],"vs prev without biggest 285,963"); pr("without top 3",tot-sum(x[1] for x in o[:3]))
    reel={r['label'] for r in fb+ig}; pr("median reel video",med([big[l] for l in reel]),len(reel))
    pr("FB>=10k",[(r['label'],r['views']) for r in fb if r['views']>=10000])
    pr("IG median skip",med([r['skip'] for r in ig]),"shares",S(ig,'shares'),"per1k",round(S(ig,'shares')/b*1000,1),"saves",S(ig,'saves'))
    no=[r for r in ig if r['slot'] not in('HISTORY','HEROES','EXTRA')]; pr("IG excl On This Day+Heroes skip",med([r['skip'] for r in no]),len(no))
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
    ts=dict(EXT_URL=79,HASHTAGS=3,NOTIFICATION=8,NO_LINK_OTHER=51,PLAYLIST=2,RELATED_VIDEO=97,SHORTS=2310,SUBSCRIBER=1279,YT_CHANNEL=283,YT_OTHER_PAGE=104,YT_PLAYLIST_PAGE=2,YT_SEARCH=1706)
    pr("YT traffic",sum(ts.values()),{k:f"{v/sum(ts.values())*100:.0f}%" for k,v in ts.items()})
    D='Mon Tue Wed Thu Fri Sat Sun'.split()
    for n in ('fb','ig','yt'):
        for d in sorted(json.load(open(H/f'best_{n}.json'))['data'],key=lambda d:d['dayOfWeek']):
            pr(n,D[d['dayOfWeek']-1],[(x['hourOfDay'],x['value']) for x in sorted(d['bestTimesByHour'],key=lambda x:-x['value'])[:5]])
    tr=[r for r in ig if r['slot']=='RIGHTNOW' and r['t'].weekday() in (1,5)]; nr=[r for r in ig if r['slot']=='RIGHTNOW' and r['t'].weekday() not in (1,5)]
    for n,L in (('trial',tr),('normal',nr)): pr("RIGHTNOW",n,len(L),med([r['views'] for r in L]),med([r['skip'] for r in L]),med([r['shk'] for r in L]),[(r['label'],r['views']) for r in L])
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
