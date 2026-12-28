# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# long soft whooshes for the sand, a thud for each stamp, soft pops for cards, ticks while the two lines move, bat on ball in the close-up,
# a rising chime when the innings crosses the FINAL line, a shutter for the front pages, a cheer for the trophy.
D = lambda i: TL[i]['dur']
def gust(i, at, d=1.6, g=0.5): return [c(i, at, 'whoosh', g, d), c(i, at + d * 0.45, 'whoosh', g * 0.7, d * 0.9)]
tR0 = R(0, 0.2); tA0 = R(0, NP(0, 0.36)) + 0.03; tT0 = R(0, NP(0, 0.57)) + 0.02; tN0 = R(0, NP(0, 0.8)) + 0.03; tS0 = R(0, NP(0, 0.86)) + 0.03
tP1 = R(1, 0.24); tA1 = R(1, NP(1, 0.3)) + 0.04; tSc1 = R(1, 0.43); tB1 = R(1, NP(1, 0.62)) + 0.05; tW1 = R(1, NP(1, 0.86)) + 0.05
tJ2 = R(2, NP(2, 0.24)) + 0.04; tF2 = R(2, NP(2, 0.4)) + 0.05; tN2 = R(2, 0.56); t2542 = R(2, 0.88)
tC3 = R(3, NP(3, 0.17)) + 0.05; tO3 = R(3, 0.33); tH3 = R(3, NP(3, 0.47)) + 0.04; tJ3 = R(3, 0.7); tF3 = R(3, 0.9)
tS4 = R(4, NP(4, 0.13)) + 0.05; tP4 = R(4, NP(4, 0.62)) + 0.03; t44 = R(4, 0.8); t64 = R(4, 0.91)
t1435 = R(5, 0.19); tO5 = R(5, NP(5, 0.3)) + 0.05; t2425 = R(5, 0.62); tP5 = R(5, NP(5, 0.72)) + 0.05; tF5 = R(5, NP(5, 0.86)) + 0.05
tM6 = R(6, NP(6, 0.17)) + 0.05; tD6 = R(6, NP(6, 0.37)) + 0.04; tH6 = R(6, 0.7); tC6 = R(6, NP(6, 0.86)) + 0.05
END = R(7, CUT); tO7 = min(R(7, 0.08), END - 1.9)
CUES = [
    # s0 hook: the sand arrives, the game stops; it thins; the name
    c(0, 0.03, 'impact_boom', 0.36, 1.2)] + gust(0, 0.0, 1.8, 0.6) + gust(0, 1.4, 1.5, 0.4) + [
    c(0, tR0, 'thud', 0.5), c(0, tR0 + 0.02, 'slap', 0.4), c(0, tA0, 'swoosh_news', 0.26, 0.6), c(0, tT0, 'punch', 0.5), c(0, tT0 + 0.03, 'impact_boom', 0.3, 1.0),
    c(0, tN0, 'pop', 0.3), c(0, tS0, 'punch', 0.45), c(0, tS0 + 0.03, 'chime_up', 0.28),
    # s1 the date, the place, Australia's board
    c(1, 0.05, 'swoosh_news', 0.24, 0.6), c(1, 0.1, 'thud', 0.38), c(1, tP1, 'pop', 0.28), c(1, tA1, 'whoosh', 0.2, 0.35), c(1, tSc1, 'typewriter_key', 0.5), c(1, tSc1 + 0.02, 'ding', 0.14, 660),
    c(1, tB1, 'typewriter_key', 0.45), c(1, tB1 + 0.02, 'ding', 0.12, 784), c(1, tW1, 'typewriter_key', 0.45), c(1, tSc1 + 0.5, 'pop', 0.22),
    # s2 two targets, two lines on the strip
    c(2, 0.06, 'whoosh', 0.22, 0.4), c(2, tJ2, 'punch', 0.42), c(2, tJ2 + 0.03, 'ding', 0.16, 660), c(2, tF2, 'pop', 0.32), c(2, tN2, 'pop', 0.26), c(2, t2542 - 0.1, 'punch', 0.4), c(2, t2542 - 0.07, 'ding', 0.18, 880),
    # s3 the storm: the clock, the overs; then both lines slide down
    c(3, 0.03, 'impact_boom', 0.32, 1.2)] + gust(3, 0.0, 1.8, 0.6) + gust(3, 1.5, 1.6, 0.45) + gust(3, 2.9, 1.4, 0.3) + [
    c(3, tC3, 'pop', 0.3)] + [c(3, tC3 + 0.2 + k * 0.22, 'ticker_blip', 0.14) for k in range(4)] + [c(3, tO3, 'thud', 0.4), c(3, tO3 + 0.03, 'pop', 0.28),
    c(3, tH3, 'swoosh_news', 0.24, 0.5), c(3, tH3 + 0.05, 'pop', 0.28), c(3, tJ3 - 0.15, 'whoosh', 0.18, 0.4), c(3, tJ3 + 0.3, 'ding', 0.16, 660), c(3, tF3 - 0.15, 'whoosh', 0.18, 0.4), c(3, tF3 + 0.3, 'ding', 0.2, 880),
    # s4 the close-up: bat on ball, the plate, the whole-innings count
    c(4, 0.05, 'swoosh_news', 0.24, 0.5), c(4, tS4, 'punch', 0.42), c(4, tS4 + 0.03, 'ding', 0.14, 784),
] + [x for k in range(5) if tS4 - 0.5 + 0.5 + k * 1.25 < D(4) - 0.3 for x in (c(4, tS4 + k * 1.25, 'bonk', 0.3), c(4, tS4 + 0.02 + k * 1.25, 'whoosh', 0.16, 0.5))] + [
    c(4, tP4, 'pop', 0.26), c(4, t44, 'pop', 0.32)] + [c(4, t44 + 0.12 + k * 0.05, 'ticker_blip', 0.1) for k in range(0, 9, 2)] + [c(4, t64, 'punch', 0.45), c(4, t64 + 0.03, 'chime_up', 0.26), c(4, t64 + 0.2, 'cheer', 0.34),
    # s5 131 balls, 143 runs; the strip fills, over the FINAL line; out at 242; India through
    c(5, 0.08, 'pop', 0.3), c(5, t1435, 'punch', 0.45), c(5, t1435 + 0.03, 'ding', 0.18, 784), c(5, tO5, 'riser', 0.14, max(0.6, t2425 - tO5)),
    c(5, t2425, 'thud', 0.42), c(5, t2425 + 0.03, 'slap', 0.3), c(5, tP5, 'pop', 0.32), c(5, tP5 + 0.03, 'ding', 0.18, 988), c(5, tF5, 'punch', 0.48), c(5, tF5 + 0.03, 'chime_up', 0.3), c(5, tF5 + 0.15, 'cheer', 0.4),
    # s6 two front pages; Man of the Match; the birthday hundred; the trophy
    c(6, 0.04, 'whoosh', 0.24, 0.45), c(6, 0.5, 'camera_shutter', 0.3), c(6, tM6, 'pop', 0.32), c(6, tM6 + 0.03, 'ding', 0.16, 784),
    c(6, tD6, 'pop', 0.3), c(6, tD6 + 0.08, 'whoosh', 0.24, 0.45), c(6, tD6 + 0.55, 'camera_shutter', 0.28), c(6, tH6, 'typewriter_key', 0.5), c(6, tH6 + 0.02, 'ding', 0.16, 880),
    c(6, tC6, 'punch', 0.48), c(6, tC6 + 0.03, 'chime_up', 0.32), c(6, tC6 + 0.12, 'cheer', 0.45),
    # s7 the question, three cards; the end card
    c(7, 0.1, 'punch', 0.42), c(7, 0.13, 'ding', 0.18, 784), c(7, tO7, 'pop', 0.3), c(7, tO7 + 0.22, 'pop', 0.3), c(7, tO7 + 0.44, 'pop', 0.3),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
