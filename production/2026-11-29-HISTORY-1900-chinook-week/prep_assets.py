#!/usr/bin/env python3
"""Cut the narrated items out of the real scans (The Weekly Herald, Calgary, Nov 29, 1900; Peel's Prairie Provinces /
Internet Archive CAH_1900112901) and tone them sepia. ONLY these crops are ever drawn: the front page is used for its
masthead strip alone, page 2 for the quoted items alone (visual-safety rule in the audit).
  python3 prep_assets.py /home/claude/hist/CAH_1900112901 assets/
"""
import sys, json, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
PAPER, INK = np.array([236, 220, 182.]), np.array([36, 23, 11.])
def tone(im, s):
    im = im.convert('L').resize((im.width * s, im.height * s), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2, percent=90, threshold=2))
    g = np.asarray(im, float) / 255; lo, hi = np.percentile(g, 2), np.percentile(g, 88); g = np.clip((g - lo) / (hi - lo), 0, 1) ** 1.15
    return Image.fromarray((INK + (PAPER - INK) * g[..., None]).astype('uint8'))
p0 = Image.open(f'{src}/p0.jpg'); p2 = Image.open(f'{src}/p2.jpg')
CLIPS = {  # name: (page, x0, y0, x1, y1) in scan pixels
 'masthead': (p0, 130, 40, 2160, 336, 1),      # top 11.6 % of the front page: title box and date line only
 'A': (p2, 68, 168, 348, 252, 4),              # THURSDAY'S NEWS / Get out your skates. / No doubt whatever now as to the presence of Winter.
 'B': (p2, 354, 164, 634, 233, 4),             # SATURDAY'S NEWS / Chinook weather at last. / Now our coal bills will be lighter.
 'C': (p2, 354, 296, 634, 327, 4),             # Straw hats and parasols may now be brought out again.
 'D': (p2, 354, 329, 634, 491, 4),             # Cole (Minnesota), Jefferson (Kansas), Nelson (South Dakota) arrivals
 'G': (p2, 354, 625, 634, 698, 4),             # Ghoricksn family, from Dakota to settle in the Calgary district
 'E': (p2, 66, 840, 348, 945, 4),              # the druggist's keys
 'F': (p2, 634, 858, 922, 1120, 4),            # FIRE BRIGADE HOCKEY CLUB ... black and white.
 'headA': (p2, 68, 168, 348, 194, 4), 'headB': (p2, 354, 164, 634, 192, 4),
}
meta = {}
for k, (pg, x0, y0, x1, y1, s) in CLIPS.items():
    tone(pg.crop((x0, y0, x1, y1)), s).save(f'{out}/{k}.jpg', quality=90); meta[k] = [x0, y0, x1, y1]
json.dump(meta, open(f'{out}/clips.json', 'w')); print(meta)
