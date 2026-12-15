# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP)
D = lambda i: TL[i]['dur']
tB0 = R(0, NP(0, 0.435)); tK0 = R(0, NP(0, 0.795))
tS1 = R(1, 0.05); tC1 = R(1, NP(1, 0.237)); tB1 = R(1, NP(1, 0.425)) - 0.04
tT2 = R(2, NP(2, 0.325)); tC2 = R(2, NP(2, 0.581))
tR3 = R(3, NP(3, 0.377)); tK3 = R(3, NP(3, 0.737))
tA4 = R(4, NP(4, 0.41)) - 0.06; tI4 = R(4, NP(4, 0.724)); tp4 = R(4, 0.2)
tN5 = R(5, 0.03); tW5 = R(5, 0.34); tR5 = R(5, 0.46); tP5 = R(5, 0.74)
tP6 = R(6, NP(6, 0.126)); tH6 = R(6, NP(6, 0.566)) + 0.05
END = R(7, CUT); tQ7 = R(7, NP(7, 0.288))
CUES = [
    # s0 hook: the ball is released, hangs in the air, bends; the two titles; the stamp
    c(0, 0.04, 'whoosh', 0.45, 0.4), c(0, 0.08, 'thud', 0.4), c(0, 0.3, 'whoosh', 0.4, 1.6), c(0, tB0 - 0.45, 'riser', 0.16, 0.45), c(0, tB0, 'impact_boom', 0.5, 1.3), c(0, tB0, 'punch', 0.6), c(0, tB0 + 0.05, 'ding', 0.22, 1175),
    c(0, tB0 + 0.55, 'bonk', 0.4), c(0, tB0 + 0.6, 'cheer', 0.35), c(0, tK0, 'punch', 0.65), c(0, tK0 + 0.02, 'thud', 0.55), c(0, tK0 + 0.1, 'ding', 0.22, 1319),
    # s1 the ball close up: SEAM, CHAMAK; then the bowler polishing
    c(1, 0.04, 'swoosh_news', 0.35, 0.7), c(1, 0.08, 'pop', 0.3), c(1, tS1, 'thud', 0.45), c(1, tS1 + 0.02, 'ding', 0.2, 1047), c(1, tC1, 'thud', 0.45), c(1, tC1 + 0.02, 'magic_sparkle', 0.22, 0.9),
    c(1, tB1, 'whoosh', 0.45, 0.4), c(1, tB1 + 0.05, 'pop', 0.3), c(1, tB1 + 0.3, 'pop', 0.3),
] + [c(1, tB1 + 0.2 + i * 0.42, 'whoosh', 0.14, 0.22) for i in range(7) if tB1 + 0.2 + i * 0.42 < D(1) - 0.2] + [
    c(1, tB1 + 0.75, 'magic_sparkle', 0.2, 1.0), c(1, tB1 + 0.75, 'ding', 0.18, 1568),
    # s2 from above: the seam turns off the straight line; the polished half leads
    c(2, 0.04, 'swoosh_news', 0.35, 0.7), c(2, 0.08, 'pop', 0.3), c(2, tT2 - 0.3, 'riser', 0.14, 0.3), c(2, tT2, 'whoosh', 0.45, 0.35), c(2, tT2 + 0.2, 'punch', 0.55), c(2, tT2 + 0.22, 'ding', 0.2, 1175), c(2, tT2 + 0.25, 'pop', 0.3),
    c(2, tC2, 'magic_sparkle', 0.22, 1.0), c(2, tC2 + 0.08, 'thud', 0.45), c(2, tC2 + 0.1, 'pop', 0.3),
    # s3 the air: wind bed, the smooth side lets go, the seam side stirs and clings
    c(3, 0.0, 'amb_wind', 0.16, 8), c(3, 0.04, 'swoosh_news', 0.3, 0.7), c(3, 0.25, 'pop', 0.35), c(3, 0.37, 'thud', 0.4), c(3, tR3, 'whoosh', 0.4, 0.4), c(3, tR3 + 0.07, 'thud', 0.45), c(3, tR3 + 0.1, 'pop', 0.3),
] + [c(3, tR3 + 0.3 + i * 0.16, 'ticker_blip', 0.12) for i in range(6)] + [
    c(3, tK3, 'ding', 0.22, 1319), c(3, tK3 + 0.02, 'pop', 0.35),
    # s4 the push; then the pitch from above: outswing, inswing
    c(4, 0.04, 'swoosh_news', 0.35, 0.7), c(4, 0.08, 'thud', 0.45), c(4, tp4, 'whoosh', 0.5, 0.4), c(4, tp4 + 0.1, 'punch', 0.6), c(4, tp4 + 0.12, 'bonk', 0.35),
    c(4, tA4, 'swoosh_news', 0.4, 0.6), c(4, tA4 + 0.12, 'whoosh', 0.4, 0.9), c(4, tA4 + 0.14, 'pop', 0.3), c(4, tA4 + 0.4, 'thud', 0.45), c(4, tA4 + 1.05, 'ding', 0.2, 1175),
    c(4, tI4, 'whoosh', 0.4, 0.9), c(4, tI4 + 0.02, 'pop', 0.3), c(4, tI4 + 0.28, 'thud', 0.45), c(4, tI4 + 0.95, 'bonk', 0.4), c(4, tI4 + 0.97, 'ding', 0.2, 1319),
    # s5 the name plate; the tunnel, the fan winding up, the reading stops at 113
    c(5, 0.04, 'swoosh_news', 0.35, 0.7), c(5, tN5 + 0.05, 'thud', 0.45), c(5, tN5 + 0.07, 'pop', 0.3), c(5, tW5 - 0.45, 'whoosh', 0.4, 0.4), c(5, tW5 - 0.2, 'thud', 0.45), c(5, tR5 - 0.1, 'amb_wind', 0.2, max(1.0, tP5 - tR5 + 0.6)), c(5, tR5, 'riser', 0.2, max(0.5, tP5 - tR5)),
] + [c(5, tR5 + i * (tP5 - tR5) / 10, 'ticker_blip', 0.18) for i in range(10)] + [
    c(5, tP5, 'impact_boom', 0.5, 1.3), c(5, tP5, 'punch', 0.6), c(5, tP5 + 0.04, 'ding', 0.24, 1175), c(5, tP5 + 0.1, 'pop', 0.3), c(5, tP5 + 0.42, 'pop', 0.3),
    # s6 the cloudy ground; our front page; the stamp; the guess
    c(6, 0.0, 'amb_wind', 0.12, 4), c(6, 0.05, 'pop', 0.3), c(6, tP6, 'whoosh', 0.45, 0.5), c(6, tP6 + 0.4, 'thud', 0.5), c(6, tP6 + 0.45, 'camera_shutter', 0.3), c(6, tP6 + 0.7, 'punch', 0.55), c(6, tP6 + 0.72, 'ding', 0.2, 1047),
    c(6, tH6 - 0.05, 'swoosh_news', 0.35, 0.6), c(6, tH6 + 0.1, 'thud', 0.45), c(6, tH6 + 0.12, 'chime_up', 0.26),
    # s7 the question, the crown; the end card
    c(7, 0.05, 'whoosh', 0.4, 0.3), c(7, 0.2, 'thud', 0.45), c(7, 0.25, 'ding', 0.2, 1319), c(7, tQ7, 'punch', 0.5), c(7, tQ7 + 0.03, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
