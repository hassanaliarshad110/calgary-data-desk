import json, sys
sys.path.insert(0, '/home/claude/work'); import episode as E
d = json.load(open('/home/claude/sp_out/durs.json')); cues = json.load(open('/home/claude/work/out/cues_film.json'))
t = .3; starts = []; L = E.FILM_LINES
for k, i in enumerate(L):
    starts.append(t); g = E.L[i]['gap'] if E.L[i]['gap'] is not None else 1.3; t += d['v'][i] + g
starts.append(t); tot = t + d['e'][0] + 4.2
fmt = lambda x: f"{int(x//60):02d}:{x-60*int(x//60):05.2f}"
rows = []
for k, i in enumerate(L):
    a = 0 if k == 0 else starts[k]; b = starts[k + 1]; l = E.L[i]
    sfx = sorted(set(c['sfx'] for c in cues if a <= c['t'] < b))
    rows.append(dict(i=f"S{i:02d}", **{'in': fmt(a)}, out=fmt(b), dur=round(b - a, 2), scene=f"P{l['ch']} {l['v']['kind']}", cap=f"L{i}", sfx=', '.join(sfx) or 'music bed'))
rows.append(dict(i='END', **{'in': fmt(starts[-1])}, out=fmt(tot), dur=round(tot - starts[-1], 2), scene='end card', cap='END', sfx='swell, click'))
ch = []
for n in range(1, 5):
    k = [k for k, i in enumerate(L) if E.L[i]['ch'] == n][0]; x = 0 if k == 0 else starts[k]
    ch.append(dict(n=n, title=E.CH_TITLES[n], t=f"{int(x//60)}:{int(x%60):02d}"))
parts = {}
for n in range(1, 5):
    seq = [(d['v'][i], E.L[i]['gap']) for i in E.PART_LINES[n]] + [(d['e'][n], .7), (d['v'][E.PART_Q[n]], None)]
    parts[str(n)] = .3 + sum(a + (g if g is not None else 1.0) for a, g in seq[:-1]) + seq[-1][0] + 1.6
json.dump(dict(film=rows, chapters=ch, total=round(tot, 2), parts=parts), open('/home/claude/work/timing.json', 'w'), indent=1)
print(ch, round(tot, 2), {k: round(v, 1) for k, v in parts.items()})
