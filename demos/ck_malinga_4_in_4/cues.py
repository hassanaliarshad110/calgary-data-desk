# sound cues, placed with the same fractions of each voice line that scenes.js uses (R = VR)
va = TL[7]['vo_at']; END = R(7, CUT); at7 = lambda f: va + (END - va) * (f / CUT); tB7 = at7(0.155); tQ7 = at7(0.395)
tB0 = R(0, 0.389); tC0 = R(0, 0.66)
tA1 = R(1, 0.351); tB1 = R(1, 0.749)
tA2 = R(2, 0.294); tH1 = R(2, 0.53); tR1 = tH1 - 0.4; tSw = R(2, 0.616) - 0.05; tH2 = R(2, 0.8); tR2 = tH2 - 0.4; tC2 = R(2, 0.93)
tA3 = R(3, 0.228); tE3 = R(3, 0.8); tR3 = tE3 - 0.4; tK3 = tE3 + 0.2; tT3 = R(3, 0.925) + 0.08
tY4 = R(4, 0.162) + 0.05; tH4 = R(4, 0.31); tR4 = tH4 - 0.62; tF4 = R(4, 0.502) + 0.05
tA5 = R(5, 0.436) - 0.05; tM5 = R(5, 0.8)
tE6 = R(6, 0.47); tR6 = tE6 - 0.36; tF6 = R(6, 0.585); tW6 = R(6, 0.69)
CUES = [
    # s0 hook: 4 to win, 5 in hand, then the four W's and the stamp
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'impact_boom', 0.45, 1.3), c(0, 0.05, 'thud', 0.55), c(0, 0.6, 'heartbeat', 0.35), c(0, tB0, 'pop', 0.3), c(0, tB0 + 0.02, 'thud', 0.4), c(0, tC0 - 0.4, 'riser', 0.14, 0.4),
] + [x for i, f in enumerate((1047, 1175, 1319, 1568)) for x in (c(0, tC0 + i * 0.14, 'thud', 0.5), c(0, tC0 + i * 0.14, 'ding', 0.2, f))] + [
    c(0, tC0 + 0.5, 'impact_boom', 0.45, 1.3), c(0, tC0 + 0.5, 'thud', 0.55), c(0, tC0 + 0.55, 'cheer', 0.3),
    # s1 Providence: the date, the teams, the scoreboard
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.12, 'thud', 0.4), c(1, 0.5, 'pop', 0.3), c(1, tA1, 'pop', 0.3), c(1, tA1 + 0.05, 'ding', 0.22, 1047), c(1, tA1 + 0.4, 'pop', 0.22), c(1, tB1, 'thud', 0.5), c(1, tB1 + 0.05, 'ding', 0.24, 1319),
] + [c(1, tB1 + 0.5 + i * 0.15, 'ticker_blip', 0.2) for i in range(3)] + [
    # s2 Pollock bowled; Hall caught at cover
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.12, 'pop', 0.3), c(2, 0.25, 'pop', 0.25), c(2, tA2, 'pop', 0.3), c(2, tR1 - 0.5, 'riser', 0.15, 0.5), c(2, tR1, 'whoosh', 0.45, 0.4),
    c(2, tH1, 'punch', 0.6), c(2, tH1, 'impact_boom', 0.5, 1.4), c(2, tH1 + 0.02, 'bonk', 0.4), c(2, tH1 + 0.05, 'cheer', 0.45), c(2, tH1 + 0.12, 'ding', 0.24, 1047),
    c(2, tSw, 'whoosh', 0.3, 0.3), c(2, tSw + 0.08, 'pop', 0.3), c(2, tR2, 'whoosh', 0.45, 0.4), c(2, tH2, 'bonk', 0.45), c(2, tH2 + 0.08, 'pop', 0.3), c(2, tC2, 'thud', 0.5), c(2, tC2, 'ding', 0.24, 1175), c(2, tC2 + 0.03, 'cheer', 0.45),
    # s3 the over between, then Kallis caught behind: the hat-trick
    c(3, 0.1, 'swoosh_news', 0.3, 0.7), c(3, 0.12, 'pop', 0.3), c(3, 0.4, 'ticker_blip', 0.2), c(3, tA3 + 0.55, 'pop', 0.3), c(3, tR3 - 0.5, 'riser', 0.15, 0.5), c(3, tR3, 'whoosh', 0.45, 0.4), c(3, tE3, 'bonk', 0.3),
    c(3, tK3, 'thud', 0.55), c(3, tK3 + 0.02, 'pop', 0.3), c(3, tK3 + 0.05, 'ding', 0.24, 1319), c(3, tK3 + 0.05, 'cheer', 0.4), c(3, tT3, 'impact_boom', 0.5, 1.4), c(3, tT3, 'thud', 0.55), c(3, tT3 + 0.05, 'cheer', 0.6), c(3, tT3 + 0.1, 'chime_up', 0.3),
    # s4 the yorker to Ntini; four in four
    c(4, 0.12, 'pop', 0.3), c(4, 0.3, 'heartbeat', 0.4), c(4, tR4, 'whoosh', 0.5, 0.6), c(4, tY4, 'thud', 0.45), c(4, tY4, 'pop', 0.3), c(4, tH4, 'punch', 0.7), c(4, tH4, 'impact_boom', 0.55, 1.5), c(4, tH4 + 0.02, 'bonk', 0.45), c(4, tH4 + 0.05, 'cheer', 0.6),
    c(4, tH4 + 0.12, 'ding', 0.26, 1568), c(4, tH4 + 0.35, 'pop', 0.3), c(4, tF4 - 0.4, 'riser', 0.14, 0.4), c(4, tF4, 'impact_boom', 0.45, 1.3), c(4, tF4, 'thud', 0.55), c(4, tF4 + 0.1, 'chime_up', 0.3), c(4, tF4 + 0.35, 'pop', 0.3), c(4, tF4 + 0.4, 'cheer', 0.35),
] + [c(4, tF4 + 0.9 + i * 0.16, 'ticker_blip', 0.2) for i in range(4)] + [
    # s5 207/9, three to win; the ball past the off stump
    c(5, 0.1, 'swoosh_news', 0.3, 0.7), c(5, 0.12, 'thud', 0.45), c(5, R(5, 0.02), 'pop', 0.3), c(5, R(5, 0.02) + 0.02, 'thud', 0.4), c(5, R(5, 0.22), 'pop', 0.3), c(5, R(5, 0.22) + 0.02, 'thud', 0.4), c(5, 0.5, 'heartbeat', 0.45), c(5, 1.4, 'heartbeat', 0.45),
    c(5, tA5, 'whoosh', 0.35, 0.35), c(5, tA5 + 0.05, 'pop', 0.3), c(5, tM5 - 0.75, 'riser', 0.18, 0.75), c(5, tM5 - 0.1, 'whoosh', 0.5, 0.3), c(5, tM5, 'thud', 0.5), c(5, tM5 + 0.02, 'pop', 0.3), c(5, tM5 + 0.1, 'cheer', 0.35), c(5, tM5 + 0.2, 'heartbeat', 0.45),
    # s6 the edge through the slips for four; the result
    c(6, 0.1, 'swoosh_news', 0.3, 0.7), c(6, 0.12, 'pop', 0.3), c(6, 0.6, 'heartbeat', 0.4), c(6, 1.6, 'heartbeat', 0.4), c(6, tR6, 'whoosh', 0.4, 0.36), c(6, tE6, 'bonk', 0.4), c(6, tE6 + 0.02, 'pop', 0.3),
    c(6, tF6, 'impact_boom', 0.5, 1.4), c(6, tF6, 'thud', 0.55), c(6, tF6 + 0.03, 'cheer', 0.6), c(6, tF6 + 0.08, 'ding', 0.26, 1319), c(6, tW6, 'thud', 0.5), c(6, tW6 + 0.05, 'chime_up', 0.3), c(6, tW6 + 0.1, 'cheer', 0.45), c(6, tW6 + 1.1, 'pop', 0.25),
] + [c(6, tW6 + 0.75 + i * 0.2, 'ticker_blip', 0.2) for i in range(3)] + [
    # s7 the front page, 2019, the question, the end card
    c(7, 0.05, 'whoosh', 0.4, 0.4), c(7, 0.3, 'thud', 0.45), c(7, 0.4, 'camera_shutter', 0.3), c(7, tB7, 'thud', 0.5), c(7, tB7 + 0.02, 'pop', 0.3), c(7, tB7 + 0.05, 'ding', 0.22, 1047),
] + [c(7, tB7 + 0.5 + i * 0.12, 'ticker_blip', 0.2) for i in range(4)] + [
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
