YT_TITLE = "From a Grass Field to YYC: How Calgary's Airport Began | Calgary Insight Origins"
TAGS = ['Calgary', 'Calgary history', 'Calgary airport', 'YYC', 'Fred McCall', 'Katherine Stinson', 'McCall Field', 'Alberta aviation history', 'CalgaryInsightOrigins', 'yyc']
FILM_CAPTION = (
    "Calgary's first airport was a grass strip and a hut in Bowness.\n"
    "Calgary Insight Origins: western Canada's first airmail, a pilot who landed on a merry-go-round, McCall Field at war, and the longest runway in Canada.\n"
    "Which part surprised you most? Drop your thoughts below 👇\n\n"
    "🔔 Follow @calgaryinsight for more Calgary stories\n"
    "More Calgary stories, studies and analysis: calgaryinsight.ca\n\n"
    "#Calgary #yyc #CalgaryHistory #YYCAirport #CalgaryInsightOrigins")
PARTS = {
 1: dict(title="Western Canada's First Airmail, Forced Down Near YYC | Part 1 of 4 | Calgary Insight Origins #shorts",
         hook="Western Canada's first airmail flight was forced down on a farm that now borders Calgary's airport.",
         body="Calgary Insight Origins, Part 1 of 4: Katherine Stinson went back, took off again, and followed the railway all the way to Edmonton.",
         q="Would you have flown with her? Yes or no? Drop your thoughts below 👇"),
 2: dict(title="The Calgary Pilot Who Landed on a Merry-Go-Round | Part 2 of 4 | Calgary Insight Origins #shorts",
         hook="A Calgary pilot once landed his plane on top of a merry-go-round.",
         body="Calgary Insight Origins, Part 2 of 4: Fred McCall's plane stalled above the busy Exhibition grounds, and he chose the merry-go-round over the crowded midway. Nobody was hurt.",
         q="Midway or merry-go-round: which would you have picked? Drop your thoughts below 👇"),
 3: dict(title="The Airport Named for the Merry-Go-Round Pilot | Part 3 of 4 | Calgary Insight Origins #shorts",
         hook="Calgary's airport was once named after the pilot who landed on a merry-go-round.",
         body="Calgary Insight Origins, Part 3 of 4: McCall Field went to war, training air crew and helping flights to and from Alaska.",
         q="Should it have kept the name McCall Field? Yes or no? Drop your thoughts below 👇"),
 4: dict(title="Calgary Has Canada's Longest Runway | Part 4 of 4 | Calgary Insight Origins #shorts",
         hook="Calgary's airport has the longest runway in Canada.",
         body="Calgary Insight Origins, Part 4 of 4: a sale to Transport Canada, the terminal we still see today, a new airport authority and a modernized international terminal.",
         q="Have you ever flown out of Calgary's airport? Yes or no? Drop your thoughts below 👇"),
}
HASHTAGS = "#Calgary #yyc #CalgaryHistory #YYCAirport #CalgaryInsightOrigins"
FOLLOW = "🔔 Follow @calgaryinsight for more Calgary stories"
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
LINK = "https://calgaryinsight.ca/communities/"
def first_comment(n, src):
    return f"🔗 Find Bowness, Renfrew and your own community: {LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-calgary-airport-part-{WORD[n]}"
def film_comment(src='youtube'):
    return f"{LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-calgary-airport"
THUMB_TEXT = {'film': 'From a hut to YYC', 1: 'Forced down next to YYC', 2: 'He landed on a merry-go-round', 3: 'Named after the merry-go-round pilot', 4: "Canada's longest runway"}
