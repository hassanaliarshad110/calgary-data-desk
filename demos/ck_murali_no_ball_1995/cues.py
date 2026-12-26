# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a tick for each red mark on the over map, a thud when the umpire's arm goes out, soft pops for cards and labels,
# a lab blip for the cameras, a rising chime when the rule lands, a shutter for the front pages.
D = lambda i: TL[i]['dur']
tF0 = R(0, NP(0, 0.33)) + 0.05; tK0 = R(0, NP(0, 0.56)) + 0.05; tN0 = R(0, NP(0, 0.84)) + 0.03
tG1 = R(1, NP(1, 0.3)) + 0.03; tV1 = R(1, 0.53); tA1 = R(1, NP(1, 0.76)) + 0.03
tR2 = R(2, 0.2); tB2 = R(2, 0.31); tV2 = R(2, NP(2, 0.47)) + 0.05; tT2 = R(2, NP(2, 0.84)) + 0.03
tM3 = R(3, 0.04); tD3 = R(3, NP(3, 0.4)) + 0.03; tZ3 = R(3, 0.82)
tJ4 = R(4, 0.12); tP4 = R(4, 0.49); tF4 = R(4, NP(4, 0.6)) + 0.05; tE4 = R(4, NP(4, 0.84)) + 0.03
tG5 = R(5, NP(5, 0.36)) + 0.05; tH5 = R(5, 0.56); tL5 = R(5, 0.86)
tW6 = R(6, NP(6, 0.4)) + 0.03; tH6 = R(6, 0.37); tE6 = R(6, NP(6, 0.62)) + 0.05; tX6 = R(6, NP(6, 0.78)) + 0.25
END = R(7, CUT); tW7 = R(7, NP(7, 0.05)) + 0.03; tQ7 = min(R(7, NP(7, 0.3)) + 0.05, END - 1.3)
CUES = [
    # s0 hook: the title, seven marks one after another, not the foot, the elbow, the name
    c(0, 0.03, 'whoosh', 0.3, 0.4), c(0, 0.08, 'impact_boom', 0.42, 1.2), c(0, 0.09, 'punch', 0.5),
] + [x for i in range(7) for x in (c(0, 0.2 + i * 0.16, 'typewriter_key', 0.5), c(0, 0.21 + i * 0.16, 'ding', 0.1, 660 + i * 40))] + [
    c(0, tF0, 'pop', 0.3), c(0, tF0 + 0.45, 'bonk', 0.22), c(0, tK0, 'punch', 0.45), c(0, tK0 + 0.03, 'ding', 0.18, 988), c(0, tN0, 'slap', 0.36), c(0, tN0 + 0.03, 'chime_up', 0.28),
    # s1 the date, the ground, the two sides, the young bowler
    c(1, 0.05, 'swoosh_news', 0.26, 0.7), c(1, 0.1, 'thud', 0.4), c(1, 0.3, 'cheer', 0.3), c(1, tG1, 'pop', 0.28), c(1, tV1, 'pop', 0.3), c(1, tV1 + 0.35, 'pop', 0.22), c(1, tA1, 'pop', 0.3), c(1, tA1 + 0.03, 'ding', 0.15, 880),
    # s2 the delivery, the call, his view, the word
    c(2, tR2 - 0.05, 'whoosh', 0.22, 0.35), c(2, tB2, 'thud', 0.45), c(2, tB2 + 0.02, 'punch', 0.4), c(2, tB2 + 0.05, 'ding', 0.16, 784), c(2, tV2, 'pop', 0.3), c(2, tT2, 'slap', 0.4), c(2, tT2 + 0.03, 'impact_boom', 0.3, 1.0),
    # s3 the walk to the other end, the second umpire, nought
    c(3, 0.06, 'swoosh_news', 0.22, 0.5), c(3, 0.12, 'pop', 0.28), c(3, tM3 + 1.5, 'thud', 0.3), c(3, tD3, 'pop', 0.3), c(3, tZ3, 'chime_up', 0.3), c(3, tZ3 + 0.02, 'pop', 0.28),
    # s4 the lab: cameras, the stamp, the dashed line, the last line
    c(4, 0.25, 'ticker_blip', 0.16), c(4, 0.4, 'ticker_blip', 0.16), c(4, tJ4, 'pop', 0.26), c(4, tP4, 'slap', 0.4), c(4, tP4 + 0.03, 'ding', 0.18, 1047), c(4, tF4 + 0.3, 'pop', 0.3), c(4, tF4 + 0.4, 'ticker_blip', 0.14), c(4, tE4, 'punch', 0.4), c(4, tE4 + 0.03, 'ding', 0.16, 784),
    # s5 the wall of arms lights up; nearly every bowler
    c(5, 0.08, 'pop', 0.3), c(5, 0.15, 'swoosh_news', 0.2, 0.5),
] + [c(5, tG5 + i * 0.07, 'ticker_blip', 0.1) for i in range(0, 18, 2)] + [
    c(5, tH5, 'impact_boom', 0.38, 1.2), c(5, tH5 + 0.01, 'punch', 0.45), c(5, tH5 + 0.35, 'pop', 0.24), c(5, tL5, 'pop', 0.24),
    # s6 the date, the wedge opens to fifteen, every bowler, the eye, today
    c(6, 0.05, 'swoosh_news', 0.24, 0.6), c(6, 0.1, 'thud', 0.4), c(6, 0.75, 'pop', 0.26), c(6, tW6, 'riser', 0.16, 0.9), c(6, tW6 + 0.9, 'ding', 0.2, 988), c(6, tW6 + 0.92, 'punch', 0.4), c(6, tH6, 'pop', 0.3),
    c(6, tE6, 'pop', 0.3), c(6, tX6, 'slap', 0.3), c(6, max(tE6 + 1.0, D(6) - 1.25), 'chime_up', 0.26),
    # s7 two front pages; the question; the end card
    c(7, 0.04, 'whoosh', 0.26, 0.45), c(7, 0.5, 'thud', 0.4), c(7, tW7 - 0.05, 'whoosh', 0.28, 0.45), c(7, tW7 + 0.45, 'thud', 0.45), c(7, tW7 + 0.5, 'camera_shutter', 0.3), c(7, tW7 + 0.9, 'cheer', 0.32),
    c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
