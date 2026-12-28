# Weekly review Dec 28, 2026: calendar swaps and new rows (Jan 14-19, 2027). One-off: do not re-run.
import json, csv
from datetime import date, timedelta
c=json.load(open('calendar.json')); before=len(c)
R="Weekly review Dec 28: "
T=" Daily run still applies the 7b topic test, the 0d Facebook topic test and the fact audit (sibling ideas are prompts, not facts)."
SW={
("2026-12-31","PM"):("This Calgary neighbourhood was an army base: Garrison Woods and Currie (then-and-now map; verify CFB Calgary's closure and the redevelopment with Canada Lands Company and City sources; keep the Mount Royal airfield of Dec 19 out of it)",
 "replaces 'Calgary's coldest and warmest New Year's Eves on record' (a plain record, fails 7b's twist test; weather works only when people felt it that day, and date-led facts like the Christmas road race (2,729 FB) sat at the bottom). Replicates 'What it used to be': NW Calgary was a lake bed (55,941 FB, 45,047 IG), the Edworthy brick factory (36,879), Confederation Park was a dump (16,949)."),
("2027-01-09","PM"):("Mahogany's lake was dug out of farmland: how Calgary's biggest lake community got a lake (map; verify the lake's size and history with the developer, City and CREB sources)",
 "replaces 'the bunnies are hares' (an animal fact with no place to recognize: this week's bobcat reel made 3,590 FB and 354 IG, 53% skip). Replicates Lake Bonavista was prairie (16,084) and the lake-bed flagship (55,941). Quarry Park (Jan 7) is a different pit-to-suburb story: keep the hooks apart."),
}
for e in c:
    k=(e['date'],e['slot'])
    if k in SW:
        print('swap',k,e['topic'][:60]); e['topic'],n=SW[k]; e['note']=R+n+T
def row(d,slot,topic,note):
    b={"PM":("quick-insight","calgary-data-explainer","Fun fact","15-35 s","1080x1920 vertical"),
       "FLAGSHIP":("flagship","calgary-storyteller","Calgary story","60-120 s","1080x1920 Short + 1920x1080 YouTube"),
       "CIVIC":("civic","calgary-storyteller","Calgary news","30-60 s","1080x1920 vertical")}[slot]
    return dict(date=d.isoformat(),day=d.strftime('%a'),slot=slot,type=b[0],skill=b[1],category=b[2],topic=topic,length=b[3],format=b[4],note=R+note+T)
CIV="Calgary news explained: the biggest Calgary story of the past two days, picked at run time and explained neutrally"
CN="News slot (Mon/Wed/Fri). Replicates the news that worked on Instagram: the police-chief scam call (37.0 shares per 1,000) and the Bearspaw pipe (2,450 views, 41.9% skip): something that changes the viewer's week. Facebook only if the story passes the 0d Facebook topic test."
J=lambda n: date(2027,1,n)
new=[
(J(14),"PM","Why is it called Mission? The Calgary neighbourhood named after a priests' mission (verify Notre-Dame de la Paix, Rouleauville and the dates with City heritage and Glenbow sources)","Replicates 'How a place got its name': Marda Loop (18,510 FB, grown from 6,465 in a week) and the Red Mile (12,062)."),
(J(15),"FLAGSHIP","Downtown's riverbank was almost a railway: the 1960s plan to move the CPR tracks beside the Bow (map of today's riverbank with the plan drawn on; verify with City of Calgary Archives and Glenbow sources)","Replicates 'it was almost something else': Nose Hill almost a suburb (29,690), Fish Creek almost houses (Jan 3). Inglewood's highway (Dec 7) is a different plan and place."),
(J(15),"CIVIC",CIV,CN),
(J(15),"PM","Ever seen a clear stripe of sky over the mountains? That's the chinook arch (verify with ECCC and University of Calgary sources)","Replicates 'Nature that doesn't belong here' / weather people feel: chinook (104,071), Christmas Eve chinook moment (6,635 FB, 3,658 IG, 15.3 shares per 1,000). A sky people see, not a record."),
(J(16),"PM","Who made the giant white head outside The Bow? Wonderland, and why you can walk inside it (verify the artist, material and access with the building's and the artist's sources)","Replicates 'Who made it': Signal Hill's soldier-made numbers (38,020). The Bow's curve was Dec 22 (25 days): the hook is the sculpture, not the tower."),
(J(17),"FLAGSHIP","Why is Calgary's Central Library shaped like that? It was built over a CTrain line (3D map of the tracks under it; verify with City, Calgary Public Library and the architects' sources)","Replicates 'Why does it look like that?': the Peace Bridge (now 100,358 FB) and The Bow's curve (8,186 FB, 3,111 IG). The Dec 30 open 'why does it look like that' pick must not use the library."),
(J(17),"PM","Where does the water go when you flush in Calgary? The treatment plants on the Bow (verify with the City's wastewater pages)","Replicates 'Where it goes': the Bow to Hudson Bay (126,958) and the Elbow's source (5,142 FB, 1,852 IG). Snow storage (Jan 13) is a different 'where it goes': keep the hooks apart."),
(J(18),"CIVIC",CIV,CN),
(J(18),"PM","Why the river looks two colours where the Elbow meets the Bow (verify with Alberta environment, City or University of Calgary sources; drop the topic if no source explains it)","Replicates 'Why does it look like that?' for nature (Peace Bridge 100,358) at a place everyone knows; Fort Calgary (Dec 17) is 32 days earlier and about the fort, not the water."),
(J(19),"FLAGSHIP","This was all of Calgary in 1961: the city limits lit over today's map, so viewers find whether their community was in (verify the boundary with City annexation maps)","Replicates 'This was all of it': the Seventeenth Avenue boundary (141,281) and the lake-bed map (55,941). Walden (Dec 26) was one community; this is the whole city."),
(J(19),"PM","Why is it called Nose Hill? (verify the name's origin with City and Glenbow sources; if they disagree, say so on screen)","Replicates 'How a place got its name' (Marda Loop 18,510, Red Mile 12,062). Nose Hill's 'almost a suburb' story was in November: the hook here is the name only."),
]
have={(e['date'],e['slot']) for e in c}
for r in new:
    assert (r[0].isoformat(),r[1]) not in have; c.append(row(*r))
o={"AM":0,"ORIGINS":1,"FLAGSHIP":2,"CIVIC":3,"PM":4}
c.sort(key=lambda e:(e['date'],o.get(e['slot'],9)))
json.dump(c,open('calendar.json','w'),indent=1,ensure_ascii=False)
cols=["date","day","slot","type","skill","category","topic","length","format"]
with open('calendar.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(cols); [w.writerow([e.get(k,'') for k in cols]) for e in c]
d=date(2026,12,28); S={(e['date'],e['slot']) for e in c}
while d<=J(19):
    need=['PM']+(['FLAGSHIP'] if d.day%2 else [])+(['CIVIC'] if d.weekday() in(0,2,4) else [])+(['ORIGINS'] if d.weekday()==2 else [])
    for s in need:
        if (d.isoformat(),s) not in S: print('MISSING',d,s)
    d+=timedelta(1)
print('rows',before,'->',len(c),'last',c[-1]['date'])
