import sys; sys.argv=['x']
exec(open('analyze.py').read().split("open('analysis.txt','w')")[0].replace("P=out.append","P=lambda *a: None"))
L=[]
L.append("#### Facebook Reels (26; sorted by views)\n\n| Post | Slot | Topic | Hook | Length | Posted (Calgary) | Views | Avg watch | Actions | Likes |\n|---|---|---|---|---|---|---|---|---|---|")
for r in sorted(fb,key=lambda r:-r['views']):
    L.append(f"| {r['label']}{'' if r['inlog'] else ' †'} | {r['slot']} | {r['topic']} | {r['hook']} | {str(r['length'])+' s' if r['length'] else '?'} | {r['t']:%a %H:%M} | **{r['views']:,}** | {r['aw']} s | {r['act']} | {r['likes']} |")
L.append("\n#### Instagram Reels (34; sorted by views)\n\n| Post | Slot | Topic | Hook | Posted | Views | Avg watch | 3-s skip | Shares | per 1k views | Saves | Comments* |\n|---|---|---|---|---|---|---|---|---|---|---|---|")
for r in sorted(ig,key=lambda r:-r['views']):
    L.append(f"| {'TRIAL · ' if r['trial'] else ''}{r['label']}{'' if POSTS[r['id']][6] else ' †'} | {r['slot']} | {r['topic']} | {r['hook']} | {r['t']:%a %H:%M} | **{r['views']:,}** | {r['aw']:.1f} s | {r['skip']:.1f}% | {r['shares']} | {r['shk']:.1f} | {r['saves']} | {r['comments']} |")
L.append("\n#### YouTube uploads published Dec 7-11 with data (25; sorted by views)\n\n| Upload | Kind | Posted | Views | Avg view duration | Watch min | Likes | Comments |\n|---|---|---|---|---|---|---|---|")
for r in sorted(yt,key=lambda r:-r['views']):
    lab=POSTS[r['id']][0] if r['id'] in POSTS else r['id']
    L.append(f"| {lab} | {r['kind']} | {r['t']:%a %H:%M} | {r['views']} | {r['avd']} s | {r['wm']:.1f} | {r['likes']} | {r['comments']} |")
open('tables.md','w').write("\n".join(L)+"\n"); print(len(L))
