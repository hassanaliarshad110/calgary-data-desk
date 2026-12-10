# sound cues, placed with the same fractions of each voice line that scenes.js uses (R = VR)
va = TL[7]['vo_at']; END = R(7, CUT); tQ7 = va + (END - va) * (0.346 / CUT)
tB0 = R(0, 0.225); tC0 = R(0, 0.47); tN0 = R(0, 0.66)
tA1 = R(1, 0.32); tB1 = R(1, 0.74)
tP2 = R(2, 0.49); tH2 = R(2, 0.9); tR2 = tH2 - 0.5
tB3 = R(3, 0.21); tC3 = R(3, 0.38); tX3 = R(3, 0.55); tD3 = R(3, 0.69)
tB4 = R(4, 0.17); tC4 = R(4, 0.5); tQ4 = R(4, 0.8)
tO5 = R(5, 0.5); tE5 = R(5, 0.78); tF5 = R(5, 0.82)
tH6 = R(6, 0.5); tL6 = R(6, 0.56); tO6 = R(6, 0.72); tRel6 = tH6 - 0.55
CUES = [
    # s0 hook: the stamp, the strapping, 14
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'impact_boom', 0.45, 1.3), c(0, 0.05, 'thud', 0.55), c(0, 0.6, 'heartbeat', 0.35), c(0, tB0, 'pop', 0.3), c(0, tB0 + 0.05, 'whoosh', 0.25, 0.35),
    c(0, tC0, 'pop', 0.3), c(0, tN0 - 0.45, 'riser', 0.14, 0.45), c(0, tN0, 'impact_boom', 0.45, 1.3), c(0, tN0, 'thud', 0.55), c(0, tN0 + 0.1, 'chime_up', 0.26), c(0, tN0 + 0.25, 'pop', 0.25),
    # s1 Antigua: the date, the teams, the series score
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.12, 'thud', 0.4), c(1, 0.5, 'pop', 0.3), c(1, tA1, 'pop', 0.3), c(1, tA1 + 0.05, 'ding', 0.22, 1047), c(1, tA1 + 0.4, 'pop', 0.22),
    c(1, tB1, 'thud', 0.5), c(1, tB1 + 0.05, 'ding', 0.24, 1319), c(1, tB1 + 0.12, 'cheer', 0.3),
    # s2 Kumble walks out; Dillon's short ball
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, max(0.5, tP2 - 0.9), 'pop', 0.3), c(2, 0.6, 'cheer', 0.25), c(2, tP2 + 0.25, 'pop', 0.3), c(2, tR2 - 0.5, 'riser', 0.16, 0.5),
    c(2, tR2, 'whoosh', 0.45, 0.4), c(2, tR2 + 0.26, 'thud', 0.3), c(2, tH2, 'punch', 0.7), c(2, tH2, 'impact_boom', 0.5, 1.4), c(2, tH2 + 0.02, 'bonk', 0.45), c(2, tH2 + 0.1, 'thud', 0.5),
    # s3 blood, four more overs; the X-ray; the flight home
    c(3, 0.1, 'swoosh_news', 0.3, 0.7), c(3, 0.12, 'thud', 0.5), c(3, 0.6, 'heartbeat', 0.4), c(3, tB3, 'pop', 0.3), c(3, tB3 + 0.12, 'ding', 0.22, 1175), c(3, tB3 + 0.4, 'pop', 0.22),
    c(3, tC3 + 0.15, 'whoosh', 0.3, 0.4), c(3, tC3 + 0.2, 'pop', 0.3),
] + [c(3, tC3 + 0.45 + i * 0.16, 'ticker_blip', 0.2) for i in range(5)] + [
    c(3, tX3 - 0.4, 'riser', 0.14, 0.4), c(3, tX3, 'impact_boom', 0.45, 1.3), c(3, tX3, 'thud', 0.55), c(3, tX3 + 0.3, 'heartbeat', 0.4),
    c(3, tD3, 'pop', 0.3), c(3, tD3 + 0.3, 'whoosh', 0.35, 1.2), c(3, tD3 + 0.05, 'ding', 0.2, 1047),
    # s4 Tendulkar turning it; the dressing room
    c(4, 0.1, 'swoosh_news', 0.35, 0.8), c(4, 0.12, 'pop', 0.3),
] + [x for k in range(4) if tB4 + k * 1.5 + 0.63 < TL[4]['dur'] - 0.2 for x in (c(4, tB4 + k * 1.5 + 0.1, 'whoosh', 0.2, 0.3), c(4, tB4 + k * 1.5 + 0.63, 'pop', 0.28), c(4, tB4 + k * 1.5 + 0.66, 'ticker_blip', 0.18))] + [
    c(4, tB4 + 0.75, 'ding', 0.2, 1319), c(4, tC4, 'thud', 0.45), c(4, tC4 + 0.05, 'pop', 0.3), c(4, tQ4, 'pop', 0.35), c(4, tQ4 + 0.03, 'ding', 0.26, 1175), c(4, tQ4 + 0.1, 'thud', 0.4),
    # s5 he walks out; the over counter; the figures
    c(5, 0.1, 'swoosh_news', 0.35, 0.8), c(5, 0.15, 'pop', 0.3), c(5, 0.5, 'cheer', 0.5), c(5, 1.7, 'cheer', 0.35), c(5, tO5, 'thud', 0.45), c(5, tO5 + 0.02, 'pop', 0.3),
] + [c(5, tO5 + 0.15 + i * (tE5 - tO5 - 0.15) / 14, 'ticker_blip', 0.22) for i in range(14)] + [c(5, tO5 + k * 0.62 + 0.34, 'whoosh', 0.22, 0.3) for k in range(5) if tO5 + k * 0.62 + 0.34 < tE5 + 0.3] + [
    c(5, tE5, 'ding', 0.26, 1319), c(5, tE5 + 0.05, 'cheer', 0.4),
] + [c(5, tF5 + i * 0.12, 'pop', 0.3) for i in range(4)] + [c(5, tF5 + 0.3, 'chime_up', 0.26),
    # s6 Lara: the pad, the appeal, the finger
    c(6, 0.1, 'swoosh_news', 0.3, 0.7), c(6, 0.12, 'pop', 0.3), c(6, tRel6 - 0.5, 'riser', 0.15, 0.5), c(6, tRel6, 'whoosh', 0.35, 0.4), c(6, tH6, 'thud', 0.7), c(6, tH6 + 0.02, 'bonk', 0.35),
    c(6, tL6, 'impact_boom', 0.5, 1.4), c(6, tL6, 'thud', 0.55), c(6, tL6 + 0.05, 'cheer', 0.45), c(6, tL6 + 0.45, 'ding', 0.26, 1319), c(6, tL6 + 0.47, 'pop', 0.3),
    c(6, tO6, 'pop', 0.3), c(6, tO6 + 0.05, 'chime_up', 0.3), c(6, tO6 + 0.1, 'cheer', 0.5),
    # s7 the front page, the quote, the question, the end card
    c(7, 0.05, 'whoosh', 0.4, 0.4), c(7, 0.3, 'thud', 0.45), c(7, 0.4, 'camera_shutter', 0.3), c(7, 0.55, 'pop', 0.3), c(7, 1.5, 'pop', 0.22), c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3),
    c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
