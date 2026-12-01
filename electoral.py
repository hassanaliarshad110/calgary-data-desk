"""Alberta's new electoral map: the published study and the Election Battleground (data/electoral_map_study.json,
data/election_battleground.json).

The study (calgaryinsight.ca/studies/alberta-electoral-map/) as data, for Data Genie, the Data Scientist and Election
Analytics: its summary, every section with its tables and chart data, the method, limits and every source. The
Election Battleground: every electoral division on the three maps (the map in force, the independent commission's
89-seat map and the adopted 91-seat map) with the 2023 votes, the leader, the lead, the swing that would change hands,
population and deviation, and the swing each map needs for a change of government. Figures on the two new maps are
unofficial estimates (2023 votes placed in the new lines) until Elections Alberta publishes boundary files.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = 'https://calgaryinsight.ca/studies/alberta-electoral-map/'
MAPS = ('old', 'commission', 'adopted')


def _read(name, data_dir=None):
    for d in (data_dir, os.path.join(HERE, 'data')):
        p = os.path.join(d or '', name)
        if d and os.path.exists(p):
            with open(p, encoding='utf-8') as f:
                return json.load(f)
    return None


def load(data_dir=None, can_build=True):
    """The study, as published."""
    return _read('electoral_map_study.json', data_dir)


def load_battleground(data_dir=None):
    return _read('election_battleground.json', data_dir)


def summary(d, part=None, find=None):
    """part: 'summary' (default: findings, conclusion, section list, sources), 'sections' (every section with its tables
    and chart data), 'sources', 'limitations'; find narrows sections to those whose heading or text mentions it."""
    if not d:
        return {'error': 'The study is not available here.'}
    out = {'title': d['title'], 'page': PAGE, 'pdf': PAGE + 'alberta-electoral-map-study.pdf',
           'short_version': PAGE + 'alberta-electoral-map-short-version.pdf', 'data_and_scripts': PAGE + 'alberta-electoral-map-data-and-scripts.zip'}
    secs = d.get('sections') or []
    if find:
        f = str(find).lower()
        secs = [s for s in secs if f in (s.get('heading') or '').lower() or f in (s.get('text') or '').lower()
                or f in json.dumps(s.get('visuals') or []).lower()]
    if part in (None, '', 'summary'):
        out.update({'summary': d.get('summary'), 'conclusion': d.get('conclusion'),
                    'sections': [s.get('heading') for s in secs], 'data_sources': d.get('data_sources'),
                    'note': 'part="sections" gives every section with its tables and chart data; find narrows.'})
    elif part == 'sections':
        out['sections'] = secs
    elif part == 'sources':
        out.update({'data_sources': d.get('data_sources'), 'method': d.get('method')})
    elif part == 'limitations':
        out.update({'limitations': d.get('limitations')})
    else:
        out['error'] = 'part must be summary, sections, sources or limitations'
    return out


def battleground(b, map_key=None, region=None, find=None, closest=None):
    """map_key: old, commission or adopted (default: all three summaries, and adopted's divisions); region: Calgary,
    Edmonton or Rest of Alberta; find: words in a division's name (one division across all three maps when it matches);
    closest: the N closest divisions."""
    if not b:
        return {'error': 'The Election Battleground is not available here.'}
    maps = b.get('maps') or {}
    head = {k: {x: m.get(x) for x in ('label', 'seats', 'majority', 'basis', 'seats_2023', 'ndp_seats_short', 'ndp_majority_swing_pts',
                                      'ndp_majority_seat', 'ucp_loses_majority_swing_pts', 'under_2_pts', 'under_5_pts', 'calgary_under_2_pts')}
            for k, m in maps.items()}
    out = {'title': b.get('title'), 'as_of': b.get('as_of'), 'maps': head, 'method': b.get('method'), 'notes': b.get('notes'),
           'sources': b.get('sources'), 'study': PAGE,
           'how': ('Every division on each map with the 2023 votes (UCP, NDP, other, total), the party that led, the lead in votes '
                   'and points, and the uniform swing that would change hands (half the lead). On the commission and adopted maps '
                   'the votes are unofficial estimates. For young adults (18 to 24) and who lives in a Calgary division on the map '
                   'in force, use section election_analytics with riding="<division>" (2021 Census by community scaled to today); '
                   'on a new map use the predecessor named here and say it is an approximation. Strategy for any candidate or party '
                   'alike: the arithmetic of holding or winning the seat (votes to switch, new voters needed against the electors '
                   'who did not vote), turnout and registration, and where a seat sits on the path to a majority; never favour a '
                   'party, never present a projection as certain, never suggest targeting or discouraging any group.')}
    if find:
        f = str(find).lower()
        hits = {k: [r for r in (m.get('rows') or []) if f in r['name'].lower()] for k, m in maps.items()}
        out['divisions'] = {k: v for k, v in hits.items() if v}
        if not out['divisions']:
            out['error'] = f'No division matches {find!r}.'
        return out
    keys = [map_key] if map_key in maps else ['adopted']
    for k in keys:
        rows = list(maps[k].get('rows') or [])
        if region:
            if str(region).lower() not in ('calgary', 'edmonton', 'rest of alberta'):
                return dict(out, error='kind must be Calgary, Edmonton or Rest of Alberta')
            rows = [r for r in rows if r.get('region', '').lower() == str(region).lower()]
        rows.sort(key=lambda r: r['lead_pts'])
        if closest:
            rows = rows[:int(closest)]
        out.setdefault('divisions', {})[k] = rows
    return out
