YT_TITLE = "Forest Lawn Calgary History: The Town That Became International Avenue | Calgary Insight Origins"
TAGS = ['Calgary', 'Calgary history', 'Forest Lawn', 'Forest Lawn Calgary', 'International Avenue', '17 Avenue SE', 'Albert Park Calgary', 'east Calgary', 'Calgary annexation', 'Calgary Insight Origins', 'CalgaryInsightOrigins', 'yyc']
FILM_DESC_TOP = ("Forest Lawn in east Calgary was once its own town: lots on the open prairie became hamlets, then a village, then the Town of Forest Lawn with its own council, police and main street, before Calgary annexed it. Its main street, Seventeenth Avenue SE, is now International Avenue.\n"
                 "See Forest Lawn on calgaryinsight.ca: https://calgaryinsight.ca/communities/forest-lawn/?utm_source=youtube&utm_medium=social&utm_campaign=origins-forest-lawn")
FILM_CAPTION = (
    "This part of Calgary was once its own town.\n"
    "Calgary Insight Origins: a name reportedly borrowed from a cemetery in Los Angeles, a railway that was never built, a village run by the province, a town with its own police, Calgary's first mosque, and the key handed to Calgary.\n"
    "Which part surprised you most? Drop your thoughts below 👇\n\n"
    "🔔 Follow @calgaryinsight for more Calgary stories\n"
    "More Calgary stories, studies and analysis: calgaryinsight.ca\n\n"
    "#Calgary #yyc #CalgaryHistory #ForestLawn #CalgaryInsightOrigins")
PARTS = {
 1: dict(title="Forest Lawn Calgary Was Once Its Own Town | Part 1 of 4 | Calgary Insight Origins #shorts",
         hook="This part of Calgary was once its own town.",
         body="Calgary Insight Origins, Part 1 of 4: Forest Lawn began as lots on the open prairie, and its name was reportedly borrowed from a cemetery in Los Angeles.",
         q="Did you know Forest Lawn was once its own town? Yes or no? Drop your thoughts below 👇"),
 2: dict(title="Forest Lawn Calgary Was Run by the Province | Part 2 of 4 | Calgary Insight Origins #shorts",
         hook="For years, this part of Calgary was run by a provincial administrator, not an elected council.",
         body="Calgary Insight Origins, Part 2 of 4: cheap living drew families to the hamlets east of Calgary. In the Depression the province made them villages, and later the village elected its own council.",
         q="Would you have moved out here for cheaper living? Yes or no? Drop your thoughts below 👇"),
 3: dict(title="Calgary's First Mosque Was in Forest Lawn | Part 3 of 4 | Calgary Insight Origins #shorts",
         hook="Calgary's first mosque opened in an old church, in a town that wasn't part of Calgary yet.",
         body="Calgary Insight Origins, Part 3 of 4: the Town of Forest Lawn had its own main street, its own police and its own first traffic light, on what is now International Avenue.",
         q="Did you know Calgary's first mosque was in Forest Lawn? Yes or no? Drop your thoughts below 👇"),
 4: dict(title="Forest Lawn Calgary Had Its Own Mayor | Part 4 of 4 | Calgary Insight Origins #shorts",
         hook="This part of Calgary once had its own mayor.",
         body="Calgary Insight Origins, Part 4 of 4: Calgary annexed the Town of Forest Lawn, the area's business association says its last mayor handed over the key, and its old main street became International Avenue.",
         q="Have you been to International Avenue? Yes or no? Drop your thoughts below 👇"),
}
IG_HOOK = {
 1: "Ever been to Forest Lawn? It was once its own town.",
 2: "Ever been to Forest Lawn? For years it was run by a provincial administrator, not an elected council.",
 3: "Walked International Avenue? Calgary's first mosque opened there, in an old church, before Forest Lawn was part of Calgary.",
 4: "Next time you're on International Avenue: this was once a town with its own mayor.",
}
HASHTAGS = "#Calgary #yyc #CalgaryHistory #ForestLawn #CalgaryInsightOrigins"
IG_HASHTAGS = "#yyc #calgary #yycnow #ForestLawn #CalgaryInsightOrigins"
FOLLOW = "🔔 Follow @calgaryinsight for more Calgary stories"
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
LINK = "https://calgaryinsight.ca/communities/forest-lawn/"
def first_comment(n, src):
    return f"🔗 See Forest Lawn today: {LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-forest-lawn-part-{WORD[n]}"
def film_comment(src='youtube'):
    return f"{LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-forest-lawn"
THUMB_TEXT = {'film': 'This was its own town', 1: 'This was its own town', 2: 'Run by the province', 3: "Calgary's first mosque", 4: 'This town had its own mayor'}
