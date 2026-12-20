# Audit: 2026-12-20 RIGHTNOW "Frozen pond near you? Here's the catch." (storm ponds), round 2

- Package: /home/claude/studio/packages/2026-12-20-RIGHTNOW-storm-ponds.md (with production/2026-12-20-RIGHTNOW-storm-ponds/tts_lines.json, which matches the six narration lines word for word)
- Auditor: independent fact audit, round 2, Sun Dec 20, 2026, about 15:22 Calgary time. Every source was re-opened live today with `curl -sL -A "Mozilla/5.0"`. The evidence folder was used only as a cross-check. The live text of the release, the storm pond safety page and the rinks page is identical to the saved copies; the only difference in raw HTML is a rotating CSRF token.
- Live fetch results today (all HTTP 200):
  - https://newsroom.calgary.ca/stay-safe-this-winter-stay-off-storm-ponds/ : dateline "Calgary, 17 December 2026 | 09:00 America/Edmonton". Metadata `"datePublished": "2026-12-17T16:00:00+01:00"`, `"dateModified": "2026-12-17T15:36:53+01:00"`. The metadata clock works out to 08:00 Calgary time while the dateline says 09:00. The date is Dec 17 either way.
  - https://newsroom.calgary.ca/ : lists "Stay safe this winter, stay off storm ponds", 17 December 2026, 09:00 America/Edmonton
  - https://www.calgary.ca/water/stormwater/storm-pond-safety.html
  - https://www.calgary.ca/parks/activities/outdoor-skating-rinks.html. https://calgary.ca/rinks redirects here (200, `?redirect=/rinks`).
  - https://calgaryinsight.ca/communities/ and the full UTM link: both return 200 and the same page. Title "Calgary communities: population, 311 requests and crime for every neighbourhood | Calgary Insight", h1 "Every Calgary community".

## Claims table

| # | Claim (as worded in the package) | Verdict | What the source says (live, today) | URL checked |
|---|---|---|---|---|
| C1 | "It might be one of Calgary's more than three hundred and fifty storm ponds." / "350+" / chip "STORM PONDS IN CALGARY" / counter 0 to 350 then "+" / "MORE THAN 350 STORM PONDS" / thumbnail "350+" "STORM PONDS" | PASS | "Calgary's more than 350 storm ponds have an important job: reducing flooding and cleaning storm water before it returns to our rivers". Number words match the figure: "more than three hundred and fifty" = "more than 350" = "350+". | newsroom release |
| C2 | "They collect runoff." / "THEY COLLECT RUNOFF" / S1b street, storm drain, pipe, pond | PASS | "They collect runoff to protect communities from overland flooding and help clean water before returning it to the river." The release says the ponds are for "reducing flooding and cleaning storm water". | storm-pond-safety page; newsroom release |
| C3 | "Under the ice, water keeps moving between pipes. Levels change, and air gaps weaken the ice." / INLET PIPE, OUTLET PIPE, LEVELS CHANGE (water line rising and falling), AIR GAPS (pockets under the ice) / caption "water keeps moving under the ice between pipes, levels change and air gaps form" | PASS | Release, quoting Nicole Sparks, Manager of Stormwater Operations: "Below the surface, water is constantly moving between inlet and outlet pipes changing water levels and weakening the ice by creating unstable air gaps." Page: "Beneath the ice surface, water is constantly flowing, and levels are changing as water moves between inlet and outlet pipes. This weakens the ice and creates unstable air gaps." Page also: "unstable air gaps between the ice and water". The drawing puts the air gaps under the ice, which is correct. | newsroom release; storm-pond-safety page |
| C4 | "Road salt eats away at it too." / label "ROAD SALT" / S3 drawn as salty runoff (white specks in the water) entering through the inlet pipe, with the ice thinning from below / caption "road salt eats away at it" | PASS (round 1 visual fix resolved) | Page: "In the winter, the water is storm ponds contain road salt and other contaminants that eat away at the ice." Release: "Road salt and other contaminants can also eat away at the ice". The salt is now shown in the pond water, arriving with runoff through the inlet, and attacking the ice from below. That matches the sources. | storm-pond-safety page; newsroom release |
| C5 | "It can look solid and still be unsafe." / "LOOKS SOLID." "CAN BE UNSAFE." / caption has the same sentence | PASS | Page: "Ice on these ponds can be unstable even if it looks solid." Release: "stay off ... even when the ice looks solid" and "Hidden risks make these ponds unsafe for walking, skating or playing." | storm-pond-safety page; newsroom release |
| C6 | "The City says stay off." / sign "THE CITY OF CALGARY SAYS" "STAY OFF" / caption "That frozen pond in your neighbourhood? Stay off it, Calgary." / thumbnail "STAY OFF" / YouTube title "Is It Safe to Walk on a Frozen Storm Pond in Calgary?" (answer: no) | PASS | Headline: "Stay safe this winter, stay off storm ponds". The release also says: "The City reminds Calgarians to stay off storm ponds, rivers, the Glenmore Reservoir and other waterways—even when the ice looks solid" and "Never walk, skate, or play on the ice". The page says: "Any recreational activity, in winter or summer, on or in these ponds is not safe and is strictly prohibited under the Stormwater Bylaw". The caption's unconditional "Stay off it" fits the City's message, which covers "other waterways". The sign is a generic drawing, not the City's design or logo. | newsroom release; storm-pond-safety page |
| C7 | "Skate at a rink where the ice is checked." / "SKATE WHERE THE ICE IS CHECKED" / "Check calgary.ca/rinks" / caption "The City says skate at a rink where the ice is checked." | PASS | Release: "Find safe places to play and skate ... find outdoor skating rinks where ice thickness is regularly monitored at calgary.ca/rinks". calgary.ca/rinks resolves (200) to the rinks page, which says "Skating is prohibited on storm ponds and on the Glenmore Reservoir. Ice in these areas is unstable and dangerous due to rapid changes in water depth." Nothing in the package says or implies that any rink is open today. The status table still shows all 11 City features as "Closed for the season" (see O1). | newsroom release; outdoor-skating-rinks page; calgary.ca/rinks |
| C8 | Source line "Source: City of Calgary news release, Dec 17, 2026 · storm pond safety page" | PASS | Release dateline: "Calgary, 17 December 2026 | 09:00 America/Edmonton". The newsroom home list shows the same. Metadata datePublished is 2026-12-17. Dec 17, 2026 is a Thursday, as the package notes say. The date is now tied to the release, which resolves round 1's O2. | newsroom release; newsroom home |
| C9 | Framing: hook "Frozen pond near you, Calgary? Here's the catch." then "It might be one of Calgary's ... storm ponds" / chip "IT MAY BE A STORM POND" / caption "If it's a storm pond, ..." / thumbnail "FROZEN POND NEAR YOU?" | PASS (round 1 narration fix resolved) | Page: "Storm ponds look like natural ponds however they do not function the same" and "You'll find these signs posted around your local community storm pond." The narration and the S1a chip are now conditional ("might be", "MAY BE"), so the video no longer suggests every frozen pond is a storm pond. The catch is delivered: the pond may be a storm pond, and storm pond ice can look solid and still be unsafe. | storm-pond-safety page |
| C10 | "Is there a storm pond near you? Yes or no?" (voice and S5) | PASS (a question, not a claim) | The question is neutral and can be answered in one word. Viewers can actually check, because "All storm ponds have identifying signage". | storm-pond-safety page |
| C11 | First comment "🔗 Find your community: https://calgaryinsight.ca/communities/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now" | PASS | Returns 200 today with and without the UTM string. h1 is "Every Calgary community". The link contains utm_campaign=calgary_right_now. | calgaryinsight.ca/communities/ |

Claims checked: 11 rows (C1 to C11). Results: PASS 11, FAIL 0, UNSUPPORTED 0.

## Round 1 required fixes
1. Conditional framing in line 1, plus a chip: RESOLVED. The narration (package and tts_lines.json) now reads "It might be one of Calgary's more than three hundred and fifty storm ponds." The S1a chip "IT MAY BE A STORM POND" comes first. C9 has been updated. The number words are unchanged.
2. S3 road salt visual: RESOLVED. The salt grains falling on the ice are gone. Salty runoff now enters through the inlet pipe and thins the ice from below. The S3 AI prompt and row C4 have been updated to match.

Round 1 optional items applied: "Check calgary.ca/rinks" was added (O1). The source line now names the dated release (O2). The package notes were reworded: the "Kind" line says "might be" and the unsourced "ponds are frozen across the city" is gone (O3).

## Flags

### Required (block approval)
None.

### Checked and clean
- **Number words:** "more than three hundred and fifty" matches "350+" and "MORE THAN 350" in every place. The video has no other figures. The narration has no digits.
- **Claims-table coverage:** every narration sentence, on-screen label and figure, caption sentence, the title, the thumbnail and the first comment map to C1 to C11. Small items not tabled are listed under O2 below; none is a figure or a new factual claim.
- **Overstatement:** none.
  - The narration is conditional.
  - No rink is said or shown to be open today. The skater shot is generic and the advice is the City's own.
  - The caption's "Stay off it" is within the City's "other waterways" message.
- **Weather:** no weather claim in the narration, on-screen text, caption, title, tags or thumbnail. "Frozen pond near you?" and "That frozen pond in your neighbourhood?" are questions. They state no temperature, forecast or conditions. Today's snowfall-warning MOMENT is not referenced.
- **Tone:** no incidents, victims, rescues or tragedy. The 9-1-1 and falling-through material in the sources is left out. Red on "UNSAFE" and "STAY OFF" is factual safety guidance, not fear-mongering.
- **Hooks and closing:**
  - Opening hook: line 0.
  - Visual hook on frame 0: the pond is pushing in, "FROZEN" is on screen at 0.0 s and "350+" slams at about 0.25 s.
  - Closing question: present, neutral, answerable in one word, and held about 1.3 s after the voice.
- **Caption rules:**
  - The first line is about "you" ("your neighbourhood").
  - No digits, percentages or dollar amounts (checked by script).
  - Includes "Drop your thoughts below 👇", "🔗 Link in bio" and "More Calgary stories, studies and analysis: calgaryinsight.ca" (exact wording).
  - Hashtags: #yyc #calgary #yycnow #CalgaryRightNow (4 tags, one "now" tag).
- **YouTube:**
  - Title "Is It Safe to Walk on a Frozen Storm Pond in Calgary? | Calgary Right Now #shorts" is searchable, 81 characters, and ends with " | Calgary Right Now #shorts".
  - The description's first lines answer the title.
  - The tags are topical and none is misleading.
- **First comment:** returns 200, goes to the "Every Calgary community" page and includes utm_campaign=calgary_right_now.
- **Other rules:**
  - No mention of Hassan anywhere in the package.
  - Nothing partisan: no politicians, parties or Council items.
  - Nicole Sparks is named only in the claims table, not in published text.
  - The narration has no "a.m."/"p.m." and no dotted abbreviations. calgary.ca/rinks appears only on screen, not in the voice.
  - Captions equal the narration, and tts_lines.json matches it word for word.

## Verdict: APPROVED

### Optional suggestions (do not block)
- **O1. Rinks:** every City feature in the calgary.ca/rinks status table still reads "Closed for the season" today, with stamps from 2 to 9 months ago. The video makes no claim that any rink is open, so this passes. Viewers who follow the link today may find nothing open, so keep the S4b rink generic and don't add "open now" wording in later edits.
- **O2. Claims-table tidy-up (not published content):**
  - Add thumbnail "STAY OFF" to row C6 and thumbnail "FROZEN POND NEAR YOU?" to row C9. They are covered in substance but not named in those rows.
  - Note in C4 that the S3 "hairline cracks spread" is an illustration of weakened ice. The sources say the ice is weakened and unstable, not that it cracks.
- **O3. Length:** the narration is 80 words. At Kokoro's usual pace that may run past the 22 to 25 s target, so check durs.json at QC. This is not a fact issue.
