# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP)
D = lambda i: TL[i]['dur']
tB0 = R(0, NP(0, 0.38)); tZ0 = R(0, 0.76); tS0 = R(0, 0.86)
tY1 = R(1, NP(1, 0.19)); tH1 = R(1, 0.72); tN1 = R(1, 0.92)
tA2 = R(2, NP(2, 0.18)); tB2 = R(2, NP(2, 0.43)); tK2 = R(2, 0.8); tC2 = max(R(2, 0.6), tK2 - 0.8)
tA3 = R(3, NP(3, 0.12)); tB3 = R(3, NP(3, 0.36)); tN3 = R(3, 0.62); tC3 = R(3, NP(3, 0.77)) + 0.05
t24 = R(4, NP(4, 0.14)); t34 = R(4, NP(4, 0.4)); t44 = R(4, 0.56); t54 = R(4, NP(4, 0.72))
tL5 = R(5, 0.17); tG5 = R(5, 0.34); tH5 = R(5, 0.47); tK5 = R(5, NP(5, 0.64)); tD5 = R(5, 0.76)
tB6 = R(6, NP(6, 0.4)); tT6 = R(6, 0.52); tC6 = R(6, NP(6, 0.62)); tD6 = R(6, 0.82)
END = R(7, CUT); tQ7 = R(7, NP(7, 0.2))
CUES = [
    # s0 hook: 973 lands, balls fly; then the card, the zero, the stamp
    c(0, 0.03, 'whoosh', 0.5, 0.4), c(0, 0.12, 'impact_boom', 0.5, 1.4), c(0, 0.12, 'thud', 0.6), c(0, 0.2, 'ding', 0.2, 1047), c(0, 0.5, 'pop', 0.3), c(0, 0.6, 'cheer', 0.4),
] + [c(0, 0.45 + i * 0.3, 'bonk', 0.22) for i in range(6) if 0.45 + i * 0.3 < tB0 - 0.3] + [
    c(0, tB0 - 0.2, 'whoosh', 0.35, 0.4), c(0, tB0 + 0.05, 'pop', 0.3), c(0, tB0 + 0.1, 'thud', 0.45), c(0, tB0 + 0.6, 'heartbeat', 0.4), c(0, tZ0, 'thud', 0.55), c(0, tZ0 + 0.02, 'ding', 0.2, 784),
    c(0, tS0, 'punch', 0.6), c(0, tS0, 'impact_boom', 0.5, 1.3),
    # s1 the date card, the ground; the hundred, bat raised
    c(1, 0.06, 'swoosh_news', 0.4, 0.8), c(1, tY1 - 0.1, 'thud', 0.45), c(1, tY1 - 0.08, 'pop', 0.3), c(1, R(1, 0.3), 'pop', 0.3), c(1, tH1, 'whoosh', 0.3, 0.3), c(1, tH1 + 0.1, 'pop', 0.3),
    c(1, tN1 - 0.1, 'bonk', 0.4), c(1, tN1, 'thud', 0.55), c(1, tN1 + 0.02, 'chime_up', 0.35), c(1, tN1 + 0.05, 'cheer', 0.65),
    # s2 the pitch map: balls to every part; two cards; the stand of 229
    c(2, 0.06, 'swoosh_news', 0.3, 0.7), c(2, 0.1, 'pop', 0.3),
] + [c(2, 0.3 + i * 0.42, 'bonk', 0.2) for i in range(16) if 0.3 + i * 0.42 < D(2) - 0.3] + [
    c(2, tA2, 'thud', 0.5), c(2, tA2 + 0.02, 'ding', 0.2, 1047), c(2, tB2, 'thud', 0.5), c(2, tB2 + 0.02, 'ding', 0.2, 1175), c(2, tC2, 'whoosh', 0.35, 0.4), c(2, tC2 + 0.1, 'pop', 0.3),
    c(2, tK2 - 0.5, 'riser', 0.15, 0.5), c(2, tK2, 'punch', 0.6), c(2, tK2, 'impact_boom', 0.5, 1.3), c(2, tK2 + 0.05, 'chime_up', 0.3), c(2, tK2 + 0.1, 'cheer', 0.5), c(2, tK2 + 0.5, 'pop', 0.25),
    # s3 the close-up: the taped hand; 113; four medals
    c(3, 0.06, 'whoosh', 0.35, 0.4), c(3, 0.1, 'pop', 0.3), c(3, 0.4, 'pop', 0.25), c(3, tA3, 'thud', 0.45), c(3, tA3 + 0.3, 'camera_shutter', 0.3), c(3, tA3 + 0.5, 'heartbeat', 0.45),
    c(3, tB3 + 0.05, 'pop', 0.3), c(3, tN3 - 0.5, 'riser', 0.15, 0.5), c(3, tN3, 'punch', 0.6), c(3, tN3, 'impact_boom', 0.5, 1.3), c(3, tN3 + 0.05, 'ding', 0.22, 1319), c(3, tN3 + 0.1, 'cheer', 0.5), c(3, tN3 + 0.35, 'pop', 0.25),
] + [c(3, tC3 + i * 0.16, 'ding', 0.2, [784, 880, 988, 1175][i]) for i in range(4)] + [c(3, tC3 + i * 0.16, 'pop', 0.28) for i in range(4)] + [
    c(3, tC3 + 0.7, 'thud', 0.5), c(3, tC3 + 0.72, 'chime_up', 0.3),
    # s4 the scoreboard rows
    c(4, 0.02, 'swoosh_news', 0.35, 0.7), c(4, 0.12, 'ticker_blip', 0.3), c(4, 0.14, 'thud', 0.4), c(4, t24, 'impact_boom', 0.5, 1.3), c(4, t24, 'thud', 0.6), c(4, t24 + 0.03, 'ding', 0.22, 1319), c(4, t24 + 0.1, 'cheer', 0.4),
    c(4, t34, 'thud', 0.45), c(4, t34 + 0.02, 'ticker_blip', 0.3), c(4, t44, 'thud', 0.45), c(4, t44 + 0.02, 'ticker_blip', 0.3), c(4, t54, 'thud', 0.5), c(4, t54 + 0.02, 'ding', 0.2, 1047), c(4, t54 + 0.6, 'pop', 0.3),
    # s5 the bars: 733, 733, then 973; +240
    c(5, 0.05, 'swoosh_news', 0.3, 0.6), c(5, tL5, 'pop', 0.3), c(5, tG5, 'whoosh', 0.3, 0.5), c(5, tG5 + 0.55, 'thud', 0.45), c(5, tH5, 'whoosh', 0.3, 0.5), c(5, tH5 + 0.55, 'thud', 0.45),
    c(5, tK5, 'riser', 0.16, 0.75), c(5, tK5 + 0.75, 'punch', 0.6), c(5, tK5 + 0.75, 'impact_boom', 0.5, 1.3), c(5, tK5 + 0.8, 'chime_up', 0.3), c(5, tK5 + 0.8, 'cheer', 0.5),
    c(5, tD5, 'thud', 0.55), c(5, tD5 + 0.02, 'ding', 0.22, 1175),
    # s6 the two front pages; tick and cross; the trophy
    c(6, 0.05, 'whoosh', 0.4, 0.4), c(6, 0.35, 'thud', 0.45), c(6, 0.45, 'camera_shutter', 0.3), c(6, tB6, 'thud', 0.5), c(6, tB6 + 0.02, 'ding', 0.22, 1319), c(6, tT6, 'punch', 0.55), c(6, tT6 + 0.02, 'bonk', 0.4), c(6, tT6 + 0.2, 'heartbeat', 0.4), c(6, R(6, 0.2), 'pop', 0.25),
    c(6, tC6 - 0.1, 'whoosh', 0.4, 0.4), c(6, tC6 + 0.3, 'thud', 0.5), c(6, tC6 + 0.45, 'camera_shutter', 0.3), c(6, tD6 - 0.5, 'riser', 0.15, 0.5), c(6, tD6, 'impact_boom', 0.5, 1.4), c(6, tD6 + 0.02, 'chime_up', 0.35), c(6, tD6 + 0.05, 'cheer', 0.6), c(6, tD6 + 0.4, 'pop', 0.25),
    # s7 still No. 1, the run line, the question, the end card
    c(7, 0.05, 'whoosh', 0.4, 0.3), c(7, 0.2, 'impact_boom', 0.5, 1.4), c(7, 0.2, 'thud', 0.55), c(7, 0.25, 'ding', 0.22, 1319), c(7, 0.55, 'pop', 0.3), c(7, 0.9, 'whoosh', 0.3, 0.8),
    c(7, 1.35, 'ticker_blip', 0.3), c(7, 1.6, 'ticker_blip', 0.3), c(7, 1.85, 'ding', 0.2, 1175), c(7, 2.1, 'pop', 0.3),
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
