# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP)
D = lambda i: TL[i]['dur']
tR0 = R(0, NP(0, 0.4)); tH0 = R(0, NP(0, 0.68)); tS0 = R(0, 0.82)
tV1 = R(1, 0.2); tP1 = R(1, NP(1, 0.45)); tG1 = R(1, 0.68); tN1 = R(1, 0.9)
t42 = R(2, 0.12); tP2 = R(2, NP(2, 0.3)); tO2 = R(2, NP(2, 0.66))
tK3 = R(3, NP(3, 0.36)); tQ3 = R(3, 0.56); tQ23 = R(3, NP(3, 0.8))
tC4 = R(4, 0.24); tN4 = R(4, 0.64); tS4 = R(4, NP(4, 0.68)) + 0.05; t94 = R(4, 0.93)
tE5 = R(5, NP(5, 0.19)); t15 = R(5, 0.47); tF5 = R(5, 0.58); tO5 = R(5, 0.77); tA5 = R(5, NP(5, 0.82)) + 0.1
tN6 = R(6, 0.1); tL6 = R(6, 0.24); tB6 = R(6, 0.46); t86 = R(6, NP(6, 0.56)) + 0.08; tJ6 = R(6, NP(6, 0.72)) + 0.05; t16 = R(6, 0.9)
END = R(7, CUT); tQ7 = R(7, NP(7, 0.27))
CUES = [
    # s0 hook: 434 lands, balls fly; the record chip; then the strike-through and the stamp
    c(0, 0.03, 'whoosh', 0.5, 0.4), c(0, 0.12, 'impact_boom', 0.5, 1.4), c(0, 0.12, 'thud', 0.6), c(0, 0.2, 'ding', 0.2, 1047), c(0, 0.5, 'pop', 0.3), c(0, 0.6, 'cheer', 0.4),
] + [c(0, 0.4 + i * 0.27, 'bonk', 0.2) for i in range(7) if 0.4 + i * 0.27 < tH0 - 0.2] + [
    c(0, tR0, 'thud', 0.5), c(0, tR0 + 0.02, 'chime_up', 0.3), c(0, tH0, 'whoosh', 0.35, 0.5), c(0, tH0 + 0.2, 'heartbeat', 0.45), c(0, tS0 - 0.05, 'whoosh', 0.4, 0.25), c(0, tS0, 'punch', 0.6), c(0, tS0, 'impact_boom', 0.5, 1.3),
    # s1 the date card, the ground; the captain walks in, balls into the stands; 164
    c(1, 0.06, 'swoosh_news', 0.4, 0.8), c(1, 0.14, 'thud', 0.45), c(1, tV1, 'pop', 0.3), c(1, tP1 - 0.15, 'whoosh', 0.3, 0.3), c(1, tP1, 'pop', 0.3),
] + [c(1, tP1 + 0.25 + i * 0.36, 'bonk', 0.3) for i in range(5) if tP1 + 0.25 + i * 0.36 < tN1 - 0.2] + [
    c(1, tG1, 'ticker_blip', 0.3), c(1, tN1 - 0.45, 'riser', 0.15, 0.45), c(1, tN1, 'thud', 0.55), c(1, tN1, 'impact_boom', 0.45, 1.2), c(1, tN1 + 0.02, 'chime_up', 0.35), c(1, tN1 + 0.05, 'cheer', 0.65), c(1, tN1 + 0.3, 'pop', 0.25),
    # s2 the scoreboard rows, the total; first past 400; the meter; the old record
    c(2, 0.02, 'swoosh_news', 0.35, 0.7), c(2, 0.1, 'ticker_blip', 0.3), c(2, 0.2, 'ticker_blip', 0.3), c(2, 0.3, 'ticker_blip', 0.3), c(2, 0.4, 'ticker_blip', 0.3), c(2, t42, 'impact_boom', 0.5, 1.3), c(2, t42, 'thud', 0.6), c(2, t42 + 0.03, 'ding', 0.22, 1319), c(2, t42 + 0.1, 'cheer', 0.4),
    c(2, tP2, 'punch', 0.55), c(2, tP2 + 0.02, 'chime_up', 0.3), c(2, tP2 + 0.2, 'riser', 0.15, 1.0), c(2, tP2 + 1.2, 'ding', 0.22, 1175), c(2, tO2, 'thud', 0.45), c(2, tO2 + 0.02, 'pop', 0.3),
    # s3 the quiet room; he speaks; the line lands and the room lifts
    c(3, 0.08, 'pop', 0.25), c(3, 0.4, 'pop', 0.25), c(3, 0.5, 'heartbeat', 0.45), c(3, 1.5, 'heartbeat', 0.4), c(3, tK3, 'pop', 0.3), c(3, tQ3, 'pop', 0.35), c(3, tQ3 + 0.02, 'bonk', 0.3),
    c(3, tQ23, 'punch', 0.5), c(3, tQ23 + 0.02, 'ding', 0.22, 1175), c(3, tQ23 + 0.35, 'chime_up', 0.3),
    # s4 the wagon wheel: 28 scoring shots, 175 lands; the captain's strip, 90, the stand
    c(4, 0.05, 'swoosh_news', 0.3, 0.7), c(4, 0.1, 'pop', 0.3),
] + [c(4, 0.3 + (tN4 - 0.75) * i / 27, 'bonk', 0.16 if i % 4 != 3 else 0.3) for i in range(28)] + [
    c(4, tN4 - 0.5, 'riser', 0.15, 0.5), c(4, tN4, 'punch', 0.6), c(4, tN4, 'impact_boom', 0.5, 1.3), c(4, tN4 + 0.05, 'chime_up', 0.3), c(4, tN4 + 0.1, 'cheer', 0.55),
    c(4, tS4, 'whoosh', 0.3, 0.3), c(4, tS4 + 0.1, 'pop', 0.3), c(4, t94, 'thud', 0.5), c(4, t94 + 0.02, 'ding', 0.22, 1319), c(4, t94 + 0.3, 'pop', 0.25),
    # s5 the last over: the equation, the single, the four, the catch; two to win, last pair
    c(5, 0.06, 'swoosh_news', 0.35, 0.7), c(5, tE5, 'thud', 0.45), c(5, tE5 + 0.05, 'ticker_blip', 0.3), c(5, tE5 + 0.4, 'heartbeat', 0.45), c(5, t15, 'ticker_blip', 0.3), c(5, t15, 'pop', 0.3),
    c(5, tF5, 'bonk', 0.5), c(5, tF5 + 0.05, 'whoosh', 0.3, 0.5), c(5, tF5 + 0.35, 'thud', 0.5), c(5, tF5 + 0.37, 'ding', 0.22, 1319), c(5, tF5 + 0.4, 'cheer', 0.6),
    c(5, tO5 - 0.62, 'bonk', 0.45), c(5, tO5 - 0.5, 'riser', 0.15, 0.5), c(5, tO5, 'punch', 0.6), c(5, tO5, 'impact_boom', 0.5, 1.3), c(5, tO5 + 0.3, 'heartbeat', 0.5),
    c(5, tA5, 'thud', 0.5), c(5, tA5 + 0.02, 'ding', 0.2, 784), c(5, tA5 + 0.3, 'pop', 0.25), c(5, tA5 + 0.6, 'heartbeat', 0.45),
    # s6 the single, scores level; the four, 438; the front page, one ball left
    c(6, 0.05, 'whoosh', 0.35, 0.4), c(6, tN6, 'bonk', 0.4), c(6, tN6 + 0.02, 'ticker_blip', 0.3), c(6, tL6, 'punch', 0.5), c(6, tL6 + 0.02, 'ding', 0.22, 1047), c(6, tL6 + 0.4, 'heartbeat', 0.5),
    c(6, tB6, 'bonk', 0.55), c(6, tB6 + 0.02, 'pop', 0.3), c(6, tB6 + 0.05, 'riser', 0.16, max(0.3, t86 - tB6)), c(6, t86, 'impact_boom', 0.55, 1.5), c(6, t86, 'thud', 0.6), c(6, t86 + 0.03, 'chime_up', 0.35), c(6, t86 + 0.05, 'cheer', 0.75), c(6, t86 + 0.9, 'cheer', 0.5),
    c(6, tJ6 - 0.1, 'whoosh', 0.4, 0.4), c(6, tJ6 + 0.3, 'thud', 0.5), c(6, tJ6 + 0.45, 'camera_shutter', 0.3), c(6, t16, 'punch', 0.5), c(6, t16 + 0.02, 'ding', 0.22, 1319), c(6, t16 + 0.35, 'pop', 0.25),
    # s7 still the biggest chase; 2006 to 2026; the question; the end card
    c(7, 0.05, 'whoosh', 0.4, 0.3), c(7, 0.2, 'impact_boom', 0.5, 1.4), c(7, 0.2, 'thud', 0.55), c(7, 0.25, 'ding', 0.22, 1319), c(7, 0.55, 'pop', 0.3), c(7, 0.9, 'riser', 0.14, 1.4),
] + [c(7, 0.95 + i * 0.26, 'ticker_blip', 0.25) for i in range(5)] + [
    c(7, 2.3, 'ding', 0.2, 1175), c(7, 2.35, 'pop', 0.3),
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
