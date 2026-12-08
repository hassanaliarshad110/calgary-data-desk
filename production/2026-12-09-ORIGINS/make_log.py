"""python3 make_log.py METRICOOL_ID UUID PLANNER_URL -> appends the log entry to /home/claude/studio/log.json"""
import json, sys
sys.path.insert(0, '/home/claude/work')
import episode as E, posts as P, claims as CL
mid, uuid, planner = int(sys.argv[1]), sys.argv[2], sys.argv[3]
T = json.load(open('/home/claude/work/timing.json'))
asr = json.load(open('/home/claude/sp_out/asr_report.json'))['summary']
BASE = 'https://raw.githubusercontent.com/hassanaliarshad110/calgary-data-desk/social-media/social/calgary-origins-calgary-airport/'
WORD = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}
dates = {1: '2026-12-09', 2: '2026-12-10', 3: '2026-12-11', 4: '2026-12-12'}
pend = []
for n in range(1, 5):
    p = P.PARTS[n]
    pend.append(dict(part=n, file=f'calgary-airport-part{n}.mp4', raw_url=BASE + f'calgary-airport-part{n}.mp4', thumbnail_url=BASE + f'calgary-airport-part{n}-thumb.jpg',
        providers=[{'network': 'instagram', 'type': 'REEL', 'showReelOnFeed': True}, {'network': 'facebook', 'type': 'REEL'},
                   {'network': 'youtube', 'type': 'short', 'title': p['title'], 'category': 'EDUCATION', 'madeForKids': False, 'tags': ['Calgary', 'Calgary history', 'Calgary airport', 'YYC', 'Calgary Insight Origins', 'CalgaryInsightOrigins']}],
        caption_without_link=f"{p['hook']}\n{p['body']}\n{p['q']}", hashtags=P.HASHTAGS, follow_line=P.FOLLOW,
        first_comment=P.first_comment(n, 'facebook'), first_comment_instagram=P.first_comment(n, 'instagram'), first_comment_youtube=P.first_comment(n, 'youtube'),
        post_at=f'{dates[n]}T10:00', link_to=mid,
        note="Section 7b layout: Instagram/YouTube caption gets '▶ Full film: https://youtu.be/<id>' + '🌐 More Calgary stories, studies and analysis: calgaryinsight.ca' + follow line; Facebook is its own post with '▶ Full film on our YouTube channel: Calgary Insight' and the YouTube link as line 1 of firstCommentText, then first_comment. No AI labels (instagramData.isAiGenerated false, youtubeData.isAiGeneratedContent false); videoThumbnailUrl = thumbnail_url.",
        length_s=round(T['parts'][str(n)], 1), status='pending_link'))
entry = dict(date='2026-12-09', slot='ORIGINS', type='origins', category='Calgary Origins', series='Calgary Insight Origins', title=E.TITLE,
    topic_used="1914-2018: Calgary's first airport in Bowness (1914, grass strip and a hut that was hangar and terminal, about 10 km NW of downtown); Katherine Stinson at the 1918 Calgary Industrial Exhibition (4th US woman pilot licence; Curtiss Special built 1917; Dec 1917 San Diego-San Francisco non-stop, ~980 km converted); July 9, 1918 airmail (reported 259 letters), forced landing on a farm that now borders the airport's north edge, back to Calgary, along the railway, Edmonton just after 8 p.m., western Canada's first airmail; Fred McCall (in Calgary from 1906; 37 victories per Glenbow; DSO, MC and bar, DFC; McCall Aero, Wop May, barnstorming; opened the 1919 Exhibition landing on the infield; July 5, 1919 stall over the grounds with the manager's two sons, chose the merry-go-round over the midway, nobody hurt, 25 cents to see it; Curtiss Jenny replica at The Hangar Flight Museum; nitroglycerin flight from Shelby, Montana); Renfrew municipal airport by 1929, Renfrew Air and the Rutledge Hangar (folded 1931; provincial historic site; hangars still used); 1938 move to the northeast, McCall Field; TCA hangar; 1940 federal takeover, 4 runways and 5 hangars; BCATP drill hall (No. 37 SFTS), No. 3 SFTS at Currie Barracks, No. 2 Wireless School at Heritage Hall SAIT, 131,000+ trained nationally; 1943 US refuelling base for Alaska flights; return to the City; McCall died Jan 22, 1949; Marilyn Monroe 1953; 1956 terminal obsolete with jets; 1966 sale to Transport Canada for $2 million; 1977 terminal; Calgary Airport Authority July 1, 1992, $4 billion+ invested; 2014 parallel runway, more than 4 km, longest in Canada; Oct 31, 2016 renovated and modernized international terminal; WestJet's 2018 centenary airmail flight (259 letters).",
    changed_from_calendar=None,
    central_figure="Calgary's first airport (1914, Bowness) was a small grass strip and a hut that served as hangar and terminal; the airport has been in the northeast since 1938 (YYC, Our Story)",
    sources=sorted(set(v[3] for v in CL.C.values()) | {'https://en.wikipedia.org/wiki/Calgary_International_Airport'}),
    package='packages/2026-12-09-ORIGINS-calgary-airport.md', production='production/2026-12-09-ORIGINS/',
    identity="Storyteller lead (painted parallax prairie airfields: 1914 strip and hut, 1918/1919 fairground and carousel, Renfrew's Rutledge Hangar, McCall Field at war, 1956/1977/2016 terminals, jet climb-out) + Data Explainer counters and a top-down runway build + Civic Analyst document cards, schematic route maps (1918 airmail along the railway; 1943 Alaska route) and real Calgary maps (Bowness, Renfrew and the airport outlines, cumulative route line); library: MUS-001 documentary bed; synthesised engine and jet effects",
    link="https://calgaryinsight.ca/communities/?utm_source=<platform>&utm_medium=social&utm_campaign=origins-calgary-airport-part-<n>",
    link_check="WebFetch of calgaryinsight.ca refused in this run (PROVENANCE_REQUIRED; the shell proxy also refuses the host), as in earlier runs; page confirmed from the site generator on main (web/seo_pages.py writes communities/index.html).",
    audit=dict(rounds=2, claims_checked=len(CL.C), verdict='APPROVED', report='audits/2026-12-09-ORIGINS.md'),
    narration=dict(lane='studio-probe', voice='af_heart', speed=0.92, asr_mean_acc=asr['v']['mean_acc'], lines=asr['v']['lines'], check_lines_note="0 film lines flagged; the CTA line flagged only because the listen-back model wrote 'calgaryinsight.ca'; Bowness heard as 'bonus' (already fixed in the voice list), Rutledge heard as 'ruttle' once and correctly once (Kokoro default phonemes ɹˈʌɾəldʒ checked); pauses closed by the flow check in 20 lines", lexicon_added=[]),
    length_s=round(T['total'], 1), chapters=T['chapters'],
    video_path='social-media/social/calgary-origins-calgary-airport/calgary-airport-film.mp4, calgary-airport-part1..4.mp4 (+ thumbnails)',
    qc=json.load(open('/home/claude/work/qc.json')),
    website="not added: this run's task forbids touching main/the website (playbook section 8 website step skipped; Hassan can add the film card by hand)",
    status='done', blocked_reason=None,
    posted=[dict(metricool_id=mid, uuid=uuid, plannerUrl=planner, providers=['youtube-video'], file='calgary-airport-film.mp4', publish_at='2026-12-09T09:30', status='scheduled', thumbnail=BASE + 'calgary-airport-thumb-yt.jpg')],
    pending_link=pend)
L = json.load(open('/home/claude/studio/log.json')); L.append(entry)
json.dump(L, open('/home/claude/studio/log.json', 'w'), indent=1, ensure_ascii=False); print('logged', len(L))
