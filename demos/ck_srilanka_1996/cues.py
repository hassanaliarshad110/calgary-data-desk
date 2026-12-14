# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, P = PF)
D = lambda i: TL[i]['dur']
tB0 = R(0, P(0, 0, 0.36))
tA1 = R(1, P(1, 0, 0.5))
tA2 = R(2, P(2, 0, 0.5)); tX2 = R(2, 0.3); tH2 = R(2, 0.8)
tA3 = R(3, P(3, 0, 0.34)); tB3 = R(3, P(3, 1, 0.74)); tN3 = tA3 + 0.25
tA4 = R(4, P(4, 0, 0.64)); tC4 = R(4, 0.3)
t15 = R(5, P(5, 0, 0.15)); t25 = R(5, P(5, 1, 0.4)); t35 = R(5, P(5, 2, 0.66)); tN5 = R(5, 0.84)
tA6 = R(6, P(6, 0, 0.3)); tW6 = R(6, 0.86)
END = R(7, CUT); tQ7 = R(7, P(7, 0, 0.24))
CUES = [
    # s0 hook: the 42 lands, three overs tick in; then the 1996 card and the stamp
    c(0, 0.03, 'whoosh', 0.5, 0.4), c(0, 0.12, 'impact_boom', 0.5, 1.4), c(0, 0.12, 'thud', 0.6), c(0, 0.2, 'ding', 0.2, 1047), c(0, 0.5, 'pop', 0.3), c(0, 0.55, 'cheer', 0.4),
] + [c(0, 0.45 + i * 0.3, 'bonk', 0.22) for i in range(6) if 0.45 + i * 0.3 < tB0 - 0.25] + [c(0, 0.7 + i * 0.3, 'ticker_blip', 0.2) for i in range(3) if 0.7 + i * 0.3 < tB0 - 0.1] + [
    c(0, tB0 - 0.5, 'riser', 0.16, 0.5), c(0, tB0, 'swoosh_news', 0.4, 0.7), c(0, tB0 + 0.05, 'thud', 0.5), c(0, tB0 + 0.5, 'pop', 0.3), c(0, tB0 + 1.0, 'punch', 0.6), c(0, tB0 + 1.0, 'impact_boom', 0.5, 1.3), c(0, tB0 + 1.1, 'ding', 0.2, 784),
    # s1 the fielders drop in; the ring lights up; the two men outside
    c(1, 0.06, 'swoosh_news', 0.35, 0.7), c(1, 0.1, 'thud', 0.45),
] + [c(1, 0.15 + i * 0.06, 'ticker_blip', 0.14) for i in range(9)] + [
    c(1, 0.5, 'pop', 0.3), c(1, 0.7, 'pop', 0.25), c(1, 0.8, 'pop', 0.25), c(1, tA1 - 0.3, 'riser', 0.15, 0.5), c(1, tA1 + 0.35, 'punch', 0.6), c(1, tA1 + 0.35, 'thud', 0.55),
    c(1, tA1 + 0.5, 'ding', 0.22, 1047), c(1, tA1 + 0.52, 'pop', 0.3), c(1, tA1 + 0.8, 'ding', 0.22, 1319), c(1, tA1 + 0.82, 'pop', 0.3),
    # s2 the old plan struck out, ULTA, the new plan; the two openers; the stamp
    c(2, 0.06, 'whoosh', 0.4, 0.4), c(2, 0.1, 'thud', 0.45), c(2, 0.45, 'pop', 0.3), c(2, tX2, 'whoosh', 0.4, 0.25), c(2, tX2 + 0.2, 'punch', 0.65), c(2, tX2 + 0.2, 'impact_boom', 0.5, 1.3), c(2, tX2 + 0.55, 'chime_up', 0.3), c(2, tX2 + 0.57, 'pop', 0.3),
    c(2, tA2 - 0.05, 'swoosh_news', 0.4, 0.6), c(2, tA2 + 0.3, 'thud', 0.5), c(2, tA2 + 0.32, 'pop', 0.3), c(2, tA2 + 0.75, 'thud', 0.5), c(2, tA2 + 0.77, 'pop', 0.3),
    c(2, tH2 - 0.4, 'riser', 0.15, 0.4), c(2, tH2, 'punch', 0.65), c(2, tH2, 'impact_boom', 0.55, 1.4), c(2, tH2 + 0.05, 'bonk', 0.4), c(2, tH2 + 0.2, 'cheer', 0.5),
    # s3 Delhi: the date, India's board; then three overs and the count to 42; the result
    c(3, 0.06, 'swoosh_news', 0.4, 0.8), c(3, 0.1, 'thud', 0.45), c(3, 0.4, 'pop', 0.3), c(3, R(3, 0.08), 'whoosh', 0.3, 0.3), c(3, R(3, 0.12) + 0.05, 'thud', 0.5), c(3, R(3, 0.12) + 0.07, 'ding', 0.2, 1047), c(3, R(3, 0.2), 'pop', 0.3), c(3, R(3, 0.24), 'pop', 0.25), c(3, R(3, 0.22), 'cheer', 0.3),
    c(3, tA3 - 0.05, 'whoosh', 0.45, 0.35), c(3, tA3 + 0.05, 'thud', 0.5),
] + [c(3, tN3 + i * 0.42, 'bonk', 0.4) for i in range(3)] + [c(3, tN3 + 0.02 + i * 0.42, 'pop', 0.3) for i in range(3)] + [c(3, tN3 + 0.1 + i * 0.1, 'ticker_blip', 0.16) for i in range(12)] + [
    c(3, tN3 + 1.3, 'punch', 0.65), c(3, tN3 + 1.3, 'impact_boom', 0.55, 1.4), c(3, tN3 + 1.35, 'ding', 0.22, 1175), c(3, tN3 + 1.4, 'cheer', 0.45), c(3, tA3 + 1.5, 'pop', 0.25), c(3, tA3 + 1.75, 'pop', 0.25),
    c(3, tB3 + 0.3, 'thud', 0.6), c(3, tB3 + 0.3, 'punch', 0.55), c(3, tB3 + 0.4, 'chime_up', 0.3), c(3, tB3 + 0.7, 'pop', 0.3),
    # s4 the quarter-final: a shot every half second, the count to 82; then 113 in the 13th over
    c(4, 0.06, 'swoosh_news', 0.35, 0.7), c(4, 0.1, 'thud', 0.45),
] + [c(4, (i + 0.2) / 1.9, 'bonk', 0.34) for i in range(14) if (i + 0.2) / 1.9 < D(4) - 0.2] + [c(4, (i + 0.2) / 1.9 + 0.03, 'whoosh', 0.14, 0.3) for i in range(14) if (i + 0.2) / 1.9 < D(4) - 0.2] + [
    c(4, R(4, 0.2), 'thud', 0.5), c(4, R(4, 0.2) + 0.02, 'pop', 0.3),
] + [c(4, tC4 + i * (tA4 - tC4 - 0.2) / 8, 'ticker_blip', 0.16) for i in range(8)] + [
    c(4, R(4, 0.42), 'pop', 0.3), c(4, R(4, 0.52), 'pop', 0.3), c(4, tA4 - 0.25, 'ding', 0.2, 1175), c(4, tA4 - 0.5, 'riser', 0.15, 0.5),
    c(4, tA4, 'punch', 0.65), c(4, tA4, 'impact_boom', 0.55, 1.4), c(4, tA4 + 0.03, 'thud', 0.55), c(4, tA4 + 0.25, 'cheer', 0.5), c(4, tA4 + 0.9, 'chime_up', 0.3), c(4, tA4 + 0.92, 'pop', 0.3),
    # s5 the final: the date, Australia's 241; two wickets struck out; then de Silva and 107 not out
    c(5, 0.06, 'swoosh_news', 0.4, 0.8), c(5, 0.1, 'thud', 0.45), c(5, 0.35, 'pop', 0.3), c(5, t15 - 0.05, 'whoosh', 0.3, 0.3), c(5, t15 + 0.12, 'thud', 0.55), c(5, t15 + 0.14, 'ding', 0.2, 880), c(5, t15 + 0.7, 'pop', 0.3),
    c(5, t25 - 0.05, 'whoosh', 0.4, 0.3), c(5, t25 + 0.1, 'thud', 0.5), c(5, t25 + 0.3, 'thud', 0.5), c(5, t25 + 0.35, 'bonk', 0.45), c(5, t25 + 0.55, 'bonk', 0.45), c(5, t25 + 0.75, 'punch', 0.65), c(5, t25 + 0.75, 'impact_boom', 0.55, 1.4), c(5, t25 + 0.9, 'heartbeat', 0.5),
    c(5, t35 - 0.05, 'swoosh_news', 0.4, 0.6), c(5, t35 + 0.1, 'thud', 0.5), c(5, t35 + 0.12, 'pop', 0.3), c(5, tN5 - 0.5, 'riser', 0.16, 0.5), c(5, tN5, 'punch', 0.65), c(5, tN5, 'impact_boom', 0.55, 1.4), c(5, tN5 + 0.05, 'ding', 0.22, 1319), c(5, tN5 + 0.1, 'cheer', 0.65),
    c(5, tN5 + 0.3, 'pop', 0.3), c(5, tN5 + 0.6, 'pop', 0.3), c(5, tN5 + 0.9, 'pop', 0.3),
    # s6 the headline; never in a semi-final before; champions, the cup and the confetti
    c(6, 0.03, 'whoosh', 0.45, 0.5), c(6, 0.4, 'thud', 0.5), c(6, 0.5, 'camera_shutter', 0.3), c(6, 0.55, 'cheer', 0.4), c(6, tA6, 'thud', 0.5), c(6, tA6 + 0.02, 'pop', 0.3), c(6, tA6 + 0.5, 'pop', 0.3), c(6, tA6 + 0.9, 'pop', 0.25),
    c(6, tW6 - 0.6, 'riser', 0.16, 0.6), c(6, tW6, 'punch', 0.65), c(6, tW6, 'impact_boom', 0.55, 1.4), c(6, tW6 + 0.05, 'chime_up', 0.35), c(6, tW6 + 0.1, 'cheer', 0.7), c(6, tW6 + 0.3, 'ding', 0.22, 1319),
    # s7 changed for good; the award; the question; the end card
    c(7, 0.05, 'whoosh', 0.4, 0.3), c(7, 0.3, 'punch', 0.6), c(7, 0.3, 'impact_boom', 0.5, 1.3), c(7, 0.35, 'ding', 0.22, 1047), c(7, 0.7, 'thud', 0.5), c(7, 0.72, 'pop', 0.3),
] + [c(7, 0.2 + i * 0.3, 'bonk', 0.2) for i in range(9) if 0.2 + i * 0.3 < END - 0.3] + [
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
