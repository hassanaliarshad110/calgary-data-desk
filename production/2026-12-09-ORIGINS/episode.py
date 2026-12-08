# Calgary Insight Origins - "From a Grass Field to YYC: The Origins of Calgary's Airport"
# One entry per narration line = one scene. v = visual spec read by scene.js. claims = claims-table ids.
# part_only=True: the line is used only in the reels (a twist-first hook), not in the film.
SLUG = 'calgary-airport'
TITLE = "From a Grass Field to YYC: The Origins of Calgary's Airport"
CH_TITLES = {1: 'A Hut and a Grass Strip', 2: 'The Merry-Go-Round', 3: 'McCall Field', 4: 'Becoming YYC'}

L = []
def line(ch, text, v, claims=(), gap=None, ai='', part_only=False):
    L.append(dict(ch=ch, text=text, v=v, claims=list(claims), gap=gap, ai=ai, part_only=part_only))

# ---------------- CHAPTER 1 · A Hut and a Grass Strip ----------------
line(1, "Calgary's first airport was out here, in Bowness. A grass strip, and a hut.",
     dict(kind='hook', bg='map', hook="Calgary's first airport was out here", hi=['out', 'here'], comms=['BOWNESS'], pins=['bowness'], view='cityHook'),
     ['C1', 'C2'], ai='Night top-down map of today\'s Calgary, streets faint; the Bowness outline in the far northwest glows gold as the camera pushes in fast. 3 s.')
line(1, "Today, the airport is way over here, in the northeast. So how did it get from there to here?",
     dict(kind='citymap', pins=['bowness', 'airport'], comms=['BOWNESS', 'CALGARY INTERNATIONAL AIRPORT'], view='wideBA', trail=['bowness', 'airport'], lower='From there to here', sub='Bowness → today\'s airport'),
     ['C3'], ai='Map glides from the Bowness outline across the city to the airport outline in the northeast; a gold dashed line draws between them. 5 s.')
line(1, "This is Calgary Insight Origins. From a grass field to YYC.",
     dict(kind='chapter'),
     [], ai='Wide painted prairie at dawn, a grass strip and a small hut, a biplane parked; title space in the sky. 4 s.')
line(1, "In nineteen fourteen, Calgary's first airport opened in Bowness, about ten kilometres northwest of downtown.",
     dict(kind='land', tod='dawn', strip=True, hut=True, sock=True, chip='1914', lower="Calgary's first airport", sub='Bowness · about 10 km northwest of downtown'),
     ['C1', 'C2'], ai='Dawn over open prairie at the edge of the Bow valley; a mown grass strip, a small wooden hut, a windsock lifting in the breeze; slow push. 5 s.')
line(1, "The airport says it was a small grass strip, with a hut that served as both the hangar and the terminal.",
     dict(kind='land', tod='day', strip=True, hut=True, hutClose=True, sock=True, lower='One hut', sub='the hangar and the terminal'),
     ['C4'], ai='Closer on the hut beside the grass strip: one door, one window, a hand-painted sign; grass combed by wind. 6 s.')
line(1, "In the summer of nineteen eighteen, an American pilot named Katherine Stinson was flying demonstrations at the Calgary Industrial Exhibition.",
     dict(kind='name', name='Katherine Stinson', role='American pilot', sub2='Calgary Industrial Exhibition, 1918', bg='fair', hat='cap'),
     ['C5'], ai='Silhouette of a pilot in a leather flying cap and goggles in front of fair tents and bunting (no likeness). 7 s.')
line(1, "She was the fourth woman in the United States to earn a pilot's licence.",
     dict(kind='stats', items=[['4TH', 'WOMAN IN THE U.S. TO EARN A PILOT\'S LICENCE']], src='Vintage Wings of Canada · “You\'ve Got Mail”', bg='fair'),
     ['C6'], ai='“4TH” slams in over the fairground at dusk. 4 s.')
line(1, "Her plane was a one-of-a-kind Curtiss biplane, built for her in nineteen seventeen.",
     dict(kind='land', tod='day', fair=True, plane='park', lower='The “Curtiss Special”', sub='built for her in 1917'),
     ['C7'], ai='A single biplane parked on the fair infield, propeller turning slowly, crowds behind a rope. 5 s.')
line(1, "Months earlier, in the same plane, she had flown non-stop from San Diego to San Francisco, nearly a thousand kilometres.",
     dict(kind='stats', items=[['NEARLY 1,000 KM', 'SAN DIEGO → SAN FRANCISCO · NON-STOP · DEC. 1917']], src='Vintage Wings of Canada · converted: 610 mi × 1.609 = 982 km', bg='sky'),
     ['C50'], ai='A biplane crosses a long Pacific coastline on a map; a counter rolls up. 6 s.')
line(1, "On July ninth, nineteen eighteen, she took off for Edmonton, with a mailbag holding a reported two hundred and fifty-nine letters.",
     dict(kind='stats', items=[['JULY 9, 1918', 'CALGARY → EDMONTON'], ['259', 'LETTERS (REPORTED)']], src='Vintage Wings of Canada · WestJet (2018)', bg='fair'),
     ['C8', 'C9'], ai='Date and a counter slam in over a canvas mailbag on the wing. 7 s.')
line(1, "Shortly after take-off, trouble forced her down on a farm.",
     dict(kind='land', tod='day', plane='forced', farm=True, lower='Forced down', sub='on a farm, shortly after take-off'),
     ['C10'], ai='The biplane sputters low over fields and bumps down beside a farmhouse and a fence line. 4 s.')
line(1, "That farm now borders the north edge of Calgary International Airport.",
     dict(kind='citymap', pins=['airport', 'farm'], comms=['CALGARY INTERNATIONAL AIRPORT'], view='farm', lower='Right next door', sub='the farm borders today\'s airport'),
     ['C11'], ai='Map dives onto the airport outline; a pin drops just off its north edge, labelled approximate. 5 s.')
line(1, "She went back to Calgary, took off again, and followed the railway tracks north.",
     dict(kind='flight', step=1, lower='Back to Calgary', sub='then north along the railway'),
     ['C12'], ai='Schematic Alberta map: a plane icon returns to the Calgary dot, then sets off north along a drawn railway line. 5 s.')
line(1, "Along the way, telegraph operators tapped out messages to the next railway station, so her progress was reported along the line.",
     dict(kind='flight', step=1, telegraph=True, lower='Telegraph ahead', sub='station to station along the line'),
     ['C51'], ai='Schematic map: small dots along the railway flash one after another ahead of the plane icon. 6 s.')
line(1, "She landed in Edmonton just after eight in the evening, to a cheering crowd.",
     dict(kind='flight', step=2, lower='Edmonton', sub='just after 8 p.m.'),
     ['C13'], ai='The plane icon reaches the Edmonton dot; a burst of light and cheering. 5 s.')
line(1, "It was the first time mail had been carried by air in western Canada.",
     dict(kind='doc', title='WestJet news release (July 9, 2018), centenary of the flight', quote='It was the first time in the West and the second time in all of Canada that mail had been transported by air.', src='westjet.mediaroom.com · also Vintage Wings of Canada'),
     ['C14'], ai='Document card; the line highlighted in gold as it is read. 5 s.')
line(1, "Would you have flown with her? Yes or no?",
     dict(kind='question', q='Would you have flown with her?', hi=['flown'], sub='Yes or no?', bg='flight'),
     [], gap=2.0, ai='Hold on the Alberta flight map, the question in large type. 4 s.')

# part 1 opener (reel only): the twist first
line(1, "In nineteen eighteen, western Canada's first airmail flight was forced down on a farm. That farm now borders Calgary's airport.",
     dict(kind='hook', bg='forced', hook="Forced down next to today's airport", hi=['next', 'airport'], chip='1918'),
     ['C10', 'C11', 'C14'], ai='A biplane sputters low and bumps down in a farm field; a modern runway edge glints beyond the fence. 4 s.', part_only=True)

# ---------------- CHAPTER 2 · The Merry-Go-Round ----------------
line(2, "In nineteen nineteen, a Calgary pilot landed his plane on top of a merry-go-round.",
     dict(kind='hook', bg='carousel', hook='He landed on a merry-go-round', hi=['merry-go-round'], chip='1919'),
     ['C15'], ai='Fast push-in on a fairground carousel; a biplane sits on its roof, the canopy dented. 3 s.')
line(2, "His name was Fred McCall. His family moved to Calgary in nineteen oh six.",
     dict(kind='name', name='Fred McCall', role='Calgary pilot', sub2='in Calgary from 1906', bg='land', hat='cap'),
     ['C16'], ai='Silhouette of a young pilot in a flying cap on a prairie ridge (no likeness). 5 s.')
line(2, "In the First World War, he became a flying ace. Glenbow credits him with shooting down thirty-seven enemy aircraft.",
     dict(kind='stats', items=[['37', 'ENEMY AIRCRAFT · FIRST WORLD WAR']], src='Glenbow · Fred McCall', bg='sky'),
     ['C17'], ai='A counter rolls to 37 over a cloudy sky with a distant biplane. 7 s.')
line(2, "He was awarded the Distinguished Service Order, the Military Cross and bar, and the Distinguished Flying Cross.",
     dict(kind='doc', title="Canada's Aviation Hall of Fame · Fred Robert Gordon McCall", quote='Fred Robert Gordon McCall, D.S.O., M.C.*, D.F.C.', src='cahf.ca · Awards: DSO, MC* (with bar), DFC'),
     ['C18'], ai='Document card with three medal ribbons; the post-nominals highlighted. 6 s.')
line(2, "Back home, he set up his own flying company at Calgary. With fellow pilots, including Wop May, he flew freight and passengers across the prairies, and barnstormed the fairs.",
     dict(kind='land', tod='day', fair=True, plane='fly', lower='Barnstorming', sub='with Wop May and others'),
     ['C19'], ai='A biplane loops over fair tents and a crowd on open prairie. 6 s.')
line(2, "In the summer of nineteen nineteen, he opened the Calgary Exhibition by landing his plane on the infield, with a brigadier general as his passenger.",
     dict(kind='land', tod='day', fair=True, plane='land', crowd=True, lower='Opening the Exhibition', sub='landing on the infield'),
     ['C52'], ai='A biplane glides in and rolls to a stop on the infield in front of a packed grandstand. 6 s.')
line(2, "On July fifth, nineteen nineteen, at the Calgary Exhibition, he took the exhibition manager's two sons up for a flight.",
     dict(kind='land', tod='day', fair=True, carousel=True, plane='takeoff', chip='JULY 5, 1919', lower='Two young passengers', sub="the exhibition manager's sons"),
     ['C20'], ai='The biplane lifts off the infield past the grandstand, two small heads in the front cockpit. 7 s.')
line(2, "Then, above the busy grounds, the plane stalled.",
     dict(kind='land', tod='day', fair=True, carousel=True, plane='stall', crowd=True, lower='Stalled', sub='above the busy grounds'),
     ['C21'], ai='Low angle: the biplane noses up and loses speed over a packed midway; the engine coughs. 3 s.')
line(2, "He could come down on the crowded midway, or on top of the merry-go-round. He chose the merry-go-round.",
     dict(kind='land', tod='day', fair=True, carousel=True, plane='carousel', crowd=True, lower='He chose the merry-go-round'),
     ['C22'], ai='The biplane drops onto the carousel roof and stops, tail in the air; the crowd scatters back. 6 s.')
line(2, "Nobody was hurt.",
     dict(kind='land', tod='day', fair=True, carousel=True, plane='onroof', crowd=True, lower='Nobody was hurt'),
     ['C23'], ai='Hold on the plane perched on the carousel; people gather and point. 2 s.')
line(2, "According to Glenbow, McCall covered the plane and charged the curious twenty-five cents to come inside and see it.",
     dict(kind='stats', items=[['25¢', 'TO SEE THE PLANE ON THE MERRY-GO-ROUND']], src='Glenbow · Fred McCall', bg='carousel'),
     ['C24'], ai='“25¢” slams in over the shrouded carousel; a queue forms. 6 s.')
line(2, "The plane was a Curtiss Jenny. A full-size replica, built by his son, is on display at The Hangar Flight Museum in Calgary.",
     dict(kind='land', tod='day', plane='park', hangar=1, lower='A full-size replica', sub='The Hangar Flight Museum, Calgary'),
     ['C25'], ai='A biplane under hangar lights, a museum rope in front. 7 s.')
line(2, "He also once flew a load of nitroglycerin from Shelby, Montana, to Calgary.",
     dict(kind='land', tod='dusk', plane='fly', cargo=True, lower='Nitroglycerin', sub='Shelby, Montana → Calgary'),
     ['C26'], ai='Dusk: a biplane flies very steadily over the prairie, crates lashed in the cockpit. 5 s.')
line(2, "Meanwhile, the airport moved more than once. By nineteen twenty-nine, Calgary's municipal airport was in Renfrew, much closer to downtown.",
     dict(kind='citymap', pins=['bowness', 'renfrew'], comms=['BOWNESS', 'RENFREW'], view='BR', trail=['bowness', 'renfrew'], lower='Renfrew', sub='the municipal airport · by 1929'),
     ['C27'], ai='Map: from the Bowness outline the gold line jumps to the Renfrew outline next to downtown, which lights up. 7 s.')
line(2, "A local airline, Renfrew Air, flew from the Rutledge Hangar there. It folded in nineteen thirty-one, in the Depression.",
     dict(kind='land', tod='dusk', hangar=1, rutledge=True, chip='1931', lower='The Rutledge Hangar', sub='Renfrew Air folded in 1931'),
     ['C28'], ai='Dusk: a lone wooden hangar with a curved roof on a dirt field, doors closing. 7 s.')
line(2, "The airport says some of those hangars are still standing, and are used in the neighbourhood to this day. The Rutledge Hangar is a provincial historic site.",
     dict(kind='citymap', pins=['renfrew'], comms=['RENFREW'], focus='RENFREW', lower='Still standing', sub='in Renfrew, today'),
     ['C29', 'C53'], ai='Map close on Renfrew; a hangar icon pulses on the community outline. 6 s.')
line(2, "Midway or merry-go-round: which would you have picked?",
     dict(kind='question', q='Midway or merry-go-round?', hi=['merry-go-round?'], sub='Which would you have picked?', bg='carousel'),
     [], gap=2.0, ai='Hold on the plane on the carousel, the question in large type. 4 s.')

# ---------------- CHAPTER 3 · McCall Field ----------------
line(3, "In nineteen thirty-eight, Calgary's airport moved out here. It became McCall Field, after Fred McCall, the pilot who once landed on a merry-go-round.",
     dict(kind='hook', bg='map', hook='Named after the merry-go-round pilot', hi=['merry-go-round'], comms=['CALGARY INTERNATIONAL AIRPORT'], pins=['airport'], view='airportHook', chip='1938'),
     ['C30', 'C31', 'C15'], ai='Night map; the northeast airport outline glows gold as the camera pushes in fast. 3 s.')
line(3, "That year, the city bought land even further north, and agreed with Trans-Canada Air Lines to build a hangar there.",
     dict(kind='citymap', pins=['renfrew', 'airport'], comms=['RENFREW', 'CALGARY INTERNATIONAL AIRPORT'], view='RA', trail=['renfrew', 'airport'], lower='Further north', sub='land bought in 1938'),
     ['C32'], ai='Map: the line jumps from Renfrew north-east to the airport outline. 6 s.')
line(3, "The airport says the name honoured Captain Fred McCall, a First World War flying ace.",
     dict(kind='land', tod='day', strip=True, sign='McCALL FIELD', hangar=2, plane='park', lower='McCall Field', sub='in honour of Captain Fred McCall'),
     ['C31'], ai='A painted sign MCCALL FIELD at the gate of a prairie airfield with two hangars. 5 s.')
line(3, "Then came the Second World War. In nineteen forty, the federal Department of Transport took over the airport, to serve the war effort.",
     dict(kind='land', tod='dusk', hangar=3, planes=3, chip='1940', lower='Taken over', sub='to serve the war effort'),
     ['C33'], ai='Dusk: rows of training aircraft in front of big hangars; floodlights come on. 7 s.')
line(3, "The airport grew to four runways and five hangars.",
     dict(kind='runway', count=4, hangars=5, lower='4 runways · 5 hangars'),
     ['C34'], ai='Top-down schematic: four runways draw in, five hangar blocks drop beside them. 4 s.')
line(3, "A drill hall for the British Commonwealth Air Training Plan was built at McCall Field in nineteen forty. It housed Number thirty-seven Service Flying Training School.",
     dict(kind='land', tod='day', hangar=3, drill=True, planes=4, lower='A drill hall, built 1940', sub='home of No. 37 Service Flying Training School'),
     ['C35'], ai='A long drill hall beside the hangars; trainee aircraft taxi in a line. 8 s.')
line(3, "Across the country, more than one hundred and thirty-one thousand air crew trained in the plan.",
     dict(kind='stats', items=[['131,000+', 'AIR CREW TRAINED · ACROSS CANADA']], src='Calgary Heritage Initiative · “Calgary at War, Part Two” (2025)', bg='airfield'),
     ['C36'], ai='Counter rolls past 131,000 over the airfield at dusk. 5 s.')
line(3, "Across town, at Currie Barracks, Number Three Service Flying Training School was one of the largest in the plan.",
     dict(kind='citymap', pins=['currie', 'airport'], view='war', lower='No. 3 Service Flying Training School', sub='Currie Barracks · one of the largest'),
     ['C54'], ai='Map: a second pin drops in the southwest at Currie Barracks. 6 s.')
line(3, "And in Heritage Hall at SAIT, Number Two Wireless School trained thousands of radio operators.",
     dict(kind='citymap', pins=['sait', 'currie', 'airport'], view='war', lower='No. 2 Wireless School', sub='Heritage Hall, SAIT · thousands of radio operators'),
     ['C55'], ai='Map: a third pin at SAIT above the Bow; radio waves pulse out from it. 6 s.')
line(3, "In nineteen forty-three, the United States Air Force used the airport as a refuelling and repair base for flights to and from Alaska.",
     dict(kind='flight', step=3, chip='1943', lower='Refuelling and repair', sub='for flights to and from Alaska'),
     ['C37'], ai='Schematic map of western North America: arrows from the south to Alaska pass through a Calgary dot. 7 s.')
line(3, "After the war, the airport went back to the City.",
     dict(kind='land', tod='day', hangar=3, strip=True, lower='Back to the City'),
     ['C38'], ai='Quiet day on the airfield; a city flag rises on the gate pole. 3 s.')
line(3, "The old Renfrew field also served as a training base in the war. Afterwards, it became a residential neighbourhood.",
     dict(kind='citymap', pins=['renfrew'], comms=['RENFREW'], focus='RENFREW', homes=True, lower='Renfrew', sub='from airfield to neighbourhood'),
     ['C56'], ai='Map close on Renfrew: small house icons fill the old field outline street by street. 6 s.')
line(3, "Fred McCall died in Calgary on January twenty-second, nineteen forty-nine.",
     dict(kind='name', name='Fred McCall', role='1896 – 1949', sub2='died in Calgary, January 22, 1949', bg='land', tod='dusk', hat='cap'),
     ['C39'], ai='Dusk silhouette of the pilot on the ridge, the airfield lights below (no likeness). 5 s.')
line(3, "In nineteen fifty-three, Marilyn Monroe drew a crowd when she arrived at the Calgary airport.",
     dict(kind='land', tod='day', hangar=2, plane='prop', crowd=True, chip='1953', lower='A crowd at the airport', sub='Marilyn Monroe arrives, 1953'),
     ['C57'], ai='A crowd presses against a rope by a parked propliner on a sunny apron; hats wave (no likeness of anyone). 5 s.')
line(3, "The City began planning a new terminal, and it opened in nineteen fifty-six.",
     dict(kind='land', tod='day', terminal='1956', planes=2, chip='1956', lower='A new terminal', sub='opened in 1956'),
     ['C40'], ai='A low modern 1950s terminal with a control cab on top; propliners on the apron. 5 s.')
line(3, "But the airport says the arrival of jet travel, just five years later, made the whole building obsolete.",
     dict(kind='land', tod='dusk', terminal='1956', jet=True, lower='Obsolete', sub='five years later: the jet age'),
     ['C41'], ai='A sleek early jet roars low over the small terminal; the frame shakes. 6 s.')
line(3, "Should it have kept the name McCall Field? Yes or no?",
     dict(kind='question', q='Should it have kept the name McCall Field?', hi=['McCall', 'Field?'], sub='Yes or no?', bg='airfield'),
     [], gap=2.0, ai='Hold on the McCall Field sign at dusk, the question in large type. 4 s.')

# ---------------- CHAPTER 4 · Becoming YYC ----------------
line(4, "Calgary's airport has the longest runway in Canada. It's more than four kilometres long.",
     dict(kind='hook', bg='runway', hook='The longest runway in Canada', hi=['longest'], chip='MORE THAN 4 KM'),
     ['C42'], ai='Low, fast dolly along an endless concrete runway at dusk, edge lights streaking past. 3 s.')
line(4, "But first, in nineteen sixty-six, the City sold the airport to Transport Canada, for two million dollars.",
     dict(kind='stats', items=[['1966', 'SOLD TO TRANSPORT CANADA'], ['$2 MILLION', 'SALE PRICE']], src='YYC · Our Story · SFU history page', bg='airfield'),
     ['C43', 'C44'], ai='The year and the price slam in over the 1960s terminal. 6 s.')
line(4, "In nineteen seventy-seven, a new terminal building opened: the one we still see today, the airport says.",
     dict(kind='land', tod='dusk', terminal='1977', planes=2, chip='1977', lower='The terminal we see today', sub='opened in 1977'),
     ['C45'], ai='Crane up a long four-storey concrete terminal at dusk, jet bridges and lit windows. 6 s.')
line(4, "On July first, nineteen ninety-two, the Calgary Airport Authority took over running and expanding the airport.",
     dict(kind='stats', items=[['JULY 1, 1992', 'THE CALGARY AIRPORT AUTHORITY TAKES OVER']], src='YYC · Our Story', bg='terminal'),
     ['C46'], ai='The date slams in over the terminal. 6 s.')
line(4, "The airport says more than four billion dollars has been invested since then.",
     dict(kind='stats', items=[['$4 BILLION+', 'INVESTED SINCE 1992']], src='YYC · Our Story', bg='terminal'),
     ['C47'], ai='Counter rolls up over the terminal and cranes. 5 s.')
line(4, "In twenty fourteen, a new parallel runway opened. At more than four kilometres, it's the longest in Canada.",
     dict(kind='runway', count=4, newrw=True, chip='2014', lower='The longest runway in Canada', sub='more than 4 km · opened 2014'),
     ['C42'], ai='Top-down schematic: a new gold runway draws itself parallel to the old one, longer than all the others. 7 s.')
line(4, "On October thirty-first, twenty sixteen, the airport opened its renovated and modernized international terminal: the largest infrastructure project in its history.",
     dict(kind='land', tod='night', terminal='2016', planes=3, chip='OCT. 31, 2016', lower='The international terminal', sub='renovated and modernized · largest project in its history'),
     ['C48'], ai='Night: a long glass terminal with a wave roof glows; jets nose in at gates. 8 s.')
line(4, "Today, millions of people pass through its doors each year.",
     dict(kind='land', tod='night', terminal='2016', planes=3, jet=True, lower='Millions a year'),
     ['C49'], ai='A jet climbs out over the lit terminal into the night. 4 s.')
line(4, "And in twenty eighteen, a hundred years after Katherine Stinson's flight, WestJet marked the anniversary by flying two hundred and fifty-nine letters from Calgary to Edmonton.",
     dict(kind='flight', step=2, modern=True, chip='2018', lower='A hundred years later', sub='259 letters, Calgary → Edmonton'),
     ['C58'], ai='Schematic Alberta map: a modern jet icon retraces the 1918 route; a mailbag icon lands in Edmonton. 8 s.')
line(4, "From a grass strip and a hut in Bowness, to Renfrew, to a field named for a merry-go-round pilot, to the longest runway in Canada.",
     dict(kind='citymap', pins=['bowness', 'renfrew', 'airport'], comms=['BOWNESS', 'RENFREW', 'CALGARY INTERNATIONAL AIRPORT'], trail=['bowness', 'renfrew', 'airport'], view='recap', lower='From there to here', sub='1914 → 1929 → 1938 → today'),
     ['C1', 'C27', 'C30', 'C31', 'C42'], ai='Map: Bowness, Renfrew and the airport light one after another, joined by a gold line. 8 s.')
line(4, "And Katherine Stinson's forced landing? That farm is right next door.",
     dict(kind='citymap', pins=['airport', 'farm'], comms=['CALGARY INTERNATIONAL AIRPORT'], view='farm', lower='Right next door', sub='the 1918 forced landing'),
     ['C10', 'C11'], ai='Map close on the airport\'s north edge; the farm pin pulses. 4 s.')
line(4, "Which surprised you most: the hut in Bowness, the merry-go-round, or the longest runway in Canada? Drop your thoughts below.",
     dict(kind='question', q='Which surprised you most?', hi=['most?'], sub='The hut, the merry-go-round, or the runway?', bg='map'),
     [], gap=2.0, ai='Hold on the glowing map of the three sites, the question in large type. 5 s.')

# part 4 closing question (reel only): answerable from the reel's own lines
line(4, "Have you ever flown out of Calgary's airport? Yes or no? Drop your thoughts below.",
     dict(kind='question', q='Have you ever flown out of YYC?', hi=['YYC?'], sub='Yes or no?', bg='runway'),
     [], gap=2.0, ai='Hold on the runway at dusk, the question in large type. 4 s.', part_only=True)

# film ending (> 2:00): CTA + end card line
END_FILM = "For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments."
# part endings (reels of 60-75 s: no end card): a "full film" line, then the part's closing question
END_PART = {n: f"That was part {w} of four. The full film is on our YouTube channel." for n, w in [(1, 'one'), (2, 'two'), (3, 'three'), (4, 'four')]}

def chl(ch): return [i for i, l in enumerate(L) if l['ch'] == ch and not l['part_only']]
FILM_LINES = [i for i, l in enumerate(L) if not l['part_only']]
P1HOOK = [i for i, l in enumerate(L) if l['part_only']][0]
def find(prefix): return [i for i, l in enumerate(L) if l['text'].startswith(prefix)][0]
PART_LINES = {
    1: [P1HOOK] + [find(p) for p in ["In the summer of nineteen eighteen", "On July ninth", "Shortly after take-off", "That farm now", "She went back", "She landed in Edmonton", "It was the first time"]],
    2: [find(p) for p in ["In nineteen nineteen, a Calgary pilot", "His name was Fred", "In the First World War", "On July fifth", "Then, above", "He could come down", "Nobody was hurt", "According to Glenbow", "The plane was a Curtiss Jenny"]],
    3: [find(p) for p in ["In nineteen thirty-eight", "The airport says the name honoured", "Then came the Second", "A drill hall", "In nineteen forty-three", "Fred McCall died"]],
    4: [find(p) for p in ["Calgary's airport has the longest", "But first, in nineteen sixty-six", "In nineteen seventy-seven", "On July first", "In twenty fourteen", "On October thirty-first"]],
}
PART_Q = {n: chl(n)[-1] for n in range(1, 5)}
PART_Q[4] = find('Have you ever flown')
