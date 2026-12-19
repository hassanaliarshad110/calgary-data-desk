# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). The crowd swells where the meter is high and a low bell marks each silence.
D = lambda i: TL[i]['dur']
tK0 = R(0, 0.66); tQ0 = R(0, NP(0, 0.82)) + 0.05
tG1 = R(1, 0.24); tF1 = R(1, NP(1, 0.36)) + 0.05; tV1 = R(1, 0.52); tW1 = R(1, NP(1, 0.68)) + 0.05; tE1 = R(1, 0.97); st1 = (tE1 - tW1 - 0.25) / 10
tN2 = R(2, 0.16); tQ2 = R(2, NP(2, 0.4)) + 0.05; tR2 = R(2, NP(2, 0.74)) + 0.05
t473 = R(3, 0.19); tH3 = R(3, NP(3, 0.27)) + 0.05; tC3 = R(3, 0.57); tV3 = R(3, NP(3, 0.63)) + 0.05; t543 = R(3, 0.78); tB3 = R(3, 0.96)
t24 = R(4, 0.14); tA4 = R(4, NP(4, 0.34)) + 0.05; t474 = R(4, 0.56); tG4 = R(4, NP(4, 0.74)) + 0.05
tC5 = R(5, NP(5, 0.2)) + 0.05; tN5 = R(5, 0.5); tP5 = R(5, NP(5, 0.54)) + 0.08; t95 = R(5, 0.84)
t66 = R(6, 0.1); tC6 = R(6, 0.27); tH6 = R(6, NP(6, 0.38)) + 0.05; tS6 = R(6, NP(6, 0.8)) + 0.02; tT6 = R(6, 0.9)
END = R(7, CUT); tQ7 = min(R(7, 0.2), END - 0.9)
CUES = [
    # s0 hook: the number lands on a roar; then everything stops
    c(0, 0.03, 'whoosh', 0.35, 0.5), c(0, 0.12, 'impact_boom', 0.45, 1.4), c(0, 0.14, 'cheer', 0.5), c(0, 0.5, 'pop', 0.25), c(0, 1.3, 'cheer', 0.35),
    c(0, tK0 - 0.1, 'whoosh', 0.3, 0.25, False), c(0, tK0, 'punch', 0.5), c(0, tK0 + 0.03, 'ding', 0.2, 392), c(0, tQ0, 'pop', 0.3), c(0, tQ0 + 0.03, 'ding', 0.18, 1047),
    # s1 date card, the ground, the final, the two sides; ten wins tick up
    c(1, 0.06, 'swoosh_news', 0.3, 0.8), c(1, 0.12, 'thud', 0.4), c(1, tG1, 'pop', 0.25), c(1, tF1, 'thud', 0.4), c(1, tF1 + 0.03, 'ding', 0.18, 1175), c(1, tV1, 'whoosh', 0.25, 0.3), c(1, tV1 + 0.12, 'pop', 0.28), c(1, tW1, 'pop', 0.25),
] + [c(1, tW1 + 0.25 + i * st1, 'ticker_blip', 0.26) for i in range(10)] + [
    c(1, tE1 - 0.1, 'chime_up', 0.28), c(1, tE1 - 0.05, 'cheer', 0.35),
    # s2 the press room: camera shutters, then his words
    c(2, 0.06, 'pop', 0.22), c(2, 0.3, 'camera_shutter', 0.22), c(2, 0.75, 'camera_shutter', 0.18), c(2, tN2, 'pop', 0.25), c(2, tQ2, 'pop', 0.3), c(2, tQ2 + 1.2, 'camera_shutter', 0.16),
    c(2, tR2 - 0.05, 'whoosh', 0.25, 0.25), c(2, tR2, 'punch', 0.4), c(2, tR2 + 0.03, 'ding', 0.2, 392),
    # s3 bat on ball; the ball goes up; the catch and the hush; later the stumps and the hush again
    c(3, 0.06, 'pop', 0.25), c(3, 0.2, 'bonk', 0.32), c(3, 0.47, 'bonk', 0.3), c(3, 0.74, 'bonk', 0.32), c(3, 0.3, 'cheer', 0.4), c(3, t473, 'ding', 0.18, 1175),
    c(3, tH3, 'bonk', 0.35), c(3, tH3 + 0.05, 'riser', 0.12, max(0.5, tC3 - tH3)), c(3, tC3, 'slap', 0.4), c(3, tC3 + 0.02, 'punch', 0.45), c(3, tC3 + 0.2, 'ding', 0.2, 392), c(3, tC3 + 0.3, 'pop', 0.25),
    c(3, tV3, 'whoosh', 0.25, 0.3), c(3, tV3 + 0.1, 'pop', 0.25), c(3, tV3 + 0.3, 'cheer', 0.35), c(3, t543, 'ding', 0.18, 1175), c(3, tB3 - 0.4, 'whoosh', 0.3, 0.35),
    c(3, tB3, 'bonk', 0.45), c(3, tB3 + 0.02, 'punch', 0.5), c(3, tB3 + 0.2, 'ding', 0.22, 392),
    # s4 the board; all out; three wickets; the roar comes back
    c(4, 0.04, 'swoosh_news', 0.25, 0.7), c(4, 0.1, 'ticker_blip', 0.22), c(4, 0.18, 'ticker_blip', 0.22), c(4, 0.26, 'ticker_blip', 0.22), c(4, t24, 'thud', 0.5), c(4, t24 + 0.03, 'ding', 0.18, 784),
    c(4, tA4, 'whoosh', 0.25, 0.3), c(4, tA4 + 0.1, 'pop', 0.25), c(4, t474 - 0.5, 'bonk', 0.3), c(4, t474 - 0.28, 'bonk', 0.3), c(4, t474 - 0.06, 'bonk', 0.32), c(4, t474, 'punch', 0.45), c(4, t474 + 0.03, 'ding', 0.2, 1175),
    c(4, tG4 - 0.1, 'riser', 0.14, 0.6), c(4, tG4 + 0.1, 'cheer', 0.6), c(4, tG4 + 0.5, 'cheer', 0.45),
    # s5 he keeps hitting; 137; the stand grows as the noise drains away
    c(5, 0.05, 'swoosh_news', 0.25, 0.7), c(5, 0.12, 'pop', 0.25),
] + [c(5, i * 0.95 + 0.2, 'bonk', 0.34 - 0.02 * i) for i in range(8) if i * 0.95 + 0.2 < D(5) - 0.3] + [
    c(5, tC5, 'ticker_blip', 0.22), c(5, tC5 + 0.15, 'ticker_blip', 0.22), c(5, tC5 + 0.3, 'ticker_blip', 0.22), c(5, tN5, 'thud', 0.5), c(5, tN5 + 0.02, 'chime_up', 0.28),
    c(5, tP5, 'riser', 0.12, max(0.5, t95 - tP5)), c(5, t95 + 0.05, 'ding', 0.2, 784),
    # s6 the front page; the result; India's first defeat; the flat line
    c(6, 0.02, 'whoosh', 0.35, 0.45), c(6, 0.4, 'thud', 0.4), c(6, 0.5, 'camera_shutter', 0.22), c(6, t66 + 0.3, 'punch', 0.4), c(6, t66 + 0.33, 'ding', 0.18, 1175), c(6, tC6, 'pop', 0.25), c(6, tC6 + 0.05, 'cheer', 0.3),
    c(6, tH6, 'thud', 0.4), c(6, tH6 + 0.03, 'ding', 0.18, 587), c(6, tS6 - 0.1, 'whoosh', 0.22, 0.8, False), c(6, tS6 + 0.1, 'heartbeat', 0.45), c(6, tT6, 'ding', 0.24, 392),
    # s7 the question; the end card
    c(7, 0.05, 'whoosh', 0.3, 0.3), c(7, 0.12, 'chime_up', 0.22), c(7, 0.35, 'pop', 0.28), c(7, 0.57, 'pop', 0.28), c(7, 0.79, 'pop', 0.28), c(7, 1.01, 'pop', 0.28), c(7, tQ7, 'thud', 0.4), c(7, tQ7 + 0.03, 'ding', 0.2, 1175),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
