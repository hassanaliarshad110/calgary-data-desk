# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a whoosh and a wooden crack for each ball that hits the stumps, soft pops for cards, keys for the board, a rising note as the chase strip fills,
# a shutter for the front page and a short cheer for the two wickets and the trophy.
D = lambda i: TL[i]['dur']
def wicket(i, t, g=1.0): return [c(i, t - 0.28, 'whoosh', 0.26 * g, 0.3), c(i, t, 'bonk', 0.5 * g), c(i, t + 0.01, 'slap', 0.4 * g), c(i, t + 0.03, 'thud', 0.45 * g)]
tA0 = R(0, NP(0, 0.24)) + 0.03; tN0 = R(0, NP(0, 0.7)) + 0.03
tP1 = R(1, 0.24); tV1 = R(1, NP(1, 0.33)) + 0.05; tC1 = R(1, NP(1, 0.66)) + 0.05
tSc2 = R(2, 0.15); tI2 = R(2, 0.5); tW2 = R(2, NP(2, 0.72)) + 0.05; t332 = R(2, 0.92)
t693 = R(3, 0.07); tP3 = R(3, NP(3, 0.21)) + 0.05; t1383 = R(3, NP(3, 0.54)) + 0.05; tA3 = R(3, NP(3, 0.71)) + 0.05; t1123 = R(3, 0.88)
tW4 = R(4, 0.12); t54 = R(4, NP(4, 0.28)) + 0.04; tM4 = R(4, NP(4, 0.47)) + 0.04; tB4 = R(4, 0.6); tO4 = R(4, 0.75); tH4 = R(4, NP(4, 0.9)) + 0.12
tL5 = R(5, NP(5, 0.12)) + 0.04; tR5 = R(5, NP(5, 0.27)) + 0.02; tE5 = R(5, 0.52); tH5 = R(5, 0.635); tSc5 = R(5, NP(5, 0.71)) + 0.05; t65 = R(5, 0.94)
tQ6 = R(6, NP(6, 0.25)) + 0.05; tP6 = R(6, NP(6, 0.53)) + 0.05; tW6 = R(6, NP(6, 0.74)) + 0.05; tF6 = R(6, NP(6, 0.91)) + 0.05
END = R(7, CUT); t37 = min(R(7, 0.08), END - 3.2); tM7 = min(R(7, 0.16), END - 2.6); tQ7 = min(R(7, NP(7, 0.28)) + 0.04, END - 1.8)
CUES = [
    # s0 hook: two balls, two wickets; the headline; the name
    c(0, 0.03, 'impact_boom', 0.28, 1.0)] + wicket(0, 0.42) + wicket(0, 0.98) + [c(0, 1.08, 'cheer', 0.35),
    c(0, tA0 - 0.1, 'swoosh_news', 0.26, 0.6), c(0, tA0 + 0.18, 'punch', 0.45), c(0, tN0, 'whoosh', 0.22, 0.4), c(0, tN0 + 0.25, 'thud', 0.5), c(0, tN0 + 0.28, 'chime_up', 0.28),
    # s1 the date, the match, the crowd counting up
    c(1, 0.08, 'thud', 0.4), c(1, tP1, 'pop', 0.28), c(1, tV1, 'pop', 0.3), c(1, tV1 + 0.35, 'pop', 0.28), c(1, tC1, 'whoosh', 0.2, 0.4)] + [c(1, tC1 + 0.15 + k * 0.11, 'ticker_blip', 0.22) for k in range(9)] + [c(1, tC1 + 1.2, 'ding', 0.16, 784), c(1, tC1 + 0.3, 'cheer', 0.3),
    # s2 the board
    c(2, 0.08, 'pop', 0.28), c(2, 0.2, 'whoosh', 0.2, 0.4), c(2, tSc2, 'typewriter_key', 0.5), c(2, tSc2 + 0.02, 'ding', 0.16, 660), c(2, tI2, 'typewriter_key', 0.45), c(2, tI2 + 0.3, 'typewriter_key', 0.4), c(2, tI2 + 0.6, 'typewriter_key', 0.4),
    c(2, tW2, 'pop', 0.3), c(2, t332 - 0.1, 'punch', 0.42), c(2, t332 - 0.08, 'bonk', 0.4), c(2, t332 - 0.05, 'chime_up', 0.26),
    # s3 the chase: 69 for 4, the strip fills, what is left
    c(3, 0.06, 'pop', 0.28), c(3, t693, 'punch', 0.45), c(3, t693 + 0.03, 'impact_boom', 0.22, 0.8), c(3, tP3, 'pop', 0.3)] + [c(3, tP3 + 0.25 + k * (max(0.6, t1383 - tP3 - 0.2) / 5), 'ding', 0.12, f) for k, f in enumerate([523, 587, 659, 698, 784])] + [
    c(3, t1383, 'pop', 0.3), c(3, tA3, 'pop', 0.3), c(3, t1123, 'punch', 0.42), c(3, t1123 + 0.03, 'ding', 0.17, 880),
    # s4 the Lamb ball on the pitch map
    c(4, 0.08, 'pop', 0.3), c(4, tW4, 'pop', 0.3), c(4, t54, 'thud', 0.4), c(4, tM4, 'pop', 0.26), c(4, tB4, 'whoosh', 0.3, max(0.3, tH4 - tB4)), c(4, tO4, 'pop', 0.26)] + wicket(4, tH4, 1.1) + [c(4, tH4 + 0.1, 'cheer', 0.42), c(4, tH4 + 0.4, 'pop', 0.3), c(4, tH4 + 0.7, 'pop', 0.26),
    # s5 the Lewis ball side-on
    c(5, 0.06, 'punch', 0.42), c(5, tL5, 'pop', 0.3), c(5, tR5, 'whoosh', 0.3, max(0.3, tE5 - tR5)), c(5, tE5, 'bonk', 0.3)] + wicket(5, tH5, 1.1) + [c(5, tH5 + 0.1, 'cheer', 0.45), c(5, tSc5, 'pop', 0.3), c(5, t65 - 0.1, 'typewriter_key', 0.5), c(5, t65 - 0.08, 'punch', 0.4), c(5, t65 - 0.05, 'ding', 0.17, 880),
    # s6 two quotes, the front page, the trophy
    c(6, 0.08, 'pop', 0.3), c(6, tQ6, 'pop', 0.3), c(6, tP6 - 0.05, 'whoosh', 0.24, 0.45), c(6, tP6 + 0.45, 'camera_shutter', 0.3), c(6, tW6, 'typewriter_key', 0.5), c(6, tW6 + 0.2, 'pop', 0.3),
    c(6, tF6, 'thud', 0.5), c(6, tF6 + 0.02, 'punch', 0.4), c(6, tF6 + 0.04, 'chime_up', 0.32), c(6, tF6 + 0.12, 'cheer', 0.45),
    # s7 three numbers, the question; the end card
    c(7, 0.12, 'punch', 0.42), c(7, 0.15, 'ding', 0.17, 659), c(7, t37, 'pop', 0.3), c(7, t37 + 0.02, 'ding', 0.17, 784), c(7, tM7, 'thud', 0.42), c(7, tM7 + 0.03, 'chime_up', 0.28), c(7, tQ7, 'pop', 0.3), c(7, tQ7 + 0.6, 'pop', 0.28),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
