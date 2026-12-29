/* Calgary Insight Origins · "Macleod Trail" · one scene file for every format.
 *   film (1920x1080):  render.py scene.js film.mp4 --geo calgary_base.json --param format=wide
 *   reel n (1080x1920): render.py scene.js part1.mp4 --geo calgary_base.json --param part=1   (60-75 s cut, no end card)
 *   thumbnails: --param thumb=wide (1280x720) or --param thumb=1..4 (1080x1920), --stills 0
 * Every name, year and number on screen comes from the audited claims table (package, claims table).
 * EP (inlined by build_scene.py): lines with measured durations, visual specs, reel cuts, end lines.
 */
const EP = {"lines":[{"ch":1,"text":"This Calgary road was once a trail for oxen.","caption":"This Calgary road was once a trail for oxen.","dur":2.439,"gap":null,"v":{"kind":"hook","bg":"map","hook":"This Calgary road was once a trail for oxen","hi":["trail","oxen"],"mac":true,"view":"macHook"},"partOnly":false},{"ch":1,"text":"Today it's Macleod Trail: six to eight lanes, running from downtown Calgary to the south of the city.","caption":"Today it's Macleod Trail: six to eight lanes, running from downtown Calgary to the south of the city.","dur":6.101,"gap":null,"v":{"kind":"strip","tod":"day","lanes":8,"lower":"Macleod Trail today","sub":"six to eight lanes, downtown to the south"},"partOnly":false},{"ch":1,"text":"But it's named for where it once led: a police fort, more than a hundred and fifty kilometres to the south.","caption":"But it's named for where it once led: a police fort, more than a hundred and fifty kilometres to the south.","dur":5.803,"gap":null,"v":{"kind":"route","step":1,"lower":"Named for a fort","sub":"Fort Macleod · more than 150 km south"},"partOnly":false},{"ch":1,"text":"So how did a freight trail across the open prairie become a city highway?","caption":"So how did a freight trail across the open prairie become a city highway?","dur":3.783,"gap":null,"v":{"kind":"citymap","mac":true,"south":true,"view":"macWide","lower":"From freight trail to highway","sub":"Macleod Trail, Calgary"},"partOnly":false},{"ch":1,"text":"This is Calgary Insight Origins. Macleod Trail.","caption":"This is Calgary Insight Origins. Macleod Trail.","dur":3.287,"gap":null,"v":{"kind":"chapter"},"partOnly":false},{"ch":1,"text":"In October eighteen seventy-four, the North West Mounted Police built their first post in what is now Alberta, on an island in the Oldman River.","caption":"In October eighteen seventy-four, the North West Mounted Police built their first post in what is now Alberta, on an island in the Oldman River.","dur":8.981,"gap":null,"v":{"kind":"trail","tod":"dawn","fort":true,"river":true,"chip":"OCTOBER 1874","lower":"The first police post in Alberta","sub":"an island in the Oldman River"},"partOnly":false},{"ch":1,"text":"It was named Fort Macleod, after the officer who led them there, James Macleod.","caption":"It was named Fort Macleod, after the officer who led them there, James Macleod.","dur":4.501,"gap":null,"v":{"kind":"name","name":"James Macleod","role":"North West Mounted Police officer","sub2":"Fort Macleod was named after him","bg":"fort","hat":"cap"},"partOnly":false},{"ch":1,"text":"The next year, eighteen seventy-five, the police built Fort Calgary, where the Bow and Elbow rivers meet.","caption":"The next year, eighteen seventy-five, the police built Fort Calgary, where the Bow and Elbow rivers meet.","dur":6.059,"gap":null,"v":{"kind":"trail","tod":"day","fort":true,"river":true,"chip":"1875","lower":"Fort Calgary","sub":"where the Bow and Elbow rivers meet"},"partOnly":false},{"ch":1,"text":"The route between the two forts became known as the Macleod Trail.","caption":"The route between the two forts became known as the Macleod Trail.","dur":3.423,"gap":null,"v":{"kind":"route","step":2,"lower":"The Macleod Trail","sub":"Fort Macleod ↔ Fort Calgary"},"partOnly":false},{"ch":1,"text":"But that route followed part of a much older one. The City of Calgary says Indigenous groups used it for more than a thousand years, and a Blackfeet chief, Brings-Down-the-Sun, called it the Old North Trail.","caption":"But that route followed part of a much older one. The City of Calgary says Indigenous groups used it for more than a thousand years, and a Blackfeet chief, Brings-Down-the-Sun, called it the Old North Trail.","dur":11.692,"gap":null,"v":{"kind":"trail","tod":"dawn","oldtrail":true,"chip":"THE OLD NORTH TRAIL","lower":"A much older trail","sub":"used for more than a thousand years","src":"Sources: City of Calgary, Eighth Street SE & the Old North Trail · Alberta Sweetgrass (2011)"},"partOnly":false},{"ch":1,"text":"But the goods that travelled on it came from much farther away.","caption":"But the goods that travelled on it came from much farther away.","dur":3.054,"gap":null,"v":{"kind":"route","step":3,"zoom":true,"lower":"Much farther away","sub":"south, across the border"},"partOnly":false},{"ch":1,"text":"Steamboats carried freight up the Missouri River as far as they could go: Fort Benton, in Montana.","caption":"Steamboats carried freight up the Missouri River as far as they could go: Fort Benton, in Montana.","dur":5.568,"gap":null,"v":{"kind":"trail","tod":"day","steam":true,"chip":"FORT BENTON, MONTANA","lower":"The end of the river","sub":"steamboats could go no farther"},"partOnly":false},{"ch":1,"text":"There, the I G Baker company assembled bull trains to move goods north to Fort Whoop-Up, and then west to Fort Macleod.","caption":"There, the I G Baker company assembled bull trains to move goods north to Fort Whoop-Up, and then west to Fort Macleod.","dur":7.205,"gap":null,"v":{"kind":"route","step":4,"lower":"North by bull train","sub":"Fort Benton → Fort Whoop-Up → Fort Macleod"},"partOnly":false},{"ch":1,"text":"And the Macleod Trail was the last leg, north to Calgary.","caption":"And the Macleod Trail was the last leg, north to Calgary.","dur":3.243,"gap":null,"v":{"kind":"route","step":5,"lower":"The last leg","sub":"Fort Macleod → Calgary"},"partOnly":false},{"ch":1,"text":"A bull train was a slow parade: wagons hitched three in a row, pulled by a team of oxen.","caption":"A bull train was a slow parade: wagons hitched three in a row, pulled by a team of oxen.","dur":5.419,"gap":null,"v":{"kind":"trail","tod":"day","oxen":true,"lower":"A bull train","sub":"wagons hitched three in a row"},"partOnly":false},{"ch":1,"text":"The Fort Macleod Gazette reports that in the trail's busiest years, trains of about a hundred and thirty oxen and thirty wagons made the trip to Calgary every summer.","caption":"The Fort Macleod Gazette reports that in the trail's busiest years, trains of about a hundred and thirty oxen and thirty wagons made the trip to Calgary every summer.","dur":9.195,"gap":null,"v":{"kind":"stats","bg":"oxen","items":[["~130","oxen"],["~30","wagons"]],"chip":"EVERY SUMMER","src":"Fort Macleod Gazette, 2018"},"partOnly":false},{"ch":1,"text":"They moved only about sixteen to nineteen kilometres a day.","caption":"They moved only about sixteen to nineteen kilometres a day.","dur":3.221,"gap":null,"v":{"kind":"trail","tod":"dusk","oxen":true,"chip":"16–19 KM A DAY","lower":"Slow going","sub":"converted from 10 to 12 miles a day"},"partOnly":false},{"ch":1,"text":"And they ran only in summer, when there was grass for the oxen to eat.","caption":"And they ran only in summer, when there was grass for the oxen to eat.","dur":3.733,"gap":null,"v":{"kind":"trail","tod":"day","oxen":true,"grass":true,"lower":"Summer only","sub":"the oxen needed grass"},"partOnly":false},{"ch":1,"text":"Would you have walked the trail beside an ox team? Yes or no?","caption":"Would you have walked the trail beside an ox team? Yes or no?","dur":3.579,"gap":2.0,"v":{"kind":"question","q":"Would you have walked beside an ox team?","hi":["ox","team?"],"sub":"Yes or no?","bg":"oxen"},"partOnly":false},{"ch":2,"text":"Before the railway, this trail was the only wagon and stagecoach route between Fort Macleod and Calgary.","caption":"Before the railway, this trail was the only wagon and stagecoach route between Fort Macleod and Calgary.","dur":5.749,"gap":null,"v":{"kind":"hook","bg":"coach","hook":"Calgary's only road to Fort Macleod","hi":["only","road"]},"partOnly":true},{"ch":2,"text":"Freight was slow. Passengers and the mail went by stagecoach.","caption":"Freight was slow. Passengers and the mail went by stagecoach.","dur":3.818,"gap":null,"v":{"kind":"trail","tod":"day","coach":true,"lower":"The stagecoach","sub":"passengers and the mail"},"partOnly":false},{"ch":2,"text":"The Alberta Register of Historic Places says the Macleod Trail was the only horse, wagon and stagecoach route linking Fort Macleod to the north, until the railway came in the eighteen eighties.","caption":"The Alberta Register of Historic Places says the Macleod Trail was the only horse, wagon and stagecoach route linking Fort Macleod to the north, until the railway came in the eighteen eighties.","dur":11.139,"gap":null,"v":{"kind":"doc","title":"Government of Alberta · Alberta Register of Historic Places · Macleod Trail Cultural Landscape","quote":"the only horse, wagon and stagecoach route available to connect Fort Macleod with northern destinations before the availability of railroad service in Western Canada…","size":1,"src":"Alberta Register of Historic Places (HeRMIS), Macleod Trail Cultural Landscape, Okotoks"},"partOnly":false},{"ch":2,"text":"One service, run by I G Baker, linked Fort Benton, Fort Macleod and Calgary from eighteen eighty-two.","caption":"One service, run by I G Baker, linked Fort Benton, Fort Macleod and Calgary from eighteen eighty-two.","dur":6.379,"gap":null,"v":{"kind":"route","step":5,"coachdot":true,"chip":"FROM 1882","lower":"A stagecoach line","sub":"Fort Benton · Fort Macleod · Calgary"},"partOnly":false},{"ch":2,"text":"Unlike the bull trains, stagecoaches could run all year round.","caption":"Unlike the bull trains, stagecoaches could run all year round.","dur":3.627,"gap":null,"v":{"kind":"trail","tod":"storm","coach":true,"snow":true,"lower":"All year round","sub":"even in winter"},"partOnly":false},{"ch":2,"text":"A coach covered about forty-eight kilometres a day.","caption":"A coach covered about forty-eight kilometres a day.","dur":2.731,"gap":null,"v":{"kind":"trail","tod":"day","coach":true,"chip":"~48 KM A DAY","lower":"Faster than oxen","sub":"converted from about 30 miles a day"},"partOnly":false},{"ch":2,"text":"Even so, the trip between Fort Macleod and Calgary took two to three days.","caption":"Even so, the trip between Fort Macleod and Calgary took two to three days.","dur":4.293,"gap":null,"v":{"kind":"trail","tod":"dusk","coach":true,"chip":"2–3 DAYS","lower":"Two to three days","sub":"Fort Macleod to Calgary"},"partOnly":false},{"ch":2,"text":"So the trail needed stopping houses, where travellers could rest and the coach could change its horses.","caption":"So the trail needed stopping houses, where travellers could rest and the coach could change its horses.","dur":5.417,"gap":null,"v":{"kind":"trail","tod":"dusk","stop":true,"coach":true,"halted":true,"lower":"Stopping houses","sub":"rest for travellers, fresh horses"},"partOnly":false},{"ch":2,"text":"The Gazette counts five of them along the route.","caption":"The Gazette counts five of them along the route.","dur":2.261,"gap":null,"v":{"kind":"route","step":5,"stops":5,"lower":"Five stopping houses","sub":"positions on the map are schematic"},"partOnly":false},{"ch":2,"text":"One stood where Okotoks is today. John MacMillan opened a stopping house there in the early eighteen eighties.","caption":"One stood where Okotoks is today. John MacMillan opened a stopping house there in the early eighteen eighties.","dur":6.023,"gap":null,"v":{"kind":"name","name":"John MacMillan","role":"opened a stopping house","sub2":"where Okotoks is today · early 1880s","bg":"stop","hat":"fedora"},"partOnly":false},{"ch":2,"text":"By eighteen eighty-four, the Okotoks post office was inside his stopping house.","caption":"By eighteen eighty-four, the Okotoks post office was inside his stopping house.","dur":4.651,"gap":null,"v":{"kind":"trail","tod":"day","stop":true,"mail":true,"chip":"BY 1884","lower":"A post office inside","sub":"Okotoks, in the MacMillan stopping house"},"partOnly":false},{"ch":2,"text":"And the fare? In eighteen eighty-four, a ticket from Calgary to Fort Macleod cost fifteen dollars.","caption":"And the fare? In eighteen eighty-four, a ticket from Calgary to Fort Macleod cost fifteen dollars.","dur":5.947,"gap":null,"v":{"kind":"stats","bg":"coach","items":[["$15","Calgary to Fort Macleod, 1884"]],"chip":"THE FARE","src":"Fort Macleod Gazette, 2018"},"partOnly":false},{"ch":2,"text":"A trunk cost five dollars more.","caption":"A trunk cost five dollars more.","dur":1.835,"gap":null,"v":{"kind":"stats","bg":"coach","items":[["$15","the ticket"],["+$5","a trunk"]],"chip":"THE FARE","src":"Fort Macleod Gazette, 2014"},"partOnly":false},{"ch":2,"text":"Then came the railway. The Canadian Pacific Railway reached Calgary in eighteen eighty-three.","caption":"Then came the railway. The Canadian Pacific Railway reached Calgary in eighteen eighty-three.","dur":5.139,"gap":null,"v":{"kind":"trail","tod":"day","rail":true,"chip":"1883","lower":"The railway arrives","sub":"Canadian Pacific Railway, Calgary"},"partOnly":false},{"ch":2,"text":"Historian Bill Dunn, quoted in the Gazette, says the last bull team left Fort Benton bound for Fort Macleod in eighteen eighty-five.","caption":"Historian Bill Dunn, quoted in the Gazette, says the last bull team left Fort Benton bound for Fort Macleod in eighteen eighty-five.","dur":7.744,"gap":null,"v":{"kind":"trail","tod":"dusk","oxen":true,"last":true,"chip":"1885","lower":"The last bull team","sub":"Fort Benton to Fort Macleod"},"partOnly":false},{"ch":2,"text":"And after a railway was built through Okotoks in eighteen ninety-two, the old trail largely fell out of use.","caption":"And after a railway was built through Okotoks in eighteen ninety-two, the old trail largely fell out of use.","dur":6.08,"gap":null,"v":{"kind":"trail","tod":"day","rail":true,"fade":true,"chip":"1892","lower":"The trail falls quiet","sub":"a railway through Okotoks"},"partOnly":false},{"ch":2,"text":"As Dunn put it: The thing that many people rejoiced in, which was the railway, was the thing that put the Macleod Trail out of business.","caption":"As Dunn put it: The thing that many people rejoiced in, which was the railway, was the thing that put the Macleod Trail out of business.","dur":7.509,"gap":null,"v":{"kind":"doc","title":"Fort Macleod Gazette · “Old Macleod Trail is historic route” (2018)","quote":"The thing that many people rejoiced in, which was the railway, was the thing that put the Macleod Trail out of business.","src":"Historian Bill Dunn, quoted in the Fort Macleod Gazette, May 18, 2018"},"partOnly":false},{"ch":2,"text":"Stagecoach or train: which would you have taken?","caption":"Stagecoach or train: which would you have taken?","dur":2.645,"gap":2.0,"v":{"kind":"question","q":"Stagecoach or train: which would you take?","hi":["stagecoach","train:"],"sub":"One word 👇","bg":"coach"},"partOnly":false},{"ch":3,"text":"Part of the first Macleod Trail in Calgary has another name today: Spiller Road.","caption":"Part of the first Macleod Trail in Calgary has another name today: Spiller Road.","dur":4.651,"gap":null,"v":{"kind":"hook","bg":"sign","hook":"Part of the old trail, renamed","hi":["renamed"]},"partOnly":true},{"ch":3,"text":"So where did the old trail end?","caption":"So where did the old trail end?","dur":1.557,"gap":null,"v":{"kind":"citymap","comms":["RAMSAY","INGLEWOOD"],"view":"macEnd","lower":"The trail's end","sub":"Ramsay and Inglewood, today's communities"},"partOnly":false},{"ch":3,"text":"Alberta Sweetgrass reports that the first settler in Ramsay and Inglewood was a Métis man, Antonie Godin, who lived at the end of the trail.","caption":"Alberta Sweetgrass reports that the first settler in Ramsay and Inglewood was a Métis man, Antonie Godin, who lived at the end of the trail.","dur":8.205,"gap":null,"v":{"kind":"name","name":"Antonie Godin","role":"Métis settler","sub2":"lived at the end of the trail","bg":"homestead","hat":"wide","src":"Sources: Alberta Sweetgrass (2011) · City of Calgary, Eighth Street SE & the Old North Trail"},"partOnly":false},{"ch":3,"text":"He homesteaded there in eighteen seventy-six.","caption":"He homesteaded there in eighteen seventy-six.","dur":2.493,"gap":null,"v":{"kind":"trail","tod":"dawn","cabin":true,"chip":"1876","lower":"A homestead","sub":"at the trail's end","src":"Sources: Alberta Sweetgrass (2011) · City of Calgary, Eighth Street SE & the Old North Trail"},"partOnly":false},{"ch":3,"text":"In eighteen eighty, the land was sold to Louis and Angelique Roselle.","caption":"In eighteen eighty, the land was sold to Louis and Angelique Roselle.","dur":3.733,"gap":null,"v":{"kind":"trail","tod":"day","cabin":true,"chip":"1880","lower":"Sold","sub":"to Louis and Angelique Roselle"},"partOnly":false},{"ch":3,"text":"Then, in eighteen eighty-three, with the railway arriving, it was sold for ten thousand dollars to an agent for Wesley Orr.","caption":"Then, in eighteen eighty-three, with the railway arriving, it was sold for ten thousand dollars to an agent for Wesley Orr.","dur":7.211,"gap":null,"v":{"kind":"stats","bg":"cabin","items":[["$10,000","sold to an agent for Wesley Orr, 1883"]],"chip":"1883","src":"City of Calgary, Eighth Street SE & the Old North Trail"},"partOnly":false},{"ch":3,"text":"In eighteen eighty-seven, Wesley Orr named his part of the Macleod Trail Orr Street.","caption":"In eighteen eighty-seven, Wesley Orr named his part of the Macleod Trail Orr Street.","dur":4.843,"gap":null,"v":{"kind":"trail","tod":"day","signs":["MACLEOD TRAIL","ORR STREET"],"chip":"1887","lower":"Orr Street","sub":"a new name for his part of the trail"},"partOnly":false},{"ch":3,"text":"In nineteen sixty-seven, it was named again: Spiller Road, after Edward Vincent Spiller.","caption":"In nineteen sixty-seven, it was named again: Spiller Road, after Edward Vincent Spiller.","dur":5.525,"gap":null,"v":{"kind":"trail","tod":"day","signs":["ORR STREET","SPILLER ROAD"],"modern":true,"chip":"1967","lower":"Spiller Road","sub":"after Edward Vincent Spiller"},"partOnly":false},{"ch":3,"text":"And the trail's northern section was renamed Eighth Street, to match the city's grid.","caption":"And the trail's northern section was renamed Eighth Street, to match the city's grid.","dur":4.459,"gap":null,"v":{"kind":"trail","tod":"day","signs":["SPILLER ROAD","8 STREET SE"],"modern":true,"lower":"Eighth Street","sub":"to match the city's grid"},"partOnly":false},{"ch":3,"text":"So today's Macleod Trail isn't the exact line of the old trail. Before nineteen sixty-seven, it followed what is now Spiller Road.","caption":"So today's Macleod Trail isn't the exact line of the old trail. Before nineteen sixty-seven, it followed what is now Spiller Road.","dur":7.647,"gap":null,"v":{"kind":"citymap","mac":true,"comms":["RAMSAY","INGLEWOOD"],"view":"macEnd","spiller":true,"lower":"The route before 1967","sub":"today's Spiller Road"},"partOnly":false},{"ch":3,"text":"The old trail did get remembered, though.","caption":"The old trail did get remembered, though.","dur":2.133,"gap":null,"v":{"kind":"trail","tod":"dusk","marker":true,"lower":"Remembering the trail","sub":"Fort Macleod to Calgary"},"partOnly":false},{"ch":3,"text":"Guy Weadick, a founder of the Calgary Stampede, planted the idea of marking the old trail.","caption":"Guy Weadick, a founder of the Calgary Stampede, planted the idea of marking the old trail.","dur":5.44,"gap":null,"v":{"kind":"name","name":"Guy Weadick","role":"a founder of the Calgary Stampede","sub2":"planted the idea of trail markers","bg":"marker","hat":"cowboy"},"partOnly":false},{"ch":3,"text":"By twenty twenty-three, twenty-one wagon-wheel markers stood along the old route, from Fort Macleod to Calgary.","caption":"By twenty twenty-three, twenty-one wagon-wheel markers stood along the old route, from Fort Macleod to Calgary.","dur":6.421,"gap":null,"v":{"kind":"route","step":5,"wheels":21,"lower":"Twenty-one markers","sub":"positions on the map are schematic"},"partOnly":false},{"ch":3,"text":"The last one went up in Calgary in July twenty twenty-three, in Ramsay, near the MacDonald Bridge, close to where the trail once ended.","caption":"The last one went up in Calgary in July twenty twenty-three, in Ramsay, near the MacDonald Bridge, close to where the trail once ended.","dur":8.277,"gap":null,"v":{"kind":"trail","tod":"day","marker":true,"bridge":true,"chip":"JULY 2023","lower":"The last marker","sub":"Ramsay, near the MacDonald Bridge"},"partOnly":false},{"ch":3,"text":"Have you seen the wagon wheel in Ramsay? Yes or no?","caption":"Have you seen the wagon wheel in Ramsay? Yes or no?","dur":3.408,"gap":2.0,"v":{"kind":"question","q":"Have you seen the wagon wheel in Ramsay?","hi":["wagon","wheel"],"sub":"Yes or no?","bg":"marker"},"partOnly":false},{"ch":4,"text":"On this Calgary road, drivers briefly cross over to the left side.","caption":"On this Calgary road, drivers briefly cross over to the left side.","dur":3.819,"gap":null,"v":{"kind":"hook","bg":"ddi","hook":"Here, drivers cross to the left side","hi":["left","side"]},"partOnly":true},{"ch":4,"text":"From nineteen forty-nine to nineteen fifty-eight, the Chinook Drive-In stood on Macleod Trail, less than a kilometre south of what were then the city limits.","caption":"From nineteen forty-nine to nineteen fifty-eight, the Chinook Drive-In stood on Macleod Trail, less than a kilometre south of what were then the city limits.","dur":8.853,"gap":null,"v":{"kind":"strip","tod":"night","era":"1950","drivein":true,"chip":"1949–1958","lower":"The Chinook Drive-In","sub":"just south of the then city limits"},"partOnly":false},{"ch":4,"text":"On August sixteenth, nineteen sixty, the first section of Chinook Centre opened on the site of that drive-in and a neighbouring one.","caption":"On August sixteenth, nineteen sixty, the first section of Chinook Centre opened on the site of that drive-in and a neighbouring one.","dur":7.331,"gap":null,"v":{"kind":"strip","tod":"day","era":"1960","mall":true,"chip":"AUG. 16, 1960","lower":"Chinook Centre","sub":"on the site of the drive-ins"},"partOnly":false},{"ch":4,"text":"Downtown, Macleod Trail begins as a one-way street for northbound traffic, passing City Hall, Olympic Plaza and the Stampede grounds.","caption":"Downtown, Macleod Trail begins as a one-way street for northbound traffic, passing City Hall, Olympic Plaza and the Stampede grounds.","dur":8.477,"gap":null,"v":{"kind":"citymap","mac":true,"view":"macDown","pins":["cityhall","stampede"],"oneway":true,"lower":"Downtown","sub":"one way, northbound"},"partOnly":false},{"ch":4,"text":"In all, it runs about twenty-eight kilometres, as part of Highway Two A, until it merges into Highway Two.","caption":"In all, it runs about twenty-eight kilometres, as part of Highway Two A, until it merges into Highway Two.","dur":5.982,"gap":null,"v":{"kind":"citymap","mac":true,"south":true,"view":"macWide","shield":true,"lower":"About 28 km","sub":"part of Highway 2A, merging into Highway 2"},"partOnly":false},{"ch":4,"text":"And in twenty seventeen, it got something new to Canada.","caption":"And in twenty seventeen, it got something new to Canada.","dur":3.093,"gap":null,"v":{"kind":"strip","tod":"day","lanes":8,"lower":"Something new","sub":"2017"},"partOnly":false},{"ch":4,"text":"On August thirteenth, twenty seventeen, Canada's first diverging diamond interchange opened at Macleod Trail and a hundred and sixty-second Avenue.","caption":"On August thirteenth, twenty seventeen, Canada's first diverging diamond interchange opened at Macleod Trail and a hundred and sixty-second Avenue.","dur":9.122,"gap":null,"v":{"kind":"ddi","chip":"AUG. 13, 2017","lower":"Canada's first","sub":"diverging diamond interchange · Macleod Trail & 162 Avenue"},"partOnly":false},{"ch":4,"text":"On it, two directions of traffic temporarily cross to the left side of the road.","caption":"On it, two directions of traffic temporarily cross to the left side of the road.","dur":4.205,"gap":null,"v":{"kind":"ddi","cross":true,"lower":"Cross to the left","sub":"two directions of traffic"},"partOnly":false},{"ch":4,"text":"That lets left turns happen without crossing oncoming traffic.","caption":"That lets left turns happen without crossing oncoming traffic.","dur":3.277,"gap":null,"v":{"kind":"ddi","cross":true,"turn":true,"lower":"Left turns, no crossing","sub":"turning cars never cut across oncoming traffic"},"partOnly":false},{"ch":4,"text":"The City says that in its first five years, injury collisions there fell by seventy-five per cent, and total collisions by thirty-eight per cent.","caption":"The City says that in its first five years, injury collisions there fell by seventy-five per cent, and total collisions by thirty-eight per cent.","dur":8.405,"gap":null,"v":{"kind":"stats","bg":"ddi","items":[["−75%","injury collisions"],["−38%","total collisions"]],"chip":"FIRST FIVE YEARS","src":"City of Calgary newsroom, June 14, 2023"},"partOnly":false},{"ch":4,"text":"So the next time you drive Macleod Trail, remember where it was headed.","caption":"So the next time you drive Macleod Trail, remember where it was headed.","dur":3.755,"gap":null,"v":{"kind":"citymap","mac":true,"south":true,"view":"macWide","lower":"Remember where it was headed","sub":"to Fort Macleod"},"partOnly":false},{"ch":4,"text":"It was once a freight trail to a fort, walked by oxen and crossed by stagecoaches, and its first Calgary stretch was renamed twice.","caption":"It was once a freight trail to a fort, walked by oxen and crossed by stagecoaches, and its first Calgary stretch was renamed twice.","dur":8.256,"gap":null,"v":{"kind":"trail","tod":"dusk","oxen":true,"coach":true,"lower":"Oxen, stagecoaches, new names","sub":"the story of Macleod Trail"},"partOnly":false},{"ch":4,"text":"And part of that old trail is still here, under another name: Spiller Road.","caption":"And part of that old trail is still here, under another name: Spiller Road.","dur":4.053,"gap":null,"v":{"kind":"trail","tod":"dusk","signs":["SPILLER ROAD"],"modern":true,"lower":"Still here","sub":"Spiller Road"},"partOnly":false},{"ch":4,"text":"Have you driven the crossover on Macleod Trail? Yes or no?","caption":"Have you driven the crossover on Macleod Trail? Yes or no?","dur":3.685,"gap":2.0,"v":{"kind":"question","q":"Have you driven the crossover on Macleod Trail?","hi":["crossover"],"sub":"Yes or no?","bg":"ddi"},"partOnly":true},{"ch":4,"text":"Which surprised you most: the oxen, the stagecoach, or the road's old name?","caption":"Which surprised you most: the oxen, the stagecoach, or the road's old name?","dur":4.331,"gap":1.3,"v":{"kind":"question","q":"Oxen, stagecoach or the old name?","hi":["oxen,","stagecoach"],"sub":"Which surprised you most?","bg":"oxen"},"partOnly":false}],"endFilm":{"text":"For more Calgary stories, studies and analysis, visit calgary insight dot c a. Follow Calgary Insight for more, and tell us what you think in the comments.","caption":"For more Calgary stories, studies and analysis, visit calgaryinsight.ca. Follow Calgary Insight for more, and tell us what you think in the comments.","dur":8.763},"endPart":{"1":{"text":"That was part one of four. The full film is on our YouTube channel.","caption":"That was part one of four. The full film is on our YouTube channel.","dur":3.863},"2":{"text":"That was part two of four. The full film is on our YouTube channel.","caption":"That was part two of four. The full film is on our YouTube channel.","dur":3.884},"3":{"text":"That was part three of four. The full film is on our YouTube channel.","caption":"That was part three of four. The full film is on our YouTube channel.","dur":3.927},"4":{"text":"That was part four of four. The full film is on our YouTube channel.","caption":"That was part four of four. The full film is on our YouTube channel.","dur":3.884}},"chTitles":{"1":"The Road to Fort Benton","2":"Stagecoach Days","3":"The Trail's End","4":"Macleod Trail Today"},"partLines":{"1":[0,1,2,11,12,14,15,16,17],"2":[19,20,23,24,25,26,30,31,32,34],"3":[37,38,43,44,45,46,48,50],"4":[52,57,58,59,60,61,62,63]},"partQ":{"1":18,"2":36,"3":51,"4":65},"thumbText":{"film":"It was once a trail for oxen","1":"It was once a trail for oxen","2":"Calgary's only road to Fort Macleod","3":"Part of the old trail, renamed","4":"Drivers cross to the left"},"thumbHi":{"film":["trail","oxen"],"1":["trail","oxen"],"2":["only","road"],"3":["renamed"],"4":["left"]}};
{ const P2 = CanvasRenderingContext2D.prototype, A = P2.arc, El = P2.ellipse; P2.arc = function (x, y, r, a0, a1, cc) { return A.call(this, x, y, Math.max(0, r || 0), a0, a1, cc); }; P2.ellipse = function (x, y, rx, ry, ...o) { return El.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...o); }; }
const P = window.PARAMS || {};
const THUMB = P.thumb || '';
const PART = +(P.part || (THUMB && THUMB !== 'wide' ? THUMB : 0)) || 0;
const WIDE = P.format === 'wide' || THUMB === 'wide';
const W = THUMB === 'wide' ? 1280 : WIDE ? 1920 : 1080, H = THUMB === 'wide' ? 720 : WIDE ? 1080 : 1920;
const SC = W / (WIDE ? 1920 : 1080);
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const GOLD = '#f2b632', NAVY = '#0b1f3a', CREAM = '#f3ead7', COPPER = '#c8743a', ORANGE = '#F7931E', RED = '#e0523f';
const CH_TITLES = EP.chTitles;
const OSM = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SCHEM = 'Schematic · positions approximate';

// ---------- timeline: which lines this file uses ----------
// film: every line + the CTA/end-card line. Reel n: its cut of approved lines, the "full film" line, then the closing question (last).
let LINES, ENDLINE = null;
if (PART) {
  LINES = EP.partLines[PART].map(i => EP.lines[i]).concat([Object.assign({ ch: PART, v: { kind: 'fullfilm' }, gap: .7 }, EP.endPart[PART]), EP.lines[EP.partQ[PART]]]);
} else { LINES = EP.lines.filter(l => !l.partOnly); ENDLINE = EP.endFilm; }
const scriptLines = LINES.map((l, k) => ({ text: l.text, dur: l.dur, gapAfter: (PART && k === LINES.length - 1) ? undefined : (l.gap ?? undefined), caption: l.caption }))
  .concat(ENDLINE ? [{ text: ENDLINE.text, dur: ENDLINE.dur, caption: ENDLINE.caption }] : []);
const S = M.script(scriptLines, { lead: .3, gap: PART ? 1.0 : 1.3, tail: PART ? 1.6 : 4.2 });
const sc = S.scenes;
const HAS_END = !!ENDLINE;

// captions: each line split into short chunks, timed by character share of the measured line
const CHUNKS = [];
sc.forEach(s => {
  const words = s.caption.split(/\s+/), max = WIDE ? 13 : 8, parts = []; let cur = [];
  words.forEach((w, i) => { cur.push(w); const end = /[.,?!:;]$/.test(w); if (cur.length >= max || (end && cur.length >= (WIDE ? 6 : 4)) || i === words.length - 1) { parts.push(cur.join(' ')); cur = []; } });
  const tot = parts.reduce((a, p) => a + p.length, 0); let t = s.start;
  parts.forEach(p => { const d = s.speech * p.length / tot; CHUNKS.push({ a: t, b: t + d + (p === parts[parts.length - 1] ? .15 : 0), s: p }); t += d; });
});
const capAt = t => { const c = CHUNKS.find(c => t >= c.a && t < c.b); return c ? c.s : ''; };
window.CAPTIONS = () => CHUNKS.map(c => c.s);

// ---------- small helpers ----------
const rngv = (seed, i) => { const r = M.rng(seed * 977 + i * 31 + 7); r(); return r(); };
const clamp01 = x => Math.max(0, Math.min(1, x));
const fr = x => ((x % 1) + 1) % 1;
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const SKY = {
  dawn: ['#2b3a5e', '#d9895a', '#f6c98a'], day: ['#3f78b5', '#8fbbe0', '#dbe9f2'], dusk: ['#1d2340', '#7a4a63', '#e39a5c'],
  night: ['#05080f', '#0d1830', '#1c2b48'], storm: ['#3a4250', '#6c7684', '#a9b2bd'], autumn: ['#4f79a6', '#b9c9d6', '#efd9b0'],
};
const GROUND = {
  dawn: ['#7d6a3c', '#a88c4c', '#c9a65a'], day: ['#6f7d3c', '#97a24e', '#c2b45e'], dusk: ['#3d3424', '#5e4b2e', '#7f6436'],
  night: ['#0d1118', '#141b24', '#1b2430'], storm: ['#b9c2cb', '#d6dde3', '#eef3f8'], autumn: ['#7a5f30', '#a7823e', '#c8a253'],
};
function skyFill(c, tod, y1) { const s = SKY[tod] || SKY.day, g = c.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, s[0]); g.addColorStop(.65, s[1]); g.addColorStop(1, s[2]); c.fillStyle = g; c.fillRect(0, 0, W, y1 + 2); }

// mountains: deterministic jagged ridge across a width larger than the frame (for parallax)
function ridge(seed, n, amp) { const r = M.rng(seed), pts = []; for (let i = 0; i <= n; i++) pts.push(r() * amp * (.45 + .55 * Math.abs(Math.sin(i * 1.7 + seed)))); return pts; }
const R1 = ridge(11, 46, 1), R2 = ridge(23, 30, 1), R3 = ridge(37, 22, 1);
function drawRidge(c, pts, baseY, amp, off, color, snow, widthK = 1.6) {
  const span = W * widthK, step = span / (pts.length - 1), x0 = -W * (widthK - 1) / 2 - off;
  c.beginPath(); c.moveTo(x0, baseY + 2);
  pts.forEach((p, i) => c.lineTo(x0 + i * step, baseY - p * amp)); c.lineTo(x0 + span, baseY + 2); c.closePath(); c.fillStyle = color; c.fill();
  if (snow) { c.save(); c.clip(); c.fillStyle = snow; pts.forEach((p, i) => { if (p > .55) { const x = x0 + i * step, y = baseY - p * amp; c.beginPath(); c.moveTo(x, y); c.lineTo(x - step * .45, y + amp * .16); c.lineTo(x + step * .45, y + amp * .16); c.closePath(); c.fill(); } }); c.restore(); }
}
function hills(c, baseY, amp, off, color, freq, seed) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) { const X = x + off; c.lineTo(x, baseY - amp * (.5 + .3 * Math.sin(X * freq + seed) + .2 * Math.sin(X * freq * 2.3 + seed * 2))); } c.lineTo(W, H); c.closePath(); c.fillStyle = color; c.fill(); }

// animals (silhouettes; legs swing with gait phase)
function cow(c, x, y, s, ph, col = '#1a1410', dir = 1) {
  c.save(); c.translate(x, y); c.scale(s * dir, s); c.fillStyle = col;
  c.beginPath(); c.ellipse(0, -22, 30, 14, 0, 0, 7); c.fill();                          // body
  c.beginPath(); c.ellipse(32, -28, 10, 7, .5, 0, 7); c.fill();                         // head
  c.fillRect(24, -34, 4, 6); c.fillRect(34, -36, 3, 5);                                  // horns / ears
  const sw = Math.sin(ph) * 6; c.lineWidth = 5; c.strokeStyle = col; c.lineCap = 'round';
  [[-20, sw], [-12, -sw], [14, -sw], [22, sw]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -14); c.lineTo(lx + d, 2); c.stroke(); });
  c.beginPath(); c.moveTo(-30, -24); c.quadraticCurveTo(-38, -14, -35, -4); c.lineWidth = 2; c.stroke(); c.restore();
}
function horse(c, x, y, s, ph, col = '#1b130d', dir = 1, big = false) {
  c.save(); c.translate(x, y); c.scale(s * dir * (big ? 1.2 : 1), s * (big ? 1.2 : 1)); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -36, 30, 12, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(22, -42); c.lineTo(38, -64); c.lineTo(48, -60); c.lineTo(30, -36); c.closePath(); c.fill();   // neck
  c.beginPath(); c.ellipse(48, -62, 10, 5, .6, 0, 7); c.fill();
  const sw = Math.sin(ph) * 10; c.lineWidth = 5;
  [[-20, sw], [-12, -sw], [16, -sw], [24, sw]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -28); c.lineTo(lx + d * .6, -12); c.lineTo(lx + d, 2); c.stroke(); });
  c.beginPath(); c.moveTo(-30, -38); c.quadraticCurveTo(-44, -30, -40, -14); c.lineWidth = 4; c.stroke(); c.restore();
}
function bison(c, x, y, s, col = '#120d09') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-34, -6); c.quadraticCurveTo(-36, -30, -10, -32); c.quadraticCurveTo(10, -48, 26, -30); c.quadraticCurveTo(40, -24, 38, -10); c.lineTo(30, -4); c.lineTo(-34, -6); c.fill(); c.fillRect(-26, -8, 5, 10); c.fillRect(-12, -8, 5, 10); c.fillRect(14, -8, 5, 10); c.fillRect(26, -8, 5, 10); c.restore(); }
function sheep(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#efe9dc'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-14 + i * 7, -16 - (i % 2) * 4, 9, 0, 7); c.fill(); } c.fillStyle = '#2a2420'; c.beginPath(); c.ellipse(20, -16, 6, 5, 0, 0, 7); c.fill(); c.fillRect(-10, -8, 3, 9); c.fillRect(8, -8, 3, 9); c.restore(); }
function rider(c, x, y, s, ph, col) { horse(c, x, y, s, ph, col); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-4, -72, 12, 24); c.beginPath(); c.arc(2, -78, 6, 0, 7); c.fill(); c.fillRect(-8, -86, 20, 4); c.fillRect(-3, -92, 10, 7); c.restore(); }

// buildings and props (generic, period-style silhouettes; never a likeness of a specific historic building)
function cabin(c, x, y, s, col, lit) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-60, -50, 120, 50); c.beginPath(); c.moveTo(-70, -50); c.lineTo(0, -92); c.lineTo(70, -50); c.closePath(); c.fill(); c.fillRect(30, -100, 12, 30); if (lit) { c.fillStyle = 'rgba(255,200,110,.95)'; c.fillRect(-40, -36, 18, 16); c.fillRect(20, -36, 18, 16); } c.restore(); }
function church(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-40, -50, 80, 50); c.beginPath(); c.moveTo(-48, -50); c.lineTo(0, -84); c.lineTo(48, -50); c.fill(); c.fillRect(-10, -120, 20, 50); c.beginPath(); c.moveTo(-14, -120); c.lineTo(0, -146); c.lineTo(14, -120); c.fill(); c.fillRect(-2, -160, 4, 16); c.fillRect(-8, -154, 16, 4); c.restore(); }
function barn(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-70, 0); c.lineTo(-70, -60); c.lineTo(-40, -96); c.lineTo(40, -96); c.lineTo(70, -60); c.lineTo(70, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-18, -50, 36, 50); c.restore(); }
function plant(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-110, -70, 220, 70); c.beginPath(); c.moveTo(-120, -70); c.lineTo(0, -110); c.lineTo(120, -70); c.fill(); c.fillRect(60, -150, 18, 60); c.restore(); }
function brewery(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#7a3b2a'; c.fillRect(-120, -120, 240, 120); c.fillRect(-40, -170, 80, 60); c.fillStyle = '#5c2a1d'; c.fillRect(80, -230, 22, 120); c.fillStyle = 'rgba(255,214,140,.85)'; for (let i = 0; i < 5; i++) c.fillRect(-100 + i * 44, -90, 22, 30); c.restore();
  for (let i = 0; i < 6; i++) { const k = fr(t * .25 + i / 6); c.fillStyle = `rgba(235,235,235,${.35 * (1 - k)})`; c.beginPath(); c.arc(x + (91 + k * 60) * s, y - (240 + k * 220) * s, (20 + k * 50) * s, 0, 7); c.fill(); } }
function club(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#211a14'; c.fillRect(-150, -160, 300, 160); c.fillRect(-170, -175, 340, 18); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,196,110,.9)'; c.fillRect(-130 + i * 46, -140 + r * 70, 24, 40); c.fillStyle = 'rgba(30,20,10,.85)'; if ((i + r) % 3 === 1) c.fillRect(-124 + i * 46, -126 + r * 70, 10, 26); } c.restore(); }
function house(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5b2b22'; c.fillRect(-90, -120, 180, 120); c.beginPath(); c.moveTo(-100, -120); c.lineTo(-30, -180); c.lineTo(40, -120); c.fill(); c.fillRect(40, -160, 60, 40); c.beginPath(); c.moveTo(34, -160); c.lineTo(70, -196); c.lineTo(106, -160); c.fill(); c.fillStyle = 'rgba(255,205,120,.95)'; [[-70, -95], [-30, -95], [20, -95], [60, -95], [-50, -150], [62, -145]].forEach(([a, b]) => c.fillRect(a, b, 20, 30)); c.restore(); }
function tent(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-50, 0); c.lineTo(0, -70); c.lineTo(50, 0); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.moveTo(0, -70); c.lineTo(50, 0); c.lineTo(10, 0); c.fill(); c.restore(); }
function flag(c, x, y, s, t, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3a2c1e'; c.fillRect(-2, -110, 4, 110); c.fillStyle = col; c.beginPath(); c.moveTo(2, -110); for (let i = 0; i <= 6; i++) c.lineTo(2 + i * 8, -110 + Math.sin(t * 6 + i) * 4); for (let i = 6; i >= 0; i--) c.lineTo(2 + i * 8, -84 + Math.sin(t * 6 + i) * 4); c.fill(); c.restore(); }
function train(c, x, y, s, t, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(0, -50, 90, 40); c.fillRect(60, -80, 30, 30); c.fillRect(10, -76, 14, 26); c.beginPath(); c.moveTo(-6, -10); c.lineTo(-22, 4); c.lineTo(0, 4); c.fill();
  for (let i = 1; i <= 5; i++) c.fillRect(100 + (i - 1) * 96, -46, 86, 36); c.fillStyle = '#000'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(14 + i * 40, -6, 9, 0, 7); c.fill(); } c.restore();
  for (let i = 0; i < 9; i++) { const k = fr(t * .6 + i / 9); c.fillStyle = `rgba(220,220,220,${.45 * (1 - k)})`; c.beginPath(); c.arc(x + (17 - k * 0) * s + k * 260 * s, y - (84 + k * 120) * s, (14 + k * 40) * s, 0, 7); c.fill(); } }
function silhouette(c, x, y, s, col, hat = 'top') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-66, -120, 0, -130); c.quadraticCurveTo(66, -120, 70, 0); c.fill(); c.beginPath(); c.arc(0, -168, 36, 0, 7); c.fill();
  if (hat === 'top') { c.fillRect(-48, -204, 96, 10); c.fillRect(-28, -262, 56, 60); } else if (hat === 'cap') { c.beginPath(); c.arc(0, -172, 40, Math.PI * 1.05, Math.PI * 1.95); c.fill(); c.fillRect(-42, -176, 10, 40); c.fillRect(32, -176, 10, 40);  } else if (hat === 'bowler') { c.fillRect(-46, -200, 92, 8); c.beginPath(); c.arc(0, -204, 30, Math.PI, 0); c.fill(); } else if (hat !== 'none') { c.beginPath(); c.ellipse(0, -200, 64, 10, 0, 0, 7); c.fill(); c.fillRect(-26, -232, 52, 32); } c.restore(); }


// ---------- the painted landscape (2.5D parallax) ----------
function landscape(c, t, v, dur, i) {
  const tod = v.tod || 'day', p = clamp01(t / Math.max(1, dur)), drift = (i % 2 ? -1 : 1) * p * W * .05;
  const hz = H * (WIDE ? .56 : .5);
  skyFill(c, tod, hz + 40);
  if (tod === 'dawn' || tod === 'dusk') { const g = c.createRadialGradient(W * .7, hz, 10, W * .7, hz, W * .5); g.addColorStop(0, tod === 'dawn' ? 'rgba(255,214,150,.75)' : 'rgba(255,150,90,.55)'); g.addColorStop(1, 'rgba(255,190,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, hz + 40); }
  if (tod === 'night') { const r = M.rng(5); for (let k = 0; k < 160; k++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * r()})`; c.fillRect(r() * W, r() * hz * .9, 2, 2); } }
  if (v.arch) M.weather(c, 'chinook', t, W, H, { y: .2 });
  // Rockies to the west (left side of frame on wide shots)
  const mt = { dawn: ['#6a6f8f', '#f6e7d2'], day: ['#7f93ad', '#f4f7fa'], dusk: ['#3d3550', '#c9a7a0'], night: ['#121a28', '#55657d'], storm: ['#8d97a3', '#eef2f5'], autumn: ['#7d8ea6', '#f3f3f0'] }[tod] || ['#7f93ad', '#fff'];
  drawRidge(c, R1, hz, H * (WIDE ? .2 : .13), drift * .15, mt[0], mt[1]);
  drawRidge(c, R2, hz + 6, H * (WIDE ? .12 : .08), drift * .3, M.blend ? M.blend(mt[0], '#000', .25) : mt[0], null);
  const G = GROUND[tod] || GROUND.day;
  hills(c, hz + H * .03, H * .05, drift * .6, G[0], .004, 1);
  hills(c, hz + H * .1, H * .05, drift * 1.0, G[1], .006, 3);
  const gy = hz + H * .16; c.fillStyle = G[2]; c.fillRect(0, gy, W, H - gy);
  const gg = c.createLinearGradient(0, gy, 0, H); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = gg; c.fillRect(0, gy, W, H - gy);
  // grass blades in the foreground, combed by wind
  if (tod !== 'storm') { const r = M.rng(9 + i), n = WIDE ? 220 : 160; c.lineWidth = 2.2 * SC; for (let k = 0; k < n; k++) { const x = (r() * W * 1.3 - drift * 1.6 + W * 2) % (W * 1.3) - W * .15, y = gy + (r() ** .6) * (H - gy), h = (14 + 40 * r()) * ((y - gy) / (H - gy) + .4) * SC, sway = Math.sin(t * 2 + x * .01) * h * .35; c.strokeStyle = `rgba(${tod === 'night' ? '40,50,60' : '60,50,20'},${.25 + .35 * r()})`; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sway * .5, y - h * .6, x + sway, y - h); c.stroke(); } }
  const ink = tod === 'night' ? '#05070b' : tod === 'storm' ? '#2a2c30' : tod === 'dusk' ? '#140e0a' : '#22190f';
  const S0 = (WIDE ? 1.25 : 1.15) * SC;
  // creek
  if (v.creek) { c.strokeStyle = tod === 'night' ? '#20344f' : '#5f8fb8'; c.lineWidth = 16 * SC; c.beginPath(); c.moveTo(-20, gy + H * .14); c.bezierCurveTo(W * .3, gy + H * .05, W * .55, gy + H * .25, W + 20, gy + H * .12); c.stroke(); }
  // structures
  const bx = W * (WIDE ? .68 : .62) - drift * .8, by = gy + H * .05;
  if (v.mission) church(c, bx, by, S0, ink);
  if (v.ranch) { cabin(c, bx, by, S0, ink, tod === 'dusk' || tod === 'night'); if (v.barn) barn(c, bx - 190 * S0, by + 4, S0, '#5a2018'); }
  if (v.plant) { plant(c, bx, by, S0, ink); }
  if (v.brewery) brewery(c, bx, by + 30 * S0, S0, t);
  if (v.club) club(c, bx - 60 * S0, by + 30 * S0, S0 * 1.2);
  if (v.house) house(c, bx - 40 * S0, by + 40 * S0, S0 * 1.25);
  if (v.flags) for (let k = 0; k < 4; k++) flag(c, W * .12 + k * W * .2 - drift * .8, by - 50 * S0, S0, t + k, [GOLD, '#b03a2e', '#2f5d8a', GOLD][k]);
  if (v.fences) { c.strokeStyle = ink; c.lineWidth = 3 * SC; const n = 16; for (let k = 0; k < n; k++) { const pk = clamp01(t * 1.2 - k * .08); if (pk <= 0) continue; const x = W * .02 + k * W / n - drift, y = gy + H * .03 + k * H * .012; c.fillStyle = ink; c.fillRect(x, y - 44 * S0, 6 * S0, 44 * S0); if (k) { c.beginPath(); c.moveTo(x - W / n, y - H * .012 - 34 * S0); c.lineTo(x, y - 34 * S0); c.moveTo(x - W / n, y - H * .012 - 18 * S0); c.lineTo(x, y - 18 * S0); c.stroke(); } } }
  if (v.farms) { for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? 'rgba(90,60,30,.55)' : 'rgba(150,120,60,.45)'; const y0 = gy + 8 + k * 14 * SC; c.fillRect(W * .45 - drift * .5, y0, W * .55 * clamp01(t / 3), 10 * SC); } cabin(c, W * .3 - drift * .7, gy + H * .03, S0 * .6, ink, false); }
  if (v.train) { const x = W * 1.05 - (t / Math.max(1, dur)) * W * 1.5; c.fillStyle = '#3a2c1e'; c.fillRect(0, gy + H * .07, W, 5 * SC); train(c, x, gy + H * .07, S0 * .9, t, ink); }
  extraLand(c, t, v, dur, i, gy, hz, ink, S0, drift);
  // animals
  const ny = gy + H * (WIDE ? .14 : .1);
  if (v.bison) { const a = 1 - clamp01((t - dur * .4) / (dur * .6)); c.save(); c.globalAlpha = a; for (let k = 0; k < 9; k++) bison(c, W * .1 + k * W * .09 - drift * .9, hz + H * .02 + (k % 3) * 4, .9 * S0 * (1 - k * .02), ink); c.restore(); }
  if (v.cattle) { const n = v.cattle, r = M.rng(41 + i); for (let k = 0; k < n; k++) { const depth = r(), y = ny + depth * H * .16, s = (.55 + depth * .9) * S0, sp = v.drive ? 70 + 30 * r() : 6 * r(), x = ((r() * W * 1.2 + t * sp * SC - drift) % (W * 1.25)) - W * .1; cow(c, x, y, s, t * (v.drive ? 9 : 2) + k, ink, 1); } if (v.drive) { for (let k = 0; k < 2; k++) rider(c, ((W * (.2 + k * .5) + t * 85 * SC) % (W * 1.2)) - W * .1, ny + (k ? H * .17 : -H * .01), S0 * .95, t * 9 + k, ink); } }
  if (v.horses) { const r = M.rng(73 + i); for (let k = 0; k < v.horses; k++) { const depth = r(), x = ((r() * W + t * (v.percheron ? 40 : 140) * SC) % (W * 1.25)) - W * .1; horse(c, x, ny + depth * H * .14, (.7 + depth * .8) * S0, t * (v.percheron ? 4 : 12) + k, ink, 1, !!v.percheron); } }
  if (v.sheep) { const r = M.rng(91 + i); for (let k = 0; k < v.sheep; k++) { const d = r(); sheep(c, r() * W * .9 + W * .05 - drift * .8 + Math.sin(t + k) * 4, ny + d * H * .14, (.7 + d * .8) * S0); } }
  // weather
  if (v.dust || v.drive) M.weather(c, 'dust', t, W, H, { count: 160 });
  if (v.snow) M.weather(c, 'snow', t, W, H, { count: v.blizzard ? 900 : 420, wind: v.blizzard ? 380 : 120, speed: v.blizzard ? 2.4 : 1.2 });
  if (v.blizzard) { c.fillStyle = 'rgba(230,236,242,.25)'; c.fillRect(0, 0, W, H); }
  if (v.embers) M.weather(c, 'embers', t, W, H, { count: 200 });
  if (tod === 'storm') M.weather(c, 'fog', t, W, H, { top: .3, amount: .45 });
}

// ---------- overlays ----------
function backing(c, x, y, w, h, a = .62) { M.rr(c, x, y, w, h, 18 * SC); c.fillStyle = `rgba(6,14,28,${a})`; c.fill(); }
function lower(c, t, v, atTop) {
  if (!v.lower) return; const a = M.seg(t, .25, .7, 'outCubic'); if (a <= 0) return;
  if (WIDE) { const g = c.createLinearGradient(0, atTop ? 0 : H * .45, 0, atTop ? H * .4 : H); g.addColorStop(atTop ? 1 : 0, 'rgba(6,14,28,0)'); g.addColorStop(atTop ? 0 : 1, `rgba(6,14,28,${.75 * a})`); c.fillStyle = g; c.fillRect(0, atTop ? 0 : H * .45, W, H * .55); }
  else { const g = c.createLinearGradient(0, 250, 0, 760); g.addColorStop(0, `rgba(6,14,28,${.7 * a})`); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, 250, W, 510); }
  const size = (WIDE ? 84 : 110) * SC, sub = (WIDE ? 40 : 52) * SC, x = WIDE ? 90 : 60, maxW = WIDE ? 1100 : 860;
  c.save(); c.globalAlpha = a; c.font = M.font(size, 800);
  const y = WIDE ? (atTop ? 150 : H - 360) : 330 + (1 - a) * 30;
  const m = M.text(c, v.lower, x, WIDE ? y + (1 - a) * 30 : y, { size, weight: 800, maxW, color: '#fff', shadow: 18 });
  if (v.sub) M.text(c, v.sub, x, (WIDE ? y + (1 - a) * 30 : y) + m.h + 10, { size: sub, weight: 600, maxW, color: GOLD, shadow: 12 });
  c.fillStyle = GOLD; c.fillRect(x, (WIDE ? y + (1 - a) * 30 : y) - 18 * SC, 120 * SC * a, 8 * SC);
  c.restore();
}
function chipTop(c, t, v) {
  if (!v.chip || v.kind === 'hook' || v.kind === 'stats') return; const a = M.seg(t, .35, .6, 'outBack'); if (a <= 0) return;
  const interp = v.chip === 'INTERPRETATION';
  M.chip(c, interp ? 'INTERPRETATION' : v.chip, WIDE ? W - 90 : W - 150, WIDE ? 120 : 1160, { align: 'right', size: (WIDE ? 40 : 48) * SC * (interp ? .8 : 1), bg: interp ? '#9fb0c8' : GOLD, color: NAVY, alpha: a });
}
function bigNum(c, t, v, y) {
  if (!v.big || typeof v.big !== 'string') return; const a = M.seg(t, .6, .9, 'outBack'); if (a <= 0) return;
  let size = (WIDE ? 170 : 190) * SC; c.save(); c.font = M.font(size, 800); const tw = c.measureText(v.big).width, lim = (WIDE ? 1040 : 800) * SC; if (tw > lim) size *= lim / tw; c.globalAlpha = Math.min(1, a);
  const yy = y ?? (WIDE ? H * .3 : 760); backing(c, CX - (WIDE ? 560 : 440) * SC, yy - 30 * SC, (WIDE ? 1120 : 880) * SC, size * 1.05 + 110 * SC, .5);
  c.translate(CX, yy + size / 2); const s = M.lerp(1.5, 1, Math.min(1, a)); c.scale(s, s); c.translate(-CX, -(yy + size / 2));
  M.text(c, v.big, CX, yy, { size, weight: 800, align: 'center', color: '#fff', shadow: 20 });
  M.text(c, v.bigLabel || '', CX, yy + size * 1.02, { size: (WIDE ? 44 : 52) * SC, weight: 700, align: 'center', color: GOLD, maxW: (WIDE ? 1000 : 820) * SC });
  c.restore();
}
function srcLine(c, s) { if (!s) return; M.source(c, s, WIDE ? 60 : 50, WIDE ? H - 40 * SC - 20 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1200 : 860 }); }

function docCard(c, t, v) {
  const a = M.seg(t, 0, .5, 'outCubic'), w = WIDE ? 1200 : 860, x = WIDE ? (W - w) / 2 : 50, qs = (v.size ? (WIDE ? 60 : 64) : (WIDE ? 66 : 72)) * SC;
  c.save(); c.font = M.font(qs, 700); const words = v.quote.split(/\s+/), lines = []; let cur = '';
  words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (c.measureText(tt).width > w - 110 && cur) { lines.push(cur); cur = wd; } else cur = tt; }); if (cur) lines.push(cur);
  const lh = qs * 1.25, h = 170 * SC + lines.length * lh + 90 * SC, y = (WIDE ? (H - h) / 2 - 40 : 330 + Math.max(0, (900 - h) / 2)) + (1 - a) * 60;
  c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; M.rr(c, x, y, w, h, 18); c.fillStyle = '#f7f1e3'; c.fill(); c.shadowBlur = 0;
  c.fillStyle = '#c9bfa8'; for (let k = 0; k < 3; k++) c.fillRect(x + 55, y + 110 * SC + k * 18 * SC, (w - 110) * (k === 2 ? .5 : .9), 7 * SC);
  M.text(c, v.title, x + 55, y + 40 * SC, { size: (WIDE ? 32 : 34) * SC, weight: 700, color: '#1b2533', shadow: false, maxW: w - 110 });
  const total = words.length; let wi = 0;
  lines.forEach((ln, li) => { let xx = x + 55; const yy = y + 170 * SC + li * lh; ln.split(' ').forEach(wd => { const ww = c.measureText(wd + ' ').width, on = M.seg(t, .6 + wi / total * 1.4, .6 + (wi + 1) / total * 1.4, 'linear'); c.fillStyle = 'rgba(242,182,50,.85)'; if (on > 0) c.fillRect(xx - 4, yy - 4, (ww - 8) * on + 8, qs * 1.12); c.fillStyle = '#111a26'; c.textBaseline = 'top'; c.font = M.font(qs, 700); c.fillText(wd, xx, yy); xx += ww; wi++; }); });
  M.text(c, v.src, x + 55, y + h - 60 * SC, { size: 26 * SC, weight: 500, color: '#5b6573', shadow: false, maxW: w - 110 });
  c.restore();
}
function stats(c, t, v, dur) {
  const n = v.items.length, top = WIDE ? H * .2 : 380, gapY = (WIDE ? 300 : 360) * SC * (n > 2 ? .82 : 1);
  if (v.chip) M.chip(c, v.chip, CX, top - 90 * SC, { align: 'center', size: (WIDE ? 40 : 48) * SC });
  v.items.forEach(([val, lab], k) => { const a = M.seg(t, .3 + k * .7, .7 + k * .7, 'outBack'); if (a <= 0) return; const y = top + k * gapY, size = (WIDE ? (n > 2 ? 130 : 160) : (n > 2 ? 150 : 180)) * SC;
    c.save(); c.globalAlpha = Math.min(1, a); backing(c, CX - (WIDE ? 620 : 440) * SC, y - 20 * SC, (WIDE ? 1240 : 880) * SC, size + 90 * SC, .55);
    // counters roll only for plain integers; ranges, approximations and dates are shown as written
    const plain = /^\$?[\d,]+\+?$/.test(val) && !/~/.test(val), num = plain ? +val.replace(/[^\d]/g, '') : 0, pfx = val.startsWith('$') ? '$' : '', sfx = val.endsWith('+') ? '+' : '';
    const roll = M.seg(t, .3 + k * .7, 1.5 + k * .7, 'outExpo'), shown = plain ? (roll >= 1 ? val : pfx + Math.round(num * roll).toLocaleString('en-CA') + sfx) : val;
    c.font = M.font(size, 800); const tw = c.measureText(val).width, lim = (WIDE ? 1180 : 840) * SC, sz = tw > lim ? size * lim / tw : size;
    M.text(c, shown, CX, y + (size - sz) / 2, { size: sz, weight: 800, align: 'center', color: '#fff' });
    M.text(c, lab, CX, y + size * 1.0, { size: (WIDE ? 42 : 50) * SC, weight: 700, align: 'center', color: GOLD, maxW: (WIDE ? 1100 : 840) * SC }); c.restore(); });
}

function nameScene(c, t, v, dur, i) {
  if (v.bg === 'city') city(c, t, { shot: v.shot, tod: v.tod }, dur); else if (v.bg !== 'none-drawn') landscape(c, t, { tod: v.tod || 'day', lots: v.bg === 'lots', shops: v.bg === 'shops', far: v.bg === 'shops', houses: v.bg === 'houses' }, dur, i);
  c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H);
  const hat = v.hat || 'bowler';
  const sx = WIDE ? W * .72 : CX, sy = WIDE ? H * .92 : 1240, rise = M.seg(t, 0, .8, 'outCubic');
  silhouette(c, sx, sy + (1 - rise) * 60, (WIDE ? 2.2 : 2.4) * SC, 'rgba(8,10,14,.92)', hat);
  const a = M.seg(t, .3, .8, 'outCubic'); c.save(); c.globalAlpha = a; const x = WIDE ? 100 : 60, y = WIDE ? H * .38 : 330;
  const m = M.text(c, v.name, x, y, { size: (WIDE ? 104 : 110) * SC, weight: 800, maxW: WIDE ? 1000 : 860, color: '#fff', shadow: 18 });
  const rm = M.text(c, v.role, x, y + m.h + 14, { size: (WIDE ? 44 : 52) * SC, weight: 600, maxW: WIDE ? 1000 : 860, color: GOLD });
  if (v.sub2) M.text(c, v.sub2, x, y + m.h + 14 + rm.h + 12 * SC, { size: (WIDE ? 36 : 44) * SC, weight: 500, maxW: WIDE ? 1000 : 860, color: '#dfe7f2' });
  c.fillStyle = GOLD; c.fillRect(x, y - 22 * SC, 140 * SC * a, 8 * SC); c.restore();
  M.text(c, 'Silhouette for illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}
function timelineScene(c, t, v, dur, i) {
  avenueScene(c, t * .3, { era: 'today', tod: 'dusk' }, dur, i, { still: true }); c.fillStyle = 'rgba(6,14,28,.72)'; c.fillRect(0, 0, W, H);
  const ev = v.events, from = v.from_, to = v.to, x0 = WIDE ? 160 : 90, x1 = WIDE ? W - 160 : W - 170, y = WIDE ? H * .55 : 900, p = M.seg(t, .2, dur - .6, 'inOutSine'), head = M.lerp(from, to, p);
  const X = yr => M.lerp(x0, x1, (yr - from) / (to - from));
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = GOLD; c.beginPath(); c.moveTo(x0, y); c.lineTo(X(head), y); c.stroke();
  ev.forEach((e, k) => { const on = head >= e[0], xx = X(e[0]), up = k % 2 === 0, a = on ? 1 : .35; c.globalAlpha = a; c.fillStyle = on ? GOLD : '#9fb0c8'; c.beginPath(); c.arc(xx, y, on ? 16 : 10, 0, 7); c.fill();
    const ty = up ? y - (WIDE ? 150 : 210) - (WIDE ? 0 : (k % 4 === 0 ? 0 : 0)) : y + 40; const yrS = e[2] || String(e[0]);
    if (!WIDE && ev.length > 3) { const yy = up ? y - 120 - (k % 4 === 0 ? 0 : 150) : y + 40 + (k % 4 === 1 ? 0 : 150); M.text(c, yrS, xx, yy, { size: 52, weight: 800, align: 'center', color: '#fff' }); M.text(c, e[1], xx, yy + 60, { size: 40, weight: 700, align: 'center', color: '#dfe7f2', maxW: 240 }); }
    else { M.text(c, yrS, xx, ty, { size: (WIDE ? 56 : 72) * SC, weight: 800, align: 'center', color: '#fff' }); M.text(c, e[1], xx, ty + (WIDE ? 66 : 84) * SC, { size: (WIDE ? 34 : 44) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: (WIDE ? 300 : 420) * SC }); }
    c.globalAlpha = 1; });
  if (v.curve) { c.strokeStyle = 'rgba(242,182,50,.9)'; c.lineWidth = 6 * SC; c.beginPath(); const yb = y - (WIDE ? 40 : 60) * SC, amp = (WIDE ? 280 : 380) * SC;
    for (let yr = from; yr <= Math.min(head, to); yr += .05) { const hgt = yr <= 1912 ? Math.pow((yr - from) / (1912 - from), 2.2) : Math.max(.08, 1 - (yr - 1912) * 1.6); const xx = X(yr), yy = yb - amp * hgt; yr === from ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke();
    M.chip(c, 'SCHEMATIC CURVE · NO VALUES', WIDE ? W - 90 : W - 150, WIDE ? 120 : 1160, { align: 'right', size: (WIDE ? 30 : 36) * SC, bg: '#9fb0c8', color: NAVY }); }
  srcLine(c, v.src);
}

function endCard(c, t, dur) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  drawRidge(c, R1, H, H * .18, t * 8, 'rgba(242,182,50,.10)', null);
  const top = WIDE ? H * .12 : 360, step = WIDE ? 150 : 190;
  if (PART && PART < 4) { M.chip(c, `PART ${PART + 1} OF 4 IS NEXT: ${CH_TITLES[PART + 1].toUpperCase()}`, CX, top - (WIDE ? 20 : 40), { align: 'center', size: (WIDE ? 36 : 40) * SC, alpha: M.seg(t, .1, .4) }); }
  M.text(c, '💬 Comment below', CX, top + step * .6, { size: (WIDE ? 84 : 92) * SC, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, .2, .6) });
  // subscribe button with a bell that gets tapped
  const by = top + step * 1.6, bw = (WIDE ? 520 : 560) * SC, bh = (WIDE ? 110 : 120) * SC, tap = M.seg(t, 1.6, 1.9, 'outBack'), done = t > 1.9;
  c.save(); c.globalAlpha = M.seg(t, .6, 1); M.rr(c, CX - bw / 2, by, bw, bh, bh / 2); c.fillStyle = done ? '#606060' : '#e62117'; c.fill();
  M.text(c, done ? 'SUBSCRIBED' : 'SUBSCRIBE', CX - 30 * SC, by + bh / 2, { size: (WIDE ? 52 : 56) * SC, weight: 800, base: 'middle', align: 'center', color: '#fff', shadow: false });
  M.text(c, '🔔', CX + bw / 2 - 70 * SC, by + bh / 2, { size: (WIDE ? 52 : 56) * SC, base: 'middle', align: 'center', shadow: false });
  if (t > 1.2 && t < 2.4) { const hx = M.lerp(CX + bw, CX + 40 * SC, M.seg(t, 1.2, 1.6, 'outCubic')), hy = by + bh * .8; c.fillStyle = '#fff'; c.beginPath(); c.arc(hx, hy, 26 * SC * (1 - .2 * tap), 0, 7); c.fill(); }
  c.restore();
  M.text(c, 'Follow @calgaryinsight', CX, by + bh + 40 * SC, { size: (WIDE ? 52 : 58) * SC, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, .9, 1.3) });
  M.text(c, 'More at calgaryinsight.ca', CX, by + bh + (WIDE ? 130 : 150) * SC, { size: (WIDE ? 56 : 62) * SC, weight: 700, align: 'center', color: '#fff', alpha: M.seg(t, 1.1, 1.5) });
}


// ======================= Ep 3 scenes =======================
const SAND = ['#c9a66b', '#b88d55', '#a7784a', '#d2b07a', '#8a4a32', '#9b6a45'];
function person(c, x, y, s, col, hat, ph = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
  const sw = Math.sin(ph) * 2; c.fillRect(-7 + sw * .2, -24, 6, 24); c.fillRect(2 - sw * .2, -24, 6, 24);
  c.beginPath(); c.moveTo(-13, -24); c.lineTo(-11, -62); c.quadraticCurveTo(0, -68, 11, -62); c.lineTo(13, -24); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, -72, 8, 0, 7); c.fill();
  if (hat === 'fedora') { c.fillRect(-12, -80, 24, 3); c.fillRect(-7, -88, 14, 8); } else if (hat === 'bowler') { c.beginPath(); c.arc(0, -79, 7, Math.PI, 0); c.fill(); c.fillRect(-10, -80, 20, 2.5); }
  c.restore(); }
function windowGrid(c, x, y, w, h, cols, rows, lit, seed, off) { const r = M.rng(seed); const ww = w / cols, hh = h / rows;
  for (let a = 0; a < rows; a++) for (let b = 0; b < cols; b++) { const on = lit > 0 && r() < lit && !(off && r() < off(a, b)); c.fillStyle = on ? 'rgba(255,206,120,.95)' : 'rgba(30,26,24,.55)'; c.fillRect(x + b * ww + ww * .25, y + a * hh + hh * .22, ww * .5, hh * .56); } }
// a sandstone/brick block: x = left, gy = ground, w, floors, col; o: {built 0..1, lit, scaffold, sign, dark(fn), cornice}
function block(c, x, gy, w, floors, col, o = {}) {
  const fh = 62 * SC * (o.k || 1), full = floors * fh, built = o.built ?? 1, h = full * built;
  c.fillStyle = col; c.fillRect(x, gy - h, w, h);
  c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + w - 8 * SC, gy - h, 8 * SC, h);
  const fl = Math.floor(floors * built + 1e-6);
  if (fl > 0) windowGrid(c, x + 10 * SC, gy - fl * fh, w - 20 * SC, fl * fh - 18 * SC, Math.max(2, Math.round(w / (46 * SC))), fl, o.lit || 0, o.seed || 7, o.off);
  if (built >= 1) { c.fillStyle = 'rgba(255,240,210,.35)'; c.fillRect(x - 6 * SC, gy - h - 12 * SC, w + 12 * SC, 12 * SC); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x - 6 * SC, gy - h, w + 12 * SC, 4 * SC); }
  if (o.scaffold || built < 1) { c.strokeStyle = 'rgba(90,64,36,.95)'; c.lineWidth = 3 * SC; const top = gy - full - 20 * SC;
    for (let k = 0; k <= 4; k++) { const xx = x - 10 * SC + k * (w + 20 * SC) / 4; c.beginPath(); c.moveTo(xx, gy); c.lineTo(xx, top); c.stroke(); }
    for (let yy = gy; yy > top; yy -= fh) { c.beginPath(); c.moveTo(x - 10 * SC, yy); c.lineTo(x + w + 10 * SC, yy); c.stroke(); } }
  if (o.sign) { const sw = Math.min(w - 20 * SC, o.sign.length * 22 * SC + 30 * SC); M.rr(c, x + (w - sw) / 2, gy - 120 * SC, sw, 44 * SC, 6); c.fillStyle = o.signBg || '#1b1410'; c.fill(); M.text(c, o.sign, x + w / 2, gy - 98 * SC, { size: 26 * SC, weight: 800, align: 'center', base: 'middle', color: o.signCol || GOLD, shadow: false }); }
  return gy - h;
}
function derrick(c, x, gy, h, t, swing) { c.save(); c.strokeStyle = '#3a2c1e'; c.lineWidth = 6 * SC; c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - h); c.stroke();
  const a = -.6 + Math.sin(t * .9 + swing) * .35, L = h * .8; c.beginPath(); c.moveTo(x, gy - h * .9); c.lineTo(x + Math.cos(a) * L, gy - h * .9 + Math.sin(a) * L); c.stroke();
  c.lineWidth = 2 * SC; const ex = x + Math.cos(a) * L, ey = gy - h * .9 + Math.sin(a) * L; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex, ey + 90 * SC); c.stroke(); c.fillStyle = '#b88d55'; c.fillRect(ex - 22 * SC, ey + 90 * SC, 44 * SC, 22 * SC); c.restore(); }
function streetcar(c, x, y, s, lit) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#7a1f1a'; M.rr(c, -110, -70, 220, 60, 10); c.fill(); c.fillStyle = '#e8dcc0'; c.fillRect(-110, -82, 220, 12);
  c.fillStyle = lit ? 'rgba(255,206,120,.95)' : '#2a2420'; for (let k = 0; k < 7; k++) c.fillRect(-98 + k * 30, -62, 20, 24); c.fillStyle = '#111'; c.beginPath(); c.arc(-70, -8, 10, 0, 7); c.arc(70, -8, 10, 0, 7); c.fill();
  c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -82); c.lineTo(40, -150); c.stroke(); c.restore(); }
// heroes: recognisable silhouettes of the real buildings (stylised, not to scale)
function hero(c, kind, x, gy, t, tod) { const k = (WIDE ? 1.25 : 1.05) * SC;
  if (kind === 'grain') { block(c, x - 150 * k, gy, 300 * k, 6, '#c9a66b', { lit: tod === 'dusk' ? .6 : 0, k, seed: 21 }); }
  if (kind === 'cityhall') { const pr = M.seg(t, .2, 2.4, 'inOutCubic'); block(c, x - 220 * k, gy, 440 * k, 3, '#c4a16a', { k, seed: 22 });
    const tw = 90 * k, th = (190 + 120 * pr) * k; c.fillStyle = '#b8945d'; c.fillRect(x - tw / 2, gy - 186 * k - th, tw, th); c.beginPath(); c.moveTo(x - tw / 2 - 8 * k, gy - 186 * k - th); c.lineTo(x, gy - 186 * k - th - 70 * k); c.lineTo(x + tw / 2 + 8 * k, gy - 186 * k - th); c.fill();
    c.fillStyle = '#f3ead7'; c.beginPath(); c.arc(x, gy - 186 * k - th + 40 * k, 26 * k, 0, 7); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(x, gy - 186 * k - th + 40 * k); c.lineTo(x + 16 * k * Math.cos(t), gy - 186 * k - th + 40 * k + 16 * k * Math.sin(t)); c.stroke();
    if (pr < 1) { c.save(); c.globalAlpha = 1 - pr; block(c, x - tw / 2, gy - 186 * k, tw, 5, 'rgba(0,0,0,0)', { scaffold: true, k }); c.restore(); } }
  if (kind === 'lougheed') { const top = block(c, x - 230 * k, gy, 460 * k, 6, '#8a4a32', { lit: tod === 'dusk' ? .7 : .1, k, seed: 23 });
    const on = M.seg(t, .6, 1.4); M.rr(c, x - 170 * k, gy - 118 * k, 340 * k, 56 * k, 8); c.fillStyle = '#1b1410'; c.fill(); c.strokeStyle = `rgba(255,214,120,${on})`; c.lineWidth = 4 * k; c.stroke();
    for (let b = 0; b < 22; b++) { c.fillStyle = `rgba(255,224,150,${on * (.5 + .5 * Math.sin(t * 6 + b))})`; c.beginPath(); c.arc(x - 160 * k + b * 15.2 * k, gy - 124 * k, 3.5 * k, 0, 7); c.fill(); }
    M.text(c, 'SHERMAN GRAND', x, gy - 90 * k, { size: 34 * k, weight: 800, align: 'center', base: 'middle', color: `rgba(255,214,120,${.3 + .7 * on})`, shadow: false }); }
  if (kind === 'library') { const col = '#cdb07c'; c.fillStyle = col; c.fillRect(x - 200 * k, gy - 170 * k, 400 * k, 170 * k); c.beginPath(); c.moveTo(x - 120 * k, gy - 170 * k); c.lineTo(x, gy - 240 * k); c.lineTo(x + 120 * k, gy - 170 * k); c.fill();
    c.fillStyle = 'rgba(0,0,0,.2)'; for (let k2 = 0; k2 < 6; k2++) c.fillRect(x - 100 * k + k2 * 40 * k, gy - 160 * k, 12 * k, 150 * k); c.fillStyle = '#e8dcc0'; c.fillRect(x - 130 * k, gy - 22 * k, 260 * k, 22 * k);
    [-330, -270, 280, 340].forEach((dx, j) => { c.fillStyle = '#2f4a2a'; c.beginPath(); c.arc(x + dx * k, gy - 120 * k, (60 + j * 6) * k, 0, 7); c.fill(); c.fillStyle = '#3a2a1c'; c.fillRect(x + dx * k - 6 * k, gy - 70 * k, 12 * k, 70 * k); }); }
}
function townScene(c, t, v, dur, i) {
  const tod = v.tod || 'day', p = clamp01(t / Math.max(1, dur)), push = 1 + .05 * p, drift = (i % 2 ? -1 : 1) * p * W * .03;
  c.save(); c.translate(W / 2, H / 2); c.scale(push, push); c.translate(-W / 2 + drift, -H / 2);
  const night = v.office || tod === 'night', gy = H * (WIDE ? .8 : .66);
  skyFill(c, night ? 'night' : tod, gy);
  if (night) { const r = M.rng(5); for (let k = 0; k < 120; k++) { c.fillStyle = `rgba(255,255,255,${.2 + .5 * r()})`; c.fillRect(r() * W, r() * gy * .7, 2, 2); } }
  const mt = night ? '#121a28' : tod === 'storm' ? '#8d97a3' : tod === 'dusk' ? '#3d3550' : '#7f93ad';
  drawRidge(c, R1, gy - H * .18, H * .1, drift * .2, mt, night ? null : '#f4f7fa');
  // back row
  const rr = M.rng(40 + (v.office ? 1 : 0)); let x = -W * .1;
  while (x < W * 1.1) { const w = (120 + 90 * rr()) * SC * (WIDE ? 1.2 : 1), f = 2 + Math.floor(rr() * 4); block(c, x, gy - H * .02, w, f, M.blend ? M.blend(SAND[Math.floor(rr() * SAND.length)], '#000', .35) : '#7a5a3a', { lit: night ? .5 : tod === 'dusk' ? .3 : 0, seed: 50 + Math.floor(x), k: .8 }); x += w + 8 * SC; }
  // front row
  const r2 = M.rng(77); x = -W * .05; const fronts = [];
  while (x < W * 1.05) { const w = (190 + 130 * r2()) * SC * (WIDE ? 1.25 : 1), f = 2 + Math.floor(r2() * 4), col = SAND[Math.floor(r2() * SAND.length)]; fronts.push([x, w, f, col]); x += w + 14 * SC; }
  const heroX = WIDE ? W * .68 : CX;
  fronts.forEach(([x, w, f, col], j) => {
    if (v.hero && Math.abs(x + w / 2 - heroX) < (WIDE ? 420 : 330) * SC) return;
    const riseP = v.rise ? M.seg(t, .2 + j * .25, 1.8 + j * .25, 'inOutCubic') : 1;
    const stalled = v.stalled && j % 2 === 1;
    const offFn = v.office ? (a, b) => M.seg(t, .3 + ((a * 7 + b * 3 + j * 5) % 23) / 23 * 2.6, .5 + ((a * 7 + b * 3 + j * 5) % 23) / 23 * 2.6) * 1.0 : null;
    let o = { built: stalled ? .5 : riseP, lit: night ? .85 : tod === 'dusk' ? .45 : 0, seed: 90 + j, off: offFn, scaffold: stalled };
    if (v.office) { o.sign = 'REAL ESTATE'; }
    if (v.brokers && j === 2) { const wp = M.seg(t, .8, 2.2); o.sign = wp < .5 ? 'REAL ESTATE' : 'OIL SHARES'; o.signCol = wp < .5 ? GOLD : '#ffd27a'; }
    block(c, x, gy, w, f, col, o);
    if (v.rise && riseP < 1 && riseP > 0) derrick(c, x + w * .8, gy - f * 62 * SC * riseP, 140 * SC, t, j);
    if (v.office) { const cl = M.seg(t, 1.2 + j * .3, 1.5 + j * .3, 'outBack'); if (cl > 0) { c.save(); c.translate(x + w / 2, gy - 50 * SC); c.rotate(-.06 + j * .03); c.scale(cl, cl); M.rr(c, -70 * SC, -22 * SC, 140 * SC, 44 * SC, 6); c.fillStyle = RED; c.fill(); M.text(c, 'CLOSED', 0, 0, { size: 28 * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); } }
  });
  if (v.forsale) { for (let k = 0; k < 6; k++) { const hx = W * (.08 + k * .16), hy = gy + 20 * SC; c.fillStyle = '#7a5a3a'; c.fillRect(hx - 60 * SC, hy - 90 * SC, 120 * SC, 90 * SC); c.beginPath(); c.moveTo(hx - 72 * SC, hy - 90 * SC); c.lineTo(hx, hy - 150 * SC); c.lineTo(hx + 72 * SC, hy - 90 * SC); c.fillStyle = '#5a2b22'; c.fill();
      c.save(); c.translate(hx + 90 * SC, hy - 10 * SC); c.fillStyle = '#3a2c1e'; c.fillRect(-3 * SC, -80 * SC, 6 * SC, 80 * SC); c.translate(0, -80 * SC); c.rotate(Math.sin(t * 3 + k) * .15); M.rr(c, -50 * SC, 6 * SC, 100 * SC, 40 * SC, 4); c.fillStyle = '#f3ead7'; c.fill(); M.text(c, 'FOR SALE', 0, 26 * SC, { size: 20 * SC, weight: 800, align: 'center', base: 'middle', color: RED, shadow: false }); c.restore(); } }
  if (v.hero) { if (['normal', 'institute', 'library'].includes(v.hero)) hero2(c, v.hero, heroX, gy, t, tod, v); else hero(c, v.hero, heroX, gy, t, tod); }
  // street
  c.fillStyle = night ? '#141820' : '#6b5a44'; c.fillRect(-W, gy, W * 3, H - gy); c.fillStyle = night ? '#1c222c' : '#857057'; c.fillRect(-W, gy, W * 3, 22 * SC);
  c.strokeStyle = 'rgba(30,24,18,.6)'; c.lineWidth = 4 * SC; [gy + H * .06, gy + H * .075].forEach(y => { c.beginPath(); c.moveTo(-W, y); c.lineTo(W * 2, y); c.stroke(); });
  if (!v.empty && !v.office) { const r3 = M.rng(5 + i); for (let k = 0; k < 9; k++) { const px = ((r3() * W + t * (20 + 30 * r3()) * SC * (k % 2 ? 1 : -1)) % (W * 1.1) + W * 1.1) % (W * 1.1) - W * .05; person(c, px, gy + H * .03 + r3() * 10 * SC, (WIDE ? 1.3 : 1.1) * SC, '#1a1410', k % 3 ? 'bowler' : 'fedora', t * 6 + k); } }
  if (v.empty && !v.hero) { c.save(); c.translate(W * .7, gy - 160 * SC); c.rotate(Math.sin(t * 4) * .05); M.rr(c, -70 * SC, -90 * SC, 140 * SC, 180 * SC, 4); c.fillStyle = '#d8cdb4'; c.fill(); M.text(c, 'ENLIST', 0, -50 * SC, { size: 30 * SC, weight: 900, align: 'center', color: '#7a1f1a', shadow: false }); c.fillStyle = '#7a1f1a'; c.fillRect(-40 * SC, -10 * SC, 80 * SC, 70 * SC); c.restore(); }
  c.restore();
  if (tod === 'storm' || v.stalled) { M.weather(c, 'rain', t, W, H, { count: 500 }); c.fillStyle = 'rgba(20,26,36,.25)'; c.fillRect(0, 0, W, H); }
}
// price tag flip: $500 (1912) -> $400 (1955)
function priceScene(c, t, v, dur, i) {
  landscape(c, t, { tod: 'dawn', stake: true }, dur, i); c.fillStyle = 'rgba(6,14,28,.5)'; c.fillRect(0, 0, W, H);
  const flip = M.seg(t, dur * .38, dur * .38 + .6, 'inOutCubic'), sy = Math.abs(Math.cos(flip * Math.PI)), second = flip > .5;
  const cy = WIDE ? H * .42 : 760, tw = (WIDE ? 760 : 760) * SC, th = (WIDE ? 360 : 380) * SC;
  c.save(); c.translate(CX, cy); c.rotate(-.03); c.scale(1, Math.max(.02, sy));
  M.rr(c, -tw / 2, -th / 2, tw, th, 24 * SC); c.fillStyle = second ? '#f3ead7' : '#f6e3b4'; c.fill(); c.strokeStyle = second ? RED : COPPER; c.lineWidth = 10 * SC; c.stroke();
  c.fillStyle = NAVY; c.beginPath(); c.arc(-tw / 2 + 50 * SC, 0, 18 * SC, 0, 7); c.fill();
  M.text(c, second ? `$${v.b}` : `$${v.a}`, 30 * SC, -th / 2 + 40 * SC, { size: 200 * SC, weight: 900, align: 'center', color: second ? RED : NAVY, shadow: false });
  M.text(c, second ? `${v.lb} · ${v.yb}` : `${v.la} · ${v.ya}`, 30 * SC, th / 2 - 100 * SC, { size: 60 * SC, weight: 800, align: 'center', color: NAVY, shadow: false });
  c.restore();
  // years ticker: lands exactly on 1955
  const yr = Math.round(M.lerp(+v.ya, +v.yb, M.seg(t, dur * .1, dur * .38, 'inOutSine')));
  M.text(c, String(t < dur * .1 ? v.ya : yr), CX, cy + th / 2 + 50 * SC, { size: 110 * SC, weight: 800, align: 'center', color: '#fff' });
  M.text(c, 'taxes paid every year in between', CX, cy + th / 2 + 175 * SC, { size: (WIDE ? 44 : 48) * SC, weight: 600, align: 'center', color: GOLD, alpha: M.seg(t, .6, 1.2), maxW: 860 * SC });
  srcLine(c, v.src);
}
// building-permit bars (values from Chastko table 2-1, millions of dollars; bars start at zero)
const PERMITS = [[1910, 5.589594, '$5.6M'], [1911, 12.907638, '$12.9M'], [1912, 20.39422, '$20.4M']];
function barsScene(c, t, v, dur, i) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d2140'); g.addColorStop(1, '#071226'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(120,170,230,.10)'; c.lineWidth = 1; const gs = 48 * SC, off = (t * 10) % gs; for (let x = -gs + off; x < W; x += gs) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += gs) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  if (v.taxes) { // schematic: two lines falling together (no values)
    const x0 = WIDE ? 220 : 90, x1 = WIDE ? W - 220 : W - 170, y0 = WIDE ? H * .4 : 640, y1 = WIDE ? H * .8 : 1250, p = M.seg(t, .2, dur - .5, 'inOutSine');
    [['LAND SALES', GOLD, 0], ['TAX COLLECTIONS', '#9fd0ff', 60 * SC]].forEach(([lab, col, dy]) => { c.strokeStyle = col; c.lineWidth = 10 * SC; c.lineCap = 'round'; c.beginPath();
      for (let u = 0; u <= p + 1e-6; u += .02) { const x = M.lerp(x0, x1, u), y = M.lerp(y0 + dy, y1 - 60 * SC + dy, u * u * (3 - 2 * u)) + Math.sin(u * 20 + dy) * 6 * SC; u ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      const ey = M.lerp(y0 + dy, y1 - 60 * SC + dy, p * p * (3 - 2 * p)); M.text(c, lab, M.lerp(x0, x1, p) - 10 * SC, dy ? ey + 24 * SC : ey - 84 * SC, { size: (WIDE ? 44 : 44) * SC, weight: 800, color: col, align: 'right', alpha: M.seg(t, .5, 1) }); });
    M.chip(c, 'SCHEMATIC · NO VALUES', WIDE ? W - 90 : CX, WIDE ? 120 : 560, { align: WIDE ? 'right' : 'center', size: (WIDE ? 34 : 40) * SC, bg: '#9fb0c8', color: NAVY });
    lower(c, t, v, true); srcLine(c, v.src); return; }
  M.text(c, 'VALUE OF BUILDING PERMITS · CALGARY', CX, WIDE ? 90 : 330, { size: (WIDE ? 46 : 46) * SC, weight: 800, align: 'center', color: '#fff', maxW: (WIDE ? 1600 : 880) * SC });
  const base = WIDE ? H * .72 : 1200, top = WIDE ? H * .2 : 500, max = 22, bw = (WIDE ? 220 : 190) * SC, gap = (WIDE ? 120 : 60) * SC, nb = 4, totalW = nb * bw + (nb - 1) * gap, xs = CX - totalW / 2;
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3 * SC; c.beginPath(); c.moveTo(xs - 30 * SC, base); c.lineTo(xs + totalW + 30 * SC, base); c.stroke();
  const shake = v.crack ? Math.sin(t * 60) * 4 * SC * M.seg(t, .4, 1) : 0;
  PERMITS.slice(0, v.show || 3).forEach(([yr, val, lab], k) => { const isNew = k === (v.show || 3) - 1 && !v.fall && !v.crack, gp = isNew ? M.seg(t, .15, 1.3, 'outCubic') : 1;
    const h = (base - top) * val / max * gp, x = xs + k * (bw + gap) + (k === 2 ? shake : 0);
    const gr = c.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, k === 2 ? GOLD : '#d9b45a'); gr.addColorStop(1, '#8a6a20'); c.fillStyle = gr; c.fillRect(x, base - h, bw, h);
    if (v.crack && k === 2) { const cp = M.seg(t, .6, 1.6); c.strokeStyle = '#0b1f3a'; c.lineWidth = 6 * SC; c.beginPath(); let yy = base - h; c.moveTo(x + bw * .5, yy); for (let s = 1; s <= 8 * cp; s++) { yy += h / 9; c.lineTo(x + bw * (.5 + (s % 2 ? .18 : -.15)), yy); } c.stroke(); }
    M.text(c, String(yr), x + bw / 2, base + 16 * SC, { size: (WIDE ? 48 : 52) * SC, weight: 800, align: 'center', color: '#fff' });
    if (gp > .9) M.text(c, lab, x + bw / 2, base - h - (WIDE ? 70 : 76) * SC, { size: (WIDE ? 56 : 60) * SC, weight: 800, align: 'center', color: '#fff', alpha: isNew ? M.seg(t, 1.1, 1.4) : 1 }); });
  if (v.record && (v.show || 3) >= 3) { const s = M.seg(t, v.crack ? 0 : 1.3, (v.crack ? 0 : 1.3) + .35, 'outBack'); if (s > 0) { c.save(); const x = xs + 2 * (bw + gap) + bw * (WIDE ? 1.55 : 1.2), y = base - (base - top) * PERMITS[2][1] / max + (WIDE ? 90 : 120) * SC; c.translate(x, y); c.rotate(-.12); c.scale(M.lerp(1.8, 1, Math.min(1, s)), M.lerp(1.8, 1, Math.min(1, s))); c.strokeStyle = RED; c.lineWidth = 7 * SC; M.rr(c, -150 * SC, -42 * SC, 300 * SC, 84 * SC, 10); c.stroke(); M.text(c, 'RECORD', 0, 0, { size: 60 * SC, weight: 900, align: 'center', base: 'middle', color: RED, shadow: false }); c.restore(); } }
  if (v.fall) { const p = M.seg(t, .4, 1.4, 'outCubic'), x = xs + 3 * (bw + gap), half = base - (base - top) * PERMITS[2][1] / 2 / max;
    c.setLineDash([14 * SC, 10 * SC]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4 * SC; c.beginPath(); c.moveTo(xs + 2 * (bw + gap), half); c.lineTo(M.lerp(xs + 2 * (bw + gap), x + bw, p), half); c.stroke(); c.setLineDash([]);
    M.text(c, 'HALF OF 1912', xs + 2 * (bw + gap) + bw / 2, half - 54 * SC, { size: (WIDE ? 34 : 36) * SC, weight: 700, align: 'center', color: '#dfe7f2', alpha: p });
    M.text(c, '1913', x + bw / 2, base + 16 * SC, { size: (WIDE ? 48 : 52) * SC, weight: 800, align: 'center', color: '#fff' });
    const ap = M.seg(t, 1.2, 2.0, 'inCubic'), ay = M.lerp(half - 40 * SC, base - 60 * SC, ap); c.fillStyle = RED; c.fillRect(x + bw / 2 - 14 * SC, half - 40 * SC, 28 * SC, ay - (half - 40 * SC)); c.beginPath(); c.moveTo(x + bw / 2 - 46 * SC, ay); c.lineTo(x + bw / 2 + 46 * SC, ay); c.lineTo(x + bw / 2, ay + 60 * SC); c.fill();
    M.text(c, 'LESS THAN HALF', x + bw / 2, half - 130 * SC, { size: (WIDE ? 48 : 46) * SC, weight: 900, align: 'center', color: RED, alpha: M.seg(t, 1.6, 2), maxW: (WIDE ? 420 : 260) * SC }); }
  srcLine(c, v.src);
}
// Calgary map from the geo pack (metres; north up)
const GEO = window.GEO || {};
const COMMS = {}; ((GEO.communities || {}).items || []).forEach(it => { COMMS[it.name] = it; });
function commCentre(name) { const it = COMMS[name]; if (!it) return [0, 0]; let sx = 0, sy = 0, n = 0; it.polys.forEach(pp => pp[0].forEach(q => { sx += q[0]; sy += q[1]; n++; })); return [sx / n, sy / n]; }
const LIM = { x0: -4980, x1: 4910, y0: -4970, y1: 5600 };   // approximate 1910 limits on today's roads (37 St W, Barlow Tr, 59 Ave S, McKnight Blvd)
const titleCase = s => s.toLowerCase().replace(/(^|[\s/])\S/g, m => m.toUpperCase());
function citymap(c, t, v, dur) {
  const p = M.seg(t, 0, dur, 'inOutSine');
  const VW = v.view ? VIEWS[v.hwy ? 'flHwy' : v.view] : null;
  const f = VW ? (!WIDE && VW.cv ? VW.cv : VW.c) : v.focus ? (PINS[v.focus] || commCentre(v.focus)) : [-1500, 1500];
  const z0 = v.hookmap ? (VW ? (WIDE ? VW.z : VW.zv) * .55 : .95) : (VW ? (WIDE ? VW.z : VW.zv) * .92 : 1), z1 = VW ? (WIDE ? VW.z : VW.zv) : v.focus ? (['mcdougall', 'library'].includes(v.focus) ? 2.6 : v.focus === 'ucalgary' || v.focus === 'UNIVERSITY OF CALGARY' ? 1.9 : v.focus === 'ROSSCARROCK' ? 1.9 : 2.2) : 1.06;
  let zp = v.hookmap ? M.seg(t, 0, 2.2, 'outCubic') : p, zoom = M.lerp(z0, z1, zp), ctr = VW && VW.fixed ? [f[0], f[1]] : [M.lerp(-1500, f[0], zp * .9), M.lerp(1500, f[1], zp * .9)];
  if (THUMB === 'wide') { zoom = .36; ctr = [-3000, -9800]; }
  const span = v.ring ? 21000 : (v.limits ? 15500 : 13000), mw = WIDE ? W : W - 120, mh = WIDE ? H : (v.hookmap ? 1500 : 1180), top = WIDE ? 0 : (v.hookmap ? 160 : 280);
  const s = Math.min(mw, mh) / span * zoom * (WIDE && !v.limits ? 1.25 : 1), ox = WIDE ? W * .56 : mw / 2 + 30, oy = top + mh * (WIDE ? .58 : .56);
  const X = q => [ox + (q[0] - ctr[0]) * s, oy - (q[1] - ctr[1]) * s];
  c.fillStyle = v.hookmap ? '#050b16' : '#0b1626'; c.fillRect(0, 0, W, H);
  c.save(); if (!WIDE && !v.hookmap) { c.beginPath(); c.rect(0, top, W, mh); c.clip(); }
  const poly = (pts, close = true) => { c.beginPath(); pts.forEach((q, k) => { const [x, y] = X(q); k ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); };
  (GEO.boundary || []).forEach(pp => { poly(pp); c.fillStyle = '#15243a'; c.fill(); c.strokeStyle = 'rgba(159,176,200,.35)'; c.lineWidth = 2; c.stroke(); });
  c.strokeStyle = 'rgba(255,255,255,.11)'; c.lineWidth = 1; ((GEO.communities || {}).items || []).forEach(it => it.polys.forEach(pp => { poly(pp[0]); c.stroke(); }));
  (GEO.water || []).forEach(wt => { const pts = wt.poly || wt.pts || wt; if (Array.isArray(pts) && pts.length > 2 && Array.isArray(pts[0]) && typeof pts[0][0] === 'number') { poly(pts); c.fillStyle = '#244a72'; c.fill(); } });
  (GEO.rivers || []).forEach(r => { c.strokeStyle = /Bow|Elbow/.test(r.name) ? '#4f86b8' : 'rgba(79,134,184,.6)'; c.lineWidth = (/Bow|Elbow/.test(r.name) ? 5 : 2) * SC; (r.lines || []).forEach(l => { poly(l, false); c.stroke(); }); });
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.8 * SC; (GEO.roads || []).forEach(r => (r.lines || []).forEach(l => { poly(l, false); c.stroke(); }));
  const dim = v.dim ? .5 + .5 * Math.sin(t * 2) : 1;
  (v.comms || []).forEach((nm, k) => { const it = COMMS[nm]; if (!it) return; const a = v.hookmap ? .8 + .2 * Math.sin(t * 4) : M.seg(t, .3 + k * .25, .9 + k * .25) * (v.dim ? .55 + .45 * dim : 1);
    it.polys.forEach(pp => { poly(pp[0]); c.fillStyle = `rgba(242,182,50,${.38 * a})`; c.fill(); c.strokeStyle = `rgba(242,182,50,${a})`; c.lineWidth = 4 * SC; c.stroke(); }); });
  if (v.limits) { const lp = v.dim ? 1 : M.seg(t, .2, 1.8, 'inOutCubic'), pts = [[LIM.x0, LIM.y0], [LIM.x1, LIM.y0], [LIM.x1, LIM.y1], [LIM.x0, LIM.y1], [LIM.x0, LIM.y0]];
    const per = 2 * ((LIM.x1 - LIM.x0) + (LIM.y1 - LIM.y0)); let left = per * lp; c.strokeStyle = GOLD; c.lineWidth = 7 * SC; c.setLineDash([22 * SC, 12 * SC]); c.beginPath(); let [x, y] = X(pts[0]); c.moveTo(x, y);
    for (let k = 1; k < pts.length && left > 0; k++) { const a = pts[k - 1], b = pts[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = Math.min(1, left / L); const q = X([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); c.lineTo(q[0], q[1]); left -= L; } c.stroke(); c.setLineDash([]);
    if (v.west) { const pu = .5 + .5 * Math.sin(t * 5); const A = X([LIM.x0, LIM.y0]), B = X([LIM.x0, LIM.y1]); c.strokeStyle = `rgba(247,147,30,${.6 + .4 * pu})`; c.lineWidth = 14 * SC; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
      M.text(c, '37 ST W', A[0] - 18 * SC, (A[1] + B[1]) / 2, { size: (WIDE ? 40 : 44) * SC, weight: 800, align: 'right', base: 'middle', color: ORANGE, stroke: 6, strokeColor: '#06101f' }); }
    const tl = X([LIM.x0, LIM.y1]); M.text(c, '1910 LIMITS (APPROX.)', tl[0] + 10 * SC, tl[1] - (WIDE ? 50 : 56) * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, color: GOLD, alpha: M.seg(t, 1, 1.5) || (v.dim ? 1 : 0), stroke: 6, strokeColor: '#06101f' }); }
  if (v.ring) { const rp = M.seg(t, .4, 2.4, 'outCubic'), o = X([0, 0]), R = 8000 * s * rp; c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.beginPath(); c.arc(o[0], o[1], R, 0, 7); c.stroke(); c.fillStyle = 'rgba(242,182,50,.08)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3 * SC; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(o[0] + R * .707, o[1] - R * .707); c.stroke();
    M.text(c, 'ABOUT 8 KM', o[0] + R * .38 + 16 * SC, o[1] - R * .38, { size: (WIDE ? 44 : 48) * SC, weight: 800, color: '#fff', stroke: 6, strokeColor: '#06101f', alpha: rp > .8 ? 1 : 0 });
    c.fillStyle = GOLD; c.beginPath(); c.arc(o[0], o[1], 12 * SC, 0, 7); c.fill(); M.text(c, 'CENTRAL POST OFFICE (APPROX.)', o[0], o[1] + 22 * SC, { size: (WIDE ? 28 : 30) * SC, weight: 700, align: 'center', color: '#fff', stroke: 5, strokeColor: '#06101f' }); }
  if (v.swap) { const A = X(commCentre('HOUNSFIELD HEIGHTS/BRIAR HILL')), B = X(commCentre('UNIVERSITY OF CALGARY')), u = M.seg(t, .6, 2.2, 'inOutCubic'); if (u > 0) { const mid = [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 160 * SC], P2 = w => [(1 - w) ** 2 * A[0] + 2 * (1 - w) * w * mid[0] + w * w * B[0], (1 - w) ** 2 * A[1] + 2 * (1 - w) * w * mid[1] + w * w * B[1]];
      c.strokeStyle = ORANGE; c.lineWidth = 8 * SC; c.setLineDash([20 * SC, 10 * SC]); c.beginPath(); for (let w = 0; w <= u + 1e-6; w += .02) { const q = P2(Math.min(w, u)); w ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); c.setLineDash([]); } }
  if (v.homes) { const it = COMMS[v.focus] || COMMS['RENFREW']; if (it) { const pg = it.polys[0][0]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; pg.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      const inside = (x, y) => { let o = false; for (let a = 0, b = pg.length - 1; a < pg.length; b = a++) { const A = pg[a], B = pg[b]; if ((A[1] > y) !== (B[1] > y) && x < (B[0] - A[0]) * (y - A[1]) / (B[1] - A[1]) + A[0]) o = !o; } return o; };
      let n = 0; for (let yy = y1 - 120; yy > y0; yy -= 190) for (let xx = x0 + 120; xx < x1; xx += 190) { if (!inside(xx, yy)) continue; const a = M.seg(t, .4 + n * .025, .7 + n * .025, 'outBack'); n++; if (a <= 0) continue; const q = X([xx, yy]), hs = 11 * SC * Math.min(1, a); c.fillStyle = CREAM; c.fillRect(q[0] - hs, q[1] - hs * .6, hs * 2, hs * 1.4); c.beginPath(); c.moveTo(q[0] - hs * 1.25, q[1] - hs * .6); c.lineTo(q[0], q[1] - hs * 1.6); c.lineTo(q[0] + hs * 1.25, q[1] - hs * .6); c.fillStyle = RED; c.fill(); } } }
  if (v.trail) { const ks = Array.isArray(v.trail) ? v.trail : ['bowness', 'renfrew', 'airport'], u = (v.still ? 1 : M.seg(t, .4, 2.6, 'inOutCubic')) * (ks.length - 1); c.strokeStyle = GOLD; c.lineWidth = 7 * SC; c.setLineDash([22 * SC, 12 * SC]); c.beginPath(); const A0 = X(PINS[ks[0]]); c.moveTo(A0[0], A0[1]);
    for (let j = 1; j < ks.length; j++) { const a = X(PINS[ks[j - 1]]), b = X(PINS[ks[j]]), w = Math.max(0, Math.min(1, u - (j - 1))); if (w <= 0) break; c.lineTo(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w); } c.stroke(); c.setLineDash([]); }
  (v.pins || []).forEach((pk, j) => { const q = X(PINS[pk]), a = (v.still || v.hookmap) ? 1 : M.seg(t, .2 + j * .35, .6 + j * .35, 'outBack'); if (a <= 0) return; const big = v.focus === pk;
    const ring = fr(t * .7 + j * .3); c.strokeStyle = `rgba(242,182,50,${.8 * (1 - ring)})`; c.lineWidth = 4 * SC; c.beginPath(); c.arc(q[0], q[1], (16 + 60 * ring) * SC, 0, 7); c.stroke();
    c.fillStyle = pk === 'airport' ? ORANGE : pk === 'farm' ? RED : GOLD; c.beginPath(); c.arc(q[0], q[1], (big ? 18 : 13) * SC * Math.min(1, a), 0, 7); c.fill(); c.strokeStyle = '#06101f'; c.lineWidth = 3 * SC; c.stroke();
    const right = q[0] < W * .62, longV = !WIDE && PIN_LABEL[pk].length > 24; if (longV) M.text(c, PIN_LABEL[pk], CX, q[1] - 70 * SC, { size: 40 * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 7, strokeColor: '#06101f', maxW: 900, alpha: Math.min(1, a) }); else M.text(c, PIN_LABEL[pk], q[0] + (pk === 'mosque' ? 0 : (right ? 28 : -28) * SC), q[1] - (pk === 'mosque' ? 56 * SC : 0), { size: (big ? (WIDE ? 48 : 52) : (WIDE ? 36 : 40)) * SC, weight: 800, align: pk === 'mosque' ? 'center' : (right ? 'left' : 'right'), base: 'middle', color: '#fff', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, a) }); });
  (v.comms || []).forEach((nm, k) => { if (!COMMS[nm]) return; if (v.hookmap || v.labels || v.merge || v.annex || ((v.pins || []).includes('ucalgary') && nm === 'UNIVERSITY OF CALGARY')) return; const a = M.seg(t, .5 + k * .25, 1 + k * .25); const q = X(commCentre(nm)); const lab = titleCase(nm); if ((v.pins || []).length) return;
    M.text(c, lab, q[0], q[1], { size: (v.focus === nm ? (WIDE ? 50 : 54) : (WIDE ? 34 : 36)) * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 7, strokeColor: '#06101f', alpha: a }); });
  flMapExtra(c, t, v, X, s);
  // downtown marker for orientation
  const d = X([0, 0]); if (v.tram && v.trail) { const A = X(PINS[v.trail[0]]), B = X(PINS[v.trail[1]]), u = M.seg(t, .4, 2.6, 'inOutCubic'), q = [M.lerp(A[0], B[0], u), M.lerp(A[1], B[1], u)]; if (u < .98) streetcar(c, q[0], q[1] - 10 * SC, .45 * SC, false); else { c.fillStyle = '#c9302c'; M.rr(c, q[0] - 50 * SC, q[1] - 46 * SC, 100 * SC, 36 * SC, 8 * SC); c.fill(); c.fillStyle = '#cfe0ea'; c.fillRect(q[0] - 42 * SC, q[1] - 40 * SC, 84 * SC, 12 * SC); M.text(c, 'ROUTE 24 · OGDEN', q[0], q[1] - 92 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', color: '#fff', stroke: 6, strokeColor: '#06101f' }); } }
  if (!v.ring && !v.hookmap && !(v.pins || []).includes('downtown')) { c.fillStyle = '#fff'; c.beginPath(); c.arc(d[0], d[1], 7 * SC, 0, 7); c.fill(); M.text(c, 'Downtown', d[0] + 14 * SC, d[1], { size: (WIDE ? 26 : 28) * SC, weight: 700, base: 'middle', color: '#dfe7f2', alpha: .85 }); }
  c.restore();
  const nx = WIDE ? W - 90 : W - 190, ny = WIDE ? 170 : 400; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 30 * SC); c.lineTo(nx - 14 * SC, ny + 8 * SC); c.lineTo(nx + 14 * SC, ny + 8 * SC); c.fill(); M.text(c, 'N', nx, ny + 14 * SC, { size: 26 * SC, weight: 800, align: 'center', color: '#fff' });
  if (!THUMB) M.source(c, OSM + ' · community outlines are today\'s · pins approximate', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 20 : 22) * SC, maxW: WIDE ? 1400 : 860 });
}
// survey grid on bare prairie (top-down, slight tilt)
function platScene(c, t, v, dur, i, hook) {
  const tod = v.tod || 'day', ghost = !!v.ghost, p = M.seg(t, 0, dur, 'linear');
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, ghost ? '#2a2236' : '#8c8a4e'); g.addColorStop(1, ghost ? '#120e18' : '#5f5a30'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(13); c.lineWidth = 2 * SC; for (let k = 0; k < 700; k++) { const x = r() * W, y = r() * H, h = (6 + 10 * r()) * SC; c.strokeStyle = `rgba(${ghost ? '80,70,110' : '50,45,20'},${.25 + .3 * r()})`; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(t * 2 + x) * 3, y - h); c.stroke(); }
  c.save(); c.translate(W / 2, H / 2); c.rotate(-.12); c.scale(1 + .06 * p, 1 + .06 * p); c.translate(-W / 2, -H / 2);
  const cell = (WIDE ? 120 : 110) * SC, street = 26 * SC, cols = Math.ceil(W * 1.4 / cell), rows = Math.ceil(H * 1.3 / cell), x0 = -W * .2, y0 = -H * .15;
  const drawP = hook || v.draw ? M.seg(t, 0, hook ? 1.6 : dur * .7, 'inOutCubic') : 1, fade = ghost ? .35 + .35 * Math.sin(t * 7) * Math.sin(t * 2.3) - M.seg(t, dur * .5, dur, 'linear') * .3 : 1;
  const ink = ghost ? `rgba(200,190,255,${Math.max(0, fade)})` : 'rgba(255,248,225,.9)';
  c.strokeStyle = ink; c.lineWidth = 3 * SC;
  for (let a = 0; a <= rows; a++) { const y = y0 + a * cell, L = W * 1.4 * clamp01(drawP * 1.6 - a / rows * .6); c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + L, y); c.stroke(); c.beginPath(); c.moveTo(x0, y + street); c.lineTo(x0 + L, y + street); c.stroke(); }
  for (let b = 0; b <= cols; b += 3) { const x = x0 + b * cell, L = H * 1.3 * clamp01(drawP * 1.6 - b / cols * .6); c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + L); c.stroke(); }
  if (!ghost) { const rs = M.rng(29); for (let k = 0; k < 40; k++) { const a = Math.floor(rs() * rows), b = Math.floor(rs() * cols), when = hook ? .6 + rs() * 2.2 : .8 + rs() * (dur - 1.2); const s = M.seg(t, when, when + .25, 'outBack'); if (s <= 0) continue;
    const x = x0 + b * cell + cell * .5, y = y0 + a * cell + street + (cell - street) * .5; c.save(); c.translate(x, y); c.rotate(-.2 + rs() * .4); c.scale(Math.min(1.3, s), Math.min(1.3, s)); M.rr(c, -44 * SC, -18 * SC, 88 * SC, 36 * SC, 5); c.fillStyle = RED; c.fill(); M.text(c, 'SOLD', 0, 0, { size: 24 * SC, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); } }
  if (v.draw && !ghost) { const rs = M.rng(31); for (let k = 0; k < 30; k++) { const a = Math.floor(rs() * rows), b = Math.floor(rs() * cols), x = x0 + b * cell, y = y0 + a * cell; const s = M.seg(t, .4 + k * .08, .7 + k * .08, 'outBack'); if (s <= 0) continue; c.fillStyle = '#7a5a3a'; c.fillRect(x - 3 * SC, y - 26 * SC * s, 6 * SC, 26 * SC * s); c.fillStyle = RED; c.fillRect(x + 3 * SC, y - 26 * SC * s, 14 * SC, 8 * SC); } }
  c.restore();
  if (ghost) { M.text(c, 'LAKE VIEW HEIGHTS', CX, WIDE ? H * .5 : 900, { size: (WIDE ? 90 : 84) * SC, weight: 800, align: 'center', base: 'middle', color: `rgba(220,210,255,${.25 + .4 * Math.max(0, fade)})`, shadow: false, maxW: (WIDE ? 1500 : 860) * SC }); M.chip(c, 'ILLUSTRATION · PLAN NEVER BUILT', CX, WIDE ? H * .5 + 90 : 1000, { align: 'center', size: (WIDE ? 30 : 34) * SC, bg: '#9fb0c8', color: NAVY }); }
  c.fillStyle = 'rgba(6,14,28,.25)'; c.fillRect(0, 0, W, H);
}
// arcs converging on Western Canada (schematic)
function arrivalsScene(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const hub = WIDE ? [W * .42, H * .55] : [CX - 60 * SC, 900], R = 120 * SC;
  const g = c.createRadialGradient(hub[0], hub[1], 10, hub[0], hub[1], R * 2.2); g.addColorStop(0, 'rgba(242,182,50,.55)'); g.addColorStop(1, 'rgba(242,182,50,0)'); c.fillStyle = g; c.beginPath(); c.arc(hub[0], hub[1], R * 2.2, 0, 7); c.fill();
  M.text(c, v.hub || 'WESTERN CANADA', hub[0], hub[1] - 20 * SC, { size: (WIDE ? 54 : 56) * SC, weight: 900, align: 'center', color: '#fff' });
  const src = WIDE ? [[W * .86, H * .62], [W * .9, H * .22], [W * .06, H * .25]] : [[W - 190, 1250], [W - 200, 520], [80, 500]];
  v.origins.forEach((lab, k) => { const a = src[k], pp = M.seg(t, .3 + k * .5, 2.3 + k * .5, 'inOutCubic'), mid = [(a[0] + hub[0]) / 2, Math.min(a[1], hub[1]) - 220 * SC];
    const pt = u => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mid[0] + u * u * hub[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * mid[1] + u * u * hub[1]];
    c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.setLineDash([16 * SC, 10 * SC]); c.beginPath(); for (let u = 0; u <= pp + 1e-6; u += .02) { const q = pt(Math.min(u, pp)); u ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); c.setLineDash([]);
    for (let d = 0; d < 6; d++) { const u = fr(t * .35 + d / 6) * pp; const q = pt(u); c.fillStyle = CREAM; c.beginPath(); c.arc(q[0], q[1], 6 * SC, 0, 7); c.fill(); }
    c.fillStyle = CREAM; c.beginPath(); c.arc(a[0], a[1], 12 * SC, 0, 7); c.fill();
    M.text(c, lab, a[0], a[1] + 24 * SC, { size: (WIDE ? 46 : 48) * SC, weight: 800, align: k === 2 ? 'left' : 'center', color: '#fff', maxW: 420 * SC, alpha: M.seg(t, .2 + k * .5, .6 + k * .5) }); });
  M.source(c, SCHEM + ' · ' + v.src, WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// Lowes's offices: schematic Alberta + an arc to London
const AB = [[-110, 49], [-110, 60], [-120, 60], [-120, 53.8], [-118.5, 53.1], [-117.2, 52.2], [-116, 51.2], [-114.6, 49.9], [-114.06, 49]];
const ABC = { 'Calgary': [-114.07, 51.05], 'Edmonton': [-113.49, 53.55], 'Lethbridge': [-112.84, 49.69], 'Medicine Hat': [-110.68, 50.04] };
function officesScene(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const k = Math.cos(52 * Math.PI / 180), mw = WIDE ? W * .5 : W - 200, mh = WIDE ? H * .8 : 900, s = Math.min(mw / (10 * k), mh / 11), ox = WIDE ? W * .32 : CX - 20, oy = WIDE ? H * .52 : 860;
  const X = ([lo, la]) => [ox + (lo + 115) * k * s, oy - (la - 54.5) * s];
  c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = '#1d2b22'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.45)'; c.lineWidth = 3 * SC; c.stroke();
  M.text(c, 'ALBERTA', X([-115, 57])[0], X([-115, 57])[1], { size: (WIDE ? 44 : 48) * SC, weight: 800, align: 'center', color: '#dfe7f2', alpha: .5 });
  v.cities.filter(n => ABC[n]).forEach((n, j) => { const q = X(ABC[n]), a = M.seg(t, .3 + j * .4, .7 + j * .4, 'outBack'); if (a <= 0) return; c.fillStyle = n === 'Calgary' ? GOLD : CREAM; c.beginPath(); c.arc(q[0], q[1], 13 * SC * Math.min(1, a), 0, 7); c.fill();
    M.text(c, n, q[0] + 22 * SC, q[1], { size: (WIDE ? 40 : 44) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f', alpha: Math.min(1, a) }); });
  const lp = M.seg(t, 2.2, 3.6, 'inOutCubic'), A = X(ABC.Calgary), B = WIDE ? [W - 140, H * .3] : [W - 160, 420], mid = [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 300 * SC];
  if (lp > 0) { c.strokeStyle = ORANGE; c.lineWidth = 6 * SC; c.setLineDash([16 * SC, 10 * SC]); c.beginPath(); for (let u = 0; u <= lp + 1e-6; u += .02) { const uu = Math.min(u, lp), x = (1 - uu) ** 2 * A[0] + 2 * (1 - uu) * uu * mid[0] + uu * uu * B[0], y = (1 - uu) ** 2 * A[1] + 2 * (1 - uu) * uu * mid[1] + uu * uu * B[1]; u ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.setLineDash([]);
    if (lp > .95) { c.fillStyle = ORANGE; c.beginPath(); c.arc(B[0], B[1], 14 * SC, 0, 7); c.fill(); M.text(c, 'London, England', B[0], B[1] + 26 * SC, { size: (WIDE ? 44 : 46) * SC, weight: 800, align: 'right', color: '#fff' }); } }
  M.source(c, 'Schematic map, not to scale · ' + v.src, WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// money stream from Britain thinning (schematic)
function worldScene(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const A = WIDE ? [W * .8, H * .5] : [W - 220, 760], B = WIDE ? [W * .22, H * .74] : [200, 1180], mid = [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 280 * SC];
  const thin = M.seg(t, 1.2, dur - .4, 'inOutSine'), lw = M.lerp(34, 3, thin) * SC;
  const pt = u => [(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * mid[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * mid[1] + u * u * B[1]];
  c.strokeStyle = 'rgba(242,182,50,.85)'; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); for (let u = 0; u <= 1; u += .02) { const q = pt(u); u ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
  const n = Math.round(M.lerp(18, 2, thin)); for (let d = 0; d < n; d++) { const q = pt(fr(t * .3 + d / n)); M.text(c, '$', q[0], q[1], { size: 40 * SC, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); }
  [[A, 'BRITAIN'], [B, 'WESTERN CANADA']].forEach(([q, lab]) => { c.fillStyle = CREAM; c.beginPath(); c.arc(q[0], q[1], 16 * SC, 0, 7); c.fill(); M.text(c, lab, q[0], q[1] + 30 * SC, { size: (WIDE ? 50 : 52) * SC, weight: 900, align: 'center', color: '#fff' }); });
  const fl = .6 + .4 * Math.sin(t * 9); M.chip(c, 'BALKAN WARS · 1912–13', A[0], A[1] - 110 * SC, { align: 'center', size: (WIDE ? 38 : 42) * SC, bg: RED, color: '#fff', alpha: M.seg(t, .4, .8) * fl });
  M.source(c, 'Schematic · ' + v.src, WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// oil derrick at Turner Valley (illustration)
function oilScene(c, t, v, dur, i) {
  landscape(c, t, { tod: v.tod || 'day' }, dur, i);
  const gy = H * (WIDE ? .72 + .0 : .62), x = WIDE ? W * .62 : CX + 120 * SC, h = (WIDE ? 420 : 520) * SC, bw = 90 * SC;
  c.strokeStyle = '#2a1e14'; c.lineWidth = 6 * SC; c.beginPath(); c.moveTo(x - bw, gy); c.lineTo(x - 12 * SC, gy - h); c.lineTo(x + 12 * SC, gy - h); c.lineTo(x + bw, gy); c.stroke();
  for (let k = 1; k < 8; k++) { const y = gy - h * k / 8, w2 = M.lerp(bw, 12 * SC, k / 8); c.lineWidth = 3 * SC; c.beginPath(); c.moveTo(x - w2, y); c.lineTo(x + w2, y); c.stroke(); c.beginPath(); c.moveTo(x - w2, y); c.lineTo(x + M.lerp(bw, 12 * SC, (k - 1) / 8), y + h / 8); c.stroke(); }
  c.fillStyle = '#3a2a1c'; c.fillRect(x - 200 * SC, gy - 70 * SC, 120 * SC, 70 * SC);
  const burst = v.burst === false ? 0 : M.seg(t, .8, 1.6, 'outCubic'); if (burst > 0) { const r = M.rng(8); for (let k = 0; k < 160; k++) { const u = fr(t * (.4 + r() * .4) + r()), ang = -Math.PI / 2 + (r() - .5) * .9, d = u * (WIDE ? 420 : 520) * SC * burst; c.fillStyle = `rgba(${200 + 40 * r() | 0},${210 + 30 * r() | 0},${220},${(1 - u) * .55})`; c.beginPath(); c.arc(x + Math.cos(ang) * d + Math.sin(t * 3 + k) * 10, gy - h + Math.sin(ang) * d, (8 + 26 * u) * SC, 0, 7); c.fill(); } }
  const r3 = M.rng(3); for (let k = 0; k < 10; k++) person(c, x - 420 * SC + k * 40 * SC + r3() * 20 * SC, gy + 30 * SC + r3() * 10 * SC, 1.1 * SC, '#1a1410', k % 2 ? 'fedora' : 'bowler', t * 2 + k);
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}
// 1950s line of buyers outside a City land office
function queueScene(c, t, v, dur, i, hook) {
  const tl = v.timelapse ? M.seg(t, 0, dur, 'linear') : 0;
  landscape(c, t, { tod: tl > .7 ? 'dusk' : 'day' }, dur, i);
  const gy = H * (WIDE ? .76 : .64), track = (hook ? M.seg(t, 0, 3.5, 'outCubic') : M.seg(t, 0, dur, 'inOutSine')) * W * .25;
  c.save(); c.translate(-track, 0);
  const ox = W * (WIDE ? .78 : .86); c.fillStyle = '#d8d1c1'; c.fillRect(ox, gy - 210 * SC, 300 * SC, 210 * SC); c.fillStyle = '#5b6573'; c.fillRect(ox - 10 * SC, gy - 226 * SC, 320 * SC, 18 * SC); c.fillStyle = '#2b3442'; c.fillRect(ox + 30 * SC, gy - 120 * SC, 60 * SC, 120 * SC);
  c.fillStyle = 'rgba(140,190,230,.8)'; c.fillRect(ox + 130 * SC, gy - 160 * SC, 120 * SC, 70 * SC);
  M.rr(c, ox + 20 * SC, gy - 300 * SC, 260 * SC, 64 * SC, 8); c.fillStyle = NAVY; c.fill(); M.text(c, 'CITY LOTS', ox + 150 * SC, gy - 268 * SC, { size: 38 * SC, weight: 900, align: 'center', base: 'middle', color: GOLD, shadow: false });
  const r = M.rng(17); for (let k = 0; k < 34; k++) { const x = ox - 40 * SC - k * 58 * SC, y = gy + 8 * SC + (k % 3) * 4 * SC; const col = ['#2b2a33', '#4a3a2a', '#1f2a36', '#3c2a2a'][k % 4];
    person(c, x, y, (1.5 + .1 * r()) * SC, col, k % 2 ? 'fedora' : 'none', Math.sin(t * 1.5 + k) * .3); if (k % 5 === 2) { c.fillStyle = '#7a5a3a'; c.fillRect(x + 16 * SC, y - 30 * SC, 24 * SC, 30 * SC); } }
  c.restore();
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}
// City ledger: unpaid taxes written as assets; 1919 arrears list
function ledgerScene(c, t, v, dur) {
  c.fillStyle = '#1a140e'; c.fillRect(0, 0, W, H);
  const w = WIDE ? 1150 : 900, h = WIDE ? 640 : 1000, x = (W - w) / 2 - (WIDE ? 0 : 30), y = WIDE ? 300 : 420, rot = -.02 + .01 * Math.sin(t * .5);
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.translate(-(x + w / 2), -(y + h / 2));
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#f1e6c8'; c.fillRect(x, y, w, h); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(80,120,170,.35)'; c.lineWidth = 2; for (let yy = y + 150; yy < y + h - 30; yy += 54) { c.beginPath(); c.moveTo(x + 30, yy); c.lineTo(x + w - 30, yy); c.stroke(); }
  if (v.arrears) {
    M.text(c, 'Illustration', x + w - 20, y + h - 40, { size: 24, weight: 500, align: 'right', color: '#5b6573', shadow: false }); M.text(c, 'TAX ARREARS · 1919', x + w / 2, y + 40, { size: 62 * SC * (WIDE ? 1 : 1.1), weight: 900, align: 'center', color: '#1b1410', shadow: false });
    const r = M.rng(4), scroll = t * 40; for (let k = 0; k < 16; k++) { const yy = y + 150 + k * 54 - (scroll % 54); if (yy < y + 140 || yy > y + h - 60) continue; const hl = k === 7; if (hl) { c.fillStyle = `rgba(242,182,50,${M.seg(t, 1, 1.6)})`; c.fillRect(x + 40, yy - 6, w - 80, 46); }
      if (hl) M.text(c, 'LAKE VIEW HEIGHTS · lots · arrears', x + 60, yy, { size: 32 * SC * (WIDE ? 1 : 1.2), weight: 800, color: '#1b1410', shadow: false }); else { c.fillStyle = 'rgba(30,25,20,.55)'; c.fillRect(x + 60, yy + 10, (w - 200) * (.4 + .5 * r()), 14); } }
  } else {
    M.text(c, 'UNPAID TAXES', x + w * .27, y + 40, { size: 52 * SC * (WIDE ? 1 : 1.15), weight: 900, align: 'center', color: '#1b1410', shadow: false }); M.text(c, 'ASSETS', x + w * .75, y + 40, { size: 52 * SC * (WIDE ? 1 : 1.15), weight: 900, align: 'center', color: '#7a1f1a', shadow: false });
    c.strokeStyle = 'rgba(122,31,26,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w * .52, y + 30); c.lineTo(x + w * .52, y + h - 30); c.stroke();
    const r = M.rng(9); for (let k = 0; k < 14; k++) { const yy = y + 160 + k * 54, a = M.seg(t, .3 + k * .22, .6 + k * .22); if (a <= 0) continue; c.fillStyle = `rgba(30,25,20,${.6 * a})`; c.fillRect(x + 60, yy + 6, (w * .4) * (.5 + .45 * r()), 14);
      const b = M.seg(t, .6 + k * .22, 1.0 + k * .22); if (b > 0) { c.strokeStyle = `rgba(160,30,26,${b})`; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w * .47, yy + 13); c.lineTo(x + w * .57, yy + 13); c.stroke(); c.fillStyle = `rgba(160,30,26,${.85 * b})`; c.fillRect(x + w * .6, yy + 6, (w * .33) * (.5 + .45 * r()) * b, 14); } }
  }
  c.restore(); if (WIDE) lower(c, t, v, true); else { M.text(c, v.lower, CX, 300, { size: 72, weight: 800, align: 'center', color: '#fff', maxW: 860 }); } chipTop(c, t, v); srcLine(c, v.src);
}
// extra landscape props for Ep 3
function extraLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  flLand(c, t, v, dur, i, gy, hz, ink, S0, drift); if (v.palms) return;
  if (v.village) { for (let k = 0; k < 9; k++) { const x = W * (.12 + k * .085) - drift * .8, y = gy + H * .03 + (k % 2) * 6 * SC; cabin(c, x, y, S0 * (.5 + (k % 3) * .12), ink, false); } c.fillStyle = '#4f86b8'; c.fillRect(0, gy + H * .1, W, 10 * SC); }
  if (v.rails) { c.strokeStyle = '#3a2c1e'; c.lineWidth = 4 * SC; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(W * .5 - drift * .5, gy + 6 * SC); c.lineTo(W * .5 + k * W * .35 - drift, H); c.stroke(); } }
  if (v.hillhouses) { for (let k = 0; k < 5; k++) { const x = W * (.15 + k * .17) - drift * .8, y = gy + H * .02 - k * 10 * SC; house(c, x, y, S0 * .55, ink); } }
  if (v.golf) { c.fillStyle = 'rgba(70,140,60,.75)'; c.beginPath(); c.ellipse(W * .55 - drift, gy + H * .14, W * .5, H * .08, 0, 0, 7); c.fill(); c.fillStyle = '#88c070'; c.beginPath(); c.ellipse(W * .62 - drift, gy + H * .12, W * .09, H * .025, 0, 0, 7); c.fill();
    c.fillStyle = '#eee'; c.fillRect(W * .62 - drift, gy + H * .12 - 120 * SC, 4 * SC, 120 * SC); c.fillStyle = RED; c.beginPath(); c.moveTo(W * .62 - drift + 4 * SC, gy + H * .12 - 120 * SC); for (let k = 0; k <= 5; k++) c.lineTo(W * .62 - drift + 4 * SC + k * 10 * SC, gy + H * .12 - 112 * SC + Math.sin(t * 6 + k) * 5 * SC); c.lineTo(W * .62 - drift + 4 * SC, gy + H * .12 - 96 * SC); c.fill(); }
  if (v.idle) { for (let k = 0; k < 8; k++) { c.fillStyle = ink; c.fillRect(W * (.1 + k * .1) - drift, gy + H * .085, 30 * SC, 6 * SC); } }
  if (v.war) { c.fillStyle = '#3a2c1e'; c.fillRect(0, gy + H * .05, W, 40 * SC); for (let k = 0; k < 14; k++) { person(c, W * (.08 + k * .06) - drift, gy + H * .05, 1.6 * SC, '#0e0b08', 'none', 0); c.fillStyle = '#0e0b08'; c.fillRect(W * (.08 + k * .06) - drift + 8 * SC, gy + H * .05 - 90 * SC, 4 * SC, 40 * SC); } }
  if (v.stake) { const s = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), x = WIDE ? W * .72 : CX + 210 * SC, y = H * (WIDE ? .9 : .86), drop = (1 - Math.min(1, s)) * -H * .5;
    c.save(); c.translate(x, y + drop); c.rotate(.04); c.fillStyle = '#8a6a44'; c.fillRect(-14 * SC, -330 * SC, 28 * SC, 330 * SC); c.fillStyle = '#6b5032'; c.fillRect(-14 * SC, -330 * SC, 8 * SC, 330 * SC);
    c.translate(16 * SC, -300 * SC); c.rotate(Math.sin(t * 5) * .12); M.rr(c, 0, 0, 170 * SC, 80 * SC, 8); c.fillStyle = RED; c.fill(); M.text(c, 'SOLD', 85 * SC, 40 * SC, { size: 50 * SC, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); }
}


// ---------- today's Calgary in 3D (geo pack) ----------
const STEPHEN = M.geo.lm('Stephen Avenue') || M.geo.lm('Olympic Plaza') || [300, -80, 0];
function city(c, t, v, dur) {
  const tod = v.tod || 'dusk', night = tod === 'night', dusk = tod === 'dusk';
  const cols = night ? { land: '#121821', park: '#16221a', water: '#14304f', building: '#283140', road: '#454a54', motorway: '#6f6044' } : dusk ? { land: '#34363c', park: '#2c3a31', water: '#2c5378', building: '#596170', road: '#7d7466', motorway: '#b8904e' } : { land: '#c9c3b2', park: '#9fb27c', water: '#5d8fbf', building: '#d8d4cb', road: '#a59f92', motorway: '#c9a35b' };
  const w = M.world({ sky: night ? 'night' : (dusk || tod === 'dawn') ? 'dusk' : 'day', fog: { near: 1500, far: 11000 } });
  M.geo.addBase(w, { buildings: true, windows: night || dusk ? '#ffd27a' : '#fff', windowAlpha: night ? .6 : dusk ? .45 : .2, colors: cols });
  const p = M.seg(t, 0, dur, 'inOutSine'), d = M.drift(t, 5); let cam;
  if (v.shot === 'drone') cam = { pos: M.mix([-5200, -5600, 1300], [-2300, -2600, 650], p), look: M.mix([-600, -300, 0], [0, 0, 60], p) };
  else cam = M.moves.orbit(STEPHEN, WIDE ? 900 : 700, 300, 220, 40, M.seg(t, 0, dur, 'linear'));
  cam.pos = cam.pos.map((x, k) => x + d[k]); cam.fov = WIDE ? 44 : 60;
  if (v.shot === 'stephen') { M.pin(w, STEPHEN, 'Stephen Avenue', { p: M.seg(t, .6, 1.4, 'linear') }); M.ping(w, STEPHEN, t); }
  w.render(c, M.camera(cam, W, H));
}
function hookScene(c, t, v, dur, i) {
  const bg = v.bg;
  const PZ = THUMB ? 1.06 : 1 + .14 * M.seg(t, 0, 3, 'outCubic'); if (bg !== 'map') { c.save(); c.translate(CX, H * .55); c.scale(PZ, PZ); c.translate(-CX, -H * .55); }
  if (bg === 'streetcar') { landscape(c, t, { tod: 'dusk', snow: true, shops: true, far: true }, dur, i); const u = THUMB ? .45 : clamp01(.25 + t * .09); const k = (WIDE ? 1.25 : 1.15) * SC; const gy = H * (WIDE ? .56 : .5) + H * .16 + H * (WIDE ? .07 : .05); c.strokeStyle = '#2b2520'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(-10, gy - 2 * k); c.lineTo(W + 10, gy - 2 * k); c.stroke(); streetcar(c, M.lerp(-W * .1, W * 1.1, u), gy - 4 * k, k * (WIDE ? 1.6 : 1.5), true); }
  else if (bg === 'gun') { landscape(c, t, { tod: 'dusk', shops: true }, dur, i); const k = (WIDE ? 1.25 : 1.15) * SC * (WIDE ? .95 : .8), gy = H * (WIDE ? .56 : .5) + H * .16 + H * (WIDE ? .07 : .05), u = THUMB ? .5 : clamp01(.15 + t * .12), gx = M.lerp(W * (WIDE ? .55 : .35), W * (WIDE ? .8 : .75), u); flatcar(c, gx, gy + 60 * k, k * 1.6); navalGun(c, gx, gy + 40 * k, k * 1.5, t); }
  else if (bg === 'hq') { landscape(c, t, { tod: 'dawn', hq: true }, dur, i); const k = (WIDE ? 1.25 : 1.15) * SC, gy = H * (WIDE ? .56 : .5) + H * .16 + H * (WIDE ? .07 : .05), u = THUMB ? .4 : fr(.1 + t * .1); c.strokeStyle = '#2b2520'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(-10, gy + 12 * k); c.lineTo(W + 10, gy + 12 * k); c.stroke(); dieselDraw(c, M.lerp(-W * .3, W * 1.3, u), gy + 10 * k, k * .8); }
  else if (bg === 'map') citymap(c, t, { hookmap: true, mac: v.mac, ave: v.ave, pins: v.pins, focus: v.focus || undefined, view: v.view, comms: v.comms || [], trail: v.trail, still: !!THUMB }, dur);
  else if (bg === 'village') avenueScene(c, t, { era: '1940', office: true }, dur, i);
  else if (bg === 'church') churchScene(c, t, { phase: 1 }, dur, i, { hook: true });
  else if (bg === 'key') keyScene(c, t, {}, dur, i, { hook: true });
  else if (bg === 'carousel') landscape(c, t, { tod: 'day', fair: true, carousel: true, plane: 'onroof', crowd: true }, dur, i);
  else if (bg === 'forced') landscape(c, THUMB ? 6 : t, { tod: 'day', plane: 'forced', farm: true }, dur, i);
  else if (bg === 'runway') runwayDolly(c, t, dur);
  else if (bg === 'alberta') albertaScene(c, t + 1.4, { step: 3, river: true, strath: true }, dur, !!THUMB);
  else if (bg === 'library') townScene(c, t, { tod: 'dawn', hero: 'library', empty: false }, dur, i);
  else if (bg === 'campus') campusScene(c, t, { tod: 'day', build: v.build || 3, crowd: false }, dur, i, !!THUMB);
  else if (bg === 'plat') platScene(c, t, v, dur, i, true);
  else if (bg === 'office') townScene(c, t, { office: true, tod: 'night' }, dur, i);
  else if (bg === 'queue') queueScene(c, t, v, dur, i, true);
  else if (bg === 'coach' || bg === 'sign' || bg === 'ddi') macHookBg(c, t, v, dur, i);
  else landscape(c, t + 2, v, dur, i);
  if (bg !== 'map') c.restore();
  if (v.forsale) { const x = WIDE ? W * .7 : CX + 150 * SC, y = H * (WIDE ? .86 : .62), sw = Math.sin(t * 4) * .12; c.save(); c.translate(x, y); c.fillStyle = '#5a4026'; c.fillRect(-6 * SC, -260 * SC, 12 * SC, 260 * SC); c.translate(0, -250 * SC); c.rotate(sw); M.rr(c, -150 * SC, 10 * SC, 300 * SC, 110 * SC, 8); c.fillStyle = CREAM; c.fill(); M.text(c, 'FOR SALE', 0, 65 * SC, { size: 60 * SC, weight: 900, align: 'center', base: 'middle', color: RED, shadow: false }); c.restore(); }
  c.fillStyle = 'rgba(6,14,28,.22)'; c.fillRect(0, 0, W, H);
  const hs = (THUMB === 'wide' ? 112 / SC : WIDE ? 124 : 136) * SC, y = WIDE ? H * .14 : 340;
  const wds = v.hook.split(' ').length; if (!WIDE || THUMB) { const g = c.createLinearGradient(0, y - 300 * SC, 0, y + hs * 3.2); g.addColorStop(0, 'rgba(6,14,28,0)'); g.addColorStop(.3, 'rgba(6,14,28,.7)'); g.addColorStop(.7, 'rgba(6,14,28,.55)'); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, y - 300 * SC, W, hs * 3.2 + 300 * SC); }
  const hookTxt = WIDE ? v.hook : v.hook.replace(/merry-go-round/gi, m => m.slice(0, 9) + ' ' + m.slice(9)), hiW = WIDE ? (v.hi || []) : (v.hi || []).flatMap(h => /merry-go-round/i.test(h) ? [h.slice(0, 9), h.slice(9)] : [h]); const HN = h => h.replace(/[^\w$%.]/g, '').toLowerCase();
  M.kinetic(c, hookTxt, THUMB ? 9 : t, CX, y, { t0: -.12, size: hs, maxW: (WIDE ? 1500 : 860) * SC, every: .14, highlight: (WIDE ? (v.hi || []) : hiW).map(HN), lh: 1.04 });
  if (v.chip && t > (THUMB ? 0 : 1.1)) M.chip(c, v.chip, CX, y - (WIDE ? 70 : 80) * SC, { align: 'center', size: (WIDE ? 40 : 48) * SC, alpha: THUMB ? 1 : M.seg(t, 1.1, 1.4) });
}
function chapterCard(c, t, v, dur, i) {
  landscape(c, t, { tod: 'dawn', section: true }, dur, i); c.fillStyle = 'rgba(6,14,28,.4)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .2, .8, 'outCubic'), y = WIDE ? H * .16 : 420; c.save(); c.globalAlpha = a;
  M.text(c, 'CALGARY INSIGHT ORIGINS', CX, y, { size: (WIDE ? 40 : 46) * SC, weight: 700, align: 'center', color: ORANGE, tracking: .14 });
  M.text(c, 'The Town of Forest Lawn', CX, y + 70 * SC, { size: (WIDE ? 120 : 110) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1600 : 860 });
  M.chip(c, `PART 1 OF 4 · ${CH_TITLES[1].toUpperCase()}`, CX, y + (WIDE ? 330 : 420) * SC, { align: 'center', size: (WIDE ? 36 : 40) * SC }); c.restore();
}
function qBackground(c, t, v, dur, i) {
  if (v.bg === 'map') citymap(c, t, { comms: FLC, ave: true, view: 'flClose', still: true }, dur);
  else if (v.bg === 'village') avenueScene(c, t, { era: '1920', tod: 'dusk' }, dur, i);
  else if (v.bg === 'church') churchScene(c, t, { phase: 1 }, dur, i, { hook: true });
  else if (v.bg === 'today') avenueScene(c, t, { era: 'today', tod: 'dusk', world: true }, dur, i);
  else landscape(c, t, { tod: v.tod || 'dusk', hamlets: true }, dur, i);
}
function questionScene(c, t, v, dur, i, last) {
  qBackground(c, t, v, dur, i); c.fillStyle = v.bg === 'map' || v.bg === 'alberta' ? 'rgba(6,14,28,.84)' : v.bg === 'church' ? 'rgba(6,14,28,.86)' : 'rgba(6,14,28,.66)'; c.fillRect(0, 0, W, H);
  const y = WIDE ? H * .24 : 500; if (v.sub) M.text(c, v.sub, CX, y - (WIDE ? 90 : (v.sub.length > 32 ? 150 : 90)) * SC, { size: (WIDE ? 44 : 50) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: WIDE ? 1500 : 860, alpha: M.seg(t, .2, .6) });
  M.kinetic(c, v.q, t, CX, y, { t0: 0, size: (WIDE ? 104 : (v.q.length > 30 ? 92 : 110)) * SC, maxW: (WIDE ? 1500 : 860) * SC, every: .08, highlight: (v.hi || []).map(h => h.replace(/[^\w$%.]/g, '').toLowerCase()) });
  M.text(c, 'Drop your thoughts below 👇', CX, WIDE ? H * .66 : 960, { size: (WIDE ? 56 : 60) * SC, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, .6, 1) });
  M.text(c, 'calgaryinsight.ca', CX, WIDE ? H * .76 : 1050, { size: (WIDE ? 40 : 44) * SC, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, .8, 1.2) });
  if (PART) M.chip(c, '▶ Full film on YouTube', CX, WIDE ? H * .86 : 1150, { align: 'center', size: (WIDE ? 36 : 48) * SC, bg: '#e62117', color: '#fff', alpha: M.seg(t, 1, 1.4) });
}
function fullFilmScene(c, t, v, dur, i) {
  avenueScene(c, t, { era: 'today', tod: 'dusk' }, dur, i); c.fillStyle = 'rgba(6,14,28,.7)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .1, .5, 'outCubic'); c.save(); c.globalAlpha = a; const y = WIDE ? H * .3 : 520;
  M.chip(c, `PART ${PART} OF 4 · ${CH_TITLES[PART].toUpperCase()}`, CX, y - 80 * SC, { align: 'center', size: (WIDE ? 36 : 48) * SC });
  M.text(c, '▶ The full film', CX, y + 20 * SC, { size: (WIDE ? 110 : 116) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1500 : 860 });
  M.text(c, 'on our YouTube channel', CX, y + (WIDE ? 160 : 170) * SC, { size: (WIDE ? 56 : 60) * SC, weight: 700, align: 'center', color: GOLD, maxW: WIDE ? 1500 : 860 });
  if (PART < 4) M.text(c, `Next: Part ${PART + 1} · ${CH_TITLES[PART + 1]}`, CX, y + (WIDE ? 260 : 290) * SC, { size: (WIDE ? 44 : 50) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: WIDE ? 1500 : 860 });
  c.restore();
}
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }


// ======================= Ep "Lost University" scenes =======================
const PINS = { ucalgary: [-3947.9, 3722.5], mcdougall: [-380, 508], library: [192, -394], sait: [-1355.3, 2034.2], mcmahon: [-3466.0, 2847.2] };
const PIN_LABEL = { ucalgary: 'University of Calgary', mcdougall: 'McDougall Centre', library: 'Calgary Public Library (1912)', sait: 'SAIT', mcmahon: 'McMahon Stadium' };
// heroes for this episode (generic period silhouettes, not likenesses)
function hero2(c, kind, x, gy, t, tod, v) { const k = (WIDE ? 1.25 : 1.05) * SC, lit = tod === 'dusk' || tod === 'night';
  if (kind === 'normal') { // three-storey stone school, central entrance with columns and a small dome
    const w = 520 * k, h = 230 * k; c.fillStyle = '#c9a66b'; c.fillRect(x - w / 2, gy - h, w, h); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x - w / 2, gy - 12 * k, w, 12 * k);
    windowGrid(c, x - w / 2 + 14 * k, gy - h + 16 * k, w - 28 * k, h - 40 * k, 10, 3, lit ? .8 : 0, 31);
    c.fillStyle = '#d6b783'; c.fillRect(x - 80 * k, gy - h - 40 * k, 160 * k, h + 40 * k); for (let j = 0; j < 4; j++) { c.fillStyle = '#efe2c4'; c.fillRect(x - 66 * k + j * 40 * k, gy - 150 * k, 14 * k, 150 * k); }
    c.beginPath(); c.moveTo(x - 96 * k, gy - h - 40 * k); c.lineTo(x, gy - h - 90 * k); c.lineTo(x + 96 * k, gy - h - 40 * k); c.closePath(); c.fillStyle = '#b8945d'; c.fill();
    c.beginPath(); c.arc(x, gy - h - 100 * k, 34 * k, Math.PI, 0); c.fillStyle = '#8a8f7a'; c.fill(); c.fillStyle = '#3a2c1e'; c.fillRect(x - 24 * k, gy - 70 * k, 48 * k, 70 * k);
    M.rr(c, x - 120 * k, gy - 186 * k, 240 * k, 30 * k, 4); c.fillStyle = '#1b1410'; c.fill(); M.text(c, 'NORMAL SCHOOL', x, gy - 171 * k, { size: 22 * k, weight: 800, align: 'center', base: 'middle', color: GOLD, shadow: false }); }
  if (kind === 'institute') { // red-brick collegiate gothic hall with sandstone trim and a central tower
    const w = 600 * k, h = 200 * k; c.fillStyle = '#8a3b2a'; c.fillRect(x - w / 2, gy - h, w, h); c.fillStyle = '#d8c39a'; c.fillRect(x - w / 2, gy - h, w, 10 * k); c.fillRect(x - w / 2, gy - 70 * k, w, 6 * k);
    windowGrid(c, x - w / 2 + 14 * k, gy - h + 18 * k, w - 28 * k, h - 30 * k, 12, 3, lit ? .8 : 0, 41);
    c.fillStyle = '#7a3324'; c.fillRect(x - 60 * k, gy - h - 110 * k, 120 * k, h + 110 * k); c.fillStyle = '#d8c39a'; for (let j = 0; j < 5; j++) c.fillRect(x - 60 * k + j * 27 * k, gy - h - 128 * k, 14 * k, 18 * k);
    c.fillStyle = '#d8c39a'; c.beginPath(); c.moveTo(x - 30 * k, gy); c.lineTo(x - 30 * k, gy - 90 * k); c.quadraticCurveTo(x, gy - 130 * k, x + 30 * k, gy - 90 * k); c.lineTo(x + 30 * k, gy); c.fill(); c.fillStyle = '#2a1c14'; c.fillRect(x - 22 * k, gy - 84 * k, 44 * k, 84 * k);
    const sg = v && v.sign ? v.sign : 'INSTITUTE · NORMAL SCHOOL'; const sw = Math.min(w - 20 * k, sg.length * 15 * k + 40 * k);
    M.rr(c, x - sw / 2, gy - h - 60 * k, sw, 34 * k, 4); c.fillStyle = '#1b1410'; c.fill(); M.text(c, sg, x, gy - h - 43 * k, { size: 22 * k, weight: 800, align: 'center', base: 'middle', color: GOLD, shadow: false }); }
  if (kind === 'library') { hero(c, 'library', x, gy, t, tod);
    if (v && v.banner) { const u = M.seg(t, .4, 1.4, 'outCubic'); c.save(); c.globalAlpha = u; M.rr(c, x - 230 * k, gy - 300 * k, 460 * k * u, 50 * k, 6); c.fillStyle = '#7a1f1a'; c.fill(); M.text(c, 'UNIVERSITY OF CALGARY', x - 230 * k + 230 * k * u, gy - 275 * k, { size: 30 * k, weight: 900, align: 'center', base: 'middle', color: CREAM, shadow: false }); c.restore(); }
    if (v && v.empty) { const cl = M.seg(t, 1, 1.4, 'outBack'); if (cl > 0) { c.save(); c.translate(x, gy - 60 * k); c.rotate(-.05); c.scale(cl, cl); M.rr(c, -80 * k, -24 * k, 160 * k, 48 * k, 6); c.fillStyle = RED; c.fill(); M.text(c, 'CLOSED', 0, 0, { size: 30 * k, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); } } }
  if (v && v.letter) { const u = M.seg(t, .5, 1.5, 'outCubic'); c.save(); c.translate(WIDE ? W * .25 : CX, gy + (WIDE ? 40 : 160) * SC + (1 - u) * 200 * SC); c.rotate(-.06); c.fillStyle = '#f3ead7'; c.fillRect(-150 * SC, -190 * SC, 300 * SC, 380 * SC); c.fillStyle = '#b9ad94'; for (let j = 0; j < 12; j++) c.fillRect(-120 * SC, -150 * SC + j * 26 * SC, (j % 4 === 3 ? 140 : 240) * SC, 8 * SC); c.restore(); }
}
// schematic Alberta map: capital, river, Strathcona
const ABX = { 'Calgary': [-114.07, 51.05], 'Edmonton': [-113.49, 53.55] };
function albertaScene(c, t, v, dur, still) {
  const tt = still ? 6 : t; c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const step = v.step || 3, zoomP = step >= 2 ? (step === 2 ? M.seg(tt, 0, 2.2, 'inOutCubic') : 1) : 0;
  const k = Math.cos(52 * Math.PI / 180), mw = WIDE ? W * .55 : W - 160, mh = WIDE ? H * .82 : 1000;
  const s0 = Math.min(mw / (10 * k), mh / 11.5), s = s0 * M.lerp(1, 3.2, zoomP);
  const c0 = [-115, 54.5], c1 = [-113.6, 53.2], cc = [M.lerp(c0[0], c1[0], zoomP), M.lerp(c0[1], c1[1], zoomP)];
  const ox = WIDE ? W * .5 : CX, oy = WIDE ? H * .55 : (zoomP > .5 ? 1000 : 880);
  const X = ([lo, la]) => [ox + (lo - cc[0]) * k * s, oy - (la - cc[1]) * s];
  c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = '#1d2b22'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.45)'; c.lineWidth = 3 * SC; c.stroke();
  if (zoomP < .5) M.text(c, 'ALBERTA', X([-116.2, 56.6])[0], X([-116.2, 56.6])[1], { size: (WIDE ? 44 : 48) * SC, weight: 800, align: 'center', color: '#dfe7f2', alpha: .5 * (1 - zoomP * 2) });
  // North Saskatchewan (schematic course through Edmonton)
  if (v.river) { const rp = step === 2 ? M.seg(tt, .8, 2.6, 'inOutCubic') : 1, R = [[-116.6, 52.35], [-115.6, 52.9], [-114.6, 53.3], [-113.9, 53.42], [-113.49, 53.535], [-113.2, 53.62], [-112.4, 53.85], [-111.4, 53.75], [-110, 53.4]];
    c.strokeStyle = '#4f86b8'; c.lineWidth = 7 * SC; c.lineCap = 'round'; c.beginPath(); const n = Math.max(2, Math.ceil(R.length * rp)); R.slice(0, n).forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    if (rp > .9) { const q = X([-112.7, 53.8]); M.text(c, 'North Saskatchewan River', q[0], q[1] - 30 * SC, { size: (WIDE ? 32 : 34) * SC, weight: 700, align: 'center', color: '#8fbbe0', stroke: 5, strokeColor: '#06101f' }); } }
  Object.entries(ABX).forEach(([n, ll], j) => { const q = X(ll), a = still ? 1 : M.seg(tt, .3 + j * .4, .7 + j * .4, 'outBack'); if (a <= 0) return; const cap = n === 'Edmonton';
    c.fillStyle = n === 'Calgary' ? GOLD : CREAM; c.beginPath(); c.arc(q[0], q[1], 13 * SC * Math.min(1, a), 0, 7); c.fill();
    M.text(c, n, q[0] + 24 * SC, q[1] + (cap && v.strath ? -34 * SC : 0), { size: (WIDE ? 42 : 46) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f', alpha: Math.min(1, a) });
    if (cap) { const sa = still ? 1 : M.seg(tt, 1.2, 1.6, 'outBack'); if (sa > 0) M.chip(c, '★ CAPITAL', q[0] - 34 * SC, q[1] - 24 * SC, { align: 'right', size: (WIDE ? 32 : 36) * SC, alpha: Math.min(1, sa) }); } });
  if (v.strath) { const a = still ? 1 : M.seg(tt, .6, 1.2, 'outBack'), q = X([-113.5, 53.5]); if (a > 0) { const drop = (1 - Math.min(1, a)) * 80 * SC; c.fillStyle = ORANGE; c.beginPath(); c.arc(q[0], q[1] + 40 * SC - drop, 16 * SC, 0, 7); c.fill(); c.beginPath(); c.moveTo(q[0] - 12 * SC, q[1] + 48 * SC - drop); c.lineTo(q[0], q[1] + 74 * SC - drop); c.lineTo(q[0] + 12 * SC, q[1] + 48 * SC - drop); c.fill();
      M.text(c, 'Strathcona', q[0] + 26 * SC, q[1] + 52 * SC, { size: (WIDE ? 46 : 50) * SC, weight: 800, base: 'middle', color: ORANGE, stroke: 6, strokeColor: '#06101f', alpha: Math.min(1, a) }); } }
  M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// the new campus on open prairie: sod turning, buildings rising, students
function campusScene(c, t, v, dur, i, still) {
  const tt = still ? 6 : t; landscape(c, tt, { tod: v.tod || 'day' }, dur, i);
  const gy = H * (WIDE ? .74 : .64), k = (WIDE ? 1.2 : 1) * SC;
  if (v.sod) { c.fillStyle = 'rgba(110,84,50,.85)'; c.fillRect(0, gy + 10 * k, W, 30 * k);
    const dz = ((tt * 60 * k) % (W * .6)); c.save(); c.translate(W * .15 + dz, gy + 6 * k); c.fillStyle = '#d4a21c'; c.fillRect(-70 * k, -60 * k, 120 * k, 44 * k); c.fillRect(-20 * k, -100 * k, 50 * k, 44 * k); c.fillStyle = '#222'; c.fillRect(-80 * k, -16 * k, 140 * k, 22 * k); c.fillStyle = '#777'; c.fillRect(56 * k, -50 * k, 14 * k, 56 * k); c.restore();
    const sx = WIDE ? W * .66 : CX + 160 * SC, lift = Math.max(0, Math.sin(tt * 1.6)) * 30 * k; c.save(); c.translate(sx, gy + 20 * k - lift); c.rotate(-.5); c.fillStyle = '#c0c4c8'; c.fillRect(-4 * k, -180 * k, 8 * k, 160 * k); c.beginPath(); c.moveTo(-26 * k, -20 * k); c.lineTo(26 * k, -20 * k); c.lineTo(18 * k, 30 * k); c.lineTo(-18 * k, 30 * k); c.fill(); c.restore();
    for (let j = 0; j < 6; j++) person(c, sx - 260 * k + j * 46 * k, gy + 22 * k, 1.7 * k, '#1a1410', j % 2 ? 'fedora' : 'none', 0);
    if (v.jar) { const u = still ? 1 : M.seg(tt, .3, 1, 'outCubic'); c.save(); c.globalAlpha = u; c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H); const jx = CX, jy = WIDE ? H * .55 : 900; c.fillStyle = 'rgba(200,220,235,.35)'; M.rr(c, jx - 110 * k, jy - 200 * k, 220 * k, 260 * k, 24 * k); c.fill(); c.fillStyle = '#5a3f22'; c.fillRect(jx - 100 * k, jy - 70 * k, 200 * k, 120 * k); c.fillStyle = '#7a5a3a'; c.fillRect(jx - 120 * k, jy - 230 * k, 240 * k, 34 * k);
      c.fillStyle = CREAM; c.fillRect(jx - 90 * k, jy - 160 * k, 180 * k, 60 * k); M.text(c, 'SOD TURNING 1958', jx, jy - 130 * k, { size: 22 * k, weight: 800, align: 'center', base: 'middle', color: NAVY, shadow: false }); c.restore(); } }
  const nb = v.build || 0; const B = [[WIDE ? .58 : .55, 300, 4], [WIDE ? .8 : .86, 260, 5], [WIDE ? .38 : .22, 220, 3], [WIDE ? .2 : .08, 200, 6]];
  for (let j = 0; j < Math.min(nb + (nb >= 3 ? 1 : 0), 4); j++) { const [fx, w, fl] = B[j], rise = still ? 1 : (v.kind === 'campus' && j >= (nb === 3 ? 2 : nb - 1) && !v.lit ? M.seg(tt, .2 + j * .3, 2.2 + j * .3, 'inOutCubic') : 1);
    const x = W * fx - w * k / 2; c.fillStyle = j % 2 ? '#b9b2a2' : '#d2ccbd'; const h = fl * 58 * k * rise; c.fillRect(x, gy - h, w * k, h); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + w * k - 10 * k, gy - h, 10 * k, h);
    if (rise > .98) windowGrid(c, x + 10 * k, gy - h + 10 * k, w * k - 20 * k, h - 20 * k, Math.round(w / 34), fl, v.lit || v.tod === 'dusk' ? .75 : 0, 60 + j, v.lit ? (a, b) => 1 - M.seg(tt, .3 + a * .4, .6 + a * .4) : null);
    else { c.strokeStyle = 'rgba(90,64,36,.9)'; c.lineWidth = 3 * k; for (let q = 0; q <= 4; q++) { const xx = x + q * w * k / 4; c.beginPath(); c.moveTo(xx, gy); c.lineTo(xx, gy - fl * 58 * k); c.stroke(); } } }
  if (nb) { c.fillStyle = '#8f9a6a'; c.fillRect(0, gy, W, H - gy); c.fillStyle = '#c9c3b2'; c.fillRect(W * .1, gy + 30 * k, W * .8, 20 * k); }
  if (v.sign) { const names = v.names || [v.sign]; const idx = still ? names.length - 1 : Math.max(0, Math.min(names.length - 1, Math.floor(tt / Math.max(1.2, dur / names.length)))); const sg = names[idx].split(' · ')[0];
    const sw = Math.min(W - 80 * SC, sg.length * 24 * SC + 60 * SC), sx = CX - sw / 2, sy = gy - (WIDE ? 380 : 470) * k; M.rr(c, sx, sy, sw, 70 * SC, 8); c.fillStyle = NAVY; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3 * SC; c.stroke();
    M.text(c, sg, CX, sy + 35 * SC, { size: 34 * SC, weight: 800, align: 'center', base: 'middle', color: GOLD, shadow: false });
    if (v.names) names.forEach((n, j) => { const on = j <= idx; M.text(c, n.split(' · ')[1], CX - 250 * SC + j * 250 * SC, sy + 110 * SC, { size: 44 * SC, weight: 800, align: 'center', color: on ? '#fff' : 'rgba(255,255,255,.3)' }); }); }
  if (v.crowd) { const r = M.rng(12); for (let j = 0; j < 22; j++) { const x = W * (.06 + j * .042) + Math.sin(tt * 2 + j) * 4 * k, y = gy + 40 * k + (j % 3) * 10 * k; person(c, x, y, 2.0 * k, ['#2b2a33', '#3c2a2a', '#1f2a36', '#4a3a2a'][j % 4], 'none', Math.sin(tt * 3 + j) * .4);
      if (j % 5 === 1 && v.placards) { const pl = v.placards[0]; c.fillStyle = '#3a2c1e'; c.fillRect(x - 2 * k, y - 210 * k + Math.sin(tt * 3 + j) * 8 * k, 4 * k, 90 * k); M.rr(c, x - 90 * k, y - 270 * k + Math.sin(tt * 3 + j) * 8 * k, 180 * k, 62 * k, 6); c.fillStyle = CREAM; c.fill(); M.text(c, pl, x, y - 239 * k + Math.sin(tt * 3 + j) * 8 * k, { size: 30 * k, weight: 900, align: 'center', base: 'middle', color: RED, shadow: false }); } } }
  if (!WIDE || true) M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}
function barsGeneric(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H); const n = v.bars.length, max = Math.max(...v.bars.map(b => b[1])) * 1.1;
  const x0 = WIDE ? W * .22 : 120, x1 = WIDE ? W * .78 : W - 200, base = WIDE ? H * .7 : 1200, top = WIDE ? H * .22 : 420, bw = (x1 - x0) / n * .55;
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 - 20, base); c.lineTo(x1 + 20, base); c.stroke();
  v.bars.forEach(([lab, val, disp], j) => { const g = M.seg(t, .3 + j * .8, 1.6 + j * .8, 'outCubic'), h = (base - top) * val / max * g, x = x0 + (j + .5) * (x1 - x0) / n - bw / 2;
    c.fillStyle = j === n - 1 ? GOLD : '#9fb0c8'; c.fillRect(x, base - h, bw, h);
    M.text(c, lab, x + bw / 2, base + 20 * SC, { size: (WIDE ? 40 : 48) * SC, weight: 700, align: 'center', color: '#dfe7f2' });
    if (g > .95) M.text(c, disp, x + bw / 2, base - h - (WIDE ? 70 : 80) * SC, { size: (WIDE ? 52 : 60) * SC, weight: 800, align: 'center', color: '#fff' }); });
  M.text(c, v.unit, CX, top - (WIDE ? 130 : 150) * SC, { size: (WIDE ? 56 : 64) * SC, weight: 800, align: 'center', color: GOLD });
  if (v.note) M.text(c, v.note, CX, top - (WIDE ? 62 : 72) * SC, { size: (WIDE ? 30 : 36) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: (WIDE ? 1400 : 860) * SC });
  srcLine(c, v.src);
}
function voteScene(c, t, v, dur) {
  campusScene(c, t, { tod: 'day', build: 2 }, dur, 3, false); c.fillStyle = 'rgba(6,14,28,.72)'; c.fillRect(0, 0, W, H);
  const bw = WIDE ? 1100 : 820, bx = CX - bw / 2, by = WIDE ? H * .58 : 1000, bh = (WIDE ? 70 : 80) * SC, p = M.seg(t, .4, 2.2, 'outCubic') * v.pct / 100;
  M.rr(c, bx, by, bw, bh, bh / 2); c.fillStyle = 'rgba(255,255,255,.15)'; c.fill(); M.rr(c, bx, by, Math.max(bh, bw * p), bh, bh / 2); c.fillStyle = GOLD; c.fill();
  const m = bx + bw * .8; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(m, by - 16 * SC); c.lineTo(m, by + bh + 16 * SC); c.stroke(); M.text(c, '80%', m, by + bh + 24 * SC, { size: 32 * SC, weight: 700, align: 'center', color: '#dfe7f2' });
  stats(c, t, Object.assign({}, v, { items: v.items }), dur); srcLine(c, v.src);
}

// ======================= Ep "Calgary's airport" scenes =======================
// pins (metres, north up, from today's City of Calgary community outlines; positions approximate)
const AIRB = (() => { const it = COMMS['CALGARY INTERNATIONAL AIRPORT']; let ymax = -1e9, xs = 0, n = 0; if (it) it.polys.forEach(pp => pp[0].forEach(q => { if (q[1] > ymax) ymax = q[1]; })); return { ymax: ymax > -1e9 ? ymax : 12121 }; })();
Object.assign(PINS, { bowness: commCentre('BOWNESS'), renfrew: commCentre('RENFREW'), airport: commCentre('CALGARY INTERNATIONAL AIRPORT'), farm: [4100, AIRB.ymax + 700], currie: commCentre('CURRIE BARRACKS') });
Object.assign(PIN_LABEL, { bowness: 'Bowness · 1914', renfrew: 'Renfrew · by 1929', airport: "Today's airport · since 1938", farm: 'Forced landing, 1918 (approx.)', currie: 'Currie Barracks', sait: 'SAIT (Heritage Hall)' });
const VIEWS = {
  wideBA: { c: [-1900, 7000], z: .92, zv: .7 }, cityHook: { c: [-2200, 3800], cv: [-2200, 3000], z: .8, zv: .78 }, farm: { c: [3900, 10200], z: 1.45, zv: 1.15 }, BR: { c: [-4600, 4300], z: .95, zv: .74 },
  RA: { c: [3000, 6200], z: 1.05, zv: .9 }, war: { c: [0, 2100], z: .9, zv: .7 }, recap: { c: [-2100, 6000], z: .9, zv: .7 }, airportHook: { c: [3845, 7600], cv: [3845, 10500], z: 1.25, zv: 1.0 },
};

// aircraft (side view, stylised; nose points +x before dir flip)
function biplane(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  const body = o.col || '#d9b44a', wing = o.wing || '#c9a23a', dark = '#2a1d10';
  c.fillStyle = body; c.beginPath(); c.moveTo(-90, -6); c.lineTo(40, -12); c.quadraticCurveTo(62, -8, 64, 0); c.quadraticCurveTo(62, 8, 40, 10); c.lineTo(-90, 2); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-92, -4); c.lineTo(-104, -30); c.lineTo(-86, -30); c.lineTo(-74, -6); c.fill();             // tail fin
  c.fillStyle = wing; M.rr(c, -30, -46, 86, 9, 3); c.fill(); M.rr(c, -34, 8, 92, 9, 3); c.fill();                   // wings
  c.strokeStyle = dark; c.lineWidth = 2.5; [[-20, -38, -20, 9], [40, -38, 40, 9], [-20, -38, 40, 9]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
  c.fillStyle = dark; c.beginPath(); c.arc(0, -14, 7, Math.PI, 0); c.fill(); if (o.two) { c.beginPath(); c.arc(22, -14, 6, Math.PI, 0); c.fill(); }
  c.fillRect(8, 16, 3, 14); c.beginPath(); c.arc(10, 32, 7, 0, 7); c.fill();                                          // wheel
  const spin = o.still ? .3 : (t * 40) % (Math.PI * 2); c.fillStyle = 'rgba(40,30,20,.55)'; c.beginPath(); c.ellipse(66, 0, 4, 26 * Math.abs(Math.cos(spin)) + 3, 0, 0, 7); c.fill();
  if (o.cargo) { c.fillStyle = '#8a6a44'; c.fillRect(14, -24, 18, 12); c.fillStyle = RED; c.fillRect(18, -21, 10, 3); }
  if (o.bag) { c.fillStyle = '#b9a27a'; c.beginPath(); c.ellipse(-6, -24, 10, 8, 0, 0, 7); c.fill(); }
  c.restore(); }
function propliner(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  c.fillStyle = o.col || '#c9cdd2'; c.beginPath(); c.moveTo(-150, -10); c.quadraticCurveTo(-60, -26, 110, -18); c.quadraticCurveTo(140, -14, 142, 0); c.quadraticCurveTo(130, 10, 100, 12); c.lineTo(-150, 6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-140, -10); c.lineTo(-160, -56); c.lineTo(-132, -56); c.lineTo(-110, -14); c.fill(); c.fillStyle = '#9aa1a8'; M.rr(c, -30, -2, 110, 12, 4); c.fill();
  c.fillStyle = '#2f5d8a'; c.fillRect(-140, -4, 270, 4); c.fillStyle = '#1b2533'; for (let k = 0; k < 9; k++) c.fillRect(-90 + k * 20, -14, 8, 7);
  c.fillStyle = '#555'; c.fillRect(40, -2, 26, 12); c.fillStyle = 'rgba(40,40,40,.45)'; c.beginPath(); c.ellipse(70, 4, 3, 22 * Math.abs(Math.cos(t * 30)) + 3, 0, 0, 7); c.fill();
  c.fillStyle = '#222'; c.fillRect(46, 12, 3, 16); c.beginPath(); c.arc(48, 30, 7, 0, 7); c.fill(); c.beginPath(); c.arc(-130, 12, 5, 0, 7); c.fill(); c.restore(); }
function jetliner(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  c.fillStyle = o.col || '#e9edf1'; c.beginPath(); c.moveTo(-200, -6); c.quadraticCurveTo(-120, -24, 160, -20); c.quadraticCurveTo(200, -16, 204, 0); c.quadraticCurveTo(190, 12, 150, 12); c.lineTo(-190, 8); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-180, -8); c.lineTo(-214, -72); c.lineTo(-184, -72); c.lineTo(-140, -14); c.fill();
  c.fillStyle = '#b8c0c8'; c.beginPath(); c.moveTo(-40, 2); c.lineTo(40, 2); c.lineTo(-30, 30); c.lineTo(-70, 30); c.closePath(); c.fill(); M.rr(c, -20, 14, 50, 16, 7); c.fill();
  c.fillStyle = o.stripe || '#2f5d8a'; c.fillRect(-190, -2, 380, 4); c.fillStyle = '#1b2533'; for (let k = 0; k < 16; k++) c.fillRect(-140 + k * 18, -14, 7, 6); c.restore(); }

function carouselDraw(c, x, gy, k, t, spin = true) {
  const r = 190 * k, h = 150 * k, rot = spin ? t * 1.2 : 0; c.fillStyle = '#5a4026'; c.fillRect(x - r, gy - 10 * k, r * 2, 10 * k);
  for (let j = 0; j < 8; j++) { const a = rot + j / 8 * Math.PI * 2, px = x + Math.cos(a) * r * .8, front = Math.sin(a) > 0; c.fillStyle = front ? '#e8dcc0' : '#b9ad94'; c.fillRect(px - 3 * k, gy - h, 6 * k, h);
    const bob = Math.sin(t * 3 + j) * 10 * k; c.fillStyle = ['#f3ead7', '#b03a2e', '#2f5d8a', GOLD][j % 4]; c.globalAlpha = front ? 1 : .5; c.beginPath(); c.ellipse(px, gy - h * .45 + bob, 22 * k, 11 * k, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(px + 18 * k, gy - h * .55 + bob, 8 * k, 6 * k, .5, 0, 7); c.fill(); c.globalAlpha = 1; }
  c.fillStyle = '#c8743a'; c.fillRect(x - 6 * k, gy - h - 30 * k, 12 * k, h + 30 * k);
  for (let j = 0; j < 12; j++) { const a0 = j / 12, col = j % 2 ? '#b03a2e' : '#f3ead7'; c.fillStyle = col; c.beginPath(); c.moveTo(x, gy - h - 100 * k); c.lineTo(x - r * 1.08 + a0 * r * 2.16, gy - h); c.lineTo(x - r * 1.08 + (a0 + 1 / 12) * r * 2.16, gy - h); c.closePath(); c.fill(); }
  c.fillStyle = '#e8dcc0'; c.fillRect(x - r * 1.08, gy - h, r * 2.16, 16 * k); for (let j = 0; j < 14; j++) { c.fillStyle = j % 2 ? GOLD : '#b03a2e'; c.beginPath(); c.arc(x - r * 1.04 + j * r * 2.08 / 13, gy - h + 16 * k, 8 * k, 0, Math.PI); c.fill(); }
  return { top: gy - h - 100 * k, eave: gy - h };
}
function crowdRow(c, x0, x1, y, k, t, n = 26, seed = 3) { const r = M.rng(seed); for (let j = 0; j < n; j++) { const x = x0 + (x1 - x0) * (j + r() * .6) / n, yy = y + r() * 30 * k; person(c, x, yy, (1.6 + r() * .5) * k, ['#2b2a33', '#3c2a2a', '#1f2a36', '#4a3a2a', '#5a2018'][j % 5], j % 3 === 0 ? 'fedora' : j % 3 === 1 ? 'bowler' : 'none', Math.sin(t * 2 + j) * .5); } }
function hangarDraw(c, x, gy, k, col = '#6b5a46', curved = true, lit = false) { const w = 300 * k, h = 140 * k; c.fillStyle = col; c.fillRect(x - w / 2, gy - h * .6, w, h * .6);
  c.beginPath(); if (curved) { c.moveTo(x - w / 2, gy - h * .6); c.quadraticCurveTo(x, gy - h * 1.35, x + w / 2, gy - h * .6); } else { c.moveTo(x - w / 2, gy - h * .6); c.lineTo(x, gy - h); c.lineTo(x + w / 2, gy - h * .6); } c.closePath(); c.fill();
  c.fillStyle = lit ? 'rgba(255,214,140,.85)' : 'rgba(20,16,12,.65)'; c.fillRect(x - w * .32, gy - h * .5, w * .64, h * .5); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2 * k; for (let j = 1; j < 6; j++) { c.beginPath(); c.moveTo(x - w * .32 + j * w * .64 / 6, gy - h * .5); c.lineTo(x - w * .32 + j * w * .64 / 6, gy); c.stroke(); } }
function terminalDraw(c, kind, x, gy, k, t, lit) {
  if (kind === '1956') { const w = 640 * k; c.fillStyle = '#d8d2c2'; c.fillRect(x - w / 2, gy - 90 * k, w, 90 * k); c.fillStyle = '#c4bca8'; c.fillRect(x - w / 2 - 20 * k, gy - 100 * k, w + 40 * k, 12 * k);
    windowGrid(c, x - w / 2 + 12 * k, gy - 82 * k, w - 24 * k, 70 * k, 16, 2, lit ? .8 : .1, 71); c.fillStyle = '#bfb7a3'; c.fillRect(x + w * .2, gy - 170 * k, 60 * k, 70 * k); c.fillStyle = lit ? 'rgba(160,220,255,.9)' : 'rgba(120,170,200,.75)'; c.fillRect(x + w * .2 - 10 * k, gy - 210 * k, 80 * k, 40 * k); c.fillStyle = '#7a7466'; c.fillRect(x + w * .2 - 14 * k, gy - 216 * k, 88 * k, 8 * k); }
  if (kind === '1977') { const w = 1100 * k; c.fillStyle = '#b9b4aa'; c.fillRect(x - w / 2, gy - 190 * k, w, 190 * k); c.fillStyle = '#a19b90'; for (let j = 0; j < 4; j++) c.fillRect(x - w / 2, gy - 190 * k + j * 46 * k, w, 6 * k);
    windowGrid(c, x - w / 2 + 14 * k, gy - 182 * k, w - 28 * k, 170 * k, 30, 4, lit ? .7 : .1, 72); c.fillStyle = '#8e8a82'; for (let j = 0; j < 4; j++) { const bx = x - w * .4 + j * w * .26; c.fillRect(bx, gy - 60 * k, 90 * k, 22 * k); } }
  if (kind === '2016') { const w = 1300 * k, h = 150 * k; const g = c.createLinearGradient(0, gy - h, 0, gy); g.addColorStop(0, lit ? 'rgba(120,190,240,.95)' : 'rgba(150,190,220,.9)'); g.addColorStop(1, lit ? 'rgba(255,214,140,.85)' : 'rgba(90,130,170,.9)'); c.fillStyle = g; c.fillRect(x - w / 2, gy - h, w, h);
    c.fillStyle = '#e8edf2'; c.beginPath(); c.moveTo(x - w / 2 - 30 * k, gy - h); for (let j = 0; j <= 40; j++) { const xx = x - w / 2 - 30 * k + j * (w + 60 * k) / 40; c.lineTo(xx, gy - h - 26 * k - Math.sin(j / 40 * Math.PI * 3) * 22 * k); } c.lineTo(x + w / 2 + 30 * k, gy - h + 10 * k); c.lineTo(x - w / 2 - 30 * k, gy - h + 10 * k); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2 * k; for (let j = 1; j < 26; j++) { c.beginPath(); c.moveTo(x - w / 2 + j * w / 26, gy - h); c.lineTo(x - w / 2 + j * w / 26, gy); c.stroke(); } }
}
// airfield elements layered into the painted landscape (called from extraLand)
function airfieldLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  const k = S0, tod = v.tod || 'day', lit = tod === 'dusk' || tod === 'night', fy = gy + H * (WIDE ? .07 : .05);
  if (v.strip) { c.fillStyle = 'rgba(160,170,90,.55)'; c.beginPath(); c.moveTo(-W * .1 - drift, fy + 50 * k); c.lineTo(W * 1.1 - drift, fy + 6 * k); c.lineTo(W * 1.1 - drift, fy + 30 * k); c.lineTo(-W * .1 - drift, fy + 110 * k); c.closePath(); c.fill(); }
  if (v.farm) { cabin(c, W * .78 - drift * .7, fy - 8 * k, k * .9, ink, false); barn(c, W * .9 - drift * .7, fy - 4 * k, k * .7, '#5a2018'); c.strokeStyle = ink; c.lineWidth = 3 * k; for (let j = 0; j < 12; j++) { const x = W * .05 + j * W * .06 - drift; c.beginPath(); c.moveTo(x, fy + 70 * k); c.lineTo(x, fy + 40 * k); c.stroke(); } c.beginPath(); c.moveTo(W * .05 - drift, fy + 50 * k); c.lineTo(W * .71 - drift, fy + 50 * k); c.stroke(); }
  if (v.hangar) { const n = v.hangar; for (let j = 0; j < n; j++) hangarDraw(c, W * ((WIDE ? .72 : .7) - j * (WIDE ? .2 : .3)) - drift * .7, fy - 6 * k, k * (v.rutledge ? 1.25 : 1), v.rutledge ? '#7a5a3a' : '#6b6255', true, lit); }
  if (v.drill) { c.fillStyle = '#7d6e5a'; c.fillRect(W * (WIDE ? .05 : -.1) - drift * .7, fy - 70 * k, 420 * k, 64 * k); c.beginPath(); c.moveTo(W * (WIDE ? .05 : -.1) - drift * .7 - 10 * k, fy - 70 * k); c.lineTo(W * (WIDE ? .05 : -.1) - drift * .7 + 210 * k, fy - 110 * k); c.lineTo(W * (WIDE ? .05 : -.1) - drift * .7 + 430 * k, fy - 70 * k); c.fill(); windowGrid(c, W * (WIDE ? .05 : -.1) - drift * .7 + 10 * k, fy - 62 * k, 400 * k, 40 * k, 12, 1, lit ? .8 : 0, 81); }
  if (v.terminal) terminalDraw(c, v.terminal, W * (WIDE ? .55 : .5) - drift * .5, fy, k, t, lit);
  if (v.hut) { const hx = v.hutClose ? (WIDE ? W * .62 : CX + 120 * SC) : W * .66, hs = v.hutClose ? k * 2.2 : k; const x = hx - drift * .8; c.fillStyle = '#5a4026'; c.fillRect(x - 60 * hs, fy - 70 * hs, 120 * hs, 70 * hs); c.fillStyle = '#4a3220'; c.beginPath(); c.moveTo(x - 72 * hs, fy - 70 * hs); c.lineTo(x + 72 * hs, fy - 84 * hs); c.lineTo(x + 72 * hs, fy - 72 * hs); c.lineTo(x - 72 * hs, fy - 58 * hs); c.fill();
    c.fillStyle = '#2a1d10'; c.fillRect(x - 46 * hs, fy - 52 * hs, 30 * hs, 52 * hs); c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#9fb0c8'; c.fillRect(x + 10 * hs, fy - 50 * hs, 26 * hs, 20 * hs); }
  if (v.sock) { const x = W * (WIDE ? .86 : .9) - drift * .8, y = fy - 4 * k; c.fillStyle = '#3a2c1e'; c.fillRect(x, y - 150 * k, 5 * k, 150 * k); const flap = Math.sin(t * 5) * 6 * k; c.fillStyle = ORANGE; c.beginPath(); c.moveTo(x + 5 * k, y - 150 * k); c.lineTo(x + 70 * k, y - 140 * k + flap); c.lineTo(x + 70 * k, y - 128 * k + flap); c.lineTo(x + 5 * k, y - 126 * k); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.fillRect(x + 28 * k, y - 145 * k + flap * .4, 10 * k, 18 * k); }
  if (v.sign) { const x = W * (WIDE ? .2 : .25) - drift * .8; c.fillStyle = '#3a2c1e'; c.fillRect(x - 120 * k, fy - 120 * k, 8 * k, 120 * k); c.fillRect(x + 112 * k, fy - 120 * k, 8 * k, 120 * k); M.rr(c, x - 140 * k, fy - 170 * k, 280 * k, 64 * k, 6); c.fillStyle = CREAM; c.fill(); M.text(c, v.sign, x, fy - 138 * k, { size: 38 * k, weight: 900, align: 'center', base: 'middle', color: NAVY, shadow: false }); }
  if (v.planes) { const n = v.planes; for (let j = 0; j < n; j++) { const x = W * (.18 + j * (WIDE ? .22 : .3)) - drift * .9, y = fy + 34 * k + (j % 2) * 18 * k;
      if (v.terminal === '1977' || v.terminal === '2016') jetliner(c, x, y - 18 * k, k * .8, { col: j % 2 ? '#e9edf1' : '#f3f3ef', stripe: [RED, '#2f5d8a', '#1f8a6a'][j % 3] });
      else if (v.terminal === '1956') propliner(c, x, y - 14 * k, k * .7, t, {});
      else biplane(c, x, y - 18 * k, k * .95, t, { col: '#e8c84a', wing: '#d8b43a', still: true }); } }
  if (v.fair) { const by = fy - 6 * k; ['#b03a2e', '#e8dcc0', '#2f5d8a', '#e8dcc0', '#b03a2e', '#2f5d8a'].forEach((col, j) => tent(c, W * (.05 + j * .12) - drift * .8, by + (j % 2) * 10 * k, k * 1.1, col)); for (let j = 0; j < 4; j++) flag(c, W * (.1 + j * .2) - drift * .8, by - 40 * k, k, t + j, [GOLD, '#b03a2e', '#2f5d8a', GOLD][j]); }
  let car = null; if (v.carousel) car = carouselDraw(c, W * (WIDE ? .64 : .6) - drift * .6, fy + 40 * k, k * (WIDE ? 1.15 : 1.05), t, v.plane !== 'onroof' && v.plane !== 'carousel');
  if (v.crowd) crowdRow(c, -W * .02, W * 1.02, fy + (WIDE ? 120 : 160) * k, k, t, WIDE ? 34 : 24, 7 + i);
  // the plane's action
  const pl = v.plane; if (!pl) return; const p = clamp01(t / Math.max(1, dur));
  if (pl === 'park') biplane(c, W * (WIDE ? .38 : .42) - drift * .9, fy + 40 * k, k * 1.25, t, { col: '#e8c84a', wing: '#d8b43a', still: !!v.hangar });
  if (pl === 'prop') propliner(c, W * (WIDE ? .4 : .45) - drift * .9, fy + 30 * k, k * 1.1, t, {});
  if (pl === 'fly') { const x = M.lerp(-W * .15, W * 1.15, p), y = H * (WIDE ? .25 : .34) + Math.sin(t * 1.3) * H * .05; biplane(c, x, y, k * (v.cargo ? 1.4 : 1.1), t, { tilt: Math.cos(t * 1.3) * .08, cargo: v.cargo }); }
  if (pl === 'takeoff') { const u = M.seg(t, 0, Math.min(dur, 5), 'inCubic'), x = M.lerp(W * .1, W * 1.1, u), y = fy + 40 * k - Math.max(0, u - .35) * H * .55; biplane(c, x, y, k * 1.15, t, { tilt: u > .35 ? -.18 : 0, two: true }); }
  if (pl === 'land') { const u = M.seg(t, 0, Math.min(dur * .8, 4), 'outCubic'), x = M.lerp(W * 1.1, W * .35, u), y = M.lerp(H * .2, fy + 40 * k, Math.min(1, u * 1.25)); biplane(c, x, y, k * 1.15, t, { dir: -1, tilt: u < .8 ? .06 : 0, two: true }); }
  if (pl === 'stall') { const u = clamp01(t / Math.max(1.5, dur)), x = M.lerp(W * .25, W * .6, u), y = H * (WIDE ? .2 : .36) - Math.sin(u * Math.PI) * H * .04; biplane(c, x, y, k * 1.3, t, { tilt: -.25 - u * .35 + Math.sin(t * 9) * .05, two: true, still: u > .6 });
    for (let j = 0; j < 6; j++) { const q = fr(t * .9 + j / 6); c.fillStyle = `rgba(60,60,60,${.5 * (1 - q)})`; c.beginPath(); c.arc(x - (30 + q * 120) * k, y + q * 30 * k, (8 + q * 26) * k, 0, 7); c.fill(); } }
  if ((pl === 'carousel' || pl === 'onroof') && car) { const u = pl === 'onroof' || THUMB ? 1 : M.seg(t, .2, 1.8, 'inCubic'), cx0 = W * (WIDE ? .64 : .6) - drift * .6, tx = cx0, ty = car.top + 16 * k;
    const x = M.lerp(W * .1, tx, u), y = M.lerp(H * .12, ty, u); biplane(c, x, y, k * 1.35, t, { tilt: u < 1 ? .25 : .32, still: u >= 1, two: true });
    if (u >= 1 && pl === 'carousel' && !THUMB) { const sh = M.seg(t, 1.8, 2.1); if (sh > 0 && sh < 1) { c.fillStyle = `rgba(230,220,200,${.6 * (1 - sh)})`; c.beginPath(); c.arc(tx, ty, 160 * k * sh, 0, 7); c.fill(); } } }
  if (pl === 'forced') { const u = THUMB ? .8 : M.seg(t, 0, Math.min(dur * .85, 3.2), 'outCubic'), x = M.lerp(-W * .1, W * .5, u), y = M.lerp(H * (WIDE ? .18 : .4), fy + 46 * k, Math.min(1, u * 1.1)) - (u > .9 ? Math.abs(Math.sin(t * 14)) * 6 * k * (1 - u) * 10 : 0);
    biplane(c, x, y, k * (WIDE ? 1.3 : 2.0), t, { tilt: u < .95 ? .12 : 0, bag: true, still: u >= 1 }); if (u < 1) for (let j = 0; j < 5; j++) { const q = fr(t * 1.1 + j / 5); c.fillStyle = `rgba(60,60,60,${.45 * (1 - q)})`; c.beginPath(); c.arc(x - (30 + q * 110) * k, y - q * 20 * k, (7 + q * 22) * k, 0, 7); c.fill(); } }
  if (v.jet) { const u = M.seg(t, .3, Math.min(dur, 4), 'inOutSine'); jetliner(c, M.lerp(-W * .3, W * 1.3, u), H * (WIDE ? .22 : .28) - u * H * .08, k * .9, { tilt: -.08 }); }
}

// Alberta flight map (schematic) and the 1943 Alaska route
const RAIL = [[-114.07, 51.05], [-114.0, 51.6], [-113.81, 52.27], [-113.7, 52.75], [-113.49, 53.55]];
function railPt(u) { const segs = RAIL.length - 1, f = clamp01(u) * segs, j = Math.min(segs - 1, Math.floor(f)), w = f - j; return [M.lerp(RAIL[j][0], RAIL[j + 1][0], w), M.lerp(RAIL[j][1], RAIL[j + 1][1], w)]; }
function flightScene(c, t, v, dur, still) {
  const tt = still ? 30 : t; c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  if (v.step === 3) { // western North America, schematic (lon/lat equirectangular)
    const k = Math.cos(56 * Math.PI / 180), mw = WIDE ? W * .8 : W - 120, s = Math.min(mw / (60 * k), (WIDE ? H * .8 : 1100) / 30), ox = WIDE ? W * .5 : CX, oy = WIDE ? H * .55 : 860, cc = [-128, 56];
    const X = ([lo, la]) => [ox + (lo - cc[0]) * k * s, oy - (la - cc[1]) * s];
    c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = '#1d2b22'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.45)'; c.lineWidth = 3 * SC; c.stroke();
    const AK = X([-150, 64]), CG = X(ABX.Calgary), SO = X([-112, 43]);
    c.fillStyle = 'rgba(159,176,200,.18)'; c.beginPath(); c.ellipse(AK[0], AK[1], 150 * SC, 90 * SC, -.2, 0, 7); c.fill(); M.text(c, 'ALASKA', AK[0], AK[1], { size: (WIDE ? 44 : 48) * SC, weight: 800, align: 'center', base: 'middle', color: '#dfe7f2' });
    M.text(c, 'ALBERTA', X([-115.5, 56.5])[0], X([-115.5, 56.5])[1], { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', color: '#dfe7f2', alpha: .55 });
    const pts = [SO, CG, AK], u = still ? 1 : M.seg(tt, .3, 2.6, 'inOutCubic');
    c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.setLineDash([18 * SC, 10 * SC]); c.lineDashOffset = -tt * 40; c.beginPath(); c.moveTo(SO[0], SO[1]); const L1 = Math.min(1, u * 2); c.lineTo(M.lerp(SO[0], CG[0], L1), M.lerp(SO[1], CG[1], L1)); if (u > .5) { const L2 = (u - .5) * 2; c.lineTo(M.lerp(CG[0], AK[0], L2), M.lerp(CG[1], AK[1], L2)); } c.stroke(); c.setLineDash([]);
    [[SO, CG], [CG, AK]].forEach(([a, b], j) => { if (u < .5 * (j + 1)) return; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ang = Math.atan2(b[1] - a[1], b[0] - a[0]); [0, Math.PI].forEach((d, q) => { c.save(); c.translate(mx + Math.cos(ang + d) * 40 * SC * (q ? 1 : -1) * -1, my + Math.sin(ang + d) * 40 * SC * (q ? 1 : -1) * -1); c.rotate(ang + d); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(16 * SC, 0); c.lineTo(-12 * SC, -12 * SC); c.lineTo(-12 * SC, 12 * SC); c.fill(); c.restore(); }); });
    c.fillStyle = GOLD; c.beginPath(); c.arc(CG[0], CG[1], 15 * SC, 0, 7); c.fill(); M.text(c, 'Calgary', CG[0] + 26 * SC, CG[1], { size: (WIDE ? 46 : 50) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' });
    M.text(c, 'to and from', SO[0], SO[1] + 20 * SC, { size: (WIDE ? 32 : 36) * SC, weight: 700, align: 'center', color: '#9fb0c8' });
    M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 }); return; }
  const k = Math.cos(52 * Math.PI / 180), mw = WIDE ? W * .5 : W - 160, mh = WIDE ? H * .7 : 900, s = Math.min(mw / (4.2 * k), mh / 3.6), cc = [-113.8, 52.3], ox = WIDE ? W * .6 : CX, oy = WIDE ? H * .54 : 900;
  const X = ([lo, la]) => [ox + (lo - cc[0]) * k * s, oy - (la - cc[1]) * s];
  c.fillStyle = '#1d2b22'; c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 3 * SC; c.stroke();
  // railway: black-white tie line
  c.strokeStyle = '#9fb0c8'; c.lineWidth = 5 * SC; c.beginPath(); RAIL.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
  c.strokeStyle = '#0b1626'; c.lineWidth = 3 * SC; c.setLineDash([6 * SC, 10 * SC]); c.stroke(); c.setLineDash([]);
  const rl = X(railPt(.45)); M.text(c, 'railway', rl[0] + 22 * SC, rl[1], { size: (WIDE ? 30 : 34) * SC, weight: 700, base: 'middle', color: '#9fb0c8' });
  Object.entries(ABX).forEach(([n, ll]) => { const q = X(ll); c.fillStyle = n === 'Calgary' ? GOLD : CREAM; c.beginPath(); c.arc(q[0], q[1], 14 * SC, 0, 7); c.fill(); M.text(c, n, q[0] + 26 * SC, q[1], { size: (WIDE ? 46 : 50) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' }); });
  let u, dir = -Math.PI / 2;
  if (v.modern) { u = still ? 1 : M.seg(tt, .3, Math.max(1.5, dur - 1.2), 'inOutSine'); }
  else if (v.step === 1) { // out a little, forced down, back to Calgary, then north toward ~45 %
    const a = M.seg(tt, 0, .8), b = M.seg(tt, 1.0, 1.8), d = M.seg(tt, 2.0, Math.max(2.6, dur - .5), 'inOutSine'); u = a * .05 - b * .05 + d * .45;
    const fp = X([-114.0, 51.2]); if (tt > .7) { c.strokeStyle = RED; c.lineWidth = 5 * SC; c.beginPath(); c.moveTo(fp[0] - 12 * SC, fp[1] - 12 * SC); c.lineTo(fp[0] + 12 * SC, fp[1] + 12 * SC); c.moveTo(fp[0] + 12 * SC, fp[1] - 12 * SC); c.lineTo(fp[0] - 12 * SC, fp[1] + 12 * SC); c.stroke(); M.text(c, 'forced landing', fp[0] - 24 * SC, fp[1], { size: (WIDE ? 28 : 32) * SC, weight: 700, align: 'right', base: 'middle', color: RED, stroke: 5, strokeColor: '#06101f' }); }
    if (b > 0 && b < 1) dir = Math.PI / 2; }
  else u = still ? 1 : .45 + M.seg(tt, .2, Math.max(1.2, dur - 1.4), 'inOutSine') * .55;
  // flown track
  c.strokeStyle = v.modern ? '#8fbbe0' : GOLD; c.lineWidth = 6 * SC; c.beginPath(); const steps = Math.max(2, Math.ceil(u * 40)); for (let j = 0; j <= steps; j++) { const q = X(railPt(u * j / steps)); j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } if (u > .005) c.stroke();
  if (v.telegraph) for (let j = 1; j < 9; j++) { const pu = j / 9, q = X(railPt(pu)), on = fr(tt * .8 - pu * 1.2); const a = pu > u ? Math.max(0, 1 - on * 3) : .25; c.fillStyle = `rgba(242,182,50,${a})`; c.beginPath(); c.arc(q[0], q[1], (10 + 14 * (1 - on)) * SC, 0, 7); c.fill(); }
  const P0 = X(railPt(u)), P1 = X(railPt(Math.min(1, u + .02))); const ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]);
  c.save(); c.translate(P0[0], P0[1]); c.rotate(dir === Math.PI / 2 ? Math.PI / 2 : (u >= .999 ? -Math.PI / 2 : ang)); if (v.modern) { c.scale(.45 * SC, .45 * SC); jetliner(c, 0, 0, 1, { col: '#fff', stripe: '#1f8a6a' }); } else { c.scale(.9 * SC, .9 * SC); biplane(c, 0, 0, 1, tt, { col: '#e8c84a', wing: '#d8b43a', bag: true }); } c.restore();
  if (u >= .999) { const E = X(ABX.Edmonton), b = fr(tt * .8); c.strokeStyle = `rgba(242,182,50,${1 - b})`; c.lineWidth = 5 * SC; c.beginPath(); c.arc(E[0], E[1], (20 + 90 * b) * SC, 0, 7); c.stroke();
    if (v.modern) { c.fillStyle = '#b9a27a'; c.beginPath(); c.ellipse(E[0] - 60 * SC, E[1] - 50 * SC, 26 * SC, 20 * SC, 0, 0, 7); c.fill(); M.text(c, '259', E[0] - 60 * SC, E[1] - 50 * SC, { size: 22 * SC, weight: 800, align: 'center', base: 'middle', color: NAVY, shadow: false }); } }
  M.source(c, 'Schematic · not to scale · route follows the railway', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}

// top-down schematic airfield (1940: four runways + five hangars; 2014: the new parallel runway)
function runwayTop(c, t, v, dur, still) {
  const tt = still ? 30 : t; c.fillStyle = '#2b3524'; c.fillRect(0, 0, W, H);
  const r = M.rng(4); for (let j = 0; j < 400; j++) { c.fillStyle = `rgba(${60 + r() * 30},${70 + r() * 30},40,.25)`; c.fillRect(r() * W, r() * H, 30 * SC, 3 * SC); }
  const cx = WIDE ? W * .5 : CX, cy = WIDE ? H * .55 : 920, L = (WIDE ? 760 : 720) * SC, rw = 34 * SC;
  const RW = v.newrw ? [[cx - 120 * SC, cy, Math.PI / 2, L * .9], [cx - 380 * SC, cy + 40 * SC, Math.PI / 2 + .02, L * .82], [cx, cy + 60 * SC, .1, L * .55]] : [[cx, cy, Math.PI / 2, L * .7], [cx - 60 * SC, cy - 40 * SC, .05, L * .7], [cx + 20 * SC, cy, Math.PI / 4, L * .6], [cx, cy + 20 * SC, -Math.PI / 4, L * .55]];
  RW.slice(0, v.count || RW.length).forEach(([x, y, a, len], j) => { const p = still ? 1 : M.seg(tt, .2 + j * .35, 1.0 + j * .35, 'outCubic'); if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#5c5f63'; c.fillRect(-len / 2, -rw / 2, len * p, rw); c.strokeStyle = '#fff'; c.lineWidth = 2 * SC; c.setLineDash([16 * SC, 14 * SC]); c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(-len / 2 + len * p, 0); c.stroke(); c.setLineDash([]); c.restore(); });
  if (v.hangars) for (let j = 0; j < v.hangars; j++) { const p = still ? 1 : M.seg(tt, 1.2 + j * .2, 1.5 + j * .2, 'outBack'); if (p <= 0) continue; const x = cx + (WIDE ? 260 : 200) * SC + (j % 3) * 70 * SC, y = cy - 200 * SC + Math.floor(j / 3) * 90 * SC; c.save(); c.translate(x, y); c.scale(p, p); c.fillStyle = '#c9a66b'; c.fillRect(-26 * SC, -20 * SC, 52 * SC, 40 * SC); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-26 * SC, 12 * SC, 52 * SC, 8 * SC); c.restore(); }
  if (v.newrw) { const p = still ? 1 : M.seg(tt, 1.4, 3.2, 'inOutCubic'), x = cx + 260 * SC, len = L * 1.25; c.save(); c.translate(x, cy); c.rotate(Math.PI / 2); c.shadowColor = GOLD; c.shadowBlur = 30; c.fillStyle = GOLD; c.fillRect(-len / 2, -rw * .6, len * p, rw * 1.2); c.shadowBlur = 0; c.strokeStyle = NAVY; c.lineWidth = 3 * SC; c.setLineDash([18 * SC, 14 * SC]); c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(-len / 2 + len * p, 0); c.stroke(); c.setLineDash([]); c.restore();
    if (p > .95) { const lx = WIDE ? x + 50 * SC : x - 40 * SC, al = WIDE ? 'left' : 'right'; M.text(c, 'MORE THAN 4 KM', lx, cy, { size: (WIDE ? 54 : 56) * SC, weight: 900, base: 'middle', align: al, color: GOLD, stroke: 7, strokeColor: '#06101f' }); M.text(c, '2014', lx, cy + 64 * SC, { size: (WIDE ? 40 : 44) * SC, weight: 800, base: 'middle', align: al, color: '#fff', stroke: 6, strokeColor: '#06101f' }); } }
  M.source(c, 'Schematic · not to scale · layout simplified', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// low, fast dolly along an endless runway at dusk (hook)
function runwayDolly(c, t, dur) {
  const hz = H * (WIDE ? .46 : .42); skyFill(c, 'dusk', hz + 2); const g = c.createRadialGradient(W * .5, hz, 10, W * .5, hz, W * .6); g.addColorStop(0, 'rgba(255,170,100,.7)'); g.addColorStop(1, 'rgba(255,170,100,0)'); c.fillStyle = g; c.fillRect(0, 0, W, hz);
  drawRidge(c, R1, hz, H * (WIDE ? .07 : .05), t * 6, '#3d3550', '#c9a7a0', 2.2);
  c.fillStyle = '#2a2620'; c.fillRect(0, hz, W, H - hz); const vx = W * .5;
  c.fillStyle = '#4d4f53'; c.beginPath(); c.moveTo(vx - 6 * SC, hz); c.lineTo(vx + 6 * SC, hz); c.lineTo(W * (WIDE ? .95 : 1.3), H); c.lineTo(W * (WIDE ? .05 : -.3), H); c.closePath(); c.fill();
  const sp = t * 1.6; for (let j = 0; j < 14; j++) { const z = fr(j / 14 - sp * .25), d = z * z, y = hz + (H - hz) * d, wdt = (WIDE ? 10 : 8) * SC + 40 * SC * d; c.fillStyle = '#e9e4d8'; c.fillRect(vx - wdt / 2, y, wdt, Math.max(2, 70 * SC * d)); }
  for (let j = 0; j < 20; j++) { const z = fr(j / 20 - sp * .25), d = z * z, y = hz + (H - hz) * d, xo = (W * (WIDE ? .45 : .8)) * d; [vx - xo - 6, vx + xo + 6].forEach(x => { c.fillStyle = `rgba(255,236,170,${.4 + .6 * d})`; c.beginPath(); c.arc(x, y, (2 + 14 * d) * SC, 0, 7); c.fill(); c.fillStyle = `rgba(255,236,170,${.25 * d})`; c.fillRect(x - 2 * SC, y - 40 * SC * d, 4 * SC, 40 * SC * d); }); }
  c.fillStyle = 'rgba(6,14,28,.15)'; c.fillRect(0, 0, W, H);
}


// ======================= Ep "The Ogden Shops" scenes =======================
// pins and map views (metres, north up; centres of today's City of Calgary community outlines)
Object.assign(PINS, { shops: commCentre('OGDEN SHOPS'), downtown: [0, 0], ogden: commCentre('OGDEN') });
Object.assign(PIN_LABEL, { shops: 'Ogden Shops', downtown: 'Downtown', ogden: 'Ogden' });
Object.assign(VIEWS, {
  shopsHook: { c: [3600, -4300], cv: [3300, -4900], z: 1.0, zv: 1.0, fixed: true },
  wideDS: { c: [2550, -3100], cv: [2550, -2790], z: 1.0, zv: 1.05, fixed: true },
  ogdenClose: { c: [4400, -5800], cv: [4400, -5800], z: 2.4, zv: 2.0, fixed: true },
});
const BRICK = '#8a3b2a', BRICK_D = '#6e2c1f', ROOF = '#3e3330', MAROON = '#6b1f1f', NAVAL = '#7d8792', NAVAL_D = '#59626c';

// ---------- buildings and machines (stylised, not to scale) ----------
// the long brick locomotive shop: x = left edge; returns geometry for doors etc.
function shopDraw(c, x, fy, k, t, o = {}) {
  const bays = o.long ? 22 : 14, bw = 58 * k, w = bays * bw, h = 150 * k, lit = o.lit, dark = o.dark || 0;
  // powerhouse + chimney on the left
  const px = x - 150 * k; c.fillStyle = BRICK_D; c.fillRect(px, fy - 110 * k, 130 * k, 110 * k);
  c.fillStyle = ROOF; c.beginPath(); c.moveTo(px - 8 * k, fy - 110 * k); c.lineTo(px + 65 * k, fy - 140 * k); c.lineTo(px + 138 * k, fy - 110 * k); c.fill();
  const chx = px + 30 * k, chH = (o.chimneyH || 380) * k; c.fillStyle = '#b9b2a6'; c.beginPath(); c.moveTo(chx - 16 * k, fy - 100 * k); c.lineTo(chx - 11 * k, fy - chH); c.lineTo(chx + 11 * k, fy - chH); c.lineTo(chx + 16 * k, fy - 100 * k); c.fill();
  c.fillStyle = '#8f887d'; c.fillRect(chx - 13 * k, fy - chH, 26 * k, 10 * k);
  if (!o.cold) for (let j = 0; j < 10; j++) { const q = fr(t * .18 + j / 10); c.fillStyle = `rgba(${lit ? '120,120,130' : '225,225,228'},${.42 * (1 - q)})`; c.beginPath(); c.arc(chx + q * 260 * k + Math.sin(q * 6 + j) * 12 * k, fy - chH - 10 * k - q * 200 * k, (16 + q * 60) * k, 0, 7); c.fill(); }
  // main hall: brick walls, clerestory roof
  c.fillStyle = BRICK; c.fillRect(x, fy - h, w, h);
  c.fillStyle = ROOF; c.beginPath(); c.moveTo(x - 10 * k, fy - h); c.lineTo(x + w * .08, fy - h - 46 * k); c.lineTo(x + w * .92, fy - h - 46 * k); c.lineTo(x + w + 10 * k, fy - h); c.fill();
  c.fillStyle = '#5a4a44'; c.fillRect(x + w * .1, fy - h - 66 * k, w * .8, 20 * k); c.fillStyle = lit ? 'rgba(255,210,130,.85)' : 'rgba(190,210,225,.6)'; for (let j = 0; j < bays * 2; j++) c.fillRect(x + w * .1 + 6 * k + j * (w * .8 - 12 * k) / (bays * 2), fy - h - 62 * k, (w * .8) / (bays * 2) - 6 * k, 12 * k);
  // tall arched windows, one per bay; dark = fraction of bays gone dark (from the right)
  for (let j = 0; j < bays; j++) { const wx = x + j * bw + bw * .2, ww = bw * .6, wy = fy - h + 26 * k, wh = h * .62, off = j >= bays * (1 - dark);
    c.fillStyle = off ? '#1d1714' : lit ? `rgba(255,${200 + (j % 3) * 12},120,.95)` : 'rgba(170,195,215,.75)'; c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + ww / 2); c.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); c.lineTo(wx + ww, wy + wh); c.fill();
    c.strokeStyle = 'rgba(60,30,20,.7)'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * .55); c.lineTo(wx + ww, wy + wh * .55); c.stroke();
    c.fillStyle = BRICK_D; c.fillRect(x + j * bw - 3 * k, fy - h, 6 * k, h); }
  c.fillStyle = '#d8cdb8'; c.fillRect(x, fy - h, w, 6 * k);
  // big door at the right end (open = 0..1)
  const dx = x + w - 120 * k, dw = 96 * k, dh = 110 * k, open = o.door == null ? 1 : o.door;
  c.fillStyle = lit ? 'rgba(255,190,100,.9)' : '#2a1f1a'; c.fillRect(dx, fy - dh, dw, dh);
  c.fillStyle = '#4a2a20'; c.fillRect(dx, fy - dh, dw / 2 * (1 - open), dh); c.fillRect(dx + dw - dw / 2 * (1 - open), fy - dh, dw / 2 * (1 - open), dh);
  // water tower on the right
  if (!o.noTower) { const tx = x + w + 90 * k; c.strokeStyle = '#3a2c24'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(tx - 30 * k, fy); c.lineTo(tx - 22 * k, fy - 150 * k); c.moveTo(tx + 30 * k, fy); c.lineTo(tx + 22 * k, fy - 150 * k); c.stroke(); c.fillStyle = '#5a4636'; c.fillRect(tx - 40 * k, fy - 210 * k, 80 * k, 62 * k); c.beginPath(); c.moveTo(tx - 46 * k, fy - 210 * k); c.lineTo(tx, fy - 236 * k); c.lineTo(tx + 46 * k, fy - 210 * k); c.fill(); }
  // rails in front
  c.strokeStyle = '#2b2520'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(-W, fy + 10 * k); c.lineTo(W * 2, fy + 10 * k); c.moveTo(-W, fy + 24 * k); c.lineTo(W * 2, fy + 24 * k); c.stroke();
  return { door: [dx + dw / 2, fy], w, x, h };
}
// steel frame going up: prog 0..1 = share of bays standing; grows a little over the scene
function steelDraw(c, x, fy, k, prog) {
  const bays = 18, bw = 58 * k, h = 150 * k; c.strokeStyle = '#3b3f46'; c.lineWidth = 6 * k;
  for (let j = 0; j <= bays; j++) { const g = clamp01(prog * bays - j + 1); if (g <= 0) break; const xx = x + j * bw; c.beginPath(); c.moveTo(xx, fy); c.lineTo(xx, fy - h * g); c.stroke();
    if (g >= 1 && j > 0) { c.lineWidth = 4 * k; c.beginPath(); c.moveTo(xx - bw, fy - h); c.lineTo(xx - bw / 2, fy - h - 40 * k); c.lineTo(xx, fy - h); c.moveTo(xx - bw, fy - h); c.lineTo(xx, fy - h * .5); c.stroke(); c.lineWidth = 6 * k; } }
}
function derrick(c, x, fy, k, t) { c.strokeStyle = '#2a2520'; c.lineWidth = 7 * k; c.beginPath(); c.moveTo(x, fy); c.lineTo(x, fy - 300 * k); c.stroke();
  const a = -.9 + Math.sin(t * .6) * .25, bx = x + Math.cos(a) * 280 * k, by = fy - 300 * k + Math.sin(a) * 280 * k * .6; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(x, fy - 40 * k); c.lineTo(bx, by); c.stroke();
  c.lineWidth = 2 * k; c.beginPath(); c.moveTo(x, fy - 300 * k); c.lineTo(bx, by); c.moveTo(bx, by); c.lineTo(bx, by + 120 * k); c.stroke(); c.fillStyle = '#3b3f46'; c.fillRect(bx - 50 * k, by + 120 * k, 100 * k, 10 * k); }
function locoDraw(c, x, y, k, t, o = {}) { // steam locomotive, facing left (-x)
  c.save(); c.translate(x, y); c.scale(k * (o.dir || 1), k); const col = o.col || '#151515';
  c.fillStyle = col; c.fillRect(-150, -70, 190, 46); c.beginPath(); c.arc(-150, -47, 23, Math.PI / 2, Math.PI * 1.5); c.fill();   // boiler
  c.fillRect(40, -110, 70, 86); c.fillStyle = '#2b2b2b'; c.fillRect(30, -118, 90, 10);                                         // cab
  c.fillStyle = o.lit ? 'rgba(255,190,100,.9)' : '#555'; c.fillRect(56, -100, 36, 26);
  c.fillStyle = col; c.fillRect(-140, -108, 22, 40); c.fillRect(-146, -112, 34, 8); c.beginPath(); c.arc(-60, -72, 14, Math.PI, 0); c.fill();   // stack, dome
  c.fillRect(120, -66, 110, 42);                                                                                             // tender
  c.beginPath(); c.moveTo(-170, -24); c.lineTo(-196, 0); c.lineTo(-160, 0); c.fill();                                       // pilot
  const sp = o.moving ? t * 6 : 0; c.fillStyle = '#0a0a0a'; [-110, -60, -10].forEach(wx => { c.beginPath(); c.arc(wx, -14, 22, 0, 7); c.fill(); c.strokeStyle = '#777'; c.lineWidth = 3; c.beginPath(); c.moveTo(wx, -14); c.lineTo(wx + Math.cos(sp) * 18, -14 + Math.sin(sp) * 18); c.stroke(); });
  [140, 175, 210].forEach(wx => { c.beginPath(); c.arc(wx, -12, 12, 0, 7); c.fill(); });
  c.strokeStyle = '#888'; c.lineWidth = 4; c.beginPath(); c.moveTo(-110 + Math.cos(sp) * 12, -14 + Math.sin(sp) * 12); c.lineTo(-10 + Math.cos(sp) * 12, -14 + Math.sin(sp) * 12); c.stroke();
  c.restore();
  if (o.steam !== false) for (let j = 0; j < 8; j++) { const q = fr(t * .9 + j / 8); c.fillStyle = `rgba(235,235,238,${.5 * (1 - q)})`; c.beginPath(); c.arc(x - 129 * k * (o.dir || 1) + q * 140 * k * (o.dir || 1), y - (114 + q * 140) * k, (14 + q * 46) * k, 0, 7); c.fill(); }
}
function dieselDraw(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = MAROON; M.rr(c, -170, -96, 340, 72, 8); c.fill(); c.fillStyle = '#9aa0a6'; c.fillRect(-170, -60, 340, 12);
  c.fillStyle = MAROON; c.beginPath(); c.moveTo(-170, -96); c.lineTo(-200, -70); c.lineTo(-200, -24); c.lineTo(-170, -24); c.fill(); c.fillStyle = '#cfe0ea'; c.fillRect(-186, -88, 24, 18);
  c.fillStyle = '#111'; [-130, -90, 90, 130].forEach(wx => { c.beginPath(); c.arc(wx, -14, 14, 0, 7); c.fill(); }); c.fillRect(-170, -26, 340, 6); c.restore(); }
function bunkDraw(c, x, fy, k, lit, t) { for (let j = 0; j < 4; j++) { const bx = x + j * 170 * k; c.fillStyle = '#6d5a44'; c.fillRect(bx, fy - 50 * k, 150 * k, 50 * k); c.fillStyle = '#4d3f30'; c.beginPath(); c.moveTo(bx - 6 * k, fy - 50 * k); c.lineTo(bx + 75 * k, fy - 74 * k); c.lineTo(bx + 156 * k, fy - 50 * k); c.fill();
    c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#2a2018'; for (let w = 0; w < 4; w++) c.fillRect(bx + 14 * k + w * 34 * k, fy - 38 * k, 16 * k, 14 * k); }
  const mx = x - 260 * k; c.fillStyle = '#7a6650'; c.fillRect(mx, fy - 64 * k, 220 * k, 64 * k); c.fillStyle = '#4d3f30'; c.fillRect(mx - 8 * k, fy - 72 * k, 236 * k, 10 * k); c.fillRect(mx + 170 * k, fy - 110 * k, 14 * k, 40 * k);
  c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#2a2018'; for (let w = 0; w < 5; w++) c.fillRect(mx + 16 * k + w * 40 * k, fy - 48 * k, 20 * k, 18 * k);
  for (let j = 0; j < 6; j++) { const q = fr(t * .4 + j / 6); c.fillStyle = `rgba(200,200,205,${.4 * (1 - q)})`; c.beginPath(); c.arc(mx + 177 * k + q * 60 * k, fy - 116 * k - q * 90 * k, (8 + q * 26) * k, 0, 7); c.fill(); } }
function hotelDraw(c, x, fy, k, t, o = {}) { // three-storey red-brick hotel with verandas (x = centre)
  const w = 340 * k, h = 190 * k, x0 = x - w / 2; c.fillStyle = BRICK; c.fillRect(x0, fy - h, w, h); c.fillStyle = '#d9ccb4'; c.fillRect(x0 - 6 * k, fy - h - 12 * k, w + 12 * k, 14 * k); c.fillRect(x0, fy - h * .66, w, 4 * k); c.fillRect(x0, fy - h * .33, w, 4 * k);
  for (let fl = 0; fl < 3; fl++) for (let j = 0; j < 8; j++) { const on = o.lightOn != null ? clamp01(o.lightOn * 24 - (fl * 8 + j)) : (o.lit ? 1 : 0); const wx = x0 + 18 * k + j * 40 * k, wy = fy - h + 22 * k + fl * 62 * k;
      c.fillStyle = on > .5 ? 'rgba(255,205,120,.95)' : 'rgba(160,185,205,.75)'; c.fillRect(wx, wy, 20 * k, 34 * k); c.fillStyle = '#d9ccb4'; c.fillRect(wx - 3 * k, wy - 5 * k, 26 * k, 5 * k); }
  // two-level front veranda
  c.fillStyle = '#efe6d2'; for (let lv = 0; lv < 2; lv++) { const vy = fy - lv * 62 * k; c.fillRect(x0 + 30 * k, vy - 6 * k, w - 60 * k, 6 * k); for (let j = 0; j < 9; j++) c.fillRect(x0 + 36 * k + j * (w - 72 * k) / 8, vy - 58 * k, 5 * k, 52 * k); c.fillRect(x0 + 26 * k, vy - 62 * k, w - 52 * k, 6 * k); }
  // flagpole on the roof
  const fx = x + w * .3; c.fillStyle = '#3a2c24'; c.fillRect(fx, fy - h - 110 * k, 4 * k, 100 * k);
  if (o.redcross) { const up = o.raise == null ? 1 : o.raise, yy = fy - h - 14 * k - up * 90 * k; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(fx + 4 * k, yy - 40 * k); for (let q = 0; q <= 6; q++) c.lineTo(fx + 4 * k + q * 11 * k, yy - 40 * k + Math.sin(t * 5 + q) * 3 * k); for (let q = 6; q >= 0; q--) c.lineTo(fx + 4 * k + q * 11 * k, yy + Math.sin(t * 5 + q) * 3 * k); c.fill();
    c.fillStyle = RED; c.fillRect(fx + 30 * k, yy - 34 * k, 10 * k, 30 * k); c.fillRect(fx + 20 * k, yy - 24 * k, 30 * k, 10 * k); }
  if (o.sign) { M.rr(c, x - 110 * k, fy - h + 4 * k, 220 * k, 30 * k, 4); c.fillStyle = '#1c2a3a'; c.fill(); }
}
function cottages(c, x0, fy, k, n, ink, lit) { for (let j = 0; j < n; j++) { const x = x0 + j * 150 * k, s = k * (.55 + (j % 3) * .06); cabin(c, x, fy - (j % 2) * 6 * k, s, ['#7a6a58', '#6a5a4a', '#8a7a64'][j % 3], lit); } }
function laundryDraw(c, x, fy, k, lit, t) { const w = 230 * k, h = 130 * k; c.fillStyle = '#7e3a28'; c.fillRect(x, fy - h, w, h); c.fillStyle = '#d9ccb4'; c.fillRect(x - 4 * k, fy - h - 10 * k, w + 8 * k, 12 * k);
  c.fillStyle = lit ? 'rgba(255,205,120,.95)' : '#9fb0c8'; c.fillRect(x + 20 * k, fy - 56 * k, 110 * k, 46 * k); c.fillStyle = '#2a1a14'; c.fillRect(x + 150 * k, fy - 58 * k, 34 * k, 58 * k);
  c.fillStyle = lit ? 'rgba(255,205,120,.8)' : '#9fb0c8'; for (let j = 0; j < 4; j++) c.fillRect(x + 20 * k + j * 52 * k, fy - h + 22 * k, 24 * k, 32 * k);
  // washing line out back
  const lx = x + w + 30 * k; c.strokeStyle = '#3a2c24'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(lx, fy); c.lineTo(lx, fy - 90 * k); c.moveTo(lx + 200 * k, fy); c.lineTo(lx + 200 * k, fy - 90 * k); c.moveTo(lx, fy - 84 * k); c.quadraticCurveTo(lx + 100 * k, fy - 70 * k, lx + 200 * k, fy - 84 * k); c.stroke();
  ['#f3ead7', '#c9d6e3', '#f3ead7', '#e8dcc0', '#c9d6e3'].forEach((col, j) => { const sx = lx + 20 * k + j * 36 * k, sw = Math.sin(t * 3 + j) * 4 * k; c.fillStyle = col; c.fillRect(sx + sw, fy - 80 * k + j % 2 * 2 * k, 24 * k, 30 * k); }); }
function navalGun(c, x, y, k, t, o = {}) { // pedestal-mounted naval gun with shield; o.turn = -1..1 (fake orbit)
  const tn = o.turn == null ? 1 : o.turn; c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = NAVAL_D; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-30, -70); c.lineTo(30, -70); c.lineTo(50, 0); c.fill(); c.fillRect(-70, -6, 140, 10);       // pedestal
  c.fillStyle = NAVAL; c.fillRect(-46, -110, 92, 44);                                                                                                  // cradle
  c.save(); c.translate(0, -92); c.rotate(-.12); c.fillStyle = NAVAL_D; c.fillRect(-40, -12, (200 + 60 * Math.abs(tn)) * Math.sign(tn || 1), 24); c.fillStyle = NAVAL; c.fillRect((200 + 60 * Math.abs(tn)) * Math.sign(tn || 1) - (tn < 0 ? -14 : 14), -16, 14 * Math.sign(tn || 1), 32); c.restore();   // barrel
  c.fillStyle = NAVAL; c.beginPath(); c.moveTo(-60 * tn, -160); c.lineTo(40 * tn, -150); c.lineTo(50 * tn, -66); c.lineTo(-56 * tn, -66); c.closePath(); c.fill();           // shield
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-56 * tn, -158, 12 * tn, 90); c.restore(); }
function flatcar(c, x, y, k) { c.fillStyle = '#2b2520'; c.fillRect(x - 220 * k, y - 34 * k, 440 * k, 16 * k); c.fillStyle = '#111'; [-180, -140, 140, 180].forEach(d => { c.beginPath(); c.arc(x + d * k, y - 10 * k, 12 * k, 0, 7); c.fill(); }); }
function hqDraw(c, x, fy, k, t, lit) { const w = 1300 * k, h = 120 * k, x0 = x - w / 2; c.fillStyle = BRICK; c.fillRect(x0, fy - h * .45, w, h * .45);
  const g = c.createLinearGradient(0, fy - h, 0, fy - h * .45); g.addColorStop(0, lit ? 'rgba(255,214,150,.95)' : 'rgba(150,190,220,.95)'); g.addColorStop(1, lit ? 'rgba(255,190,120,.85)' : 'rgba(100,140,175,.95)'); c.fillStyle = g; c.fillRect(x0, fy - h, w, h * .55);
  c.strokeStyle = 'rgba(40,50,60,.6)'; c.lineWidth = 2 * k; for (let j = 0; j <= 40; j++) { c.beginPath(); c.moveTo(x0 + j * w / 40, fy - h); c.lineTo(x0 + j * w / 40, fy - h * .45); c.stroke(); }
  c.fillStyle = '#2f3338'; c.fillRect(x0 - 10 * k, fy - h - 12 * k, w + 20 * k, 14 * k); c.fillStyle = BRICK_D; for (let j = 0; j < 20; j++) c.fillRect(x0 + j * w / 20, fy - h * .45, 5 * k, h * .45); }
function city4(c, t, gy, k) { const r = M.rng(4); for (let j = 0; j < 14; j++) { const bw = (70 + r() * 90) * k, bh = (200 + r() * 420) * k, bx = j * W / 13 - 40 * k; c.fillStyle = '#141b26'; c.fillRect(bx, gy - bh, bw, bh); windowGrid(c, bx + 6 * k, gy - bh + 10 * k, bw - 12 * k, bh - 20 * k, 4, Math.floor(bh / (24 * k)), .18, 30 + j); } c.fillStyle = 'rgba(5,8,15,.45)'; c.fillRect(0, 0, W, gy); }

// everything that sits on the painted prairie for this episode
function ogdenLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  const k = S0 * (WIDE ? .95 : 1.05), tod = v.tod || 'day', lit = tod === 'dusk' || tod === 'night', fy = hz + H * (WIDE ? .13 : .12), p = clamp01(t / Math.max(1, dur));
  if (v.stakes) { for (let j = 0; j < 7; j++) { const x = W * (.12 + j * .13) - drift, y = fy + (j % 2) * 10 * k; c.fillStyle = '#c9a66b'; c.fillRect(x, y - 60 * k, 6 * k, 60 * k); c.fillStyle = RED; c.beginPath(); c.moveTo(x + 6 * k, y - 60 * k); c.lineTo(x + 30 * k, y - 52 * k); c.lineTo(x + 6 * k, y - 44 * k); c.fill(); }
    c.strokeStyle = 'rgba(240,230,200,.6)'; c.setLineDash([10 * k, 8 * k]); c.lineWidth = 2 * k; c.beginPath(); c.moveTo(W * .12 - drift, fy - 30 * k); c.lineTo(W * .9 - drift, fy - 20 * k); c.stroke(); c.setLineDash([]);
    const sx = W * (WIDE ? .6 : .55) - drift, dig = Math.abs(Math.sin(t * 2.2)); c.fillStyle = '#5a4026'; c.beginPath(); c.ellipse(sx + 40 * k, fy + 30 * k, 90 * k, 26 * k, 0, Math.PI, 0); c.fill(); c.save(); c.translate(sx, fy + 20 * k); c.rotate(-.5 + dig * .4); c.fillStyle = '#3a2c1e'; c.fillRect(-4 * k, -150 * k, 8 * k, 140 * k); c.fillStyle = '#8f9aa5'; c.fillRect(-16 * k, -14 * k, 32 * k, 30 * k); c.restore(); }
  const SX = W * (WIDE ? .16 : -.05) - drift * .6;
  if (v.steel != null && !v.shops) { const prog = Math.min(1, v.steel + p * .25); steelDraw(c, SX, fy, k, prog); if (v.crane) derrick(c, SX + 18 * 58 * k * prog + 80 * k, fy, k, t); }
  if (v.bunk) bunkDraw(c, W * (WIDE ? .42 : .38) - drift * .8, fy + 60 * k, k * (WIDE ? 1.7 : 1.4), lit, t);
  let sh = null;
  if (v.shops) { const far = v.far ? .55 : (v.chimneyUp ? 1.45 : 1), kk = k * far, sx = v.long ? W * .05 - p * W * (WIDE ? .35 : .9) : v.chimneyUp ? W * (WIDE ? .3 : .38) : (v.far ? W * (WIDE ? .55 : .45) : SX), ffy = v.far ? fy - 30 * k : fy;
    let door = 1; if (v.closing) door = 1 - M.seg(t, dur * .55, dur * .9); if (v.refit || v.gun) door = 1;
    sh = shopDraw(c, sx, ffy, kk, t, { long: v.long, lit, dark: v.closing ? M.seg(t, .5, dur * .55) : (v.cold ? .8 : 0), door, cold: v.cold, chimneyH: v.chimneyUp ? 420 : 380 });
    if (v.loco === 'in') { const u = M.seg(t, 0, Math.min(dur * .9, 4.5), 'outCubic'); locoDraw(c, M.lerp(W * 1.15, sh.door[0] + 160 * kk, u), sh.door[1] + 8 * kk, kk * 1.1, t, { moving: u < 1, lit }); }
    if (v.loco === 'out') { const u = M.seg(t, .2, dur, 'inCubic'); if (v.diesel) dieselDraw(c, M.lerp(sh.door[0] + 120 * kk, W * 1.3, u), sh.door[1] + 8 * kk, kk * 1.1); else locoDraw(c, M.lerp(sh.door[0], W * 1.3, u), sh.door[1] + 8 * kk, kk * 1.1, t, { moving: true, dir: -1 }); }
    if (v.refit) { const u = M.seg(t, .2, dur, 'linear'); for (let j = 0; j < 3; j++) { const x = M.lerp(W * 1.1, sh.door[0] + (40 + j * 120) * kk, clamp01(u * 1.6 - j * .3)); c.fillStyle = NAVAL_D; c.fillRect(x, sh.door[1] - 40 * kk, 200 * kk, 16 * kk); c.fillStyle = '#2b2520'; c.fillRect(x + 20 * kk, sh.door[1] - 24 * kk, 160 * kk, 10 * kk); } }
    if (v.sparks || v.refit) for (let j = 0; j < 26; j++) { const q = fr(t * 1.7 + j / 26), a = j * 2.4; c.fillStyle = `rgba(255,${180 + (j % 4) * 15},90,${1 - q})`; c.fillRect(sh.door[0] + Math.cos(a) * q * 90 * kk, sh.door[1] - 60 * kk + Math.sin(a) * q * 60 * kk + q * q * 40 * kk, 3 * kk, 3 * kk); }
    if (v.gun) { const u = M.seg(t, 0, Math.min(dur, 4), 'inOutCubic'), gx = sh.door[0] + 260 * kk, hookY = M.lerp(sh.door[1] - 260 * kk, sh.door[1] - 44 * kk, u); flatcar(c, gx, sh.door[1] + 12 * kk, kk); c.strokeStyle = '#2a2520'; c.lineWidth = 3 * kk; c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, hookY - 150 * kk); c.stroke(); navalGun(c, gx, hookY, kk * .8, t); }
  }
  if (v.hotel) { const kk = v.hotelClose ? k * 1.7 : k * 1.15, hx = v.hotelClose ? CX : W * (WIDE ? .3 : .42) - drift * .8; hotelDraw(c, hx, fy + (v.hotelClose ? 120 * k : 20 * k), kk, t, { redcross: v.redcross, raise: v.redcross && !v.soldiers ? M.seg(t, .3, 3) : 1, lightOn: v.hotelClose ? M.seg(t, .2, dur * .8, 'linear') : null, lit, sign: v.today });
    if (v.soldiers) for (let j = 0; j < 6; j++) { const x = hx + (-120 + j * 48) * kk, y = fy + 20 * k - 10 * kk; person(c, x, y, 1.5 * kk, '#3a3226', j % 2 ? 'none' : 'fedora', 0); if (j % 2 === 0) { c.strokeStyle = '#3a3226'; c.lineWidth = 3 * kk; c.beginPath(); c.moveTo(x + 14 * kk, y); c.lineTo(x + 18 * kk, y - 70 * kk); c.stroke(); } }
    if (v.hostel) for (let j = 0; j < 9; j++) person(c, hx + (150 + j * 34) * kk + Math.sin(t + j) * 2, fy + 34 * k, 1.6 * kk, '#1f1c1a', j % 3 ? 'fedora' : 'none', 0);
    if (v.today) { const u = fr(t * .18); dieselCar(c, M.lerp(-W * .2, W * 1.2, u), fy + 70 * k, k); }
    if (v.redcross && !v.soldiers) { const u = M.seg(t, 0, dur, 'outCubic'); c.fillStyle = '#e8dcc0'; c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u), fy - 10 * k, 120 * kk, 56 * kk); c.fillStyle = RED; c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u) + 50 * kk, fy + 2 * k, 20 * kk, 6 * kk); c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u) + 57 * kk, fy - 5 * k, 6 * kk, 20 * kk); c.fillStyle = '#111'; c.beginPath(); c.arc(M.lerp(W * 1.1, hx + 220 * kk, u) + 24 * kk, fy + 46 * kk, 12 * kk, 0, 7); c.arc(M.lerp(W * 1.1, hx + 220 * kk, u) + 96 * kk, fy + 46 * kk, 12 * kk, 0, 7); c.fill(); }
  }
  if (v.plats) { c.strokeStyle = 'rgba(240,230,200,.5)'; c.lineWidth = 2 * k; for (let j = 0; j < 9; j++) { const x = W * (.1 + j * .1) - drift; c.beginPath(); c.moveTo(x, fy + 60 * k); c.lineTo(x - 40 * k, fy + 160 * k); c.stroke(); } }
  if (v.houses) cottages(c, (v.laundry ? W * .62 : W * .05) - drift * .8 + (v.laundry ? 0 : -p * 40 * k), fy + 46 * k, k * 1.1, v.laundry ? 4 : (WIDE ? 10 : 7), ink, lit);
  if (v.canal) { c.fillStyle = tod === 'night' ? '#20344f' : '#5f8fb8'; c.beginPath(); c.moveTo(-10, fy + 100 * k); c.bezierCurveTo(W * .3, fy + 80 * k, W * .7, fy + 120 * k, W + 10, fy + 96 * k); c.lineTo(W + 10, fy + 112 * k); c.bezierCurveTo(W * .7, fy + 136 * k, W * .3, fy + 96 * k, -10, fy + 116 * k); c.fill(); }
  if (v.laundry) laundryDraw(c, W * (WIDE ? .2 : .08) - drift * .8, fy + 40 * k, k * 1.25, lit, t);
  if (v.streetcar) { const u = fr(t * .12), x = M.lerp(W * 1.2, -W * .2, u); c.strokeStyle = '#2b2520'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(0, fy + 128 * k); c.lineTo(W, fy + 128 * k); c.stroke(); streetcar(c, x, fy + 126 * k, k * .9, lit); }
  if (v.gunClose) { const gx = WIDE ? W * .62 : CX + 40 * SC, gyy = fy + (WIDE ? 160 : 240) * k; if (v.today) { c.fillStyle = 'rgba(90,140,70,.85)'; c.fillRect(0, gyy - 6 * k, W, H); hqDraw(c, W * .5, gyy - 90 * k, k * .9, t, false); }
    navalGun(c, gx, gyy, k * (WIDE ? 2.2 : 2.0) * (1 + p * .06), t, { turn: Math.cos(.6 + p * 1.6) }); }
  if (v.hq) { hqDraw(c, W * .5 - drift * .5, fy + 30 * k, k * (WIDE ? 1.05 : 1.2), t, lit || tod === 'dawn'); }
  if (v.loco29) loco29Scene(c, t, dur, k, fy);
}
function dieselCar(c, x, y, k) { c.fillStyle = '#2f5d8a'; M.rr(c, x - 60 * k, y - 34 * k, 120 * k, 26 * k, 8 * k); c.fill(); c.fillRect(x - 34 * k, y - 50 * k, 64 * k, 20 * k); c.fillStyle = '#111'; c.beginPath(); c.arc(x - 34 * k, y - 8 * k, 10 * k, 0, 7); c.arc(x + 34 * k, y - 8 * k, 10 * k, 0, 7); c.fill(); }
function loco29Scene(c, t, dur, k, fy) { // night downtown: two cranes lower the old locomotive onto a temporary track
  c.fillStyle = 'rgba(5,8,15,.55)'; c.fillRect(0, 0, W, H); city4(c, t, fy + 20 * k, k * 1.1);
  c.fillStyle = '#23262c'; c.fillRect(0, fy + 20 * k, W, H); c.strokeStyle = '#8f9aa5'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(W * .1, fy + 80 * k); c.lineTo(W * .9, fy + 80 * k); c.moveTo(W * .1, fy + 96 * k); c.lineTo(W * .9, fy + 96 * k); c.stroke();
  const u = M.seg(t, .3, Math.min(dur * .8, 5), 'inOutCubic'), ly = M.lerp(fy - 160 * k, fy + 86 * k, u), lx = CX + 20 * k;
  [-1, 1].forEach(sd => { const bx = lx + sd * (WIDE ? 520 : 330) * k; c.fillStyle = '#e0a82e'; c.fillRect(bx - 40 * k, fy + 20 * k, 80 * k, 40 * k); c.strokeStyle = '#e0a82e'; c.lineWidth = 12 * k; c.beginPath(); c.moveTo(bx, fy + 20 * k); c.lineTo(bx - sd * 260 * k, fy - 420 * k); c.stroke(); c.strokeStyle = '#ddd'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(bx - sd * 260 * k, fy - 420 * k); c.lineTo(lx + sd * 120 * k, ly - 110 * k); c.stroke(); });
  locoDraw(c, lx, ly, k * (WIDE ? 1.6 : 1.3), t, { col: '#5a606a', steam: false, lit: true });
  c.fillStyle = 'rgba(255,240,200,.08)'; c.beginPath(); c.moveTo(lx - 300 * k, 0); c.lineTo(lx - 120 * k, ly); c.lineTo(lx + 120 * k, ly); c.lineTo(lx + 300 * k, 0); c.fill();
}

// schematic map of southern Canada: Calgary → Montreal / Halifax
const CAN = { 'Calgary': [-114.07, 51.05], 'Montreal': [-73.57, 45.5], 'Halifax': [-63.57, 44.65] };
function railScene(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const lon0 = -125, lon1 = -55, lat0 = 40, lat1 = 60, mx = WIDE ? 90 : 40, mw = W - mx * 2, top = WIDE ? H * .22 : 520, mh = WIDE ? H * .6 : 760;
  const X = ([lo, la]) => [mx + (lo - lon0) / (lon1 - lon0) * mw, top + (lat1 - la) / (lat1 - lat0) * mh];
  // land band (schematic), ocean to the east
  c.fillStyle = '#15243a'; c.beginPath(); const pts = [[-125, 49], [-123, 60], [-60, 60], [-60, 47], [-64, 45.3], [-66, 45], [-70, 46.5], [-76, 44.5], [-83, 42.2], [-95, 49], [-125, 49]]; pts.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); c.strokeStyle = 'rgba(159,176,200,.35)'; c.lineWidth = 2; c.stroke();
  const ox = X([-59, 44])[0]; for (let j = 0; j < 7; j++) { c.strokeStyle = 'rgba(79,134,184,.35)'; c.lineWidth = 2; c.beginPath(); for (let x = ox; x < W; x += 12) c.lineTo(x, X([0, 46 - j * .8])[1] + Math.sin(x * .03 + t * 2 + j) * 5); c.stroke(); }
  M.text(c, 'ATLANTIC', X([-57.5, 42.5])[0], X([0, 42.5])[1], { size: (WIDE ? 30 : 30) * SC, weight: 700, align: 'center', color: 'rgba(159,176,200,.8)' });
  // the railway: Calgary → Montreal → Halifax
  const route = [CAN.Calgary, [-100, 49.9], [-84, 47.5], CAN.Montreal, CAN.Halifax].map(X);
  c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 6 * SC; c.setLineDash([16 * SC, 10 * SC]); c.beginPath(); route.forEach((q, j) => j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.setLineDash([]);
  const segL = []; let tot = 0; for (let j = 1; j < route.length; j++) { const L = Math.hypot(route[j][0] - route[j - 1][0], route[j][1] - route[j - 1][1]); segL.push(L); tot += L; }
  const at = u => { let d = u * tot; for (let j = 0; j < segL.length; j++) { if (d <= segL[j]) { const w = d / segL[j]; return [M.lerp(route[j][0], route[j + 1][0], w), M.lerp(route[j][1], route[j + 1][1], w)]; } d -= segL[j]; } return route[route.length - 1]; };
  if (v.step === 1) { const u = M.seg(t, .4, Math.max(1.5, dur - 1), 'inOutCubic'); c.strokeStyle = GOLD; c.lineWidth = 7 * SC; c.beginPath(); for (let w = 0; w <= u + 1e-6; w += .01) { const q = at(Math.min(w, u)); w ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
    const q = at(u); c.save(); c.translate(q[0], q[1] - 26 * SC); c.fillStyle = '#2b2520'; c.fillRect(-46 * SC, 10 * SC, 92 * SC, 10 * SC); c.restore(); navalGun(c, q[0], q[1] - 16 * SC, .32 * SC, t); }
  if (v.step === 2) { const a1 = M.seg(t, .4, .9, 'outBack'), a2 = M.seg(t, 1.4, 1.9, 'outBack'); if (a2 > 0) { const q = X(CAN.Montreal); c.save(); c.globalAlpha = Math.min(1, a2); tankIcon(c, q[0], q[1] - 70 * SC, .9 * SC); c.restore(); }
    if (a1 > 0) { const q = X(CAN.Calgary); c.save(); c.globalAlpha = Math.min(1, a1); navalGun(c, q[0], q[1] - 30 * SC, .42 * SC, t); c.restore(); } }
  Object.entries(CAN).forEach(([nm, ll]) => { const q = X(ll), on = nm === 'Calgary' || (v.step === 1 && nm === 'Halifax') || (v.step === 2 && nm === 'Montreal'); c.fillStyle = on ? (nm === 'Calgary' ? ORANGE : GOLD) : '#9fb0c8'; c.beginPath(); c.arc(q[0], q[1], (on ? 14 : 9) * SC, 0, 7); c.fill(); c.strokeStyle = '#06101f'; c.lineWidth = 3 * SC; c.stroke();
    M.text(c, nm, q[0], q[1] + 22 * SC, { size: (on ? (WIDE ? 44 : 46) : (WIDE ? 32 : 34)) * SC, weight: 800, align: 'center', color: '#fff', stroke: 6, strokeColor: '#06101f' }); });
  M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: 860 });
}
function tankIcon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6b7355'; M.rr(c, -60, -10, 120, 30, 12); c.fill(); c.fillRect(-40, -30, 70, 22); c.fillRect(20, -24, 60, 8); c.fillStyle = '#2b2b22'; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(-44 + j * 22, 12, 8, 0, 7); c.fill(); } c.restore(); }
function seaScene(c, t, v, dur) {
  const hz = H * (WIDE ? .52 : .46), g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#1d2340'); g.addColorStop(.7, '#5b4a5e'); g.addColorStop(1, '#c98a5c'); c.fillStyle = g; c.fillRect(0, 0, W, hz);
  const sg = c.createLinearGradient(0, hz, 0, H); sg.addColorStop(0, '#3b4a5a'); sg.addColorStop(1, '#141c26'); c.fillStyle = sg; c.fillRect(0, hz, W, H - hz);
  for (let j = 0; j < 26; j++) { const y = hz + (j / 26) ** 1.6 * (H - hz); c.strokeStyle = `rgba(200,210,220,${.06 + .1 * (j / 26)})`; c.lineWidth = 1 + 3 * j / 26; c.beginPath(); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * (.01 - j * .0002) + t * (1 + j * .05) + j) * (2 + j * .6)); c.stroke(); }
  // far ship and the near corvette silhouette with a gun on the foredeck
  const k = (WIDE ? 1.3 : 1.1) * SC, p = clamp01(t / Math.max(1, dur)), bob = Math.sin(t * 1.3) * 8 * k, roll = Math.sin(t * 1.1) * .03;
  shipSil(c, W * .2 + p * 40, hz + 6 * k, k * .35, 0, '#2a2f3a');
  c.save(); c.translate(M.lerp(W * .62, W * .5, p), hz + (WIDE ? 120 : 260) * k + bob); c.rotate(roll); shipSil(c, 0, 0, k, t, '#141820'); c.restore();
  for (let j = 0; j < 14; j++) { const q = fr(t * .8 + j / 14); c.fillStyle = `rgba(230,236,242,${.35 * (1 - q)})`; c.beginPath(); c.arc(M.lerp(W * .62, W * .5, p) - 260 * k - q * 120 * k, hz + (WIDE ? 130 : 270) * k - q * 40 * k, (6 + q * 18) * k, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(6,14,28,.2)'; c.fillRect(0, 0, W, H);
}
function shipSil(c, x, y, k, t, col) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = col; c.beginPath(); c.moveTo(-300, -30); c.lineTo(280, -40); c.lineTo(250, 10); c.lineTo(-270, 10); c.closePath(); c.fill();
  c.fillRect(-60, -110, 120, 72); c.fillRect(-20, -170, 30, 60); c.fillRect(60, -90, 24, 52); c.fillRect(-140, -70, 60, 32);
  c.fillRect(150, -62, 30, 24); c.save(); c.translate(165, -56); c.rotate(-.08); c.fillRect(0, -4, 80, 8); c.restore(); c.restore(); }


// ======================= Ep 7 "The Town of Forest Lawn" scenes =======================
// Map: today's City of Calgary community outlines (geo pack), 17 Avenue SE drawn along y = -760 m (local metres, north up; approx.)
const FLC = ['FOREST LAWN', 'ALBERT PARK/RADISSON HEIGHTS'];
const AVE17 = { y: -760, x0: 3800, x1: 10200 }, AVE16N = 2450;
Object.assign(PINS, { downtown: [0, 0], mosque: [5100, -760] });
Object.assign(PIN_LABEL, { downtown: 'Downtown', mosque: "Former St. Luke's Anglican Church (approx.)" });
Object.assign(VIEWS, {
  flHook: { c: [5900, -100], cv: [5900, 250], z: 2.2, zv: 2.7, fixed: true },
  flWide: { c: [3900, -300], cv: [4300, -300], z: 1.5, zv: 1.22, fixed: true },
  flClose: { c: [6000, -420], cv: [6000, -520], z: 2.8, zv: 2.4, fixed: true },
  flHwy: { c: [4300, 600], cv: [4600, 500], z: 1.5, zv: 1.15, fixed: true },
});
// extra layers drawn inside citymap (X = metres -> screen, s = px per metre)
function flMapExtra(c, t, v, X, s) {
  const fw = WIDE ? 1 : 1.1;
  if (v.annex) { const u = M.seg(t, .3, 2.4, 'inOutCubic'), ex = M.lerp(-16000, 11500, u), A = X([ex, 0]);
    c.save(); c.beginPath(); c.rect(0, 0, A[0], H); c.clip(); (GEO.boundary || []).forEach(pp => { c.beginPath(); pp.forEach((q, k) => { const [x, y] = X(q); k ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = 'rgba(79,150,220,.32)'; c.fill(); }); c.restore();
    if (u > 0 && u < 1) { c.strokeStyle = 'rgba(160,210,255,.9)'; c.lineWidth = 5 * SC; c.beginPath(); c.moveTo(A[0], 0); c.lineTo(A[0], H); c.stroke(); } }
  if (v.ave || v.hookmap) { const a = v.hookmap ? M.seg(t, .2, 1.2) : M.seg(t, .2, 1.0), A = X([AVE17.x0, AVE17.y]), B = X([M.lerp(AVE17.x0, AVE17.x1, v.still ? 1 : a), AVE17.y]);
    c.save(); c.strokeStyle = 'rgba(255,214,120,.35)'; c.lineWidth = 16 * SC; c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
    c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.restore();
    const lab = v.hwy && t > 1.6 ? 'HWY 1A' : '17 AVENUE SE', L = X([AVE17.x1, AVE17.y]);
    const lx = Math.min(L[0], W - (WIDE ? 60 : 140)), ly = L[1] + 18 * SC;
    if (!v.hookmap || t > .8 || v.still) M.text(c, lab, lx, ly, { size: (WIDE ? 34 : 38) * SC * fw, weight: 800, align: 'right', color: lab === 'HWY 1A' ? ORANGE : GOLD, stroke: 7, strokeColor: '#06101f', alpha: v.still ? 1 : M.seg(t, .6, 1) }); }
  const Pf = X(commCentre('FOREST LAWN')), Pa = X(commCentre('ALBERT PARK/RADISSON HEIGHTS'));
  if (v.hookmap) { const Lb = WIDE ? X([7150, 250]) : X([5900, -1567]); M.text(c, 'FOREST LAWN', Lb[0], Lb[1] + (WIDE ? 0 : 24) * SC, { size: (WIDE ? 50 : 56) * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: v.still ? 1 : M.seg(t, 1.0, 1.4) }); }
  if (v.labels) { [['ALBERT PARK', Pa, .5], ['FOREST LAWN', Pf, 1.3]].forEach(([lab, P, at]) => { const a = M.seg(t, at, at + .4, 'outBack'); if (a <= 0) return; c.save(); c.translate(P[0], P[1]); c.scale(Math.min(1.15, a), Math.min(1.15, a)); M.text(c, lab, 0, 0, { size: (WIDE ? 46 : 50) * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f' }); c.restore(); });
    M.chip(c, 'TWO VILLAGES · 1934', CX, WIDE ? H - 150 : 600, { align: 'center', size: (WIDE ? 40 : 48) * SC, alpha: M.seg(t, 2, 2.4) }); }
  if (v.merge) { const a = M.seg(t, .6, 1.1, 'outBack'), mx = (Pf[0] + Pa[0]) / 2, my = (Pf[1] + Pa[1]) / 2; if (a > 0) { c.save(); c.translate(mx, my); c.rotate(-.04); c.scale(Math.min(1.2, a), Math.min(1.2, a)); const tw = (WIDE ? 640 : 600) * SC, th = (WIDE ? 84 : 92) * SC;
      M.rr(c, -tw / 2, -th / 2, tw, th, 12 * SC); c.fillStyle = 'rgba(6,16,31,.85)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 5 * SC; c.stroke(); M.text(c, 'VILLAGE OF FOREST LAWN', 0, 0, { size: (WIDE ? 44 : 46) * SC, weight: 800, align: 'center', base: 'middle', color: GOLD, shadow: false, maxW: tw - 30 * SC }); c.restore(); }
    M.chip(c, 'ONE VILLAGE · 1935', CX, WIDE ? H - 150 : 600, { align: 'center', size: (WIDE ? 40 : 48) * SC, alpha: M.seg(t, 1.2, 1.6) }); }
  if (v.hwy) { const u = M.seg(t, .5, 1.8, 'inOutCubic'), P = X([5000, M.lerp(AVE17.y, AVE16N, u)]), r = 34 * SC;
    if (u > 0) { const N0 = X([AVE17.x0 - 3000, AVE16N]), N1 = X([AVE17.x1, AVE16N]); c.save(); c.globalAlpha = u; c.setLineDash([18 * SC, 10 * SC]); c.strokeStyle = ORANGE; c.lineWidth = 6 * SC; c.beginPath(); c.moveTo(N0[0], N0[1]); c.lineTo(N1[0], N1[1]); c.stroke(); c.setLineDash([]); c.restore();
      M.text(c, 'NEW HIGHWAY 1 · TRANS-CANADA (SCHEMATIC)', Math.min(N1[0], W - (WIDE ? 60 : 140)), N0[1] + 22 * SC, { align: 'right', maxW: (WIDE ? 1100 : 840) * SC, size: (WIDE ? 30 : 32) * SC, weight: 800, color: ORANGE, stroke: 6, strokeColor: '#06101f', alpha: M.seg(t, 1.6, 2) }); }
    c.save(); c.translate(P[0], P[1]); c.beginPath(); c.moveTo(-r, -r); c.lineTo(r, -r); c.lineTo(r, r * .2); c.quadraticCurveTo(r, r, 0, r * 1.3); c.quadraticCurveTo(-r, r, -r, r * .2); c.closePath(); c.fillStyle = '#1b5e20'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4 * SC; c.stroke();
    M.text(c, '1', 0, 2 * SC, { size: 44 * SC, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); }
  if (v.annex) { const a = M.seg(t, 2.3, 2.7, 'outBack'); if (a > 0) { const mx = (Pf[0] + Pa[0]) / 2, my = (Pf[1] + Pa[1]) / 2 + 10 * SC; c.save(); c.translate(mx, my); c.rotate(-.1); c.scale(M.lerp(1.8, 1, Math.min(1, a)), M.lerp(1.8, 1, Math.min(1, a))); const tw = (WIDE ? 560 : 540) * SC, th = (WIDE ? 96 : 100) * SC;
    c.strokeStyle = '#9fd0ff'; c.lineWidth = 8 * SC; M.rr(c, -tw / 2, -th / 2, tw, th, 12 * SC); c.fillStyle = 'rgba(6,16,31,.7)'; c.fill(); c.stroke(); M.text(c, 'PART OF CALGARY', 0, 0, { size: (WIDE ? 54 : 56) * SC, weight: 900, align: 'center', base: 'middle', color: '#cfe8ff', shadow: false }); c.restore(); } }
  if (v.dim) { const d = X([0, 0]), r = fr(t * .6); c.strokeStyle = `rgba(255,255,255,${.8 * (1 - r)})`; c.lineWidth = 4 * SC; c.beginPath(); c.arc(d[0], d[1], (20 + 90 * r) * SC, 0, 7); c.stroke();
    M.chip(c, 'OUTSIDE THE CITY LIMITS', CX, WIDE ? H - 150 : 600, { align: 'center', size: (WIDE ? 40 : 48) * SC, bg: '#9fb0c8', color: NAVY, alpha: M.seg(t, 1, 1.4) }); }
}

// ---------- painted land additions ----------
function palmTree(c, x, gy, h, t, k) { c.save(); c.strokeStyle = '#6b4a2e'; c.lineWidth = 16 * k; c.lineCap = 'round'; const sway = Math.sin(t * 1.3 + x) * 14 * k;
  c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x + 30 * k, gy - h * .5, x + sway, gy - h); c.stroke();
  c.strokeStyle = '#2f6b2a'; c.lineWidth = 10 * k; for (let j = 0; j < 8; j++) { const a = -Math.PI / 2 + (j - 3.5) * .42 + Math.sin(t * 1.6 + j) * .05, L = 150 * k; c.beginPath(); c.moveTo(x + sway, gy - h); c.quadraticCurveTo(x + sway + Math.cos(a) * L * .6, gy - h + Math.sin(a) * L * .6 - 30 * k, x + sway + Math.cos(a) * L, gy - h + Math.sin(a) * L + 50 * k); c.stroke(); } c.restore(); }
function stationDraw(c, x, y, k, lit) { c.fillStyle = '#7a4e2c'; c.fillRect(x - 150 * k, y - 120 * k, 300 * k, 120 * k); c.fillStyle = '#4a2f1c'; c.beginPath(); c.moveTo(x - 185 * k, y - 120 * k); c.lineTo(x - 120 * k, y - 175 * k); c.lineTo(x + 120 * k, y - 175 * k); c.lineTo(x + 185 * k, y - 120 * k); c.fill();
  c.fillStyle = lit ? 'rgba(255,206,120,.95)' : '#d9c7a0'; [-110, -50, 40, 100].forEach(d => c.fillRect(x + d * k, y - 95 * k, 26 * k, 40 * k)); c.fillStyle = '#2a1d12'; c.fillRect(x - 15 * k, y - 80 * k, 30 * k, 80 * k);
  M.rr(c, x - 90 * k, y - 160 * k, 180 * k, 32 * k, 4 * k); c.fillStyle = '#f3ead7'; c.fill(); M.text(c, 'HUBALTA', x, y - 144 * k, { size: 26 * k, weight: 900, align: 'center', base: 'middle', color: '#3a2414', shadow: false });
  c.fillStyle = '#8c7a62'; c.fillRect(x - 260 * k, y, 520 * k, 10 * k); }
function trackDraw(c, y, k) { c.fillStyle = '#4a3a28'; for (let x = -20; x < W + 20; x += 26 * k) c.fillRect(x, y - 4 * k, 12 * k, 14 * k); c.fillStyle = '#2b2520'; c.fillRect(0, y - 6 * k, W, 4 * k); c.fillRect(0, y + 4 * k, W, 4 * k); }
function wagonDraw(c, x, y, k, t) { horse(c, x - 70 * k, y, k * 1.1, t * 8, '#2a1d12', -1); c.fillStyle = '#6b4a2e'; c.fillRect(x - 20 * k, y - 50 * k, 150 * k, 34 * k); c.fillStyle = '#3a2c1e'; [x, x + 110 * k].forEach(xx => { c.beginPath(); c.arc(xx, y - 10 * k, 18 * k, 0, 7); c.lineWidth = 4 * k; c.strokeStyle = '#2a1d12'; c.stroke(); });
  c.fillStyle = '#8a5a3a'; c.fillRect(x - 10 * k, y - 82 * k, 60 * k, 32 * k); c.fillStyle = '#5a3a24'; c.fillRect(x + 56 * k, y - 76 * k, 50 * k, 26 * k); c.fillStyle = '#e9dcc0'; c.beginPath(); c.arc(x + 100 * k, y - 60 * k, 0, 0, 7); c.fill(); }
function buggyDraw(c, x, y, k, t) { horse(c, x - 60 * k, y, k, t * 9, '#1b130d', -1); c.strokeStyle = '#1b130d'; c.lineWidth = 4 * k; c.beginPath(); c.arc(x + 20 * k, y - 22 * k, 22 * k, 0, 7); c.stroke(); c.fillStyle = '#1b130d'; c.fillRect(x - 5 * k, y - 60 * k, 60 * k, 26 * k); c.beginPath(); c.arc(x + 25 * k, y - 60 * k, 30 * k, Math.PI, 0); c.fill(); }
function coachDraw(c, x, y, k) { c.fillStyle = '#3d4a3a'; M.rr(c, x - 90 * k, y - 80 * k, 180 * k, 62 * k, 10 * k); c.fill(); c.fillStyle = '#c9d6c0'; for (let j = 0; j < 4; j++) c.fillRect(x - 76 * k + j * 40 * k, y - 72 * k, 28 * k, 22 * k); c.fillStyle = '#111'; [x - 55 * k, x + 55 * k].forEach(xx => { c.beginPath(); c.arc(xx, y - 14 * k, 15 * k, 0, 7); c.fill(); }); }
function schoolDraw(c, x, y, k) { c.fillStyle = '#ece6d6'; c.fillRect(x - 130 * k, y - 120 * k, 260 * k, 120 * k); c.fillStyle = '#7a2a22'; c.beginPath(); c.moveTo(x - 150 * k, y - 120 * k); c.lineTo(x, y - 200 * k); c.lineTo(x + 150 * k, y - 120 * k); c.fill();
  c.fillStyle = '#ece6d6'; c.fillRect(x - 22 * k, y - 250 * k, 44 * k, 60 * k); c.fillStyle = '#7a2a22'; c.beginPath(); c.moveTo(x - 30 * k, y - 250 * k); c.lineTo(x, y - 285 * k); c.lineTo(x + 30 * k, y - 250 * k); c.fill(); c.fillStyle = '#b8862e'; c.beginPath(); c.arc(x, y - 222 * k, 10 * k, 0, 7); c.fill();
  c.fillStyle = '#5a7a9a'; [-95, -50, 30, 75].forEach(d => c.fillRect(x + d * k, y - 95 * k, 24 * k, 44 * k)); c.fillStyle = '#5a3a24'; c.fillRect(x - 14 * k, y - 70 * k, 28 * k, 70 * k); }
function bungalow(c, x, y, k, col, lit) { c.fillStyle = col; c.fillRect(x - 70 * k, y - 60 * k, 140 * k, 60 * k); c.fillStyle = '#3a2c26'; c.beginPath(); c.moveTo(x - 82 * k, y - 60 * k); c.lineTo(x, y - 100 * k); c.lineTo(x + 82 * k, y - 60 * k); c.fill();
  c.fillStyle = lit ? 'rgba(255,206,120,.95)' : '#2a2a30'; c.fillRect(x - 50 * k, y - 45 * k, 30 * k, 24 * k); c.fillRect(x + 20 * k, y - 45 * k, 30 * k, 24 * k); }
function flLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  const k = S0 * (WIDE ? .95 : 1.05), tod = v.tod || 'day', lit = tod === 'dusk' || tod === 'night', p = clamp01(t / Math.max(1, dur));
  const vp = [W * .56 - drift * .3, hz + H * .055];
  if (v.palms) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6fb6e8'); g.addColorStop(.55, '#ffe1a6'); g.addColorStop(1, '#ffd28a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sg = c.createRadialGradient(W * .74, H * .22, 10, W * .74, H * .22, W * .35); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(.12, 'rgba(255,236,170,.9)'); sg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, H);
    hills(c, H * .62, H * .05, -drift, '#8fbf6a', .004, 2); hills(c, H * .72, H * .06, -drift * 1.5, '#6fa84e', .005, 5); c.fillStyle = '#5e9a42'; c.fillRect(0, H * .8, W, H * .2);
    c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 30 * SC; for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(-50, H * (.82 + j * .035)); c.lineTo(W + 50, H * (.8 + j * .035)); c.stroke(); }
    [[.12, .62, 1.0], [.3, .7, 1.25], [.82, .66, 1.1], [.95, .75, 1.35], [.6, .64, .8]].forEach(([fx, fy, s]) => palmTree(c, W * fx - drift * s, H * fy + 40 * k, (WIDE ? 380 : 520) * SC * s, t, k * s));
    return; }
  if (v.section) { const B = [W * .36, H + 20], n = 16; c.save(); const lp = THUMB ? 1 : M.seg(t, 0, 1.4, 'outCubic');
    const E2 = [M.lerp(B[0], vp[0], lp), M.lerp(B[1], vp[1], lp)]; c.fillStyle = 'rgba(255,214,120,.35)'; c.beginPath(); c.moveTo(B[0] - 40 * k, B[1]); c.lineTo(E2[0], E2[1]); c.lineTo(B[0] + 40 * k, B[1]); c.fill();
    c.strokeStyle = GOLD; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(B[0], B[1]); c.lineTo(E2[0], E2[1]); c.stroke();
    for (let j = 1; j <= n; j++) { const f = 1 - 1 / (1 + j * .45), a = THUMB ? 1 : M.seg(t, .2 + j * .1, .45 + j * .1, 'outBack'); if (a <= 0 || f > lp) continue; const x = M.lerp(B[0], vp[0], f), y = M.lerp(B[1], vp[1], f), h = 150 * k * (1 - f) * Math.min(1, a);
      c.fillStyle = '#d9c39a'; c.fillRect(x - 5 * k * (1 - f), y - h, 10 * k * (1 - f) + 1, h); c.fillStyle = RED; c.beginPath(); c.moveTo(x + 5 * k * (1 - f), y - h); c.lineTo(x + 40 * k * (1 - f), y - h + 12 * k * (1 - f)); c.lineTo(x + 5 * k * (1 - f), y - h + 24 * k * (1 - f)); c.fill(); } c.restore(); }
  if (v.lots) { const r = M.rng(17); let idx = 0; for (let row = 0; row < 6; row++) for (let col = -5; col <= 5; col++) { const f = 1 - 1 / (1 + (row + .6) * .55), y = M.lerp(H * 1.02, vp[1], f), x = vp[0] + col * W * .16 * (1 - f) - drift * (1 - f), when = .2 + r() * Math.max(.5, dur * .6); idx++;
      const a = (THUMB || v.bust) ? 1 : M.seg(t, when, when + .3, 'outBack'); if (a <= 0) continue; const s = (1 - f) * Math.min(1.2, a), h = 130 * k * s;
      c.fillStyle = '#d9c39a'; c.fillRect(x - 4 * k * s, y - h, 8 * k * s + 1, h); c.fillStyle = v.bust ? '#8a4a3a' : RED; c.beginPath(); c.moveTo(x + 4 * k * s, y - h); c.lineTo(x + 36 * k * s, y - h + 10 * k * s); c.lineTo(x + 4 * k * s, y - h + 20 * k * s); c.fill(); } }
  if (v.forsale) { [[.18, .93, 0], [.8, .9, 1.3]].forEach(([fx, fy, ph]) => { const x = W * fx - drift * 1.2, y = H * fy, tilt = (tod === 'storm' ? .25 : 0) + Math.sin(t * (tod === 'storm' ? 7 : 3) + ph) * (tod === 'storm' ? .18 : .1);
      c.save(); c.translate(x, y); c.rotate(tod === 'storm' ? .12 : 0); c.fillStyle = '#5a4026'; c.fillRect(-7 * k, -300 * k, 14 * k, 300 * k); c.translate(0, -290 * k); c.rotate(tilt); M.rr(c, -150 * k, 12 * k, 300 * k, 110 * k, 8 * k); c.fillStyle = CREAM; c.fill(); c.strokeStyle = '#3a2c1e'; c.lineWidth = 4 * k; c.stroke();
      M.text(c, 'FOR SALE', 0, 67 * k, { size: 60 * k, weight: 900, align: 'center', base: 'middle', color: RED, shadow: false }); c.restore(); }); }
  if (v.station) { const ty = gy + H * .07; trackDraw(c, ty, k); stationDraw(c, W * (WIDE ? .62 : .58) - drift * .6, ty - 12 * k, k * (WIDE ? 1.25 : 1.15), lit); }
  if (v.ties || v.poles) { if (v.poles) { const B = [W * .9, H * .96]; for (let j = 0; j < 12; j++) { const f = 1 - 1 / (1 + j * .5), x = M.lerp(B[0], vp[0] + W * .08, f) - drift * (1 - f), y = M.lerp(B[1], vp[1] + 6, f), h = 520 * k * (1 - f);
        c.fillStyle = '#2a2018'; c.fillRect(x - 7 * k * (1 - f), y - h, 14 * k * (1 - f) + 1, h); c.fillRect(x - 60 * k * (1 - f), y - h + 30 * k * (1 - f), 120 * k * (1 - f) + 1, 8 * k * (1 - f) + 1); } }
    if (v.ties) { const x0 = W * (WIDE ? .22 : .12) - drift, y0 = H * .9; for (let r = 0; r < 7; r++) for (let j = 0; j < 5 - (r > 4 ? 1 : 0); j++) { c.fillStyle = (r + j) % 2 ? '#5a4026' : '#6b4a2e'; c.fillRect(x0 + j * 70 * k + (r % 2) * 20 * k, y0 - r * 26 * k, 64 * k, 22 * k); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.strokeRect(x0 + j * 70 * k + (r % 2) * 20 * k, y0 - r * 26 * k, 64 * k, 22 * k); } }
    if (v.ghostcar) { const u = M.seg(t, .6, Math.max(1.2, dur - .4), 'linear'), a = THUMB ? .4 : .55 * Math.sin(Math.PI * u); if (a > 0) { c.save(); c.globalAlpha = a; c.filter = 'grayscale(1) brightness(2.2) blur(1px)'; streetcar(c, W * (WIDE ? .56 : .6) + (u - .5) * 120 * k, gy + H * .1, k * (WIDE ? 1.7 : 1.5), true); c.restore(); c.filter = 'none';
        M.chip(c, 'THE MYTH', W * (WIDE ? .56 : .6), gy + H * .1 + 30 * k, { align: 'center', size: (WIDE ? 34 : 40) * SC, bg: '#9fb0c8', color: NAVY, alpha: a * 1.6 }); } } }
  if (v.hamlets) { const xs = WIDE ? [.2, .5, .8] : [.2, .52, .84], ys = [H * .015, -H * .008, H * .028], labs = ['ALBERT PARK', 'FOREST LAWN', 'HUBALTA'];
    xs.forEach((fx, j) => { const cx = W * fx - drift * .8, cy = gy + ys[j]; for (let q = 0; q < 4; q++) cabin(c, cx + (q - 1.5) * 60 * k, cy + (q % 2) * 8 * k, k * (.42 + (q % 3) * .06), ['#7a6a58', '#6a5a4a', '#8a7a64'][q % 3], lit || v.oneHome);
      if (!v.oneHome) { const a = THUMB ? 1 : M.seg(t, .4 + j * .35, .8 + j * .35); M.text(c, labs[j], cx, cy - (WIDE ? 150 : 140) * k - (j % 2) * 40 * k, { size: (WIDE ? 38 : 40) * SC, weight: 800, align: 'center', color: '#fff', stroke: 7, strokeColor: '#06101f', alpha: a }); } }); }
  if (v.oneHome) { const x = W * (WIDE ? .66 : .62) - drift * .6, y = gy + H * .07; const g = c.createRadialGradient(x, y - 40 * k, 5, x, y - 40 * k, 260 * k); g.addColorStop(0, 'rgba(255,200,120,.45)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - 300 * k, y - 300 * k, 600 * k, 400 * k); cabin(c, x, y, k * 1.15, '#6a5a4a', true); }
  if (v.wagon) { const u = M.seg(t, 0, dur, 'linear'); wagonDraw(c, M.lerp(W * 1.05, W * .35, u), gy + H * .1, k * 1.3, t); }
  if (v.school) { schoolDraw(c, W * (WIDE ? .64 : .6) - drift * .6, gy + H * .07, k * (WIDE ? 1.25 : 1.2)); flag(c, W * (WIDE ? .78 : .84) - drift * .6, gy + H * .07, k * 1.4, t, '#c8102e'); }
  if (v.buggy) { for (let j = 0; j < 9; j++) { c.fillStyle = 'rgba(40,50,70,.55)'; const bw = 22 * k + (j % 3) * 10 * k, bh = (30 + (j * 37) % 70) * k; c.fillRect(W * .02 + j * 26 * k, hz + H * .06 - bh, bw, bh); }
    M.text(c, 'CALGARY (DISTANT)', W * .03, hz + H * .06 - 130 * k, { size: (WIDE ? 26 : 28) * SC, weight: 700, color: '#dfe7f2', alpha: .8 });
    c.fillStyle = '#9a8460'; c.fillRect(0, gy + H * .085, W, 26 * k); const u = M.seg(t, 0, dur, 'linear'); buggyDraw(c, M.lerp(W * .95, W * .45, u), gy + H * .1, k * 1.3, t);
    const cu = M.seg(t, dur * .45, dur, 'inCubic'); if (cu > 0) coachDraw(c, M.lerp(W * 1.2, W * .05, cu), gy + H * .1, k * 1.25); }
  if (v.homes) { for (let r = 0; r < 3; r++) for (let j = 0; j < 9; j++) { const s = k * (.6 + r * .3), x = (j * 260 * s * 1.0 + (r % 2) * 120 * s) - drift * (1 + r * .4) - 40, y = gy + H * (.02 + r * .07); if (x > W + 100) continue;
      bungalow(c, x, y, s, ['#8a7a64', '#6a7a8a', '#9a7a5a', '#7a8a6a'][(j + r) % 4], ((j * 7 + r * 3) % 5) !== 0); } }
}

// ---------- 17 Avenue main street (side view, stylised period illustration) ----------
const ERA_SIGNS = { '1920': ['GENERAL STORE', 'GROCERY', 'HARDWARE', 'BAKERY', 'MEAT MARKET', 'BARBER'], '1940': ['GENERAL STORE', 'VILLAGE OFFICE', 'GROCERY', 'HARDWARE', 'CAFÉ', 'BARBER'],
  '1950': ['GENERAL STORE', 'CAFÉ', 'DRUGS', 'HARDWARE', 'BARBER', 'RADIO & TV', 'SHOES'], '1960': ['TOWN OFFICE', 'CAFÉ', 'DRUGS', 'HARDWARE', 'BARBER', 'RADIO & TV', 'SHOES'],
  today: ['GROCERY', 'BAKERY', 'TAILOR', 'SWEETS', 'PHO', 'CAFÉ', 'SPICES', 'JEWELLERY', 'SALON', 'BBQ'] };
const TODAY_COL = ['#e0523f', '#f2b632', '#2f8f6a', '#7b3fa0', '#2f6fb0', '#e07a2f', '#c2185b', '#00897b', '#5d4037', '#3949ab'];
function sedan(c, x, y, k, col, o = {}) { c.save(); c.translate(x, y); c.scale(k * (o.dir || 1), k); c.fillStyle = col; M.rr(c, -110, -52, 220, 38, 16); c.fill(); M.rr(c, -60, -84, 110, 40, 18); c.fill();
  c.fillStyle = 'rgba(190,215,235,.85)'; c.fillRect(-50, -78, 42, 26); c.fillRect(0, -78, 40, 26); if (o.police) { c.fillStyle = '#f4f4f4'; c.fillRect(-60, -48, 110, 26); c.fillStyle = (Math.floor((o.t || 0) * 6) % 2) ? '#e53935' : '#ff8a80'; c.fillRect(-10, -96, 22, 12); M.text(c, 'POLICE', -5, -35, { size: 18, weight: 900, align: 'center', base: 'middle', color: '#111', shadow: false }); }
  c.fillStyle = '#111'; [-70, 70].forEach(d => { c.beginPath(); c.arc(d, -12, 17, 0, 7); c.fill(); }); c.fillStyle = '#bbb'; [-70, 70].forEach(d => { c.beginPath(); c.arc(d, -12, 6, 0, 7); c.fill(); }); c.fillStyle = o.lit ? '#ffe9a8' : '#ddd'; c.fillRect(100, -44, 10, 10); c.restore(); }
function busDraw(c, x, y, k, style, t) { c.save(); c.translate(x, y); c.scale(k, k); const L = style === 'max' ? 420 : style === '1960' ? 360 : 300;
  c.fillStyle = style === 'max' ? '#eceff1' : style === '1960' ? '#e8dcc0' : '#d9c79a'; M.rr(c, -L / 2, -120, L, 104, 16); c.fill();
  c.fillStyle = style === 'max' ? '#6a1b9a' : style === '1960' ? '#b71c1c' : '#2e5d3a'; c.fillRect(-L / 2, -40, L, style === 'max' ? 22 : 16);
  c.fillStyle = 'rgba(160,200,230,.9)'; for (let j = 0; j < (style === 'max' ? 7 : 6); j++) c.fillRect(-L / 2 + 20 + j * (L - 40) / (style === 'max' ? 7 : 6), -108, (L - 40) / (style === 'max' ? 7 : 6) - 10, 42);
  if (style === 'max') { c.fillStyle = '#6a1b9a'; M.rr(c, -110, -152, 220, 30, 8); c.fill(); M.text(c, 'MAX Purple', 0, -137, { size: 22, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); }
  c.fillStyle = '#111'; [-L / 2 + 60, L / 2 - 60].forEach(d => { c.beginPath(); c.arc(d, -14, 20, 0, 7); c.fill(); }); c.restore(); }
function lampPost(c, x, gy, k, lit, banner) { c.fillStyle = '#2b2f36'; c.fillRect(x - 5 * k, gy - 300 * k, 10 * k, 300 * k); c.fillRect(x - 5 * k, gy - 300 * k, 60 * k, 8 * k);
  c.fillStyle = lit ? '#ffe9a8' : '#9aa'; c.beginPath(); c.arc(x + 52 * k, gy - 288 * k, 10 * k, 0, 7); c.fill(); if (lit) { const g = c.createRadialGradient(x + 52 * k, gy - 280 * k, 2, x + 52 * k, gy - 280 * k, 120 * k); g.addColorStop(0, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(x - 80 * k, gy - 400 * k, 270 * k, 260 * k); }
  if (banner) { const a = banner; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = TODAY_COL[Math.floor(x) % 5 + 2] || '#7b3fa0'; c.fillRect(x + 6 * k, gy - 250 * k, 46 * k, 170 * k * Math.min(1, a)); c.translate(x + 29 * k, gy - 165 * k); c.rotate(-Math.PI / 2);
    M.text(c, 'INTERNATIONAL AVENUE', 0, 0, { size: 13 * k, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); } }
function avenueScene(c, t, v, dur, i, o = {}) {
  const era = v.era || '1950', today = era === 'today', snow = era === '1940' || era === '1960', tod = v.tod || (today ? 'dusk' : era === '1960' ? 'dusk' : era === '1940' ? 'dusk' : era === '1920' ? 'day' : (v.light || v.townies ? 'dusk' : 'day'));
  const lit = tod === 'dusk' || tod === 'night', p = clamp01(t / Math.max(1, dur)), drift = (o.still ? 0 : (i % 2 ? -1 : 1) * p * W * .04), k = SC * (WIDE ? 1.15 : 1.22);
  const gy = H * (WIDE ? .70 : .64);
  skyFill(c, tod === 'day' ? 'day' : tod, gy); if (lit) { const r = M.rng(5); for (let q = 0; q < 90; q++) { c.fillStyle = `rgba(255,255,255,${.2 + .4 * r()})`; c.fillRect(r() * W, r() * gy * .5, 2, 2); } }
  hills(c, gy - 40 * k, 30 * k, drift * .2, lit ? '#2a2c3a' : '#9aa79a', .003, 4);
  // power poles behind (fifties/sixties or when asked)
  const poles = v.power || era === '1950' || era === '1960' || era === '1940';
  // shops
  const signs = ERA_SIGNS[era] || ERA_SIGNS['1950'], r = M.rng(era === 'today' ? 91 : era === '1920' ? 23 : 57); let x = -W * .06 - drift, j = 0; const fronts = [];
  while (x < W * 1.06) { const w = (190 + 110 * r()) * k, h = (era === 'today' ? 170 + 110 * r() : 130 + 100 * r()) * k; fronts.push([x, w, h, j]); x += w + 10 * k; j++; }
  fronts.forEach(([x, w, h, j]) => {
    let rise = 1; if (v.build) rise = M.seg(t, .2 + j * .45, .7 + j * .45, 'outBack'); if (rise <= 0) return;
    const hh = h * Math.min(1, rise); let sign = signs[j % signs.length];
    if (v.postoffice && j === 1) sign = 'POST OFFICE'; if (v.postoffice && j === 2) sign = 'GENERAL STORE'; if (v.office && j === 1) sign = 'VILLAGE OFFICE'; if (era === '1960' && j === 2) sign = v.townSign ? 'TOWN OF FOREST LAWN' : 'TOWN OFFICE';
    if (v.store && j === 1) sign = 'GENERAL STORE'; if (v.store && j === 2) sign = 'GROCERY';
    const col = era === 'today' ? ['#cfc6b8', '#b8c4cf', '#d8c0a8', '#c0cfb8', '#e0d6c8'][j % 5] : era === '1920' ? ['#8a6a48', '#7a5a3a', '#9a7a58', '#6e5034'][j % 4] : SAND[j % SAND.length];
    c.fillStyle = col; c.fillRect(x, gy - hh, w, hh); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x + w - 8 * k, gy - hh, 8 * k, hh);
    if (era === '1920') { c.fillStyle = 'rgba(0,0,0,.18)'; for (let q = 0; q < w; q += 14 * k) c.fillRect(x + q, gy - hh, 2 * k, hh); }
    // windows / door
    const wl = lit && (!(v.office) || j === 1), winA = era === 'today' ? .9 : .7; c.fillStyle = wl ? `rgba(255,206,120,${winA})` : 'rgba(40,46,56,.75)'; c.fillRect(x + 18 * k, gy - 90 * k, w * .45, 70 * k); c.fillStyle = '#2a1d12'; c.fillRect(x + w * .62, gy - 86 * k, 34 * k, 86 * k);
    if (hh > 170 * k) { c.fillStyle = wl ? 'rgba(255,206,120,.6)' : 'rgba(40,46,56,.6)'; for (let q = 0; q < 3; q++) c.fillRect(x + 20 * k + q * w * .3, gy - hh + 40 * k, w * .18, 40 * k); }
    // awning
    if (era !== '1920') { c.fillStyle = era === 'today' ? TODAY_COL[(j * 3) % TODAY_COL.length] : (j % 2 ? '#7a2a22' : '#2e5d3a'); c.beginPath(); c.moveTo(x + 8 * k, gy - 100 * k); c.lineTo(x + w - 8 * k, gy - 100 * k); c.lineTo(x + w + 6 * k, gy - 74 * k); c.lineTo(x - 6 * k, gy - 74 * k); c.fill(); }
    else { c.fillStyle = '#6b5a44'; c.fillRect(x - 4 * k, gy - 100 * k, w + 8 * k, 10 * k); }
    // sign board
    let sa = 1; if (today && v.world) sa = M.seg(t, .3 + j * .3, .6 + j * .3); const sbw = Math.min(w - 16 * k, (sign.length * 17 + 30) * k), sby = gy - hh + 14 * k;
    M.rr(c, x + (w - sbw) / 2, sby, sbw, 40 * k, 6 * k); c.fillStyle = today ? (sa > .5 ? TODAY_COL[j % TODAY_COL.length] : '#3a3a44') : era === '1920' ? '#e9dcc0' : '#1b1410'; c.fill();
    if (today && sa > .5 && lit) { c.save(); c.shadowColor = TODAY_COL[j % TODAY_COL.length]; c.shadowBlur = 30 * k; c.fill(); c.restore(); }
    M.text(c, sign, x + w / 2, sby + 20 * k, { size: 24 * k, weight: 800, align: 'center', base: 'middle', color: today ? '#fff' : era === '1920' ? '#3a2414' : GOLD, shadow: false, maxW: sbw - 10 * k, alpha: today ? (.35 + .65 * sa) : 1 });
    if (v.office && j === 1 && lit) { const g = c.createRadialGradient(x + w * .3, gy - 60 * k, 4, x + w * .3, gy - 60 * k, 200 * k); g.addColorStop(0, 'rgba(255,210,130,.55)'); g.addColorStop(1, 'rgba(255,210,130,0)'); c.fillStyle = g; c.fillRect(x - 100 * k, gy - 260 * k, w + 200 * k, 300 * k); }
  });
  if (poles) { c.strokeStyle = '#2a2018'; for (let q = 0; q < 6; q++) { const px = (q * W / 4.2 - drift * 1.1 + W * 2) % (W * 1.2) - W * .05; c.fillStyle = '#3a2c1e'; c.fillRect(px, gy - 330 * k, 9 * k, 330 * k); c.fillRect(px - 40 * k, gy - 316 * k, 90 * k, 7 * k); }
    c.lineWidth = 2; c.strokeStyle = 'rgba(30,24,18,.7)'; for (let w2 = 0; w2 < 2; w2++) { c.beginPath(); for (let xx = -20; xx <= W + 20; xx += 20) { const yy = gy - (312 - w2 * 10) * k + 14 * k * Math.sin(((xx + drift) / (W / 4.2)) * Math.PI) ** 2; xx === -20 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); } }
  // sidewalk + street
  const sw = 22 * k, rd0 = gy + sw, rd1 = gy + (WIDE ? 210 : 230) * k;
  c.fillStyle = era === '1920' ? '#7a5e3e' : '#8d877c'; c.fillRect(0, gy, W, sw); c.fillStyle = era === '1920' ? '#8c7050' : snow ? '#cfd6de' : '#4b4d52'; c.fillRect(0, rd0, W, rd1 - rd0);
  if (era !== '1920') { if (v.brt) { c.fillStyle = '#7a3036'; c.fillRect(0, rd0 + (rd1 - rd0) * .35, W, (rd1 - rd0) * .3); M.text(c, 'BUS ONLY', W * .22, rd0 + (rd1 - rd0) * .5, { size: 26 * k, weight: 900, base: 'middle', color: 'rgba(255,255,255,.8)', shadow: false }); }
    c.strokeStyle = snow ? 'rgba(120,120,120,.4)' : 'rgba(240,210,90,.8)'; c.lineWidth = 4 * k; c.setLineDash([30 * k, 26 * k]); c.lineDashOffset = -drift; c.beginPath(); c.moveTo(0, (rd0 + rd1) / 2); c.lineTo(W, (rd0 + rd1) / 2); c.stroke(); c.setLineDash([]); }
  c.fillStyle = era === '1920' ? '#6b5236' : '#9a948a'; c.fillRect(0, rd1, W, 26 * k);
  { // near-side sidewalk / boardwalk that runs to the bottom edge: paving joints, window light pools, a few near passers-by (full-bleed foreground)
    const top = rd1 + 26 * k, base = era === '1920' ? (lit ? '#4a3a28' : '#8a6e4c') : snow ? (lit ? '#5b6270' : '#c9d0d8') : (lit ? '#3a3c44' : '#8a857b');
    c.fillStyle = base; c.fillRect(0, top, W, H - top); const fg = c.createLinearGradient(0, top, 0, H); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = fg; c.fillRect(0, top, W, H - top);
    c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 2 * k; const step = (era === '1920' ? 26 : 90) * k;
    if (era === '1920') { for (let yy = top; yy < H; yy += step) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } }
    else { for (let yy = top + step * .6, q = 0; yy < H; yy += step * (1 + q * .25), q++) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } for (let xx = -drift % (step * 2); xx < W; xx += step * 2) { c.beginPath(); c.moveTo(xx, top); c.lineTo(xx - (xx - W / 2) * .35, H); c.stroke(); } }
    if (lit) { for (let q = 0; q < 5; q++) { const px = (q * W / 4 - drift * .8 + W) % (W * 1.25) - W * .1; const g = c.createRadialGradient(px, top + 30 * k, 4, px, top + 30 * k, 260 * k); g.addColorStop(0, today ? 'rgba(255,190,140,.28)' : 'rgba(255,206,120,.22)'); g.addColorStop(1, 'rgba(255,206,120,0)'); c.fillStyle = g; c.fillRect(px - 300 * k, top, 600 * k, 340 * k); } }
    if (!WIDE && !v.townies && !v.parade) { const r4 = M.rng(77 + i); for (let q = 0; q < 3; q++) { const px = ((r4() * W + t * (30 + 20 * r4()) * SC * (q % 2 ? 1 : -1)) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * .1; person(c, px, H - 40 * k - q * 70 * k, (3.6 - q * .5) * k, lit ? '#0b0c10' : '#2a241e', today ? 'none' : (q % 2 ? 'fedora' : 'bowler'), t * 5 + q); } }
  }
  // people on the sidewalk
  if (!v.parade) { const r3 = M.rng(5 + i); for (let q = 0; q < (today ? 12 : 7); q++) { const px = ((r3() * W + t * (18 + 26 * r3()) * SC * (q % 2 ? 1 : -1)) % (W * 1.1) + W * 1.1) % (W * 1.1) - W * .05;
      person(c, px, gy + 12 * k, 1.25 * k, today ? ['#2b2a33', '#5a2018', '#1f2a36', '#4a3a6a', '#2f5d3a'][q % 5] : '#1a1410', today ? 'none' : (q % 3 ? 'fedora' : 'bowler'), t * 6 + q); } }
  // traffic
  const laneA = rd0 + (rd1 - rd0) * .3, laneB = rd0 + (rd1 - rd0) * .85;
  if (era === '1950' || era === '1960' || era === 'today') { const carCols = today ? ['#90a4ae', '#37474f', '#b71c1c', '#eceff1'] : ['#5d7f8f', '#8b2e2e', '#d9c79a', '#2e4d3a'];
    let stopX = null; if (v.light) { const st = t / Math.max(1, dur); stopX = st > .5 ? W * .62 : null; }
    for (let q = 0; q < 3; q++) { let cx = ((q * W * .45 + t * 140 * SC) % (W * 1.5)) - W * .25; if (stopX != null && cx < stopX) cx = Math.min(cx, stopX - q * 250 * k); sedan(c, cx, laneB, k * (WIDE ? 1.0 : .95), carCols[q % 4], { lit, dir: 1 }); }
    for (let q = 0; q < 2; q++) { const cx = W * 1.25 - ((q * W * .7 + t * 120 * SC) % (W * 1.5)); sedan(c, cx, laneA, k * .85, carCols[(q + 2) % 4], { lit, dir: -1 }); } }
  if (v.police) { const u = M.seg(t, .3, Math.max(1.5, dur - .2), 'inOutSine'); sedan(c, M.lerp(-W * .15, W * 1.1, u), laneB + 6 * k, k * 1.15, '#111', { police: true, t, lit }); }
  if (v.townbus) { const u = M.seg(t, .2, dur, 'inCubic'); busDraw(c, M.lerp(W * .7, -W * .3, u), laneA, k * .9, '1950', t); }
  if (v.transit) { const u = M.seg(t, 0, dur * .6, 'outCubic'); busDraw(c, M.lerp(W * 1.3, W * .55, u), laneB, k * 1.1, '1960', t); c.fillStyle = '#2b2f36'; c.fillRect(W * .3, gy - 170 * k, 8 * k, 170 * k); M.rr(c, W * .3 - 50 * k, gy - 200 * k, 108 * k, 44 * k, 6 * k); c.fillStyle = '#b71c1c'; c.fill(); M.text(c, 'BUS STOP', W * .3 + 4 * k, gy - 178 * k, { size: 20 * k, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); }
  if (v.brt) { const u = M.seg(t, 0, dur, 'inOutSine'); busDraw(c, M.lerp(-W * .3, W * 1.25, u), rd0 + (rd1 - rd0) * .62, k * 1.2, 'max', t); }
  if (v.parade) { crowdRow(c, 0, W, gy + 6 * k, k * .8, t, WIDE ? 34 : 22, 3); const u = M.seg(t, 0, dur, 'linear');
    for (let q = 0; q < 10; q++) { const px = M.lerp(W * 1.1, -W * .2, u) + q * 70 * k; person(c, px, laneB, 1.5 * k, today ? TODAY_COL[q % TODAY_COL.length] : (q % 2 ? '#7a1f1a' : '#1f2a5a'), today ? 'none' : 'fedora', t * 9 + q); c.fillStyle = today ? TODAY_COL[(q + 3) % TODAY_COL.length] : [GOLD, '#b03a2e', '#2f5d8a'][q % 3]; c.fillRect(px + 10 * k, laneB - 150 * k, 4 * k, 60 * k); c.fillRect(px + 14 * k, laneB - 150 * k, 34 * k, 22 * k); }
    const fx = M.lerp(W * 1.1, -W * .2, u) + 820 * k; c.fillStyle = today ? '#f2b632' : '#d9c79a'; M.rr(c, fx, laneB - 120 * k, 300 * k, 90 * k, 10 * k); c.fill(); c.fillStyle = today ? '#c2185b' : '#b03a2e'; for (let q = 0; q < 6; q++) { c.beginPath(); c.arc(fx + 25 * k + q * 50 * k, laneB - 120 * k, 22 * k, 0, Math.PI); c.fill(); } c.fillStyle = '#111'; [fx + 60 * k, fx + 240 * k].forEach(xx => { c.beginPath(); c.arc(xx, laneB - 24 * k, 18 * k, 0, 7); c.fill(); }); }
  if (today && (v.banner || v.world || v.townies || v.brt || v.parade)) for (let q = 0; q < 5; q++) { const lx = W * (.08 + q * .23) - drift; lampPost(c, lx, gy + 18 * k, k, lit, v.banner ? M.seg(t, .4 + q * .3, .9 + q * .3, 'outCubic') : (today ? 1 : 0)); }
  if (v.light) { const st = t / Math.max(1, dur), x0 = W * (WIDE ? .78 : .74); c.fillStyle = '#2b2f36'; c.fillRect(x0, rd1 - 420 * k, 12 * k, 440 * k); M.rr(c, x0 - 34 * k, rd1 - 560 * k, 80 * k, 190 * k, 12 * k); c.fillStyle = '#1b1d22'; c.fill();
    const cols = [['#e53935', st > .5], ['#ffb300', st > .35 && st <= .5], ['#43a047', st <= .35]]; cols.forEach(([col, on], q) => { c.fillStyle = on ? col : 'rgba(80,80,80,.6)'; c.beginPath(); c.arc(x0 + 6 * k, rd1 - 525 * k + q * 58 * k, 22 * k, 0, 7); c.fill(); if (on) { c.save(); c.shadowColor = col; c.shadowBlur = 40 * k; c.fill(); c.restore(); } });
    M.text(c, '36 ST SE', x0 + 6 * k, rd1 - 600 * k, { size: (WIDE ? 30 : 34) * SC, weight: 900, align: 'center', color: '#fff', stroke: 6, strokeColor: '#06101f' }); }
  if (v.renumber) { const fl = M.seg(t, dur * .3, dur * .3 + .7, 'inOutCubic'), second = fl > .5, sy = Math.abs(Math.cos(fl * Math.PI)), x0 = W * (WIDE ? .72 : .68), y0 = gy - 40 * k;
    c.fillStyle = '#2b2f36'; c.fillRect(x0 - 5 * k, y0 - 260 * k, 10 * k, 360 * k); c.save(); c.translate(x0, y0 - 260 * k); c.scale(1, Math.max(.03, sy)); M.rr(c, -230 * k, -60 * k, 460 * k, 120 * k, 10 * k); c.fillStyle = second ? '#1b5e20' : '#5d4037'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5 * k; c.stroke();
    M.text(c, second ? "CALGARY'S NUMBERS" : 'FOREST LAWN NUMBERS', 0, 0, { size: 36 * k, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false, maxW: 430 * k }); c.restore(); }
  if (v.sign) { const rise = v.signDrop ? M.seg(t, .05, .6, 'outBack') : 1, x0 = W * (WIDE ? .8 : .66), y0 = rd1 + (WIDE ? 40 : 10) * k + (1 - Math.min(1, rise)) * 400 * k, sw2 = (WIDE ? 470 : 480) * k;
    c.fillStyle = '#5a4026'; c.fillRect(x0 - sw2 * .4, y0 - 180 * k, 14 * k, 200 * k); c.fillRect(x0 + sw2 * .4 - 14 * k, y0 - 180 * k, 14 * k, 200 * k); M.rr(c, x0 - sw2 / 2, y0 - 300 * k, sw2, 150 * k, 10 * k); c.fillStyle = '#f3ead7'; c.fill(); c.strokeStyle = '#2e5d3a'; c.lineWidth = 8 * k; c.stroke();
    M.text(c, 'WELCOME TO THE', x0, y0 - 268 * k, { size: 26 * k, weight: 800, align: 'center', base: 'middle', color: '#2e5d3a', shadow: false }); M.text(c, v.sign, x0, y0 - 210 * k, { size: 36 * k, weight: 900, align: 'center', base: 'middle', color: '#2e5d3a', shadow: false, maxW: sw2 - 30 * k }); }
  if (v.townies) { const bx = W * (WIDE ? .28 : .3), by = WIDE ? gy + 30 * k : rd1 + 60 * k; c.fillStyle = '#5a4026'; c.fillRect(bx - 160 * k, by - 50 * k, 320 * k, 16 * k); c.fillRect(bx - 160 * k, by - 100 * k, 320 * k, 12 * k); c.fillRect(bx - 150 * k, by - 50 * k, 10 * k, 50 * k); c.fillRect(bx + 140 * k, by - 50 * k, 10 * k, 50 * k);
    [-70, 70].forEach((d, q) => { c.save(); c.translate(bx + d * k, by - 50 * k); c.scale(1.9 * k, 1.9 * k); c.fillStyle = '#121418'; c.fillRect(-12, -40, 24, 40); c.fillRect(-12, -4, 34, 10); c.beginPath(); c.arc(0, -50, 10, 0, 7); c.fill(); if (q === 0) { c.fillRect(-14, -60, 28, 4); c.fillRect(-9, -68, 18, 9); } c.restore(); }); }
  if (snow) M.weather(c, 'snow', t, W, H, { count: 260, wind: 60, speed: .8 });
  if (era === '1920' && !lit) M.weather(c, 'dust', t, W, H, { count: 60 });
  if (era === '1920' || era === '1940') { c.fillStyle = 'rgba(120,90,50,.12)'; c.fillRect(0, 0, W, H); }
}
function churchBldg(c, x, gy, k, lit, signT) { const w = 360 * k, h = 170 * k; c.fillStyle = '#ecebe4'; c.fillRect(x - w / 2, gy - h, w, h); c.fillStyle = 'rgba(0,0,0,.08)'; for (let q = 0; q < h; q += 12 * k) c.fillRect(x - w / 2, gy - h + q, w, 2 * k);
  c.fillStyle = '#4a4f58'; c.beginPath(); c.moveTo(x - w / 2 - 20 * k, gy - h); c.lineTo(x, gy - h - 110 * k); c.lineTo(x + w / 2 + 20 * k, gy - h); c.fill();
  c.fillStyle = '#ecebe4'; c.fillRect(x - w / 2 + 10 * k, gy - h - 120 * k, 70 * k, 120 * k); c.fillStyle = '#4a4f58'; c.beginPath(); c.moveTo(x - w / 2, gy - h - 120 * k); c.lineTo(x - w / 2 + 45 * k, gy - h - 210 * k); c.lineTo(x - w / 2 + 90 * k, gy - h - 120 * k); c.fill();
  c.fillStyle = lit ? 'rgba(255,206,120,.95)' : '#6d8aa8'; [-90, -10, 70].forEach(d => { c.beginPath(); c.moveTo(x + d * k, gy - 40 * k); c.lineTo(x + d * k, gy - 110 * k); c.arc(x + d * k + 20 * k, gy - 110 * k, 20 * k, Math.PI, 0); c.lineTo(x + d * k + 40 * k, gy - 40 * k); c.fill(); });
  c.fillStyle = '#5a3a24'; c.fillRect(x - w / 2 + 25 * k, gy - 80 * k, 40 * k, 80 * k);
  const bx = x + w * .2, by = gy + 120 * k, bw = 440 * k, bh = 120 * k, u = signT; c.fillStyle = '#3a2c1e'; c.fillRect(bx - bw * .38, by - 40 * k, 12 * k, 140 * k); c.fillRect(bx + bw * .38 - 12 * k, by - 40 * k, 12 * k, 140 * k);
  M.rr(c, bx - bw / 2, by - bh - 30 * k, bw, bh, 10 * k); c.fillStyle = '#f3ead7'; c.fill(); c.strokeStyle = '#2e5d3a'; c.lineWidth = 6 * k; c.stroke();
  if (u < 1) M.text(c, "ST. LUKE'S ANGLICAN CHURCH", bx, by - bh / 2 - 30 * k, { size: 32 * k, weight: 900, align: 'center', base: 'middle', color: '#2e3a4a', shadow: false, maxW: bw - 30 * k, alpha: 1 - u });
  if (u > 0) M.text(c, 'MOSQUE · 1960', bx, by - bh / 2 - 30 * k, { size: 50 * k, weight: 900, align: 'center', base: 'middle', color: '#2e5d3a', shadow: false, maxW: bw - 30 * k, alpha: u }); }
function churchScene(c, t, v, dur, i, o = {}) {
  const night = v.phase === 2; avenueScene(c, t * .3, { era: '1950', tod: night ? 'night' : 'dusk' }, dur, i, { still: true });
  const k = SC * (WIDE ? 1.15 : 1.0), gy = H * (WIDE ? .70 : .64); c.fillStyle = night ? 'rgba(5,8,15,.45)' : 'rgba(10,14,24,.25)'; c.fillRect(0, 0, W, H);
  if (night) { const r = M.rng(8); for (let q = 0; q < 200; q++) { c.fillStyle = `rgba(255,255,255,${.3 + .6 * r()})`; c.fillRect(r() * W, r() * gy * .7, 2, 2); } }
  const x = WIDE ? W * .56 : CX, push = o.hook ? 1 : 1 + .04 * clamp01(t / Math.max(1, dur)); c.save(); c.translate(x, gy); c.scale(push, push); c.translate(-x, -gy);
  c.fillStyle = night ? '#1b1d24' : '#5d574c'; c.fillRect(x - 330 * k, gy - 6 * k, 660 * k, 30 * k);
  const u = o.hook ? 1 : v.phase === 1 ? M.seg(t, dur * .35, dur * .35 + 1.2, 'inOutSine') : 1; churchBldg(c, x, gy + 16 * k, k * (WIDE ? 1.15 : 1.25), true, u); c.restore(); if (o.hook && !WIDE) { c.fillStyle = 'rgba(6,14,28,.38)'; c.fillRect(0, 0, W, gy - 40 * k); }
  if (night) { const lx = W * .07; c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.setLineDash([22 * SC, 12 * SC]); c.beginPath(); c.moveTo(lx, gy - 200 * k); c.lineTo(lx, H); c.stroke(); c.setLineDash([]);
    M.text(c, 'CITY LIMIT (SCHEMATIC)', lx + 16 * SC, gy - 230 * k, { size: (WIDE ? 32 : 36) * SC, weight: 800, color: GOLD, stroke: 6, strokeColor: '#06101f', alpha: M.seg(t, .6, 1.1) });
    M.text(c, '← CALGARY', lx + 16 * SC, gy - 180 * k, { size: (WIDE ? 30 : 34) * SC, weight: 700, color: '#dfe7f2', stroke: 6, strokeColor: '#06101f', alpha: M.seg(t, .8, 1.3) }); }
}
function brassKey(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const g = c.createLinearGradient(-120, -40, 120, 40); g.addColorStop(0, '#f6d27a'); g.addColorStop(.5, '#c8902e'); g.addColorStop(1, '#f2c45a'); c.fillStyle = g;
  c.beginPath(); c.arc(-90, 0, 46, 0, 7); c.arc(-90, 0, 20, 0, 7, true); c.fill('evenodd'); c.fillRect(-48, -11, 170, 22); c.fillRect(90, 11, 14, 30); c.fillRect(110, 11, 12, 22); c.fillRect(70, 11, 10, 18);
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-40, -8, 150, 4); c.restore(); }
function keyScene(c, t, v, dur, i, o = {}) {
  avenueScene(c, t * .3, { era: '1960', tod: 'dusk', townSign: true }, dur, i, { still: true }); c.fillStyle = 'rgba(6,14,28,.45)'; c.fillRect(0, 0, W, H);
  const gy = WIDE ? H * .98 : 1450, xl = W * (WIDE ? .3 : .2), xr = W * (WIDE ? .72 : .82), s = (WIDE ? 2.0 : 1.9) * SC;
  silhouette(c, xl, gy, s, 'rgba(8,10,14,.95)', 'none'); silhouette(c, xr, gy, s, 'rgba(8,10,14,.95)', 'none');
  c.fillStyle = 'rgba(8,10,14,.95)'; c.fillRect(xl + 40 * s, gy - 120 * s, 60 * s, 18 * s); c.fillRect(xr - 100 * s, gy - 120 * s, 60 * s, 18 * s);
  const u = o.hook ? M.seg(t, 0, 2.4, 'inOutCubic') : M.seg(t, .6, Math.max(1.6, dur * .7), 'inOutCubic'), kx = M.lerp(xl + 110 * s, xr - 110 * s, u), ky = gy - 112 * s - Math.sin(Math.PI * u) * 120 * SC;
  const glow = c.createRadialGradient(kx, ky, 2, kx, ky, 180 * SC); glow.addColorStop(0, 'rgba(255,220,140,.55)'); glow.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = glow; c.fillRect(kx - 200 * SC, ky - 200 * SC, 400 * SC, 400 * SC);
  brassKey(c, kx, ky, (o.hook ? 1.4 : 1.15) * SC * (WIDE ? 1 : 1.1), -.2 + u * .4);
  M.text(c, 'Silhouette for illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}

// ---------- assemble scenes ----------
const NL = sc.length;
const scenes = sc.map((s, k) => {
  const isEnd = HAS_END && k === NL - 1, l = isEnd ? null : LINES[k], v = l ? l.v : {};
  let trans = { kind: 'dissolve', dur: .6 };
  const nx = LINES[k + 1], nv = nx ? nx.v : {};
  if (nv.kind === 'hook') trans = { kind: 'dissolve', dur: .9 };
  else if (v.kind === 'hook') trans = { kind: 'whip', dur: .4 };
  else if ((nv.kind === 'citymap' || nv.kind === 'rail') && v.kind !== nv.kind) trans = { kind: 'zoom', dur: .5 };
  else if (nv.kind === 'citymap' && v.kind === 'citymap') trans = { kind: 'match', dur: .5 };
  else if (nv.kind === 'bars' && v.kind === 'bars') trans = { kind: 'match', dur: .35 };
  else if (nv.kind === 'stats' || nv.kind === 'bars') trans = { kind: 'whip', dur: .4 };
  else if (nv.fall || (nv.kind === 'town' && nv.stalled)) trans = { kind: 'flash', dur: .4 };
  else if (nv.kind === 'doc' || nv.kind === 'ledger') trans = { kind: 'push', dur: .45 };
  else if (nv.kind === 'question' || nv.kind === 'fullfilm') trans = { kind: 'dissolve', dur: .5 };
  return { dur: s.sceneDur, trans: k === NL - 1 ? null : trans, draw: (c, t) => {
    if (isEnd) return endCard(c, t, s.sceneDur);
    const d = s.sceneDur;
    switch (v.kind) {
      case 'hook': hookScene(c, t, v, d, k); break;
      case 'city': city(c, t, v, d); lower(c, t, v); M.source(c, OSM, WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 20 : 22) * SC, maxW: WIDE ? 1200 : 860 }); break;
      case 'chapter': chapterCard(c, t, v, d, k); break;
      case 'land': landscape(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'avenue': avenueScene(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'church': churchScene(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'key': keyScene(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'town': townScene(c, t, v, d, k); lower(c, t, v); break;
      case 'timeline': timelineScene(c, t, v, d, k); break;
      case 'doc': macDoc(c, t, v, d, k); break;
      case 'trail': trailScene(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'strip': stripScene(c, t, v, d, k); lower(c, t, v, WIDE); break;
      case 'route': routeScene(c, t, v, d); lower(c, t, v, true); break;
      case 'ddi': ddiScene(c, t, v, d); lower(c, t, v, true); break;
      case 'stats': macStats(c, t, v, d, k); break;
      case 'name': macName(c, t, v, d, k); break;
      case 'price': priceScene(c, t, v, d, k); break;
      case 'bars': barsGeneric(c, t, Object.assign({ bars: v.items }, v), d); break;
      case 'rail': railScene(c, t, v, d); lower(c, t, v, true); break;
      case 'sea': seaScene(c, t, v, d); lower(c, t, v, WIDE); break;
      case 'alberta': albertaScene(c, t, v, d, false); lower(c, t, v, true); break;
      case 'campus': campusScene(c, t, v, d, k, false); lower(c, t, v); break;
      case 'vote': voteScene(c, t, v, d); break;
      case 'citymap': citymap(c, t, v, d); lower(c, t, v, true); break;
      case 'flight': flightScene(c, t, v, d, false); lower(c, t, v, true); break;
      case 'runway': runwayTop(c, t, v, d, false); lower(c, t, v, true); break;
      case 'plat': platScene(c, t, v, d, k); lower(c, t, v); break;
      case 'arrivals': arrivalsScene(c, t, v, d); break;
      case 'offices': officesScene(c, t, v, d); break;
      case 'world': worldScene(c, t, v, d); lower(c, t, v, true); break;
      case 'oil': oilScene(c, t, v, d, k); lower(c, t, v); break;
      case 'queue': queueScene(c, t, Object.assign({ timelapse: true }, v), d, k); lower(c, t, v); break;
      case 'ledger': ledgerScene(c, t, v, d); break;
      case 'question': questionScene(c, t, v, d, k); break;
      case 'fullfilm': fullFilmScene(c, t, v, d, k); break;
    }
    if (v.kind !== 'ledger') chipTop(c, t, v);
  } };
});








// ======================= Ep 8 "Macleod Trail" scenes =======================
// City maps: real geography (OpenStreetMap roads named "Macleod Trail*", City of Calgary boundary and community outlines) in local metres, north up.
// Regional route map: schematic lon/lat (positions approximate, not to scale).
const MACROADS = (GEO.roads || []).filter(r => /Macleod/i.test(r.name || ''));
const MAC_N = 393, MAC_S = -22897, MAC_SEND = [4139, -22897];
Object.assign(PINS, { downtown: [0, 0], cityhall: [1061.9, 94.8], plaza: [880.9, 131.1], stampede: [1116.9, -655.3] });
Object.assign(PIN_LABEL, { downtown: 'Downtown', cityhall: 'City Hall · Olympic Plaza (approx.)', plaza: 'Olympic Plaza (approx.)', stampede: 'Stampede grounds (approx.)' });
Object.assign(VIEWS, {
  macHook: { c: [-3800, -10600], cv: [1400, -10300], z: .5, zv: .86, fixed: true },
  macWide: { c: [1500, -10800], cv: [1600, -11000], z: .44, zv: .66, fixed: true },
  macEnd: { c: [2200, -900], cv: [2300, -1100], z: 1.75, zv: 1.85, fixed: true },
  macDown: { c: [1000, -230], cv: [1000, -150], z: 4.6, zv: 5.2, fixed: true },
});
function macLine(c, X, alpha, prog, glowW, coreW) {
  const ycut = M.lerp(MAC_N + 200, MAC_S - 200, prog), cy = X([0, ycut])[1];
  c.save(); c.beginPath(); c.rect(0, -10, W, cy + 10); c.clip(); c.lineCap = 'round'; c.lineJoin = 'round';
  [[`rgba(255,214,120,${.35 * alpha})`, glowW], [`rgba(242,182,50,${alpha})`, coreW]].forEach(([col, lw]) => { c.strokeStyle = col; c.lineWidth = lw; MACROADS.forEach(r => (r.lines || []).forEach(l => { c.beginPath(); l.forEach((q, k) => { const [x, y] = X(q); k ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); })); });
  c.restore();
}
function flMapExtra(c, t, v, X, s) {
  if (v.mac) {
    const prog = v.still ? 1 : v.hookmap ? M.seg(t, 0, 1.4, 'inOutCubic') : M.seg(t, .1, 1.3, 'inOutCubic');
    const zoomK = Math.min(2.4, Math.max(1, s * 2200));
    macLine(c, X, 1, Math.max(v.hookmap ? .12 : 0, prog), 18 * SC * zoomK, 7 * SC * zoomK);
    const la = v.still ? 1 : M.seg(t, v.hookmap ? 1.1 : .9, v.hookmap ? 1.5 : 1.3);
    if (la > 0 && v.view !== 'macDown' && !v.hookmap) { const P = X([2900, -9800]); M.text(c, 'MACLEOD TRAIL', P[0] + 24 * SC, P[1], { size: (WIDE ? 40 : 44) * SC, weight: 800, base: 'middle', color: GOLD, stroke: 7, strokeColor: '#06101f', alpha: la }); }
    if (la > 0 && v.view === 'macDown') { const P = X([1030, -1050]); M.text(c, 'MACLEOD TRAIL', P[0], P[1], { size: (WIDE ? 40 : 44) * SC, weight: 800, align: 'center', base: 'middle', color: GOLD, stroke: 7, strokeColor: '#06101f', alpha: la }); }
  }
  if (v.south) { const a = v.still ? 1 : M.seg(t, 1.2, 1.7), P = X(MAC_SEND), bob = Math.sin(t * 4) * 8 * SC; if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = ORANGE; c.beginPath(); c.moveTo(P[0] - 26 * SC, P[1] + 20 * SC + bob); c.lineTo(P[0] + 26 * SC, P[1] + 20 * SC + bob); c.lineTo(P[0], P[1] + 64 * SC + bob); c.closePath(); c.fill(); c.restore();
      M.text(c, 'TO FORT MACLEOD ↓', P[0] + (WIDE ? 50 : -20) * SC, P[1] - 10 * SC, { size: (WIDE ? 36 : 40) * SC, weight: 800, align: WIDE ? 'left' : 'right', base: 'middle', color: ORANGE, stroke: 7, strokeColor: '#06101f', alpha: a }); } }
  if (v.oneway) { for (let j = 0; j < 4; j++) { const a = M.seg(t, .6 + j * .25, .9 + j * .25, 'outBack'); if (a <= 0) continue; const ph = fr(t * .6 + j * .25), P = X([975 + 0 * j, -560 + j * 230 + ph * 60]); c.save(); c.translate(P[0] + 34 * SC, P[1]); c.scale(Math.min(1, a), Math.min(1, a)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -22 * SC); c.lineTo(14 * SC, 4 * SC); c.lineTo(-14 * SC, 4 * SC); c.closePath(); c.fill(); c.restore(); }
    M.chip(c, 'ONE WAY ↑', WIDE ? W - 90 : W - 150, WIDE ? 220 : 1260, { align: 'right', size: (WIDE ? 40 : 48) * SC, alpha: M.seg(t, 1.2, 1.5) }); }
  if (v.shield) { [['2A', [2600, -12500], 1.0], ['2', [MAC_SEND[0] + 900, MAC_SEND[1] + 1200], 1.6]].forEach(([lab, q, at]) => { const a = M.seg(t, at, at + .35, 'outBack'); if (a <= 0) return; const P = X(q); c.save(); c.translate(P[0] + 60 * SC, P[1]); c.scale(Math.min(1.1, a), Math.min(1.1, a)); const w = 74 * SC, h = 84 * SC; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h * .15); c.quadraticCurveTo(0, h * .62, -w / 2, h * .15); c.closePath(); c.fill(); c.strokeStyle = '#1b2533'; c.lineWidth = 4 * SC; c.stroke(); M.text(c, lab, 0, -4 * SC, { size: 38 * SC, weight: 900, align: 'center', base: 'middle', color: '#1b2533', shadow: false }); c.restore(); }); }
  if (v.spiller) { const a = M.seg(t, 1.0, 1.5), P = X([2100, -1250]); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = ORANGE; c.beginPath(); c.arc(P[0], P[1], 12 * SC, 0, 7); c.fill(); c.restore();
      M.text(c, 'SPILLER ROAD', P[0] + 22 * SC, P[1] - 4 * SC, { size: (WIDE ? 44 : 46) * SC, weight: 800, base: 'bottom', color: ORANGE, stroke: 7, strokeColor: '#06101f', alpha: a });
      M.text(c, 'ORIGINAL ALIGNMENT (PRE-1967)', P[0] + 22 * SC, P[1] + 6 * SC, { size: (WIDE ? 28 : 30) * SC, weight: 700, base: 'top', color: '#fff', stroke: 6, strokeColor: '#06101f', alpha: a, maxW: (WIDE ? 700 : 520) * SC }); } }
}

// ---------- regional schematic route map ----------
const RT = { calgary: [-114.07, 51.05], macleod: [-113.41, 49.72], whoop: [-112.86, 49.60], benton: [-110.67, 47.82] };
const RT_LAB = { calgary: 'Calgary', macleod: 'Fort Macleod', whoop: 'Fort Whoop-Up', benton: 'Fort Benton' };
const MISSOURI = [[-111.9, 47.2], [-111.3, 47.52], [-110.95, 47.7], [-110.67, 47.82], [-110.2, 47.78], [-109.6, 47.72], [-108.9, 47.66], [-108.2, 47.6], [-107.4, 47.62]];
function routeScene(c, t, v, dur) {
  const st = v.step || 5, still = !!THUMB;
  const near = { c: [-113.75, 50.4], span: 2.6 }, far = WIDE ? { c: [-112.3, 49.2], span: 4.9 } : { c: [-112.3, 49.45], span: 5.6 };
  const zp = st >= 4 ? 1 : st === 3 ? M.seg(t, .2, 2.2, 'inOutCubic') : 0;
  const cc = [M.lerp(near.c[0], far.c[0], zp), M.lerp(near.c[1], far.c[1], zp)], span = M.lerp(near.span, far.span, zp) * (1 - .03 * M.seg(t, 0, dur, 'linear'));
  const k = Math.cos(50 * Math.PI / 180), sc0 = (WIDE ? H * .86 : H * .62) / span, ox = WIDE ? W * .52 : CX, oy = WIDE ? H * .55 : H * .58;
  const X = ([lo, la]) => [ox + (lo - cc[0]) * k * sc0, oy - (la - cc[1]) * sc0];
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16261c'); g.addColorStop(1, '#0d1914'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // terrain texture: faint foothills band to the west, prairie dots
  const r = M.rng(77); for (let j = 0; j < 500; j++) { const lo = -116 + r() * 9, la = 46.5 + r() * 6, P = X([lo, la]); c.fillStyle = `rgba(160,180,120,${.05 + .07 * r()})`; c.fillRect(P[0], P[1], 3 * SC, 3 * SC); }
  c.save(); for (let j = 0; j < 46; j++) { const la = 47 + j * .13, lo = -114.9 + Math.sin(j * 1.7) * .12 - (la - 49) * .28, P = X([lo, la]); c.fillStyle = 'rgba(200,210,225,.16)'; c.beginPath(); c.moveTo(P[0] - 26 * SC, P[1] + 14 * SC); c.lineTo(P[0], P[1] - 22 * SC); c.lineTo(P[0] + 26 * SC, P[1] + 14 * SC); c.fill(); } c.restore();
  // Alberta outline + border
  c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = 'rgba(40,70,50,.55)'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 3 * SC; c.stroke();
  const B0 = X([-117, 49]), B1 = X([-106, 49]); c.save(); c.setLineDash([16 * SC, 12 * SC]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3 * SC; c.beginPath(); c.moveTo(B0[0], B0[1]); c.lineTo(B1[0], B1[1]); c.stroke(); c.restore();
  const bl = X([-111.2, 49]); M.text(c, 'ALBERTA', bl[0], bl[1] - 16 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'bottom', color: '#dfe7f2', alpha: .75, tracking: .12 });
  if (zp > .3) M.text(c, 'MONTANA', bl[0], bl[1] + 16 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'top', color: '#dfe7f2', tracking: .12, alpha: .75 * Math.min(1, (zp - .3) * 2) });
  // Missouri River
  if (zp > .2) { c.strokeStyle = '#4f86b8'; c.lineWidth = 7 * SC; c.lineCap = 'round'; c.beginPath(); MISSOURI.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); const P = X([-108.6, 47.63]); M.text(c, 'Missouri River', P[0], P[1] - 18 * SC, { size: (WIDE ? 30 : 34) * SC, weight: 700, align: 'center', base: 'bottom', color: '#8fbbe0', stroke: 5, strokeColor: '#06101f' }); }
  const seg = (a, b, u, col, lw, dash) => { if (u <= 0) return; const A = X(RT[a]), Bq = X(RT[b]); c.save(); if (dash) c.setLineDash([22 * SC, 12 * SC]); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(M.lerp(A[0], Bq[0], u), M.lerp(A[1], Bq[1], u)); c.stroke(); c.restore(); };
  // legs
  const ufar = st === 4 ? M.seg(t, .3, 2.6, 'inOutCubic') * 2 : st >= 5 ? 2 : 0;
  if (st >= 4) { seg('benton', 'whoop', Math.min(1, ufar), 'rgba(242,182,50,.85)', 7 * SC, true); seg('whoop', 'macleod', Math.max(0, Math.min(1, ufar - 1)), 'rgba(242,182,50,.85)', 7 * SC, true); }
  const ulast = st === 1 ? M.seg(t, .3, 1.8, 'inOutCubic') : st === 5 ? (still ? 1 : M.seg(t, .1, 1.2, 'inOutCubic')) : 1;
  const glow = st === 2 ? .6 + .4 * Math.sin(t * 5) : 1;
  seg('macleod', 'calgary', ulast, `rgba(255,214,120,${.3 * glow})`, 20 * SC); seg('macleod', 'calgary', ulast, GOLD, 8 * SC);
  if ((st === 2 || st === 5) && ulast > .9) { const A = X(RT.macleod), Bq = X(RT.calgary), ang = Math.atan2(Bq[1] - A[1], Bq[0] - A[0]); c.save(); c.translate((A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2); c.rotate(ang + (ang < -Math.PI / 2 ? Math.PI : 0)); M.text(c, 'MACLEOD TRAIL', 0, -18 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'bottom', color: GOLD, stroke: 6, strokeColor: '#06101f', alpha: st === 2 ? M.seg(t, .2, .6) : 1 }); c.restore(); }
  // points
  const pts = st >= 3 ? ['calgary', 'macleod', 'whoop', 'benton'] : ['calgary', 'macleod'];
  pts.forEach((n, j) => { const P = X(RT[n]), a = still ? 1 : (st === 3 && j >= 2) ? M.seg(t, 1.6 + j * .25, 2 + j * .25, 'outBack') : (st === 1 && n === 'macleod') ? M.seg(t, 1.5, 1.9, 'outBack') : 1; if (a <= 0) return;
    const fort = n !== 'calgary'; c.save(); c.translate(P[0], P[1]); c.scale(Math.min(1, a), Math.min(1, a));
    if (fort) { c.fillStyle = n === 'macleod' ? ORANGE : CREAM; const s = 15 * SC; c.fillRect(-s, -s, 2 * s, 2 * s); c.fillStyle = '#06101f'; c.fillRect(-s * .45, -s * .45, s * .9, s * .9); c.fillStyle = n === 'macleod' ? ORANGE : CREAM; for (let q = 0; q < 4; q++) c.fillRect(-s + q * s * .62, -s - 7 * SC, s * .3, 7 * SC); }
    else { c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 16 * SC, 0, 7); c.fill(); c.strokeStyle = '#06101f'; c.lineWidth = 4 * SC; c.stroke(); }
    c.restore();
    const right = n === 'calgary' || n === 'whoop' || (n === 'benton' && WIDE);
    M.text(c, RT_LAB[n] + (n === 'benton' ? ', Montana' : ''), P[0] + (right ? 30 : -30) * SC, P[1], { size: (WIDE ? 40 : 42) * SC, weight: 800, align: right ? 'left' : 'right', base: 'middle', color: '#fff', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, a) }); });
  // icons along the route
  const along = (u) => { const L = [['benton', 'whoop'], ['whoop', 'macleod'], ['macleod', 'calgary']], d = L.map(([a, b]) => Math.hypot(...[0, 1].map(i => X(RT[a])[i] - X(RT[b])[i]))), tot = d.reduce((x, y) => x + y, 0); let w = u * tot; for (let j = 0; j < 3; j++) { if (w <= d[j] || j === 2) { const f = Math.min(1, w / d[j]), A = X(RT[L[j][0]]), Bq = X(RT[L[j][1]]); return [M.lerp(A[0], Bq[0], f), M.lerp(A[1], Bq[1], f)]; } w -= d[j]; } };
  if (v.coachdot) { const u = still ? .8 : fr(t / Math.max(2.5, dur * .9)), P = along(u); coachIcon(c, P[0], P[1] - 26 * SC, .55 * SC); }
  const legPt = f => { const A = X(RT.macleod), Bq = X(RT.calgary); return [M.lerp(A[0], Bq[0], f), M.lerp(A[1], Bq[1], f)]; };
  if (v.stops) for (let j = 0; j < v.stops; j++) { const a = still ? 1 : M.seg(t, .4 + j * .3, .7 + j * .3, 'outBack'); if (a <= 0) continue; const P = legPt((j + 1) / (v.stops + 1)); c.save(); c.translate(P[0] + 34 * SC, P[1]); c.scale(Math.min(1.2, a) * SC, Math.min(1.2, a) * SC); c.fillStyle = CREAM; c.fillRect(-16, -14, 32, 22); c.beginPath(); c.moveTo(-20, -14); c.lineTo(0, -32); c.lineTo(20, -14); c.fill(); c.fillStyle = 'rgba(255,200,110,1)'; c.fillRect(-6, -6, 10, 10); c.restore(); }
  if (v.wheels) { let shown = 0; for (let j = 0; j < v.wheels; j++) { const a = still ? 1 : M.seg(t, .3 + j * .12, .5 + j * .12, 'outBack'); if (a <= 0) continue; shown++; const P = legPt(.02 + .96 * j / (v.wheels - 1)), off = (j % 2 ? 1 : -1) * 30 * SC; wheelIcon(c, P[0] + off, P[1], 13 * SC * Math.min(1.2, a)); }
    M.chip(c, `${shown} MARKERS`, WIDE ? W - 90 : W - 150, WIDE ? 220 : 1260, { align: 'right', size: (WIDE ? 44 : 52) * SC }); }
  M.source(c, 'Schematic · not to scale · positions approximate', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
function wheelIcon(c, x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#c8a46a'; c.lineWidth = Math.max(2, r * .22); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.lineWidth = Math.max(1.5, r * .12); for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke(); } c.fillStyle = '#c8a46a'; c.beginPath(); c.arc(0, 0, r * .22, 0, 7); c.fill(); c.restore(); }
function coachIcon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e0523f'; M.rr(c, -40, -40, 80, 40, 8); c.fill(); c.fillStyle = CREAM; c.fillRect(-28, -32, 22, 16); c.fillRect(6, -32, 22, 16); c.fillStyle = '#111'; [[-26, 4], [26, 4]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 13, 0, 7); c.fill(); }); c.restore(); }

// ---------- painted trail scenes ----------
function ox(c, x, y, s, ph, col, graze) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -34, 34, 16, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-10, -44, 18, 10, 0, 0, 7); c.fill();
  const hy = graze ? -14 : -40; c.beginPath(); c.moveTo(26, -42); c.lineTo(46, hy - 4); c.lineTo(52, hy + 8); c.lineTo(30, -26); c.closePath(); c.fill(); c.beginPath(); c.ellipse(52, hy + 4, 10, 8, 0, 0, 7); c.fill();
  c.lineWidth = 3; c.beginPath(); c.moveTo(48, hy - 2); c.quadraticCurveTo(58, hy - 14, 66, hy - 10); c.stroke(); c.beginPath(); c.moveTo(48, hy - 2); c.quadraticCurveTo(40, hy - 16, 32, hy - 14); c.stroke();
  const sw = Math.sin(ph) * 7; c.lineWidth = 7; [[-24, sw], [-14, -sw], [16, -sw], [24, sw]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -24); c.lineTo(lx + d * .5, -10); c.lineTo(lx + d, 2); c.stroke(); });
  c.lineWidth = 3; c.beginPath(); c.moveTo(-34, -38); c.quadraticCurveTo(-42, -26, -40, -12); c.stroke(); c.restore(); }
function freightWagon(c, x, y, s, ph, col, cover) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-60, -46, 120, 30);
  if (cover) { c.fillStyle = '#d9cdb0'; c.beginPath(); c.moveTo(-56, -46); c.bezierCurveTo(-56, -96, 56, -96, 56, -46); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,60,40,.5)'; c.lineWidth = 2; for (let q = -36; q <= 36; q += 24) { c.beginPath(); c.moveTo(q, -46); c.quadraticCurveTo(q * 1.05, -88, q, -84); c.stroke(); } }
  else { c.fillStyle = '#6b5032'; c.fillRect(-50, -66, 34, 20); c.fillRect(-12, -70, 40, 24); c.fillRect(30, -62, 24, 16); }
  c.fillStyle = '#2a2018'; c.fillRect(60, -24, 26, 4); [[-40, 22], [40, 22]].forEach(([wx, r]) => { c.save(); c.translate(wx, -8); c.rotate(ph); c.strokeStyle = '#2a2018'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); for (let q = 0; q < 6; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q) * r, Math.sin(q) * r); c.stroke(); } c.restore(); }); c.restore(); }
function bullTrain(c, x, y, s, t, ink, opts = {}) { // oxen team + three wagons in a row, moving left to right; x = front
  const walk = opts.halt ? 0 : t * 5; const unitW = 92 * s;
  for (let j = 0; j < 3; j++) freightWagon(c, x - (5 * unitW) - j * 140 * s, y, s, walk * .5 + j, '#4a3524', j === 0);
  for (let j = 0; j < 4; j++) { ox(c, x - j * unitW, y, s * .95, walk + j * 1.3, ink, opts.graze && j % 2 === 0); ox(c, x - j * unitW - 18 * s, y + 10 * s, s * .98, walk + j * 1.3 + 2, M.blend ? M.blend(ink, '#5a4632', .35) : '#3a2c1e', opts.graze && j % 2 === 1); }
  person(c, x - 1.5 * unitW, y + 26 * s, 1.15 * s, '#1a120c', 'fedora', walk * .6);
  if (!opts.halt) { const wx = x - 1.5 * unitW + 20 * s, wy = y - 70 * s; c.save(); c.strokeStyle = '#1a120c'; c.lineWidth = 2.5 * s; c.beginPath(); c.moveTo(wx, wy + 20 * s); c.quadraticCurveTo(wx + 60 * s, wy - 40 * s + Math.sin(t * 3) * 20 * s, wx + 110 * s, wy + Math.sin(t * 3 + 1) * 24 * s); c.stroke(); c.restore(); } }
function stagecoach(c, x, y, s, t, ink, dir = -1, halted = false) { const ph = halted ? 0 : t * 16;
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  c.fillStyle = '#7a1f1a'; M.rr(c, -70, -120, 140, 74, 12); c.fill(); c.fillStyle = '#5c1714'; c.fillRect(-76, -54, 152, 10); c.fillStyle = '#e8d9b0'; c.fillRect(-52, -108, 40, 30); c.fillRect(12, -108, 40, 30);
  c.fillStyle = '#3a2c1e'; c.fillRect(-60, -136, 120, 14); c.fillStyle = '#8a6a44'; c.fillRect(-48, -152, 40, 16); c.fillRect(-4, -150, 30, 14);
  c.fillStyle = '#c8a46a'; c.fillRect(-74, -82, 6, 6);
  [[-46, 30], [52, 34]].forEach(([wx, r]) => { c.save(); c.translate(wx, -14); c.rotate(-ph * .3); c.strokeStyle = '#1b130d'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); for (let q = 0; q < 8; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q * .785) * r, Math.sin(q * .785) * r); c.stroke(); } c.restore(); });
  c.fillStyle = '#1b130d'; c.fillRect(68, -136, 24, 40); c.beginPath(); c.arc(80, -146, 10, 0, 7); c.fill(); c.fillRect(68, -160, 24, 5);
  c.strokeStyle = '#1b130d'; c.lineWidth = 3; c.beginPath(); c.moveTo(90, -110); c.lineTo(200, -64); c.stroke();
  c.restore();
  for (let j = 0; j < 2; j++) for (let q = 0; q < 2; q++) horse(c, x + dir * (110 + j * 90 + q * 14) * s, y + (q * 10 - 6) * s, 1.05 * s, ph + j + q * 1.7, ink, dir);
  if (!halted) M.weather && c.save(); if (!halted) { const r = M.rng(3); for (let k = 0; k < 18; k++) { const u = fr(t * 1.4 + r()), px = x - dir * (90 + u * 220) * s, py = y - (6 + u * 50 + r() * 20) * s; c.fillStyle = `rgba(200,180,140,${.35 * (1 - u)})`; c.beginPath(); c.arc(px, py, (8 + u * 26) * s, 0, 7); c.fill(); } c.restore(); } }
function fortDraw(c, x, gy, k, t) { c.save(); c.fillStyle = '#5a4026';
  for (let j = 0; j < 30; j++) { const xx = x - 300 * k + j * 20 * k, h = (110 + (j % 3) * 6) * k; c.fillRect(xx, gy - h, 16 * k, h); c.beginPath(); c.moveTo(xx, gy - h); c.lineTo(xx + 8 * k, gy - h - 14 * k); c.lineTo(xx + 16 * k, gy - h); c.fill(); }
  c.fillStyle = '#6b4c2e'; c.fillRect(x + 220 * k, gy - 170 * k, 90 * k, 170 * k); c.fillStyle = '#4a3220'; c.beginPath(); c.moveTo(x + 210 * k, gy - 170 * k); c.lineTo(x + 265 * k, gy - 214 * k); c.lineTo(x + 320 * k, gy - 170 * k); c.fill();
  c.fillStyle = '#3a2c1e'; c.fillRect(x - 40 * k, gy - 70 * k, 60 * k, 70 * k);
  c.fillStyle = '#3a2c1e'; c.fillRect(x - 160 * k, gy - 260 * k, 5 * k, 150 * k); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(x - 155 * k, gy - 260 * k); for (let q = 0; q <= 6; q++) c.lineTo(x - 155 * k + q * 12 * k, gy - 260 * k + Math.sin(t * 5 + q) * 5 * k); for (let q = 6; q >= 0; q--) c.lineTo(x - 155 * k + q * 12 * k, gy - 222 * k + Math.sin(t * 5 + q) * 5 * k); c.fill();
  for (let q = 0; q < 6; q++) { const u = fr(t * .3 + q / 6); c.fillStyle = `rgba(210,210,210,${.35 * (1 - u)})`; c.beginPath(); c.arc(x + 265 * k + u * 60 * k, gy - 230 * k - u * 120 * k, (10 + u * 26) * k, 0, 7); c.fill(); }
  c.restore(); }
function steamboat(c, x, y, k, t) { c.save(); c.translate(x, y); c.scale(k, k); const bob = Math.sin(t * 1.5) * 3;
  c.translate(0, bob); c.fillStyle = '#e9e2d0'; c.beginPath(); c.moveTo(-300, -10); c.lineTo(280, -10); c.lineTo(320, -40); c.lineTo(-300, -40); c.closePath(); c.fill(); c.fillStyle = '#2a2420'; c.fillRect(-300, -12, 600, 10);
  c.fillStyle = '#f3ead7'; c.fillRect(-220, -110, 380, 70); c.fillStyle = '#7a1f1a'; c.fillRect(-230, -116, 400, 8); c.fillStyle = '#f3ead7'; c.fillRect(-120, -160, 170, 44); c.fillStyle = '#7a1f1a'; c.fillRect(-126, -166, 182, 7);
  c.fillStyle = 'rgba(60,50,40,.8)'; for (let q = 0; q < 10; q++) c.fillRect(-205 + q * 36, -96, 18, 30);
  c.fillStyle = '#1b1612'; c.fillRect(-70, -300, 22, 140); c.fillRect(-20, -300, 22, 140); c.fillRect(-76, -306, 34, 10); c.fillRect(-26, -306, 34, 10);
  c.save(); c.translate(-330, -50); c.rotate(-t * 1.6); c.strokeStyle = '#7a1f1a'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.stroke(); for (let q = 0; q < 10; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q * .628) * 56, Math.sin(q * .628) * 56); c.stroke(); } c.restore();
  for (let q = 0; q < 10; q++) { const u = fr(t * .4 + q / 10); c.fillStyle = `rgba(70,70,70,${.5 * (1 - u)})`; c.beginPath(); c.arc(-48 + u * 140, -320 - u * 180, 18 + u * 50, 0, 7); c.fill(); }
  c.restore(); }
function streetSign(c, x, y, k, names, t, dur, modern) { const n = names.length, per = Math.max(1.2, dur / n), idx = THUMB ? n - 1 : Math.min(n - 1, Math.floor(Math.max(0, t - .4) / per)), within = THUMB ? 1 : (t - .4) - idx * per;
  const flip = idx > 0 ? M.seg(within, 0, .45, 'outBack') : 1, sy = Math.max(.04, Math.abs(Math.cos((1 - Math.min(1, flip)) * Math.PI / 2)));
  c.save(); c.fillStyle = modern ? '#7d8590' : '#5a4026'; c.fillRect(x - 8 * k, y, 16 * k, 520 * k);
  c.translate(x, y); c.scale(1, sy); const txt = names[idx]; c.font = M.font(64 * k, 800); const tw = Math.min(W * .86, c.measureText(txt).width + 90 * k), th = 120 * k;
  M.rr(c, -tw / 2, -th / 2, tw, th, modern ? 12 * k : 4 * k); c.fillStyle = modern ? '#0f6a3c' : '#c9a66b'; c.fill(); c.strokeStyle = modern ? '#fff' : '#3a2c1e'; c.lineWidth = 5 * k; c.stroke();
  M.text(c, txt, 0, 2 * k, { size: 64 * k, weight: 800, align: 'center', base: 'middle', color: modern ? '#fff' : '#2a1d12', shadow: false, maxW: tw - 40 * k }); c.restore(); }
function skylineFar(c, gy, k, tod) { const r = M.rng(55); c.fillStyle = tod === 'dusk' || tod === 'night' ? 'rgba(20,24,34,.9)' : 'rgba(120,135,155,.85)'; let x = W * .55; while (x < W * .98) { const w = (30 + r() * 50) * k, h = (80 + r() * 260) * k; c.fillRect(x, gy - h, w, h); if (tod === 'dusk' || tod === 'night') { c.fillStyle = 'rgba(255,214,140,.7)'; for (let q = 0; q < 8; q++) c.fillRect(x + r() * w * .8, gy - r() * h, 3 * k, 4 * k); c.fillStyle = 'rgba(20,24,34,.9)'; } x += w + 6 * k; } }
function trailScene(c, t, v, dur, i) {
  if (v.modern) { stripScene(c, t, { tod: v.tod || 'day', lanes: 2, era: 'today', quiet: true }, dur, i); }
  else landscape(c, t, { tod: v.tod || 'day', snow: v.snow }, dur, i);
  const hz = H * (WIDE ? .56 : .5), gy = hz + H * .16, k = (WIDE ? 1.15 : 1.0) * SC, tod = v.tod || 'day';
  const ink = tod === 'night' ? '#05070b' : tod === 'storm' ? '#2a2c30' : tod === 'dusk' ? '#140e0a' : '#22190f';
  const fadeR = v.fade ? 1 - M.seg(t, .5, dur, 'inOutSine') * .85 : 1;
  const vx = W * (WIDE ? .58 : .55), vy = hz + H * .1;
  if (!v.modern) { // wagon ruts curving to the horizon
    c.save(); c.globalAlpha = fadeR; c.strokeStyle = tod === 'storm' ? 'rgba(120,110,100,.6)' : 'rgba(90,64,36,.75)'; c.lineCap = 'round';
    [-1, 1].forEach(sd => { c.lineWidth = 14 * k; c.beginPath(); c.moveTo(W * .42 + sd * 150 * k, H + 20); c.bezierCurveTo(W * .5 + sd * 90 * k, H * .86, vx - 60 * k + sd * 26 * k, vy + 40 * k, vx + sd * 6 * k, vy); c.stroke(); });
    c.restore();
    if (v.fade) { const r = M.rng(8); c.strokeStyle = 'rgba(150,160,80,.9)'; c.lineWidth = 2.4 * SC; const gg = M.seg(t, .5, dur); for (let q = 0; q < 260 * gg; q++) { const u = r(), x = M.lerp(W * .38, vx, u) + (r() - .5) * 300 * k * (1 - u), y = M.lerp(H, vy, u); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y - (10 + 20 * r()) * (1 - u * .8) * k); c.stroke(); } }
  }
  if (v.oldtrail) { const pu = .55 + .45 * Math.sin(t * 2.2), ap = THUMB ? 1 : M.seg(t, .3, 2.2); c.save(); c.globalAlpha = ap; c.setLineDash([10 * k, 14 * k]); c.lineCap = 'round';
    [[`rgba(255,226,160,${.25 * pu})`, 30 * k], [`rgba(255,236,190,${.85 * pu})`, 5 * k]].forEach(([col, lw]) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(-40, gy + H * .2); c.bezierCurveTo(W * .25, gy + H * .12, W * .4, H * .95, W * .5, H + 30); c.stroke(); c.beginPath(); c.moveTo(W * .5, H + 30); c.bezierCurveTo(W * .56, gy + H * .14, vx - 20 * k, vy + 26 * k, vx, vy); c.lineTo(W + 40, vy - 10 * k); c.stroke(); }); c.restore(); }
  const by = WIDE ? gy + H * .07 : H * .645;
  if (v.river) { c.fillStyle = tod === 'dawn' ? '#7a8fb0' : '#5f8fb8'; c.beginPath(); c.moveTo(0, gy + 6 * k); c.bezierCurveTo(W * .3, gy - 8 * k, W * .6, gy + 26 * k, W, gy + 4 * k); c.lineTo(W, gy + 44 * k); c.bezierCurveTo(W * .6, gy + 60 * k, W * .3, gy + 30 * k, 0, gy + 46 * k); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; for (let q = 0; q < 14; q++) c.fillRect(fr(q * .13 + t * .02) * W, gy + 18 * k + (q % 3) * 8 * k, 40 * k, 2 * k); }
  if (v.fort) fortDraw(c, W * (WIDE ? .62 : .6), gy + 2 * k, (WIDE ? .95 : .75) * k, t);
  if (v.cabin) { const cx = W * (WIDE ? .64 : .62); cabin(c, cx, by, 1.5 * k, '#4a3220', tod === 'dusk' || tod === 'dawn'); for (let q = 0; q < 6; q++) { const u = fr(t * .3 + q / 6); c.fillStyle = `rgba(210,210,210,${.3 * (1 - u)})`; c.beginPath(); c.arc(cx + 54 * k + u * 40 * k, by - 150 * k - u * 90 * k, (8 + u * 20) * k, 0, 7); c.fill(); } }
  if (v.stop) { const sx = W * (WIDE ? .66 : .66); cabin(c, sx, by + 10 * k, 2.1 * k, '#4a3220', true); cabin(c, sx - 230 * k, by + 4 * k, 1.3 * k, '#3a2818', true);
    if (v.mail) { c.save(); c.translate(sx, by - 210 * k); M.rr(c, -150 * k, -34 * k, 300 * k, 68 * k, 6); c.fillStyle = '#efe4c8'; c.fill(); c.strokeStyle = '#3a2c1e'; c.lineWidth = 4 * k; c.stroke(); M.text(c, 'POST OFFICE', 0, 0, { size: 38 * k, weight: 900, align: 'center', base: 'middle', color: '#3a2c1e', shadow: false }); c.restore(); c.fillStyle = '#b9a27a'; for (let q = 0; q < 3; q++) { c.beginPath(); c.ellipse(sx - 80 * k + q * 40 * k, by + 4 * k, 18 * k, 26 * k, 0, 0, 7); c.fill(); } } }
  if (v.steam) { c.fillStyle = '#4f7fa8'; c.fillRect(0, gy - 10 * k, W, H * .2); c.fillStyle = 'rgba(255,255,255,.2)'; for (let q = 0; q < 24; q++) c.fillRect(fr(q * .17 + t * .03) * W, gy + (q % 5) * 18 * k, 60 * k, 2 * k);
    const bk = WIDE ? 1.15 * k : .95 * k; steamboat(c, W * (WIDE ? .52 : .58), WIDE ? gy + H * .1 : H * .6, bk, t); c.fillStyle = GROUND[tod] ? GROUND[tod][2] : '#c2b45e'; c.fillRect(0, gy + H * .14, W, H); c.fillStyle = '#6b5032'; for (let q = 0; q < 7; q++) c.fillRect(W * .12 + q * 70 * k, gy + H * .16 - (q % 2) * 40 * k, 60 * k, 40 * k); }
  if (v.rail) { const ry = gy + H * .03; c.fillStyle = '#3a2c1e'; c.fillRect(0, ry, W, 6 * k); for (let q = 0; q < 60; q++) c.fillRect(q * W / 60, ry - 2 * k, 6 * k, 12 * k); const tx = W * 1.1 - fr(t / Math.max(4, dur * 1.1)) * W * 2.2; train(c, tx, ry, .95 * k, t, ink); }
  if (v.marker) { const mx = W * (WIDE ? .66 : .62), my = by + 40 * k; if (v.bridge) { skylineFar(c, hz + H * .02, k, tod); c.strokeStyle = '#8a8f98'; c.lineWidth = 10 * k; c.beginPath(); c.moveTo(W * .05, gy + 8 * k); for (let q = 0; q <= 3; q++) c.quadraticCurveTo(W * (.12 + q * .12), gy - 50 * k, W * (.17 + q * .12), gy + 8 * k); c.stroke(); }
    c.fillStyle = '#8b8378'; M.rr(c, mx - 90 * k, my - 60 * k, 180 * k, 60 * k, 8 * k); c.fill(); c.fillStyle = '#6f685f'; c.fillRect(mx - 90 * k, my - 14 * k, 180 * k, 14 * k); wheelIcon(c, mx, my - 160 * k, 100 * k); }
  if (v.signs) streetSign(c, W * (WIDE ? .5 : .5), H * (WIDE ? .42 : .5), (WIDE ? 1.0 : 1.05) * SC, v.signs, t, dur, !!v.modern);
  // moving vehicles
  if (v.oxen) { const s = (WIDE ? 1.5 : 1.75) * k; if (v.last) { const u = THUMB ? .4 : M.seg(t, 0, dur, 'linear'); c.save(); c.globalAlpha = 1 - M.seg(t, dur * .55, dur); bullTrain(c, M.lerp(W * .55, W * .95, u), by + 30 * k - u * 40 * k, s * (1 - u * .45), t, ink); c.restore(); }
    else { const x = v.grass ? W * .78 : ((W * .35 + t * 26 * SC) % (W * 1.9)); bullTrain(c, x, by + 10 * k, s, t, ink, { halt: !!v.grass, graze: !!v.grass }); if (!v.grass) bullTrain(c, x - W * 1.15, by + 4 * k, s * .9, t + 1, ink); }
    if (v.grass) { const r = M.rng(4); c.strokeStyle = 'rgba(120,140,60,.95)'; c.lineWidth = 3 * SC; for (let q = 0; q < 220; q++) { const x = r() * W, y = by + 20 * k + r() * (H - by); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(t * 2 + q) * 4, y - (20 + 30 * r()) * k); c.stroke(); } } }
  if (v.coach) { const s = (WIDE ? 1.4 : 1.6) * k; if (v.halted) stagecoach(c, W * (WIDE ? .36 : .3), by + 10 * k, s, t, ink, -1, true); else { const x = W * 1.3 - fr(t / Math.max(3.5, dur)) * W * 1.75; stagecoach(c, x, by + 14 * k, s, t, ink, -1, false); } }
  if (v.snow) M.weather(c, 'snow', t, W, H, { count: 500, wind: 180, speed: 1.4 });
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? H - 50 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
  if (v.src) srcLine(c, v.src);
}

// ---------- the road: Macleod Trail in perspective ----------
function car(c, x, y, s, col, lit, era) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; M.rr(c, -46, -30, 92, 26, 6); c.fill(); M.rr(c, era === '1950' ? -30 : -26, -48, era === '1950' ? 52 : 50, 20, 8); c.fill(); c.fillStyle = 'rgba(180,210,235,.7)'; c.fillRect(-22, -44, 40, 12); c.fillStyle = '#111'; c.beginPath(); c.arc(-26, -4, 9, 0, 7); c.arc(26, -4, 9, 0, 7); c.fill(); if (lit) { c.fillStyle = 'rgba(255,240,190,.95)'; c.fillRect(40, -24, 6, 6); } c.restore(); }
function stripScene(c, t, v, dur, i) {
  const tod = v.tod || 'day', era = v.era || 'today', hz = H * (WIDE ? .5 : .46), k = (WIDE ? 1.1 : 1.0) * SC;
  skyFill(c, tod, hz + 40);
  const mt = { day: ['#7f93ad', '#f4f7fa'], dusk: ['#3d3550', '#c9a7a0'], night: ['#121a28', '#55657d'] }[tod] || ['#7f93ad', '#fff'];
  if (tod === 'night') { const r = M.rng(5); for (let q = 0; q < 120; q++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * r()})`; c.fillRect(r() * W, r() * hz * .8, 2, 2); } }
  drawRidge(c, R1, hz, H * (WIDE ? .14 : .1), -t * 4, mt[0], mt[1]);
  const G = GROUND[tod] || GROUND.day; c.fillStyle = era === 'today' ? (tod === 'day' ? '#8a8f74' : '#2a2c2a') : G[1]; c.fillRect(0, hz, W, H - hz);
  const vx = W * .5, vy = hz; const roadW = (v.lanes || 4) * (WIDE ? 150 : 120) * SC;
  // roadside buildings (parallax, moving toward viewer)
  const r = M.rng(19); const lit = tod !== 'day';
  if (!v.drivein && !v.mall) for (let q = 0; q < 16; q++) { const side = q % 2 ? 1 : -1, z = fr(q / 16 + t * .06), sc2 = .15 + z * z * 1.6, x = vx + side * (roadW * .5 * sc2 + 80 * k * sc2 + (r() * 90) * k * sc2), y = vy + (H - vy) * z * z * .9; const bw = (160 + r() * 140) * k * sc2, bh = (era === 'today' ? 110 + r() * 160 : 70 + r() * 60) * k * sc2;
    c.fillStyle = era === 'today' ? ['#b7a891', '#9aa3ad', '#c7b9a1', '#8d8577'][q % 4] : ['#c9b48a', '#a89272', '#d8c7a0'][q % 3]; const bx = side > 0 ? x : x - bw; c.fillRect(bx, y - bh, bw, bh);
    if (lit) { c.fillStyle = 'rgba(255,210,130,.8)'; c.fillRect(bx + bw * .1, y - bh * .5, bw * .8, bh * .2); }
    const signCol = ['#e0523f', '#2f7bbf', '#f2b632', '#3aa06a'][q % 4]; c.fillStyle = signCol; if (era === '1950' && q % 3 === 0) { c.fillRect(bx + bw * .4, y - bh - 90 * k * sc2, 8 * k * sc2, 90 * k * sc2); M.rr(c, bx + bw * .2, y - bh - 130 * k * sc2, bw * .6, 46 * k * sc2, 6 * sc2); c.fill(); if (lit) { c.fillStyle = 'rgba(255,240,200,.85)'; c.fillRect(bx + bw * .26, y - bh - 112 * k * sc2, bw * .48, 8 * k * sc2); } }
    else c.fillRect(bx + bw * .15, y - bh - 18 * k * sc2, bw * .7, 14 * k * sc2); }
  if (v.drivein) { const sx = WIDE ? W * .72 : W * .66, sy = hz - 10 * k; c.fillStyle = '#3a3a3a'; c.fillRect(sx - 220 * k, sy - 20 * k, 12 * k, 200 * k); c.fillRect(sx + 208 * k, sy - 20 * k, 12 * k, 200 * k); const glow = .85 + .15 * Math.sin(t * 9); c.fillStyle = `rgba(235,240,250,${glow})`; c.fillRect(sx - 240 * k, sy - 230 * k, 480 * k, 220 * k); c.fillStyle = `rgba(200,215,240,${.12 * glow})`; c.beginPath(); c.moveTo(sx - 240 * k, sy - 10 * k); c.lineTo(sx + 240 * k, sy - 10 * k); c.lineTo(sx + 500 * k, H); c.lineTo(sx - 500 * k, H); c.fill();
    for (let row = 0; row < 4; row++) for (let q = 0; q < 7; q++) car(c, sx - 330 * k + q * 110 * k + row * 20 * k, hz + 80 * k + row * 70 * k, (.7 + row * .15) * k, ['#7a1f1a', '#2f5d8a', '#d8cdb4', '#3a5a3a'][(q + row) % 4], false, '1950'); }
  if (v.mall) { const mx = WIDE ? W * .7 : W * .62, my = hz + 40 * k; c.fillStyle = '#d8d2c2'; c.fillRect(mx - 420 * k, my - 110 * k, 840 * k, 110 * k); c.fillStyle = '#b9b2a2'; c.fillRect(mx - 430 * k, my - 124 * k, 860 * k, 16 * k); c.fillStyle = 'rgba(80,110,140,.8)'; for (let q = 0; q < 12; q++) c.fillRect(mx - 400 * k + q * 68 * k, my - 80 * k, 44 * k, 56 * k);
    c.fillStyle = '#5e6266'; c.fillRect(0, my + 6 * k, W, 120 * k); for (let row = 0; row < 3; row++) for (let q = 0; q < 12; q++) car(c, 60 * k + q * 150 * k + row * 30 * k, my + 40 * k + row * 34 * k, .5 * k, ['#7a1f1a', '#2f5d8a', '#d8cdb4', '#3a5a3a', '#c9a66b'][(q + row) % 5], false, '1960'); }
  // road surface
  c.fillStyle = era === 'today' ? '#3b3d40' : '#55524c'; c.beginPath(); c.moveTo(vx - 10 * k, vy); c.lineTo(vx + 10 * k, vy); c.lineTo(vx + roadW * 1.25, H); c.lineTo(vx - roadW * 1.25, H); c.closePath(); c.fill();
  const lanes = v.lanes || 4; c.strokeStyle = 'rgba(255,255,255,.85)';
  for (let q = 1; q < lanes; q++) { const f = q / lanes - .5, yel = era !== 'today' && q === lanes / 2; c.strokeStyle = yel || (era === 'today' && q === lanes / 2) ? 'rgba(242,190,60,.95)' : 'rgba(255,255,255,.8)';
    for (let d = 0; d < 14; d++) { const z0 = fr(d / 14 + t * .35), z1 = z0 + .03; if (z1 > 1) continue; const y0 = vy + (H - vy) * z0 * z0, y1 = vy + (H - vy) * z1 * z1, x0 = vx + f * 2 * roadW * 1.25 * z0 * z0, x1 = vx + f * 2 * roadW * 1.25 * z1 * z1; c.lineWidth = Math.max(1, 8 * k * z0 * z0); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } }
  // traffic
  if (!v.quiet) for (let q = 0; q < (lanes >= 6 ? 14 : 7); q++) { const lane = q % lanes, f = (lane + .5) / lanes - .5, dirIn = f < 0, z = fr(q * .137 + t * (dirIn ? .08 : -.05) + 10), zz = z * z, x = vx + f * 2 * roadW * 1.25 * zz, y = vy + (H - vy) * zz; car(c, x, y, Math.max(.05, 1.7 * zz) * k, ['#c0392b', '#e8e8e8', '#2f5d8a', '#222', '#9aa3ad', '#d4a21c'][q % 6], lit, era); }
  if (era === 'today') for (let q = 0; q < 10; q++) { const z = fr(q / 10 + t * .35), zz = z * z, side = q % 2 ? 1 : -1, x = vx + side * (roadW * 1.32 * zz + 6), y = vy + (H - vy) * zz; c.fillStyle = '#6b7079'; c.fillRect(x - 2 * k * zz, y - 260 * k * zz, Math.max(1, 5 * k * zz), 260 * k * zz); if (lit) { c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.arc(x, y - 260 * k * zz, Math.max(1, 9 * k * zz), 0, 7); c.fill(); } }
  if (tod === 'dusk' || tod === 'night') { c.fillStyle = tod === 'night' ? 'rgba(4,8,18,.25)' : 'rgba(40,20,40,.12)'; c.fillRect(0, 0, W, H); }
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}

// ---------- diverging diamond interchange (schematic, top-down) ----------
function ddiScene(c, t, v, dur, hook) {
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1d2a22'); bg.addColorStop(1, '#14201a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  const cx = WIDE ? W * .5 : CX, cy = WIDE ? H * .56 : H * .56, u = (WIDE ? 1.0 : .95) * SC, rot = hook ? 0 : 0;
  const draw = THUMB || v.cross || hook ? 1 : M.seg(t, .2, 2.2, 'inOutCubic');
  c.save(); c.translate(cx, cy); const zoom = 1 + .05 * M.seg(t, 0, dur, 'linear') + (hook ? .12 * (1 - M.seg(t, 0, 2, 'outCubic')) : 0); c.scale(zoom, zoom);
  const Lh = (WIDE ? 860 : 560) * u, Lv = (WIDE ? 520 : 880) * u, d = 34 * u, cxo = (WIDE ? 220 : 170) * u, e = (WIDE ? 90 : 70) * u;
  // Macleod Trail (vertical, below the bridge)
  c.fillStyle = '#3b3d40'; c.fillRect(-120 * u, -Lv, 240 * u, 2 * Lv); c.strokeStyle = 'rgba(242,190,60,.9)'; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(-6 * u, -Lv); c.lineTo(-6 * u, Lv); c.moveTo(6 * u, -Lv); c.lineTo(6 * u, Lv); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.setLineDash([18 * u, 18 * u]); c.lineWidth = 3 * u; [-60, 60].forEach(xx => { c.beginPath(); c.moveTo(xx * u, -Lv); c.lineTo(xx * u, Lv); c.stroke(); }); c.setLineDash([]);
  // ramps (diamond)
  const ramp = (sx, sy, ex, ey, p) => { c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, sy, M.lerp(sx, ex, p), M.lerp(sy, ey, p)); c.stroke(); };
  c.strokeStyle = '#4a4c50'; c.lineWidth = 36 * u; c.lineCap = 'round'; [[-cxo - 30 * u, -d * 1.6, -110 * u, -Lv * .75], [-cxo - 30 * u, d * 1.6, -110 * u, Lv * .75], [cxo + 30 * u, -d * 1.6, 110 * u, -Lv * .75], [cxo + 30 * u, d * 1.6, 110 * u, Lv * .75]].forEach(([a, b, ex, ey]) => ramp(a, b, ex, ey, draw));
  // 162 Avenue (horizontal, on the bridge) with the crossovers
  c.fillStyle = '#55585c'; c.fillRect(-Lh, -d * 2.2, 2 * Lh * draw, d * 4.4); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-150 * u, d * 2.2, 300 * u, 16 * u); c.strokeStyle = '#c9c9c9'; c.lineWidth = 3 * u; c.strokeRect(-150 * u, -d * 2.2, 300 * u, d * 4.4);
  const EB = [[-Lh, d], [-cxo - e, d], [-cxo + e, -d], [cxo - e, -d], [cxo + e, d], [Lh, d]], WB = EB.map(([x, y]) => [-x, -y]);
  const pathLen = P => { let s = 0; for (let j = 1; j < P.length; j++) s += Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); return s; };
  const at = (P, f) => { let w = f * pathLen(P); for (let j = 1; j < P.length; j++) { const L = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); if (w <= L) return [M.lerp(P[j - 1][0], P[j][0], w / L), M.lerp(P[j - 1][1], P[j][1], w / L), Math.atan2(P[j][1] - P[j - 1][1], P[j][0] - P[j - 1][0])]; w -= L; } const n = P.length - 1; return [P[n][0], P[n][1], 0]; };
  const strokeP = (P, col, lw, frac) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); const N = 80; for (let q = 0; q <= N * frac; q++) { const p = at(P, q / N); q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); };
  const hl = v.cross || hook ? .7 + .3 * Math.sin(t * 4) : 1;
  strokeP(EB, `rgba(242,182,50,${.9 * hl})`, 8 * u, draw); strokeP(WB, `rgba(120,190,255,${.9 * hl})`, 8 * u, draw);
  // traffic
  if (draw > .95) { for (let q = 0; q < 7; q++) { [[EB, '#f2b632', 0], [WB, '#78beff', .5]].forEach(([P, col, off]) => { const p = at(P, fr(q / 7 + t * .09 + off)); c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.fillStyle = col; M.rr(c, -18 * u, -10 * u, 36 * u, 20 * u, 5 * u); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(6 * u, -7 * u, 8 * u, 14 * u); c.restore(); }); } }
  if (v.turn) { const f = fr(t / 2.8), A0 = [cxo - e, -d], C0 = [cxo + 120 * u, -d * 2], E0 = [110 * u, -Lv * .6]; let p;
    if (f < .55) { const EBh = EB.slice(0, 4).concat([A0]); p = at(EBh, f / .55); } else { const w = (f - .55) / .45, bx = (1 - w) ** 2 * A0[0] + 2 * (1 - w) * w * C0[0] + w * w * E0[0], byy = (1 - w) ** 2 * A0[1] + 2 * (1 - w) * w * C0[1] + w * w * E0[1], dx = 2 * (1 - w) * (C0[0] - A0[0]) + 2 * w * (E0[0] - C0[0]), dy = 2 * (1 - w) * (C0[1] - A0[1]) + 2 * w * (E0[1] - C0[1]); p = [bx, byy, Math.atan2(dy, dx)]; }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4 * u; c.setLineDash([10 * u, 8 * u]); c.beginPath(); c.moveTo(A0[0], A0[1]); c.quadraticCurveTo(C0[0], C0[1], E0[0], E0[1]); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.fillStyle = '#ffffff'; M.rr(c, -22 * u, -12 * u, 44 * u, 24 * u, 6 * u); c.fill(); c.restore(); }
  c.restore();
  // labels (screen space)
  const lab = (s, x, y, o = {}) => M.text(c, s, x, y, Object.assign({ size: (WIDE ? 32 : 36) * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' }, o));
  lab('MACLEOD TRAIL', cx + (WIDE ? 190 : 170) * SC, cy + (WIDE ? 300 : 330) * SC, { color: GOLD, align: 'left' });
  lab('162 AVENUE', cx - (WIDE ? 640 : 330) * SC, cy - (WIDE ? 95 : 110) * SC);
  if (v.cross || hook) { const a = THUMB ? 1 : M.seg(t, .6, 1); lab('← LEFT SIDE →', cx, cy - (WIDE ? 120 : 150) * SC, { color: ORANGE, size: (WIDE ? 36 : 44) * SC, alpha: a }); }
  M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}

// ---------- overrides of shared scene pieces for this episode ----------
function chapterCard(c, t, v, dur, i) {
  trailScene(c, t, { tod: 'dawn' }, dur, i); c.fillStyle = 'rgba(6,14,28,.42)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .2, .8, 'outCubic'), y = WIDE ? H * .16 : 420; c.save(); c.globalAlpha = a;
  M.text(c, 'CALGARY INSIGHT ORIGINS', CX, y, { size: (WIDE ? 40 : 46) * SC, weight: 700, align: 'center', color: ORANGE, tracking: .14 });
  M.text(c, 'Macleod Trail', CX, y + 70 * SC, { size: (WIDE ? 130 : 120) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1600 : 860 });
  M.chip(c, `PART 1 OF 4 · ${CH_TITLES[1].toUpperCase()}`, CX, y + (WIDE ? 330 : 420) * SC, { align: 'center', size: (WIDE ? 36 : 40) * SC }); c.restore();
}
function macBg(c, t, bg, dur, i) {
  if (bg === 'oxen') trailScene(c, t, { tod: 'dusk', oxen: true }, dur, i);
  else if (bg === 'coach') trailScene(c, t, { tod: 'day', coach: true }, dur, i);
  else if (bg === 'cabin') trailScene(c, t, { tod: 'day', cabin: true, rail: true }, dur, i);
  else if (bg === 'marker') trailScene(c, t, { tod: 'dusk', marker: true }, dur, i);
  else if (bg === 'fort') trailScene(c, t, { tod: 'dawn', fort: true, river: true }, dur, i);
  else if (bg === 'stop') trailScene(c, t, { tod: 'dusk', stop: true }, dur, i);
  else if (bg === 'homestead') trailScene(c, t, { tod: 'dawn', cabin: true }, dur, i);
  else if (bg === 'ddi') ddiScene(c, t, { cross: true }, dur);
  else trailScene(c, t, { tod: 'dusk' }, dur, i);
}
function qBackground(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); }
function fullFilmScene(c, t, v, dur, i) {
  trailScene(c, t, { tod: 'dusk', oxen: true }, dur, i); c.fillStyle = 'rgba(6,14,28,.7)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .1, .5, 'outCubic'); c.save(); c.globalAlpha = a; const y = WIDE ? H * .3 : 520;
  M.chip(c, `PART ${PART} OF 4 · ${CH_TITLES[PART].toUpperCase()}`, CX, y - 80 * SC, { align: 'center', size: (WIDE ? 36 : 48) * SC });
  M.text(c, '▶ The full film', CX, y + 20 * SC, { size: (WIDE ? 110 : 116) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1500 : 860 });
  M.text(c, 'on our YouTube channel', CX, y + (WIDE ? 160 : 170) * SC, { size: (WIDE ? 56 : 60) * SC, weight: 700, align: 'center', color: GOLD, maxW: WIDE ? 1500 : 860 });
  if (PART < 4) M.text(c, `Next: Part ${PART + 1} · ${CH_TITLES[PART + 1]}`, CX, y + (WIDE ? 260 : 290) * SC, { size: (WIDE ? 44 : 50) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: WIDE ? 1500 : 860 });
  c.restore();
}
function macStats(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H); stats(c, t, v, dur); srcLine(c, v.src); }
function macName(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); nameScene(c, t, Object.assign({}, v, { bg: 'none-drawn' }), dur, i); if (v.src) srcLine(c, v.src); }
function macDoc(c, t, v, dur, i) { trailScene(c, t * .2, { tod: 'dusk', coach: v.title.indexOf('Register') >= 0, halted: true, stop: v.title.indexOf('Register') >= 0, rail: v.title.indexOf('Gazette') >= 0 }, dur, i); c.fillStyle = 'rgba(6,14,28,.62)'; c.fillRect(0, 0, W, H); docCard(c, t, v); }
function macHookBg(c, t, v, dur, i) {
  if (v.bg === 'coach') { landscape(c, t, { tod: 'day' }, dur, i); const k = (WIDE ? 1.15 : 1.0) * SC, hz = H * (WIDE ? .56 : .5), by = hz + H * .16 + H * (WIDE ? .07 : .05); const u = THUMB ? .5 : M.seg(t, 0, dur, 'linear'); stagecoach(c, M.lerp(W * .78, W * .5, u), by + 60 * k + u * 60 * k, (1.0 + .5 * u) * k, t, '#22190f', -1, false); M.weather(c, 'dust', t, W, H, { count: 120 }); }
  else if (v.bg === 'sign') { stripScene(c, t, { tod: 'day', lanes: 2, era: 'today', quiet: true }, dur, i); streetSign(c, W * .5, H * (WIDE ? .52 : .6), (WIDE ? 1.05 : 1.1) * SC, ['MACLEOD TRAIL', 'ORR STREET', 'SPILLER ROAD'], THUMB ? 9 : t * 1.4 + .3, 3.2, true); }
  else if (v.bg === 'ddi') ddiScene(c, t, { cross: true }, dur, true);
}

const startOf = idx => sc[idx].sceneStart;
const chStarts = {}; LINES.forEach((l, k) => { if (chStarts[l.ch] == null) chStarts[l.ch] = startOf(k); });
const ENDSTART = HAS_END ? sc[NL - 1].sceneStart : 1e9;
const QSTART = PART ? sc[NL - 1].sceneStart : 1e9;

if (THUMB) {
  const ch = PART || 1, hk = EP.lines[EP.partLines[ch][0]];
  const fh = EP.lines[0].v; const tv = THUMB === 'wide' ? Object.assign({}, fh, { hook: EP.thumbText.film, hi: EP.thumbHi.film, chip: null }) : Object.assign({}, hk.v, { hook: EP.thumbText[ch], hi: EP.thumbHi[ch], chip: null });
  window.FILM = M.film({ W, H, identity: 'storyteller', finish: true, scenes: [{ dur: 1, draw: (c, t) => { hookScene(c, 2.4, tv, 6, 0); if (THUMB === 'wide') { /* a 1912 street behind the stake */ } } }],
    overlay: (c) => { thumbBrand(c); M.chip(c, THUMB === 'wide' ? 'CALGARY INSIGHT ORIGINS' : `PART ${ch} OF 4 · CALGARY INSIGHT ORIGINS`, WIDE ? W - 40 : CX, WIDE ? H - 70 : 1400, { align: WIDE ? 'right' : 'center', size: WIDE ? 30 : 48 }); } });
} else {
  window.FILM = M.film({ W, H, identity: 'storyteller', scenes,
    overlay: (c, t) => {
      if (t < ENDSTART && t < QSTART) {
        const sinceCh = Math.min(...Object.values(chStarts).filter(x => x <= t + 1e-6).map(x => t - x));
        if (t > 3 && !(sinceCh < 2.6)) originsHeader(c);
        if (PART && t > 3) M.chip(c, `PART ${PART} OF 4`, WIDE ? 60 : 50, WIDE ? 40 : 222, { size: WIDE ? 34 : 48, bg: GOLD, color: NAVY });
        if (!PART) Object.entries(chStarts).forEach(([ch, st]) => { const a = M.seg(t, st + 2.8, st + 3.2) * (1 - M.seg(t, st + 7, st + 7.5)); if (a > 0 && WIDE) M.chip(c, `PART ${ch} OF 4 · ${CH_TITLES[ch].toUpperCase()}`, W - 60, 40, { align: 'right', size: 30, alpha: a }); });
        const half = (PART ? QSTART : ENDSTART) / 2; M.followPill(c, (t - half) / 2.2, W, H);
      }
      M.caption(c, capAt(t), W, H, { size: WIDE ? 40 : 46 });
    } });
}

// ---------- effects cue sheet ----------
window.CUES = [];
sc.forEach((s, k) => {
  const isEnd = HAS_END && k === NL - 1, v = isEnd ? {} : LINES[k].v, st = s.sceneStart, d = s.sceneDur;
  if (v.kind === 'hook') { window.CUES.push({ t: Math.max(0, st), sfx: 'impact', gain: -5 }); if (v.bg === 'plat') window.CUES.push({ t: st + .6, sfx: 'stamp', gain: -10 }); if (v.bg === 'office') window.CUES.push({ t: st + .4, sfx: 'click', gain: -14 }, { t: st + 1.2, sfx: 'click', gain: -14 }, { t: st + 2, sfx: 'click', gain: -14 }); }
  if (v.kind === 'land' || v.kind === 'name' || v.kind === 'chapter' || v.kind === 'question' || v.kind === 'plat') window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -25 });
  if (v.kind === 'town' || v.kind === 'queue' || v.kind === 'chapter') window.CUES.push({ t: st, sfx: 'crowd_murmur', dur: d, gain: -26 });
  if (v.kind === 'city') window.CUES.push({ t: st, sfx: 'city', dur: d, gain: -24 });
  if (v.kind === 'town' && v.tod === 'storm') window.CUES.push({ t: st, sfx: 'rain', dur: d, gain: -22 });
  if (v.kind === 'stats') v.items.forEach((_, j) => { window.CUES.push({ t: st + .3 + j * .7, sfx: 'ticks', dur: 1.0, gain: -18 }); window.CUES.push({ t: st + .3 + j * .7, sfx: 'impact', gain: -11 }); });
  if (v.kind === 'bars' && !v.taxes) { window.CUES.push({ t: st + .15, sfx: 'riser', dur: 1.1, gain: -18 }); if (v.record && !v.crack) window.CUES.push({ t: st + 1.3, sfx: 'stamp', gain: -8 }); if (v.fall) window.CUES.push({ t: st + 1.2, sfx: 'boom', gain: -10 }); if (v.crack) window.CUES.push({ t: st + .6, sfx: 'thud', gain: -12 }); }
  if (v.kind === 'price') window.CUES.push({ t: st + d * .38, sfx: 'whoosh', gain: -12 }, { t: st + d * .38 + .5, sfx: 'impact', gain: -10 });
  if (v.kind === 'doc' || v.kind === 'ledger') window.CUES.push({ t: st + .1, sfx: 'shutter', gain: -16 }, { t: st + .6, sfx: 'click', gain: -16 });
  if (v.kind === 'citymap') { window.CUES.push({ t: st + .3, sfx: 'ping', gain: -18 }); (v.comms || []).forEach((_, j) => window.CUES.push({ t: st + .3 + j * .25, sfx: 'pop', gain: -16 })); }
  if (v.kind === 'oil') window.CUES.push({ t: st + .8, sfx: 'boom', gain: -10 }, { t: st + .9, sfx: 'crowd_murmur', dur: d - 1, gain: -20 });
  if (v.kind === 'offices' || v.kind === 'arrivals') window.CUES.push({ t: st + .3, sfx: 'pop', gain: -15 }, { t: st + 2.2, sfx: 'whoosh', gain: -16 });
  if (v.kind === 'alberta') { window.CUES.push({ t: st + .3, sfx: 'pop', gain: -15 }, { t: st + .7, sfx: 'pop', gain: -15 }); if (v.strath) window.CUES.push({ t: st + .7, sfx: 'thud', gain: -12 }); if (v.step === 2) window.CUES.push({ t: st + .2, sfx: 'whoosh', gain: -16 }); }
  if (v.kind === 'campus') { window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -26 }); if (v.crowd) window.CUES.push({ t: st, sfx: 'crowd_murmur', dur: d, gain: -20 }); if (v.build && !v.sod) window.CUES.push({ t: st + .2, sfx: 'riser', dur: 1.6, gain: -20 }); if (v.sod) window.CUES.push({ t: st + 1, sfx: 'thud', gain: -12 }); }
  if (v.kind === 'vote') window.CUES.push({ t: st + .4, sfx: 'riser', dur: 1.8, gain: -18 }, { t: st + 2.2, sfx: 'impact', gain: -12 });
  if (v.kind === 'citymap' && v.pins) v.pins.forEach((_, j) => window.CUES.push({ t: st + .2 + j * .35, sfx: 'pop', gain: -16 }));
  if (v.chip && v.kind !== 'hook') window.CUES.push({ t: st + .35, sfx: 'click', gain: -20 });
  if (v.kind === 'question' || v.kind === 'fullfilm') window.CUES.push({ t: st, sfx: 'swell', dur: 2, gain: -14 });
  // episode-specific effects (synthesised in mix.py): steam, rumble, bell, clank, sea
  if (v.kind === 'hook' && v.bg === 'streetcar') window.CUES.push({ t: st + .1, sfx: 'bell', gain: -12 }, { t: st, sfx: 'rumble', dur: Math.min(d, 4), gain: -18 });
  if (v.kind === 'hook' && v.bg === 'gun') window.CUES.push({ t: st + .2, sfx: 'clank', gain: -12 }, { t: st, sfx: 'rumble', dur: Math.min(d, 3), gain: -20 });
  if (v.kind === 'hook' && v.bg === 'hq') window.CUES.push({ t: st, sfx: 'rumble', dur: Math.min(d, 4), gain: -20 });
  if (v.loco) window.CUES.push({ t: st + .1, sfx: 'steam', dur: Math.min(d, 4), gain: -17 }, { t: st, sfx: 'rumble', dur: Math.min(d, 4.5), gain: -19 });
  if (v.streetcar) window.CUES.push({ t: st + .5, sfx: 'bell', gain: -16 });
  if (v.tram) window.CUES.push({ t: st + .5, sfx: 'bell', gain: -16 }, { t: st + .4, sfx: 'rumble', dur: 2.2, gain: -22 });
  if (v.refit || v.gun || v.sparks) for (let j = 0; j < 4; j++) window.CUES.push({ t: st + .4 + j * 1.1, sfx: 'clank', gain: -15 });
  if (v.steel != null || v.crane) for (let j = 0; j < 3; j++) window.CUES.push({ t: st + .6 + j * 1.4, sfx: 'clank', gain: -18 });
  if (v.stakes) window.CUES.push({ t: st + .5, sfx: 'thud', gain: -14 }, { t: st + 1.9, sfx: 'thud', gain: -16 });
  if (v.kind === 'sea') window.CUES.push({ t: st, sfx: 'sea', dur: d, gain: -16 });
  if (v.kind === 'rail') window.CUES.push({ t: st + .4, sfx: 'rumble', dur: Math.min(d - .4, 4), gain: -21 }, { t: st + .4, sfx: 'pop', gain: -15 });
  if (v.closing) window.CUES.push({ t: st + d * .6, sfx: 'thud', gain: -12 });
  if (v.loco29) window.CUES.push({ t: st, sfx: 'city', dur: d, gain: -24 }, { t: st + Math.min(d * .8, 5), sfx: 'clank', gain: -12 });
  if (v.hostel || v.soldiers) window.CUES.push({ t: st, sfx: 'crowd_murmur', dur: d, gain: -24 });
  if (v.kind === 'bars') window.CUES.push({ t: st + .2, sfx: 'riser', dur: 1.4, gain: -19 }, { t: st + 1.1, sfx: 'impact', gain: -12 }, { t: st + 1.9, sfx: 'impact', gain: -12 });
  if (isEnd) window.CUES.push({ t: st + 1.6, sfx: 'click', gain: -10 }, { t: st, sfx: 'swell', dur: 2.5, gain: -12 });
  const tr = scenes[k].trans; if (tr && tr.kind === 'whip') window.CUES.push({ t: st + d - .25, sfx: 'whoosh', gain: -12 }); if (tr && tr.kind === 'flash') window.CUES.push({ t: st + d - .2, sfx: 'boom', gain: -10 });
  // Forest Lawn episode effects
  if (v.kind === 'avenue') { window.CUES.push({ t: st, sfx: v.era === 'today' ? 'city' : 'crowd_murmur', dur: d, gain: -25 }); if (v.parade) window.CUES.push({ t: st, sfx: 'crowd_murmur', dur: d, gain: -18 }); if (v.light) { const L = Math.max(1, d); window.CUES.push({ t: st + L * .35, sfx: 'ping', gain: -16 }, { t: st + L * .5, sfx: 'ping', gain: -14 }); } if (v.signDrop) window.CUES.push({ t: st + .3, sfx: 'thud', gain: -12 }); if (v.renumber) window.CUES.push({ t: st + d * .3, sfx: 'whoosh', gain: -14 }); if (v.build) for (let j = 0; j < 6; j++) window.CUES.push({ t: st + .5 + j * .45, sfx: 'pop', gain: -17 }); if (v.brt || v.transit || v.townbus || v.police) window.CUES.push({ t: st + .2, sfx: 'rumble', dur: Math.min(d, 3), gain: -20 }); if (v.banner) for (let j = 0; j < 5; j++) window.CUES.push({ t: st + .5 + j * .3, sfx: 'whoosh', gain: -22 }); }
  if (v.kind === 'church' || (v.kind === 'hook' && v.bg === 'church')) window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -26 }, { t: st + (v.phase === 1 ? d * .35 : .3), sfx: 'swell', dur: 2, gain: -18 });
  if (v.kind === 'key' || (v.kind === 'hook' && v.bg === 'key')) window.CUES.push({ t: st + (v.kind === 'key' ? Math.max(1.6, d * .7) : 2.4), sfx: 'thud', gain: -11 }, { t: st + .6, sfx: 'riser', dur: 1.4, gain: -20 });
  if (v.kind === 'hook' && v.bg === 'village') window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -22 });
  if (v.train) window.CUES.push({ t: st + .1, sfx: 'steam', dur: Math.min(d, 4), gain: -17 }, { t: st, sfx: 'rumble', dur: Math.min(d, 4.5), gain: -19 });
  if (v.ghostcar) window.CUES.push({ t: st + 1, sfx: 'bell', gain: -22 });
  if (v.wagon || v.buggy) window.CUES.push({ t: st, sfx: 'ticks', dur: Math.min(d, 4), gain: -22 });
  if (v.kind === 'citymap' && v.annex) window.CUES.push({ t: st + .3, sfx: 'riser', dur: 2, gain: -18 }, { t: st + 2.3, sfx: 'stamp', gain: -9 });
  if (v.kind === 'citymap' && (v.labels || v.merge)) window.CUES.push({ t: st + .6, sfx: 'pop', gain: -15 }, { t: st + 1.3, sfx: 'pop', gain: -15 });
  if (v.kind === 'citymap' && v.hwy) window.CUES.push({ t: st + .5, sfx: 'whoosh', gain: -14 });
  if (v.kind === 'trail') { window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -25 }); if (v.oxen) window.CUES.push({ t: st, sfx: 'rumble', dur: Math.min(d, 6), gain: -26 }); if (v.coach && !v.halted) window.CUES.push({ t: st + .1, sfx: 'whoosh', gain: -15 }, { t: st, sfx: 'rumble', dur: Math.min(d, 4), gain: -20 }); if (v.rail) window.CUES.push({ t: st + .3, sfx: 'rumble', dur: Math.min(d - .3, 5), gain: -18 }); if (v.steam) window.CUES.push({ t: st + .2, sfx: 'sea', dur: d, gain: -22 }); if (v.signs && v.signs.length > 1) window.CUES.push({ t: st + .4 + Math.max(1.2, d / v.signs.length), sfx: 'whoosh', gain: -14 }); if (v.fort) window.CUES.push({ t: st + .2, sfx: 'wind', dur: d, gain: -22 }); if (v.oldtrail) window.CUES.push({ t: st + .3, sfx: 'swell', dur: 2.4, gain: -18 }); if (v.snow) window.CUES.push({ t: st, sfx: 'wind', dur: d, gain: -18 }); }
  if (v.kind === 'strip') { window.CUES.push({ t: st, sfx: 'city', dur: d, gain: -22 }); if (v.drivein) window.CUES.push({ t: st + .3, sfx: 'crowd_murmur', dur: d - .3, gain: -26 }); }
  if (v.kind === 'route') { window.CUES.push({ t: st + .3, sfx: 'pop', gain: -15 }); if (v.step === 3) window.CUES.push({ t: st + .2, sfx: 'whoosh', gain: -15 }); if (v.step === 4) window.CUES.push({ t: st + .3, sfx: 'riser', dur: 2.2, gain: -20 }); if (v.stops) for (let j = 0; j < v.stops; j++) window.CUES.push({ t: st + .4 + j * .3, sfx: 'pop', gain: -17 }); if (v.wheels) for (let j = 0; j < v.wheels; j += 3) window.CUES.push({ t: st + .3 + j * .12, sfx: 'pop', gain: -18 }); }
  if (v.kind === 'ddi' || (v.kind === 'hook' && v.bg === 'ddi')) { window.CUES.push({ t: st, sfx: 'city', dur: d, gain: -22 }); if (!v.cross && v.kind === 'ddi') window.CUES.push({ t: st + .2, sfx: 'riser', dur: 2, gain: -20 }); }
  if (v.kind === 'hook' && v.bg === 'coach') window.CUES.push({ t: st, sfx: 'rumble', dur: Math.min(d, 4), gain: -16 }, { t: st + .2, sfx: 'whoosh', gain: -12 });
  if (v.kind === 'hook' && v.bg === 'sign') window.CUES.push({ t: st + .8, sfx: 'whoosh', gain: -14 }, { t: st + 1.9, sfx: 'whoosh', gain: -14 });
  if (v.kind === 'citymap' && v.mac) window.CUES.push({ t: st + .1, sfx: 'riser', dur: 1.2, gain: -20 });
});
window.CUES.sort((a, b) => a.t - b.t);
