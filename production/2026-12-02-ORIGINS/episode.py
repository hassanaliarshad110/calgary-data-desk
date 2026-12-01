# Calgary Insight Origins - "Calgary's Lost University: From Normal School to the University of Calgary"
# One entry per narration line = one scene. v = visual spec read by scene.js. claims = claims-table ids.
# part_only=True: the line is used only in the reels (a twist-first hook), not in the film.
SLUG = 'lost-university'
TITLE = "Calgary's Lost University: From Normal School to the University of Calgary"
CH_TITLES = {1: 'South of the River', 2: "Calgary's Lost University", 3: 'The Branch', 4: 'A University of Its Own'}

L = []
def line(ch, text, v, claims=(), gap=None, ai='', part_only=False):
    L.append(dict(ch=ch, text=text, v=v, claims=list(claims), gap=gap, ai=ai, part_only=part_only))

# ---------------- CHAPTER 1 · South of the River ----------------
line(1, "Calgary fought for more than sixty years to get a university of its own.",
     dict(kind='hook', bg='map', hook='Sixty years to win this', hi=['Sixty', 'years'], pins=['ucalgary'], focus='ucalgary'),
     ['C1', 'C2'], ai='Night top-down map of today\'s Calgary, streets faint; one campus in the northwest glows gold as the camera pushes in fast. 3 s.')
line(1, "This is where it finally happened. But the story starts downtown, in a school for teachers.",
     dict(kind='citymap', pins=['ucalgary', 'mcdougall'], focus='mcdougall', lower='It starts downtown', sub='a school for teachers'),
     ['C2', 'C3'], ai='Map glides from the northwest campus to downtown; a second pin drops on a downtown block. 5 s.')
line(1, "This is Calgary Insight Origins. From Normal School to University.",
     dict(kind='chapter', tod='day'),
     [], ai='Wide painted 1908 street with a grand stone school, title space in the sky. 4 s.')
line(1, "Even before Alberta became a province, Calgarians were determined to host a post-secondary school here.",
     dict(kind='town', tod='dawn', early=True, lower='Before Alberta was a province', sub='Calgary wanted a school of higher learning'),
     ['C66'], ai='Dawn over a painted 1900s Calgary street, wooden and stone storefronts, a horse-drawn wagon; slow push. 5 s.')
line(1, "In nineteen oh five, Alberta became a province, and Edmonton was named the capital.",
     dict(kind='alberta', step=1, chip='1905', lower='Edmonton: the capital'),
     ['C4'], ai='Schematic map of Alberta draws itself; Edmonton and Calgary dots appear; a gold star lands on Edmonton. 5 s.')
line(1, "Many Calgarians thought the university would come here instead.",
     dict(kind='town', tod='day', early=True, lower='The university next?'),
     ['C5'], ai='Painted 1905 Calgary street of low wooden and stone buildings, people in period dress, slow push. 4 s.')
line(1, "Premier Alexander Rutherford promised it would be south of the North Saskatchewan River.",
     dict(kind='alberta', step=2, river=True, lower='Promised: south of the North Saskatchewan', sub='Premier Alexander Rutherford'),
     ['C6'], ai='Map zooms onto Edmonton; the North Saskatchewan River draws itself as a blue line across the frame. 5 s.')
line(1, "And technically, it was. In Strathcona, on the south side of the river, which is now part of Edmonton.",
     dict(kind='alberta', step=3, river=True, strath=True, lower='Strathcona', sub='south side · now part of Edmonton'),
     ['C6', 'C7', 'C8'], ai='Map: a pin drops on the south bank of the river; the label Strathcona appears; Calgary stays dim in the corner. 6 s.')
line(1, "Calgarians fought to have it moved here. They lost.",
     dict(kind='doc', title='University of Calgary · historical highlights (1907)', quote='Enraged, Calgarians conduct an unsuccessful battle to have the university relocated to Calgary.', src='University of Calgary Calendar, historical highlights'),
     ['C9'], ai='Close on a period ledger page, one line highlighted in gold. 4 s.')
line(1, "But Calgary did get something. The legislature chose it for the province's first Normal School, a training school for teachers.",
     dict(kind='town', tod='day', hero='normal', lower='Alberta\'s first Normal School', sub='a training school for teachers'),
     ['C10'], ai='A grand three-storey stone school building fills the frame on a 1908 street, crane up from the steps. 6 s.')
line(1, "The school opened its doors in nineteen oh seven, according to the province, with two instructors to train twenty-six student teachers.",
     dict(kind='stats', items=[['2', 'INSTRUCTORS'], ['26', 'STUDENT TEACHERS']], chip='1907', src='Government of Alberta · History of McDougall Centre', bg='town'),
     ['C11'], ai='Two numbers slam in over the painted street: 2 instructors, 26 student teachers. 5 s.')
line(1, "Construction of its building began in nineteen oh six. Premier Rutherford laid the cornerstone in June nineteen oh seven, and the building opened a year later.",
     dict(kind='timeline', from_=1905, to=1909, events=[[1906, 'Construction begins'], [1907, 'Cornerstone laid', 'JUNE 1907'], [1908, 'Building opens']], src='Government of Alberta · History of McDougall Centre'),
     ['C12'], ai='Timeline scrubs 1905 to 1909; a cornerstone block drops into place at June 1907. 6 s.')
line(1, "It was designed by the provincial architect, who also designed the Legislature Building in Edmonton.",
     dict(kind='name', name='A. M. Jeffers', role='Provincial architect', sub2='Also designed the Legislature Building', bg='town', hat='bowler'),
     ['C13'], ai='Silhouette of an architect in a bowler hat over rolled plans, a stone facade behind (no likeness). 6 s.')
line(1, "When it was finished, it was the largest educational building in Alberta. It cost a hundred and fifty thousand dollars.",
     dict(kind='stats', items=[['$150,000', 'COST · LARGEST EDUCATIONAL BUILDING IN ALBERTA']], src='Government of Alberta · History of McDougall Centre', bg='town'),
     ['C14'], ai='Counter rolls to $150,000 over the stone school at dusk. 6 s.')
line(1, "In nineteen twenty-two, the Normal School moved out. Today, its original building is McDougall Centre, the provincial government's centre in southern Alberta.",
     dict(kind='citymap', pins=['mcdougall'], focus='mcdougall', lower='McDougall Centre', sub='today'),
     ['C15', 'C16'], ai='Dusk aerial crane-down onto downtown Calgary toward a sandstone-coloured landmark among towers. 7 s.')
line(1, "It was officially opened as McDougall Centre on September eighth, nineteen eighty-seven, by Lieutenant Governor Helen Hunley.",
     dict(kind='stats', items=[['SEPT. 8, 1987', 'OPENED AS McDOUGALL CENTRE']], src='Government of Alberta · History of McDougall Centre', bg='normal'),
     ['C67'], ai='The date slams in over the stone building at dusk, banners lifting. 6 s.')
line(1, "Teachers, yes. But Calgary still wanted a university. So in nineteen ten, a group of citizens set out to start one themselves.",
     dict(kind='town', tod='dusk', hero='normal', lower='Calgary still wanted a university', chip='1910'),
     ['C17'], ai='Dusk over the painted street, windows lighting up one by one. 6 s.')
line(1, "Capital or university: which would you rather Calgary had won?",
     dict(kind='question', q='Capital or university?', hi=['Capital', 'university?'], sub='Which would you rather Calgary had won?', bg='alberta'),
     [], gap=1.2, ai='Hold on the Alberta map, the question in large type. 4 s.')

# part 1 opener (reel only): the twist first
line(1, "The premier promised Alberta's university would be south of the river. Technically, it was. Just not in Calgary.",
     dict(kind='hook', bg='alberta', hook='South of the river. Not Calgary.', hi=['Not', 'Calgary.'], chip='1905–1908'),
     ['C6', 'C7'], ai='Schematic Alberta map: a blue river draws across the top, a gold pin drops south of it far from Calgary. 4 s.', part_only=True)

# ---------------- CHAPTER 2 · Calgary's Lost University ----------------
line(2, "In nineteen twelve, Calgary opened a university. It was never allowed to grant a degree.",
     dict(kind='hook', bg='library', hook='A university with no degrees', hi=['no', 'degrees'], chip='1912'),
     ['C18', 'C19'], ai='Fast push-in on a domed classical library at dawn; a diploma blows away across the steps. 3 s.')
line(2, "It was called Calgary College. Doctor Thomas Blow and others incorporated it in nineteen ten.",
     dict(kind='doc', title='Dictionary of Canadian Biography · Blow, Thomas Henry', quote='it was Calgary College that Blow and others incorporated in 1910', src='Donald B. Smith, Dictionary of Canadian Biography, vol. 16'),
     ['C20'], ai='Document card, the incorporation line highlighted in gold. 5 s.')
line(2, "At one point, it was even unofficially called the University of Calgary.",
     dict(kind='town', tod='dawn', hero='library', lower='“The University of Calgary”', sub='unofficially · Calgary College, 1910–1915'),
     ['C21'], ai='Dawn over the library steps; a hand-painted banner reading UNIVERSITY OF CALGARY unfurls. 4 s.')
line(2, "Blow chaired its board. His great ally was a local farmer and politician, William Tregillus, who gave a large tract of land and a substantial grant of money.",
     dict(kind='name', name='William Tregillus', role='Farmer and politician', sub2='Gave land and money', bg='land', tod='day', hat='bowler'),
     ['C22', 'C23'], ai='Silhouette of a farmer in a bowler hat on a prairie ridge, wind in the grass (no likeness). 7 s.')
line(2, "Blow himself put in forty thousand dollars in property and money.",
     dict(kind='stats', items=[['$40,000', 'IN PROPERTY AND MONEY · FROM BLOW HIMSELF']], src='Dictionary of Canadian Biography · Blow, Thomas Henry', bg='land'),
     ['C68'], ai='Counter rolls to $40,000 over the prairie. 4 s.')
line(2, "Grand architectural plans were drawn up for donated land in the Rosscarrock subdivision.",
     dict(kind='citymap', comms=['ROSSCARROCK'], focus='ROSSCARROCK', pins=['mcdougall'], lower='Rosscarrock', sub='donated land · plans drawn up'),
     ['C24'], ai='Map dives west from downtown to the Rosscarrock outline, which fills gold; faint blueprint lines sketch a campus that never came. 5 s.')
line(2, "City hall promised a hundred and fifty thousand dollars. By nineteen twelve, the college's promoters claimed subscriptions had reached half a million dollars.",
     dict(kind='stats', items=[['$150,000', 'PROMISED BY CITY HALL'], ['$500,000', 'SUBSCRIPTIONS (CLAIMED) · 1912']], src='UCalgary News (2022) · Dictionary of Canadian Biography', bg='town'),
     ['C25', 'C26'], ai='Two counters roll up over the painted street: $150,000 promised, $500,000 claimed. 7 s.')
line(2, "Classes began in October nineteen twelve, in the new Calgary Public Library.",
     dict(kind='citymap', pins=['library'], focus='library', lower='Classes begin', sub='in the new Calgary Public Library · Oct 1912'),
     ['C27'], ai='Map glides to Memorial Park; a pin drops on the library. 5 s.')
line(2, "It had four full-time professors, twenty-four regular students and a hundred and one part-time students, in two faculties, Arts and Law.",
     dict(kind='stats', items=[['4', 'FULL-TIME PROFESSORS'], ['24', 'REGULAR STUDENTS'], ['101', 'PART-TIME STUDENTS']], chip='ARTS · LAW', src='UCalgary News, “Great War marked end of great dream…” (2022)', bg='library'),
     ['C28'], ai='Three counters slam in over a lamplit reading room: 4, 24, 101. 8 s.')
line(2, "But the province refused to give it the power to grant degrees. Running two universities in one province, it said, would doom them both.",
     dict(kind='doc', title='UCalgary News · “Great War marked end of great dream for Calgary\'s first university” (2022)', quote='the financial burden of running two universities in one province would doom them both', src='ucalgary.ca/news, Nov. 10, 2022'),
     ['C19', 'C29'], ai='A red DENIED stamp lands on a degree application; push in on the highlighted reason. 7 s.')
line(2, "Calgary College applied for degree status three times: in nineteen eleven, nineteen thirteen and nineteen fifteen.",
     dict(kind='timeline', from_=1910, to=1916, events=[[1911, 'Applies'], [1913, 'Applies'], [1915, 'Refused again']], src='UCalgary News (2022)'),
     ['C30'], ai='Timeline 1910-1916: three application stamps, each crossed out. 6 s.')
line(2, "Then the real estate market collapsed in nineteen thirteen. War was declared the next year, and enrolment fell fast.",
     dict(kind='town', tod='storm', stalled=True, lower='1913: the crash', sub='1914: war'),
     ['C31'], ai='The painted street goes storm-dark, half-built buildings stall under rain. 6 s.')
line(2, "In May nineteen fourteen, the province appointed a commission: the presidents of three universities, Dalhousie, Toronto and Saskatchewan.",
     dict(kind='stats', items=[['3', 'UNIVERSITY PRESIDENTS'], ['MAY 1914', 'DALHOUSIE · TORONTO · SASKATCHEWAN']], src='Dictionary of Canadian Biography · Blow, Thomas Henry', bg='town'),
     ['C32'], ai='Three silhouetted chairs at a long table, papers stacked; numbers slam in. 7 s.')
line(2, "The commission's answer: the University of Alberta should remain the only university in the province, and Calgary should get a provincial institute of technology and art instead.",
     dict(kind='doc', title='The commission\'s answer (Dictionary of Canadian Biography)', quote='the University of Alberta remain the only university in the province … a publicly funded provincial institute of technology and art be established in Calgary', src='Donald B. Smith, Dictionary of Canadian Biography'),
     ['C33'], ai='Document card; two highlighted lines. 8 s.')
line(2, "Calgary College closed its doors in the late spring of nineteen fifteen.",
     dict(kind='town', tod='night', hero='library', empty=True, lower='Closed', sub='late spring 1915', chip='1915'),
     ['C34'], ai='Night: the library windows go dark one by one; a CLOSED sign swings. 4 s.')
line(2, "That institute is known today as the Southern Alberta Institute of Technology, SAIT. The Dictionary of Canadian Biography calls it the consolation prize.",
     dict(kind='citymap', pins=['sait'], focus='sait', lower='“The consolation prize”', sub='today\'s SAIT'),
     ['C35', 'C36'], ai='Map swings north across the Bow to SAIT; a pin drops on the hill. 7 s.')
line(2, "Was the province right to say no? Yes or no?",
     dict(kind='question', q='Was the province right to say no?', hi=['right'], sub='Yes or no?', bg='library'),
     [], gap=1.2, ai='Hold on the dark library, the question in large type. 4 s.')

# ---------------- CHAPTER 3 · The Branch ----------------
line(3, "The University of Alberta once sold land in Calgary, because it decided its branch here would never grow large enough to use it.",
     dict(kind='hook', bg='land', hook='“Would never grow large enough”', hi=['never'], chip='1950', forsale=True),
     ['C37'], ai='Low drone over an empty prairie lot, a FOR SALE sign swinging; push in fast. 3 s.')
line(3, "To see how that happened, go back to the Normal School.",
     dict(kind='town', tod='day', hero='normal', lower='Back to the Normal School'),
     [], ai='Painted street, the stone school in the morning light. 3 s.')
line(3, "The institute was established in nineteen sixteen. In nineteen twenty-two, a new building went up above the Bow River valley, built for two schools at once: the institute and the Calgary Normal School.",
     dict(kind='town', tod='day', hero='institute', lower='Built for two schools', sub='the Institute + the Normal School · 1922', chip='1922'),
     ['C38', 'C69'], ai='A red-brick Collegiate Gothic hall with sandstone trim on the brow of a river valley; crane rises over the roof. 7 s.')
line(3, "Today, it is called Heritage Hall, a National Historic Site.",
     dict(kind='citymap', pins=['sait'], focus='sait', lower='Heritage Hall', sub='National Historic Site · on today\'s SAIT campus'),
     ['C39'], ai='Map pin pulses on the SAIT campus above the Bow. 4 s.')
line(3, "In nineteen forty-five, the Normal School became a southern extension of the University of Alberta's Faculty of Education.",
     dict(kind='timeline', from_=1940, to=1952, events=[[1945, 'Normal School joins U of A'], [1947, 'Calgary Branch'], [1951, 'Arts & science']], src='University of Calgary Calendar, historical highlights'),
     ['C40'], ai='Timeline scrub 1940s; a seal stamps the year 1945. 6 s.')
line(3, "In nineteen forty-seven, the Calgary Branch of the University of Alberta offered the first two years of a Bachelor of Education degree. Its first director was Doctor Doucette.",
     dict(kind='name', name='Dr. A. L. Doucette', role='First director · Calgary Branch', sub2='1947', bg='town', hat='fedora'),
     ['C41', 'C42'], ai='Silhouette of a 1940s educator in a fedora outside the brick hall (no likeness). 8 s.')
line(3, "In nineteen forty-seven, land was set aside in Hounsfield Heights for a university someday.",
     dict(kind='citymap', comms=['HOUNSFIELD HEIGHTS/BRIAR HILL'], focus='HOUNSFIELD HEIGHTS/BRIAR HILL', lower='Hounsfield Heights', sub='land set aside · 1947'),
     ['C43'], ai='Map: the Hounsfield Heights outline fills gold beside the SAIT pin. 5 s.')
line(3, "In nineteen fifty, that land was exchanged for the site where the campus stands today.",
     dict(kind='citymap', comms=['HOUNSFIELD HEIGHTS/BRIAR HILL', 'UNIVERSITY OF CALGARY'], focus='UNIVERSITY OF CALGARY', swap=True, lower='Swapped', sub='for today\'s campus site · 1950'),
     ['C44'], ai='Map: a gold arrow swings from Hounsfield Heights west to the campus outline, which lights up. 5 s.')
line(3, "And the University of Alberta's board sold all its land south of Twenty-fourth Avenue. The reason, in the University of Calgary's own timeline: the Calgary branch would never grow large enough to use it.",
     dict(kind='doc', title='University of Calgary · historical highlights (1950)', quote='the Calgary Branch of the University of Alberta would never grow large enough to use it', src='University of Calgary Calendar, historical highlights'),
     ['C45'], ai='Document card, the reason highlighted line by line. 9 s.')
line(3, "Then Calgarians pushed for more. In nineteen fifty-one, the Calgary University Committee urged an expansion of the branch, and it succeeded.",
     dict(kind='town', tod='day', hero='institute', letter=True, lower='Calgary University Committee', sub='urges expansion · 1951', chip='1951'),
     ['C46'], ai='A committee table inside the brick hall, a typed letter to the university slides into frame. 7 s.')
line(3, "That year, students could start arts and science degrees here. Commerce followed in nineteen fifty-three.",
     dict(kind='stats', items=[['1951', 'FIRST YEARS OF ARTS & SCIENCE'], ['1953', 'FIRST YEAR OF COMMERCE']], src='University of Calgary Calendar, historical highlights', bg='institute'),
     ['C47'], ai='Two years slam in over the hall. 6 s.')
line(3, "In nineteen fifty-seven, it got a new name: the University of Alberta in Calgary.",
     dict(kind='town', tod='day', hero='institute', sign='UNIVERSITY OF ALBERTA IN CALGARY', lower='A new name', chip='1957'),
     ['C48'], ai='A sign over the door is repainted with a new name. 5 s.')
line(3, "In nineteen fifty-eight, the sod was turned for a new campus, and work crews began levelling the land.",
     dict(kind='campus', tod='day', sod=True, lower='The sod is turned', sub='1958', chip='1958'),
     ['C49'], ai='Wide prairie under big sky; a ceremonial shovel turns the first sod, bulldozers level the ground behind. 6 s.')
line(3, "The first shovelful of soil from that sod turning is still in the university's archives.",
     dict(kind='campus', tod='dusk', sod=True, jar=True, lower='The first shovelful', sub='kept in the university archives'),
     ['C70'], ai='Close on an archive box, a small jar of prairie soil with a typed label, warm light. 4 s.')
line(3, "Near downtown, or out on the prairie: where would you have built it?",
     dict(kind='question', q='Near downtown, or out on the prairie?', hi=['downtown,', 'prairie?'], sub='Where would you have built it?', bg='campus'),
     [], gap=1.2, ai='Hold on the open prairie, the question in large type. 4 s.')

# ---------------- CHAPTER 4 · A University of Its Own ----------------
line(4, "The first degree the University of Calgary ever gave went to a prime minister.",
     dict(kind='hook', bg='campus', build=3, hook='First degree: a prime minister', hi=['prime', 'minister'], chip='1967'),
     ['C50', 'C51'], ai='Fast push-in on a 1960s campus quad, a diploma with a red ribbon spins toward camera. 3 s.')
line(4, "But first, the campus had to open. In nineteen sixty, it did, with two new buildings.",
     dict(kind='campus', tod='day', build=2, lower='The new campus opens', sub='two new buildings · 1960', chip='1960'),
     ['C52'], ai='Time-lapse: two modernist buildings rise on the levelled prairie. 6 s.')
line(4, "That same year, McMahon Stadium opened. The principal was Malcolm Taylor.",
     dict(kind='citymap', pins=['ucalgary', 'mcmahon'], focus='ucalgary', comms=['UNIVERSITY OF CALGARY'], lower='Principal Malcolm Taylor', sub='1960'),
     ['C53', 'C54'], ai='Map: the campus outline and McMahon Stadium pin light up together. 5 s.')
line(4, "By nineteen sixty-two, students could take full degrees here. But it was still a branch of the University of Alberta.",
     dict(kind='campus', tod='day', build=2, lower='Full degrees', sub='still a branch · 1962', chip='1962'),
     ['C55'], ai='Students cross the new quad between the two buildings. 6 s.')
line(4, "Even its name kept changing. It became the University of Alberta, Calgary, in nineteen sixty-one, and the University of Alberta at Calgary in nineteen sixty-four.",
     dict(kind='campus', tod='day', build=2, sign='UNIVERSITY OF ALBERTA AT CALGARY', names=['UNIVERSITY OF ALBERTA IN CALGARY · 1957', 'UNIVERSITY OF ALBERTA, CALGARY · 1961', 'UNIVERSITY OF ALBERTA AT CALGARY · 1964'], lower='Three names in seven years'),
     ['C48', 'C71', 'C74'], ai='The sign over the campus entrance is repainted twice in quick cuts. 7 s.')
line(4, "In nineteen sixty-three, students began a drive for autonomy. Students and staff held protests and awareness campaigns.",
     dict(kind='campus', tod='day', build=2, crowd=True, placards=['AUTONOMY'], lower='The drive for autonomy', chip='1963'),
     ['C56', 'C57'], ai='A crowd of 1960s students with placards reading AUTONOMY on the quad. 7 s.')
line(4, "In a student referendum that year, nearly eighty per cent voted in favour of autonomy.",
     dict(kind='vote', pct=78, items=[['NEARLY 80%', 'VOTED FOR AUTONOMY · STUDENT REFERENDUM, 1963']], src='UCalgary News, “From branch campus to bold beginnings” (2025)'),
     ['C58'], ai='A ballot box; a bar fills to nearly eighty per cent in gold. 5 s.')
line(4, "In nineteen sixty-four, Herb Armstrong was appointed president.",
     dict(kind='name', name='Herb Armstrong', role='Appointed president · 1964', bg='campus', hat='none'),
     ['C59'], ai='Silhouette at a podium on the new campus (no likeness). 4 s.')
line(4, "On May first, nineteen sixty-five, the Calgary campus was granted academic and financial autonomy.",
     dict(kind='timeline', from_=1963, to=1968, events=[[1963, 'Drive begins'], [1965, 'Academic & financial autonomy', 'MAY 1, 1965'], [1966, 'Universities Act'], [1967, 'First convocation']], src='University of Calgary Calendar, historical highlights'),
     ['C60'], ai='Timeline 1963-1968, the May 1965 marker stamps gold. 6 s.')
line(4, "That year, the residence complex and the building now called Craigie Hall were completed.",
     dict(kind='campus', tod='dusk', build=3, lower='The campus grows', sub='residences · Craigie Hall · 1965'),
     ['C72'], ai='Golden hour; new residence blocks and a hall rise beside the first buildings. 5 s.')
line(4, "Then, in nineteen sixty-six, the Universities Act passed, creating the University of Calgary. The university dates its autonomy to April twenty-ninth, nineteen sixty-six.",
     dict(kind='stats', items=[['APRIL 29, 1966', 'THE UNIVERSITY OF CALGARY · AUTONOMY']], src='University of Calgary · Our history; Calendar, historical highlights', bg='campus'),
     ['C61', 'C62'], ai='The date slams in over the campus at golden hour. 8 s.')
line(4, "Its first convocation was held on March twenty-ninth, nineteen sixty-seven. The first degree, a Doctor of the University of Calgary, went to Lester Pearson, then prime minister of Canada.",
     dict(kind='name', name='Lester Pearson', role='Prime minister · first degree', sub2='Convocation, March 29, 1967', bg='campus', hat='none'),
     ['C50', 'C51', 'C63'], ai='Silhouette in academic robes receiving a scroll on a stage (no likeness). 9 s.')
line(4, "It grew fast. From about three thousand two hundred students in the nineteen sixty-five to sixty-six school year, to more than nine thousand by nineteen seventy-three to seventy-four.",
     dict(kind='bars', bars=[['1965–66', 3200, 'ABOUT 3,200'], ['1973–74', 9000, 'MORE THAN 9,000']], unit='STUDENTS', src='UCalgary News, “From branch campus to bold beginnings” (2025) · academic years'),
     ['C64'], ai='Two bars grow from zero: about 3,200 then more than 9,000 students. 7 s.')
line(4, "After nineteen sixty-six, its archivist says, it shifted from a focus on undergraduate teaching to becoming a full research university.",
     dict(kind='campus', tod='dusk', build=3, lit=True, lower='A full research university', sub='after 1966'),
     ['C73'], ai='Dusk campus, lab windows lighting up floor by floor. 6 s.')
line(4, "And the Normal School lives on. The university says it later became its Werklund School of Education.",
     dict(kind='citymap', pins=['mcdougall', 'sait', 'ucalgary'], trail=True, lower='Werklund School of Education', sub='roots: the Normal School'),
     ['C65'], ai='Map: a gold line links downtown, the hill above the Bow and the campus, in order. 6 s.')
line(4, "A school for teachers. A college that could not grant degrees. A branch. And finally, a university of its own.",
     dict(kind='city', shot='drone', tod='dusk', lower='A university of its own', sub='Normal School → Calgary College → the Branch → 1966'),
     ['C3', 'C19', 'C41', 'C61'], ai='Dusk drone over today\'s Calgary toward the downtown skyline. 7 s.')
line(4, "So when did the University of Calgary really begin? The Normal School, Calgary College, or nineteen sixty-six? Drop your thoughts below.",
     dict(kind='question', q='When did it really begin?', hi=['really'], sub='Normal School, Calgary College, or 1966?', bg='map'),
     [], gap=1.2, ai='Hold on the glowing map of the three sites, the question in large type. 5 s.')

# part 4 closing question (reel only): answerable from the reel's own lines
line(4, "Would you have voted for autonomy? Yes or no? Drop your thoughts below.",
     dict(kind='question', q='Would you have voted for autonomy?', hi=['autonomy?'], sub='Yes or no?', bg='campus'),
     [], gap=1.2, ai='Hold on the 1960s campus quad, the question in large type. 4 s.', part_only=True)

# film ending (> 2:00): CTA + end card line
END_FILM = "For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments."
# part endings (reels of 60-75 s: no end card): a "full film" line, then the part's closing question
END_PART = {n: f"That was part {w} of four. The full film is on our YouTube channel." for n, w in [(1, 'one'), (2, 'two'), (3, 'three'), (4, 'four')]}

def chl(ch): return [i for i, l in enumerate(L) if l['ch'] == ch and not l['part_only']]
FILM_LINES = [i for i, l in enumerate(L) if not l['part_only']]
P1HOOK = [i for i, l in enumerate(L) if l['part_only']][0]
# reel cuts: indexes into L (twist-first hook, the chapter's strongest beat, full-film line, closing question)
def idx(ch, offsets): b = chl(ch); return [b[o] for o in offsets]
def find(prefix): return [i for i, l in enumerate(L) if l['text'].startswith(prefix)][0]
PART_LINES = {
    1: [P1HOOK] + [find(p) for p in ["In nineteen oh five, Alberta", "Many Calgarians", "Calgarians fought", "But Calgary did get", "The school opened", "In nineteen twenty-two, the Normal School"]],
    2: [find(p) for p in ["In nineteen twelve, Calgary", "It was called Calgary College", "At one point", "But the province refused", "In May nineteen fourteen", "The commission's answer", "That institute is known"]],
    3: [find(p) for p in ["The University of Alberta once sold", "In nineteen forty-seven, land", "In nineteen fifty, that land", "And the University of Alberta's board", "Then Calgarians pushed", "In nineteen fifty-eight"]],
    4: [find(p) for p in ["The first degree", "But first, the campus", "By nineteen sixty-two", "In nineteen sixty-three", "In a student referendum", "Then, in nineteen sixty-six", "Its first convocation"]],
}
PART_Q = {n: chl(n)[-1] for n in range(1, 5)}
PART_Q[4] = find('Would you have voted')
