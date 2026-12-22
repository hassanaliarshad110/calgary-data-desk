# Calgary Insight Origins - Ep 7 "The Town of Forest Lawn"
# One entry per narration line = one scene. v = visual spec read by scene.js. claims = claims-table ids.
# part_only=True: the line is used only in the reels (a twist opener or closing question), not in the film.
SLUG = 'forest-lawn'
TITLE = "The Town of Forest Lawn: How Lots on the Prairie Became a Town, Then Calgary's International Avenue"
CH_TITLES = {1: 'Lots on the Open Prairie', 2: 'A Village of Its Own', 3: 'Main Street, Forest Lawn', 4: 'From Town to International Avenue'}

L = []
def line(ch, text, v, claims=(), gap=None, ai='', part_only=False):
    L.append(dict(ch=ch, text=text, v=v, claims=list(claims), gap=gap, ai=ai, part_only=part_only))

FL = ['FOREST LAWN', 'ALBERT PARK/RADISSON HEIGHTS']
TODAY = "outlines are today's communities"

# ---------------- CHAPTER 1 · Lots on the Open Prairie ----------------
line(1, "This part of Calgary was once its own town.",
     dict(kind='hook', bg='map', hook='This part of Calgary was once its own town', hi=['own', 'town'], comms=FL, view='flHook', ave=True),
     ['C1', 'M1'], ai="MOVES FROM FRAME 0: night top-down map of today's Calgary, north up; the camera pushes in fast from the whole city onto east Calgary, where today's Forest Lawn and Albert Park/Radisson Heights outlines glow gold and 17 Avenue SE lights up as a line; hook text punches in word by word, first word on screen at frame 0. 3 s.")
line(1, "It had its own council, its own police, and its own main street: Seventeenth Avenue.",
     dict(kind='avenue', era='1950', police=True, sign='TOWN OF FOREST LAWN', lower='Its own council, police and main street', sub='17 Avenue · Forest Lawn'),
     ['C2', 'C3', 'C4'], ai='1950s small-town main street on the prairie: low false-front shops, a town police car rolls past, a welcome sign "Town of Forest Lawn". 6 s.')
line(1, "So how did a few lots on the open prairie become a town, and then a piece of Calgary?",
     dict(kind='citymap', comms=FL, view='flWide', ave=True, pins=['downtown'], lower='Lots → village → town → Calgary', sub='Forest Lawn, east Calgary'),
     [], ai='Map glides from downtown east along 17 Avenue SE to the glowing Forest Lawn outlines. 6 s.')
line(1, "This is Calgary Insight Origins. The Town of Forest Lawn.",
     dict(kind='chapter'),
     [], ai='Dawn over flat prairie east of Calgary; a single straight line runs to the horizon; title space in the sky. 4 s.')
line(1, "The story starts with a straight line. Seventeenth Avenue Southeast began as a section line, when this area was surveyed in eighteen eighty-three.",
     dict(kind='land', tod='dawn', section=True, chip='SURVEYED 1883', lower='It began as a survey line', sub='17 Avenue SE · a section line, 1883'),
     ['C5'], ai="Dawn: a surveyor's line and stakes run dead straight across empty prairie to the horizon; the line glows. 7 s.")
line(1, "Calgary became a town the next year, and a city in eighteen ninety-four. But this land stayed outside the city limits.",
     dict(kind='citymap', comms=FL, view='flWide', ave=True, pins=['downtown'], dim=True, lower='Outside the city limits', sub='Calgary: a town in 1884 · a city in 1894'),
     ['C6', 'C7'], ai='Map: downtown pulses; the Forest Lawn outlines sit beyond it to the east, dimmed. 6 s.')
line(1, "Then came a land boom. Between nineteen oh six and nineteen twelve, promoters registered subdivisions out here.",
     dict(kind='land', tod='day', lots=True, forsale=True, chip='1906–1912', lower='Subdivisions on the prairie', sub='registered between 1906 and 1912'),
     ['C8'], ai='Bright day: survey stakes with red flags pop up in a grid across the prairie; FOR SALE signs swing in the wind. 6 s.')
line(1, "One was Albert Park, evidently named for its owner, Albert J Smyth.",
     dict(kind='name', name='Albert J. Smyth', role='owner of Albert Park', sub2='the subdivision evidently named for him', bg='lots', hat='bowler'),
     ['C9'], ai='Silhouette of an Edwardian land promoter in a bowler hat on the staked prairie (no likeness). 5 s.')
line(1, "Another was Forest Lawn, named by its owner, C T Gilbert.",
     dict(kind='name', name='C.T. Gilbert', role='owner of Forest Lawn', sub2='he named the subdivision', bg='lots', hat='fedora'),
     ['C10'], ai='Silhouette of a promoter in a fedora on the staked prairie (no likeness). 4 s.')
line(1, "And the name? It was reportedly borrowed from a cemetery in Los Angeles.",
     dict(kind='land', tod='day', palms=True, chip='REPORTEDLY', lower='Named after a cemetery?', sub='reportedly, one in Los Angeles'),
     ['C11'], ai='Warm sunny green lawn under tall palm trees; no gates, graves or people. 5 s.')
line(1, "A third settlement, Hubalta, was named in nineteen ten, as the townsite for a new railway: the Grand Trunk Pacific.",
     dict(kind='land', tod='day', station=True, chip='1910', lower='Hubalta', sub='a townsite for the Grand Trunk Pacific'),
     ['C12'], ai='A small wooden railway station on the prairie, a single track running past. 6 s.')
line(1, "The line was built in nineteen thirteen, and passenger trains began stopping at Hubalta the next year.",
     dict(kind='land', tod='day', station=True, train=True, chip='1913 · 1914', lower='Trains to Hubalta', sub='line built 1913 · passenger service from 1914'),
     ['C13'], ai='A steam train rolls past the little station; steam drifts across the prairie. 5 s.')
line(1, "Its little station later became a Canadian National station. Passenger service continued into the early nineteen fifties.",
     dict(kind='land', tod='dusk', station=True, lower='A Canadian National station', sub='passenger service into the early 1950s'),
     ['C14'], ai='Dusk: the same station, its windows lit, an empty platform. 6 s.')
line(1, "There was another railway dream. In nineteen eleven, a company proposed an inter-urban line to Chestermere, presumably through this area.",
     dict(kind='doc', title='City of Calgary · International Avenue Area Redevelopment Plan (proposed 2018), history', quote='In 1911, the Chestermere Calgary Suburban Railway Co. proposed building an inter-urban railway line', src='City of Calgary, International Avenue ARP (proposed 2018), section 1.1'),
     ['C15'], ai='Document card; the line about the 1911 inter-urban railway highlighted in gold as it is read. 7 s.')
line(1, "It got as far as trolley poles and stockpiled railway ties. But the line was never built.",
     dict(kind='land', tod='dusk', ties=True, poles=True, lower='Never built', sub='trolley poles and stockpiled ties'),
     ['C16'], ai='Dusk: a row of bare trolley poles marches across the prairie to nowhere; a stack of railway ties beside them. 6 s.')
line(1, "Those ties evidently gave rise to a local myth: that the area's promoters had tricked investors by placing railway ties.",
     dict(kind='land', tod='dusk', ties=True, poles=True, ghostcar=True, chip='A LOCAL MYTH', lower='Myth or trick?', sub='evidently linked to the real 1911 railway plan'),
     ['C17'], ai='A ghostly streetcar outline fades in on the empty ties, then fades away. 6 s.')
line(1, "Then, in nineteen thirteen, Calgary's real estate boom ended.",
     dict(kind='land', tod='storm', lots=True, forsale=True, chip='1913', lower='The boom ends', sub="Calgary's real estate boom, 1913"),
     ['C18'], ai='Storm clouds; FOR SALE signs lean and rattle on empty lots. 4 s.')
line(1, "The outbreak of the First World War stalled Forest Lawn's growth. The subdivisions became small, unincorporated hamlets: Albert Park, Forest Lawn and Hubalta.",
     dict(kind='land', tod='dusk', hamlets=True, lower='Three small hamlets', sub='Albert Park · Forest Lawn · Hubalta'),
     ['C19', 'C20'], ai='Dusk: three tiny clusters of houses with lit windows far apart on the prairie, labelled. 7 s.')
line(1, "Did you know Forest Lawn was once its own town? Yes or no?",
     dict(kind='question', q='Did you know Forest Lawn was its own town?', hi=['own', 'town?'], sub='Yes or no?', bg='map'),
     [], gap=2.0, ai='Hold on the glowing map of east Calgary, the question in large type. 4 s.')

# ---------------- CHAPTER 2 · A Village of Its Own ----------------
line(2, "From the mid-nineteen-thirties until nineteen forty-six, this part of Calgary was run by a provincial administrator, not an elected council.",
     dict(kind='hook', bg='village', hook='Run by the province, not a council', hi=['province,'], chip='1935–1946'),
     ['C27', 'C28'], ai='MOVES FROM FRAME 0: push-in on a small village office on a dirt main street, a lamp in the window, snow drifting. 3 s.', part_only=True)
line(2, "For years, the hamlets had no local government of their own. They were part of a rural municipality, the Municipal District of Shepard.",
     dict(kind='land', tod='day', hamlets=True, lower='No local government', sub='part of the Municipal District of Shepard'),
     ['C21'], ai='Day: the three small hamlets on the open prairie; a dirt road between them. 7 s.')
line(2, "Living was cheap. Low taxes and low living costs drew residents, even though the hamlets lacked most municipal infrastructure.",
     dict(kind='avenue', era='1920', lower='Cheap to live', sub='low taxes · few services'),
     ['C22'], ai='1920s dirt main street: a general store, wooden sidewalks, a hand pump, no streetlights. 7 s.')
line(2, "According to a University of Calgary atlas project, the first settler families came from Eastern Canada and Eastern Europe, looking for the last best west.",
     dict(kind='land', tod='dawn', hamlets=True, wagon=True, lower='“The last best west”', sub='first settler families: Eastern Canada and Eastern Europe'),
     ['C23'], ai='Dawn: a horse-drawn wagon loaded with trunks rolls along the dirt road toward the hamlet. 6 s.')
line(2, "A one-room school, the Bow River School, had already been built in nineteen oh four.",
     dict(kind='land', tod='day', school=True, chip='1904', lower='Bow River School', sub='one room · built 1904'),
     ['C24'], ai='A small white one-room schoolhouse with a bell tower on the prairie. 5 s.')
line(2, "After the First World War, the same project says, Forest Lawn had its own general stores, groceries and school.",
     dict(kind='avenue', era='1920', store=True, lower='Stores, groceries, a school', sub='after the First World War'),
     ['C25'], ai='The little main street busier now: a grocery and a general store with signs, a few figures on the boardwalk. 6 s.')
line(2, "In the early nineteen twenties, a horse-and-buggy service, and then a motor service, briefly carried people into the city.",
     dict(kind='land', tod='day', buggy=True, lower='A ride into Calgary', sub='horse and buggy, then a motor service · early 1920s'),
     ['C26'], ai='A horse and buggy trots along the dirt road west toward a far-off skyline; an old motor coach passes it. 7 s.')
line(2, "Newcomers kept coming. In nineteen thirty, a family from India settled in Forest Lawn.",
     dict(kind='land', tod='dusk', hamlets=True, oneHome=True, chip='1930', lower='Newcomers', sub='a family from India settles in Forest Lawn'),
     ['C29'], ai='Dusk: one small house with a warm lit window at the edge of the hamlet. 5 s.')
line(2, "Then came the Great Depression. By its early years, many of the municipality's people, and most of those on relief, lived in the hamlets.",
     dict(kind='land', tod='storm', hamlets=True, dust=True, lower='The Great Depression', sub='most relief recipients lived here'),
     ['C30'], ai='Grey, windy prairie; dust blows through the hamlet. 6 s.')
line(2, "In nineteen thirty-four, apparently to ease the municipality's relief burden, the province took the hamlets out of the municipality, and made them into two villages: Albert Park and Forest Lawn.",
     dict(kind='citymap', comms=FL, view='flClose', ave=True, labels=True, lower='Two villages', sub='Albert Park and Forest Lawn · 1934'),
     ['C31', 'M1'], ai='Map close on east Calgary: two outlines light one after the other, labelled Albert Park and Forest Lawn. 8 s.')
line(2, "A year later, they were joined together as the Village of Forest Lawn.",
     dict(kind='citymap', comms=FL, view='flClose', ave=True, merge=True, lower='The Village of Forest Lawn', sub='one village · 1935'),
     ['C32', 'M1'], ai='The two outlines merge into one gold shape labelled Village of Forest Lawn. 4 s.')
line(2, "At first, the village was under provincial control, run by an official administrator.",
     dict(kind='avenue', era='1940', office=True, chip='PROVINCIAL CONTROL', lower='Run by the province', sub='an official administrator'),
     ['C27', 'C28'], ai='A small village office with a lamp in the window on a snowy main street. 5 s.')
line(2, "Then, in nineteen forty-six, an elected council of three replaced the administrator.",
     dict(kind='stats', items=[['1946', 'AN ELECTED COUNCIL'], ['3', 'COUNCILLORS']], src='City of Calgary, International Avenue ARP (proposed 2018), s. 1.1', bg='village'),
     ['C28'], ai='"1946" slams in, then "3" over the village street at dusk. 5 s.')
line(2, "As the area's business association puts it, the village felt confident enough to assume self-government.",
     dict(kind='doc', title='International Avenue BRZ · Our community (history)', quote='By 1946 the Village of Forest Lawn felt confident enough to assume self-government.', src='International Avenue Business Revitalization Zone, intlave17se.ca'),
     ['C33'], ai='Document card; the sentence highlighted as it is read. 6 s.')
line(2, "Would you have moved out here for cheaper living? Yes or no?",
     dict(kind='question', q='Would you have moved out here?', hi=['moved', 'here?'], sub='Cheaper living, fewer services. Yes or no?', bg='village'),
     [], gap=2.0, ai='Hold on the 1920s main street at dusk, the question in large type. 4 s.')

# ---------------- CHAPTER 3 · Main Street, Forest Lawn ----------------
line(3, "Calgary's first mosque opened in an old church, in a town that wasn't part of Calgary yet.",
     dict(kind='hook', bg='church', hook="Calgary's first mosque was outside Calgary", hi=['first', 'mosque'], chip='1960'),
     ['C44', 'C45', 'C46'], ai='MOVES FROM FRAME 0: push-in on a small white-frame former church on a 1950s avenue at dusk; its sign changes as the light shifts. 3 s.', part_only=True)
line(3, "In nineteen fifty-two, Forest Lawn became a town.",
     dict(kind='avenue', era='1950', sign='TOWN OF FOREST LAWN', signDrop=True, chip='1952', lower='A town', sub='Forest Lawn · 1952'),
     ['C34'], ai='MOVES: a "Town of Forest Lawn" welcome sign swings up beside the highway; cars pass. 3 s.')
line(3, "Seventeenth Avenue was part of Highway One, and the main street of Albert Park, Forest Lawn and Hubalta. Each settlement had a post office and a general store.",
     dict(kind='avenue', era='1920', postoffice=True, lower='Highway One and main street', sub='a post office and a general store'),
     ['C35', 'C36'], ai='1950s main street: a post office and a general store, cars and a truck on the highway. 8 s.')
line(3, "In the nineteen fifties, shops and businesses grew along the avenue, along with municipal improvements.",
     dict(kind='avenue', era='1950', build=True, lower='The avenue grows', sub='the 1950s'),
     ['C37'], ai='Time-lapse: new shopfronts pop up one by one along the avenue; streetlights switch on. 6 s.')
line(3, "Starting in nineteen fifty-three, residents held a parade along Seventeenth Avenue every year.",
     dict(kind='avenue', era='1950', parade=True, chip='1953', lower='An annual parade', sub='along 17 Avenue · from 1953'),
     ['C38'], ai='A small-town parade: a float, a marching band, flags, crowds along both sides. 5 s.')
line(3, "In nineteen fifty-six, Highway One moved north, as part of the new Trans-Canada Highway, and Seventeenth Avenue became Highway One A.",
     dict(kind='citymap', comms=FL, view='flWide', ave=True, hwy=True, lower='Highway One moves north', sub='1956 · 17 Avenue becomes Highway 1A'),
     ['C39'], ai='Map: a highway shield slides from 17 Avenue up to the new route north; 17 Avenue relabels 1A. 7 s.')
line(3, "That same year, Forest Lawn changed its street numbers to line up with Calgary's.",
     dict(kind='avenue', era='1950', renumber=True, chip='1956', lower='New street numbers', sub="lined up with Calgary's"),
     ['C40'], ai='Close on a corner street sign that flips to a new number. 4 s.')
line(3, "The business association's history says the town even ran its own power company.",
     dict(kind='avenue', era='1950', power=True, lower='Its own power company', sub='per the business association\'s history'),
     ['C41'], ai='Power poles line the avenue; a small town bus pulls away from a stop toward Calgary. 5 s.')
line(3, "Town police began patrolling for speeders on Seventeenth Avenue in nineteen fifty-seven.",
     dict(kind='avenue', era='1950', police=True, chip='1957', lower='Town police', sub='patrolling for speeders on 17 Avenue'),
     ['C42'], ai='A 1950s police car pulls out after a speeding car on the avenue. 4 s.')
line(3, "And in nineteen fifty-nine, the first traffic light went up, at Thirty-Sixth Street Southeast.",
     dict(kind='avenue', era='1950', light=True, chip='1959', lower='The first traffic light', sub='at 36 Street SE'),
     ['C42b'], ai='Dusk: a single traffic light at a corner switches from green to amber to red; cars stop. 5 s.')
line(3, "In nineteen fifty-eight, the town even applied to become a city. The application was never acted on.",
     dict(kind='doc', title='International Avenue BRZ · Our community (history)', quote='In 1958 the Town applied for city status, but this was never acted on.', src='International Avenue Business Revitalization Zone, intlave17se.ca'),
     ['C43'], ai='Document card; the line highlighted as it is read. 5 s.')
line(3, "And in nineteen sixty, on Seventeenth Avenue, an old Anglican church became Calgary's first mosque.",
     dict(kind='church', phase=1, lower="Calgary's first mosque", sub='in a former Anglican church · 1960'),
     ['C44', 'C45'], ai='A small white-frame building on the avenue at dusk; its sign changes as the light shifts. 6 s.')
line(3, "It opened in the former Saint Luke's Anglican Church, at three thousand and twenty-seven Seventeenth Avenue Southeast.",
     dict(kind='citymap', comms=FL, view='flClose', ave=True, pins=['mosque'], lower="The former St. Luke's Anglican Church", sub='3027 17 Avenue SE'),
     ['C45'], ai='Map close on 17 Avenue SE; a pin drops at the old church site. 6 s.')
line(3, "At the time, Forest Lawn was still its own town. It joined Calgary at the end of nineteen sixty-one, so Calgary's first mosque opened outside the city limits.",
     dict(kind='church', phase=2, chip='OUTSIDE CALGARY · 1960', lower='Outside the city limits', sub='Forest Lawn joined Calgary at the end of 1961'),
     ['C46'], ai='The building at night under the stars; far to the west, a gold line on the ground marks the city limit. 6 s.')
line(3, "Did you know Calgary's first mosque was in Forest Lawn? Yes or no?",
     dict(kind='question', q="Calgary's first mosque was in Forest Lawn", hi=['first', 'mosque'], sub='Did you know? Yes or no?', bg='church'),
     [], gap=2.0, ai='Hold on the building at dusk, the question in large type. 4 s.')

# ---------------- CHAPTER 4 · From Town to International Avenue ----------------
line(4, "This part of Calgary once had its own mayor. The area's business association says the last one handed its key to Calgary.",
     dict(kind='hook', bg='key', hook='This town had its own mayor', hi=['own', 'mayor'], chip='TOWN OF FOREST LAWN'),
     ['C48', 'C50'], ai='MOVES FROM FRAME 0: a big brass key passes from one silhouette hand to another in front of a town office; the camera pushes in on the key. 3 s.', part_only=True)
line(4, "Meanwhile, Calgary itself was booming. Within its growing city limits, its population more than doubled, from about a hundred and fourteen thousand in nineteen fifty, to more than two hundred and forty thousand in nineteen sixty-one.",
     dict(kind='bars', items=[['1950', 114000, '114,000'], ['1961', 241675, '241,675']], unit="CALGARY'S POPULATION", note='within city limits that grew over these years', src='Foran, Expansive Discourses (AU Press, 2009), Table 1 (City of Calgary Municipal Handbook and Census of Canada)'),
     ['C47'], ai='Two bars rise: 1950 and 1961, the second more than twice as tall. 9 s.')
line(4, "On December thirtieth, nineteen sixty-one, the City of Calgary annexed the Town of Forest Lawn.",
     dict(kind='citymap', comms=FL, view='flWide', ave=True, annex=True, chip='DEC. 30, 1961', lower='Annexed by Calgary', sub='the Town of Forest Lawn'),
     ['C48', 'M1'], ai="Map: Calgary's colour sweeps east across the gold Forest Lawn outlines; a stamp lands. 6 s.")
line(4, "The business association's history says the town had about twelve thousand people when it joined Calgary.",
     dict(kind='stats', items=[['12,000', 'PEOPLE · 1961 (BRZ HISTORY)']], src='International Avenue BRZ, Our community (history), intlave17se.ca', bg='avenue'),
     ['C49'], ai='"12,000" counts up over the 1950s avenue at dusk. 6 s.')
line(4, "The business association also says the last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary's mayor, Harry Hays.",
     dict(kind='key', lower='The key to the town', sub='Mayor Harry Akkerman → Calgary Mayor Harry Hays'),
     ['C50'], ai='Two silhouettes in 1960s suits; a big brass key passes between them in front of the town office. 7 s.')
line(4, "A private bus service, the Forest Lawn Bus Service, had started that same year. After annexation, Calgary Transit was extended to Forest Lawn.",
     dict(kind='avenue', era='1960', transit=True, lower='Calgary Transit arrives', sub='after annexation'),
     ['C51'], ai='A 1960s city bus pulls up at a stop on the avenue in the snow. 7 s.')
line(4, "In the decades that followed, Forest Lawn's affordable homes made it the first home in Calgary for many newcomers.",
     dict(kind='land', tod='dusk', homes=True, lower='A first home', sub='for many newcomers'),
     ['C52'], ai='Dusk: rows of small bungalows with lit windows, one after another. 6 s.')
line(4, "After nineteen sixty-seven, when Canada removed race as a criterion for immigration, Forest Lawn became more diverse.",
     dict(kind='doc', title='University of Calgary · Calgary Atlas Project, “Forest Lawn Foodways”', quote='Migration patterns changed after Canadian immigration policy removed race as an immigration criteria in 1967', src='Calgary Institute for the Humanities, University of Calgary'),
     ['C53'], ai='Document card; the line highlighted as it is read. 6 s.')
line(4, "By the nineteen nineties, people from countries around the world lived here.",
     dict(kind='avenue', era='today', world=True, lower='From around the world', sub='by the 1990s'),
     ['C54'], ai='The avenue at dusk, shop signs in many colours lighting up one by one. 5 s.')
line(4, "In nineteen ninety-three, the area's business revitalization zone took a new name, and gave Seventeenth Avenue a new identity: International Avenue.",
     dict(kind='avenue', era='today', banner=True, chip='1993', lower='International Avenue', sub='a new identity for 17 Avenue SE'),
     ['C55'], ai='Street banners reading "International Avenue" unfurl on the lamp posts along the avenue. 7 s.')
line(4, "That September, the first International Avenue Parade and Festival was held along the avenue.",
     dict(kind='avenue', era='today', parade=True, chip='SEPT. 1993', lower='The first festival', sub='International Avenue Parade and Festival'),
     ['C56'], ai='A parade with colourful flags moves down the avenue. 5 s.')
line(4, "In November, twenty eighteen, a new rapid bus line, MAX Purple, began running on a new transitway down the middle of the avenue.",
     dict(kind='avenue', era='today', brt=True, chip='NOV. 2018', lower='MAX Purple', sub='a transitway down the middle of 17 Avenue SE'),
     ['C57', 'C58'], ai='A purple-accented bus glides down dedicated centre lanes between the shops. 7 s.')
line(4, "And CBC has reported that older residents, from the days before Calgary, still go by townies.",
     dict(kind='avenue', era='today', townies=True, lower='“Townies”', sub='from the days before Calgary'),
     ['C59'], ai='Evening on the avenue: two older figures on a bench, the street busy behind them. 5 s.')
line(4, "From lots on the open prairie, to a village, to a town with its own main street, to International Avenue.",
     dict(kind='timeline', events=[[1906, 'Lots'], [1935, 'Village'], [1952, 'Town'], [1961, 'Calgary'], [1993, 'Intl. Avenue']], from_=1900, to=2000),
     ['C8', 'C32', 'C34', 'C48', 'C55'], ai='A gold timeline draws left to right; each stop lights up. 7 s.')
line(4, "Next time you're on Seventeenth Avenue Southeast, you're on the main street of a town that joined Calgary.",
     dict(kind='citymap', comms=FL, view='flClose', ave=True, lower='The main street of a town', sub='17 Avenue SE · International Avenue'),
     ['C35', 'C48'], ai='Map close on 17 Avenue SE glowing through the Forest Lawn outlines. 5 s.')
line(4, "Which surprised you most: the cemetery name, the town police, or where Calgary's first mosque opened? Drop your thoughts below.",
     dict(kind='question', q='Which surprised you most?', hi=['most?'], sub="The cemetery name, the town police, or where Calgary's first mosque opened?", bg='map'),
     [], gap=2.0, ai='Hold on the glowing map of Forest Lawn, the question in large type. 5 s.')
line(4, "Have you been to International Avenue? Yes or no? Drop your thoughts below.",
     dict(kind='question', q='Been to International Avenue?', hi=['International', 'Avenue?'], sub='Yes or no?', bg='today'),
     [], gap=2.0, ai='Hold on the avenue today at dusk, the question in large type. 4 s.', part_only=True)

END_FILM = "For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments."
END_PART = {n: f"That was part {w} of four. The full film is on our YouTube channel." for n, w in [(1, 'one'), (2, 'two'), (3, 'three'), (4, 'four')]}

def chl(ch): return [i for i, l in enumerate(L) if l['ch'] == ch and not l['part_only']]
FILM_LINES = [i for i, l in enumerate(L) if not l['part_only']]
def find(prefix, part=False):
    r = [i for i, l in enumerate(L) if l['text'].startswith(prefix) and l['part_only'] == part]
    assert len(r) == 1, prefix
    return r[0]
PART_LINES = {
    1: [find(p) for p in ["This part of Calgary was once", "It had its own council", "So how did a few lots", "Then came a land boom", "One was Albert Park", "Another was Forest Lawn", "And the name?", "Then, in nineteen thirteen, Calgary", "The outbreak of the First"]],
    2: [find("From the mid-nineteen-thirties", True)] + [find(p) for p in ["For years, the hamlets", "Living was cheap", "Then came the Great Depression", "In nineteen thirty-four", "Then, in nineteen forty-six"]],
    3: [find("Calgary's first mosque opened", True)] + [find(p) for p in ["It opened in the former", "At the time, Forest Lawn", "In nineteen fifty-two", "Seventeenth Avenue was part", "Town police began", "And in nineteen fifty-nine"]],
    4: [find("This part of Calgary once had", True)] + [find(p) for p in ["On December thirtieth", "The business association's history says the town had", "The business association also says", "In nineteen ninety-three", "And CBC has reported"]],
}
PART_Q = {1: find('Did you know Forest Lawn'), 2: find('Would you have moved'), 3: find("Did you know Calgary's first mosque"), 4: find('Have you been to International', True)}
FACEBOOK_PART = 1
