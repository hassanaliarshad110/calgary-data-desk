import re, episode as E
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
for n in range(1,5):
    ids=[i for i,l in enumerate(E.L) if l['ch']==n and not l['part_only']]
    tot=sum(est(E.L[i]['text'])+(E.L[i]['gap'] or .85) for i in ids)
    words=sum(len(E.L[i]['text'].split()) for i in ids)
    pids=E.PART_LINES[n]; pt=.3+sum(est(E.L[i]['text'])+.85 for i in pids)+est(E.END_PART[n])+.7+est(E.L[E.PART_Q[n]]['text'])+1.6
    print(f"ch{n}: {len(ids)} lines {words} words est {tot:.0f}s | part {pt:.0f}s")
film=.3+sum(est(E.L[i]['text'])+(E.L[i]['gap'] or .85) for i in E.FILM_LINES)+est(E.END_FILM)+4.2
print('film', round(film/60,2),'min')
