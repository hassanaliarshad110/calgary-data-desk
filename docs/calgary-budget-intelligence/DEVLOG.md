# Development log

2026-11-11, from about 09:40 to 11:00 UTC, in the order below. Production stayed at `main` = `ff42583` throughout. Nothing was pushed to `main`; no Website build was started, cancelled or changed.

## Phase A: audit, backup, baseline

| Step | Result |
|---|---|
| Recorded production: commit, tree, file count, the run that published it | `ff42583`, tree `ba8f1f74`, 330 files, run 42977312843 |
| Inventory of workflows, schedules, scheduled tasks and their last runs | 4 workflows on `main`, 7 scheduled tasks; all healthy |
| Backup through the repository's own Backup workflow (manual run) | run 42997418780 succeeded; artifact `backup-7`, kept to 2027-02-09 |
| Backup branch on GitHub | `backup/pre-budget-intelligence-20261111` = `ff42583` |
| Independent bundle and source archive, with checksums | verified |
| **Restore test**: clone from the bundle, compare with production | identical commit, tree and files |
| Snapshot of the production build and the City's source files, fetched through a read-only Actions probe (`site-check-21` → `fetched-21`) | 847-file manifest; production data; the 792-page PDF; open-data metadata |
| Baseline smoke test: 26 screens × desktop and phone | 52 of 52 shown, 0 script errors |
| Financial data availability | no year has both budget and actual; no operating actuals as open data |
| **Gate:** backup restorable, baseline recorded | passed; development allowed to start on an isolated branch |

## Phase B: the business-case dataset

| Step | Result |
|---|---|
| Parsed the contents (pages 2–10) | 384 cases, 6 sections; 3 lines without dot leaders handled |
| Parsed both layouts | 124 operating, 260 capital |
| First run found 42 unread rows (starred labels on tables with City notes) | fixed; 0 problems |
| Performance-measure text was read wrongly when it ran over several lines (the City centres it on the label) | fixed and re-checked on 8 cases |
| Strict checks built into the tool (titles, page numbers, totals, priorities, splits) | all pass |
| Second reading with pypdf | 1,152 of 1,152 rows agree |
| Two pages rendered and compared by eye | match |
| Reconciliation with open data | within 0.07% each year |

## Phase C: the screen

| Step | Result |
|---|---|
| Section, tab, script and stylesheet wired in; registry and search entries | 31 lines in 3 existing files |
| 11 sections, map, explorer, simulator, in-browser checks | built |
| Decision: hook navigation by wrapping `window.show` in the new script | `ui/app.js` left untouched |
| Decision: do not copy the City's descriptions, benefits and risk text | link to each page instead; flagged for the owner |
| Decision: use the 2027–2030 dataset for 2027–2030 capital, and show the disagreement with the older dataset | recorded in Data checks |

## Phase D: review and fixes

| Found | Fixed |
|---|---|
| Case figures table overflowed into the facts column | wrapped and constrained |
| Explorer scrolled sideways on a phone | rebuilt as a reflowing list |
| Figure labels squeezed on narrow screens | label wraps above the status |
| "$0.0M" shown for nil amounts | shown as a dash |
| "1 positions" | singular handled |
| Wording on "ongoing" amounts said the document did not define them | re-read the City's own notes (cases 124 and 293 add the yearly figures); wording corrected |
| File date shown in raw form | stored as a date |
| Section rail was not reachable from site search | given the same role the site's other switchers use |

## Phase E: validation and regression

| Step | Result |
|---|---|
| `tools/budget_intel_check.py` on production data | 15 pass, 4 notes, 1 gap, 0 failures |
| Smoke test, all screens, after | 54 of 54 shown, 0 errors; existing screens unchanged |
| Failure handling, 7 scenarios | 0 errors; clear messages; no invented figures |
| 40 interaction tests | 40 pass |
| Offline build step, `main` against development | 233 of 235 files identical; bundle equals production plus the new block |
| The two changed build steps run offline on both branches | production reproduced; additions only |
| Found a defect in the live site's search box | documented, not changed |

## Phase F: refresh integrity and package

| Step | Result |
|---|---|
| Workflows on the development branch against `main` | byte-identical |
| Scheduled tasks listed again | the same 7, same schedules |
| `main` on GitHub | still `ff42583` |
| Review package written | this folder |
| **Approval gate** | stopped; waiting for the owner |

## Second stage (November 11, from about 11:10 UTC; this entry written about 16:25 UTC): the owner's two instructions and the independent verification

| Step | Result |
|---|---|
| Data Genie and the Data Scientist made aware of the new data (owner's instruction) | `budget_intel.py`; the dashboard tool's section `budget_intelligence`; a report topic; a method note; a suggested question. Tried in the layout the website ships to the browser: 23 of 23 checks |
| Commercial opportunity removed from the plan (owner's instruction) | removed from the reports and from the review page kept outside the repository |
| Evidence gathered by read-only runs on separate branches (`site-check-22`) | backup downloaded, checksummed and restored on a fresh machine; run records; the City's PDF and both open datasets downloaded again |
| Financial reconciliation worked out again from the raw sources | `FINAL-VERIFICATION/1-FINANCIAL-RECONCILIATION.md` |
| Every case read a third time (pdfplumber, by position on the page) | 8,048 comparisons, 0 differences; 21 planted errors all reported |
| Forty requests read by eye from pictures of the City's pages | all agree; found a City note worded differently (request 124) |
| New field: the full one-time amount stated in the City's note | 17 requests; no existing value changed |
| Two checks on the screen made more informative; one sentence corrected | worked out from the day's data |
| User-experience audit (89 checks) | first run: 5 failed (keyboard focus lost; slider without a label). Fixed; 89 of 89 |
| Security checks (static and in a running copy) | one weakness closed (links are only made to http or https addresses); 15 of 15 |
| Regression on the final files | 54 of 54 screens open without error; 40 of 40 interaction checks; 7 failure scenarios without a script error |
| The morning refresh during this work | Website run 43011014041, started by the scheduled backup-refresh task at 11:19 UTC, finished successfully at 12:40 UTC from `main` at `ff42583`; not started or touched by this work |
| Full build of the branch as a read-only job (no publishing step, no secrets, no cache saved) | runs after this commit on the separate branch `site-check-23`; result to be added to finding 3.7b |
| `main` on GitHub | still `ff42583`; nothing merged, nothing deployed |
| **Approval gate** | stopped; waiting for the owner |

## Publication (November 11, 2026)

| Step | Result |
|---|---|
| Owner's approval | given in the chat at 16:32 UTC on November 11, 2026, in answer to the question "Do you approve publishing these changes to the live website?" |
| `main` before the merge | `ff42583`, where it was before development started |
| The repository's own checks, run on the live site's data just before the merge (read 16:34 UTC) | 15 pass, 5 to know, 1 gap, 0 failed; the live site at that moment was the build of 05:39 Calgary time (83 steps, 0 failed) |
| Merge | the development branch (`27db3be`) as one commit on `main`; the four workflow files are unchanged |
| Website build | run 43059929407, 16:36 to 17:33 UTC: success; live from 17:32 UTC (script bundle `site.0c52be4945.js`) |
| The live site checked (read-only job, branch `fetched-25`) | the four new files are byte-for-byte the repository's; 83 of 83 build steps; 54 of 54 screens on desktop and an emulated phone with no script error or failed request; 89 of 89 user-experience checks; 40 of 40 interaction checks; data checks on the live data 15 pass, 5 to know, 1 gap, 0 failed; the assistants' tool on the live files 23 of 23 |
| Full build of the branch before the merge (finding 3.7b) | 83 of 83 steps, the same steps as the live build; now PASS |
| The sentence about paid ideas (finding 4.9b) | the branch was merged as one squashed commit, so it is not in `main`'s history; it remains only on the development branch |

## 2026-12-11: Council's decision on the 2027–2030 budget recorded and published

Owner's request: show what Council actually approved. Owner's approval to publish: given in the chat on December 11, 2026.

- Sources read (read-only jobs site-check-43 and site-check-44, output on fetched-43 and fetched-44): the City's news release of December 10 (Council approved the budget; $6 billion operating in 2027; $20 billion capital over 2027 to 2030 including $13 billion new; 2027 municipal property tax revenue +12.9% against 15% proposed; total property tax +6.1%; typical home +$37 a month); Councillor Schmidt's voting record on calgary.ca (amendments to December 7, with request numbers); the Calgary Herald, LiveWire Calgary and The Sprawl (2028 to 2030 tax figures, the vote, amendments of December 9 and 10).
- Not yet published by the City, searched December 11: the approved amount of each request (the approved budget document is due in early 2027), minutes and summaries of proceedings for December 4, 7, 9 and 10, and an update of the 2027–2030 Budget open data (rows last updated November 10). Request amounts therefore stay as proposed and are labelled so.
- The City reissued the business-case PDF on November 16 (sha256 14af05b2…). Re-extracted: no case, amount, position or category changed; the independent second reading agreed on 8,048 of 8,048 values. Only the file's source, note and status fields changed.
- Added ui/budget-intel/council-decision.json (kept by hand; 34 amendments, 13 lines of the City's release, every line with its source) and the section "Council decision"; each request shows the amendments that name it; filters "Named in an amendment" and "Changed by an amendment"; an export column; the approved tax path on Revenue and tax; the simulator starts at the approved figure. City budget screen: "What Council approved" above the proposed figures (data/budget_2027.json, new approved block). Data Genie: part="decision"; each case carries council_decision. Checks: tools/budget_intel_check.py checks the decision file and that both screens give the same approved figures.
- Preview (site-check-46, local build, other files from the live site): data checks 0 FAIL; assistants 25/25; ux 89/89; interaction 40/40; security 15/15; failure handling with each file missing; every screen loaded with no errors. The evidence scripts were updated for the twelfth section.
- Backup before publishing: Backup run 48742811509, artifact backup-40 (sha256:958e3fca…, kept to March 11, 2027); branch backup/pre-budget-approved-20261211 at 228b97a. A restore from the bundle was not tested this time (UNVERIFIED).
- Published: squash-merged to main as ce535ef (identical tree to the development branch budget-approved-2026-12). Website run 48744215692 succeeded; the live site served the new files from 09:51 UTC.
- Live checks (site-check-47, output on fetched-47): the served business-cases.json and council-decision.json are identical to the repository; the live build has 84 steps with 0 failed; data checks on the live data 0 FAIL; the assistants' test on the live files 25/25; 56 screen loads (desktop and an emulated phone) with no errors; ux 89/89 against https://calgaryinsight.ca; no sideways scrolling and no script errors in the pictures of the changed screens.
- Rollback: one git revert of ce535ef and one build.
- Open: record each request's approved amount when the City publishes it; replace news-reported figures with City figures when the minutes and the approved budget document appear; confirm the next morning's scheduled refresh. Not verified: real phones, screen readers.
