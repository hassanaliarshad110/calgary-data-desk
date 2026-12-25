# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# soft pops for cards and labels, a dull knock each time the golf ball meets the brick, a click each time the stump meets the ball,
# birdsong in the yard, a small cheer for the school hundred, a shutter for the old film.
D = lambda i: TL[i]['dur']
tS0 = R(0, NP(0, 0.286)) + 0.02; tG0 = R(0, NP(0, 0.513)) + 0.04; tK0 = R(0, 0.56); tD0 = R(0, NP(0, 0.865)) + 0.03
tP1 = R(1, NP(1, 0.149)) + 0.05; tT1 = R(1, NP(1, 0.504)) + 0.05; tE1 = R(1, 0.66)
t12 = R(2, 0.37); tL2 = R(2, 0.62); tW2 = R(2, NP(2, 0.772)) + 0.05
tC3 = R(3, NP(3, 0.355)) + 0.04; tS3 = R(3, NP(3, 0.75)) + 0.04; tN3 = R(3, NP(3, 0.861)) + 0.02
tQ4 = R(4, NP(4, 0.187)) + 0.05; tM4 = R(4, 0.42); tZ4 = R(4, NP(4, 0.679)) + 0.05
tP5 = R(5, 0.36); tN5 = R(5, 0.47); tT5 = R(5, NP(5, 0.798)) + 0.03
tA6 = R(6, NP(6, 0.258)) + 0.03; tB6 = R(6, 0.4); tP6 = R(6, NP(6, 0.543)) + 0.02; tR6 = R(6, NP(6, 0.855)) + 0.03
END = R(7, CUT); tK7 = R(7, 0.2); tQ7 = min(R(7, NP(7, 0.32)) + 0.05, END - 1.3)
def rally(i, t1, until, g=1.0):          # the same loop as rally() in scenes.js: 0.36 s to the stand, then 0.42 back and 0.30 out
    out = [c(i, t1 - 0.02, 'whoosh', 0.14 * g, 0.25), c(i, t1 + 0.36, 'thud', 0.26 * g)]; k = 0
    while t1 + 0.36 + 0.42 + k * 0.72 < until:
        h = t1 + 0.36 + 0.42 + k * 0.72; out += [c(i, h, 'typewriter_key', 0.5 * g), c(i, h + 0.01, 'pop', 0.2 * g)]
        if h + 0.30 < until: out.append(c(i, h + 0.30, 'thud', 0.26 * g))
        k += 1
    return out
CUES = [
    # s0 hook: the chip, "not a bat", the stump, the golf ball, the name
    c(0, 0.03, 'whoosh', 0.3, 0.4), c(0, 0.28, 'thud', 0.45), c(0, 0.3, 'punch', 0.35), c(0, tS0, 'impact_boom', 0.4, 1.2), c(0, tS0 + 0.02, 'punch', 0.5), c(0, tS0 + 0.05, 'ding', 0.16, 784),
    c(0, tG0, 'pop', 0.3), c(0, tG0 + 0.12, 'boing', 0.14, 0.4), c(0, tK0, 'pop', 0.3), c(0, tK0 + 0.03, 'ding', 0.15, 988), c(0, tD0, 'slap', 0.38), c(0, tD0 + 0.03, 'chime_up', 0.3),
    # s1 the year, the town, the tank, the stand
    c(1, 0, 'amb_park', 0.16, D(1)), c(1, 0.05, 'swoosh_news', 0.26, 0.7), c(1, 0.12, 'thud', 0.4), c(1, tP1, 'pop', 0.28), c(1, tT1 + 0.25, 'pop', 0.3), c(1, tT1 + 0.28, 'ding', 0.15, 880), c(1, tE1, 'pop', 0.3),
    # s2 the one-man game; then the door
    c(2, 0, 'amb_park', 0.16, D(2)), c(2, 0.06, 'pop', 0.25), c(2, t12 - 0.25, 'pop', 0.25),
] + rally(2, t12, D(2) - 0.15) + [
    c(2, tL2, 'pop', 0.28), c(2, tW2, 'punch', 0.36), c(2, tW2 + 0.03, 'ding', 0.18, 784),
    # s3 three balls off the round stand; bat against stump
    c(3, 0.05, 'swoosh_news', 0.22, 0.5),
] + [x for t0 in (0.18, 0.82, 1.46) for x in (c(3, t0, 'whoosh', 0.14, 0.25), c(3, t0 + 0.26, 'thud', 0.28), c(3, t0 + 0.6, 'ticker_blip', 0.14))] + [
    c(3, 0.55, 'slap', 0.28), c(3, R(3, 0.16), 'pop', 0.28), c(3, tC3, 'thud', 0.4), c(3, tC3 + 0.05, 'pop', 0.25), c(3, tS3, 'pop', 0.3), c(3, tN3, 'impact_boom', 0.4, 1.2), c(3, tN3 + 0.01, 'punch', 0.45), c(3, tN3 + 0.04, 'ding', 0.18, 988),
    # s4 hours of it, at dusk; his own words
    c(4, 0, 'amb_park', 0.12, D(4)), c(4, 0.05, 'pop', 0.25),
] + [x for k in range(int((D(4) - 0.2) / 0.9)) for x in (c(4, k * 0.9 + 0.56, 'typewriter_key', 0.4), c(4, k * 0.9 + 0.57, 'pop', 0.14))] + [
    c(4, tQ4, 'thud', 0.38), c(4, tM4 - 0.15, 'pop', 0.24), c(4, tZ4, 'chime_up', 0.26), c(4, tZ4 + 0.3, 'pop', 0.24),
    # s5 the school scoreboard
    c(5, 0.08, 'pop', 0.3), c(5, 0.15, 'swoosh_news', 0.2, 0.5), c(5, tP5, 'slap', 0.36), c(5, tP5 + 0.03, 'ding', 0.18, 784), c(5, tN5, 'impact_boom', 0.4, 1.2), c(5, tN5 + 0.01, 'punch', 0.45), c(5, tN5 + 0.1, 'cheer', 0.4),
] + [c(5, tN5 + 0.1 + i * 0.08, 'ticker_blip', 0.1) for i in range(6)] + [
    c(5, tT5, 'thud', 0.42), c(5, tT5 + 0.03, 'ding', 0.15, 659), c(5, tT5 + 0.3, 'whoosh', 0.14, 0.4),
    # s6 three numbers, the front page, the stamp
    c(6, 0.05, 'swoosh_news', 0.22, 0.5), c(6, tA6, 'pop', 0.3), c(6, tA6 + 0.03, 'ding', 0.14, 784), c(6, tB6, 'pop', 0.3), c(6, tB6 + 0.03, 'ding', 0.14, 988),
    c(6, tP6 - 0.05, 'whoosh', 0.3, 0.45), c(6, tP6 + 0.4, 'thud', 0.45), c(6, tP6 + 0.42, 'impact_boom', 0.3, 1.0), c(6, tP6 + 0.38, 'pop', 0.26), c(6, tR6, 'slap', 0.4), c(6, tR6 + 0.03, 'chime_up', 0.3),
    # s7 the old film; the question; the end card
    c(7, 0.03, 'camera_shutter', 0.3), c(7, 0.06, 'pop', 0.26),
] + rally(7, 0.5, min(tQ7, END) - 0.1, 0.7) + [
    c(7, tK7, 'pop', 0.28), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
