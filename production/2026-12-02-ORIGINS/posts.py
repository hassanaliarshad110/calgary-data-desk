YT_TITLE = "Calgary's Lost University: How the University of Calgary Began | Calgary Insight Origins"
TAGS = ['Calgary', 'Calgary history', 'University of Calgary', 'UCalgary history', 'Calgary College', 'McDougall Centre', 'Alberta history', 'CalgaryInsightOrigins', 'yyc']
FILM_CAPTION = (
    "Calgary once opened a university that was never allowed to grant a degree.\n"
    "Calgary Insight Origins: from a downtown school for teachers, to a college the province turned down, to a branch campus, to a university of its own.\n"
    "When did the University of Calgary really begin? Drop your thoughts below 👇\n\n"
    "🔔 Follow @calgaryinsight for more Calgary stories\n"
    "More Calgary stories, studies and analysis: calgaryinsight.ca\n\n"
    "#Calgary #yyc #CalgaryHistory #UCalgary #CalgaryInsightOrigins")
PARTS = {
 1: dict(title="Promised South of the River, Not Calgary | Part 1 of 4 | Calgary Insight Origins #shorts",
         hook="Alberta's university was promised south of the river. It went to Strathcona, not Calgary.",
         body="Calgary Insight Origins, Part 1 of 4: Calgary did get the province's first school for teachers.",
         q="Capital or university: which would you rather Calgary had won? Drop your thoughts below 👇"),
 2: dict(title="Calgary's First University Couldn't Grant Degrees | Part 2 of 4 | Calgary Insight Origins #shorts",
         hook="Calgary once had a university that was never allowed to grant a degree.",
         body="Calgary Insight Origins, Part 2 of 4: Calgary College opened in the new public library, and the province kept saying no.",
         q="Was the province right to say no? Yes or no? Drop your thoughts below 👇"),
 3: dict(title="'Would Never Grow Large Enough': Calgary's Branch | Part 3 of 4 | Calgary Insight Origins #shorts",
         hook="The University of Alberta once sold land in Calgary, because it decided its branch here would never grow large enough to use it.",
         body="Calgary Insight Origins, Part 3 of 4: the branch got a campus site out on the prairie, and the sod was turned.",
         q="Near downtown, or out on the prairie: where would you have built it? Drop your thoughts below 👇"),
 4: dict(title="UCalgary's First Degree Went to a Prime Minister | Part 4 of 4 | Calgary Insight Origins #shorts",
         hook="The University of Calgary's first degree went to a prime minister.",
         body="Calgary Insight Origins, Part 4 of 4: students pushed for autonomy, and Calgary finally got a university of its own.",
         q="Would you have voted for autonomy? Yes or no? Drop your thoughts below 👇"),
}
HASHTAGS = "#Calgary #yyc #CalgaryHistory #UCalgary #CalgaryInsightOrigins"
FOLLOW = "🔔 Follow @calgaryinsight for more Calgary stories"
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
LINK = "https://calgaryinsight.ca/communities/"
def first_comment(n, src):
    return f"🔗 Find the community around campus, and your own: {LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-lost-university-part-{WORD[n]}"
def film_comment(src='youtube'):
    return f"{LINK}?utm_source={src}&utm_medium=social&utm_campaign=origins-lost-university"
THUMB_TEXT = {'film': "Calgary's lost university", 1: 'South of the river. Not Calgary.', 2: 'A university with no degrees', 3: '“Would never grow large enough”', 4: 'First degree: a prime minister'}
