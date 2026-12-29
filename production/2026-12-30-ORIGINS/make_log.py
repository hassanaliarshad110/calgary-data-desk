"""python3 make_log.py METRICOOL_ID UUID PLANNER_URL -> appends the log entry to /home/claude/studio/log.json"""
import json, sys
sys.path.insert(0, '/home/claude/work')
import episode as E, posts as P, claims as CL
mid, uuid, planner = int(sys.argv[1]), sys.argv[2], sys.argv[3]
T = json.load(open('/home/claude/work/timing.json'))
SLUG = 'calgary-origins-macleod-trail'
FB = 'macleod-trail'
BASE = f'https://raw.githubusercontent.com/hassanaliarshad110/calgary-data-desk/social-media/social/{SLUG}/'
dates = {1: '2026-12-30', 2: '2026-12-31', 3: '2027-01-01', 4: '2027-01-02'}
TAGS = ['Calgary', 'Calgary history', 'Macleod Trail', 'Macleod Trail history', 'Fort Macleod', 'Calgary Insight Origins', 'CalgaryInsightOrigins']
FBWHY = ("'This Calgary road was once a trail for oxen': a Calgary place everyone knows (Macleod Trail) + one surprise in one plain sentence over the lit map of today's city at frame 0 "
         "(0b.2b; sibling of 'where it came from' (Bow to Hudson Bay, 126,958) and 'how a place got its name' (Marda Loop, 18,510)). Part 2 (stagecoach) and Part 4 (interchange) are process/how-it-works beats, "
         "Part 3's Spiller Road is a street fewer Calgarians know.")
pend = []
for n in range(1, 5):
    p = P.PARTS[n]
    prov = [{'network': 'instagram', 'type': 'REEL', 'showReelOnFeed': True},
            {'network': 'youtube', 'type': 'short', 'title': p['title'], 'category': 'EDUCATION', 'madeForKids': False, 'tags': TAGS}]
    if n == E.FACEBOOK_PART: prov.insert(1, {'network': 'facebook', 'type': 'REEL', 'own_post': True})
    item = dict(part=n, file=f'{FB}-part{n}.mp4', raw_url=BASE + f'{FB}-part{n}.mp4', thumbnail_url=BASE + f'{FB}-part{n}-thumb.jpg',
        providers=prov,
        caption_without_link=f"{p['hook']}\n{p['body']}\n{p['q']}",
        caption_instagram_without_link=f"{P.IG_HOOK[n]}\n{p['body']}\n{p['q']}",
        hashtags=P.HASHTAGS, hashtags_instagram=P.IG_HASHTAGS, follow_line=P.FOLLOW,
        first_comment=P.first_comment(n, 'facebook'), first_comment_instagram=P.first_comment(n, 'instagram'), first_comment_youtube=P.first_comment(n, 'youtube'),
        post_at=f'{dates[n]}T10:00', link_to=mid,
        note="Section 7b layout: Instagram/YouTube caption gets '▶ Full film: https://youtu.be/<id>' + '🌐 More Calgary stories, studies and analysis: calgaryinsight.ca' + follow line (Instagram uses caption_instagram_without_link and hashtags_instagram, PLAYBOOK 0d). No AI labels (instagramData.isAiGenerated false, youtubeData.isAiGeneratedContent false); videoThumbnailUrl = thumbnail_url. No Indigenous content in this part (no source line needed).",
        length_s=round(T['parts'][str(n)], 1), status='pending_link')
    if n == E.FACEBOOK_PART:
        item['facebook_note'] = ("Facebook: this is the episode's ONE Reel (PLAYBOOK 0d rule 4): " + FBWHY +
                                 " Own Metricool post, provider facebook only, same caption with '▶ Full film on our YouTube channel: Calgary Insight' (no URL); firstCommentText = '▶ Full film: https://youtu.be/<id>' then first_comment.")
    else:
        item['facebook_note'] = "Facebook: one Reel per episode, PLAYBOOK 0d rule 4 (Part 1 is this episode's Facebook Reel); this part goes to Instagram and YouTube only"
    pend.append(item)
entry = dict(date='2026-12-30', slot='ORIGINS', type='origins', category='Calgary Origins', series='Calgary Insight Origins', title=E.TITLE,
    topic_used=open('/home/claude/work/topic_used.txt').read().strip(),
    changed_from_calendar=open('/home/claude/work/changed.txt').read().strip(),
    central_figure="Macleod Trail is named for Fort Macleod (Wikipedia); the route between Fort Macleod and Fort Calgary became known as the Macleod Trail after 1875 (City of Calgary), the only horse, wagon and stagecoach route linking Fort Macleod with the north before the railway (Alberta Register of Historic Places); part of its original Calgary stretch is now Spiller Road (City of Calgary, 1967)",
    sources=sorted(set(v[3] for v in CL.C.values()) | {CL.GZ14, CL.PCA, CL.HMDB, CL.CBCD, CL.DDIN}),
    package='packages/2026-12-30-ORIGINS-macleod-trail.md', production='production/2026-12-30-ORIGINS/',
    identity="Storyteller lead (painted parallax prairie: log forts 1874/1875, the Old North Trail glowing under the ruts, a Missouri River steamboat, bull trains of oxen and three wagons, a stagecoach and four horses (summer, winter, at a stopping house with a POST OFFICE sign), the railway and grass over the ruts, the cabin at the trail's end, street-sign flips MACLEOD TRAIL → ORR STREET → SPILLER ROAD → 8 STREET SE, a wagon-wheel marker by the bridge, Macleod Trail in perspective with a 1950s drive-in, a 1960s mall and today's eight lanes) + Data Explainer counters and an animated diverging-diamond schematic + Civic Analyst document cards, real maps of today's Calgary (Macleod Trail drawn on, Ramsay/Inglewood outlines, one-way downtown, Highway 2A/2) and a schematic Fort Benton → Fort Macleod → Calgary route map; library: MUS-001 documentary bed + counter/highlight graphics; synthesised effects",
    link="https://calgaryinsight.ca/communities/?utm_source=<platform>&utm_medium=social&utm_campaign=origins-macleod-trail-part-<n>",
    link_check="HTTP 200 by curl on Dec 29, 2026 (title 'Calgary communities: population, 311 requests and crime for every neighbourhood | Calgary Insight'); WebFetch of calgaryinsight.ca has been refused in these runs (PROVENANCE_REQUIRED)",
    indigenous=dict(named=['Blackfeet (Old North Trail, City of Calgary; AMMSA calls Brings-Down-the-Sun a Piikani leader)', 'Métis (settler Antonie Godin, Alberta Sweetgrass / City of Calgary)'],
                    caption_source_line=P.SRC_LINE, where='film only (YouTube description); no reel contains Indigenous content', consultation='not required: short factual mentions from published sources; none claimed'),
    facebook_part=dict(part=E.FACEBOOK_PART, why=FBWHY + " Parts 2, 3 and 4 go to Instagram and YouTube only (0d rule 4)."),
    audit=dict(rounds=3, claims_checked=len(CL.C), verdict='APPROVED', report='audits/2026-12-30-ORIGINS.md', rounds_detail=[
        "R1 NOT APPROVED: 4 FAIL ('began as' → 'was once' (C1, C53) since the route followed the older Old North Trail; doc-card quote not verbatim; Dunn attribution), 2 UNSUPPORTED (data portal blocked), 8 flags",
        "R2 NOT APPROVED: 2 FAIL (Part 2 hook text 'The only road to Fort Macleod'; Spiller Road alignment wording), flag: add one sourced Old North Trail line",
        "R3 APPROVED: 54/54 claims + 2 maps PASS, advisory notes only"]),
    narration=json.load(open('/home/claude/work/narr_note.json')),
    length_s=round(T['total'], 1), chapters=T['chapters'],
    video_path=f'social-media/social/{SLUG}/{FB}-film.mp4, {FB}-part1..4.mp4 (+ thumbnails)',
    qc=json.load(open('/home/claude/work/qc.json')),
    website="not added: this run's task forbids touching main/the website (playbook section 8 website step skipped)",
    status='done', blocked_reason=None,
    posted=[dict(metricool_id=mid, uuid=uuid, plannerUrl=planner, providers=['youtube-video'], file=f'{FB}-film.mp4', publish_at='2026-12-30T09:30', status='scheduled', thumbnail=BASE + f'{FB}-thumb-yt.jpg')],
    pending_link=pend)
L = json.load(open('/home/claude/studio/log.json')); L.append(entry)
json.dump(L, open('/home/claude/studio/log.json', 'w'), indent=1, ensure_ascii=False); print('logged', len(L))
