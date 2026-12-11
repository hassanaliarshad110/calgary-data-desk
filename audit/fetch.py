# Read only: save the City's and news sources on the 2027-2030 budget decision, Dec 11, 2026.
import json, re, sys, html, urllib.request, datetime, os
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (compatible; calgaryinsight-evidence)'}
URLS = {
 'newsroom_approved': 'https://newsroom.calgary.ca/council-approves-20272030-budget-focused-on-calgarians-priorities',
 'city_2027_budget': 'https://www.calgary.ca/our-finances/2027-budget.html',
 'city_budget': 'https://www.calgary.ca/budget',
 'ward8_voting_record': 'https://www.calgary.ca/council/ward-8/articles/2027-2030-budget/budget-voting-record.html',
 'ward8_budget': 'https://www.calgary.ca/council/ward-8/articles/2027-2030-budget.html',
 'ward6_newsletter': 'https://www.calgary.ca/council/ward-6/articles2/Budget_Newsletter.html',
 'agenda_minutes': 'https://www.calgary.ca/council/meetings/agenda-minutes.html',
 'livewire_approved': 'https://livewirecalgary.com/2026/12/10/calgary-city-council-approves-12-86-per-cent-property-tax-hike-for-2027/',
 'herald_yahoo': 'https://ca.news.yahoo.com/city-council-narrowly-approves-12-061608020.html',
 'ctv_approved': 'https://www.ctvnews.ca/calgary/article/calgary-council-passes-128-municipal-property-tax-hike-for-2027/',
 'sprawl_votes': 'https://www.sprawlcalgary.com/city-council-budget-2027-2030',
 'od_nnnm_meta': 'https://data.calgary.ca/api/views/nnnm-9sfh.json',
 'od_m5bi_meta': 'https://data.calgary.ca/api/views/m5bi-n8x4.json',
}
def text(h):
    h = re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>', ' ', h)
    h = re.sub(r'(?i)<br\s*/?>|</(p|div|li|tr|h[1-6]|td|th)>', '\n', h)
    h = re.sub(r'(?s)<[^>]+>', ' ', h); h = html.unescape(h)
    return '\n'.join(l.strip() for l in re.sub(r'[ \t\xa0]+', ' ', h).split('\n') if l.strip())
log = {}
for k, u in URLS.items():
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60); b = r.read()
        open(f'{OUT}/{k}.raw', 'wb').write(b)
        if not k.startswith('od_'): open(f'{OUT}/{k}.txt', 'w').write(text(b.decode('utf-8', 'replace')))
        log[k] = {'url': u, 'status': r.status, 'bytes': len(b), 'last_modified': r.headers.get('Last-Modified')}
    except Exception as e: log[k] = {'url': u, 'error': str(e)}
# the City's business-case PDF: has it been reissued? (headers only)
try:
    r = urllib.request.urlopen(urllib.request.Request('https://www.calgary.ca/content/dam/www/ca/city-manager/documents/2027-2030-budget/2027-2030-operating-capital-budget-requests.pdf', headers=UA, method='HEAD'), timeout=60)
    log['bc_pdf_head'] = dict(r.headers)
except Exception as e: log['bc_pdf_head'] = {'error': str(e)}
# eScribe: Council meetings Nov 1 to Dec 31, 2026
try:
    body = json.dumps({'calendarStartDate': '2026-11-01', 'calendarEndDate': '2026-12-31'}).encode()
    r = urllib.request.urlopen(urllib.request.Request('https://pub-calgary.escribemeetings.com/MeetingsCalendarView.aspx/GetCalendarMeetings', data=body, headers={**UA, 'Content-Type': 'application/json; charset=utf-8'}), timeout=60)
    open(f'{OUT}/escribe_meetings.json', 'wb').write(r.read()); log['escribe'] = 'ok'
except Exception as e: log['escribe'] = str(e)
log['fetched_utc'] = datetime.datetime.utcnow().isoformat() + 'Z'
json.dump(log, open(f'{OUT}/log.json', 'w'), indent=1)
print(json.dumps(log, indent=1))
