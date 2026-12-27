# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a knock and a bail-clatter for each wicket, ticks for the over row, soft pops for cards and labels, a cheer after the hat-trick,
# a rising chime when the chase is done, a shutter for the front pages.
D = lambda i: TL[i]['dur']
def wkt(i, at, g=0.55): return [c(i, at, 'thud', g), c(i, at + 0.02, 'slap', g * 0.8), c(i, at + 0.09, 'typewriter_key', 0.4), c(i, at + 0.17, 'typewriter_key', 0.3)]
tW0 = R(0, NP(0, 0.19)) + 0.02; tB0 = R(0, NP(0, 0.33)) + 0.04; tH0 = R(0, 0.47); tN0 = R(0, NP(0, 0.86)) + 0.03
tN1 = R(1, NP(1, 0.3)) + 0.03; tV1 = R(1, 0.55); tB1 = R(1, NP(1, 0.74)) + 0.05
tS2 = R(2, 0.2); tK2 = R(2, NP(2, 0.42)) + 0.05; tD2 = R(2, NP(2, 0.74)) + 0.02
tH31 = R(3, NP(3, 0.2)) - 0.34; tH32 = R(3, NP(3, 0.44)) - 0.34; tC3 = R(3, NP(3, 0.44)) + 0.12; tQ3 = R(3, NP(3, 0.76)) + 0.04
tH4 = R(4, NP(4, 0.22)) + 0.1; tS4 = R(4, NP(4, 0.3)) + 0.06; t84 = R(4, 0.52); tI4 = R(4, NP(4, 0.72)) + 0.05
tG5 = R(5, NP(5, 0.17)) + 0.05; tT5 = R(5, 0.56); tO5 = R(5, NP(5, 0.72)) + 0.05
tE6 = R(6, 0.24); tK6 = R(6, NP(6, 0.36)) + 0.05; tG6 = R(6, NP(6, 0.56)) + 0.05; tI6 = R(6, 0.76)
END = R(7, CUT); tM7 = R(7, NP(7, 0.05)) + 0.03; tQ7 = min(R(7, NP(7, 0.2)) + 0.05, END - 1.3)
CUES = [
    # s0 hook: three balls, three wickets one after another, the stamp, the banner, the name
    c(0, 0.03, 'whoosh', 0.3, 0.4), c(0, 0.06, 'impact_boom', 0.4, 1.2), c(0, 0.07, 'punch', 0.5),
] + [x for i in range(3) for x in wkt(0, tW0 + 0.06 + i * 0.17, 0.5)] + [
    c(0, tB0, 'slap', 0.42), c(0, tB0 + 0.03, 'impact_boom', 0.3, 1.0), c(0, tH0, 'pop', 0.3), c(0, tH0 + 0.03, 'ding', 0.16, 880), c(0, tN0, 'punch', 0.45), c(0, tN0 + 0.03, 'chime_up', 0.28),
    # s1 the date, the ground, the two sides, the openers
    c(1, 0.05, 'swoosh_news', 0.26, 0.7), c(1, 0.1, 'thud', 0.4), c(1, 0.3, 'cheer', 0.3), c(1, tN1, 'pop', 0.28), c(1, tV1, 'pop', 0.3), c(1, tV1 + 0.03, 'ding', 0.14, 784), c(1, tB1 + 0.1, 'pop', 0.3),
    # s2 the scoreboard, the toss of the ball, three dots
    c(2, 0.06, 'swoosh_news', 0.22, 0.5), c(2, 0.25, 'typewriter_key', 0.45), c(2, tS2, 'typewriter_key', 0.5), c(2, tS2 + 0.02, 'ding', 0.14, 660),
    c(2, tK2 + 0.55, 'whoosh', 0.2, 0.3), c(2, tK2 + 1.05, 'pop', 0.3),
    c(2, tD2 + 0.2, 'ticker_blip', 0.2), c(2, tD2 + 0.45, 'ticker_blip', 0.2), c(2, tD2 + 0.7, 'ticker_blip', 0.2), c(2, R(2, NP(2, 0.94)) + 0.02, 'pop', 0.26),
    # s3 two wickets side-on; then the word from the captain
    c(3, tH31 - 0.4, 'whoosh', 0.22, 0.35)] + wkt(3, tH31) + [c(3, tH31 + 0.1, 'cheer', 0.34), c(3, tH31 + 0.08, 'pop', 0.24),
    c(3, tH32 - 0.4, 'whoosh', 0.22, 0.35)] + wkt(3, tH32) + [c(3, tH32 + 0.1, 'cheer', 0.36), c(3, tH32 + 0.08, 'pop', 0.24),
    c(3, tC3, 'swoosh_news', 0.2, 0.4), c(3, tQ3, 'pop', 0.34), c(3, tC3 + 0.5, 'heartbeat', 0.3),
    # s4 the hat-trick ball; the score flips; a first for India too
    c(4, 0.06, 'pop', 0.26), c(4, tH4 - 0.7, 'riser', 0.16, 0.7), c(4, tH4 - 0.5, 'whoosh', 0.24, 0.5)] + wkt(4, tH4, 0.65) + [
    c(4, tH4 + 0.02, 'impact_boom', 0.42, 1.4), c(4, tH4 + 0.15, 'cheer', 0.42), c(4, tH4 + 0.3, 'pop', 0.24),
    c(4, tS4, 'pop', 0.3), c(4, t84, 'thud', 0.36), c(4, t84 + 0.03, 'ding', 0.14, 660), c(4, tI4, 'punch', 0.42), c(4, tI4 + 0.03, 'chime_up', 0.26),
    # s5 the group, the target, the limit, the empty meter
    c(5, 0.06, 'whoosh', 0.22, 0.4), c(5, tG5, 'swoosh_news', 0.22, 0.5), c(5, tG5 + 0.05, 'pop', 0.28), c(5, tT5, 'pop', 0.3), c(5, tT5 + 0.05, 'ticker_blip', 0.14), c(5, tT5 + 0.2, 'ticker_blip', 0.14),
    c(5, tO5, 'punch', 0.45), c(5, tO5 + 0.03, 'ding', 0.18, 660), c(5, tO5 + 0.3, 'pop', 0.24),
    # s6 the meter fills and stops short; bat on ball; the two innings; the only hundred
    c(6, 0.15, 'riser', 0.14, max(0.5, tE6 - 0.15)), c(6, tE6, 'punch', 0.42), c(6, tE6 + 0.03, 'chime_up', 0.3), c(6, tE6 + 0.2, 'cheer', 0.36),
] + [c(6, 0.3 + 0.62 + k * 1.5, 'bonk', 0.26) for k in range(5) if 0.3 + 0.62 + k * 1.5 < D(6) - 0.3] + [
    c(6, tK6, 'pop', 0.3), c(6, tG6, 'pop', 0.32), c(6, tG6 + 0.03, 'ding', 0.16, 988), c(6, tI6, 'slap', 0.36), c(6, tI6 + 0.03, 'ding', 0.18, 784), c(6, tI6 + 0.7, 'pop', 0.24),
    # s7 two front pages; the shared award; the question; the end card
    c(7, 0.04, 'whoosh', 0.26, 0.45), c(7, 0.5, 'camera_shutter', 0.3), c(7, 0.34, 'whoosh', 0.24, 0.45), c(7, 0.8, 'camera_shutter', 0.26),
    c(7, tM7, 'thud', 0.4), c(7, tM7 + 0.03, 'chime_up', 0.28), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
