import json
L = """The river through Calgary ends up in Hudson Bay.
That's the first of eight things most Calgarians don't know about their city, and the land around it. Keep count of how many you already knew.
Number one. Where the Bow River goes. It begins in Banff National Park, fed by the Bow Glacier.
It runs past Lake Louise and Banff, then through Calgary.
Downstream, it meets the Oldman River, and together they form the South Saskatchewan. That river alone is almost fourteen hundred kilometres long.
From there, the water crosses Saskatchewan and Manitoba to Lake Winnipeg.
Then the Nelson River carries it the rest of the way, to Hudson Bay.
Number two. Calgary's CTrain runs on the wind.
It started in two thousand one, with a project called Ride the Wind. Twelve new wind turbines went up in southern Alberta.
The trains aren't wired to the turbines. They run on the regular power grid, and enough wind power is bought to match what they use.
Calgary Transit says it's the only light rail system in North America powered by wind.
And it moves a lot of people. In twenty eighteen, riders took more than ninety-one million trips on the CTrain.
Number three. This giant rock, near Okotoks, came all the way from Jasper.
It's called Big Rock. It's about the size of a three-storey apartment building, and it weighs about sixteen thousand five hundred tonnes.
In the last ice age, a rockslide dropped it onto a glacier.
By one estimate, the ice carried it nearly four hundred kilometres, then left it on the prairie.
Its name in Blackfoot comes from the word for rock. So does the name of the town next door, Okotoks.
Number four. The giant white numbers on a hill in southwest Calgary were made by soldiers.
During the First World War, they trained nearby at Sarcee Camp, on land that had been part of the Tsuut'ina Nation's reserve.
More than forty-five thousand Canadians trained there before going overseas.
Soldiers hauled thousands of stones up the hill in sacks, and spelled out the numbers of their battalions.
Today, one original number and several recreated ones mark the hill, in Battalion Park.
That's four. How many have you known so far?
Number five. Hockey fans gave a Calgary street a new nickname.
In two thousand four, the Flames knocked the Vancouver Canucks out of the playoffs, and fans poured onto Seventeenth Avenue Southwest.
The crowds grew to tens of thousands. A sea of red jerseys. The street became the Red Mile.
The Flames lost the Stanley Cup Final in the seventh game. But the name stuck.
Fans came back to the Red Mile in two thousand six, and again in twenty twenty-two.
Number six. Calgary has a river delta.
It's called the Weaselhead, and it's where the Elbow River runs into the Glenmore Reservoir.
It started to take shape in nineteen thirty-three, when the Glenmore Dam was created.
The river slows down as it reaches the reservoir, and drops its sand and gravel. That makes sandbars, channels and marsh.
The City calls it the only delta in Calgary. It's also the best place in the City's parks to see a black bear.
Its name likely comes from a Tsuut'ina chief, Weaselhead.
And it comes with a warning. The military trained here until nineteen ninety-eight, and the twenty thirteen flood uncovered old explosives. If you ever see one, don't touch it. Leave right away, and call nine one one.
Number seven. Calgary's zoo is on an island, in the Bow River.
In eighteen ninety, the Town of Calgary leased three river islands from the federal government, and named the lower one for Saint George.
A ferry was set up to reach them. The river swept it away, twice.
In nineteen seventeen, two deer were caged on the island. It was the start of an animal park, and in nineteen twenty-nine, it became the Calgary Zoo.
But an island comes with a risk. In June twenty thirteen, the river flooded, and staff moved more than a hundred animals in about ten hours.
In low-lying areas, the water reached four metres. A young hippo named Lobi got out of his enclosure and roamed the building.
The flood did about fifty million dollars in damage. The zoo fully reopened five months later.
On winter nights, the island glows. This season, Zoolights is celebrating its thirtieth anniversary, with more than a million lights.
Number eight. The ring road around Calgary took a lifetime to complete.
The idea goes back to nineteen fifty-two, when the city first pictured a bypass west of the Glenmore Reservoir.
But the first stretch of Stoney Trail only opened in nineteen ninety-seven, in the northwest.
The northwest and northeast sections were open by two thousand nine. The southeast followed in two thousand thirteen.
That left the west and the southwest. The southwest route crossed land of the Tsuut'ina Nation.
In two thousand nine, Nation members voted a deal down. In two thousand thirteen, they voted yes.
The Nation transferred land for the road, in exchange for new land and two hundred and seventy-five million dollars from the province.
Part of the new road is named Tsuut'ina Trail. It opened in twenty twenty, and the rest of the southwest a year later.
The last piece, in the west, opened on December nineteenth, twenty twenty-three.
A hundred and one kilometres of freeway, all the way around the city.
So, how many of these eight did you already know? And which one surprised you most? Drop your thoughts below.
Subscribe to Calgary Insight for more stories like these. And for more Calgary stories, studies and analysis, visit calgary insight dot c a.""".split('\n')
json.dump({'v': L}, open('lines.json','w'), indent=1, ensure_ascii=False)
print(len(L), sum(len(x.split()) for x in L))
for i,x in enumerate(L): print(i,x[:60])
