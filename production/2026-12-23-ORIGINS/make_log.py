"""python3 make_log.py METRICOOL_ID UUID PLANNER_URL -> appends the log entry to /home/claude/studio/log.json"""
import json, sys
sys.path.insert(0, '/home/claude/work')
import episode as E, posts as P, claims as CL
mid, uuid, planner = int(sys.argv[1]), sys.argv[2], sys.argv[3]
T = json.load(open('/home/claude/work/timing.json'))
asr = json.load(open('/home/claude/sp_out/asr_report.json'))['summary']
SLUG = 'calgary-origins-forest-lawn'
BASE = f'https://raw.githubusercontent.com/hassanaliarshad110/calgary-data-desk/social-media/social/{SLUG}/'
dates = {1: '2026-12-23', 2: '2026-12-24', 3: '2026-12-25', 4: '2026-12-26'}
TAGS = ['Calgary', 'Calgary history', 'Forest Lawn', 'Forest Lawn Calgary', 'International Avenue', 'Calgary Insight Origins', 'CalgaryInsightOrigins']
pend = []
for n in range(1, 5):
    p = P.PARTS[n]
    prov = [{'network': 'instagram', 'type': 'REEL', 'showReelOnFeed': True},
            {'network': 'youtube', 'type': 'short', 'title': p['title'], 'category': 'EDUCATION', 'madeForKids': False, 'tags': TAGS}]
    if n == E.FACEBOOK_PART: prov.insert(1, {'network': 'facebook', 'type': 'REEL', 'own_post': True})
    item = dict(part=n, file=f'forest-lawn-part{n}.mp4', raw_url=BASE + f'forest-lawn-part{n}.mp4', thumbnail_url=BASE + f'forest-lawn-part{n}-thumb.jpg',
        providers=prov,
        caption_without_link=f"{p['hook']}\n{p['body']}\n{p['q']}",
        caption_instagram_without_link=f"{P.IG_HOOK[n]}\n{p['body']}\n{p['q']}",
        hashtags=P.HASHTAGS, hashtags_instagram=P.IG_HASHTAGS, follow_line=P.FOLLOW,
        first_comment=P.first_comment(n, 'facebook'), first_comment_instagram=P.first_comment(n, 'instagram'), first_comment_youtube=P.first_comment(n, 'youtube'),
        post_at=f'{dates[n]}T10:00', link_to=mid,
        note="Section 7b layout: Instagram/YouTube caption gets '▶ Full film: https://youtu.be/<id>' + '🌐 More Calgary stories, studies and analysis: calgaryinsight.ca' + follow line (Instagram uses caption_instagram_without_link and hashtags_instagram, PLAYBOOK 0d). No AI labels (instagramData.isAiGenerated false, youtubeData.isAiGeneratedContent false); videoThumbnailUrl = thumbnail_url.",
        length_s=round(T['parts'][str(n)], 1), status='pending_link')
    if n == E.FACEBOOK_PART:
        item['facebook_note'] = ("Facebook: this is the episode's ONE Reel (PLAYBOOK 0d rule 4): 'This part of Calgary was once its own town' is a Calgary place people know (Forest Lawn / International Avenue) + one surprise in one plain sentence over the lit map (0b.2b, sibling of 'Bowness was a town'). "
                                 "Own Metricool post, provider facebook only, same caption with '▶ Full film on our YouTube channel: Calgary Insight' (no URL); firstCommentText = '▶ Full film: https://youtu.be/<id>' then first_comment.")
    else:
        item['facebook_note'] = "Facebook: one Reel per episode, PLAYBOOK 0d rule 4 (Part 1 is this episode's Facebook Reel); this part goes to Instagram and YouTube only"
    pend.append(item)
entry = dict(date='2026-12-23', slot='ORIGINS', type='origins', category='Calgary Origins', series='Calgary Insight Origins', title=E.TITLE,
    topic_used=open('/home/claude/work/topic_used.txt').read().strip(),
    changed_from_calendar=open('/home/claude/work/changed.txt').read().strip(),
    central_figure="Forest Lawn, east of Calgary, was a village from 1934/35 and a town from 1952 (City of Calgary ARP) until Calgary annexed it on Dec 30, 1961 (BRZ history); Calgary's first mosque opened there in 1960 in the former St. Luke's Anglican Church (City ARP)",
    sources=sorted(set(v[3] for v in CL.C.values()) | {CL.ARPD, CL.WFL, CL.KP, CL.GEO}),
    package='packages/2026-12-23-ORIGINS-forest-lawn.md', production='production/2026-12-23-ORIGINS/',
    identity=open('/home/claude/work/library_note.md').read().strip().replace('\n',' ') and "Storyteller lead (painted parallax prairie and the 17 Avenue main street through its eras: survey line, staked lots, palms (name twist), Hubalta station and train, trolley poles and ties with a fading ghost streetcar (the myth), hamlets, school, buggy, village office, 1950s town with police car, parade, traffic light and street-sign flip, former church/mosque, key handover silhouettes, 1960s transit, today's International Avenue with banners and MAX Purple lanes) + Data Explainer counters and a to-scale population bar chart + Civic Analyst document cards and real Calgary maps (Forest Lawn and Albert Park/Radisson Heights outlines, 17 Avenue SE, villages split/merge, 1956 highway move, 1961 annexation sweep); library: MUS-001 documentary bed + timeline/counter/highlight graphics; synthesised effects",
    link="https://calgaryinsight.ca/communities/forest-lawn/?utm_source=<platform>&utm_medium=social&utm_campaign=origins-forest-lawn-part-<n>",
    link_check="HTTP 200 by curl on Dec 22, 2026 (title 'Forest Lawn, Calgary: population, 311 requests and crime | Calgary Insight'); WebFetch of calgaryinsight.ca was refused in this run (PROVENANCE_REQUIRED)",
    facebook_part=dict(part=E.FACEBOOK_PART, why="'This part of Calgary was once its own town': a Calgary place people know (Forest Lawn, International Avenue) + one surprise said in one plain sentence over the lit map at frame 0, the 0b.2b formula and a sibling of 'Bowness was a town' (48,856 on Facebook); Parts 2, 3 and 4 go to Instagram and YouTube only (0d rule 4)"),
    audit=dict(rounds=3, claims_checked=len(CL.C), verdict='APPROVED', report='audits/2026-12-23-ORIGINS.md', rounds_detail=['R1 NOT APPROVED: 2 FAIL (relief wording, 1967 wording), 9 UNSUPPORTED (dead BRZ URL, data portal), 12 flags', 'R2 NOT APPROVED: all claims PASS; 3 reel-order flags (Parts 2-4)', 'R3 APPROVED: 61/61 PASS, advisory notes only']),
    narration=json.load(open('/home/claude/work/narr_note.json')),
    length_s=round(T['total'], 1), chapters=T['chapters'],
    video_path=f'social-media/social/{SLUG}/forest-lawn-film.mp4, forest-lawn-part1..4.mp4 (+ thumbnails)',
    qc=json.load(open('/home/claude/work/qc.json')),
    website="not added: this run's task forbids touching main/the website (playbook section 8 website step skipped)",
    status='done', blocked_reason=None,
    posted=[dict(metricool_id=mid, uuid=uuid, plannerUrl=planner, providers=['youtube-video'], file='forest-lawn-film.mp4', publish_at='2026-12-23T09:30', status='scheduled', thumbnail=BASE + 'forest-lawn-thumb-yt.jpg')],
    pending_link=pend)
L = json.load(open('/home/claude/studio/log.json')); L.append(entry)
json.dump(L, open('/home/claude/studio/log.json', 'w'), indent=1, ensure_ascii=False); print('logged', len(L))
