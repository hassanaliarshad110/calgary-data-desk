#!/usr/bin/env python3
"""Cut the narrated article out of the real scan (Claresholm Review, Claresholm, Alta., Dec. 1st 1910, Vol. 6, No. 40; Peel's
Prairie Provinces / Internet Archive CHR_1910120101) and tone it sepia. ONLY these crops are ever drawn: the front page is used
for its masthead strip (title and date line) and for the one article "The Calgary College" (lower right column), cut tight to
the column. No other column, advertisement or item appears in any frame (visual-safety rule in the audit).
  python3 prep_assets.py /home/claude/hist/CHR_1910120101 assets/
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
CLIPS = {  # name: (page, x0, y0, x1, y1, upscale) in scan pixels
 'masthead': (p0, 60, 176, 1860, 424, 2),      # CLARESHOLM REVIEW title, VOLUME 6 / CLARESHOLM, ALTA., DEC. 1st 1910. / NO. 40 line only
 'title': (p0, 1517, 1700, 1803, 1750, 4),     # the headline "The Calgary College"
 'art': (p0, 1517, 1700, 1803, 2680, 4),       # the whole article column, headline to "(Continued on back page.)"
}
meta = {}
for k, (pg, x0, y0, x1, y1, s) in CLIPS.items():
    tone(pg.crop((x0, y0, x1, y1)), s).save(f'{out}/{k}.jpg', quality=88); meta[k] = [x0, y0, x1, y1]
json.dump(meta, open(f'{out}/clips.json', 'w')); print(meta)
