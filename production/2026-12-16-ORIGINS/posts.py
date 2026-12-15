YT_TITLE = "Calgary's Ogden Shops: The Prairie Rail Shop That Built Naval Guns | Calgary Insight Origins"
TAGS = ['Calgary', 'Calgary history', 'Ogden Shops', 'Ogden Calgary', 'Millican-Ogden', 'Canadian Pacific', 'CPR history', 'Ogden Hotel', 'naval guns', 'Calgary Insight Origins', 'CalgaryInsightOrigins', 'yyc']
FILM_DESC_TOP = ("The Ogden Shops in southeast Calgary began as a giant Canadian Pacific repair shop on the open prairie, built a whole community around it, made naval guns in the Second World War, and became the railway's head office.\n"
                 "See the Ogden community on calgaryinsight.ca: https://calgaryinsight.ca/communities/ogden/?utm_source=youtube&utm_medium=social&utm_campaign=origins-ogden-shops")
FILM_CAPTION = (
    "This corner of southeast Calgary started as one giant railway shop on the open prairie.\n"
    "Calgary Insight Origins: a streetcar with free rides, a hotel that became a hospital, a gun factory in the Second World War, and a railway's head office.\n"
    "Which part surprised you most? Drop your thoughts below 👇\n\n"
    "🔔 Follow @calgaryinsight for more Calgary stories\n"
    "More Calgary stories, studies and analysis: calgaryinsight.ca\n\n"
    "#Calgary #yyc #CalgaryHistory #Ogden #CalgaryInsightOrigins")
PARTS = {
 1: dict(title="Ogden Shops Calgary: Built on the Open Prairie | Part 1 of 4 | Calgary Insight Origins #shorts",
         hook="This corner of southeast Calgary started as one giant railway shop on the open prairie.",
         body="Calgary Insight Origins, Part 1 of 4: the main shop was running in under a year, practically on the open prairie.",
         q="Would you have taken a job way out on the prairie? Yes or no? Drop your thoughts below 👇"),
 2: dict(title="Calgary Once Ran a Streetcar to Ogden, With Free Rides | Part 2 of 4 | Calgary Insight Origins #shorts",
         hook="Calgary once ran a streetcar all the way out to Ogden, and the first rides were free.",
         body="Calgary Insight Origins, Part 2 of 4: the Ogden Hotel by the shop gates became a Red Cross home for wounded soldiers, then a hostel.",
         q="Did you know about the Ogden streetcar? Yes or no? Drop your thoughts below 👇"),
 3: dict(title="This Calgary Rail Shop Built Naval Guns in WWII | Part 3 of 4 | Calgary Insight Origins #shorts",
         hook="During the Second World War, this Calgary railway shop built naval guns.",
         body="Calgary Insight Origins, Part 3 of 4: the Ogden Shops in southeast Calgary switched from locomotives to guns for warships in the Battle of the Atlantic, and one of its guns stands there today.",
         q="Did you know Calgary built naval guns? Yes or no? Drop your thoughts below 👇"),
 4: dict(title="How CP's Head Office Ended Up at the Old Ogden Shops | Part 4 of 4 | Calgary Insight Origins #shorts",
         hook="The railway that built the Ogden Shops now has its head office right there.",
         body="Calgary Insight Origins, Part 4 of 4: the overhauls ended, then the railway left its downtown tower and chose an old car shop for its new head office.",
         q="Have you ever driven past the Ogden yards? Yes or no? Drop your thoughts below 👇"),
}
# Instagram first line per PLAYBOOK 0d (about "you" / today); same facts
IG_HOOK = {
 1: "You can still see where it began: this corner of southeast Calgary started as one giant railway shop on the open prairie.",
 2: "Ever taken the Ogden bus? Calgary once ran a streetcar out there, and the first rides were free.",
 3: "You may drive past it: during the Second World War, this Calgary railway shop built naval guns.",
 4: "You've probably driven past it: the railway that built the Ogden Shops now has its head office right there.",
}
HASHTAGS = "#Calgary #yyc #CalgaryHistory #Ogden #CalgaryInsightOrigins"
IG_HASHTAGS = "#yyc #calgary #yycnow #CalgaryHistory #CalgaryInsightOrigins"
FOLLOW = "🔔 Follow @calgaryinsight for more Calgary stories"
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
LINK = "https://calgaryinsight.ca/communities/ogden/"
def first_comment(n, src):
    return f"🔗 See the Ogden community today: {LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-ogden-shops-part-{WORD[n]}"
def film_comment(src='youtube'):
    return f"{LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-ogden-shops"
THUMB_TEXT = {'film': 'Built on the open prairie', 1: 'This all started as one railway shop', 2: 'A streetcar all the way out here', 3: 'This rail shop built naval guns', 4: "Now it's the railway's head office"}
