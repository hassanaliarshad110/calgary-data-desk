import json, csv
from datetime import date
c=json.load(open('calendar.json')); before=len(c)
# one-off: do not re-run
R="Weekly review Dec 21: "
T=" Daily run still applies the 7b topic test, the 0d Facebook topic test and the fact audit (sibling ideas are prompts, not facts)."
SW={
("2026-12-22","PM"):("Why The Bow tower is curved: the shape was picked with the sun and the wind in mind (verify with Foster + Partners / Architect Magazine / AISC Modern Steel sources)",
 "replaces 'Calgary's oldest bridge still in use' (an 'oldest' topic, and a second bridge three days after the Peace Bridge: 7b fits-the-day). Replicates 'Why does it look like that?': Peace Bridge (59,308 FB, 21,404 IG)."),
("2026-12-25","FLAGSHIP"):("Confederation Park was the North Hill Coulee: how a north Calgary ravine became the park beside the Christmas lights (then-and-now map; verify with the City's Confederation Park page and management plan)",
 "replaces 'Calgary's Christmas givers' (a story about organizations with no place to show, like the week's bottom posts). Replicates Nose Hill almost a suburb (39,977) and keeps a Christmas link (Lions Festival of Lights: verify)."),
("2026-12-27","FLAGSHIP"):("This Calgary hotel was taken apart and put back together: the King Eddy inside Studio Bell (verify with CBC and National Music Centre sources)",
 "replaces 'From cowtown to one of Canada's most diverse cities' (statistics and process, no single place: fails the 0d Facebook topic test). Replicates the Peace Bridge (59,308), which was also built one way and moved into place. The Dec 23 Heritage Park flagship is about other buildings: do not repeat its examples."),
("2026-12-29","FLAGSHIP"):("Why Calgary's streets stop being straight: where the old grid ends and the curves and cul-de-sacs begin (map of today's city, viewers find their own street; verify with City planning history sources)",
 "replaces 'Ginger beef and the Caesar' (food, no place to show at frame 0: fails the 0d Facebook topic test; still free for Remember This or Instagram). Replicates 'Why does it look like that?' (Peace Bridge 59,308) and the boundary map (145,207); Instagram's plow map (4,889, 11.2 shares per 1,000) shows people look for their own street."),
("2026-12-30","PM"):("Open pick from the 0d replicate list, 'Why does it look like that?' (a Calgary landmark whose odd shape, colour or position has a surprising reason), not used before and not The Bow, the Peace Bridge or a place used Dec 24-Jan 6",
 "tightens the old open pick. Replicates Peace Bridge (59,308) and the blue ring that is a streetlamp (10,925)."),
("2026-12-31","FLAGSHIP"):("Tom Campbell's Hill: the Calgary lookout named after a hat seller's sign (verify with the City's park page and Avenue Calgary; do not claim it as a fireworks viewpoint unless the City says so)",
 "replaces 'The Big Four' (four people and their money, no place at frame 0, like the week's bottom 3, and Stampede Park is the Jan 6 Origins: 7b no-repeat). Replicates Signal Hill's soldier-made numbers (38,020) and the Red Mile's name (12,062)."),
}
for e in c:
    k=(e['date'],e['slot'])
    if k in SW:
        print('swap',k,e['topic'][:60]); e['topic'],n=SW[k]; e['note']=R+n+T
def row(d,slot,topic,note):
    b={"PM":("quick-insight","calgary-data-explainer","Fun fact","15-35 s","1080x1920 vertical"),
       "FLAGSHIP":("flagship","calgary-storyteller","Calgary story","60-120 s","1080x1920 Short + 1920x1080 YouTube"),
       "CIVIC":("civic","calgary-storyteller","Calgary news","30-60 s","1080x1920 vertical"),
       "ORIGINS":("origins","calgary-origins-documentary","Calgary Origins","~10 min film + 4 parts","1920x1080 film + 4 x 1080x1920 parts (Parts 2-4 posted Thu/Fri/Sat 10:00)")}[slot]
    return dict(date=d.isoformat(),day=d.strftime('%a'),slot=slot,type=b[0],skill=b[1],category=b[2],topic=topic,length=b[3],format=b[4],note=R+note+T)
CIV="Calgary news explained: the biggest Calgary story of the past two days, picked at run time and explained neutrally"
CN="News slot (Mon/Wed/Fri). Replicates the week's useful news on Instagram: cloudy tap water (2,150 views, 13.5 shares per 1,000) and transit fares (19.4). Facebook only if the story passes the 0d Facebook topic test."
J=lambda n: date(2027,1,n)
new=[
(J(7),"FLAGSHIP","There is a farm under Calgary's reservoir: the Elbow valley that was flooded to make the Glenmore Reservoir (then-and-now map; verify Sam Livingston's farm and house with Heritage Park, Glenbow and City sources)","Replicates 'What it used to be' (Lake Bonavista was prairie 18,370; reservoir built to stay empty 18,518). The Weaselhead (Dec 14) said the delta started with a dam: here the story is the drowned farm, not the dam or the delta; the Elbow's source is Dec 25."),
(J(7),"PM","Quarry Park really was a quarry: the gravel pit that became a neighbourhood (verify with Lafarge, CREB and City sources)","Replicates 'What it used to be' (Chinook drive-in 30,554, the bison trap by Canada Olympic Park 14,011)."),
(J(8),"CIVIC",CIV,CN),
(J(8),"PM","Those giant white steel trees on Stephen Avenue: were they built to slow the wind? (verify the purpose with City or architect sources; drop the topic if only travel sites say it)","Replicates 'Why does it look like that?' (Peace Bridge 59,308) and the wind-gust moment (38,097 FB, 40,986 IG). Sandstone City (Stephen Avenue) is Dec 29, 10 days earlier."),
(J(9),"FLAGSHIP","A sunlight rule shapes the towers beside the Bow: how Calgary keeps shadows off the riverbank (3D map of downtown and the river; verify the rule in the Land Use Bylaw)","Replicates 'Why does it look like that?': a rule nobody knows about shaped a place everybody knows (Peace Bridge 59,308)."),
(J(9),"PM","The 'bunnies' on Calgary lawns aren't rabbits: they're hares that turn white for winter (verify white-tailed jackrabbit facts with City / Alberta wildlife sources)","Replicates 'Nature that doesn't belong here' (Edworthy's mountain forest 35,123), in season."),
(J(12),"PM","You can drive under Canada's longest runway: the Airport Trail tunnel (verify which runway the tunnel crosses and its length with City and YYC sources)","Replicates 'Calgary's airport has the longest runway in Canada' (14,637). A new angle on the airport, 31 days later (0d rule 3): no repeat of the runway fact as the hook."),
(J(11),"FLAGSHIP","The Bow's famous brown trout got here by accident: the 1920s hatchery truck story (verify with Parks Canada / Alberta sources; say 'the story goes' if only told second-hand)","Replicates 'Where it came from' (Bow to Hudson Bay 162,384, Big Rock from Jasper 49,503); the trout hatchery was YouTube's best Short this week (368)."),
(J(11),"CIVIC",CIV,CN),
(J(11),"PM","What does Shaganappi mean? The word behind a Calgary road (verify with The Canadian Encyclopedia; name goes through PRONUNCIATION.md)","Replicates 'How a place got its name' (Red Mile 12,062, Signal Hill's numbers 38,020)."),
(J(10),"PM","Crescent Heights was its own village before Calgary took it in (map: the village lit inside today's city; verify village and annexation dates with City sources)","Replicates 'Bowness was a town' (49,159) and the boundary map (145,207). Montgomery is Jan 5, 5 days earlier, a different town."),
(J(13),"ORIGINS","Ep 10: Kensington, Hillhurst and Sunnyside: from the Riley ranch to the village across the river","Replicates 'What it used to be' with then-and-now maps (Lake Bonavista 18,370, downtown time-lapse 58,532). Facebook gets one part only (0d rule 4). Riley Park's fun fact is Dec 27: keep the hay field out of the Facebook part."),
(J(13),"FLAGSHIP","Watch the East Village change: from parking lots to a downtown neighbourhood (then-and-now / time-lapse map; verify dates with CMLC and City sources)","Replicates 'Watch it change' (downtown time-lapse 58,532, Stoney Trail 35,756). The King Eddy is Dec 27, 17 days earlier: name it only in passing."),
(J(13),"CIVIC",CIV,CN),
(J(13),"PM","Where does Calgary's plowed snow go? The City's snow storage sites (verify with the City's snow and ice pages and annual reports)","Replicates 'Where it goes' (Bow to Hudson Bay 162,384) with this week's snow interest (62,447 FB, plow map 4,889 IG)."),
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
# coverage check
from datetime import timedelta
d=date(2026,12,21); S={(e['date'],e['slot']) for e in c}
while d<=J(13):
    need=['PM']+(['FLAGSHIP'] if d.day%2 else [])+(['CIVIC'] if d.weekday() in(0,2,4) else [])+(['ORIGINS'] if d.weekday()==2 else [])
    for s in need:
        if (d.isoformat(),s) not in S: print('MISSING',d,s)
    d+=timedelta(1)
print('rows',before,'->',len(c),'last',c[-1]['date'])
