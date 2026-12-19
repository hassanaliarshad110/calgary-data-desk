import json
L=json.load(open('lines.json'))['v']
S=dict(
 bow='https://thecanadianencyclopedia.ca/en/article/bow-river', ssr='https://thecanadianencyclopedia.ca/en/article/south-saskatchewan-river',
 sk='https://thecanadianencyclopedia.ca/en/article/saskatchewan-river', lw='https://prod-front.thecanadianencyclopedia.ca/en/article/lake-winnipeg', nel='https://www.thecanadianencyclopedia.ca/en/article/nelson-river',
 ct='https://transit-prd.calgary.ca/about-calgary-transit/commitment-to-the-environment.html', gl='https://calgary.ca/green-line/trains/signals-tracks-and-power.html', met='https://www.metro-magazine.com/10009332/wind-powered-rail-helps-calgary-meet-its-clean-air-goals', gef='https://greenenergyfutures.ca/?p=284', cetrain='https://thecanadianencyclopedia.ca/index.php/en/article/ctrain', pem='https://www.pembina.org/media-release/ride-wind',
 ab='https://alberta.ca/okotoks-erratic-big-rock', uc='https://alberta.preserve.ucalgary.ca/sites/okotoks-erratic-big-rock/', oko='https://www.thecanadianencyclopedia.ca/en/article/okotoks', nrc='https://natural-resources.canada.ca/maps-tools-publications/maps/geographical-names-canada/okotoks',
 bp='https://www.calgary.ca/parks/battalion-park.html', vac='https://www.veterans.gc.ca/en/node/158362', pc='https://www.parks.canada.ca/culture/designation/evenement-event/sarcee-camp',
 gn='https://globalnews.ca/news/10379980/calgary-flames-red-mile-anniversary', rm='https://en.wikipedia.org/wiki/Red_Mile', cbcf='https://amp.cbc.ca/news/canada/calgary/throwback-thursday-2004-flames-fever-1.3034394',
 wh='https://calgary.ca/parks/weaselhead-flats.html', whn='https://newsroom.calgary.ca/weaselhead-park-reopens/', whc='https://www.cbc.ca/news/canada/calgary/weaselhead-flats-reopens-but-beware-of-explosives-city-1.2495220', whw='https://en.wikipedia.org/wiki/Weaselhead_Flats_Natural_Environment_Park',
 pb='https://www.calgary.ca/content/dam/www/csps/parks/documents/history/parks-100-book.pdf', dh='https://dailyhive.com/calgary/calgary-st-georges-island-history-zoo', chi='https://calgaryheritage.org/wp/the-calgary-zoo-past-and-present/', gm='https://beta.theglobeandmail.com/news/national/calgary-zoo-animals-torn-out-of-their-home/article12796852/', chp='https://www.canadahelps.org/en/giving-life/featured-series/crisis-in-calgary-a-zoo-underwater/', cbcz='https://amp.cbc.ca/lite/story/1.2443719', gnz='https://globalnews.ca/news/990885/calgary-zoo-set-to-reopen-after-flooding', zl='https://www.calgaryzoo.com/?p=4978',
 rr='https://www.alberta.ca/calgary-ring-road', gnr='https://globalnews.ca/news/10177482/calgary-ring-road-opens-months-ahead-of-schedule', cbcr='https://amp.cbc.ca/news/canada/calgary/calgary-ring-road-open-1.7062792', gnv='https://globalnews.ca/news/924750/its-a-yes-for-the-ring-road-in-southwest-calgary/', ctv='https://calgary.ctvnews.ca/tsuu-t-ina-members-approve-ring-road-plan-1.1512844', cbcv='https://www.cbc.ca/1.848388')
NAMES=dict(bow='The Canadian Encyclopedia, Bow River',ssr='The Canadian Encyclopedia, South Saskatchewan River',sk='The Canadian Encyclopedia, Saskatchewan River',lw='The Canadian Encyclopedia, Lake Winnipeg',nel='The Canadian Encyclopedia, Nelson River',ct='Calgary Transit, Commitment to the environment',gl='City of Calgary, Signals, tracks and power',met='Metro Magazine (2001), Wind-powered rail',gef='Green Energy Futures, C-Train',cetrain='The Canadian Encyclopedia, CTrain',pem='Pembina Institute (2001), Ride the Wind',ab='Government of Alberta, Okotoks Erratic (Big Rock)',uc='University of Calgary, Okotoks Erratic',oko='The Canadian Encyclopedia, Okotoks',nrc='Natural Resources Canada, Okotoks (Blackfoot name)',bp='City of Calgary, Battalion Park',vac='Veterans Affairs Canada, Battalion Park',pc='Parks Canada, First World War Training at Sarcee Camp',gn='Global News, Red Mile anniversary',rm='Wikipedia, Red Mile',cbcf='CBC News, 2004 Flames fever',wh='City of Calgary, Weaselhead Flats',whn='City of Calgary newsroom, Weaselhead reopens',whc='CBC News, Weaselhead Flats reopens',whw='Wikipedia, Weaselhead Flats',pb='City of Calgary, parks history book',dh="Daily Hive, St. George's Island history",chi='Calgary Heritage Initiative, The Calgary Zoo',gm='The Globe and Mail, Calgary Zoo flood',chp='CanadaHelps, A zoo underwater',cbcz='CBC News, zoo fully reopens',gnz='Global News, zoo reopening',zl='Wilder Institute/Calgary Zoo, ZOOLIGHTS',rr='Government of Alberta, Calgary Ring Road',gnr='Global News, ring road opens',cbcr='CBC News, ring road open',gnv='Global News, 2013 vote',ctv='CTV News, 2013 vote',cbcv='CBC News, 2009 vote')
# line -> (on-screen text, label, sources, where)
C=[
 ("8 THINGS MOST CALGARIANS DON'T KNOW · THIS RIVER ENDS UP IN HUDSON BAY · labels CALGARY, BOW RIVER",'fact; "most Calgarians don\'t know" is framing',['bow','ssr'],'"ultimately flows into Hudson Bay"; "ultimately discharging to Hudson Bay"'),
 ('HUDSON BAY · KEEP COUNT: HOW MANY DID YOU KNOW?','framing / question',[], 'promise of the video, not a statistic'),
 ('1 · WHERE THE BOW RIVER GOES · BANFF NATIONAL PARK · BOW GLACIER','fact',['bow'],'"The Bow River begins at Bow Lake. It\'s fed by the Bow Glacier in Banff National Park"'),
 ('labels LAKE LOUISE, BANFF, CALGARY, BOW RIVER','fact',['bow'],'"flows southeast past Lake Louise and Banff"; "through Calgary"'),
 ('OLDMAN RIVER · SOUTH SASKATCHEWAN · 1,392 km · ALBERTA','fact (1,392 km; spoken "almost fourteen hundred")',['bow','ssr'],'"combine to create the South Saskatchewan River"; "(1,392 km long)"'),
 ('SASKATCHEWAN · MANITOBA · LAKE WINNIPEG','fact',['sk','lw'],'"across the Saskatchewan-Manitoba border"; Lake Winnipeg drains land "by way of the Saskatchewan ... river systems"; generating station "between Cedar Lake and Lake Winnipeg"'),
 ('NELSON RIVER · HUDSON BAY','fact',['lw','nel'],'"Lake Winnipeg discharges its waters into the Nelson River, which flows to Hudson Bay"'),
 ('2 · THE CTRAIN RUNS ON WIND · CTRAIN','fact (explained in line 9: equivalent purchase)',['ct','cetrain'],'"uses wind-generated electricity to power the CTrain system"; "entirely wind-powered since 2001" through equivalency purchases'),
 ('2001 · RIDE THE WIND · 12 NEW TURBINES · SOUTHERN ALBERTA','fact',['pem','met','gef'],'launched Sept. 5, 2001; "installed 12 additional turbines" at "a wind farm in southern Alberta"; "12 wind turbines were erected"'),
 ('NOT WIRED DIRECTLY · bars TRAINS USE / WIND BOUGHT · SAME AMOUNT','fact',['gef','cetrain','gl'],'LRT "is connected to the standard electricity grid"; "equivalency purchases of wind-generated electricity"; "local utility grid"'),
 ('THE ONLY ONE IN NORTH AMERICA · SAYS CALGARY TRANSIT','attributed claim',['ct','gl'],'"the only LRT system in North America that uses wind-generated electricity"'),
 ('91 MILLION+ TRIPS · 2018','fact, 2018',['cetrain'],'"more than 91 million passenger trips in 2018"'),
 ('3 · THE ROCK THAT CAME FROM JASPER · NEAR OKOTOKS','fact',['ab','uc'],'"originally part of a mountain formation in what is now Jasper National Park"; "just west of the Town of Okotoks"'),
 ('BIG ROCK · ABOUT 16,500 TONNES · 3-STOREY APARTMENT BUILDING (same height drawn)','fact',['ab','uc'],'"16,500-tonne"; "about the size of a 3-storey apartment building"'),
 ('LAST ICE AGE · ROCKSLIDE · GLACIER','fact',['ab','oko'],'rockslide "crashed debris onto the surface of a glacier"; "continental glacier of the last ice age"'),
 ('NEARLY 400 km · ESTIMATE · LEFT ON THE PRAIRIE · labels JASPER, CALGARY, BIG ROCK','estimate (distance)',['uc','ab','oko'],'"estimated to have moved ... nearly 400km, all the way from Jasper to Okotoks"; relatively flat prairie'),
 ('OKOTOKS · FROM THE BLACKFOOT WORD FOR "ROCK"','fact',['ab','oko','nrc'],'"derived from their word for rock"; "comes from a Siksikai\'powahsin word meaning rock"'),
 ('4 · SOLDIERS MADE THESE NUMBERS · SIGNAL HILL, SW CALGARY · stone numerals 137 113 151 51 · FIRST WORLD WAR','fact',['bp','vac','pc'],'"hillside of the Signal Hill community in southwest Calgary"; battalions "hauled 16,000 stones"'),
 ("map: SIGNAL HILL, BATTALION PARK · SARCEE CAMP, 1915 · LAND FROM THE TSUUT'INA NATION'S RESERVE",'fact',['pc','vac'],'camp established 1915 on "lands recently surrendered by Tsuut\'ina (Sarcee) First Nation" (around 7 km2 of the reserve, 1913)'),
 ('45,000+ TRAINED AT SARCEE CAMP','fact',['pc'],'"introducing more than 45,000 Canadians to military life before they were shipped overseas"'),
 ('THOUSANDS OF STONES · CARRIED IN SACKS · BATTALION NUMBERS','fact',['bp','vac'],'City: 16,000 stones in sacks; VAC: more than 20,000 (so "thousands")'),
 ('1915–16 → TODAY · ONE ORIGINAL, OTHERS RECREATED · BATTALION PARK','fact',['pc','vac'],'"One original rock numeral and several other recreated numbers are still found nearby"; made "1915 and 1916"'),
 ('HALFWAY: HOW MANY SO FAR? 4/8','question',[],'neutral, not a claim'),
 ('5 · HOW THE RED MILE GOT ITS NAME · 17 AVENUE SW','fact',['rm','gn'],'"the name given to a stretch of 17 Avenue SW"'),
 ('2004 PLAYOFFS · ROUND 1: FLAMES KNOCK OUT VANCOUVER','fact',['gn','rm'],'"knocked the Vancouver Canucks out in Round 1, a spontaneous party erupted"; 17th Avenue'),
 ('TENS OF THOUSANDS · THE RED MILE','fact',['gn'],'"grew to tens of thousands of people"; "The sea of red jerseys ... is how the Red Mile got its name."'),
 ('2004 PLAYOFFS ladder: BEAT VANCOUVER · BEAT DETROIT · BEAT SAN JOSE · STANLEY CUP FINAL: LOST TO TAMPA BAY, GAME 7, 2–1 · stamps ONE WIN SHORT, THE NAME STUCK','fact',['rm','cbcf'],'"the Lightning defeated the Flames in Game 7, 2–1"; the page names the opponents on the way (Vancouver, Detroit, San Jose)'),
 ('FANS BACK IN 2006 AND 2022','fact',['rm'],'2006: "over 10,000 fans packed the Red Mile"; 2022: "once again returned to the Red Mile"'),
 ("6 · CALGARY'S RIVER DELTA · WEASELHEAD FLATS",'fact',['wh'],'"the only delta in the city"'),
 ('labels ELBOW RIVER, WEASELHEAD, GLENMORE RESERVOIR · SW CALGARY','fact',['wh'],'"As the Elbow River flows into the Glenmore Reservoir"'),
 ('GLENMORE DAM 1933','fact',['wh'],'"The flats as we know them started developing in 1933 when the Glenmore Dam was created."'),
 ('SAND + GRAVEL · SANDBARS · CHANNELS · MARSH','fact',['wh'],'"it slows down, thus depositing sand and gravel creating a network of bars, channels and marsh areas"'),
 ("THE ONLY DELTA IN THE CITY · BLACK BEARS: BEST CHANCE IN THE CITY'S PARKS",'fact, attributed to the City',['wh'],'"only delta in the city"; "the best opportunity to see Black Bears in The City\'s park system"'),
 ("NAMED FOR CHIEF WEASELHEAD, TSUUT'INA NATION (LIKELY)",'likely (source says origin uncertain)',['wh'],'"likely named after the Tsuu T\'ina Chief Weaselhead"'),
 ('MILITARY TRAINING AREA 1908–1998 · 2013 FLOOD UNCOVERED OLD EXPLOSIVES · SEE ONE? DON\'T TOUCH IT. LEAVE. CALL 911.','fact / safety advice',['whn','whc','whw'],'training "from 1908 to 1998"; closed after June flood "unearthed unexploded bombs"; "Do not touch it!" (City); "immediately leave the area and call 911"; 2013 floods'),
 ("7 · THE ZOO ON AN ISLAND · ST. GEORGE'S ISLAND, BOW RIVER",'fact',['pb','chi','dh'],"St. George's Island in the Bow; zoo on the island"),
 ("1890 · TOWN LEASED 3 RIVER ISLANDS · FROM THE FEDERAL GOVERNMENT · NAMED FOR SAINT GEORGE · label ST. PATRICK'S",'fact',['pb'],'"signed the lease agreement in 1890 and named the lower island for St. George" (about pp. 22-23); timeline: leased "from the Dominion Government"'),
 ('FERRY SWEPT AWAY ×2','fact',['pb'],'"A ferry was designed, staffed and swept away by the river – twice."'),
 ('1917 · 2 DEER · 1929 · THE CALGARY ZOO','fact',['dh','chi'],'"1917, when two deer were corralled into cages"; "An animal park popped up in 1917, which became the Calgary Zoo in 1929"'),
 ('JUNE 2013 · 100+ ANIMALS MOVED · ABOUT 10 HOURS','fact',['gm','chp','cbcz'],'"160 zoo animals over a 10-hour period"; 158 animals over ten hours'),
 ('4 m · LOW-LYING AREAS · LOBI THE HIPPO','fact',['gm'],'"as high as four metres in low-lying areas"; two hippos "escaped their enclosure, giving them free rein over the entire building"; Lobi the young bull in parts of the auditorium'),
 ('ABOUT $50M DAMAGE · JUNE 2013 → NOV 28, 2013 FULLY REOPENED','fact',['cbcz','gnz'],'"$50 million in damage"; "Five months after floods ... fully reopened today" (Nov 28, 2013)'),
 ('ZOOLIGHTS · 30TH ANNIVERSARY · 1,000,000+ LIGHTS · UNTIL JAN 3, 2027','fact, 2026-27 season',['zl'],'"celebrating its 30th anniversary"; "over 1 million lights"; Nov 13, 2026 – Jan 3, 2027'),
 ('8 · THE ROAD THAT TOOK A LIFETIME','framing / fact (1952 to 2023)',['rr'],'1952 idea; final section Dec 19, 2023'),
 ('1952 · CITY FIRST ENVISIONS A BYPASS · GLENMORE RESERVOIR · dashed line: schematic','fact',['rr'],'"dates back to 1952, when the city first envisioned a bypass road located west of the Glenmore Reservoir"'),
 ('1997 · FIRST STRETCH OF STONEY TRAIL','fact',['rr'],'new roadway from TransCanada to Crowchild "opening in 1997"'),
 ('2009 · NORTHWEST + NORTHEAST · 2013 · SOUTHEAST','fact',['rr'],'NW "opened in Fall 2009"; NE "fall 2009"; SE "fall 2013"'),
 ("STILL TO BUILD: WEST + SOUTHWEST · THE SOUTHWEST ROUTE CROSSED TSUUT'INA NATION LAND",'fact',['rr','gnv','ctv'],'after 2013 the southwest (opened 2020 and 2021) and the west (final section, 2023) were still to come; "through the former Tsuut\'ina Nation lands"; Nation to transfer land'),
 ('2009 VOTE: NO · 2013 VOTE: YES','fact',['ctv','cbcv','gnv'],'CTV: "the 2009 proposal that was rejected by band members"; 644 voted yes in October 2013'),
 ('THE 2013 AGREEMENT: LAND FOR THE ROAD ⇄ NEW LAND + $275 MILLION FROM THE PROVINCE','fact',['gnv','ctv'],'"1,058 acres of land in exchange for 5,018 acres from the province and $275 million"'),
 ("2020 · TSUUT'INA TRAIL · 2021 · REST OF THE SOUTHWEST",'fact',['rr'],'opened October 1, 2020; remainder "Fall 2021"'),
 ('DEC 19, 2023 · THE LOOP CLOSES','fact',['rr','cbcr'],'"opened to traffic December 19, 2023"'),
 ('101 km · FREEWAY ALL THE WAY AROUND','fact',['rr','gnr'],'"101 km of free-flow, freeway around the city"'),
 ('HOW MANY DID YOU KNOW? 8 · small icons of the 8 stories with short titles','question',[],'neutral'),
 ('SUBSCRIBE · Follow @calgaryinsight · 💬 Comment below · More at calgaryinsight.ca','CTA',[],''),
]
assert len(C)==len(L),(len(C),len(L))
CH=[(2,'Where the Bow River goes'),(7,'The CTrain runs on wind'),(12,'The rock that came from Jasper'),(17,'Soldiers made these numbers'),(23,'How the Red Mile got its name'),(28,"Calgary's river delta"),(35,'The zoo on an island'),(43,'The road that took a lifetime')]
try: T=json.load(open('chapters.json'))
except Exception: T=None
def ts(x): x=int(x); return f'{x//60}:{x%60:02d}'
TITLE="Calgary Facts Most Locals Don't Know: 8 Surprising Stories (Vol. 1) | Calgary Insight"
desc=["The Bow River ends up in Hudson Bay, Calgary's CTrain is matched with wind power, and Big Rock near Okotoks rode a glacier from Jasper.","Plus the Signal Hill numbers, the Red Mile, the Weaselhead river delta, the Calgary Zoo's island and how the ring road was finally completed. How many did you know?","","More Calgary stories, studies and analysis: https://calgaryinsight.ca/visit/explore/?utm_source=youtube&utm_medium=social&utm_campaign=youtube_long","","Chapters","0:00 8 things most Calgarians don't know"]
for i,(ln,t) in enumerate(CH): desc.append(f"{ts(T[str(ln)]) if T else 'M:SS'} {i+1}. {t}")
desc.append(f"{ts(T['53']) if T else 'M:SS'} How many did you know?")
used=[]
for c in C:
    for k in c[2]:
        if k not in used: used.append(k)
SRCL=[]; seen=set()
for i,(ln,t) in enumerate(CH):
    end=CH[i+1][0] if i<7 else 53
    ks=[]
    for c in C[(0 if i==0 else ln):end]:
        for k in c[2]:
            if k not in seen: seen.add(k); ks.append(k)
    SRCL.append(f"{i+1}. "+'\n'.join(S[k] for k in ks))
assert seen==set(used)
desc+=["","The stories of Big Rock (Okotoks), Signal Hill, the Weaselhead and the ring road touch the lands, language and names of the Blackfoot and the Tsuut'ina Nation; sources for each are below.","","📚 Sources by chapter"]+SRCL+["","Map data © OpenStreetMap contributors · City of Calgary Open Data. Drawn scenes are illustrations.","","#CalgaryInsight"]
DESC='\n'.join(desc)
open('description.txt','w').write(DESC)
TAGS=["Calgary facts","Calgary history","things to know about Calgary","Calgary fun facts","Bow River","Hudson Bay","CTrain wind power","Big Rock Okotoks","Signal Hill Calgary","Red Mile Calgary","Weaselhead Flats","Calgary Zoo","Stoney Trail","Calgary ring road","CalgaryInsight"]
o=[]
o.append(f"""# 2026-12-19 · YTLONG · {TITLE}

Section 13 YouTube long video, volume 1 (the Dec 12 attempt was blocked before narration because source pages could not be opened; nothing was posted). YouTube only (type video, 1920x1080), never Facebook or Instagram.

## 1. Story choice (Metricool, Dec 5 – Dec 19, 2026, Facebook FBRE10 + Instagram IGRE23, ranked in code)
| Ch | Story | Original | FB + IG views |
|---|---|---|---|
| 1 | The Bow ends up in Hudson Bay | 2026-12-05 PM | 159,685 |
| 2 | The CTrain runs on the wind | 2026-12-12 PM | 23,850 |
| 3 | Big Rock came from Jasper | 2026-12-04 PM | 50,906 |
| 4 | Soldiers made the Signal Hill numbers | 2026-12-10 PM | 29,265 |
| 5 | The Red Mile | 2026-12-06 PM | 14,116 |
| 6 | Weaselhead, the river delta | 2026-12-14 PM | 8,986 |
| 7 | The zoo is on an island | 2026-12-05 FLAGSHIP | 47,946 |
| 8 | The ring road took a lifetime | 2026-12-13 FLAGSHIP | 36,090 |
All eight have audit APPROVED in log.json and none was published in an earlier volume. Skipped: Lost Capital (stopped Dec 8), time-lapse (no single fact), weather, news and events, airport and Glenbow (kept for a later volume), Paskapoo bison trap (mainly Indigenous history, better on its own with its own sources).

## 2. Promise and hook
Frame 0: map of the Bow glowing through Calgary, camera pulling out to Hudson Bay; on screen "8 THINGS MOST CALGARIANS DON'T KNOW" and "THIS RIVER ENDS UP IN HUDSON BAY"; voice at 0.3 s. Counter chip "HOW MANY DID YOU KNOW? n/8" through every chapter.

## 3. Narration (Kokoro af_heart)
""")
o+= [f"{i}. {x}" for i,x in enumerate(L)]
o.append(f"""
## 4. YouTube package
**Title ({len(TITLE)} chars):** {TITLE}

**Description:**
```
{DESC}
```
**Tags ({len(TAGS)}):** {', '.join(TAGS)}
**Thumbnail (1280x720):** night map with the Bow River glowing out to Hudson Bay, hook "IT ENDS UP WHERE?" and number badge "8 FACTS".
**Post:** provider youtube, type video, public, madeForKids false, isAiGeneratedContent false, EDUCATION.

## 5. Production bible
Lead identity Storyteller, with Data Explainer counters and stamps and Civic map work. One coherent look: navy/gold, Fira Sans, north-up maps, the same counter chip. Rebuilt at 1920x1080 from each story's own scene code (zoo and ring road from their `cut=wide` layouts; the six fun facts redrawn widescreen from their audited scenes). Nothing photoreal; every drawn plate labelled "illustration", every simplified map labelled "schematic". Map credit on every real map. Music: story bed, ducked; effects per cues.json; -14 LUFS. End: closing question, then Subscribe/Comment/site card held 3 s (film over 2:00).
Optional AI prompts (not run): one shot per chapter, 16:9, stylised 3D map or painted plate, no people's faces, no text: (1) glowing river crossing a dark relief map of the Prairies to Hudson Bay; (2) red-and-white light rail train passing white turbines at dusk; (3) split boulder on winter prairie; (4) white stone numerals on a golden hillside; (5) top-down night street filling with red dots; (6) braided river delta from above; (7) island of lights in a dark river; (8) ring road lighting stretch by stretch around a night city.

## 6. Claims table: narration and on-screen text (line numbers as in section 3)
| Line | Narration | On-screen text | Label | Sources | Where in the source |
|---|---|---|---|---|---|""")
for i,(x,c) in enumerate(zip(L,C)): o.append(f"| {i} | {x} | {c[0]} | {c[1]} | {' ; '.join(S[k] for k in c[2]) or '—'} | {c[3]} |")
o.append("\nMap geography: motion/geo/calgary_base.json (OpenStreetMap and City of Calgary Open Data). St. George's Island outline, the Bow to Hudson Bay map, the Jasper to Big Rock route, the 17 Avenue line and the 1952 dashed line are schematic and labelled so.\n")
open('../../packages/2026-12-19-YTLONG-calgary-facts-vol-1.md','w').write('\n'.join(o))
json.dump({'title':TITLE,'tags':TAGS,'urls':[S[k] for k in used]},open('post_meta.json','w'),indent=1)
print(len(DESC),len(used)); 0 and print('\n'.join(S[k] for k in used))
