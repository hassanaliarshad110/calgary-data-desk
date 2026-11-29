#!/usr/bin/env python3
"""Cut the narrated items out of the real scan (The Calgary Herald, Friday Nov 30, 1883, Number 14; Peel's Prairie Provinces /
Internet Archive CAA_1883113001, page 1) and tone them sepia. ONLY these crops are ever drawn (visual-safety rule in the audit):
the masthead with its date line, and the eight narrated items, each cut tight inside its own column. The ASSAULT,
SAD BEREAVEMENT and WHISKEY RAID items sit elsewhere on the page and are outside every box below.
  python3 prep_assets.py /home/claude/hist/CAA_1883113001 assets/
"""
import sys, json, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
PAPER, INK = np.array([236, 220, 182.]), np.array([36, 23, 11.])
def tone(im, s):
    im = im.convert('L').resize((im.width * s, im.height * s), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2, percent=90, threshold=2))
    g = np.asarray(im, float) / 255; lo, hi = np.percentile(g, 2), np.percentile(g, 88); g = np.clip((g - lo) / (hi - lo), 0, 1) ** 1.15
    return Image.fromarray((INK + (PAPER - INK) * g[..., None]).astype('uint8'))
p0 = Image.open(f'{src}/p0.jpg')
CLIPS = {  # name: (page, x0, y0, x1, y1, scale) in scan pixels
 'masthead': (p0, 150, 300, 1990, 546, 1),   # title, sub-title and the date line "FRIDAY, NOVEMBER 30, 1883 ... NUMBER 14" only
 'oyster': (p0, 1378, 571, 1670, 599, 4),    # Fresh Oysters at King's & Co's.
 'august': (p0, 1374, 1703, 1670, 1747, 4),  # "...since the C. / P. R. reached here last August, over" (two lines of LARGE BUSINESS)
 'invest': (p0, 1378, 790, 1670, 926, 4),    # WILL INVEST: Sheriff Temple ... as soon as the town is located
 'bow': (p0, 1678, 830, 1975, 920, 4),       # THE BOW: ice bridge
 'rink': (p0, 1061, 2228, 1356, 2646, 4),    # SKATING RINK (one column, whole item)
 'curl': (p0, 1378, 1000, 1670, 1202, 4),    # CURLIANA
 'trains': (p0, 1678, 1037, 1975, 1151, 4),  # THE TRAINS
}
meta = {}
for k, (pg, x0, y0, x1, y1, s) in CLIPS.items():
    tone(pg.crop((x0, y0, x1, y1)), s).save(f'{out}/{k}.jpg', quality=90); meta[k] = [x0, y0, x1, y1]
json.dump(meta, open(f'{out}/clips.json', 'w')); print(meta)
