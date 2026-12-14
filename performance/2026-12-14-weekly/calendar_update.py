import json, csv
from datetime import date, timedelta
c = json.load(open('calendar.json'))
R = "Weekly review Dec 14: "
T = " Daily run still applies the 7b topic test, the 0d Facebook topic test and the fact audit (sibling ideas are prompts, not facts)."
SW = {  # PM swaps: date -> (topic, note)
 "2026-12-15": ("Forest Lawn was its own town until Calgary took it in (map: the town's limits lit inside today's city; verify the annexation year and town status with City of Calgary / Glenbow sources)",
   "replaces 'Calgary Tower's flame' (repeats the Dec 9 Calgary Tower flagship, 7b no-repeat). Replicates 'Bowness was a town' (48,856 FB) and the boundary map (141,281): a place that was its own town."),
 "2026-12-17": ("Marda Loop's name: a movie theatre and a streetcar turnaround (verify the Marda Theatre and the streetcar loop with City / heritage sources)",
   "replaces 'Calgary's Lilac Festival' (an event, like the week's weak Expo and Teddy Bear Toss reels: 2,123 and 1,668 FB; fails the 0d Facebook topic test). Replicates 'Chinook Centre was a drive-in' (29,707): a place everyone knows that was something else."),
 "2026-12-18": ("Pearce Estate Park in Inglewood hides a fish hatchery (verify the Sam Livingston Fish Hatchery with Alberta / City sources)",
   "replaces 'Calgary's ski hill inside city limits' (Canada Olympic Park is on the Paskapoo Slopes, the Dec 16 fun fact: 7b no-repeat). Replicates this week's best fun fact, Signal Hill's soldier-made numbers (14,634): something on a landscape people know with a surprising maker."),
 "2026-12-19": ("Lincoln Park: Mount Royal University's campus was once an air force airfield (verify RCAF / Lincoln Park history with MRU and City sources)",
   "replaces 'Calgary's urban beekeepers' (no place, no twist: fails 7b and the 0d Facebook topic test). Replicates 'Chinook Centre was a drive-in' (29,707) and 'Lake Bonavista was prairie' (16,084): what it used to be."),
 "2026-12-20": ("Edworthy Park was a brick-making village (Brickburn): verify the brickyard and the village with City / heritage sources",
   "replaces 'Calgary's mule deer and moose sightings' (no one-sentence twist, 7b). Replicates 'What it used to be' (Chinook drive-in 29,707, Lougheed House blood clinic 6,970); new angle on Edworthy (the mountain-forest fact, 29,814, was Nov 26)."),
 "2026-12-23": ("Calgary has bobcats living in its neighbourhoods (verify with City / Alberta Fish and Wildlife sources; no attack or injury stories)",
   "replaces 'The Langevin Bridge's new name' (a renaming process story, and back-to-back bridges with Dec 22's oldest bridge: 7b fits-the-day). Replicates 'Nature that doesn't belong here' (Edworthy's mountain forest 29,814); Instagram's coyote reel did 2.9x Facebook."),
 "2026-12-25": ("Where the Elbow River starts: from a mountain lake in Kananaskis to Calgary (map trace; verify the source with Alberta Parks / Government of Alberta)",
   "replaces 'Calgary's annual snowfall: less than you think' (back-to-back snow with Dec 24's white-Christmas fact: 7b fits-the-day). Replicates 'Where it goes / where it came from': Bow to Hudson Bay (126,958) and this week's CTrain runs on the wind (11,351). Weaselhead (Elbow) was Dec 14, 11 days earlier."),
 "2026-12-26": ("Everything you see here was farmland: a deep-south Calgary suburb lit over today's map, with the year it became Calgary (map reveal; verify annexation and first-homes years)",
   "replaces 'Calgary's tallest building' (a record, fails 7b, flagged Dec 2). Replicates the 0b.2b map formula: boundary map (141,281), downtown time-lapse (51,030) and this week's ring-road flagship (13,963)."),
 "2026-12-27": ("Riley Park was a family's hay field before it was a park (verify the Riley family gift and date with City of Calgary sources)",
   "replaces 'Calgary's movie and TV shoots' (no place, no twist: fails the 0d Facebook topic test). Replicates 'Lake Bonavista was prairie' (16,084): a park everyone knows that was something else."),
 "2026-12-28": ("Pelicans spend every summer on the Bow River in the middle of Calgary (verify with City / Alberta wildlife sources)",
   "replaces 'Calgary's famous people born in the city' (no place, no twist: fails 7b). Replicates 'Nature that doesn't belong here' (Edworthy's mountain forest 29,814). Dec 21 flagship is the Bow's journey (7 days earlier, different subject: the birds)."),
 "2026-12-29": ("After the 1886 fire, Calgary rebuilt downtown in stone: the 'Sandstone City' (show today's surviving sandstone buildings; verify with City heritage sources)",
   "replaces 'The Calgary Stampeders' first Grey Cup' (a sports result: fails the 0d Facebook topic test). Replicates 'What it used to be' and the downtown time-lapse (51,030): a place everyone walks past with a hidden past."),
}
for e in c:
    if e['slot']=='PM' and e['date'] in SW:
        old=e['topic']; t,n=SW[e['date']]
        e['topic']=t; e['note']=R+n+T
        print('swapped',e['date'],old[:50])

def row(d, slot, topic, note):
    base = {"PM": ("quick-insight","calgary-data-explainer","Fun fact","15-35 s","1080x1920 vertical"),
            "FLAGSHIP": ("flagship","calgary-storyteller","Calgary story","60-120 s","1080x1920 Short + 1920x1080 YouTube + teaser"),
            "CIVIC": ("civic","calgary-storyteller","Calgary news","30-60 s","1080x1920 vertical"),
            "ORIGINS": ("origins","calgary-origins-documentary","Calgary Origins","~10 min film + 4 parts","1920x1080 film + 4 x 1080x1920 parts (Parts 2-4 posted Thu/Fri/Sat 10:00)")}[slot]
    return {"date": d.isoformat(), "day": d.strftime("%a"), "slot": slot, "type": base[0], "skill": base[1], "category": base[2],
            "topic": topic, "length": base[3], "format": base[4], "note": R + note + T}
CIV = "Calgary news explained: the biggest Calgary story of the past two days, picked at run time and explained neutrally"
OPEN_WAS = "Open pick from the 0d replicate list, 'What it used to be' (a mall, arena, park or campus that was something else), not used before and not a place used Dec 31-Jan 13"
new = {
 date(2027,1,1): [("FLAGSHIP","Watch the Beltline change: from rail yards and warehouses to Calgary's busiest neighbourhood (then-and-now / time-lapse, today's map north up)",
                   "Replicates 'Watch it change' (downtown time-lapse 51,030) with a 0b.2b then-and-now picture at frame 0."),
                  ("CIVIC",CIV,"News slot (Mon/Wed/Fri). Facebook only if the story passes the 0d Facebook topic test; otherwise Instagram and YouTube."),
                  ("PM",OPEN_WAS,"Replicates 'What it used to be' (Chinook drive-in 29,707, Lake Bonavista prairie 16,084). Picked at run time so it can follow New Year's news.")],
 date(2027,1,2): [("PM","Inglewood Bird Sanctuary was a colonel's estate (verify Col. James Walker and the sanctuary's founding with City sources)",
                   "Replicates 'What it used to be' (Lougheed House was a blood clinic 6,970, Chinook drive-in 29,707). Never posted (Nov 16 AM row was not made).")],
 date(2027,1,3): [("FLAGSHIP","Calgary's lost Ice Age lake: a giant glacial lake once covered where the city stands (map over today's Calgary; verify with Alberta Geological Survey sources)",
                   "Replicates 'Where it came from' (Big Rock from Jasper 47,640, Bow to Hudson Bay 126,958) with a 0b.2b map at frame 0. Elbow-source fun fact is Dec 25, 9 days earlier."),
                  ("PM","Open pick from the 0d replicate list, 'Nature that doesn't belong here' (an unusual tree, plant or animal in a Calgary park), not used before",
                   "Replicates Edworthy's mountain forest (29,814) and the chinook (104,071). Not the Jan 3 flagship's subject.")],
 date(2027,1,4): [("CIVIC",CIV,"News slot (Mon/Wed/Fri). Facebook only if the story passes the 0d Facebook topic test."),
                  ("PM","Open pick from the 0d replicate list, 'Where it goes / where it came from' (a landmark rock, hill, valley or street with a surprising origin), not used before",
                   "Replicates Bow to Hudson Bay (126,958), Big Rock (47,640) and this week's CTrain runs on the wind (11,351).")],
 date(2027,1,5): [("FLAGSHIP","Montgomery was its own town: the Bow-side town Calgary took in (map: the town lit inside today's city; verify the annexation year and town history with City sources)",
                   "Replicates 'Bowness was a town' (48,856) and the boundary map (141,281). Forest Lawn's fun fact was Dec 15 (21 days earlier); Bowness was Nov 23 (43 days)."),
                  ("PM",OPEN_WAS,"Replicates 'What it used to be' (Chinook drive-in 29,707). Not Montgomery (the day's flagship).")],
 date(2027,1,6): [("ORIGINS","Ep 9: Victoria Park and Stampede Park: how the fairground grew over a neighbourhood",
                   "Replicates 'What it used to be' / 'This was all of it' (Lake Bonavista 16,084, boundary map 141,281) with then-and-now maps. Facebook gets one part only (0d rule 4). The Dec 15 Saddledome flagship is 22 days earlier: keep the Saddledome out of the Facebook part."),
                  ("CIVIC",CIV,"News slot (Mon/Wed/Fri). Facebook only if the story passes the 0d Facebook topic test."),
                  ("PM","Open pick from the 0d replicate list, 'This was all of it / it was almost something else' (a park that was almost housing, a place that was its own town), not used before and not Montgomery, Forest Lawn or Bowness",
                   "Replicates Nose Hill almost a suburb (29,690) and the zoo on an island (33,637).")],
}
order = {"AM":0,"ORIGINS":1,"FLAGSHIP":2,"CIVIC":3,"PM":4}
have = {(e['date'],e['slot']) for e in c}
for d,rows in new.items():
    for slot,topic,note in rows:
        if (d.isoformat(),slot) not in have: c.append(row(d,slot,topic,note))
c.sort(key=lambda e:(e['date'], order.get(e['slot'],9)))
json.dump(c, open('calendar.json','w'), indent=1, ensure_ascii=False)
cols=["date","day","slot","type","skill","category","topic","length","format"]
with open('calendar.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(cols)
    for e in c: w.writerow([e.get(k,'') for k in cols])
print('rows',len(c),'last',c[-1]['date'])
