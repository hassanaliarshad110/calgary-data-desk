YT_TITLE = "Macleod Trail History: Why Is It Called Macleod Trail? | Calgary Insight Origins"
TAGS = ['Calgary', 'Calgary history', 'Macleod Trail', 'Macleod Trail history', 'Fort Macleod', 'Old Macleod Trail', 'Spiller Road', 'Ramsay Calgary', 'Chinook Centre', 'diverging diamond interchange', 'Calgary Insight Origins', 'CalgaryInsightOrigins', 'yyc']
LINK = "https://calgaryinsight.ca/communities/"
SRC_LINE = "📚 Source (Old North Trail, Métis settler): City of Calgary, Eighth Street SE & the Old North Trail · Alberta Sweetgrass (2011)"
SRC_URL = "https://ammsa.com/publications/alberta-sweetgrass/ancient-aboriginal-trail-recognized-historical-significance\nhttps://www.calgary.ca/content/dam/www/transportation/documents/transportation-infrastructure/8-street-and-old-north-trail.pdf"
FILM_DESC_TOP = ("Why is it called Macleod Trail? Calgary's Macleod Trail is named for Fort Macleod: it was once the freight and stagecoach trail between Fort Macleod and Fort Calgary, following part of the much older Old North Trail, walked by oxen and crossed by stagecoaches, and part of its original Calgary stretch is now Spiller Road.\n"
                 "Find your Calgary community on calgaryinsight.ca: " + LINK + "?utm_source=youtube&utm_medium=social&utm_campaign=origins-macleod-trail")
FILM_CAPTION = (
    "This Calgary road was once a trail for oxen.\n"
    "Calgary Insight Origins: bull trains from Fort Benton, stagecoaches and stopping houses, the railway that ended it all, a road renamed twice, and the interchange where drivers cross to the left.\n"
    "Which part surprised you most? Drop your thoughts below 👇\n\n"
    + SRC_LINE + "\n" + SRC_URL + "\n\n"
    "🔔 Follow @calgaryinsight for more Calgary stories\n"
    "More Calgary stories, studies and analysis: calgaryinsight.ca\n\n"
    "#Calgary #yyc #CalgaryHistory #MacleodTrail #CalgaryInsightOrigins")
PARTS = {
 1: dict(title="Why Is It Called Macleod Trail? It Was Once a Trail for Oxen | Part 1 of 4 | Calgary Insight Origins #shorts",
         hook="This Calgary road was once a trail for oxen.",
         body="Calgary Insight Origins, Part 1 of 4: Macleod Trail is named for a police fort far to the south. Long trains of oxen and wagons once hauled freight along it to Calgary, only in summer.",
         q="Would you have walked beside an ox team? Yes or no? Drop your thoughts below 👇"),
 2: dict(title="Calgary to Fort Macleod by Stagecoach: Macleod Trail Before the Railway | Part 2 of 4 | Calgary Insight Origins #shorts",
         hook="Before the railway, this was the only stagecoach road between Calgary and Fort Macleod.",
         body="Calgary Insight Origins, Part 2 of 4: stagecoaches carried passengers and the mail, stopping houses changed the horses, and then the railway put the old trail out of business.",
         q="Stagecoach or train: which would you have taken? Drop your thoughts below 👇"),
 3: dict(title="Where Is the Original Macleod Trail in Calgary? Part of It Is Spiller Road | Part 3 of 4 | Calgary Insight Origins #shorts",
         hook="Part of the first Macleod Trail in Calgary has another name today.",
         body="Calgary Insight Origins, Part 3 of 4: the trail's Calgary end became Orr Street, then Spiller Road, and a wagon-wheel marker in Ramsay now stands near where the old trail ended.",
         q="Have you seen the wagon wheel in Ramsay? Yes or no? Drop your thoughts below 👇"),
 4: dict(title="Macleod Trail Diverging Diamond: Why Drivers Cross to the Left | Part 4 of 4 | Calgary Insight Origins #shorts",
         hook="On this Calgary road, drivers briefly cross over to the left side.",
         body="Calgary Insight Origins, Part 4 of 4: Macleod Trail and 162 Avenue has Canada's first diverging diamond interchange, built so left turns never cut across oncoming traffic.",
         q="Have you driven the crossover? Yes or no? Drop your thoughts below 👇"),
}
IG_HOOK = {
 1: "Driven Macleod Trail this week? It was once a trail for oxen.",
 2: "Ever driven from Calgary to Fort Macleod? Before the railway, you went by stagecoach.",
 3: "Live near Ramsay? Part of the first Macleod Trail runs through here, under another name today.",
 4: "Drive south on Macleod Trail? At 162 Avenue you briefly drive on the left side.",
}
HASHTAGS = "#Calgary #yyc #CalgaryHistory #MacleodTrail #CalgaryInsightOrigins"
IG_HASHTAGS = "#yyc #calgary #yyctraffic #MacleodTrail #CalgaryInsightOrigins"
FOLLOW = "🔔 Follow @calgaryinsight for more Calgary stories"
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
def first_comment(n, src):
    return f"🔗 Find your community on calgaryinsight.ca: {LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-macleod-trail-part-{WORD[n]}"
def film_comment(src='youtube'):
    return f"{LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-macleod-trail"
THUMB_TEXT = {'film': 'It was once a trail for oxen', 1: 'It was once a trail for oxen', 2: "Calgary's only road to Fort Macleod", 3: 'Part of the old trail, renamed', 4: 'Drivers cross to the left'}
THUMB_HI = {'film': ['trail', 'oxen'], 1: ['trail', 'oxen'], 2: ['only', 'road'], 3: ['renamed'], 4: ['left']}
