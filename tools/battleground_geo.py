"""Builds data/battleground_geo.json: the outlines of every electoral division on Alberta's three maps, drawn for the
Election Battleground (projected, simplified and written as SVG paths).

  python tools/battleground_geo.py <map in force GeoJSON> <commission GeoJSON> <adopted GeoJSON> data/battleground_geo.json

  map in force: the Government of Alberta's layer (longitude and latitude), as elections.AB_PED serves it with
                where=1=1, f=geojson, outSR=4326; commission: docs/data/ed_majority.geojson from the audit repository
                (EPSG:3401, converted here); adopted: albertaridings.org/iap_91_ridings_unofficial.geojson

Sources (credited on the page):
  map in force (87, 2019): Government of Alberta, Provincial Electoral Divisions (Open Government Licence - Alberta)
  commission's map (89): Elections Alberta's boundary file (released May 2026) as distributed in Will Conner's Alberta
                         Electoral Boundary Audit (CC BY-NC-SA 4.0), github.com/Ixby/alberta-electoral-boundaries-audit;
                         the simplified outlines this tool writes are shared under the same licence
  adopted map (91): albertaridings.org, rebuilt from the advisory panel's report maps (unofficial)
The outlines drawn here are simplified for the screen and are not legal boundaries.
"""
import json, math, sys

LAT0 = 53.5
K = 5000.0                      # projected units per degree of latitude (1 unit is about 22 m)
CX = math.cos(math.radians(LAT0))
RENAMED = {'Calgary-McCall': 'Calgary-Bhullar-McCall'}
CITY = {'calgary': (-114.43, 50.84, -113.83, 51.22), 'edmonton': (-113.80, 53.27, -113.20, 53.72)}


def proj(lon, lat):
    return ((lon + 115.0) * CX * K, (LAT0 + 3.0 - lat) * K)


def in_city(lon, lat):
    return any(a <= lon <= c and b <= lat <= d for a, b, c, d in CITY.values())


def dp(pts, tol):
    """Douglas-Peucker on a closed ring (list of (x, y)), iterative."""
    if len(pts) < 5:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        (x1, y1), (x2, y2) = pts[i], pts[j]
        dx, dy = x2 - x1, y2 - y1
        n = math.hypot(dx, dy) or 1e-9
        best, bi = -1.0, -1
        for k in range(i + 1, j):
            x, y = pts[k]
            d = abs(dy * (x - x1) - dx * (y - y1)) / n if n > 1e-9 else math.hypot(x - x1, y - y1)
            if d > best:
                best, bi = d, k
        if best > tol and bi > 0:
            keep[bi] = True
            stack += [(i, bi), (bi, j)]
    return [p for p, k in zip(pts, keep) if k]


def area(r):
    return 0.5 * sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))


def centroid(r):
    """Area centroid of a ring (falls back to the mean of its points)."""
    a = cx = cy = 0.0
    for i in range(len(r)):
        (x0, y0), (x1, y1) = r[i - 1], r[i]
        w = x0 * y1 - x1 * y0
        a += w; cx += (x0 + x1) * w; cy += (y0 + y1) * w
    if abs(a) < 1e-9:
        return (round(sum(x for x, _ in r) / len(r)), round(sum(y for _, y in r) / len(r)))
    return (round(cx / (3 * a)), round(cy / (3 * a)))


def ring_path(ring_ll):
    city = in_city(*ring_ll[len(ring_ll) // 2])
    pts = [proj(*p[:2]) for p in ring_ll]
    pts = dp(pts, 1.2 if city else 9.0)
    q = []
    for x, y in pts:
        p = (round(x), round(y))
        if not q or p != q[-1]:
            q.append(p)
    if len(q) < 4:
        return None, 0
    a = abs(area(q))
    out, (px, py) = [f'M{q[0][0]} {q[0][1]}'], q[0]
    for x, y in q[1:]:
        out.append(f'l{x - px} {y - py}')
        px, py = x, y
    return ''.join(out) + 'z', a


def feature_path(geom):
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    parts, big, cen = [], 0, None
    for poly in polys:
        for n, ring in enumerate(poly):
            d, a = ring_path(ring)
            if not d or (a < 40 and n == 0 and len(polys) > 1) or (n > 0 and a < 40):
                continue                                   # specks: islands and slivers too small to see
            parts.append(d)
            if n == 0 and a > big:
                big = a
                cen = centroid([proj(*p[:2]) for p in ring])
    return ''.join(parts), cen, round(big)


# Alberta 10-TM (NAD83 / GRS80, central meridian 115 W, scale 0.9992); the audit's files are shifted by a constant
# (fitted against the Government of Alberta's own 2019 outlines: the same 87 divisions agree to under a centimetre)
TM_SHIFT = (-17987.914, -6042460.659)
_a, _f, _k0, _lon0 = 6378137.0, 1 / 298.257222101, 0.9992, math.radians(-115)
_e2 = _f * (2 - _f); _ep2 = _e2 / (1 - _e2)


def tm_inverse(x, y):
    x, y = x - TM_SHIFT[0], y - TM_SHIFT[1]
    e2, ep2, a, k0 = _e2, _ep2, _a, _k0
    mu = y / k0 / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256))
    e1 = (1 - math.sqrt(1 - e2)) / (1 + math.sqrt(1 - e2))
    p1 = (mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * math.sin(4 * mu)
          + (151 * e1 ** 3 / 96) * math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * math.sin(8 * mu))
    n1 = a / math.sqrt(1 - e2 * math.sin(p1) ** 2); t1 = math.tan(p1) ** 2; c1 = ep2 * math.cos(p1) ** 2
    r1 = a * (1 - e2) / (1 - e2 * math.sin(p1) ** 2) ** 1.5; d = x / (n1 * k0)
    lat = p1 - (n1 * math.tan(p1) / r1) * (d * d / 2 - (5 + 3 * t1 + 10 * c1 - 4 * c1 * c1 - 9 * ep2) * d ** 4 / 24
                                          + (61 + 90 * t1 + 298 * c1 + 45 * t1 * t1 - 252 * ep2 - 3 * c1 * c1) * d ** 6 / 720)
    lon = _lon0 + (d - (1 + 2 * t1 + c1) * d ** 3 / 6 + (5 - 2 * c1 + 28 * t1 - 3 * c1 * c1 + 8 * ep2 + 24 * t1 * t1) * d ** 5 / 120) / math.cos(p1)
    return [math.degrees(lon), math.degrees(lat)]


def to_lonlat(c):
    return tm_inverse(c[0], c[1]) if isinstance(c[0], (int, float)) else [to_lonlat(x) for x in c]


def build(path, key):
    g = json.load(open(path, encoding='utf-8'))
    if '3401' in str(g.get('crs', '')):
        for f in g['features']:
            f['geometry']['coordinates'] = to_lonlat(f['geometry']['coordinates'])
    out = {}
    for f in g['features']:
        name = f['properties'][key]
        name = RENAMED.get(name, name)
        d, c, a = feature_path(f['geometry'])
        out[name] = {'d': d, 'c': c, 'a': a}          # path, label point, area of the main part (map units squared)
    return out


ALBERTA = [(-120.0, 60.0), (-110.0, 60.0), (-110.0, 49.0), (-114.06, 49.0), (-114.7, 50.3), (-116.0, 51.2),
           (-117.5, 52.3), (-118.7, 53.0), (-120.0, 53.9)]       # the province, roughly, for the equal-seat view


def inside(pt, poly):
    x, y, hit = pt[0], pt[1], False
    for i in range(len(poly)):
        (x1, y1), (x2, y2) = poly[i - 1], poly[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            hit = not hit
    return hit


def seat_layout(m):
    """Equal-seat view: every division one hexagon of the same size inside the shape of Alberta, placed as near its real
    position as the others allow (grid cells assigned by the least total squared distance from each division's centre)."""
    import numpy as np
    from scipy.optimize import linear_sum_assignment
    names = sorted(m)
    pts = np.array([m[n]['c'] for n in names], dtype=float)
    shape = [proj(*p) for p in ALBERTA]
    xs0, ys0 = [p[0] for p in shape], [p[1] for p in shape]

    def grid(sp):
        w, h = sp, sp * math.sqrt(3) / 2
        out, r, y = [], 0, min(ys0) + h / 2
        while y < max(ys0):
            x = min(xs0) + (w / 2 if r % 2 else 0) + w / 2
            while x < max(xs0):
                if inside((x, y), shape):
                    out.append((x, y))
                x += w
            y += h; r += 1
        return out
    lo, hi = 1500.0, 9000.0
    for _ in range(40):                                     # the largest hexagons that still give every division a cell
        mid = (lo + hi) / 2
        if len(grid(mid)) >= len(names) * 1.04: lo = mid
        else: hi = mid
    sp = lo
    c = np.array(grid(sp))
    cost = ((pts[:, None, :] - c[None, :, :]) ** 2).sum(-1)
    rows, cols = linear_sum_assignment(cost)
    out = {names[i]: [round(c[j][0]), round(c[j][1])] for i, j in zip(rows, cols)}
    pad = sp * 0.8
    view = [round(min(xs0) - pad), round(min(ys0) - pad), round(max(xs0) - min(xs0) + 2 * pad), round(max(ys0) - min(ys0) + 2 * pad)]
    return {'r': round(sp / math.sqrt(3) * 0.96), 'cells': out, 'view': view}


def main():
    old, com, adopted, dest = sys.argv[1:5]
    maps = {'old': build(old, 'EDNAME'), 'commission': build(com, 'name'), 'adopted': build(adopted, 'name')}
    seats = {k: seat_layout(v) for k, v in maps.items()}
    view = {k: [round(proj(a, d)[0]), round(proj(a, d)[1]), round(proj(c, b)[0] - proj(a, d)[0]), round(proj(c, b)[1] - proj(a, d)[1])]
            for k, (a, b, c, d) in CITY.items()}
    out = {'units': 'projected: x = (longitude + 115) x cos(53.5) x 5000, y = (56.5 - latitude) x 5000',
           'views': dict(view, alberta=[-15100, -17700, 30200, 55400]), 'maps': maps, 'seats': seats,
           'sources': [
               {'map': 'old', 'name': 'Government of Alberta, Provincial Electoral Divisions (set in 2017, in use since 2019)', 'licence': 'Open Government Licence - Alberta',
                'url': 'https://open.alberta.ca/opendata/electoral-division'},
               {'map': 'commission', 'name': 'Elections Alberta\'s boundary file for the commission\'s map, as distributed in Will Conner\'s Alberta Electoral Boundary Audit', 'licence': 'CC BY-NC-SA 4.0',
                'url': 'https://github.com/Ixby/alberta-electoral-boundaries-audit'},
               {'map': 'adopted', 'name': 'albertaridings.org: the advisory panel\'s map rebuilt from its report (unofficial)', 'licence': 'not stated by the publisher',
                'url': 'https://albertaridings.org/'}],
           'note': 'Outlines reprojected and simplified for the screen; not legal boundaries. The commission map outlines are Elections Alberta\'s file as distributed in the audit above (CC BY-NC-SA 4.0; these simplified outlines are shared under the same licence). The adopted map outlines are an unofficial rebuild from the panel\'s report maps until official boundary files are published.'}
    json.dump(out, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print({k: len(v) for k, v in maps.items()}, 'bytes', len(json.dumps(out, separators=(',', ':'))))


if __name__ == '__main__':
    main()
