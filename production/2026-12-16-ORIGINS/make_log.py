"""python3 make_log.py METRICOOL_ID UUID PLANNER_URL -> appends the log entry to /home/claude/studio/log.json"""
import json, sys
sys.path.insert(0, '/home/claude/work')
import episode as E, posts as P, claims as CL
mid, uuid, planner = int(sys.argv[1]), sys.argv[2], sys.argv[3]
T = json.load(open('/home/claude/work/timing.json'))
asr = json.load(open('/home/claude/sp_out/asr_report.json'))['summary']
SLUG = 'calgary-origins-ogden-shops'
BASE = f'https://raw.githubusercontent.com/hassanaliarshad110/calgary-data-desk/social-media/social/{SLUG}/'
dates = {1: '2026-12-16', 2: '2026-12-17', 3: '2026-12-18', 4: '2026-12-19'}
TAGS = ['Calgary', 'Calgary history', 'Ogden Shops', 'Ogden Calgary', 'Canadian Pacific', 'Calgary Insight Origins', 'CalgaryInsightOrigins']
pend = []
for n in range(1, 5):
    p = P.PARTS[n]
    prov = [{'network': 'instagram', 'type': 'REEL', 'showReelOnFeed': True},
            {'network': 'youtube', 'type': 'short', 'title': p['title'], 'category': 'EDUCATION', 'madeForKids': False, 'tags': TAGS}]
    if n == E.FACEBOOK_PART: prov.insert(1, {'network': 'facebook', 'type': 'REEL', 'own_post': True})
    item = dict(part=n, file=f'ogden-shops-part{n}.mp4', raw_url=BASE + f'ogden-shops-part{n}.mp4', thumbnail_url=BASE + f'ogden-shops-part{n}-thumb.jpg',
        providers=prov,
        caption_without_link=f"{p['hook']}\n{p['body']}\n{p['q']}",
        caption_instagram_without_link=f"{P.IG_HOOK[n]}\n{p['body']}\n{p['q']}",
        hashtags=P.HASHTAGS, hashtags_instagram=P.IG_HASHTAGS, follow_line=P.FOLLOW,
        first_comment=P.first_comment(n, 'facebook'), first_comment_instagram=P.first_comment(n, 'instagram'), first_comment_youtube=P.first_comment(n, 'youtube'),
        post_at=f'{dates[n]}T10:00', link_to=mid,
        note="Section 7b layout: Instagram/YouTube caption gets '▶ Full film: https://youtu.be/<id>' + '🌐 More Calgary stories, studies and analysis: calgaryinsight.ca' + follow line (Instagram uses caption_instagram_without_link and hashtags_instagram, PLAYBOOK 0d). No AI labels (instagramData.isAiGenerated false, youtubeData.isAiGeneratedContent false); videoThumbnailUrl = thumbnail_url.",
        length_s=round(T['parts'][str(n)], 1), status='pending_link')
    if n == E.FACEBOOK_PART:
        item['facebook_note'] = ("Facebook: this is the episode's ONE Reel (PLAYBOOK 0d rule 4): 'this Calgary railway shop built naval guns' is a Calgary place people drive past + one surprise (0b.2b). "
                                 "Own Metricool post, provider facebook only, same caption with '▶ Full film on our YouTube channel: Calgary Insight' (no URL); firstCommentText = '▶ Full film: https://youtu.be/<id>' then first_comment.")
    else:
        item['facebook_note'] = "Facebook: one Reel per episode, PLAYBOOK 0d rule 4 (Part 3 is this episode's Facebook Reel); this part goes to Instagram and YouTube only"
    pend.append(item)
entry = dict(date='2026-12-16', slot='ORIGINS', type='origins', category='Calgary Origins', series='Calgary Insight Origins', title=E.TITLE,
    topic_used="Ogden Shops, southeast Calgary, 1911-2017: Dec 1911 CPR-City agreement for a facility outside the city limits of the time ($2 million locomotive and car shops); 1913 article: about 7 km (4.5 mi, converted) east of Calgary, practically on the open prairie; ground broken Apr 1, 1912; Westinghouse, Church, Kerr & Co.; ~2 million kg of steel in 11.5 months; bunkhouses of 32 men, mess for ~400; erecting shop 778 ft (237 m, 'more than 230 m'), 35 bays; 200 ft (~60 m) chimney; named after VP finance and accounting I.G. Ogden, oldest living officer; locomotive shop in full operation by Mar 17, 1913; 12 buildings and 1,200 men (Harry Sanders); Dec 31, 1912 Ogden streetcar with free rides (to 1950; route 24 'Ogden' today); Ogden Hotel 1912 by the Calgary Brewing and Malting Co. (3 storeys, 64 bedrooms), Red Cross convalescent home Oct 1915-1919, provincial hostel from 1935, Alyth Lodge 1970, Victory Manor today; Millican named for W.J. Millican; self-contained town; ~1,400 men early; Hong Lee Laundry in the Ogden Block; Depression 600 staff, 10 days a month; WWII: refitted early 1941, first gun Nov 1941 to Halifax, Angus Shops built Valentine tanks, 3,000+ guns and 1,650 mounts (VAC), 12-pounder, 105 mm howitzers, Battle of the Atlantic, 2,000-2,500 workers (estimates), back to locomotives Aug 1945, an Ogden-built 12-pounder at 7550 Ogden Dale Road SE; Alstom from June 2001; overhauls end Aug 2011 (175 staff); CP head office decision late 2012, $15M+/yr downtown rent, former steel car shop, 2,000+ employees moved 2013; Locomotive 29 (1887, 91 t) moved later.",
    changed_from_calendar=None,
    central_figure="The CPR's Ogden Shops were built 'practically on the open prairie' about 7 km east of Calgary (1912-13); in WWII they made more than 3,000 naval guns (VAC); since 2013 the site is the railway's head office",
    sources=sorted(set(v[3] for v in CL.C.values()) | {CL.HER21, CL.BEN, CL.CPN96, CL.HIY, CL.JW24, CL.PR, CL.BLET, CL.CREB}),
    package='packages/2026-12-16-ORIGINS-ogden-shops.md', production='production/2026-12-16-ORIGINS/',
    identity="Storyteller lead (painted parallax prairie: survey stakes, steel frame rising, bunkhouses, the long brick locomotive shop and chimney, streetcar, Ogden Hotel through its lives, Ogden Block laundry, gun shop with naval gun on a flatcar, North Atlantic warship, shop doors closing, head office, Locomotive 29 lifted downtown) + Data Explainer counters and a to-scale bar comparison + Civic Analyst document cards, a schematic Canada route map and real Calgary maps (Ogden Shops and Ogden community outlines, downtown → Ogden line); engine 3D downtown (OSM) behind the rent figure; library: MUS-001 documentary bed; synthesised steam, rumble, bell, clank and sea effects",
    link="https://calgaryinsight.ca/communities/ogden/?utm_source=<platform>&utm_medium=social&utm_campaign=origins-ogden-shops-part-<n>",
    link_check="HTTP 200 by curl on Dec 15, 2026 (title 'Ogden, Calgary: population, 311 requests and crime | Calgary Insight'); WebFetch of calgaryinsight.ca was refused in this run (PROVENANCE_REQUIRED)",
    facebook_part=dict(part=E.FACEBOOK_PART, why="'This Calgary railway shop built naval guns': a Calgary place people drive past (the Ogden yards, now the railway's head office) + one surprise in one plain sentence, the 0b.2b formula; Parts 1, 2 and 4 go to Instagram and YouTube only (0d rule 4)"),
    audit=dict(rounds=3, claims_checked=len(CL.C), verdict='APPROVED', report='audits/2026-12-16-ORIGINS.md'),
    narration=dict(lane='studio-probe', voice='af_heart', asr_mean_acc=asr['v']['mean_acc'], lines=asr['v']['lines'],
                   check_lines_note="after re-voice: 1 film line flagged only for digit formatting by the listen-back model ('2,000' for 'two thousand'); the CTA line flagged only because it wrote 'calgaryinsight.ca'; first pass heard 'Kerr' as 'care' and 'lawyer' as 'liar', both fixed in the voice list and re-voiced; Alyth heard as 'Ayleth' (voice list); pauses closed by the flow check in 21 lines",
                   lexicon_added=['Kerr', 'lawyer']),
    length_s=round(T['total'], 1), chapters=T['chapters'],
    video_path=f'social-media/social/{SLUG}/ogden-shops-film.mp4, ogden-shops-part1..4.mp4 (+ thumbnails)',
    qc=json.load(open('/home/claude/work/qc.json')),
    website="not added: this run's task forbids touching main/the website (playbook section 8 website step skipped)",
    status='done', blocked_reason=None,
    posted=[dict(metricool_id=mid, uuid=uuid, plannerUrl=planner, providers=['youtube-video'], file='ogden-shops-film.mp4', publish_at='2026-12-16T09:30', status='scheduled', thumbnail=BASE + 'ogden-shops-thumb-yt.jpg')],
    pending_link=pend)
L = json.load(open('/home/claude/studio/log.json')); L.append(entry)
json.dump(L, open('/home/claude/studio/log.json', 'w'), indent=1, ensure_ascii=False); print('logged', len(L))
