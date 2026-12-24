# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# soft pops for cards, a thud per wicket, the bat on each of the four hits of the 47th over, and one swell of crowd when the chase is done.
D = lambda i: TL[i]['dur']
tN0 = R(0, NP(0, 0.143)) + 0.02; tW0 = R(0, NP(0, 0.339)) + 0.05; tL0 = R(0, 0.78)
tA1 = R(1, NP(1, 0.192)) + 0.05; tZ1 = R(1, NP(1, 0.49)) + 0.05; tF1 = R(1, NP(1, 0.711)) + 0.05
t91 = R(2, 0.2); tJ2 = R(2, NP(2, 0.37)) + 0.05; tM2 = R(2, NP(2, 0.638)) + 0.05; tC2 = R(2, NP(2, 0.802)) + 0.05; stp = max(0.5, t91 - 0.25) / 7
tD3 = R(3, 0.25); tH3 = R(3, NP(3, 0.341)) + 0.05; tC3 = R(3, 0.47); tG3 = R(3, NP(3, 0.543)) + 0.08; tZ3 = R(3, NP(3, 0.74)) + 0.05
tP4 = R(4, NP(4, 0.161)) + 0.05; tB4 = R(4, NP(4, 0.357)) + 0.05; tC4 = R(4, NP(4, 0.583)) + 0.05; gap4 = min(0.42, max(0.25, (tC4 - tB4) / 4.2))
tW5 = R(5, NP(5, 0.155)) + 0.05; tD5 = R(5, NP(5, 0.37)) + 0.05; tDot = R(5, 0.6); HIT = [R(5, 0.70), R(5, 0.772), R(5, 0.848), R(5, 0.945)]
tb6 = R(6, 0.19); t46 = R(6, 0.36); t66 = R(6, 0.47); tF6 = R(6, NP(6, 0.558)) + 0.05; tR6 = R(6, NP(6, 0.809)) + 0.05
END = R(7, CUT); tQ7 = min(R(7, NP(7, 0.243)) + 0.05, END - 1.3)
CUES = [
    # s0 hook: the chip lands, the number lands, two labels, the stamp
    c(0, 0.03, 'whoosh', 0.35, 0.4), c(0, 0.08, 'thud', 0.45), c(0, tN0, 'impact_boom', 0.4, 1.2), c(0, tN0 + 0.02, 'punch', 0.5),
    c(0, tW0, 'pop', 0.28), c(0, tW0 + 0.45, 'pop', 0.28), c(0, tL0, 'slap', 0.35), c(0, tL0 + 0.03, 'ding', 0.16, 784),
    # s1 date card, the total, the opener's hundred to the crowd, the first
    c(1, 0.05, 'swoosh_news', 0.3, 0.8), c(1, 0.1, 'thud', 0.4), c(1, 0.55, 'pop', 0.25), c(1, tA1, 'pop', 0.3), c(1, tA1 + 0.03, 'ding', 0.15, 988),
    c(1, tZ1, 'cheer', 0.32), c(1, tZ1 + 0.2, 'pop', 0.28), c(1, tF1, 'punch', 0.4), c(1, tF1 + 0.03, 'chime_up', 0.26),
    # s2 seven wickets, the score, how far there is to go, the two men left
    c(2, 0.05, 'swoosh_news', 0.22, 0.5),
] + [c(2, 0.2 + i * stp, 'thud', 0.32) for i in range(7)] + [
    c(2, t91, 'impact_boom', 0.45, 1.4), c(2, t91 + 0.01, 'punch', 0.5), c(2, t91 + 0.3, 'pop', 0.22), c(2, tJ2 - 0.15, 'whoosh', 0.22, 0.3), c(2, tJ2, 'punch', 0.42), c(2, tJ2 + 0.03, 'ding', 0.18, 784),
    c(2, tM2, 'pop', 0.3), c(2, tC2, 'pop', 0.3),
    # s3 the ball up and out of the hands; the hundred; the cramp; the fall; the next man at the rope
    c(3, tD3 - 0.75, 'whoosh', 0.22, 0.6), c(3, tD3, 'thud', 0.4), c(3, tD3 + 0.12, 'slap', 0.35), c(3, tH3, 'pop', 0.3), c(3, tH3 + 0.03, 'chime_up', 0.24),
    c(3, tC3, 'slap', 0.32), c(3, tG3 + 0.3, 'thud', 0.5), c(3, tG3 + 0.32, 'impact_boom', 0.25, 0.8), c(3, tG3 + 0.45, 'pop', 0.22), c(3, tZ3, 'pop', 0.3), c(3, tZ3 + 0.03, 'ding', 0.14, 659),
    # s4 back on his feet; six hits from one spot; the partnership bar fills
    c(4, 0.06, 'pop', 0.3), c(4, 0.09, 'chime_up', 0.2), c(4, tP4, 'pop', 0.3),
] + [x for j in range(6) for x in (c(4, tB4 + j * gap4, 'punch', 0.36), c(4, tB4 + j * gap4 + 0.4, 'pop', 0.22))] + [
    c(4, tB4 + 0.6, 'cheer', 0.22), c(4, tC4 - 0.05, 'swoosh_news', 0.2, 0.5),
] + [c(4, tC4 + 0.15 + i * 0.1, 'ticker_blip', 0.12) for i in range(7)] + [
    c(4, tC4 + 0.6, 'pop', 0.22),
    # s5 two counters with one number; a dot; six, six, four, six
    c(5, 0.05, 'pop', 0.25), c(5, tW5, 'thud', 0.4), c(5, tD5, 'thud', 0.4), c(5, tD5 + 0.25, 'ding', 0.18, 988), c(5, tDot, 'pop', 0.2),
] + [x for i, h in enumerate(HIT) for x in (c(5, h - 0.3, 'whoosh', 0.18, 0.3), c(5, h, 'punch', 0.5), c(5, h + 0.12, 'pop', 0.26), c(5, h + 0.14, 'ding', 0.14, (784, 880, 988, 1175)[i]))] + [
    c(5, HIT[0] + 0.1, 'cheer', 0.22), c(5, HIT[1] + 0.1, 'cheer', 0.24), c(5, HIT[3], 'impact_boom', 0.5, 1.6), c(5, HIT[3] + 0.05, 'chime_up', 0.35), c(5, HIT[3] + 0.05, 'cheer', 0.5), c(5, HIT[3] + 0.7, 'cheer', 0.4),
    # s6 the number, three counters, what was first, the result
    c(6, 0.08, 'impact_boom', 0.4, 1.2), c(6, 0.1, 'punch', 0.45), c(6, 0.15, 'cheer', 0.25), c(6, tb6, 'pop', 0.28), c(6, tb6 + 0.03, 'ding', 0.15, 784), c(6, t46, 'pop', 0.28), c(6, t46 + 0.03, 'ding', 0.15, 988), c(6, t66, 'pop', 0.28), c(6, t66 + 0.03, 'ding', 0.15, 1175),
    c(6, tF6, 'punch', 0.45), c(6, tF6 + 0.03, 'chime_up', 0.3), c(6, tR6 - 0.05, 'swoosh_news', 0.22, 0.5), c(6, tR6 + 0.2, 'thud', 0.4), c(6, tR6 + 0.45, 'slap', 0.25),
    # s7 the front page; the question; the end card
    c(7, 0.03, 'whoosh', 0.3, 0.45), c(7, 0.45, 'thud', 0.4), c(7, 0.52, 'camera_shutter', 0.2), c(7, 0.7, 'pop', 0.26), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
