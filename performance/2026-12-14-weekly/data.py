# Weekly review Dec 14, 2026: posts published Mon Dec 7 - Sun Dec 13, 2026 (Calgary time).
# Source: Metricool brand 7089421, pulled Dec 14 ~11:15 Calgary. Metricool timestamps run 6 h ahead of Calgary time.
# Facebook Reels: FBRE02 time, FBRE10 views, FBRE11 reach (always 0), FBRE13 avg watch s, FBRE07 actions, FBRE08 likes
# Instagram Reels: IGRE02 time, IGRE23 views, IGRE11 reach, IGRE24 avg watch s, IGRE28 3-s view rate, IGRE30 3-s skip %, IGRE21 shares, IGRE12 saves, IGRE07 comments
# YouTube all videos (YTVV): views/watch min/avg view duration s/likes/comments/shares IN THE PERIOD Dec 7-14 (lifetime for this week's uploads; last week's table used YTVP lifetime)

# id: (label, slot, topic type, hook formula, length s, link page, in_studio_log, ig_type)
POSTS = {
 "otd1207":   ("On This Day 1900: the fair moves to midsummer", "HISTORY", "history", "date-led", 42, "/visit/stampede/", True, "REEL"),
 "inglewood": ("Inglewood was planned for industry and a highway (flagship)", "FLAGSHIP", "growth", "hidden past", 64, "/communities/inglewood/", True, "REEL"),
 "lostcap1":  ("Lost Capital Pt 1: bigger town, still lost the capital", "ORIGINS-EXTRA", "history", "contrast headline", None, "YouTube film", False, "-"),
 "teddy":     ("Last Teddy Bear Toss at the Saddledome", "CIVIC", "news", "headline", 44, "/news/ article", True, "REEL"),
 "expo":      ("Calgary Expo started on half a floor", "PM", "places", "hidden past", 25, "/visit/stampede/", True, "REEL"),
 "otd1208":   ("On This Day 1903: mayor won without a vote", "HISTORY", "history", "date-led", 44, "/wards/", True, "REEL"),
 "lostcap2":  ("Lost Capital Pt 2: riding map a gerrymander", "ORIGINS-EXTRA", "history", "headline", None, "YouTube film", False, "REEL"),
 "glenbow":   ("Glenbow will be free. Forever.", "PM", "places", "headline", 22, "/visit/downtown/", True, "REEL"),
 "otd1209":   ("On This Day 1911: neighbourhood team vs Liverpool", "HISTORY", "history", "date-led", 49, "/communities/hillhurst/", True, "REEL"),
 "air_film":  ("Airport Origins film (YouTube)", "ORIGINS", "history", "story", 482, "/communities/", True, "-"),
 "air1":      ("Airport Pt 1: first airmail forced down on a farm", "ORIGINS", "history", "story", None, "YouTube film", True, "REEL"),
 "tower":     ("Nothing in Calgary used to be taller than this (flagship)", "FLAGSHIP", "places", "place was different", 49, "/visit/downtown/", True, "REEL"),
 "budget1":   ("Budget has a Thursday-night deadline", "CIVIC", "money and bills", "headline", 41, "/news/ article", True, "REEL"),
 "backlund":  ("Right Now: Backlund passes Nieuwendyk", "RIGHTNOW", "right-now: sport", "you / today", 21, "/visit/after-dark/", True, "REEL"),
 "tapwater":  ("Your tap water starts in the Rockies", "PM", "places", "where it comes from", 21, "/visit/river/", True, "REEL"),
 "otd1210":   ("On This Day 1913: woman beat the board chairman", "HISTORY", "history", "date-led", 44, "/communities/temple/", True, "REEL"),
 "air2":      ("Airport Pt 2: pilot landed on a merry-go-round", "ORIGINS", "history", "story", None, "YouTube film", True, "REEL"),
 "planet":    ("Remember This: art gallery was the science centre", "NOSTALGIA", "history", "nostalgia / was once", 33, "none", True, "REEL"),
 "whiplash":  ("Right Now: warm today, storm tomorrow", "RIGHTNOW", "right-now: weather", "you / today", 27, "/?view=cameras", True, "REEL"),
 "signal":    ("Giant white numbers on a hill made by soldiers", "PM", "places", "place with a twist", 24, "/communities/signal-hill/", True, "REEL"),
 "heroes":    ("Heroes of Calgary Ep 1 film (Bazalgette)", "EXTRA", "history", "story", None, "none", False, "-"),
 "otd1211":   ("On This Day 1902: getting rid of US silver dollars", "HISTORY", "history", "date-led", 49, "/city-stories/", True, "REEL"),
 "air3":      ("Airport Pt 3: named for the merry-go-round pilot", "ORIGINS", "history", "hidden past", None, "YouTube film", True, "REEL"),
 "budget2":   ("Your property tax decided by a single vote", "CIVIC", "money and bills", "you / number", 38, "/?view=citynews", True, "REEL"),
 "pipe_film": ("Bearspaw water pipe film (YouTube)", "EXTRA", "news", "question", None, "-", False, "-"),
 "train":     ("Right Now: missed the Holiday Train?", "RIGHTNOW", "right-now: event", "you / today", 24, "link in bio", True, "REEL"),
 "heroes1":   ("Heroes Pt 1: Lancaster burning, he stays", "EXTRA", "history", "story", None, "none", False, "REEL"),
 "mcmahon":   ("McMahon Stadium built in a few months", "PM", "places", "place with a twist", 22, "/communities/", True, "REEL"),
 "otd1212":   ("On This Day 1916: Calgary voted down DST", "HISTORY", "history", "date-led", 39, "-", True, "REEL"),
 "air4":      ("Airport Pt 4: longest runway in Canada", "ORIGINS", "history", "surprising number", None, "YouTube film", True, "REEL"),
 "samescore": ("Right Now: same score, opposite nights (trial)", "RIGHTNOW", "right-now: sport", "contrast headline", 26, "link in bio", True, "TRIAL_REEL"),
 "ctrain":    ("CTrain runs on the wind", "PM", "places", "place with a twist", 25, "/visit/downtown/", True, "REEL"),
 "heroes2":   ("Heroes Pt 2: the Pathfinder", "EXTRA", "history", "story", None, "none", False, "REEL"),
 "otd1213":   ("On This Day 1904: Calgary leads the North-West in building", "HISTORY", "history", "date-led", 45, "-", True, "REEL"),
 "stoney":    ("Ring road took a lifetime to close (flagship)", "FLAGSHIP", "growth", "place with a twist", 59, "-", True, "REEL"),
 "heroes3":   ("Heroes Pt 3: 4 August 1944", "EXTRA", "history", "story", None, "none", False, "REEL"),
 "birds":     ("Right Now: help count Calgary's birds", "RIGHTNOW", "right-now: wildlife", "you / today", 25, "link in bio", True, "REEL"),
 "mountroyal":("Mount Royal was once called American Hill", "PM", "places", "hidden past", 24, "/communities/upper-mount-royal/", True, "REEL"),
}

# Facebook: (metricool time, id, views, avg watch s, actions, likes)
FB = [
 ("20261207171159","otd1207",2010,8,2,15), ("20261207190854","inglewood",4934,19,10,46), ("20261207210341","teddy",1668,6,3,26),
 ("20261207223041","lostcap1",4516,11,11,44), ("20261208003052","expo",2123,7,3,13), ("20261208220258","lostcap2",1526,9,2,9),
 ("20261208233045","otd1208",730,7,1,3), ("20261209003054","glenbow",8148,8,55,233), ("20261209170921","otd1209",2312,11,1,16),
 ("20261209183144","tower",4216,13,16,72), ("20261210003049","tapwater",3847,7,7,38), ("20261210170257","otd1210",725,5,1,6),
 ("20261210200344","planet",2705,7,9,34), ("20261211003042","signal",14634,10,25,204), ("20261211150742","heroes",2806,27,14,60),
 ("20261211170915","otd1211",1382,10,2,13), ("20261212000323","heroes1",1952,17,5,23), ("20261212024519","mcmahon",4341,9,12,28),
 ("20261212160607","air4",7848,18,17,105), ("20261212170451","otd1212",2301,9,20,22), ("20261213000400","heroes2",361,5,1,1),
 ("20261213024519","ctrain",11351,9,28,128), ("20261213170848","otd1213",1476,7,1,10), ("20261213183140","stoney",13963,21,45,127),
 ("20261214000152","heroes3",384,8,1,2), ("20261214024520","mountroyal",633,8,1,6),
]

# Instagram: (metricool time, id, views, reach, avg watch s, view rate %, skip %, shares, saves, comments)
IG = [
 ("20261207173616","otd1207",216,187,4.832,26.6,73.4,0,1,1), ("20261207190943","inglewood",1568,1422,17.131,62.0,38.0,2,5,1),
 ("20261207210523","teddy",1097,971,10.175,44.6,55.4,6,2,2), ("20261208003303","expo",417,357,24.357,47.2,52.8,0,1,1),
 ("20261208220452","lostcap2",214,193,5.618,26.4,73.6,0,0,1), ("20261208233240","otd1208",145,129,5.538,27.5,72.5,0,1,1),
 ("20261209003205","glenbow",1365,1185,9.5,50.3,49.7,10,6,1), ("20261209160943","air1",537,486,10.851,45.2,54.8,3,3,2),
 ("20261209171100","otd1209",237,205,5.788,38.0,62.0,0,1,1), ("20261209183228","tower",1270,1119,15.252,54.6,45.4,2,2,2),
 ("20261209210521","budget1",189,164,5.449,39.6,60.4,0,0,1), ("20261210003209","tapwater",1287,1105,6.541,36.5,63.5,23,1,1),
 ("20261210014554","backlund",156,131,4.833,26.5,73.5,0,0,1), ("20261210160458","air2",179,156,10.189,40.1,59.9,0,0,2),
 ("20261210170443","otd1210",216,193,5.49,24.4,75.6,17,0,1), ("20261210200452","planet",168,148,5.711,32.0,68.0,0,0,1),
 ("20261211003117","signal",1814,1608,9.958,56.6,43.4,28,4,1), ("20261211014556","whiplash",1920,1584,9.243,40.4,59.6,20,2,1),
 ("20261211160741","air3",163,148,8.414,40.0,60.0,0,0,1), ("20261211171048","otd1211",155,137,4.477,23.9,76.1,0,0,1),
 ("20261211210353","budget2",1666,1378,12.926,51.5,48.5,5,2,3), ("20261212000506","heroes1",886,724,19.893,51.5,48.5,2,4,1),
 ("20261212014555","train",4800,4003,9.513,48.2,51.8,84,28,1), ("20261212024554","mcmahon",1410,1267,8.365,52.0,48.0,2,3,1),
 ("20261212160812","air4",1358,1206,15.691,54.5,45.5,6,5,1), ("20261212170705","otd1212",160,147,4.391,22.8,77.2,0,1,1),
 ("20261213000551","heroes2",148,134,4.128,19.9,80.1,0,0,1), ("20261213014556","samescore",1170,1034,9.85,52.9,47.1,1,0,1),
 ("20261213024609","ctrain",1767,1531,8.788,53.1,46.9,12,4,2), ("20261213171027","otd1213",147,136,5.136,29.6,70.4,0,0,1),
 ("20261213183317","stoney",1639,1441,21.027,60.7,39.3,1,5,4), ("20261214000402","heroes3",128,118,3.49,15.1,84.9,0,0,1),
 ("20261214014640","birds",152,130,4.165,30.1,69.9,0,0,1), ("20261214024608","mountroyal",1281,1033,8.73,61.8,38.2,7,7,1),
]

# YouTube uploads published Dec 7-13 Calgary: (metricool time, id or new label, kind, views, watch min, avg view s, likes, comments, shares)
YT = [
 ("20261207161802","zoo (deferred Short of Dec 5 flagship)","short",3,0.46,9,0,0,0),
 ("20261207210559","teddy","short",8,2.38,17,0,1,0),
 ("20261207223156","lostcap1","short",28,8.04,17,0,2,0),
 ("20261207233123","inglewood (film)","long",4,0.22,3,0,0,0),
 ("20261208160631","bow-hudson (deferred Short of Dec 5 fun fact)","short",39,4.54,6,1,0,0),
 ("20261208170632","expo","short",16,1.95,7,0,0,0),
 ("20261208200427","inglewood","short",21,7.57,21,1,0,0),
 ("20261208215556","heroes (Ep 1 'Did I Get Jimmy Out?')","long",4,10.72,160,0,0,0),
 ("20261208220536","lostcap2","short",12,1.38,6,0,3,0),
 ("20261209023100","Absent Data (UCalgary idea)","long",2,0.21,6,0,0,0),
 ("20261209153204","air_film","long",71,93.16,78,0,1,0),
 ("20261209161027","air1","short",13,3.69,17,0,1,0),
 ("20261209183209","tower","short",39,12.18,18,3,0,0),
 ("20261209233121","tower (film)","long",7,2.26,19,1,0,0),
 ("20261210041550","backlund","short",16,1.53,5,0,1,0),
 ("20261210160417","glenbow","short",4,0.58,8,0,0,0),
 ("20261210160536","air2","short",9,1.59,10,0,1,0),
 ("20261210171122","budget1","short",3,0.14,2,1,0,0),
 ("20261210200525","planet","short",25,3.15,7,1,1,0),
 ("20261211014637","whiplash","short",41,6.69,9,2,1,0),
 ("20261211150023","heroes (film)","long",46,35.55,46,0,0,0),
 ("20261211160827","air3","short",7,0.23,1,0,1,0),
 ("20261211210428","budget2","short",4,1.91,28,0,1,0),
 ("20261211220240","pipe_film","long",17,35.57,125,1,0,0),
 ("20261212014626","train","short",22,3.37,9,0,1,0),
]
# Metricool had no YouTube data for uploads after Dec 11 19:46 Calgary (Dec 12-13 Shorts and the Stoney Trail film are missing).
YT_ALL_PERIOD_VIEWS_ROWS = 88  # rows returned by YTVV for the period (all videos with views)
YT_TRAFFIC = {"SHORTS":3336,"YT_SEARCH":1108,"RELATED_VIDEO":100,"YT_CHANNEL":221,"YT_OTHER_PAGE":96,"EXT_URL":52,"NO_LINK_OTHER":30,"NOTIFICATION":11,"PLAYLIST":2,"SUBSCRIBER":657}
YT_SUBS = {"2026-12-07":17,"2026-12-13":17,"gained":0}

PREV = dict(total=370382, fb=325499, ig=44349, yt=534, median=3709, ig_skip=50.4, shares=264, saves=143, videos=37)

# Best time to post, week of Dec 14-20 (Metricool, America/Edmonton), day 1=Mon..7=Sun, values per hour 0..23
FB_BEST = {
1:[1479,1099,1002,958,1209,1661,3603,6297,9750,13034,15247,14246,14786,12605,11489,12061,12500,13011,12488,10820,9156,6029,4361,2657],
2:[1684,1201,1098,1012,1214,1668,3596,6232,9414,12324,14999,13949,14646,12497,11781,11693,12454,12232,12120,10991,9295,6412,4617,2781],
3:[1701,1202,1073,1050,1225,1850,3827,6451,10096,12813,15528,14677,15834,13094,11952,12021,12157,12035,11305,9615,8145,5668,3877,2492],
4:[1505,947,917,903,959,1481,3112,5280,8113,10490,12351,11510,11965,10010,9633,9960,9987,10284,10561,8754,7531,5265,3579,2257],
5:[1428,950,857,831,919,1378,2913,5017,8011,10439,12767,11682,12237,10676,9589,9886,9718,9683,9678,7949,6686,4721,3597,2234],
6:[1337,927,819,790,840,1097,2127,3652,5640,7044,8850,7880,7871,6516,6245,5968,6055,6001,6288,5613,4737,3727,2601,1749],
7:[1219,849,772,728,810,1004,1743,3159,5280,6266,7653,6609,6913,5590,5559,5623,5570,6237,6739,6155,5493,4322,3170,2409]}
IG_BEST = {
1:[107,75,68,70,104,149,206,205,240,236,228,241,237,249,259,256,258,254,258,282,285,262,213,146],
2:[103,87,73,75,89,150,204,239,236,225,232,245,242,232,238,261,258,276,262,280,281,260,213,155],
3:[108,95,80,67,103,170,228,240,233,227,252,278,243,255,270,274,269,276,273,271,300,265,222,158],
4:[109,74,81,78,91,159,242,261,265,247,252,272,294,285,289,293,277,266,265,275,283,286,227,183],
5:[135,103,80,81,92,119,151,222,277,282,281,279,284,293,276,297,292,296,288,300,281,279,259,208],
6:[151,98,70,53,55,83,133,177,223,233,244,240,231,247,247,228,214,241,243,249,252,237,180,132],
7:[96,73,57,63,84,153,210,241,258,235,239,259,246,244,256,240,245,276,279,269,290,246,203,148]}
YT_BEST = {
1:[1331,1045,1166,1333,1958,2866,3884,4934,6208,6550,7794,6886,7284,7706,7909,8608,9351,7715,7229,5726,4614,3644,3394,2109],
2:[1868,1516,1410,1522,2237,3124,4101,5609,6440,7091,8609,7164,7731,8363,8899,9036,10353,9202,7897,6461,5190,4141,4401,2832],
3:[2370,1830,1734,2070,2857,3687,5173,6827,7764,8659,9951,8086,9039,9570,10385,11147,12033,9943,9587,7234,5618,4857,4386,2800],
4:[2352,1897,1851,1875,2847,3758,5264,6800,8194,8871,10723,8785,9133,9682,10183,10571,11979,10004,9656,7943,6087,4789,4198,2850],
5:[2489,2390,2070,2003,2849,3654,5178,7349,8559,8939,10537,8803,9297,10208,10485,10195,10698,8930,8178,6448,5280,4115,3262,2308],
6:[1775,1504,1296,1245,1744,2206,2829,3559,4332,4209,5392,4384,5108,4808,4284,4834,5880,5187,4747,3753,2883,2202,2255,1394],
7:[1246,970,1032,1034,1400,1678,2319,2896,3827,3484,4402,3609,3542,3810,3890,4563,5648,5417,5189,4224,3280,2644,2727,1664]}
# YTVV views per video in the period (every row Metricool returned, all upload dates)
YT_ALL_VIEWS = [22,17,4,7,46,41,25,3,9,4,16,7,39,13,71,2,12,4,21,16,39,4,28,8,3,1,5,4,7,5,10,6,80,8,28,1,5,1,15,2,29,3,1,1,1,10,3,1,1,1,1,3,3,1,7,1,1,7,2,10,2,1,3,15,4,1,1,1,1,1,1,1,2,1,1,2,1,1,1,5,1,2,11,1,1,1]
