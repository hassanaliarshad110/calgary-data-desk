# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). A quiet episode: few, soft sounds.
D = lambda i: TL[i]['dur']
tH0 = R(0, NP(0, 0.3)); t180 = R(0, 0.43); tB0 = R(0, 0.68)
tK1 = R(1, 0.16); tR1 = R(1, NP(1, 0.33)); t41 = R(1, 0.5); tD1 = R(1, 0.7); tN1 = R(1, 0.9)
tP2 = R(2, 0.55); tE2 = R(2, 0.84)
tQ3 = R(3, 0.37); tM3 = R(3, NP(3, 0.62, 0.05)); tG3 = R(3, 0.8); tX3 = R(3, NP(3, 0.89, 0.05)) + 0.06
tB4 = R(4, NP(4, 0.3)); t154 = R(4, 0.52); tN4 = R(4, NP(4, 0.7)) + 0.05; t904 = R(4, 0.9)
tW5 = R(5, 0.22); tF5 = R(5, NP(5, 0.72)) + 0.05; tS5 = R(5, 0.88)
tQ6 = R(6, 0.24); tD6 = R(6, NP(6, 0.44)); tP6 = R(6, NP(6, 0.69))
END = R(7, CUT); tQ7 = R(7, NP(7, 0.28))
CUES = [
    # s0 hook: the night words land softly; dawn; the 18-year-old; he walks out
    c(0, 0.03, 'whoosh', 0.35, 0.5), c(0, 0.14, 'impact_boom', 0.4, 1.6), c(0, 0.5, 'heartbeat', 0.45), c(0, tH0 - 0.1, 'whoosh', 0.3, 0.9), c(0, tH0, 'ding', 0.18, 784), c(0, t180, 'thud', 0.4), c(0, tB0 - 0.05, 'whoosh', 0.3, 0.25), c(0, tB0, 'punch', 0.45), c(0, tB0 + 0.02, 'ding', 0.18, 1047),
    # s1 the date card, the ground, the scoreboard rows
    c(1, 0.06, 'swoosh_news', 0.3, 0.8), c(1, 0.12, 'thud', 0.4), c(1, tK1, 'pop', 0.25), c(1, tR1, 'whoosh', 0.25, 0.3), c(1, t41, 'ticker_blip', 0.28), c(1, tD1, 'ticker_blip', 0.28), c(1, tD1 + 0.02, 'thud', 0.35), c(1, tN1, 'ding', 0.2, 1047), c(1, tN1 + 0.02, 'thud', 0.4), c(1, tN1 + 0.3, 'ticker_blip', 0.22),
    # s2 the night: a heartbeat, one low bell as the lamp goes out
    c(2, 0.3, 'heartbeat', 0.5), c(2, 1.4, 'heartbeat', 0.42), c(2, tE2, 'ding', 0.22, 392), c(2, tE2 + 0.1, 'whoosh', 0.18, 1.0, False),
    # s3 the call; the captain; he will not go
    c(3, 0.08, 'pop', 0.22), c(3, 0.5, 'ticker_blip', 0.2), c(3, tQ3, 'pop', 0.3), c(3, tM3, 'whoosh', 0.22, 0.3), c(3, tM3 + 0.1, 'pop', 0.22), c(3, tG3 - 0.3, 'pop', 0.3), c(3, tX3 - 0.05, 'whoosh', 0.3, 0.25), c(3, tX3, 'punch', 0.45), c(3, tX3 + 0.02, 'ding', 0.2, 1047), c(3, tX3 + 0.3, 'heartbeat', 0.4),
    # s4 the stand grows; bat on ball; 90
    c(4, 0.05, 'swoosh_news', 0.25, 0.7), c(4, 0.12, 'pop', 0.25), c(4, tB4 - 0.2, 'pop', 0.25), c(4, tB4, 'riser', 0.12, max(0.5, t154 - tB4 + 0.3)), c(4, t154 + 0.35, 'ding', 0.2, 1175),
] + [c(4, 0.5 + i * 0.85, 'bonk', 0.3) for i in range(7) if 0.5 + i * 0.85 < t904 - 0.3] + [
    c(4, tN4, 'ticker_blip', 0.25), c(4, tN4 + 0.12, 'ticker_blip', 0.25), c(4, tN4 + 0.24, 'ticker_blip', 0.25), c(4, t904, 'thud', 0.5), c(4, t904 + 0.02, 'chime_up', 0.3), c(4, t904 + 0.05, 'cheer', 0.4), c(4, t904 + 0.35, 'pop', 0.25),
    # s5 out; the walk; the scoreboard, follow-on saved
    c(5, 0.06, 'thud', 0.45), c(5, 0.3, 'heartbeat', 0.42), c(5, tW5, 'pop', 0.25), c(5, tW5 + 0.9, 'heartbeat', 0.4), c(5, tF5 - 0.05, 'whoosh', 0.28, 0.3), c(5, tF5 + 0.15, 'ticker_blip', 0.25), c(5, tF5 + 0.4, 'ticker_blip', 0.25), c(5, tF5 + 0.55, 'ticker_blip', 0.25), c(5, tS5, 'punch', 0.45), c(5, tS5 + 0.02, 'ding', 0.2, 1175), c(5, tS5 + 0.05, 'cheer', 0.35),
    # s6 the front page, then his words
    c(6, 0.02, 'whoosh', 0.35, 0.45), c(6, 0.4, 'thud', 0.4), c(6, 0.5, 'camera_shutter', 0.25), c(6, tQ6 - 0.15, 'pop', 0.28), c(6, tD6 - 0.1, 'ding', 0.18, 784), c(6, tP6 - 0.1, 'ding', 0.2, 1047), c(6, tP6 + 0.5, 'chime_up', 0.22),
    # s7 the question; the end card
    c(7, 0.05, 'whoosh', 0.3, 0.3), c(7, 0.12, 'thud', 0.4), c(7, 0.35, 'thud', 0.45), c(7, 0.6, 'thud', 0.4), c(7, 0.9, 'pop', 0.3), c(7, tQ7, 'ding', 0.2, 1175), c(7, tQ7 + 0.05, 'pop', 0.3),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
