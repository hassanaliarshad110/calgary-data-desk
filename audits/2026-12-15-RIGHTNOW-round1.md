# Audit, round 1: 2026-12-15 RIGHTNOW "Free New Year's Eve fireworks: send this to your crew"

Auditor: independent subagent (did not write the package). Date: Mon Dec 14, 2026.
Package: packages/2026-12-15-RIGHTNOW-nye-fireworks.md. Scene: production/2026-12-15-RIGHTNOW-nye-fireworks/scene.js.

## Sources re-opened (live, Dec 14, 2026)
- https://newsroom.calgary.ca/ring-in-2027-with-fireworks-music-and-celebration : HTTP 200. Dated "Calgary, 14 December 2026 | 09:58 America/Edmonton". Headline "Ring in 2027 with fireworks, music and celebration!" Byte-identical in size to the evidence copy (66,705 bytes).
- https://www.calgary.ca/events/new-years-eve.html : HTTP 200. Heading "New Year's Eve 2026"; "Ring in 2027 with free festivities at Eau Claire Plaza and Prince's Island Park on Dec. 31, 2026, starting at 7 p.m." The 2025 event appears only under "Highlights from New Year's Eve 2025" and is not used anywhere in the package.
- https://calgaryinsight.ca/visit/river/ : HTTP 200, and both UTM versions in the first comments return HTTP 200 too. Title "River & pathways: a visitor's guide · Calgary Insight". It names "Prince's Island Park" and says "Reach it by footbridge from Eau Claire." It is identical to the evidence copy.
- https://www.visitcalgary.com/plan-and-stay/itineraries-and-travel-inspiration/new-years-eve-in-calgary : HTTP 200 (not blocked). Page "Things to do for New Year's Eve in Calgary 2026", dated Dec 11, 2026: "Eau Claire Plaza and Prince's Island Park"; "7 p.m. to midnight, with a kids' countdown at 8 p.m. and fireworks at midnight"; "fireworks show launched from Prince's Island Park".
- https://exploredowntownyyc.com/adventures/holiday-magic/ : HTTP 200 (not blocked). "Kick Off 2027 with Fireworks, Music and Celebration! ... free festivities at Eau Claire Plaza and Prince's Island Park ... family-friendly activities at 7 p.m., with a special 8 p.m. countdown for kids ... live entertainment, food trucks and outdoor skating. At midnight, enjoy a synchronized fireworks show launched from Prince's Island Park, with audio on CJSW 90.9FM".
- https://www.todocanada.ca/... : HTTP 403 (Cloudflare). It was blocked, so I skipped it. The saved evidence copy (evidence/todocanada_nye.html) is also only a Cloudflare "Just a moment..." page, so it is not real evidence. I checked the Eau Claire Plaza location on OpenStreetMap instead (Nominatim: way 1411670731, centre 51.0531, −114.0698).
- Weekdays: Thu Dec 31, 2026; Tue Dec 15, 2026; Wed Dec 30, 2026. All three are correct (computed).

Every figure is for Dec 31, 2026 into 2027. No figure from last year's event is used.

## Scene.js vs package
- The 6 narration lines in scene.js match package lines 0–5 word for word (checked by program, all True).
- The on-screen strings in scene.js match the package's on-screen list exactly. They are:
  - S0: "Send this to your NYE crew" (M.kinetic upper-cases it by default, so it shows as SEND THIS TO YOUR NYE CREW), DEC 31, FREE, "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK"
  - S1: "THU DEC 31 · 7 PM", "PRINCE'S ISLAND PARK", "EAU CLAIRE PLAZA", FREE, N ↑
  - S2: FOOD TRUCKS, SKATING, LIVE DJ, "SKATING: WEATHER PERMITTING"
  - S3: 8 PM, "KIDS' COUNTDOWN", "NEW THIS YEAR", plus the faint 3/2/1 decoration
  - S4: MIDNIGHT, "MUSIC ON CJSW 90.9 FM", "LAUNCHED FROM PRINCE'S ISLAND PARK"
  - S5: 4 AM, "CTRAIN · JAN 1 · REGULAR FARE", "FREE SHUTTLES 9 PM–1:30 AM", GETTING HOME
  - S6: "Who are you bringing?" (shows as WHO ARE YOU BRINGING?), "Tag them below 👇", "Drop your thoughts below 👇", calgaryinsight.ca
  - Source line and map credit as listed in the package.
- The S4 code comment mentions "12:00", but nothing is drawn for it.
- No other text or figure appears in scene.js.

## Per-claim table
| # | Claim | Verdict | Evidence |
|---|---|---|---|
| C1 | Free fireworks over Prince's Island Park this New Year's Eve / DEC 31 / THU DEC 31 / FREE / captions / title "Calgary New Year's Eve 2026: Free Fireworks" | PASS | Event page: "free festivities ... on Dec. 31, 2026, starting at 7 p.m. And ending with a midnight fireworks show". Release: "a free evening of celebration on Dec. 31" and "fireworks light the sky over Prince's Island Park". Dec 31, 2026 is a Thursday. The City heads the page "New Year's Eve 2026", so the title's year is accurate, but see the REQUIRED flag on the title below. |
| C2 | Starts at seven / 7 PM / Eau Claire Plaza and Prince's Island Park | PASS | Event page: "7 p.m. to midnight \| Eau Claire Plaza and Prince's Island Park". Visit Calgary and Explore Downtown say the same. |
| C3 | "party" | PASS | City wording: "free evening of celebration", "free festivities", "a dance party with a live DJ". |
| C4 | Food trucks, skating, live DJ / SKATING: WEATHER PERMITTING | PASS | Event page: "food trucks, skating (weather dependent) and a dance party with a live DJ". "Weather permitting" means the same as "weather dependent". |
| C5 | Kids' countdown at eight / 8 PM / NEW THIS YEAR / FB "a new kids' countdown" | PASS | Release: "New this year, a special kids' countdown will be happening at 8 p.m." The event page, Visit Calgary and Explore Downtown agree. |
| C6 | Fireworks at midnight, timed to music on CJSW / MIDNIGHT / LAUNCHED FROM PRINCE'S ISLAND PARK / MUSIC ON CJSW 90.9 FM | PASS | Event page: "Midnight to 12:15 a.m. ... midnight fireworks launched from Prince's Island Park ... perfectly timed to music on CJSW 90.9 FM". |
| C7 | CTrain runs until four in the morning / 4 AM / CTRAIN · JAN 1 · REGULAR FARE / captions "runs late" | PASS | Both City pages: "Calgary Transit will be regular fare with extended service hours ... The CTrain will run until 4 a.m. on Jan. 1, 2027." (A separate City release the same day, "Calgary Transit fares changing for 2027", does not change the "regular fare" wording, and no fare amount is shown.) |
| C8 | FREE SHUTTLES 9 PM–1:30 AM | PASS | Both City pages: "free shuttle buses will run from 9 p.m. on Dec. 31, 2026, until 1:30 a.m. on Jan. 1, 2027". |
| C9 | Map: park outline, Eau Claire Plaza pin, CTrain lines | PASS (source fix optional) | The geo file has "Prince's Island Park" (parks) and 11 lrt lines from OSM and City Open Data, and the on-screen credit is correct. The cited address source (todocanada) is blocked and its evidence copy is a Cloudflare page. OSM puts Eau Claire Plaza at 51.0531, −114.0698 (bbox lon −114.0704 to −114.0688). The pin at 51.0529, −114.0707 is about 65 m west of that centre, just outside the plaza's west edge. That is about 40 px at the S1 zoom, so it is close enough. |
| C10 | "Who are you bringing? Tag them below." | PASS (n/a, not a fact) | It is a neutral sharing prompt with no leading or one-sided answer. |
| C11 | "SEND THIS TO YOUR NYE CREW" / "Send this to whoever you're ringing in the new year with" | PASS (n/a, not a fact) | It is a call to share. |

## Flags
### REQUIRED
1. **The YouTube title contains a figure ("2026").** It is accurate, but the rule for this audit is that captions and the title carry no numbers.
   - Fix: change the title to `Calgary New Year's Eve: Free Fireworks at Prince's Island Park | Calgary Right Now #shorts`.
   - Then update C1's "title" wording in the claims table to match.
   - The YouTube tag "Calgary New Year's Eve 2026" is a tag, not caption or title text, and can stay.
   - Note for the coordinator: the Dec 11 RIGHTNOW audit (round 2) passed "CPKC Holiday Train 2026" in a title. If Hassan's rule is meant to cover captions only, this flag can be downgraded to optional.

### Optional
2. **Caption question line.** Both captions say "Who are you bringing? Tag them below and drop your thoughts below 👇". It ends with the required phrase, but in lower case and with "below ... below". Suggested: `Who are you bringing? Tag them below. Drop your thoughts below 👇`. This keeps the exact "Drop your thoughts below 👇" string and still has the intentional "tag them" prompt.
3. **Skating caveat in captions.** The video shows "SKATING: WEATHER PERMITTING", but both captions say only "skating". Suggested: "skating (weather permitting)" in the Instagram and Facebook captions.
4. **Shuttle scope.** "FREE SHUTTLES 9 PM–1:30 AM" sits on a citywide CTrain map. The City's shuttles are only two loops: Jubilee Auditorium lot to Lot 59, and Max Bell Centre to Lot 59, about every 45 minutes. A viewer could read the chip as free shuttles home from anywhere. If the chip fits, use `FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM`. Otherwise keep it as is, since it is accurate as worded. It sits right under "REGULAR FARE", so the video does not imply that transit is free.
5. **C9 source hygiene.**
   - Replace the todocanada citation (blocked; the evidence copy is a Cloudflare page) with OSM: https://www.openstreetmap.org/way/1411670731 (Eau Claire Plaza, 51.0531, −114.0698).
   - Optionally move the pin to those coordinates (M.geo.xy(51.0531, -114.0698)).
6. **Caption length.** The Instagram caption is about 462 characters before the hashtags and the Facebook caption about 482, against the playbook's "about 300". The extra length comes from the required lines (link, follow and site lines), so this is a style note only.
7. **YouTube description.** It reuses the Instagram text, including "Tag them below" and "🔗 Link in bio". This was a stated design choice, so it is noted only.
8. **Informational, not facts.**
   - Facebook posting is an exception to section 12 ("Never Facebook"). It is documented as Hassan's request.
   - On a Tuesday the reel would normally be a TRIAL_REEL. The package chose a normal REEL and documented the reason.

### Checks passed
- **Number words vs figures:**
  - seven = 7 PM
  - eight = 8 PM
  - four in the morning = 4 AM (Jan 1)
  - midnight = MIDNIGHT
  - The narration has no digits and no a.m./p.m.
- **Misleading checks:**
  - Transit is never implied free: REGULAR FARE is shown, and the narration says only "runs until four".
  - Two sites are named everywhere, never one.
  - The 8 PM countdown is clearly labelled KIDS' COUNTDOWN, and midnight is the main show.
- **Captions:**
  - Instagram and Facebook captions contain no digits.
  - The Instagram first line is about "you".
  - The Facebook first line is a plain hook (Facebook formula).
  - Both have the question with "Drop your thoughts below 👇" (see optional 2).
  - Instagram has "🔗 Link in bio" and Facebook has "🔗 Link in the first comment".
  - Both have the follow line and the calgaryinsight.ca line on its own line.
- **Hashtags:**
  - Instagram: #yyc #calgary #yycevents (the "now" tag, from the playbook list) #CalgaryRightNow #yycNYE (5 tags).
  - Facebook: #Calgary #yyc #CalgaryRightNow #NewYearsEve (4 tags).
- **First comments:** the links resolve with HTTP 200, and the page names Prince's Island Park and Eau Claire.
- **Names:**
  - No person's name appears in the narration, screen, captions, title, thumbnail or first comments.
  - The mayor and the City staff quoted in the release are not mentioned.
  - The creator's name appears only in internal package notes, never in posted text.
- **Logos:** none drawn. The only logo is Calgary Insight's own header, from about 3 s. CJSW and CTrain appear as plain text, and the CTrain lines are plain coloured strokes.
- **Visual hook at frame 0:**
  - Fireworks are already bursting at frame 0 (show() offset 0.8 s).
  - DEC 31 is drawn at frame 0, mid-slam.
  - The first hook words are visible at 0.0 s (kinetic t0 −0.12).
  - The FREE stamp lands at about 0.3 s, and the voice starts at 0.25 s.
- **Closing on screen:** "WHO ARE YOU BRINGING?", "Tag them below 👇", "Drop your thoughts below 👇" and calgaryinsight.ca, held 1.6 s after the voice.
- **Length:** the estimated total is about 21.5 s (under 25 s), so there is no Follow pop-up, no end card and no spoken follow line. This is correct for under 2:00.
- **Title accuracy:** apart from the figure, "Calgary New Year's Eve: Free Fireworks at Prince's Island Park" is fully supported by C1 and C6.

## Verdict
All 11 claims pass. One REQUIRED flag remains: the figure "2026" in the YouTube title.

VERDICT: NOT APPROVED
