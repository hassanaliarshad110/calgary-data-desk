# Audit: 2026-12-20 RIGHTNOW "Frozen pond near you? Here's the catch." (storm ponds), round 1

- Package: /home/claude/studio/packages/2026-12-20-RIGHTNOW-storm-ponds.md
- Auditor: independent fact audit, Sun Dec 20, 2026. All sources re-opened live today with curl (`-A "Mozilla/5.0"`); the evidence folder was used only as a cross-check (the live text matches the saved extracts).
- Live fetch results today (all HTTP 200):
  - https://newsroom.calgary.ca/stay-safe-this-winter-stay-off-storm-ponds/ : dateline "Calgary, 17 December 2026 | 09:00 America/Edmonton"; metadata `"datePublished": "2026-12-17T16:00:00+01:00"`
  - https://newsroom.calgary.ca/ : lists "Stay safe this winter, stay off storm ponds", 17 December 2026, 09:00 America/Edmonton
  - https://www.calgary.ca/water/stormwater/storm-pond-safety.html
  - https://www.calgary.ca/parks/activities/outdoor-skating-rinks.html (calgary.ca/rinks redirects here, 200)
  - https://calgaryinsight.ca/communities/ and the full UTM link: 200, title "Calgary communities: population, 311 requests and crime for every neighbourhood | Calgary Insight", h1 "Every Calgary community"

## Claims table

| # | Claim (as worded) | Verdict | What the source says | URL checked |
|---|---|---|---|---|
| C1 | "Calgary has more than three hundred and fifty storm ponds." / 350+ / "MORE THAN 350 STORM PONDS" / "STORM PONDS IN CALGARY" / counter 0 to 350 then "+" / thumbnail "350+" "STORM PONDS" | PASS | "Calgary's more than 350 storm ponds have an important job: reducing flooding and cleaning storm water before it returns to our rivers". Number words match the figure ("more than three hundred and fifty" = "more than 350" = "350+"). | newsroom release |
| C2 | "They collect runoff." / "THEY COLLECT RUNOFF" / S1b street, drain, pipe, pond | PASS | "They collect runoff to protect communities from overland flooding and help clean water before returning it to the river." | storm-pond-safety page; newsroom release ("reducing flooding and cleaning storm water") |
| C3 | "Under the ice, water keeps moving between pipes. Levels change, and air gaps weaken the ice." / INLET PIPE, OUTLET PIPE, LEVELS CHANGE, AIR GAPS / caption "water keeps moving under the ice between pipes, levels change and air gaps form" | PASS | Release (Nicole Sparks, Manager of Stormwater Operations): "Below the surface, water is constantly moving between inlet and outlet pipes changing water levels and weakening the ice by creating unstable air gaps." Page: "Beneath the ice surface, water is constantly flowing, and levels are changing as water moves between inlet and outlet pipes. This weakens the ice and creates unstable air gaps." Air gaps are "between the ice and water", which matches the S2 drawing (pockets under the ice). | newsroom release; storm-pond-safety page |
| C4 | "Road salt eats away at it too." / label "ROAD SALT" / caption "road salt eats away at it" / S3 visual "salt grains fall on the ice, the ice thins from below" | FAIL (visual only; the words pass) | Words: "Road salt and other contaminants can also eat away at the ice" (release); "In the winter, the water is storm ponds contain road salt and other contaminants that eat away at the ice" (page). The salt is in the pond WATER (it arrives with the runoff), not sprinkled on top of the ice. Correct depiction: salty runoff entering through the inlet pipe / salt in the water under the ice, eating the ice from below. Narration, label and caption need no change. | newsroom release; storm-pond-safety page |
| C5 | "It can look solid and still be unsafe." / "LOOKS SOLID." "CAN BE UNSAFE." / caption same | PASS | "Ice on these ponds can be unstable even if it looks solid." (page); "stay off storm ponds ... even when the ice looks solid"; "Hidden risks make these ponds unsafe for walking, skating or playing." (release) | storm-pond-safety page; newsroom release |
| C6 | "The City says stay off." / sign "THE CITY OF CALGARY SAYS" "STAY OFF" / caption "Stay off it" / thumbnail "STAY OFF" / YouTube title question (answer: no) | PASS | Headline "Stay safe this winter, stay off storm ponds"; "Never walk, skate, or play on the ice"; release also covers "rivers, the Glenmore Reservoir and other waterways", so the caption's "That frozen pond in your neighbourhood? Stay off it" is within the City's message. Page: "Any recreational activity, in winter or summer, on or in these ponds is not safe and is strictly prohibited under the Stormwater Bylaw". Sign is generic, not the City's design. | newsroom release; storm-pond-safety page |
| C7 | "Skate at a rink where the ice is checked." / "SKATE WHERE THE ICE IS CHECKED" / "calgary.ca/rinks" / caption "The City says skate at a rink where the ice is checked." | PASS | Release: "Find safe places to play and skate ... find outdoor skating rinks where ice thickness is regularly monitored at calgary.ca/rinks". calgary.ca/rinks resolves (200) to the outdoor rinks page, which says "Skating is prohibited on storm ponds". No claim that any rink is open today (see optional note O1: every City-run rink on that page still reads "Closed for the season" today). | newsroom release; outdoor-skating-rinks page |
| C8 | Source line "Source: City of Calgary · storm pond safety (Dec 17, 2026)" | PASS | Release dateline 17 December 2026, 09:00 America/Edmonton; newsroom home list shows 17 December 2026; metadata datePublished 2026-12-17. | newsroom release; newsroom home |
| C9 | Framing: hook "Frozen pond near you, Calgary? Here's the catch." followed directly by "Calgary has more than three hundred and fifty storm ponds."; caption "That frozen pond in your neighbourhood? ... If it's a storm pond, ..." | FAIL (narration; caption passes) | The caption is correctly conditional ("If it's a storm pond"). The narration has no conditional anywhere: it goes from "frozen pond near you" straight to storm-pond facts, so it reads as if the frozen pond near you IS a storm pond (every frozen pond = storm pond). The City's actual "catch" is "Storm ponds look like natural ponds however they do not function the same" and it is never voiced. Correct framing: say the pond may be a storm pond and that storm ponds look like natural ponds. | storm-pond-safety page |
| C10 | "Is there a storm pond near you? Yes or no?" | PASS (question, no claim) | Not leading, answerable in one word; the City notes "All storm ponds have identifying signage", so viewers can actually answer it. | n/a |
| C11 | First comment "🔗 Find your community: https://calgaryinsight.ca/communities/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now" | PASS | HTTP 200 today with and without the UTM string; h1 "Every Calgary community"; contains utm_campaign=calgary_right_now. | calgaryinsight.ca/communities/ |

Claims checked: 11 rows (C1 to C11). PASS 9, FAIL 2 (C4 visual, C9 narration framing), UNSUPPORTED 0.

## Flags

### Required (block approval)
1. Overstatement / hook not fully paid off (C9). The narration implies the frozen pond near you is a storm pond. Nothing in the voice says "it might be" or that storm ponds look like ordinary ponds, which is the actual catch. The package's own "Kind" line says the catch is "it looks like a pond but water keeps moving under the ice", but only the second half reaches the viewer.
2. S3 visual shows the road-salt mechanism wrongly (C4). Salt grains falling onto the ice suggest the pond surface is salted. Per the City, the salt is in the pond water and comes in with the runoff.

### Checked and clean
- Number words: "more than three hundred and fifty" matches "more than 350" / "350+" everywhere. No other figures.
- Claims table is complete for published text: every narration sentence, on-screen label, caption sentence, the title, thumbnail text and first comment map to C1 to C11. The only untabled factual element was the S3 salt depiction (now raised under C4).
- Weather: no weather claim in the narration, on-screen text, caption, title, tags or thumbnail. (Note: the package's internal "Why this story" line says "ponds are frozen across the city". It is not published, but no source shows it; see O3.)
- Tone: no incidents, victims, rescues or tragedy mentioned. The 9-1-1 / falling-through material from the sources is correctly left out. "LOOKS SOLID. CAN BE UNSAFE." with red is factual safety guidance, not fear-mongering.
- Closing question is present, neutral and answerable in one word. Opening hook is present (line 0). Frame 0 has a visual hook: the pond is already pushing in, "FROZEN" is on screen at 0.0 s and "350+" slams at about 0.25 s.
- Caption rules: the first line is about "you" ("your neighbourhood"). There are no digits, percentages or dollar amounts. It has "Drop your thoughts below 👇", "🔗 Link in bio" and "More Calgary stories, studies and analysis: calgaryinsight.ca". Hashtags are #yyc #calgary #yycnow #CalgaryRightNow (4 tags, one "now" tag).
- YouTube title: "Is It Safe to Walk on a Frozen Storm Pond in Calgary? | Calgary Right Now #shorts" is searchable, 81 characters and ends with " | Calgary Right Now #shorts". The tags are topical and none is misleading.
- First comment includes utm_campaign=calgary_right_now and returns 200.
- No mention of Hassan. Nothing partisan (no politicians or parties named). Narration has no "a.m."/"p.m." and no dotted abbreviations.
- Hook payoff (question 3): only partly paid off. The "moving water / air gaps / salt" part is delivered, but the viewer is never told the pond might be a storm pond and only looks natural (required fix 1).

## Verdict: NOT APPROVED

### Required fixes
1. Narration line 1 (and a matching chip on S1a): make the catch explicit and conditional. For example: "It might be a storm pond. They look natural, but Calgary has more than three hundred and fifty, and they collect runoff." Source: "Storm ponds look like natural ponds however they do not function the same." Keep the number words as "more than three hundred and fifty". Add a chip such as "IT MAY BE A STORM POND" / "LOOKS NATURAL. ISN'T." and add the narration wording to claims row C9.
2. S3 visual: drop "salt grains fall on the ice". Show salty runoff coming in through the inlet pipe, or salt particles in the water under the ice, with the ice thinning from below. The words "Road salt eats away at it too" and the "ROAD SALT" label stay. Note the depiction in claims row C4.

### Optional suggestions
- O1. Every City-run rink in the calgary.ca/rinks status table reads "Closed for the season" today. The video makes no open-today claim, so this is fine, but viewers who follow the link may find nothing open. Consider "check calgary.ca/rinks" phrasing on S4b, and keep the skater shot generic.
- O2. The source line names "storm pond safety" (the undated calgary.ca page) but dates it Dec 17, 2026 (the newsroom release). Consider "Source: City of Calgary news release (Dec 17, 2026)" or naming both.
- O3. Package internals (not published): the "Kind" line says the pond is "often a storm pond" and "Why this story" says "ponds are frozen across the city". Neither is sourced. Reword them so the record does not drift into the script in later rounds.
