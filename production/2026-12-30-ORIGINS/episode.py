# Calgary Insight Origins - Ep 8 "Macleod Trail"
# One entry per narration line = one scene. v = visual spec read by scene.js. claims = claims-table ids.
# part_only=True: the line is used only in the reels (a twist opener), not in the film.
SLUG = 'macleod-trail'
TITLE = "Macleod Trail: How a Freight Trail to a Fort Became a Calgary Highway"
CH_TITLES = {1: 'The Road to Fort Benton', 2: 'Stagecoach Days', 3: "The Trail's End", 4: 'Macleod Trail Today'}

L = []
def line(ch, text, v, claims=(), gap=None, ai='', part_only=False):
    L.append(dict(ch=ch, text=text, v=v, claims=list(claims), gap=gap, ai=ai, part_only=part_only))

END_COMMS = ['RAMSAY', 'INGLEWOOD']

# ---------------- CHAPTER 1 · The Road to Fort Benton ----------------
line(1, "This Calgary road was once a trail for oxen.",
     dict(kind='hook', bg='map', hook='This Calgary road was once a trail for oxen', hi=['trail', 'oxen'], mac=True, view='macHook'),
     ['C1', 'M1'], ai="MOVES FROM FRAME 0: night top-down map of today's Calgary, north up; Macleod Trail draws itself in gold from downtown to the south city limit while the camera pushes in; hook text punches in word by word, first word on screen at frame 0. 3 s.")
line(1, "Today it's Macleod Trail: six to eight lanes, running from downtown Calgary to the south of the city.",
     dict(kind='strip', tod='day', lanes=8, lower='Macleod Trail today', sub='six to eight lanes, downtown to the south'),
     ['C2'], ai='Low drone shot over a wide modern arterial road, six to eight lanes of traffic, mountains far to the west. 6 s.')
line(1, "But it's named for where it once led: a police fort, more than a hundred and fifty kilometres to the south.",
     dict(kind='route', step=1, lower='Named for a fort', sub='Fort Macleod · more than 150 km south'),
     ['C3', 'C4'], ai='Schematic map of southern Alberta: a gold line runs from Calgary south to a fort marker labelled Fort Macleod. 6 s.')
line(1, "So how did a freight trail across the open prairie become a city highway?",
     dict(kind='citymap', mac=True, south=True, view='macWide', lower='From freight trail to highway', sub='Macleod Trail, Calgary'),
     ['C30'], ai='Map glides along the gold Macleod Trail from downtown to the city limit; an arrow continues off the map to the south. 5 s.')
line(1, "This is Calgary Insight Origins. Macleod Trail.",
     dict(kind='chapter'),
     [], ai='Dawn over the prairie; a pair of wagon ruts curves away to the horizon; title space in the sky. 4 s.')
line(1, "In October eighteen seventy-four, the North West Mounted Police built their first post in what is now Alberta, on an island in the Oldman River.",
     dict(kind='trail', tod='dawn', fort=True, river=True, chip='OCTOBER 1874', lower='The first police post in Alberta', sub='an island in the Oldman River'),
     ['C5'], ai='Dawn: a small log palisade fort on a river island, smoke rising from a chimney, a flag. 7 s.')
line(1, "It was named Fort Macleod, after the officer who led them there, James Macleod.",
     dict(kind='name', name='James Macleod', role='North West Mounted Police officer', sub2='Fort Macleod was named after him', bg='fort', hat='cap'),
     ['C6'], ai='Silhouette of a mounted police officer in a pillbox cap before the fort (no likeness). 5 s.')
line(1, "The next year, eighteen seventy-five, the police built Fort Calgary, where the Bow and Elbow rivers meet.",
     dict(kind='trail', tod='day', fort=True, river=True, chip='1875', lower='Fort Calgary', sub='where the Bow and Elbow rivers meet'),
     ['C7'], ai='Day: a log fort at the meeting of two rivers, mountains far to the west. 6 s.')
line(1, "The route between the two forts became known as the Macleod Trail.",
     dict(kind='route', step=2, lower='The Macleod Trail', sub='Fort Macleod ↔ Fort Calgary'),
     ['C8'], ai='Schematic map: the gold line between Fort Macleod and Fort Calgary pulses and is labelled MACLEOD TRAIL. 5 s.')
line(1, "But that route followed part of a much older one. The City of Calgary says Indigenous groups used it for more than a thousand years, and a Blackfeet chief, Brings-Down-the-Sun, called it the Old North Trail.",
     dict(kind='trail', tod='dawn', oldtrail=True, chip='THE OLD NORTH TRAIL', lower='A much older trail', sub='used for more than a thousand years', src='Sources: City of Calgary, Eighth Street SE & the Old North Trail · Alberta Sweetgrass (2011)'),
     ['C54'], ai='Dawn: a faint, much older footpath glows under the wagon ruts and runs on to the horizon in both directions; no people shown. 9 s.')
line(1, "But the goods that travelled on it came from much farther away.",
     dict(kind='route', step=3, zoom=True, lower='Much farther away', sub='south, across the border'),
     [], ai='The schematic map zooms out south across the border into Montana. 4 s.')
line(1, "Steamboats carried freight up the Missouri River as far as they could go: Fort Benton, in Montana.",
     dict(kind='trail', tod='day', steam=True, chip='FORT BENTON, MONTANA', lower='The end of the river', sub='steamboats could go no farther'),
     ['C9'], ai='A paddle-wheel steamboat with tall twin stacks at a riverbank landing, crates being unloaded. 6 s.')
line(1, "There, the I G Baker company assembled bull trains to move goods north to Fort Whoop-Up, and then west to Fort Macleod.",
     dict(kind='route', step=4, lower='North by bull train', sub='Fort Benton → Fort Whoop-Up → Fort Macleod'),
     ['C10'], ai='Schematic map: a dashed line crawls north from Fort Benton to Fort Whoop-Up, then west to Fort Macleod. 7 s.')
line(1, "And the Macleod Trail was the last leg, north to Calgary.",
     dict(kind='route', step=5, lower='The last leg', sub='Fort Macleod → Calgary'),
     ['C11'], ai='The whole route lights up, the last leg into Calgary glowing gold. 4 s.')
line(1, "A bull train was a slow parade: wagons hitched three in a row, pulled by a team of oxen.",
     dict(kind='trail', tod='day', oxen=True, lower='A bull train', sub='wagons hitched three in a row'),
     ['C12'], ai='A team of oxen pulls three covered freight wagons in a row along prairie ruts; a bull whacker walks beside them with a whip. 6 s.')
line(1, "The Fort Macleod Gazette reports that in the trail's busiest years, trains of about a hundred and thirty oxen and thirty wagons made the trip to Calgary every summer.",
     dict(kind='stats', bg='oxen', items=[['~130', 'oxen'], ['~30', 'wagons']], chip='EVERY SUMMER', src='Fort Macleod Gazette, 2018'),
     ['C13'], ai='Counters roll up over a long bull train stretching to the horizon. 8 s.')
line(1, "They moved only about sixteen to nineteen kilometres a day.",
     dict(kind='trail', tod='dusk', oxen=True, chip='16–19 KM A DAY', lower='Slow going', sub='converted from 10 to 12 miles a day'),
     ['C14'], ai='Dusk: the bull train still crawling along the ruts, long shadows. 4 s.')
line(1, "And they ran only in summer, when there was grass for the oxen to eat.",
     dict(kind='trail', tod='day', oxen=True, grass=True, lower='Summer only', sub='the oxen needed grass'),
     ['C15'], ai='Oxen grazing beside the halted wagons in tall summer grass. 5 s.')
line(1, "Would you have walked the trail beside an ox team? Yes or no?",
     dict(kind='question', q='Would you have walked beside an ox team?', hi=['ox', 'team?'], sub='Yes or no?', bg='oxen'),
     [], gap=2.0, ai='Hold on the bull train at dusk, the question in large type. 4 s.')

# ---------------- CHAPTER 2 · Stagecoach Days ----------------
line(2, "Before the railway, this trail was the only wagon and stagecoach route between Fort Macleod and Calgary.",
     dict(kind='hook', bg='coach', hook="Calgary's only road to Fort Macleod", hi=['only', 'road']),
     ['C16'], ai='MOVES FROM FRAME 0: a stagecoach and four horses race toward the camera along prairie ruts, dust flying. 3 s.', part_only=True)
line(2, "Freight was slow. Passengers and the mail went by stagecoach.",
     dict(kind='trail', tod='day', coach=True, lower='The stagecoach', sub='passengers and the mail'),
     ['C17'], ai='A stagecoach with four horses crosses the prairie; mail bags strapped on the roof. 5 s.')
line(2, "The Alberta Register of Historic Places says the Macleod Trail was the only horse, wagon and stagecoach route linking Fort Macleod to the north, until the railway came in the eighteen eighties.",
     dict(kind='doc', title='Government of Alberta · Alberta Register of Historic Places · Macleod Trail Cultural Landscape', quote='the only horse, wagon and stagecoach route available to connect Fort Macleod with northern destinations before the availability of railroad service in Western Canada…', size=1, src='Alberta Register of Historic Places (HeRMIS), Macleod Trail Cultural Landscape, Okotoks'),
     ['C16'], ai='Document card; the line about the only stagecoach route highlighted in gold as it is read. 9 s.')
line(2, "One service, run by I G Baker, linked Fort Benton, Fort Macleod and Calgary from eighteen eighty-two.",
     dict(kind='route', step=5, coachdot=True, chip='FROM 1882', lower='A stagecoach line', sub='Fort Benton · Fort Macleod · Calgary'),
     ['C18'], ai='Schematic map: a small coach icon runs the full route from Fort Benton to Calgary. 6 s.')
line(2, "Unlike the bull trains, stagecoaches could run all year round.",
     dict(kind='trail', tod='storm', coach=True, snow=True, lower='All year round', sub='even in winter'),
     ['C19'], ai='Winter: the stagecoach pushes through falling snow on the prairie. 4 s.')
line(2, "A coach covered about forty-eight kilometres a day.",
     dict(kind='trail', tod='day', coach=True, chip='~48 KM A DAY', lower='Faster than oxen', sub='converted from about 30 miles a day'),
     ['C20'], ai='The stagecoach at speed, a mile-marker-free prairie blurring by. 4 s.')
line(2, "Even so, the trip between Fort Macleod and Calgary took two to three days.",
     dict(kind='trail', tod='dusk', coach=True, chip='2–3 DAYS', lower='Two to three days', sub='Fort Macleod to Calgary'),
     ['C21'], ai='Dusk: the coach on a long empty road, the sun going down behind the mountains. 5 s.')
line(2, "So the trail needed stopping houses, where travellers could rest and the coach could change its horses.",
     dict(kind='trail', tod='dusk', stop=True, coach=True, halted=True, lower='Stopping houses', sub='rest for travellers, fresh horses'),
     ['C22'], ai='Dusk: a log stopping house with lit windows; the coach halted outside, fresh horses being led out. 6 s.')
line(2, "The Gazette counts five of them along the route.",
     dict(kind='route', step=5, stops=5, lower='Five stopping houses', sub='positions on the map are schematic'),
     ['C23'], ai='Schematic map: five small house icons pop up along the Macleod Trail. 4 s.')
line(2, "One stood where Okotoks is today. John MacMillan opened a stopping house there in the early eighteen eighties.",
     dict(kind='name', name='John MacMillan', role='opened a stopping house', sub2='where Okotoks is today · early 1880s', bg='stop', hat='fedora'),
     ['C24'], ai='Silhouette of a frontier innkeeper in front of a log stopping house (no likeness). 6 s.')
line(2, "By eighteen eighty-four, the Okotoks post office was inside his stopping house.",
     dict(kind='trail', tod='day', stop=True, mail=True, chip='BY 1884', lower='A post office inside', sub='Okotoks, in the MacMillan stopping house'),
     ['C25'], ai='Day: the stopping house with a POST OFFICE sign and mail bags on the porch. 5 s.')
line(2, "And the fare? In eighteen eighty-four, a ticket from Calgary to Fort Macleod cost fifteen dollars.",
     dict(kind='stats', bg='coach', items=[['$15', 'Calgary to Fort Macleod, 1884']], chip='THE FARE', src='Fort Macleod Gazette, 2018'),
     ['C26'], ai='A counter rolls to fifteen dollars over the stagecoach. 6 s.')
line(2, "A trunk cost five dollars more.",
     dict(kind='stats', bg='coach', items=[['$15', 'the ticket'], ['+$5', 'a trunk']], chip='THE FARE', src='Fort Macleod Gazette, 2014'),
     ['C27'], ai='A second counter adds five dollars for a trunk. 3 s.')
line(2, "Then came the railway. The Canadian Pacific Railway reached Calgary in eighteen eighty-three.",
     dict(kind='trail', tod='day', rail=True, chip='1883', lower='The railway arrives', sub='Canadian Pacific Railway, Calgary'),
     ['C28'], ai='A steam train crosses the prairie on new rails; the old wagon ruts fade beside it. 6 s.')
line(2, "Historian Bill Dunn, quoted in the Gazette, says the last bull team left Fort Benton bound for Fort Macleod in eighteen eighty-five.",
     dict(kind='trail', tod='dusk', oxen=True, last=True, chip='1885', lower='The last bull team', sub='Fort Benton to Fort Macleod'),
     ['C29'], ai='Dusk: a single bull train walks away into the sunset and fades out. 6 s.')
line(2, "And after a railway was built through Okotoks in eighteen ninety-two, the old trail largely fell out of use.",
     dict(kind='trail', tod='day', rail=True, fade=True, chip='1892', lower='The trail falls quiet', sub='a railway through Okotoks'),
     ['C31'], ai='A train passes; grass grows back over the empty wagon ruts. 6 s.')
line(2, "As Dunn put it: The thing that many people rejoiced in, which was the railway, was the thing that put the Macleod Trail out of business.",
     dict(kind='doc', title='Fort Macleod Gazette · “Old Macleod Trail is historic route” (2018)', quote='The thing that many people rejoiced in, which was the railway, was the thing that put the Macleod Trail out of business.', src='Historian Bill Dunn, quoted in the Fort Macleod Gazette, May 18, 2018'),
     ['C32'], ai='Quote card; the words highlighted in gold as they are read. 8 s.')
line(2, "Stagecoach or train: which would you have taken?",
     dict(kind='question', q='Stagecoach or train: which would you take?', hi=['stagecoach', 'train:'], sub='One word 👇', bg='coach'),
     [], gap=2.0, ai='Hold on the halted stagecoach, the question in large type. 4 s.')

# ---------------- CHAPTER 3 · The Trail's End ----------------
line(3, "Part of the first Macleod Trail in Calgary has another name today: Spiller Road.",
     dict(kind='hook', bg='sign', hook='Part of the old trail, renamed', hi=['renamed']),
     ['C38', 'C39'], ai='MOVES FROM FRAME 0: push-in on a green street sign that flips from MACLEOD TRAIL to ORR STREET to SPILLER ROAD. 3 s.', part_only=True)
line(3, "So where did the old trail end?",
     dict(kind='citymap', comms=END_COMMS, view='macEnd', lower="The trail's end", sub="Ramsay and Inglewood, today's communities"),
     ['C33', 'M2'], ai="Map: today's Ramsay and Inglewood outlines glow gold beside downtown. 3 s.")
line(3, "Alberta Sweetgrass reports that the first settler in Ramsay and Inglewood was a Métis man, Antonie Godin, who lived at the end of the trail.",
     dict(kind='name', name='Antonie Godin', role='Métis settler', sub2='lived at the end of the trail', bg='homestead', hat='wide', src='Sources: Alberta Sweetgrass (2011) · City of Calgary, Eighth Street SE & the Old North Trail'),
     ['C33'], ai='Silhouette of a settler in a wide-brimmed hat beside a log cabin at the end of the ruts (no likeness). 8 s.')
line(3, "He homesteaded there in eighteen seventy-six.",
     dict(kind='trail', tod='dawn', cabin=True, chip='1876', lower='A homestead', sub="at the trail's end", src='Sources: Alberta Sweetgrass (2011) · City of Calgary, Eighth Street SE & the Old North Trail'),
     ['C34'], ai='Dawn: a small log cabin where the wagon ruts end, smoke from the chimney. 3 s.')
line(3, "In eighteen eighty, the land was sold to Louis and Angelique Roselle.",
     dict(kind='trail', tod='day', cabin=True, chip='1880', lower='Sold', sub='to Louis and Angelique Roselle'),
     ['C35'], ai='Day: the same cabin; a SOLD tag flips onto the fence post. 4 s.')
line(3, "Then, in eighteen eighty-three, with the railway arriving, it was sold for ten thousand dollars to an agent for Wesley Orr.",
     dict(kind='stats', bg='cabin', items=[['$10,000', 'sold to an agent for Wesley Orr, 1883']], chip='1883', src='City of Calgary, Eighth Street SE & the Old North Trail'),
     ['C36'], ai='A counter rolls to ten thousand dollars over the cabin and the new railway behind it. 7 s.')
line(3, "In eighteen eighty-seven, Wesley Orr named his part of the Macleod Trail Orr Street.",
     dict(kind='trail', tod='day', signs=['MACLEOD TRAIL', 'ORR STREET'], chip='1887', lower='Orr Street', sub='a new name for his part of the trail'),
     ['C37'], ai='A wooden street sign flips from MACLEOD TRAIL to ORR STREET. 5 s.')
line(3, "In nineteen sixty-seven, it was named again: Spiller Road, after Edward Vincent Spiller.",
     dict(kind='trail', tod='day', signs=['ORR STREET', 'SPILLER ROAD'], modern=True, chip='1967', lower='Spiller Road', sub='after Edward Vincent Spiller'),
     ['C38'], ai='A green modern street sign flips from ORR STREET to SPILLER ROAD. 5 s.')
line(3, "And the trail's northern section was renamed Eighth Street, to match the city's grid.",
     dict(kind='trail', tod='day', signs=['SPILLER ROAD', '8 STREET SE'], modern=True, lower='Eighth Street', sub="to match the city's grid"),
     ['C40'], ai='A second sign flips to 8 STREET SE. 5 s.')
line(3, "So today's Macleod Trail isn't the exact line of the old trail. Before nineteen sixty-seven, it followed what is now Spiller Road.",
     dict(kind='citymap', mac=True, comms=END_COMMS, view='macEnd', spiller=True, lower='The route before 1967', sub="today's Spiller Road"),
     ['C39', 'M2'], ai="Map: the gold Macleod Trail beside the glowing Ramsay outline; a label marks Spiller Road as the original alignment. 7 s.")
line(3, "The old trail did get remembered, though.",
     dict(kind='trail', tod='dusk', marker=True, lower='Remembering the trail', sub='Fort Macleod to Calgary'),
     [], ai='Dusk: a wagon wheel mounted on a stone base beside the prairie ruts. 3 s.')
line(3, "Guy Weadick, a founder of the Calgary Stampede, planted the idea of marking the old trail.",
     dict(kind='name', name='Guy Weadick', role='a founder of the Calgary Stampede', sub2='planted the idea of trail markers', bg='marker', hat='cowboy'),
     ['C41'], ai='Silhouette of a man in a cowboy hat beside a trail marker (no likeness). 5 s.')
line(3, "By twenty twenty-three, twenty-one wagon-wheel markers stood along the old route, from Fort Macleod to Calgary.",
     dict(kind='route', step=5, wheels=21, lower='Twenty-one markers', sub='positions on the map are schematic'),
     ['C42'], ai='Schematic map: twenty-one small wagon-wheel icons pop up one by one along the route. 6 s.')
line(3, "The last one went up in Calgary in July twenty twenty-three, in Ramsay, near the MacDonald Bridge, close to where the trail once ended.",
     dict(kind='trail', tod='day', marker=True, bridge=True, chip='JULY 2023', lower='The last marker', sub='Ramsay, near the MacDonald Bridge'),
     ['C43'], ai='Day: the wagon-wheel marker on its base, a river bridge and the downtown skyline behind. 7 s.')
line(3, "Have you seen the wagon wheel in Ramsay? Yes or no?",
     dict(kind='question', q='Have you seen the wagon wheel in Ramsay?', hi=['wagon', 'wheel'], sub='Yes or no?', bg='marker'),
     [], gap=2.0, ai='Hold on the marker, the question in large type. 4 s.')

# ---------------- CHAPTER 4 · Macleod Trail Today ----------------
line(4, "On this Calgary road, drivers briefly cross over to the left side.",
     dict(kind='hook', bg='ddi', hook='Here, drivers cross to the left side', hi=['left', 'side']),
     ['C50'], ai='MOVES FROM FRAME 0: top-down drone over an interchange; two streams of cars cross over to the left side of the road on a bridge. 3 s.', part_only=True)
line(4, "From nineteen forty-nine to nineteen fifty-eight, the Chinook Drive-In stood on Macleod Trail, less than a kilometre south of what were then the city limits.",
     dict(kind='strip', tod='night', era='1950', drivein=True, chip='1949–1958', lower='The Chinook Drive-In', sub='just south of the then city limits'),
     ['C44'], ai='Night: a drive-in movie screen glowing beside the road, rows of 1950s cars facing it. 7 s.')
line(4, "On August sixteenth, nineteen sixty, the first section of Chinook Centre opened on the site of that drive-in and a neighbouring one.",
     dict(kind='strip', tod='day', era='1960', mall=True, chip='AUG. 16, 1960', lower='Chinook Centre', sub='on the site of the drive-ins'),
     ['C45'], ai='Day: a long low 1960s shopping centre with a big parking lot beside the road. 7 s.')
line(4, "Downtown, Macleod Trail begins as a one-way street for northbound traffic, passing City Hall, Olympic Plaza and the Stampede grounds.",
     dict(kind='citymap', mac=True, view='macDown', pins=['cityhall', 'stampede'], oneway=True, lower='Downtown', sub='one way, northbound'),
     ['C46'], ai='Map close-up of downtown: arrows run north along Macleod Trail past pins for City Hall, Olympic Plaza and the Stampede grounds. 8 s.')
line(4, "In all, it runs about twenty-eight kilometres, as part of Highway Two A, until it merges into Highway Two.",
     dict(kind='citymap', mac=True, south=True, view='macWide', shield=True, lower='About 28 km', sub='part of Highway 2A, merging into Highway 2'),
     ['C47'], ai='Map: the gold line runs south across the whole city to the edge, where a highway shield 2A becomes 2. 7 s.')
line(4, "And in twenty seventeen, it got something new to Canada.",
     dict(kind='strip', tod='day', lanes=8, lower='Something new', sub='2017'),
     [], ai='Modern Macleod Trail at speed, traffic flowing. 3 s.')
line(4, "On August thirteenth, twenty seventeen, Canada's first diverging diamond interchange opened at Macleod Trail and a hundred and sixty-second Avenue.",
     dict(kind='ddi', chip='AUG. 13, 2017', lower="Canada's first", sub='diverging diamond interchange · Macleod Trail & 162 Avenue'),
     ['C48', 'C49'], ai='Top-down animated diagram of the interchange, the diamond shape drawing itself. 8 s.')
line(4, "On it, two directions of traffic temporarily cross to the left side of the road.",
     dict(kind='ddi', cross=True, lower='Cross to the left', sub='two directions of traffic'),
     ['C50'], ai='The two streams of cars cross over to the left side on the bridge, then cross back. 5 s.')
line(4, "That lets left turns happen without crossing oncoming traffic.",
     dict(kind='ddi', cross=True, turn=True, lower='Left turns, no crossing', sub='turning cars never cut across oncoming traffic'),
     ['C51'], ai='A turning car peels off left without crossing the oncoming lanes. 4 s.')
line(4, "The City says that in its first five years, injury collisions there fell by seventy-five per cent, and total collisions by thirty-eight per cent.",
     dict(kind='stats', bg='ddi', items=[['−75%', 'injury collisions'], ['−38%', 'total collisions']], chip='FIRST FIVE YEARS', src='City of Calgary newsroom, June 14, 2023'),
     ['C52'], ai='Two counters drop over the interchange: minus seventy-five and minus thirty-eight per cent. 8 s.')
line(4, "So the next time you drive Macleod Trail, remember where it was headed.",
     dict(kind='citymap', mac=True, south=True, view='macWide', lower='Remember where it was headed', sub='to Fort Macleod'),
     [], ai='Map: the gold line pulses and the arrow points south off the map. 4 s.')
line(4, "It was once a freight trail to a fort, walked by oxen and crossed by stagecoaches, and its first Calgary stretch was renamed twice.",
     dict(kind='trail', tod='dusk', oxen=True, coach=True, lower='Oxen, stagecoaches, new names', sub='the story of Macleod Trail'),
     ['C53'], ai='Dusk: the bull train and the stagecoach pass each other on the old trail. 7 s.')
line(4, "And part of that old trail is still here, under another name: Spiller Road.",
     dict(kind='trail', tod='dusk', signs=['SPILLER ROAD'], modern=True, lower='Still here', sub='Spiller Road'),
     ['C39'], ai='Dusk: the green SPILLER ROAD sign under a streetlight. 4 s.')
line(4, "Have you driven the crossover on Macleod Trail? Yes or no?",
     dict(kind='question', q='Have you driven the crossover on Macleod Trail?', hi=['crossover'], sub='Yes or no?', bg='ddi'),
     [], gap=2.0, part_only=True, ai='Hold on the interchange diagram, the question in large type. 4 s.')
line(4, "Which surprised you most: the oxen, the stagecoach, or the road's old name?",
     dict(kind='question', q='Oxen, stagecoach or the old name?', hi=['oxen,', 'stagecoach'], sub='Which surprised you most?', bg='oxen'),
     [], gap=1.3, ai='Hold on the old trail at dusk, the question in large type. 4 s.')

END_FILM = "For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments."
END_PART = {n: f"That was part {w} of four. The full film is on our YouTube channel." for n, w in [(1, 'one'), (2, 'two'), (3, 'three'), (4, 'four')]}

FILM_LINES = [i for i, l in enumerate(L) if not l['part_only']]
def find(prefix, part=False):
    r = [i for i, l in enumerate(L) if l['text'].startswith(prefix) and l['part_only'] == part]
    assert len(r) == 1, prefix
    return r[0]
PART_LINES = {
    1: [find(p) for p in ["This Calgary road was once", "Today it's Macleod Trail", "But it's named for", "Steamboats carried", "There, the I G Baker", "A bull train was", "The Fort Macleod Gazette reports", "They moved only", "And they ran only"]],
    2: [find("Before the railway, this trail", True)] + [find(p) for p in ["Freight was slow", "Unlike the bull trains", "A coach covered", "Even so, the trip", "So the trail needed", "And the fare?", "A trunk cost", "Then came the railway", "And after a railway"]],
    3: [find("Part of the first Macleod Trail in Calgary", True)] + [find(p) for p in ["So where did the old trail", "In eighteen eighty-seven", "In nineteen sixty-seven", "And the trail's northern", "So today's Macleod Trail", "Guy Weadick", "The last one went up"]],
    4: [find("On this Calgary road", True)] + [find(p) for p in ["And in twenty seventeen", "On August thirteenth", "On it, two directions", "That lets left turns", "The City says that", "So the next time you drive", "It was once a freight trail"]],
}
PART_Q = {1: find('Would you have walked'), 2: find('Stagecoach or train'), 3: find('Have you seen the wagon'), 4: find('Have you driven the crossover', True)}
FACEBOOK_PART = 1
