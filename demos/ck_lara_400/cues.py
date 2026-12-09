# sound cues, placed with the same fractions of each voice line that scenes.js uses (R = VR)
va = TL[7]['vo_at']; END = R(7, CUT); tQ = va + (END - va) * 0.456
six = R(5, 0.17); t5 = six - 0.75; four = R(5, 0.69); t5f = four - 0.6; tR5 = R(5, 0.78)
D4 = [R(4, 0.02), R(4, 0.205), R(4, 0.49)]; tB4 = R(4, 0.78); HITS = [0.2 + 1.15 * (k + 0.5) for k in range(8) if 0.2 + 1.15 * (k + 0.5) < tB4 - 0.1]
tS6 = R(6, 0.14); tG6 = R(6, 0.27); tM6 = R(6, 0.47); tP6 = R(6, 0.645); tH2 = R(2, 0.5)
CUES = [
    # s0 hook: the number, one innings, only once
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'impact_boom', 0.45, 1.3), c(0, 0.05, 'thud', 0.55), c(0, 0.2, 'pop', 0.3),
    c(0, R(0, 0.17), 'thud', 0.45), c(0, R(0, 0.17, 0.05), 'ding', 0.24, 1175), c(0, R(0, 0.72, -0.5), 'riser', 0.14, 0.5),
    c(0, R(0, 0.72), 'impact_boom', 0.45, 1.3), c(0, R(0, 0.72), 'thud', 0.55), c(0, R(0, 0.72, 0.08), 'cheer', 0.4), c(0, R(0, 0.72, 0.1), 'chime_up', 0.28), c(0, R(0, 0.72, 0.4), 'pop', 0.25),
    # s1 Antigua 1994: the count to 375
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.12, 'thud', 0.4), c(1, 0.55, 'pop', 0.3), c(1, R(1, 0.5, -0.25), 'pop', 0.3),
] + [c(1, R(1, 0.5) + i * (R(1, 0.74) - R(1, 0.5)) / 9, 'ticker_blip', 0.2) for i in range(9)] + [
    c(1, R(1, 0.74), 'ding', 0.28, 1319), c(1, R(1, 0.74, 0.05), 'cheer', 0.4), c(1, R(1, 0.84), 'impact_boom', 0.42, 1.2), c(1, R(1, 0.84), 'thud', 0.5), c(1, R(1, 0.84, 0.1), 'chime_up', 0.28), c(1, R(1, 0.84, 0.45), 'pop', 0.25),
    # s2 the record board: Hayden to the top
    c(2, 0.1, 'swoosh_news', 0.4, 0.8), c(2, 0.12, 'pop', 0.3), c(2, 0.35, 'thud', 0.35), c(2, tH2 - 0.6, 'riser', 0.15, 0.6),
    c(2, tH2, 'impact_boom', 0.45, 1.3), c(2, tH2, 'thud', 0.55), c(2, tH2 + 0.05, 'whoosh', 0.35, 0.4), c(2, tH2 + 0.1, 'cheer', 0.35),
    c(2, tH2 + 0.35, 'pop', 0.3), c(2, tH2 + 0.55, 'pop', 0.3), c(2, tH2 + 0.75, 'pop', 0.3), c(2, R(2, 0.77), 'thud', 0.5), c(2, R(2, 0.77, 0.05), 'ding', 0.24, 1047),
    # s3 six months on: the days tick over, the series score, the captain walks out
    c(3, 0.1, 'swoosh_news', 0.4, 0.8), c(3, 0.1, 'pop', 0.3),
] + [c(3, 0.2 + i * (R(3, 0.14) - 0.2) / 7, 'ticker_blip', 0.2) for i in range(7)] + [
    c(3, R(3, 0.14, -0.15), 'pop', 0.3), c(3, R(3, 0.14), 'ding', 0.24, 1319), c(3, R(3, 0.17, 0.1), 'thud', 0.4), c(3, R(3, 0.47), 'thud', 0.5), c(3, R(3, 0.47, 0.05), 'ding', 0.22, 1047),
    c(3, R(3, 0.47, 0.5), 'pop', 0.25), c(3, R(3, 0.8), 'pop', 0.35), c(3, R(3, 0.8, 0.05), 'cheer', 0.3),
    # s4 three days at the crease: bat on ball, the day cards, the spinner comes on
    c(4, 0.1, 'swoosh_news', 0.35, 0.8),
] + [x for i, t0 in enumerate(D4) for x in (c(4, t0, 'pop', 0.3), c(4, t0 + 0.08, 'ding', 0.22, [1047, 1175, 1319][i]))] + [c(4, h, 'bonk', 0.5) for h in HITS] + [c(4, h + 0.08, 'cheer', 0.25) for h in HITS] + [
    c(4, tB4 - 0.4, 'whoosh', 0.3, 0.4), c(4, tB4, 'thud', 0.45), c(4, tB4 + 0.05, 'pop', 0.3),
    # s5 the six to draw level, the four to go past
    c(5, 0.08, 'pop', 0.3), c(5, max(0.0, t5 - 0.5), 'whoosh', 0.3, 0.4), c(5, t5, 'bonk', 0.6), c(5, t5 + 0.02, 'riser', 0.16, 0.75),
    c(5, six, 'impact_boom', 0.45, 1.3), c(5, six + 0.02, 'cheer', 0.55), c(5, six + 0.1, 'chime_up', 0.3), c(5, max(R(5, 0.25), six + 0.1), 'pop', 0.3),
    c(5, t5f - 0.5, 'whoosh', 0.3, 0.4), c(5, t5f - 0.35, 'pop', 0.25), c(5, t5f, 'bonk', 0.55), c(5, four, 'thud', 0.5), c(5, four + 0.02, 'cheer', 0.45), c(5, four + 0.05, 'ding', 0.26, 1319),
    c(5, tR5, 'impact_boom', 0.45, 1.4), c(5, tR5, 'thud', 0.55), c(5, tR5 + 0.05, 'cheer', 0.5), c(5, tR5 + 0.12, 'chime_up', 0.32),
    # s6 400: the single, the numbers, the front page
    c(6, 0.1, 'swoosh_news', 0.35, 0.8),
] + [c(6, 0.1 + i * (tS6 - 0.1) / 8, 'ticker_blip', 0.2) for i in range(8)] + [
    c(6, tS6 - 0.12, 'bonk', 0.5), c(6, tS6, 'impact_boom', 0.5, 1.5), c(6, tS6 + 0.02, 'cheer', 0.6), c(6, tS6 + 0.1, 'chime_up', 0.34),
    c(6, tG6, 'pop', 0.3), c(6, tG6 + 0.3, 'pop', 0.3), c(6, tG6 + 0.6, 'pop', 0.3), c(6, tM6, 'pop', 0.3), c(6, tM6 + 0.05, 'ding', 0.2, 1047),
    c(6, tP6 - 0.2, 'whoosh', 0.4, 0.4), c(6, tP6, 'thud', 0.5), c(6, tP6 + 0.1, 'camera_shutter', 0.3), c(6, tP6 + 0.15, 'cheer', 0.4), c(6, tP6 + 0.5, 'pop', 0.3),
    # s7 the three highest scores, the question, the end card
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, 0.3, 'pop', 0.3), c(7, 0.55, 'pop', 0.3), c(7, 0.8, 'pop', 0.3), c(7, tQ, 'ding', 0.22, 1175), c(7, tQ + 0.15, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
