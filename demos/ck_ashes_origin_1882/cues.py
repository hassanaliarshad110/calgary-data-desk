# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a boom and two hits for the hook, soft pops for cards, a whoosh and a wooden crack for the wicket, a rising note as the chase strip fills and stops short,
# a swoosh and a shutter for the front page, typewriter keys for the notice, a low horn-like note for the steamer, a ding for the ruler, a chime for the end card.
D = lambda i: TL[i]['dur']
def wicket(i, t, g=1.0): return [c(i, t - 0.28, 'whoosh', 0.26 * g, 0.3), c(i, t, 'bonk', 0.5 * g), c(i, t + 0.01, 'slap', 0.4 * g), c(i, t + 0.03, 'thud', 0.45 * g)]
tA0 = R(0, NP(0, 0.36)) + 0.03; tM0 = R(0, 0.7)
tP1 = R(1, 0.3); tV1 = R(1, NP(1, 0.45)) + 0.05; t851 = R(1, 0.84)
tN2 = R(2, NP(2, 0.26)) + 0.03; t142 = R(2, NP(2, 0.36)) + 0.05; tH2 = max(1.5, R(2, 0.3)); t772 = R(2, NP(2, 0.52)) + 0.05; tAO2 = R(2, 0.68); tW2 = R(2, NP(2, 0.77)) + 0.05
tK3 = R(3, NP(3, 0.46)) + 0.05; tN3 = R(3, NP(3, 0.82)) + 0.08
tD4 = R(4, NP(4, 0.36)) + 0.03; tL4 = R(4, 0.47); tNB4 = R(4, NP(4, 0.55)) + 0.03; tR4 = R(4, NP(4, 0.76)) + 0.2
tB5 = R(5, 0.16); tGo5 = R(5, 0.36); tR5 = R(5, NP(5, 0.56)) + 0.05; tS5 = R(5, NP(5, 0.72)) + 0.05; t215 = R(5, 0.87)
tK6 = R(6, 0.2); tH6 = R(6, 0.4); tQ6 = R(6, NP(6, 0.52)) + 0.03; tG6 = R(6, NP(6, 0.62)) + 0.05; tP6 = R(6, NP(6, 0.83)) + 0.05
END = R(7, CUT); tG7 = min(R(7, 0.17), END - 5); tM7 = min(R(7, NP(7, 0.245)) + 0.03, END - 4.2); tQ7 = min(R(7, NP(7, 0.405)) + 0.03, END - 1.8)
CUES = [
    # s0 hook: the word, its meaning, the front page
    c(0, 0.03, 'impact_boom', 0.28, 1.0), c(0, 0.05, 'punch', 0.45), c(0, 0.42, 'thud', 0.5), c(0, 0.44, 'chime_up', 0.26),
    c(0, tA0 - 0.1, 'swoosh_news', 0.26, 0.6), c(0, tA0 + 0.4, 'camera_shutter', 0.28), c(0, tM0, 'punch', 0.45), c(0, tM0 + 0.03, 'ding', 0.16, 784),
    # s1 the date, the sides, the scores, the target
    c(1, 0.08, 'thud', 0.4), c(1, tP1, 'pop', 0.28), c(1, tV1, 'pop', 0.3), c(1, tV1 + 0.35, 'pop', 0.26), c(1, t851 - 0.45, 'whoosh', 0.2, 0.4), c(1, t851, 'punch', 0.42), c(1, t851 + 0.03, 'ding', 0.17, 880),
    # s2 the bowler, the wicket, his figures; the chase strip stops short
    c(2, 0.1, 'pop', 0.3), c(2, tN2, 'pop', 0.3)] + wicket(2, tH2, 1.1) + [c(2, tH2 + 0.1, 'cheer', 0.4),
    c(2, t142, 'typewriter_key', 0.5), c(2, t142 + 0.22, 'typewriter_key', 0.45), c(2, t142 + 0.44, 'punch', 0.4), c(2, t142 + 0.46, 'ding', 0.16, 784)] + [
    c(2, t772 + 0.05 + k * (max(0.5, tAO2 - t772) / 5), 'ding', 0.12, f) for k, f in enumerate([523, 587, 659, 698, 740])] + [
    c(2, tAO2, 'punch', 0.45), c(2, tAO2 + 0.03, 'impact_boom', 0.2, 0.8), c(2, tW2, 'pop', 0.3), c(2, tW2 + 0.05, 'cheer', 0.35),
    # s3 the first defeat; the front page lands and is stamped
    c(3, 0.08, 'thud', 0.45), c(3, tK3, 'pop', 0.3), c(3, tK3 + 0.05, 'swoosh_news', 0.26, 0.6), c(3, tK3 + 0.6, 'camera_shutter', 0.3), c(3, tN3, 'punch', 0.5), c(3, tN3 + 0.02, 'thud', 0.45), c(3, tN3 + 0.45, 'pop', 0.28),
    # s4 the notice, typed out; the N.B.; the last words
    c(4, 0.04, 'whoosh', 0.24, 0.45), c(4, 0.14, 'typewriter_key', 0.45), c(4, 0.39, 'typewriter_key', 0.45), c(4, tD4, 'typewriter_key', 0.45), c(4, tD4 + 0.2, 'typewriter_key', 0.4), c(4, tL4, 'typewriter_key', 0.4), c(4, tL4 + 0.3, 'typewriter_key', 0.4),
    c(4, tNB4, 'thud', 0.42), c(4, tNB4 + 0.03, 'ding', 0.15, 587), c(4, tR4, 'whoosh', 0.2, 0.35), c(4, tR4 + 0.25, 'punch', 0.42), c(4, tR4 + 0.28, 'chime_up', 0.28),
    # s5 the voyage, the purpose; three Tests and the result
    c(5, 0.06, 'pop', 0.3), c(5, tB5, 'pop', 0.3), c(5, tGo5, 'whoosh', 0.2, 0.8), c(5, tGo5 + 0.1, 'ding', 0.1, 196), c(5, tR5, 'pop', 0.3),
    c(5, tS5, 'typewriter_key', 0.5), c(5, tS5 + 0.25, 'typewriter_key', 0.45), c(5, tS5 + 0.5, 'typewriter_key', 0.45), c(5, t215, 'punch', 0.42), c(5, t215 + 0.03, 'chime_up', 0.28),
    # s6 the urn, the ruler, the question
    c(6, 0.08, 'pop', 0.3), c(6, tK6, 'pop', 0.28), c(6, tH6 - 0.45, 'whoosh', 0.2, 0.45), c(6, tH6, 'punch', 0.4), c(6, tH6 + 0.03, 'ding', 0.17, 880),
    c(6, tQ6, 'thud', 0.45), c(6, tQ6 + 0.12, 'thud', 0.4), c(6, tG6, 'pop', 0.3), c(6, tP6, 'punch', 0.42), c(6, tP6 + 0.03, 'bonk', 0.3),
    # s7 not a trophy, a gift, its home, the question; the end card
    c(7, 0.14, 'punch', 0.5), c(7, 0.16, 'thud', 0.45), c(7, tG7, 'pop', 0.3), c(7, tM7, 'pop', 0.3), c(7, tM7 + 0.03, 'ding', 0.15, 659), c(7, tQ7, 'whoosh', 0.22, 0.4), c(7, tQ7 + 0.1, 'thud', 0.45), c(7, tQ7 + 0.7, 'pop', 0.28),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
