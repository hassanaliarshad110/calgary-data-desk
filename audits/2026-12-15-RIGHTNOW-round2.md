# Audit, round 2: 2026-12-15 RIGHTNOW "Free New Year's Eve fireworks: send this to your crew"

Auditor: independent subagent (did not write the package or see it before this round). Date: Mon Dec 14, 2026.
Package: packages/2026-12-15-RIGHTNOW-nye-fireworks.md. Scene: production/2026-12-15-RIGHTNOW-nye-fireworks/scene.js. Round 1: audits/2026-12-15-RIGHTNOW-round1.md.
Nothing in the package or the scene was edited.

## 1. Sources re-opened live (curl, Dec 14, 2026)
| URL | HTTP | Notes |
|---|---|---|
| https://newsroom.calgary.ca/ring-in-2027-with-fireworks-music-and-celebration | 200 | Dated "Calgary, 14 December 2026, 09:58 America/Edmonton". Its visible text is identical to the evidence copy; only page markup differs. |
| https://www.calgary.ca/events/new-years-eve.html | 200 | Heading "New Year's Eve 2026". Its visible text is identical to the evidence copy (170,094 vs 169,866 bytes, with the difference in markup only). The 2025 event appears only under "Highlights from New Year's Eve 2025", which the package does not use. |
| https://calgaryinsight.ca/visit/river/ | 200 | Byte-identical to the evidence copy. It names "Prince's Island Park" and says "Reach it by footbridge from Eau Claire." |
| https://calgaryinsight.ca/visit/river/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now (IG + YT first comment) | 200 | Same page. |
| https://calgaryinsight.ca/visit/river/?utm_source=facebook&utm_medium=social&utm_campaign=calgary_right_now (FB first comment) | 200 | Same page. |
| Secondary sources cited in C1/C9: visitcalgary.com NYE page, exploredowntownyyc.com holiday-magic, openstreetmap.org/copyright, data.calgary.ca | 200 each | |
| OSM way 1411670731 (Nominatim lookup) | 200 | "Eau Claire Plaza", centre 51.0531048, −114.0697731. Bounding box: lat 51.05239 to 51.05391, lon −114.07036 to −114.06882. |

Every figure in the package is for Dec 31, 2026 going into Jan 1, 2027. Both City pages say "Ring in 2027", give dates "Dec. 31, 2026" and "Jan. 1, 2027", and the release is dated Dec 14, 2026. No figure from last year's event is used.

Weekdays (computed): Dec 31, 2026 is a Thursday, Dec 15, 2026 a Tuesday, Dec 30, 2026 a Wednesday and Jan 1, 2027 a Friday.

## 2. Round-1 fixes: all made
| Round-1 item | Status |
|---|---|
| REQUIRED: no figure in the YouTube title | **Done.** The title is now "Calgary New Year's Eve: Free Fireworks at Prince's Island Park \| Calgary Right Now #shorts", with no digits. C1's title wording was updated to match. |
| Opt 2: caption question | **Done.** Both captions read "Who are you bringing? Tag them below. Drop your thoughts below 👇", which contains the exact required string. |
| Opt 3: skating caveat in captions | **Done.** Both captions say "skating (weather permitting)". |
| Opt 4: shuttle scope | **Done.** The package and scene.js both have the chip "FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM". |
| Opt 5: C9 source hygiene and pin | **Done.** C9 now cites OSM way 1411670731. The todocanada citation is gone from the claims table. In scene.js, `EAU = M.geo.xy(51.0531, -114.0698)`, which matches the OSM centre. |
| Owner's name removed from package notes | **Done.** A search for the owner's name, Farkas, Chudyk, Kaquitts and Jennifer finds no match in the package or scene.js. The package mentions "the mayor's quote is not used" only as an internal note and gives no name. |

## 3. scene.js vs package
- **Narration:** the 6 lines in scene.js equal package lines 0–5 word for word (checked by program: 6 of 6 True). None of them contains a digit, "a.m." or "p.m.".
- **On-screen strings drawn in scene.js** all appear in the package's on-screen list:
  - DEC 31, FREE
  - "Send this to your NYE crew" (shown in upper case, because `M.kinetic` upper-cases by default; engine line 118)
  - "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK"
  - "THU DEC 31 · 7 PM", "PRINCE'S ISLAND PARK", "EAU CLAIRE PLAZA", "N ↑"
  - FOOD TRUCKS, SKATING, LIVE DJ, "SKATING: WEATHER PERMITTING"
  - "8 PM", "KIDS' COUNTDOWN", "NEW THIS YEAR", plus the faint 3/2/1 decoration
  - "MIDNIGHT", "MUSIC ON CJSW 90.9 FM", "LAUNCHED FROM PRINCE'S ISLAND PARK"
  - "4 AM", "CTRAIN · JAN 1 · REGULAR FARE", "FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM", "GETTING HOME"
  - "Who are you bringing?", "Tag them below 👇", "Drop your thoughts below 👇", "calgaryinsight.ca"
  - The source line, plus the map credit on S1 and S5.
- No other text or figure is drawn. The "12:00" in the S4 code comment is not rendered.
- **Geo file:** it contains "Prince's Island Park" in its parks and 11 lrt lines. The on-screen map credit is correct.

## 4. Per-claim table
| # | Claim | Verdict | Evidence (live, Dec 14, 2026) |
|---|---|---|---|
| C1 | "Free fireworks over Prince's Island Park this New Year's Eve" / DEC 31 / THU DEC 31 / FREE / captions / title | PASS | Event page: "Ring in 2027 with free festivities at Eau Claire Plaza and Prince's Island Park on Dec. 31, 2026, starting at 7 p.m. And ending with a midnight fireworks show." Release: "fireworks light the sky over Prince's Island Park". Dec 31, 2026 is a Thursday. |
| C2 | Starts at seven / 7 PM / Eau Claire Plaza and Prince's Island Park | PASS | Event page: "7 p.m. to midnight \| Eau Claire Plaza and Prince's Island Park". Release: "starting at 7 p.m." |
| C3 | "party" | PASS | City wording: "a free evening of celebration", "free festivities", "a dance party with a live DJ". |
| C4 | Food trucks, skating, live DJ / SKATING: WEATHER PERMITTING / captions "skating (weather permitting)" | PASS | Event page: "food trucks, skating (weather dependent) and a dance party with a live DJ". Release: "local food trucks, skating and a dance party with a live DJ". |
| C5 | Kids' countdown at eight / 8 PM / NEW THIS YEAR / FB "a new kids' countdown" | PASS | Release: "New this year, a special kids' countdown will be happening at 8 p.m." Event page: "a special kids' countdown at 8 p.m." |
| C6 | Fireworks at midnight, timed to music on CJSW / MIDNIGHT / LAUNCHED FROM PRINCE'S ISLAND PARK / MUSIC ON CJSW 90.9 FM | PASS | Event page: "Midnight to 12:15 a.m. ... midnight fireworks launched from Prince's Island Park. This dazzling show will be perfectly timed to music on CJSW 90.9 FM." |
| C7 | CTrain until four in the morning / 4 AM / CTRAIN · JAN 1 · REGULAR FARE / captions "runs late" | PASS | Both City pages: "Calgary Transit will be regular fare with extended service hours ... The CTrain will run until 4 a.m. on Jan. 1, 2027." |
| C8 | FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM | PASS | Both City pages: "free shuttle buses will run from 9 p.m. on Dec. 31, 2026, until 1:30 a.m. on Jan. 1, 2027 ... All shuttles stop at Lot 59 (200 Memorial Dr. N.W.)". There are two routes, from the Jubilee Auditorium lot and from Max Bell Centre, each running to and from Lot 59. |
| C9 | Map: park outline, Eau Claire Plaza pin, CTrain lines | PASS | The pin is at 51.0531, −114.0698, the OSM centre of way 1411670731, inside its bounding box. The park polygon and lrt lines come from the geo file. The credit "Map data © OpenStreetMap contributors · City of Calgary Open Data" is shown. |
| C10 | "Who are you bringing? Tag them below." / caption question | PASS (n/a, not a fact) | It is a neutral, open sharing prompt and not leading. |
| C11 | "SEND THIS TO YOUR NYE CREW" / "Send this to whoever you're ringing in the new year with" | PASS (n/a, not a fact) | It is a call to share. |

Number words vs figures: seven = 7 PM; eight = 8 PM; four in the morning = 4 AM (Jan 1); midnight = MIDNIGHT. All match.

## 5. Flags

### REQUIRED
None.

### Checks passed
- **Nothing outside the claims table:**
  - "GETTING HOME" and "N ↑" are labels, not claims.
  - The source line's "Dec 14, 2026" is the verified release date.
  - "Calgary Insight" is our own header.
  - The first comment's "Prince's Island to Eau Claire" is supported by the linked page and the link check.
- **No figures** in the Instagram caption, the Facebook caption, the YouTube title or the first-comment text (program check: no digits). The tag "Calgary New Year's Eve 2026" is a YouTube tag, not title or caption text.
- **Misleading implications:**
  - Free transit: never implied. "REGULAR FARE" is on screen, the narration says only "runs until four", and the captions say "runs late".
  - One site: both sites are named in narration line 1, on S1, in both captions and in the first comment.
  - Kids' countdown: it is labelled "KIDS' COUNTDOWN" at 8 PM, and MIDNIGHT is the main show.
  - Shuttles: the chip now says "TO LOT 59", so they cannot be read as citywide.
- **Caption parts:**
  - Instagram's first line is about "you" ("Send this to whoever you're ringing in the new year with 🎆"), with no headline and no year.
  - Facebook's first line is a plain hook, which is the Facebook formula (PLAYBOOK 0d.1; the "about you/today" rule is for Instagram).
  - Both captions have the question with the exact "Drop your thoughts below 👇".
  - Instagram has "🔗 Link in bio"; Facebook has "🔗 Link in the first comment".
  - Both have the follow line and the "More Calgary stories, studies and analysis: calgaryinsight.ca" line on its own line.
  - Instagram hashtags: #yyc #calgary #yycevents (the "now" tag) #CalgaryRightNow #yycNYE, which is 5.
  - Facebook hashtags: #Calgary #yyc #CalgaryRightNow #NewYearsEve, which is 4.
- **Closing question** "Who are you bringing?" is neutral. "Tag them below 👇" with "Drop your thoughts below 👇" is intentional.
- **Names:** no person's name appears in the package, captions, title, thumbnail, first comments or scene. The mayor, the City staff member and the Elder named on the City pages are not used.
- **Logos:** none drawn except our own Calgary Insight header, from 3 s. CJSW and CTrain appear as plain text, and the CTrain lines are plain coloured strokes.
- **Visual hook at frame 0:**
  - `show(c, t + .8)` means bursts are already open at t = 0.
  - DEC 31 is drawn at frame 0, mid-slam at scale 1.12.
  - The kinetic hook has t0 −0.12, so its first words are visible at 0.0 s.
  - The FREE stamp lands at about 0.3 s, and the voice starts at 0.25 s.
  - The hook is 6 words.
- **On-screen closing CTA:** WHO ARE YOU BRINGING?, Tag them below 👇, Drop your thoughts below 👇 and calgaryinsight.ca all appear in the last frame, which is held for a 1.6 s tail.
- **Length:** with the default durations the total is about 21.5 s. That is under 2:00, so there is no end card and no spoken follow line, which is correct.

### Optional
1. **Ending length (PLAYBOOK section 3: "from the closing question to the last frame, 4 seconds at most"; hold about 1.5 s).**
   - S6 lasts line 5's duration plus the 1.6 s tail. With the default 2.4 s that is exactly 4.0 s.
   - Fix: after voicing, confirm in durs.json that line 5 is 2.4 s or less. If it is longer, set `tail: 1.5` in `M.script(..., { lead: .25, gap: .2, tail: 1.6 })`.
2. **Facebook caption: "The CTrain runs late so everyone gets home."** This reads slightly as a promise. The City says "to help everyone get home safely".
   - Fix: "The CTrain runs late to help everyone get home."
3. **Stale evidence file.** evidence/todocanada_nye.html is a Cloudflare challenge page and is no longer cited.
   - Fix: delete it, or rename it `todocanada_nye_BLOCKED.html` so nobody relies on it later.
4. **Thumbnail word count.** The thumbnail has about 14 words (hook 6, DEC 31, FREE, a 5-word chip), against the playbook's "no more than about 8 words".
   - Fix: drop the chip "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK" from the thumbnail render only, and keep it in the video.
   - This is a style note, not a fact issue.
5. **Carried from round 1:**
   - Caption lengths are over the "about 300 characters" guidance, because of the required link, follow and site lines.
   - The YouTube description reuses the Instagram text, including "Link in bio". Both are documented design choices and are noted only.
6. **Before scheduling and on Dec 15:** re-open calgary.ca/NYE for any change to the time, location or transit hours, or a cancellation. The package already lists this check.

## Verdict
All 11 claims pass. The round-1 REQUIRED fix and every optional fix listed in Audit history were made, and no REQUIRED flag remains.

VERDICT: APPROVED
