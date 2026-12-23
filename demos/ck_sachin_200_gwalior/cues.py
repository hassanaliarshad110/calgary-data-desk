# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# soft pops for cards, blips while the meter or the counters run, a heartbeat while the score sits on 199, and one swell of crowd at 200.
D = lambda i: TL[i]['dur']
t39 = R(0, NP(0, 0.25)) + 0.05; tS0 = R(0, NP(0, 0.8)) + 0.03
tG1 = R(1, 0.3); tV1 = R(1, NP(1, 0.4)) + 0.05; tL1 = R(1, NP(1, 0.64)) + 0.05
tA2 = R(2, 0.2); tC2 = R(2, 0.46); tS2 = R(2, NP(2, 0.7)) + 0.05; t100 = R(2, 0.9)
tR3 = R(3, NP(3, 0.25)) + 0.05; t46 = R(3, NP(3, 0.46)) + 0.05; tX3 = R(3, 0.62); tB3 = R(3, NP(3, 0.74)) + 0.05
t9 = R(4, 0.3); tD4 = R(4, NP(4, 0.46)) + 0.05; t199 = R(4, NP(4, 0.72)) + 0.05
tH5 = R(5, NP(5, 0.27)) + 0.25; t200 = R(5, NP(5, 0.5)) + 0.02; tF5 = R(5, NP(5, 0.66)) + 0.05
tb6 = R(6, 0.0); t25 = R(6, NP(6, 0.14)) + 0.03; t3 = R(6, NP(6, 0.27)) + 0.03; tW6 = R(6, NP(6, 0.4)) + 0.05; tM6 = R(6, 0.5); tD6 = R(6, NP(6, 0.62)) + 0.05
END = R(7, CUT); tP7 = R(7, NP(7, 0.17)) + 0.05; tQ7 = min(R(7, NP(7, 0.33)) + 0.05, END - 1.2)
CUES = [
    # s0 hook: the number lands; three tiles; the stamp
    c(0, 0.03, 'whoosh', 0.35, 0.4), c(0, 0.1, 'impact_boom', 0.4, 1.2), c(0, 0.12, 'punch', 0.5),
] + [c(0, t39 + i * 0.34, 'thud', 0.4) for i in range(3)] + [c(0, t39 + i * 0.34 + 0.03, 'ding', 0.16, (784, 988, 392)[i]) for i in range(3)] + [
    c(0, tS0, 'slap', 0.4), c(0, tS0 + 0.03, 'chime_up', 0.25),
    # s1 date card, the ground, the two sides; the opener walks out to the crowd
    c(1, 0.05, 'swoosh_news', 0.3, 0.8), c(1, 0.1, 'thud', 0.4), c(1, tG1, 'pop', 0.25), c(1, tV1 - 0.05, 'whoosh', 0.25, 0.3), c(1, tV1 + 0.1, 'pop', 0.28), c(1, tV1 + 0.4, 'pop', 0.2),
    c(1, tL1, 'cheer', 0.32), c(1, tL1 + 0.45, 'pop', 0.28),
    # s2 the record board: two names; then the meter climbs to a hundred
    c(2, 0.05, 'swoosh_news', 0.22, 0.5), c(2, tA2, 'pop', 0.28), c(2, tA2 + 0.03, 'ding', 0.15, 1175), c(2, tC2, 'pop', 0.28), c(2, tC2 + 0.03, 'ding', 0.15, 1175), c(2, tS2, 'whoosh', 0.22, 0.3),
] + [c(2, tS2 + 0.1 + i * 0.11, 'ticker_blip', 0.14) for i in range(max(1, int((t100 - tS2) / 0.11)))] + [
    c(2, tS2 + 0.35, 'pop', 0.25), c(2, t100, 'punch', 0.45), c(2, t100 + 0.03, 'chime_up', 0.28),
    # s3 the cramp; no runner; the record line crossed in the 46th
    c(3, 0.5, 'slap', 0.3), c(3, 0.52, 'thud', 0.4), c(3, tR3, 'pop', 0.3), c(3, t46, 'whoosh', 0.25, 0.3), c(3, t46 + 0.15, 'thud', 0.4), c(3, tX3, 'punch', 0.5), c(3, tX3 + 0.03, 'ding', 0.22, 1175),
    c(3, tX3 + 0.1, 'cheer', 0.3), c(3, tB3, 'pop', 0.3),
    # s4 thirty balls counted out; two sixes from the other end; the heartbeat on 199
] + [c(4, 0.12 + i * 0.09, 'ticker_blip', 0.1) for i in range(10)] + [
    c(4, t9, 'pop', 0.3), c(4, t9 + 0.03, 'ding', 0.16, 784),
] + [x for j in range(2) for x in (c(4, tD4 + 0.1 + j * 0.55, 'punch', 0.4), c(4, tD4 + 0.12 + j * 0.55, 'whoosh', 0.2, 0.4), c(4, tD4 + 0.6 + j * 0.55, 'pop', 0.25))] + [
    c(4, tD4 + 0.65, 'cheer', 0.22), c(4, t199, 'thud', 0.45), c(4, t199 + 0.02, 'impact_boom', 0.3, 1.0),
] + [c(4, t199 + 0.35 + i * 0.75, 'heartbeat', 0.4) for i in range(max(1, int((D(4) - t199 - 0.2) / 0.75)))] + [
    # s5 run-up, a soft push, the single; then the ground erupts at 200
    c(5, 0.2, 'pop', 0.22), c(5, 0.25, 'heartbeat', 0.35), c(5, tH5 - 0.42, 'whoosh', 0.25, 0.4), c(5, tH5, 'thud', 0.5), c(5, tH5 + 0.01, 'pop', 0.3), c(5, tH5 + 0.15, 'cartoon_run', 0.2, 0.8),
    c(5, t200, 'impact_boom', 0.5, 1.6), c(5, t200 + 0.01, 'punch', 0.5), c(5, t200 + 0.05, 'chime_up', 0.35), c(5, t200 + 0.05, 'cheer', 0.5), c(5, t200 + 0.9, 'cheer', 0.4), c(5, t200 + 0.45, 'pop', 0.25),
    c(5, tF5, 'punch', 0.45), c(5, tF5 + 0.03, 'ding', 0.2, 1175), c(5, tF5 + 0.3, 'cheer', 0.3),
    # s6 three counters, the board, the margin; the dedication
    c(6, tb6, 'pop', 0.28), c(6, tb6 + 0.03, 'ding', 0.15, 784), c(6, t25, 'pop', 0.28), c(6, t25 + 0.03, 'ding', 0.15, 988), c(6, t3, 'pop', 0.28), c(6, t3 + 0.03, 'ding', 0.15, 1175),
    c(6, tW6 - 0.05, 'swoosh_news', 0.22, 0.5), c(6, tW6 + 0.2, 'thud', 0.4), c(6, tM6, 'punch', 0.45), c(6, tM6 + 0.03, 'chime_up', 0.28), c(6, tD6, 'whoosh', 0.22, 0.3), c(6, tD6 + 0.2, 'pop', 0.3), c(6, tD6 + 0.9, 'pop', 0.18),
    # s7 the later doubles; the front page; the question; the end card
] + [c(7, 0.12 + i * 0.28, 'pop', 0.26) for i in range(3)] + [
    c(7, tP7 - 0.05, 'whoosh', 0.3, 0.45), c(7, tP7 + 0.35, 'thud', 0.4), c(7, tP7 + 0.42, 'camera_shutter', 0.2), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
