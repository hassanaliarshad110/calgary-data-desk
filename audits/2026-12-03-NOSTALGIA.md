# Fact audit: 2026-12-03 NOSTALGIA, "Remember This, Calgary?" Ep 1, Devonian Gardens

Package: packages/2026-12-03-NOSTALGIA-devonian-gardens.md. Two independent auditor subagents (fresh, did not draft the script), each opening every source with WebFetch.

## Round 1: NOT APPROVED
- C1-C8, C10, C11, Q: PASS.
- C9 (reopened 2012): FAIL on sourcing. The City "About" page says only "In 2012 Devonian Gardens underwent a major renovation", not that it reopened in 2012; only CBC supported the reopening.
- Flag: storyboard S2 street label "7 Ave" had no source.
- Advisories: C3 use a source that says "opened"; C7 turtles were left by pet owners, never imply an exhibit; hook "had" → "has" (garden still exists); drop the "The Core Calgary" YouTube tag (business name); first-comment link could not be fetched live.
- Fixes made: C9 second source → Wikipedia "The gardens reopened on 27 June 2012"; C3 adds Wikipedia "officially opened to the public on 14 September 1977"; "7 Ave" label removed (north side unlabelled); C7 reworded; hook now "Calgary has a garden on top of a mall."; tag dropped; C12 added for the four-floor drawing.

## Round 2: APPROVED
| # | Claim | Verdict | Checked against |
|---|---|---|---|
| C1 | Garden on top of a mall | PASS | calgary.ca About ("top floor of the Core Shopping Centre"); CBC 2012 ("fourth floor of The CORE") |
| C2 | Top floor of what is now the Core | PASS | calgary.ca; Wikipedia TD Square ("top level of the retail space"); Wikipedia The Core |
| C3 | Opened 1977 | PASS (2+) | calgary.ca ("opened to the public in 1977"); CBC ("originally built in 1977"); Wikipedia ("14 September 1977") |
| C4 | 8 Ave SW between 2 and 3 St SW | PASS | calgary.ca |
| C5 | Under glass, a full city block | PASS | calgary.ca ("glass enclosed space covers a full city block") |
| C6 | 20,000+ plants, koi ponds, bridges, waterfalls | PASS | calgary.ca; Wikipedia |
| C7 | Even turtles lived there | PASS | CBC 2012 |
| C8 | Closed four years for renovation | PASS (2+) | CBC; calgary.ca ("four-year project"); Global News 2012 |
| C9 | Reopened 2012 | PASS (2+) | CBC June 28 2012; Wikipedia (27 June 2012); Global News June 27 2012 |
| C10 | Map pin | PASS | motion/geo/calgary_base.json landmark |
| C11 | Today 550+ trees, fish ponds, playground | PASS | calgary.ca facility features page |
| C12 | Four-floor drawing, top floor lit | PASS (minor: TD Square article says "five-storey base"; no number shown) | Wikipedia The Core ("Floors: 4"); CBC ("fourth floor") |
| Q | Did you visit as a kid? Yes or no? | PASS (neutral) | n/a |

Rule checks (round 2): numbers in words match; no repeat (grep "devonian|TD Square" matches only this package); 1970-2010 range OK (opened 1977; 2012/today is the THEN → NOW beat); image rights OK (engine-drawn, OSM/City credit, no photos/logos/people); tone warm, no crime/politics/business criticism; hook, THEN → NOW and closing question present; caption format OK; no "Hassan".
Non-blocking flags: add Global News to C8/C9 (done, sources only); "seventies" in caption is a word, kept; first-comment link https://calgaryinsight.ca/visit/explore/ could not be fetched live by either auditor or the writer (fetch permission unavailable to the unattended run); confirmed instead in the site source (web/visit/explore/index.html on main) and by the Dec 2 post that published with the same link.
Also noted: a City newsroom release (Mar 8, 2017) records a later 2016-17 closure for leak repairs; the script doesn't contradict it.

VERDICT: APPROVED · rounds: 2 · claims checked: 12 (+ closing question)
