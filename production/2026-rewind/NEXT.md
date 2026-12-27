# 2026 Rewind: what is left (status blocked-by-audit, Dec 27, 2026)

Ready: package with the audited script (round-3 fixes applied), claims table, YouTube text, 3 audit rounds (audits/2026-12-29-REWIND.md),
scene code for both formats (scene.js; `--param format=wide`; `--param thumb=1` for the covers), map data (canada_geo.json from Natural Earth),
TTS lines (tts_lines.json, narration_check OK), both thumbnails (2026-rewind-thumb.jpg 1080x1920, 2026-rewind-thumb-yt.jpg 1280x720),
still checks (sheet_v.jpg, sheet_w.jpg, chk_*.jpg; durations still estimated).

Not done (PLAYBOOK 3b.4: no narration/render after a 3rd round without APPROVED):
1. Approval: a fresh independent audit of the fixed line 14 ("And Calgary? Water restrictions lifted, a Grey Cup, and the Snowbirds' last public Tutor flight.") and chip, or Hassan's go-ahead.
2. Narration: copy tts_lines.json to studio-probe probe/tts_lines.json, push, pull durs.json, check asr_report (Summerland, Jeremy Hansen, Paul Martin, Quebec).
3. Put the measured durations in scene.js (window.DURS / DURS), re-check stills, render both formats (render.py --workers 2), cues: render.py --cues-out cues.json, mix: sfx.py mix --music pulse --music-gain -18, mux, contact sheets.
4. Push MP4s + thumbs to studio-videos/2026-rewind/, schedule in Metricool (Dec 29 had no posts scheduled at 15:45 UTC Dec 27): IG Reel + FB Reel 11:00 (FB first comment https://calgaryinsight.ca/?view=videos&utm_source=facebook&utm_medium=social&utm_campaign=2026-rewind), YouTube video 13:00 (NEWS_POLITICS, public, madeForKids false, isAiGeneratedContent false, chapters, ~12 tags), YouTube Short 18:00.
5. Website card on main (ui/index.html, like vid-warmnov14), log.json posted items, playlists.md.
Note: YouTube chapters need at least 10 s each, so the description uses five chapters grouped by months, not one per month.
