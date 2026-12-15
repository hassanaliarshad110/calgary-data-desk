# Calgary Insight Origins - Ep 6 "The Ogden Shops: how a railway shop on the prairie built a corner of Calgary"
# One entry per narration line = one scene. v = visual spec read by scene.js. claims = claims-table ids.
# part_only=True: the line is used only in the reels (a closing question), not in the film.
SLUG = 'ogden-shops'
TITLE = "The Ogden Shops: How a Railway Shop on the Prairie Built a Corner of Calgary"
CH_TITLES = {1: 'Out on the Open Prairie', 2: 'A Town Built for a Shop', 3: 'The Gun Factory', 4: 'From Shops to Headquarters'}

L = []
def line(ch, text, v, claims=(), gap=None, ai='', part_only=False):
    L.append(dict(ch=ch, text=text, v=v, claims=list(claims), gap=gap, ai=ai, part_only=part_only))

# ---------------- CHAPTER 1 · Out on the Open Prairie ----------------
line(1, "This corner of southeast Calgary started as one giant railway shop, out on the open prairie.",
     dict(kind='hook', bg='map', hook='This all started as one railway shop', hi=['one', 'railway', 'shop'], comms=['OGDEN SHOPS'], pins=['shops'], view='shopsHook'),
     ['C1', 'C2'], ai='MOVES FROM FRAME 0: night top-down map of today\'s Calgary, north up; the camera pushes in fast from the whole city onto the Ogden Shops outline in the southeast, which glows gold; hook text punches in word by word, first word on screen at frame 0. 3 s.')
line(1, "Today, it's where Canadian Pacific has its head office. So how did a repair shop on the prairie become a railway's headquarters?",
     dict(kind='citymap', pins=['downtown', 'shops'], comms=['OGDEN SHOPS', 'OGDEN'], view='wideDS', lower='A repair shop → a head office', sub='Ogden, southeast Calgary'),
     ['C3'], ai='Map glides from downtown down the Bow to the Ogden Shops outline; the outline pulses. 6 s.')
line(1, "This is Calgary Insight Origins. The Ogden Shops.",
     dict(kind='chapter'),
     [], ai='Dawn over flat prairie; the long brick shop and its tall chimney stand alone; title space in the sky. 4 s.')
line(1, "In December, nineteen eleven, the Canadian Pacific Railway and the City of Calgary agreed on a new railway facility, outside what were then the city limits.",
     dict(kind='doc', title='Canadian Pacific magazine (2013), on the Ogden Shops', quote='In December 1911, Canadian Pacific and the City of Calgary agreed that the railroading giant could develop a new facility outside of what was then city limits.', src='Canadian Pacific magazine, 2013 · reprinted by okthepk.ca'),
     ['C4'], ai='Document card; the agreement line highlighted in gold as it is read. 7 s.')
line(1, "The agreement called for locomotive and car shops, with a price tag of two million dollars.",
     dict(kind='stats', items=[['$2 MILLION', 'LOCOMOTIVE AND CAR SHOPS · 1911 AGREEMENT']], src='Canadian Pacific magazine, 2013', bg='prairie'),
     ['C5'], ai='“$2 MILLION” slams in over empty prairie at dawn. 5 s.')
line(1, "A magazine reported in nineteen thirteen that the site was about seven kilometres east of Calgary, practically on the open prairie.",
     dict(kind='citymap', pins=['downtown', 'shops'], comms=['OGDEN SHOPS'], view='wideDS', trail=['downtown', 'shops'], lower='About 7 km from Calgary', sub='“practically on the open prairie” · 1913', note='converted from 4½ miles'),
     ['C6'], ai='Map: a gold dashed line runs from downtown out to the Ogden Shops outline. 7 s.')
line(1, "Ground was broken on April first, nineteen twelve.",
     dict(kind='land', tod='dawn', stakes=True, chip='APRIL 1, 1912', lower='Ground broken', sub='April 1, 1912'),
     ['C7'], ai='Dawn: survey stakes and a first spade of earth on bare prairie. 3 s.')
line(1, "The engineering firm of Westinghouse, Church, Kerr and Company, of New York and Montreal, designed and built the whole works.",
     dict(kind='land', tod='day', steel=.35, crane=True, lower='Westinghouse, Church, Kerr & Co.', sub='of New York and Montreal · designed and built it'),
     ['C8'], ai='Steel columns of a huge shop frame rise on the prairie; a derrick crane swings a beam. 6 s.')
line(1, "In about eleven and a half months, crews put up an estimated two million kilograms of steel.",
     dict(kind='stats', items=[['11½ MONTHS', 'TO ERECT THE STEEL'], ['2 MILLION KG', 'OF STEEL (ESTIMATED)']], src='CP News, March 1996 · reprinted by okthepk.ca', bg='steel'),
     ['C9'], ai='Time-lapse: the steel frame fills in bay by bay behind the numbers. 6 s.')
line(1, "Workers lived right on the site, in bunkhouses that held thirty-two men each. The mess room could feed about four hundred men at a time.",
     dict(kind='land', tod='dusk', bunk=True, steel=.7, lower='Bunkhouses: 32 men each', sub='a mess for about 400 at a time'),
     ['C10'], ai='Dusk: rows of plain frame bunkhouses with lit windows beside the rising shop frame; smoke from the mess chimney. 7 s.')
line(1, "The locomotive erecting shop alone was more than two hundred and thirty metres long, with thirty-five bays.",
     dict(kind='land', tod='day', shops=True, long=True, lower='More than 230 m long', sub='the erecting shop · 35 bays', note='converted from 778 ft'),
     ['C11'], ai='Slow lateral dolly along a very long brick shop with tall arched windows, bay after bay. 6 s.')
line(1, "Its powerhouse chimney rose about sixty metres.",
     dict(kind='land', tod='day', shops=True, chimneyUp=True, lower='About 60 m tall', sub='the powerhouse chimney', note='converted from 200 ft'),
     ['C12'], ai='Crane up a tall concrete chimney beside the powerhouse to the sky; smoke drifts off. 4 s.')
line(1, "The new location was named after the railway's vice-president of finance and accounting, I G Ogden.",
     dict(kind='name', name='I.G. Ogden', role='CPR vice-president', sub2='finance and accounting', bg='shops', hat='top'),
     ['C13'], ai='Silhouette of an Edwardian executive in a top hat in front of the new shop (no likeness). 6 s.')
line(1, "At the time, he was the company's oldest living officer.",
     dict(kind='name', name='I.G. Ogden', role='oldest living officer', sub2='of the company at the time', bg='shops', hat='top'),
     ['C14'], ai='Hold on the silhouette; the shop chimney smokes behind. 3 s.')
line(1, "By March seventeenth, nineteen thirteen, the locomotive shop was in full operation.",
     dict(kind='land', tod='day', shops=True, loco='in', chip='MARCH 17, 1913', lower='In full operation', sub='the locomotive shop'),
     ['C15'], ai='A steam locomotive rolls slowly into the open doors of the long shop; steam billows. 5 s.')
line(1, "Calgary historian Harry Sanders has said that when it opened, there were twelve buildings, and twelve hundred men worked there.",
     dict(kind='stats', items=[['12', 'BUILDINGS'], ['1,200', 'MEN AT WORK']], src='Calgary Herald, April 26, 2011 (historian Harry Sanders) · reprinted by okthepk.ca', bg='shops'),
     ['C16'], ai='Counters roll over a shift change: a crowd of workers streams through the shop gates. 6 s.')
line(1, "Would you have taken a job way out on the prairie? Yes or no?",
     dict(kind='question', q='Would you have worked way out here?', hi=['way', 'out', 'here?'], sub='Yes or no?', bg='shops'),
     [], gap=2.0, ai='Hold on the shop at dusk on the open prairie, the question in large type. 4 s.')

# ---------------- CHAPTER 2 · A Town Built for a Shop ----------------
line(2, "On New Year's Eve, nineteen twelve, Calgary opened a streetcar line all the way out here, with free rides to the construction site.",
     dict(kind='hook', bg='streetcar', hook='A streetcar all the way out here', hi=['all', 'the', 'way'], chip='DEC. 31, 1912'),
     ['C17'], ai='MOVES FROM FRAME 0: fast push-in on a red streetcar already rolling along a lone track across snowy prairie toward a shop chimney at dusk; hook text on screen at frame 0. 3 s.')
line(2, "The Calgary Municipal Railway's Ogden line ran until nineteen fifty. Today, a Calgary Transit bus route is still called Ogden.",
     dict(kind='citymap', pins=['downtown', 'shops'], comms=['OGDEN', 'OGDEN SHOPS'], view='wideDS', trail=['downtown', 'shops'], tram=True, lower='The Ogden line', sub='streetcars until 1950 · route 24 “Ogden” today', note='line shown schematic'),
     ['C18'], ai='Map: a small streetcar icon runs along a schematic dashed line from downtown to Ogden, then turns into a bus icon. 7 s.')
line(2, "The free rides let workers scout out the new subdivisions nearby, which would soon see a boom in housing construction.",
     dict(kind='land', tod='day', houses=True, plats=True, streetcar=True, lower='Scouting the subdivisions', sub='free rides, new lots, a housing boom'),
     ['C50'], ai='A streetcar stops by surveyed lots; the first cottages rise along a new street. 6 s.')
line(2, "Right beside the entrance to the shops, the Calgary Brewing and Malting Company built a hotel in nineteen twelve: the Ogden Hotel.",
     dict(kind='land', tod='day', hotel=True, shops=True, far=True, chip='1912', lower='The Ogden Hotel', sub='built by the Calgary Brewing and Malting Co.'),
     ['C19'], ai='Crane down the front of a three-storey red-brick hotel with front verandas; the shop chimney beyond. 7 s.')
line(2, "It was three storeys of red brick, with more than sixty bedrooms.",
     dict(kind='land', tod='day', hotel=True, hotelClose=True, lower='Three storeys, red brick', sub='more than 60 bedrooms'),
     ['C20'], ai='Closer on the hotel: windows light up one by one across three floors. 4 s.')
line(2, "Around the shops, a whole community grew. A local heritage walk calls Ogden one of Calgary's earliest communities, built in nineteen twelve, far from the Calgary town limits at the time.",
     dict(kind='citymap', comms=['OGDEN', 'OGDEN SHOPS'], focus='OGDEN', view='ogdenClose', homes=True, lower='Ogden', sub='built in 1912 · “far from the Calgary town limits” (heritage walk)'),
     ['C21'], ai='Map close on the Ogden community outline: small house icons fill it street by street beside the shops. 8 s.')
line(2, "Next door, Millican was named after a lawyer and land developer, W J Millican.",
     dict(kind='name', name='W.J. Millican', role='lawyer and land developer', sub2='the “Millican” in Millican-Ogden', bg='houses', hat='bowler'),
     ['C22'], ai='Silhouette of a man in a bowler hat in front of a row of new cottages (no likeness). 5 s.')
line(2, "With its own powerhouse, water treatment plant, irrigation canal and warehouses, the railway's magazine says Ogden became a self-contained town.",
     dict(kind='land', tod='day', shops=True, far=True, houses=True, canal=True, lower='A self-contained town', sub='powerhouse · water plant · canal · warehouses'),
     ['C51'], ai='Wide: the shops, powerhouse and water tower with a canal glinting beside them, cottages in front. 7 s.')
line(2, "In the early years, the shops employed about fourteen hundred men.",
     dict(kind='stats', items=[['ABOUT 1,400', 'MEN · THE EARLY YEARS']], src='Calgary Herald, April 26, 2011 · reprinted by okthepk.ca', bg='shops'),
     ['C52'], ai='Counter rolls over a crowd of workers at the shop gates. 4 s.')
line(2, "In a brick building called the Ogden Block, Chinese owners ran a laundry, the Hong Lee Laundry, and a rooming house for Chinese immigrants.",
     dict(kind='land', tod='dusk', laundry=True, houses=True, lower='The Ogden Block', sub='the Hong Lee Laundry and a rooming house'),
     ['C23'], ai='Dusk: a two-storey brick block with a lit shop window, washing lines out back, cottages along the street. 7 s.')
line(2, "Then came the First World War. In October, nineteen fifteen, the brewery's directors donated the use of the hotel to the Alberta Red Cross.",
     dict(kind='land', tod='autumn', hotel=True, redcross=True, chip='OCT. 1915', lower='Lent to the Red Cross', sub='October 1915'),
     ['C24'], ai='Autumn: a Red Cross flag rises on the hotel flagpole; an ambulance waits at the veranda. 7 s.')
line(2, "It became a convalescent home, where hundreds of soldiers wounded in Europe recovered.",
     dict(kind='land', tod='autumn', hotel=True, redcross=True, soldiers=True, lower='A convalescent home', sub='for soldiers wounded in Europe · 1915 – 1919'),
     ['C25'], ai='Figures with crutches and slings rest on the hotel veranda in autumn sun (simple figures). 5 s.')
line(2, "Then came the Depression. One history of the shops says the staff fell to six hundred, working only ten days a month.",
     dict(kind='stats', items=[['600', 'STAFF IN THE DEPRESSION'], ['10 DAYS', 'OF WORK A MONTH']], src='Bill Benner, “History of Ogden Shops” (2011) · okthepk.ca', bg='idle'),
     ['C26'], ai='The numbers drop in over the shop at dusk with most windows dark and the chimney cold. 7 s.')
line(2, "In nineteen thirty-five, the provincial government bought the Ogden Hotel, and turned it into a hostel for single, unemployed men.",
     dict(kind='land', tod='storm', hotel=True, hostel=True, chip='1935', lower='A hostel', sub='bought by the province in 1935'),
     ['C27'], ai='Grey winter day: a line of men in caps waits at the hotel door; snow drifts. 7 s.')
line(2, "Did you know Calgary once ran a streetcar out to Ogden? Yes or no?",
     dict(kind='question', q='A streetcar out to Ogden?', hi=['Ogden?'], sub='Did you know? Yes or no?', bg='streetcar'),
     [], gap=2.0, ai='Hold on the streetcar at the end of the line, the question in large type. 4 s.')

# ---------------- CHAPTER 3 · The Gun Factory ----------------
line(3, "During the Second World War, this Calgary railway shop built naval guns.",
     dict(kind='hook', bg='gun', hook='This rail shop built naval guns', hi=['naval', 'guns'], chip='1941 – 1945'),
     ['C28'], ai='MOVES FROM FRAME 0: fast push-in on the long brick shop at dusk, doors open; a grey naval gun on a flatcar is already rolling out into the light; hook text on screen at frame 0. 3 s.')
line(3, "At the beginning of nineteen forty-one, the Ogden Shops were refitted to make weapons.",
     dict(kind='land', tod='dusk', shops=True, refit=True, chip='1941', lower='Refitted', sub='from locomotives to weapons'),
     ['C29'], ai='At the shop doors: a locomotive rolls out, gun barrels roll in under the overhead crane. 5 s.')
line(3, "The first gun was finished that November, and shipped to the dockyards in Halifax.",
     dict(kind='rail', step=1, lower='November 1941', sub='the first gun · shipped to Halifax'),
     ['C30'], ai='Schematic map of Canada: a flatcar icon carries a gun from the Calgary dot all the way east to the Halifax dot. 6 s.')
line(3, "As the pace of gun building picked up, the huge shop was refitted with up-to-date machine tools.",
     dict(kind='land', tod='night', shops=True, refit=True, sparks=True, lower='Up-to-date machine tools', sub='as gun building picked up'),
     ['C53'], ai='Night: the shop windows blaze; sparks and the glow of lathes inside. 5 s.')
line(3, "The railway turned much of its big shops over to war work. In Montreal, its Angus Shops built Valentine tanks.",
     dict(kind='rail', step=2, montreal=True, lower='Montreal: Valentine tanks', sub='Calgary: naval guns'),
     ['C31'], ai='Schematic map: the Montreal dot lights with a small tank icon; the Calgary dot with a gun icon. 6 s.')
line(3, "Ogden's job was naval guns, for Canada, Britain, and the United States.",
     dict(kind='land', tod='dusk', shops=True, gun=True, flatcar=True, lower='Naval guns', sub='for Canada, Britain and the United States'),
     ['C32'], ai='A grey naval gun on a mount is lowered onto a flatcar by the overhead crane; sparks from a welder. 5 s.')
line(3, "Veterans Affairs Canada says that by the end of the war, the Ogden Shops had produced more than three thousand guns, and one thousand six hundred and fifty gun mounts.",
     dict(kind='stats', items=[['3,000+', 'GUNS'], ['1,650', 'GUN MOUNTS']], src='Veterans Affairs Canada · 12-Pounder Naval Gun memorial', bg='guns'),
     ['C33'], ai='Counters roll over rows of gun barrels lined up on the shop floor. 8 s.')
line(3, "One of the guns it made was the twelve-pounder naval gun.",
     dict(kind='land', tod='day', gunClose=True, lower='The 12-pounder', sub='a naval gun made at Ogden'),
     ['C34'], ai='Close, slow orbit around a grey 12-pounder naval gun on its pedestal mount (stylised). 3 s.')
line(3, "Later, the Calgary Herald reported, Ogden also made one hundred and five millimetre howitzers for the United States.",
     dict(kind='stats', items=[['105 MM', 'HOWITZERS FOR THE UNITED STATES']], src='Calgary Herald, March 11, 2021 · reprinted by okthepk.ca', bg='guns'),
     ['C54'], ai='“105 MM” slams in over the shop floor. 5 s.')
line(3, "Those Ogden guns were installed on Canadian warships, and used in the Battle of the Atlantic.",
     dict(kind='sea', lower='The Battle of the Atlantic', sub='Ogden guns on Canadian warships'),
     ['C35'], ai='Grey North Atlantic at dusk: a small warship silhouette ploughs through swells, a gun on its foredeck. 5 s.')
line(3, "At the busiest point, estimates of the workforce range from about two thousand, to nearly two thousand five hundred.",
     dict(kind='stats', items=[['2,000 – 2,500', 'WORKERS AT THE PEAK (ESTIMATES)']], src='Calgary Herald (2021) · CBC News', bg='guns'),
     ['C36'], ai='The range slams in over a crowd of workers at the gates at shift change. 6 s.')
line(3, "Valour Canada calls the naval gun production one of the most significant Calgary contributions to the Canadian war effort.",
     dict(kind='doc', title='Valour Canada · Ogden Shops', quote='The naval gun production by the CPR remains one of the most significant Calgary contributions to the Canadian war effort.', src='valourcanada.ca'),
     ['C55'], ai='Document card, the sentence highlighted as it is read. 6 s.')
line(3, "When the war ended in August, nineteen forty-five, the Ogden Shops went back to maintaining locomotives.",
     dict(kind='land', tod='day', shops=True, loco='in', chip='AUG. 1945', lower='Back to locomotives', sub='August 1945'),
     ['C37'], ai='A steam locomotive rolls back into the shop doors; the gun flatcars are gone. 5 s.')
line(3, "Today, an Ogden-built twelve-pounder stands at the railway's site on Ogden Dale Road.",
     dict(kind='land', tod='day', gunClose=True, today=True, lower='An Ogden-built gun today', sub='Ogden Dale Road SE'),
     ['C38'], ai='Today: the grey gun on its pedestal on a lawn in front of modern office windows. 5 s.')
line(3, "Did you know Calgary built naval guns? Yes or no?",
     dict(kind='question', q='Calgary built naval guns?', hi=['naval', 'guns?'], sub='Did you know? Yes or no?', bg='gun'),
     [], gap=2.0, ai='Hold on the gun on the flatcar at the shop door, the question in large type. 4 s.')

# ---------------- CHAPTER 4 · From Shops to Headquarters ----------------
line(4, "The railway that built these shops now has its head office right here.",
     dict(kind='hook', bg='hq', hook='Now it\'s the railway\'s head office', hi=['head', 'office'], chip='OGDEN · TODAY'),
     ['C3', 'C39'], ai='MOVES FROM FRAME 0: fast push-in on a long low office building of old brick and glass, a locomotive sliding past on the yard tracks behind, golden hour; hook text on screen at frame 0. 3 s.')
line(4, "For decades, building and repairing the railway's locomotives and rolling stock was the order of business at Ogden.",
     dict(kind='land', tod='day', shops=True, loco='out', diesel=True, lower='For decades', sub='building and repairing locomotives and rolling stock'),
     ['C40'], ai='A diesel locomotive in maroon and grey rolls out of the shop doors. 6 s.')
line(4, "In June, two thousand one, Alstom took over running the shops.",
     dict(kind='land', tod='day', shops=True, chip='JUNE 2001', lower='A new operator', sub='Alstom runs the shops'),
     ['C41'], ai='A new sign is hoisted on the shop gate. 4 s.')
line(4, "Then, in twenty eleven, came the end of an era. Starting that August, locomotives and rail cars would no longer be overhauled and rebuilt at Ogden.",
     dict(kind='land', tod='dusk', shops=True, closing=True, chip='2011', lower='The end of an era', sub='no more overhauls at Ogden'),
     ['C42'], ai='Dusk: the long shop doors slide shut and the lights go out bay by bay. 7 s.')
line(4, "Historian Harry Sanders said that when the yard opened, twelve hundred men worked there. In twenty eleven, there were a hundred and seventy-five.",
     dict(kind='bars', items=[['1913', 1200, '1,200'], ['2011', 175, '175']], unit='WORKERS AT OGDEN', src='Calgary Herald, April 26, 2011 (historian Harry Sanders) · reprinted by okthepk.ca'),
     ['C16', 'C43'], ai='Two bars: a tall gold bar for 1913 and a short one for 2011 drop in side by side. 6 s.')
line(4, "Then, a twist. Late in twenty twelve, Canadian Pacific decided to move its headquarters out of Gulf Canada Square, downtown.",
     dict(kind='citymap', pins=['downtown', 'shops'], comms=['OGDEN SHOPS'], view='wideDS', trail=['downtown', 'shops'], lower='Out of downtown', sub='decided late in 2012'),
     ['C44'], ai='Map: a gold line runs from the downtown marker out to the Ogden Shops outline, which lights up. 7 s.')
line(4, "Its own magazine said renting office space downtown was costing more than fifteen million dollars a year.",
     dict(kind='stats', items=[['$15 MILLION+', 'A YEAR · DOWNTOWN OFFICE RENT']], src='Canadian Pacific magazine, 2013 · 3D map data © OpenStreetMap contributors', bg='city'),
     ['C45'], ai='The number slams in over a dusk downtown skyline. 5 s.')
line(4, "The former steel car shop was chosen as the location for the new building.",
     dict(kind='land', tod='day', hq=True, lower='The old steel car shop', sub='site of the new head office'),
     ['C46'], ai='Slow push-in on the long old brick car shop; the camera settles on its doors. 5 s.')
line(4, "And in twenty thirteen, more than two thousand employees moved out to Ogden.",
     dict(kind='stats', items=[['2,000+', 'EMPLOYEES MOVED TO OGDEN · 2013']], src='Canadian Pacific magazine, 2013 · Progressive Railroading (2020)', bg='hq'),
     ['C47'], ai='Counter rolls over a line of cars and people arriving at the new head office. 5 s.')
line(4, "Years later, even locomotive number twenty-nine, built in Montreal in eighteen eighty-seven, followed. All ninety-one tonnes of it were moved from downtown to Ogden.",
     dict(kind='land', tod='night', loco29=True, lower='Locomotive No. 29', sub='built 1887 · 91 tonnes · moved years later'),
     ['C48'], ai='Night: an old steam locomotive is lifted by two cranes onto a temporary track on a downtown avenue. 8 s.')
line(4, "The Ogden Hotel is still standing, too. In nineteen seventy it became Alyth Lodge, and today it's Victory Manor, transitional housing on Ogden Road.",
     dict(kind='land', tod='day', hotel=True, today=True, lower='Still standing', sub='Alyth Lodge from 1970 · Victory Manor today'),
     ['C49'], ai='Today: the same three-storey red-brick hotel with a modern sign and cars passing on Ogden Road. 7 s.')
line(4, "From a repair shop on the open prairie, to a streetcar town, to a gun factory, to a railway's head office.",
     dict(kind='timeline', events=[[1912, 'Ground broken'], [1913, 'Shops open'], [1941, 'Naval guns'], [2013, 'Head office']], from_=1905, to=2020),
     ['C7', 'C15', 'C29', 'C47'], ai='A gold timeline draws left to right; each stop lights with its picture. 7 s.')
line(4, "Next time you pass the old hotel on Ogden Road, you're right by the gates where it all began.",
     dict(kind='citymap', pins=['shops'], comms=['OGDEN', 'OGDEN SHOPS'], focus='OGDEN SHOPS', view='ogdenClose', lower='Where it all began', sub='by the old hotel on Ogden Road'),
     ['C19'], ai='Map close on Ogden: the shops outline and the community glow; a pin pulses at the shops. 5 s.')
line(4, "Which surprised you most: the prairie shop, the streetcar, or the naval guns? Drop your thoughts below.",
     dict(kind='question', q='Which surprised you most?', hi=['most?'], sub='The prairie shop, the streetcar, or the naval guns?', bg='map'),
     [], gap=2.0, ai='Hold on the glowing map of Ogden, the question in large type. 5 s.')

# part 4 closing question (reel only): answerable from the reel's own lines
line(4, "Have you ever driven past the Ogden yards? Yes or no? Drop your thoughts below.",
     dict(kind='question', q='Driven past the Ogden yards?', hi=['Ogden', 'yards?'], sub='Yes or no?', bg='hq'),
     [], gap=2.0, ai='Hold on the head office at golden hour, the question in large type. 4 s.', part_only=True)

# film ending (> 2:00): CTA + end card line
END_FILM = "For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments."
# part endings (reels of 60-75 s: no end card): a "full film" line, then the part's closing question
END_PART = {n: f"That was part {w} of four. The full film is on our YouTube channel." for n, w in [(1, 'one'), (2, 'two'), (3, 'three'), (4, 'four')]}

def chl(ch): return [i for i, l in enumerate(L) if l['ch'] == ch and not l['part_only']]
FILM_LINES = [i for i, l in enumerate(L) if not l['part_only']]
def find(prefix): return [i for i, l in enumerate(L) if l['text'].startswith(prefix)][0]
PART_LINES = {
    1: [find(p) for p in ["This corner of southeast", "A magazine reported", "Ground was broken", "In about eleven", "The locomotive erecting", "The new location was named", "By March seventeenth", "Calgary historian Harry"]],
    2: [find(p) for p in ["On New Year's Eve", "The Calgary Municipal", "Right beside the entrance", "It was three storeys", "Then came the First", "It became a convalescent", "In nineteen thirty-five"]],
    3: [find(p) for p in ["During the Second World War", "At the beginning of nineteen forty-one", "The first gun was finished", "Veterans Affairs Canada says", "One of the guns it made", "Those Ogden guns", "When the war ended", "Today, an Ogden-built"]],
    4: [find(p) for p in ["The railway that built", "Then, in twenty eleven", "Historian Harry Sanders said", "Then, a twist", "Its own magazine said", "The former steel car shop", "And in twenty thirteen", "Years later, even locomotive"]],
}
PART_Q = {n: chl(n)[-1] for n in range(1, 5)}
PART_Q[4] = find('Have you ever driven')
# the one part that also goes to Facebook (PLAYBOOK 0d rule 4): a place Calgarians know + one surprise
FACEBOOK_PART = 3
