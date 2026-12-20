# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Bat-on-ball knocks carry the innings; a bell marks each record.
D = lambda i: TL[i]['dur']
tA0 = R(0, NP(0, 0.23)) + 0.05; tB0 = R(0, NP(0, 0.53)) + 0.05; t390 = R(0, 0.76)
tG1 = R(1, 0.2); tV1 = R(1, NP(1, 0.33)) + 0.05; tP1 = R(1, 0.52); tE1 = R(1, 0.96) - 0.15
tN2 = R(2, NP(2, 0.288)) + 0.05; tQ2 = R(2, NP(2, 0.585)) + 0.05; tK2 = R(2, NP(2, 0.878)) + 0.05
t503 = R(3, 0.24); tC3 = R(3, 0.4); tJ3 = R(3, NP(3, 0.564)) + 0.05; tX3 = R(3, 0.94)
tS4 = R(4, 0.36); tH4 = R(4, 0.5); tA4 = R(4, NP(4, 0.549)) + 0.05; tX4 = R(4, 0.95)
t1495 = R(5, 0.2); t95 = R(5, 0.32); t165 = R(5, 0.41); tT5 = R(5, NP(5, 0.462)) + 0.05; t4395 = R(5, 0.62); tR5 = R(5, 0.9)
t176 = R(6, 0.3); tAn6 = R(6, NP(6, 0.407)) + 0.05; tAd6 = R(6, 0.6); tAB6 = R(6, NP(6, 0.685)) + 0.05; tE6 = R(6, 0.97)
END = R(7, CUT); tQ7 = min(R(7, 0.2), END - 0.9)
CUES = [
    # s0 hook: the ball whips past, the number lands; the over bar ticks up to the 39th
    c(0, 0.03, 'whoosh', 0.35, 0.5), c(0, 0.12, 'impact_boom', 0.45, 1.4), c(0, 0.14, 'cheer', 0.45), c(0, 0.34, 'punch', 0.4), c(0, tA0, 'pop', 0.3), c(0, tA0 + 0.03, 'ding', 0.2, 1175),
    c(0, tB0, 'swoosh_news', 0.25, 0.6),
] + [c(0, tB0 + 0.2 + i * max(0.04, (t390 - tB0 - 0.3) / 8), 'ticker_blip', 0.2) for i in range(8)] + [
    c(0, t390, 'thud', 0.5), c(0, t390 + 0.03, 'ding', 0.22, 784),
    # s1 date card, the ground, the two sides; the stand counts up
    c(1, 0.06, 'swoosh_news', 0.3, 0.8), c(1, 0.12, 'thud', 0.4), c(1, tG1, 'pop', 0.25), c(1, tV1, 'whoosh', 0.25, 0.3), c(1, tV1 + 0.12, 'pop', 0.28), c(1, tP1 - 0.35, 'pop', 0.25),
    c(1, tP1, 'riser', 0.12, max(0.5, tE1 - tP1)), c(1, tP1 + 0.3, 'bonk', 0.26), c(1, tP1 + 1.0, 'bonk', 0.24), c(1, tP1 + 1.7, 'bonk', 0.26), c(1, tE1, 'punch', 0.4), c(1, tE1 + 0.03, 'chime_up', 0.26), c(1, tE1 + 0.05, 'cheer', 0.35),
    # s2 the pavilion: quiet; a thought; then he walks out to the noise
    c(2, 0.06, 'pop', 0.22), c(2, 0.15, 'thud', 0.35), c(2, tN2, 'pop', 0.25), c(2, tQ2, 'pop', 0.3), c(2, tQ2 + 0.05, 'ding', 0.16, 1568),
    c(2, tK2 - 0.1, 'whoosh', 0.3, 0.3), c(2, tK2, 'punch', 0.45), c(2, tK2 + 0.03, 'ding', 0.2, 587), c(2, tK2 + 0.15, 'cheer', 0.45),
    # s3 six knocks, each over the rope; the fifty; the old record struck out
    c(3, 0.04, 'pop', 0.22),
] + [c(3, 0.16 + i * (t503 - 0.2) / 6, 'bonk', 0.34) for i in range(6)] + [
    c(3, t503, 'punch', 0.45), c(3, t503 + 0.02, 'chime_up', 0.28), c(3, t503 + 0.1, 'cheer', 0.45), c(3, tC3, 'pop', 0.25), c(3, tJ3, 'swoosh_news', 0.22, 0.5), c(3, tX3 - 0.05, 'whoosh', 0.25, 0.25, False), c(3, tX3, 'slap', 0.35), c(3, tX3 + 0.03, 'ding', 0.18, 392),
    # s4 the clock runs; the 31st ball; six; the hundred; another record struck out
    c(4, 0.12, 'pop', 0.25), c(4, 0.3, 'ticker_blip', 0.18), c(4, 0.55, 'ticker_blip', 0.18), c(4, 0.8, 'ticker_blip', 0.18), c(4, tS4 - 0.5, 'whoosh', 0.28, 0.45),
    c(4, tS4, 'bonk', 0.5), c(4, tS4 + 0.02, 'punch', 0.5), c(4, tS4 + 0.05, 'riser', 0.14, 0.7), c(4, tS4 + 0.15, 'cheer', 0.65), c(4, tH4, 'thud', 0.45), c(4, tH4 + 0.03, 'chime_up', 0.3), c(4, tH4 + 0.4, 'cheer', 0.5),
    c(4, tA4 + 0.2, 'pop', 0.25), c(4, tX4 - 0.05, 'whoosh', 0.25, 0.25, False), c(4, tX4, 'slap', 0.35), c(4, tX4 + 0.03, 'ding', 0.18, 392),
    # s5 the needle swings; the fours and sixes; the two totals; the margin
    c(5, 0.05, 'swoosh_news', 0.25, 0.7), c(5, 0.12, 'pop', 0.22), c(5, t1495, 'punch', 0.45), c(5, t1495 + 0.02, 'riser', 0.14, 0.9), c(5, t1495 + 0.9, 'ding', 0.2, 1175),
    c(5, t95, 'pop', 0.28), c(5, t165, 'pop', 0.3), c(5, t165 + 0.03, 'ding', 0.16, 1568), c(5, tT5, 'swoosh_news', 0.22, 0.5), c(5, t4395, 'thud', 0.5), c(5, t4395 + 0.3, 'pop', 0.22), c(5, tR5, 'punch', 0.45), c(5, tR5 + 0.03, 'chime_up', 0.28), c(5, tR5 + 0.1, 'cheer', 0.45),
    # s6 the front page; three bars on one time line; the last one still growing
    c(6, 0.02, 'whoosh', 0.35, 0.45), c(6, 0.4, 'thud', 0.4), c(6, 0.5, 'camera_shutter', 0.2), c(6, 0.8, 'riser', 0.1, max(0.5, t176 - 0.8)), c(6, t176, 'pop', 0.28), c(6, t176 + 0.03, 'ding', 0.16, 784),
    c(6, tAn6, 'pop', 0.25), c(6, tAd6, 'pop', 0.28), c(6, tAd6 + 0.03, 'ding', 0.16, 988), c(6, tAB6, 'riser', 0.12, max(0.5, tE6 - tAB6)), c(6, tE6, 'punch', 0.45), c(6, tE6 + 0.03, 'chime_up', 0.3), c(6, tE6 + 0.1, 'cheer', 0.4),
    # s7 the question; the end card
    c(7, 0.05, 'whoosh', 0.3, 0.3), c(7, 0.12, 'thud', 0.4), c(7, 0.4, 'pop', 0.28), c(7, 0.62, 'pop', 0.28), c(7, 0.84, 'pop', 0.28), c(7, tQ7, 'punch', 0.4), c(7, tQ7 + 0.03, 'ding', 0.2, 1175),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
