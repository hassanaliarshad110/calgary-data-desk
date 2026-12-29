# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a plank on a tennis ball in the camp, soft pops for cards, a rising note for each rung of the ladder, a shutter for the front pages,
# keys for the scoreboard, a thud for each stamp and a short cheer for the three moments of arrival (the hook, ODI status, the win).
D = lambda i: TL[i]['dur']
tA0 = R(0, NP(0, 0.46)) + 0.02; tC0 = R(0, 0.74)
tL1 = R(1, 0.3); tP1 = R(1, NP(1, 0.53)) + 0.04; tT1 = R(1, 0.76)
tI2 = R(2, 0.34); tH2 = R(2, NP(2, 0.57)) + 0.04; tC2 = R(2, NP(2, 0.78)) + 0.03
tF3 = R(3, 0.27); tU3 = R(3, NP(3, 0.61)) + 0.03; tO3 = R(3, 0.85)
tS4 = R(4, 0.3); tW4 = R(4, 0.47); tD4 = R(4, NP(4, 0.66)) + 0.04; tT4 = R(4, 0.8)
tP5 = R(5, 0.2); t145 = R(5, NP(5, 0.28)) + 0.05; tV5 = R(5, NP(5, 0.56)) + 0.04; tB5 = R(5, NP(5, 0.73)) + 0.04; tSc5 = R(5, 0.9)
tM6 = R(6, NP(6, 0.24)) + 0.04; tR6 = R(6, NP(6, 0.38)) + 0.03; tN6 = R(6, NP(6, 0.51)) + 0.03; tNn6 = R(6, 0.72); tW6 = R(6, NP(6, 0.86)) + 0.04
END = R(7, CUT); tQ7 = min(R(7, NP(7, 0.19)) + 0.03, END - 1.6)
def hits(i, t0, lo, hi, g=0.3): return [x for k in range(-1, 6) if lo <= t0 + 0.94 + k * 1.8 < hi for x in (c(i, t0 + 0.94 + k * 1.8, 'bonk', g), c(i, t0 + 0.96 + k * 1.8, 'whoosh', 0.14, 0.45))]
CUES = [
    # s0 hook: the camp, the plank on the ball; then the lights and the stamp
    c(0, 0.03, 'impact_boom', 0.3, 1.0), c(0, 0.05, 'thud', 0.45), c(0, 0.3, 'pop', 0.28)] + hits(0, -0.35, 0.2, tA0 - 0.2) + [
    c(0, tA0 - 0.12, 'swoosh_news', 0.28, 0.6), c(0, tA0 + 0.12, 'punch', 0.45), c(0, tC0, 'thud', 0.5), c(0, tC0 + 0.02, 'slap', 0.35), c(0, tC0 + 0.04, 'chime_up', 0.28), c(0, tC0 + 0.12, 'cheer', 0.4),
    # s1 the decade, the walk; then the children's game near Peshawar
    c(1, 0.08, 'thud', 0.4), c(1, tL1, 'pop', 0.28), c(1, tP1 - 0.1, 'whoosh', 0.2, 0.4), c(1, tP1, 'pop', 0.3)] + hits(1, tP1 + 0.2, tP1 + 0.3, D(1) - 0.2) + [c(1, tT1, 'pop', 0.3), c(1, tT1 + 0.03, 'ding', 0.14, 784),
    # s2 1995, 2001; the road home; the stamp
    c(2, 0.08, 'punch', 0.42), c(2, 0.11, 'ding', 0.16, 660)] + hits(2, 0.2, 0.5, tH2 - 0.2, 0.22) + [c(2, tI2, 'pop', 0.3), c(2, tH2 - 0.1, 'whoosh', 0.22, 0.5), c(2, tC2, 'thud', 0.45), c(2, tC2 + 0.02, 'slap', 0.3), c(2, tC2 + 0.05, 'chime_up', 0.26),
    # s3 the ladder: one note per rung, rising
    c(3, 0.1, 'pop', 0.3), c(3, 0.3, 'punch', 0.4), c(3, 0.33, 'ding', 0.16, 523), c(3, tF3, 'pop', 0.3),
    c(3, tU3, 'pop', 0.3), c(3, tU3 + 0.02, 'ding', 0.15, 587), c(3, tU3 + 0.24, 'pop', 0.3), c(3, tU3 + 0.26, 'ding', 0.15, 659), c(3, tU3 + 0.48, 'pop', 0.3), c(3, tU3 + 0.5, 'ding', 0.15, 784),
    c(3, tO3, 'punch', 0.45), c(3, tO3 + 0.03, 'chime_up', 0.3), c(3, tO3 + 0.12, 'cheer', 0.36),
    # s4 two front pages
    c(4, 0.05, 'whoosh', 0.24, 0.45), c(4, 0.5, 'camera_shutter', 0.3), c(4, tS4, 'typewriter_key', 0.5), c(4, tW4, 'thud', 0.42), c(4, tW4 + 0.02, 'slap', 0.3),
    c(4, tD4 - 0.3, 'whoosh', 0.2, 0.4), c(4, tD4, 'whoosh', 0.24, 0.45), c(4, tD4 + 0.5, 'camera_shutter', 0.28), c(4, tT4, 'typewriter_key', 0.5), c(4, tT4 + 0.02, 'ding', 0.16, 880),
    # s5 Delhi: the date, the streak, the opponent, the board
    c(5, 0.04, 'swoosh_news', 0.24, 0.6), c(5, 0.1, 'thud', 0.38), c(5, tP5, 'pop', 0.28), c(5, t145, 'punch', 0.45), c(5, t145 + 0.03, 'impact_boom', 0.24, 0.9), c(5, tV5, 'pop', 0.3), c(5, tV5 + 0.25, 'pop', 0.26),
    c(5, tB5, 'whoosh', 0.2, 0.35), c(5, tSc5, 'typewriter_key', 0.5), c(5, tSc5 + 0.02, 'ding', 0.16, 660), c(5, tSc5 + 0.4, 'typewriter_key', 0.45), c(5, tSc5 + 0.65, 'typewriter_key', 0.45),
    # s6 England all out; three bowlers; the margin
    c(6, 0.08, 'punch', 0.45), c(6, 0.1, 'slap', 0.32), c(6, max(0.3, (tM6 - 0.1) * 0.86), 'whoosh', 0.2, 0.35), c(6, tM6, 'pop', 0.3), c(6, tM6 + 0.02, 'ding', 0.15, 660), c(6, tR6, 'pop', 0.3), c(6, tR6 + 0.02, 'ding', 0.15, 784),
    c(6, tN6, 'pop', 0.3), c(6, tN6 + 0.25, 'pop', 0.26), c(6, tNn6, 'ding', 0.17, 880), c(6, tW6, 'thud', 0.5), c(6, tW6 + 0.02, 'punch', 0.4), c(6, tW6 + 0.04, 'chime_up', 0.32), c(6, tW6 + 0.12, 'cheer', 0.45),
    # s7 four wins; the question; the end card
    c(7, 0.1, 'punch', 0.42), c(7, 0.13, 'ding', 0.18, 784), c(7, tQ7, 'pop', 0.3), c(7, tQ7 + 0.3, 'pop', 0.3), c(7, tQ7 + 0.5, 'pop', 0.3), c(7, tQ7 + 0.7, 'pop', 0.3),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
