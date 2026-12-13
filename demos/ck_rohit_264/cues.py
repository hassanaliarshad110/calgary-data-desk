# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, P = PF)
tB0 = R(0, P(0, 0, 0.5))
tA1 = R(1, P(1, 0, 0.45)); tB1 = R(1, P(1, 1, 0.62)); tE1 = R(1, 0.23)
tA2 = R(2, P(2, 0, 0.2)); tC2 = R(2, P(2, 1, 0.74)); tRel2 = tA2 + 0.1; tHit2 = tRel2 + 0.34; tLand2 = tC2 - 0.42; tDrop2 = tC2 + 0.12
tA3 = R(3, P(3, 0, 0.45)); tH3 = tA3 + 0.5
tA4 = R(4, P(4, 0, 0.17)); tB4 = R(4, P(4, 1, 0.62)); D4 = TL[4]['dur']
tA5 = R(5, P(5, 0, 0.38)); tB5 = R(5, 0.7); tB52 = R(5, 0.857); tX5 = R(5, 0.2)
tA6 = R(6, P(6, 0, 0.22)); tB6 = R(6, P(6, 1, 0.58)); tK6 = tB6 + 1.3; tS6 = R(6, 0.38)
va7 = TL[7]['vo_at']; END = R(7, CUT); tQ7 = R(7, P(7, 0, 0.26)); tG7 = va7 + (tQ7 - va7) * 0.55
CUES = [
    # s0 hook: the 264 lands, balls fly; then the 4 and the question
    c(0, 0.03, 'whoosh', 0.5, 0.4), c(0, 0.12, 'impact_boom', 0.5, 1.4), c(0, 0.12, 'thud', 0.6), c(0, 0.2, 'ding', 0.2, 1047), c(0, 0.55, 'pop', 0.3), c(0, 0.62, 'cheer', 0.4),
] + [c(0, 0.5 + i * 0.36, 'bonk', 0.22) for i in range(7) if 0.5 + i * 0.36 < tB0 - 0.3] + [
    c(0, tB0 - 0.6, 'riser', 0.16, 0.6), c(0, tB0 - 0.05, 'pop', 0.3), c(0, tB0 + 0.35, 'thud', 0.55), c(0, tB0 + 0.37, 'pop', 0.3), c(0, tB0 + 0.6, 'pop', 0.3),
    c(0, tB0 + 0.9, 'punch', 0.6), c(0, tB0 + 0.9, 'impact_boom', 0.5, 1.3), c(0, tB0 + 1.0, 'ding', 0.2, 784), c(0, tB0 + 1.2, 'heartbeat', 0.4),
    # s1 the date, the ground, the two sides; Rohit walks out
    c(1, 0.08, 'swoosh_news', 0.4, 0.8), c(1, 0.12, 'thud', 0.45), c(1, tE1, 'pop', 0.3), c(1, tA1 - 0.15, 'whoosh', 0.3, 0.3), c(1, tA1 + 0.1, 'thud', 0.5), c(1, tA1 + 0.12, 'ding', 0.2, 1047), c(1, tA1 + 0.45, 'pop', 0.25),
    c(1, tB1 - 0.3, 'whoosh', 0.3, 0.5), c(1, tB1 + 0.55, 'thud', 0.45), c(1, tB1 + 0.57, 'pop', 0.3), c(1, tB1 + 0.6, 'cheer', 0.35),
    # s2 the edge, the catch at third man, the drop
    c(2, 0.1, 'swoosh_news', 0.3, 0.7), c(2, 0.12, 'pop', 0.3), c(2, tRel2 - 0.05, 'whoosh', 0.4, 0.34), c(2, tHit2, 'bonk', 0.5), c(2, tHit2 + 0.02, 'pop', 0.3), c(2, tHit2 + 0.1, 'riser', 0.14, max(0.4, tLand2 - tHit2 - 0.1)),
    c(2, tHit2 + 0.35, 'pop', 0.25), c(2, tLand2 - 0.35, 'pop', 0.3), c(2, tLand2, 'thud', 0.4), c(2, tLand2 + 0.15, 'heartbeat', 0.45),
    c(2, tDrop2, 'bonk', 0.45), c(2, tDrop2 + 0.1, 'punch', 0.65), c(2, tDrop2 + 0.1, 'impact_boom', 0.55, 1.4), c(2, tDrop2 + 0.2, 'ding', 0.2, 784), c(2, tDrop2 + 0.35, 'cheer', 0.45),
    # s3 the count to the hundred, the bat raised
    c(3, 0.08, 'swoosh_news', 0.3, 0.6), c(3, 0.12, 'pop', 0.3),
] + [c(3, 0.3 + i * (tH3 - 0.4) / 9, 'ticker_blip', 0.2) for i in range(9)] + [
    c(3, 0.25 + (tH3 - 0.25) * 0.5, 'pop', 0.3), c(3, tH3 - 0.12, 'bonk', 0.4), c(3, tH3, 'thud', 0.55), c(3, tH3 + 0.02, 'chime_up', 0.35), c(3, tH3 + 0.05, 'cheer', 0.65), c(3, tH3 + 0.45, 'pop', 0.3),
    # s4 the storm: balls to every corner, the two rows, the fours and sixes
    c(4, 0.08, 'whoosh', 0.45, 0.3), c(4, 0.1, 'punch', 0.6), c(4, 0.1, 'impact_boom', 0.5, 1.3), c(4, 0.45, 'pop', 0.3), c(4, 0.47, 'thud', 0.4),
] + [c(4, tA4 - 0.2 + i * 0.42, 'bonk', 0.28) for i in range(12) if tA4 - 0.2 + i * 0.42 < D4 - 0.3] + [c(4, tA4 - 0.16 + i * 0.42, 'whoosh', 0.16, 0.3) for i in range(12) if tA4 - 0.16 + i * 0.42 < D4 - 0.3] + [
    c(4, tA4 + 0.15, 'thud', 0.55), c(4, tA4 + 0.17, 'ding', 0.22, 1175),
] + [c(4, tA4 + 0.35 + i * 0.13, 'ticker_blip', 0.18) for i in range(8)] + [
    c(4, tB4 + 0.25, 'thud', 0.55), c(4, tB4 + 0.27, 'pop', 0.3), c(4, tB4 + 0.3, 'ding', 0.22, 1047), c(4, tB4 + 1.15, 'thud', 0.55), c(4, tB4 + 1.17, 'pop', 0.3), c(4, tB4 + 1.2, 'ding', 0.22, 1319), c(4, tB4 + 1.25, 'cheer', 0.4), c(4, tB4 + 1.6, 'pop', 0.25),
    # s5 the old record goes; the last ball; 264 off 173
    c(5, 0.05, 'whoosh', 0.4, 0.4), c(5, 0.35, 'thud', 0.45), c(5, 0.45, 'camera_shutter', 0.3), c(5, 0.5, 'pop', 0.3), c(5, tX5 - 0.02, 'punch', 0.55), c(5, tX5, 'bonk', 0.4), c(5, tX5 + 0.1, 'thud', 0.55), c(5, tX5 + 0.12, 'ding', 0.22, 1047),
] + [c(5, tX5 + 0.3 + i * 0.12, 'ticker_blip', 0.18) for i in range(6)] + [
    c(5, tX5 + 1.1, 'chime_up', 0.3), c(5, tX5 + 1.12, 'cheer', 0.45), c(5, tA5 - 0.1, 'whoosh', 0.4, 0.4), c(5, tA5 + 0.3, 'thud', 0.5), c(5, tA5 + 0.45, 'camera_shutter', 0.3), c(5, tA5 + 0.9, 'heartbeat', 0.4),
    c(5, tB5, 'impact_boom', 0.5, 1.4), c(5, tB5, 'thud', 0.6), c(5, tB5 + 0.05, 'pop', 0.3), c(5, tB52, 'thud', 0.55), c(5, tB52 + 0.02, 'pop', 0.3), c(5, tB52 + 0.05, 'ding', 0.22, 1319),
    # s6 the scoreboard, the two bars, 13 short
    c(6, 0.06, 'swoosh_news', 0.35, 0.7), c(6, 0.3, 'thud', 0.5), c(6, 0.32, 'ding', 0.2, 1047), c(6, tS6, 'thud', 0.5), c(6, tS6 + 0.02, 'pop', 0.3), c(6, R(6, 0.52), 'pop', 0.25),
    c(6, tB6, 'whoosh', 0.35, 0.6), c(6, tB6 + 0.35, 'whoosh', 0.3, 0.6), c(6, tK6 - 1.0, 'riser', 0.16, 1.0), c(6, tK6, 'punch', 0.65), c(6, tK6, 'impact_boom', 0.55, 1.4), c(6, tK6 + 0.02, 'thud', 0.55), c(6, tK6 + 0.3, 'chime_up', 0.3), c(6, tK6 + 0.3, 'cheer', 0.55),
    # s7 still No. 1, the nearest since, the question, the end card
    c(7, 0.05, 'whoosh', 0.4, 0.3), c(7, 0.2, 'impact_boom', 0.5, 1.4), c(7, 0.2, 'thud', 0.55), c(7, 0.25, 'ding', 0.22, 1319), c(7, 0.6, 'pop', 0.3), c(7, tG7, 'thud', 0.5), c(7, tG7 + 0.02, 'pop', 0.3),
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
