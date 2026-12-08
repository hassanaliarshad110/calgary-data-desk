# sound cues, placed with the same fractions of each voice line that scenes.js uses (R = VR)
va = TL[7]['vo_at']; END = R(7, CUT)
B4 = [R(4, 0.6), R(4, 0.73), R(4, 0.86)]
CUES = [
    # s0 hook: the result, the name, the last ball
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'pop', 0.3), c(0, 0.3, 'thud', 0.5), c(0, 0.34, 'impact_boom', 0.35, 1.0),
    c(0, R(0, 0.37), 'impact_boom', 0.45, 1.3), c(0, R(0, 0.37), 'thud', 0.55), c(0, R(0, 0.37, 0.08), 'cheer', 0.45), c(0, R(0, 0.37, 0.1), 'chime_up', 0.28),
    c(0, R(0, 0.74, -0.25), 'whoosh', 0.35, 0.4), c(0, R(0, 0.74), 'thud', 0.5), c(0, R(0, 0.74, 0.05), 'ding', 0.26, 1175),
    # s1 the ground, the date, the two teams
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.0, 'amb_rain', 0.05, 6), c(1, 0.14, 'thud', 0.4), c(1, 0.75, 'pop', 0.3), c(1, R(1, 0.26), 'pop', 0.35), c(1, R(1, 0.6), 'thud', 0.45), c(1, R(1, 0.6, 0.15), 'pop', 0.25),
    c(1, R(1, 0.86), 'thud', 0.5), c(1, R(1, 0.86, 0.05), 'ding', 0.24, 1319), c(1, R(1, 0.86, 0.45), 'ticker_blip', 0.25),
    # s2 the board, and no sixes
    c(2, 0.1, 'swoosh_news', 0.4, 0.8), c(2, 0.14, 'thud', 0.4), c(2, R(2, 0.08), 'ticker_blip', 0.3), c(2, R(2, 0.37), 'ticker_blip', 0.3), c(2, R(2, 0.37, 0.4), 'ticker_blip', 0.3), c(2, R(2, 0.37, 0.8), 'ticker_blip', 0.3),
    c(2, R(2, 0.62), 'pop', 0.35), c(2, R(2, 0.82, -0.5), 'riser', 0.14, 0.5), c(2, R(2, 0.82), 'impact_boom', 0.45, 1.3), c(2, R(2, 0.82), 'bonk', 0.45), c(2, R(2, 0.82, 0.09), 'slap', 0.3), c(2, R(2, 0.82, 0.18), 'slap', 0.3),
    # s3 de Grooth: bat on ball, the count
    c(3, 0.1, 'swoosh_news', 0.35, 0.8), c(3, R(3, 0.1), 'thud', 0.4),
] + [c(3, 0.25 + 1.2 * (k + 0.5), 'bonk', 0.5) for k in range(4) if 0.25 + 1.2 * (k + 0.5) < R(3, 0.69, 0.2)] + [c(3, 0.25 + 1.2 * (k + 0.5) + 0.08, 'cheer', 0.3) for k in range(4) if 0.25 + 1.2 * (k + 0.5) < R(3, 0.69, 0.2)] + [
    c(3, R(3, 0.22) + i * (R(3, 0.58) - R(3, 0.22)) / 8, 'ticker_blip', 0.18) for i in range(8)] + [
    c(3, R(3, 0.58), 'ding', 0.26, 1319), c(3, R(3, 0.69), 'whoosh', 0.35, 0.4), c(3, R(3, 0.69, 0.1), 'thud', 0.5), c(3, R(3, 0.69, 0.15), 'chime_up', 0.26),
    # s4 the last over, ball by ball
    c(4, 0.1, 'swoosh_news', 0.4, 0.8), c(4, 0.12, 'pop', 0.3), c(4, R(4, 0.45, -0.25), 'thud', 0.5), c(4, R(4, 0.45), 'ding', 0.24, 1047),
] + [x for b in B4 for x in (c(4, b, 'whoosh', 0.3, 0.4), c(4, b + 0.02, 'pop', 0.3), c(4, b + 0.3, 'bonk', 0.4), c(4, b + 0.45, 'ticker_blip', 0.3))] + [
    c(4, 0.3, 'heartbeat', 0.3), c(4, 1.5, 'heartbeat', 0.3), c(4, 2.7, 'heartbeat', 0.3),
    # s5 the last ball
    c(5, 0.1, 'swoosh_news', 0.35, 0.8), c(5, 0.2, 'ticker_blip', 0.3), c(5, 0.55, 'ticker_blip', 0.3), c(5, R(5, 0.2), 'thud', 0.5), c(5, R(5, 0.2, 0.05), 'ding', 0.24, 1175),
    c(5, R(5, 0.42, -1.0), 'riser', 0.15, 1.0), c(5, R(5, 0.42), 'whoosh', 0.45, 0.5), c(5, R(5, 0.68), 'bonk', 0.6), c(5, R(5, 0.68, 0.02), 'cheer', 0.3), c(5, R(5, 0.88), 'pop', 0.35), c(5, R(5, 0.88, 0.05), 'cartoon_run', 0.3, 0.8),
    # s6 the throw misses; overthrow; the second run; the front page
    c(6, 0.05, 'cartoon_run', 0.25, 1.4), c(6, 0.1, 'pop', 0.3), c(6, R(6, 0.12), 'whoosh', 0.45, 0.4), c(6, R(6, 0.25), 'slide_whistle', 0.2, 0.5, False), c(6, R(6, 0.25, 0.05), 'impact_boom', 0.45, 1.3), c(6, R(6, 0.25, 0.05), 'thud', 0.55), c(6, R(6, 0.25, 0.12), 'ding', 0.24, 1319),
    c(6, R(6, 0.43), 'pop', 0.35), c(6, R(6, 0.43, 0.05), 'cartoon_run', 0.3, 1.6), c(6, R(6, 0.43, 0.1), 'riser', 0.16, 1.6),
    c(6, R(6, 0.7), 'impact_boom', 0.45, 1.4), c(6, R(6, 0.7, 0.02), 'cheer', 0.55), c(6, R(6, 0.7, 0.1), 'camera_shutter', 0.3), c(6, R(6, 0.7, 0.3), 'chime_up', 0.32), c(6, R(6, 0.7, 0.55), 'thud', 0.45), c(6, R(6, 0.7, 1.2), 'cheer', 0.35),
    # s7 the question, the end card
    c(7, 0.1, 'swoosh_news', 0.4, 0.8), c(7, 0.25, 'pop', 0.3), c(7, 0.5, 'pop', 0.3), c(7, va + 0.5, 'pop', 0.3), c(7, va + 0.9, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
