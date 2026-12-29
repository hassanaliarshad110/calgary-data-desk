"""Calgary Insight LinkedIn carousels (1080x1350). Slide types: cover, stat, list, split, bars, quote, cta."""
DECKS = {
 '2026-12-29-budget-approved': {
  'src': 'City of Calgary news release, Dec 10, 2026; 2028–2030 rates and the vote as reported by LiveWire Calgary and the Calgary Herald. Compounding by Calgary Insight',
  'slides': [
   {'t':'cover','kicker':'Calgary’s 2027–2030 budget','big':'8–7','title':'Approved, by one vote.','sub':'What council changed, and what it means for a typical home.'},
   {'t':'bars','kicker':'City property tax increase, 2027','unit':'%','dec':1,'rows':[('Proposed',15.0,False),('Approved',12.9,True)],'note':'City property tax revenue from existing properties'},
   {'t':'bars','kicker':'Four years, compounded','unit':'~%','rows':[('Proposed path, 2027–2030',44,False),('Approved path, 2027–2030',43,True)],'note':'2028 to 2030 can be adjusted at yearly reviews'},
   {'t':'split','kicker':'Typical home, 2027: about $37 a month more','a':('+$21','Total property tax (City and provincial)'),'b':('+$16','Water, waste and recycling')},
   {'t':'list','kicker':'$20 billion in capital over four years','title':'Some of what it funds','items':[('$1.7 billion','Pine Creek and Fish Creek wastewater plants'),('$616 million','Water infrastructure, including feedermains'),('$540 million','Roads in poor condition, 2,300+ lane km'),('$464 million','GamePLAN recreation facilities'),('$300 million','Buses for RouteAhead')]},
   {'t':'cta','title':'See the budget, request by request.','sub':'Budget Intelligence, with council’s decision, on Calgary Insight.'}]},
 '2026-12-30-who-311-hears': {
  'src': 'Calgary Insight, “Who Calgary’s 311 Hears”, from City of Calgary 311 open data, Oct 2024 to Sept 2026, and the 2021 Census',
  'slides': [
   {'t':'cover','kicker':'Who Calgary’s 311 hears','title':'The City closes requests about equally fast. It doesn’t hear equally.','sub':'Two years of 311 requests across 195 communities.'},
   {'t':'stat','kicker':'Once a request is made','big':'±1.5%','label':'of the expected 7-day closure rate','body':'In every income and language group, the share of requests closed within 7 days is within 1.5% of what is expected for that type of request.'},
   {'t':'stat','kicker':'But who reports?','big':'~23%','label':'fewer infrastructure reports','body':'Like for like, where about 5% of residents don’t speak English, compared with about 1%. The 95% range is 9% to 33%.'},
   {'t':'bars','kicker':'Fewer reports: most vs fewest non-English speakers','unit':'%','rows':[('Sidewalks',40,True),('Potholes',35,True),('Streetlights',23,True)],'note':'Group comparison, not like for like. Lower in 20 of 21 types'},
   {'t':'quote','kicker':'Read it right','text':'This is a pattern, not a cause. Fewer reports could partly reflect fewer problems, and the City also finds some through its own inspections.'},
   {'t':'cta','title':'12 recommendations. One 12-month pilot plan.','sub':'Findings, limits and the full method on Calgary Insight.'}]},
 '2026-12-31-tourism-stopover': {
  'src': 'Tourism Calgary, Calgary Stopover Program announcement, June 10, 2026',
  'slides': [
   {'t':'cover','kicker':'Calgary’s visitor economy','big':'7 million+','title':'land here and never leave the airport.','sub':'International travellers connecting through Calgary each year.'},
   {'t':'split','kicker':'2025 was a record year','a':('10.5M+','Visitors to Calgary'),'b':('$3.3B','Visitor spending')},
   {'t':'bars','kicker':'The goal: visitor spending, $ billions','unit':'$B','dec':1,'rows':[('2025',3.3,False),('2035 goal',6.0,True)]},
   {'t':'stat','kicker':'International visitor spending','big':'+15.6%','label':'Q1 2026, year over year','body':'International passenger volume at YYC grew 9.6% over the same period.'},
   {'t':'stat','kicker':'One idea being tested','big':'7 days','label':'Calgary Stopover Program pilot','body':'Travellers on eligible WestJet routes can stop in Calgary for up to seven days. The pilot starts with the United Kingdom.'},
   {'t':'cta','title':'What would make you leave the airport?','sub':'Explore the city on Calgary Insight.'}]},
 '2027-01-04-electoral-map': {
  'src': 'Calgary Insight, “Alberta’s new electoral map” (Dec 1, 2026). 2023 votes on the new maps are unofficial estimates',
  'slides': [
   {'t':'cover','kicker':'Alberta’s new electoral map','title':'Same votes. Three maps. Three seat counts.','sub':'The 2023 election’s votes, compared on each one.'},
   {'t':'list','kicker':'2023 votes, seats by map (new maps: estimates)','title':'UCP – NDP','items':[('49 – 38','The 2017 map, 87 seats'),('48 – 41','The commission’s map, 89 seats'),('50 – 41','The adopted map, 91 seats')]},
   {'t':'bars','kicker':'Swing the NDP needs for a majority, in points','unit':'pts','dec':2,'rows':[('Commission’s map',0.45,False),('2017 map',2.46,False),('Adopted map',3.81,True)]},
   {'t':'bars','kicker':'Average distance from the average division size','unit':'%','dec':1,'rows':[('Commission’s map',5.8,False),('Adopted map',7.8,True)],'note':'None on either new map is 25%+ above average'},
   {'t':'stat','kicker':'Why Calgary matters','big':'7 of 7','label':'closest seats are in Calgary','body':'All seven of the province’s closest seats on the adopted map are among Calgary’s 28 electoral divisions.'},
   {'t':'quote','kicker':'What it doesn’t show','text':'The map does not lock either party out. Whether it is unfair is a judgment the evidence informs but does not settle, and it is now before the courts.'},
   {'t':'cta','title':'Check every figure yourself.','sub':'Full study, short version, data and scripts on Calgary Insight.'}]},
}
