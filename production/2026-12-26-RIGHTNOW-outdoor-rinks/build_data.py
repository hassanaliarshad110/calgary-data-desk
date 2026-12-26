"""City of Calgary outdoor skating rinks -> rinks.js (local metres, same origin as motion/geo: downtown 51.0447, -114.0719).
List and statuses: calgary.ca/parks/activities/outdoor-skating-rinks.html (evidence/outdoor-skating-rinks.html, read Dec 26, 2026).
Positions: the Google Maps links on that City page for six parks; OpenStreetMap Nominatim for Prairie Winds and Prince's Island
(evidence/osm_nominatim_parks.json). Status per rink row of the City's table: open / part / closed. North Glenmore also has its Ice Trail (open)."""
import json, math
KX = 111320 * math.cos(math.radians(51.0447)); KY = 110574
xy = lambda lat, lon: (round((lon + 114.0719) * KX), round((lat - 51.0447) * KY))
osm = json.load(open('evidence/osm_nominatim_parks.json'))
R = [  # name, lat, lon, status (rink row), source of position
 ('Big Marlborough', 51.0595333, -113.9412581, 'closed'),
 ('Bowness', 51.097405, -114.220819, 'open'),
 ('Carburn', 50.974629, -114.024653, 'closed'),
 ('North Glenmore', 50.9893359, -114.1246369, 'closed'),
 ('Prairie Winds', float(osm['Prairie Winds Park']['lat']), float(osm['Prairie Winds Park']['lon']), 'closed'),
 ("Prince's Island", float(osm["Prince's Island Park"]['lat']), float(osm["Prince's Island Park"]['lon']), 'part'),
 ('Thomson Family', 51.038601, -114.09042, 'closed'),
 ('West Confederation', 51.081432, -114.109507, 'closed'),
]
S = []
for n, la, lo, st in R:
    x, y = xy(la, lo); S.append({'n': n, 's': st, 'x': x, 'y': y})
from collections import Counter
c = Counter(v['s'] for v in S); print(c); assert c == Counter({'closed': 6, 'open': 1, 'part': 1})
open('rinks.js', 'w').write('window.RINKS=' + json.dumps(S, separators=(',', ':')) + ';')
json.dump(S, open('evidence/rinks_placed.json', 'w'), indent=1)
print(S)
