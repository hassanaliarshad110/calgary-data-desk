"""City of Calgary Christmas tree drop-off locations -> sites.js (local metres, same origin as motion/geo: downtown 51.0447, -114.0719).
The list of 16 is the City's (calgary.ca/waste/residential/christmas-tree-composting.html, evidence/christmas-tree-composting.html, read Dec 24, 2026):
13 temporary sites + 3 Landfill and Eco Centres. Positions come from the City's own drop-off map embedded on that page
(Google My Maps mid=19S-Pvq9Klycek50JG07SuVMsbnw, KML export saved as evidence/trees.kml). Only each placemark's name and coordinates
are used; the map's description (which still carries last season's dates) is NOT used anywhere."""
import json, math, re
KX = 111320 * math.cos(math.radians(51.0447)); KY = 110574
xy = lambda lon, lat: ((lon + 114.0719) * KX, (lat - 51.0447) * KY)
s = open('evidence/trees.kml', encoding='utf-8').read()
S = []
for m in re.finditer(r'<Placemark>.*?<name>(.*?)</name>.*?<coordinates>\s*(.*?)\s*</coordinates>', s, re.S):
    n = m.group(1).replace(' - Christmas Tree Drop-off Location', '').strip()
    lon, lat = map(float, m.group(2).split(',')[:2]); x, y = xy(lon, lat)
    S.append({'n': n, 'k': 'eco' if 'Landfill' in n else 'temp', 'x': round(x), 'y': round(y)})
from collections import Counter
print(len(S), Counter(v['k'] for v in S))
assert len(S) == 16 and Counter(v['k'] for v in S) == Counter({'temp': 13, 'eco': 3})
open('sites.js', 'w').write('window.SITES=' + json.dumps(S, separators=(',', ':')) + ';')
json.dump(S, open('evidence/sites_placed.json', 'w'), indent=1)
