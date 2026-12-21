"""City of Calgary toboggan hills -> hills.js (local metres, same origin as motion/geo: downtown 51.0447, -114.0719).
The 22 hills are the City's list (calgary.ca/parks/activities/tobogganing.html, evidence/tobogganing.html, read Dec 21, 2026).
20 of them are placed at the centroid of their polygon in the City's 'Winter Activities Toboggan Hills' feature layer (the layer behind
maps.calgary.ca/tobogganing; evidence/toboggan_hills.geojson): its two New Brighton polygons are one hill, and one unnamed polygon that is
not on the City's list is left out. Prairie Winds Park and Scarboro are not in the layer: Prairie Winds is placed at its listed address
(223 Castleridge Blvd NE, OpenStreetMap Nominatim 51.1050934, -113.9729871) and Scarboro at the centroid of the Scarboro community
boundary (motion/geo). At city scale (about 1 px = 25 m) the dots show where the hills are, not their exact shape."""
import json, math
KX = 111320 * math.cos(math.radians(51.0447)); KY = 110574
xy = lambda lon, lat: ((lon + 114.0719) * KX, (lat - 51.0447) * KY)
Q = {'BIG MARLBOROUGH PARK - DRY POND':'NE','DEERFOOT ATHLETIC PARK':'NE','MARLBOROUGH COMMUNITY ASSOCIATION':'NE','MONTEREY PARK':'NE',
     'RUNDLE - DRY POND':'NE','THORNCLIFFE/GREENVIEW':'NE','CONFEDERATION PARK':'NW','HIDDEN VALLEY':'NW','ROYAL OAK':'NW',"ST. ANDREW'S HEIGHTS":'NW',
     'MCKENZIE TOWNE':'SE','NEW BRIGHTON':'SE','MAPLE RIDGE - DRY POND':'SE','BRIDLEWOOD':'SW','GLENDALE PARK':'SW','KINGSLAND - DRY POND':'SW',
     'RICHMOND GREEN':'SW','SACRAMENTO - DRY POND':'SW','SIGNAL HILL':'SW','STANLEY PARK':'SW'}
g = json.load(open('evidence/toboggan_hills.geojson')); acc = {}
for f in g['features']:
    n = (f['properties'].get('NAME') or '').strip()
    if n not in Q: print('left out:', f['properties'].get('OBJECTID'), n or '(unnamed)'); continue
    pts = [p for ring in f['geometry']['coordinates'] for p in ring]
    acc.setdefault(n, []).extend(pts)
H = []
for n, pts in acc.items():
    lon = sum(p[0] for p in pts) / len(pts); lat = sum(p[1] for p in pts) / len(pts); x, y = xy(lon, lat)
    H.append({'n': n.title().replace(' - Dry Pond', ''), 'q': Q[n], 'x': round(x), 'y': round(y), 'src': 'layer'})
x, y = xy(-113.9729871, 51.1050934); H.append({'n': 'Prairie Winds Park', 'q': 'NE', 'x': round(x), 'y': round(y), 'src': 'address'})
base = json.load(open('../../motion/geo/calgary_base.json'))
sc = next(c for c in base['communities']['items'] if c['name'] == 'SCARBORO'); ring = sc['polys'][0][0]
H.append({'n': 'Scarboro', 'q': 'SW', 'x': round(sum(p[0] for p in ring) / len(ring)), 'y': round(sum(p[1] for p in ring) / len(ring)), 'src': 'community'})
from collections import Counter
print(len(H), Counter(h['q'] for h in H))
assert len(H) == 22 and Counter(h['q'] for h in H) == Counter({'SW': 8, 'NE': 7, 'NW': 4, 'SE': 3})
open('hills.js', 'w').write('window.HILLS=' + json.dumps(H, separators=(',', ':')) + ';')
json.dump(H, open('evidence/hills_placed.json', 'w'), indent=1)
