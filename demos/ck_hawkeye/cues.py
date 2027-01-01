# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# a whoosh and a soft thud for the ball on the pad, a rising note for the dotted line, pops as cameras and cards come on, blips as the track is laid down,
# a shutter for the front page, typewriter keys for the quotation, a chime for the end card.
D = lambda i: TL[i]['dur']
tHit0 = R(0, 0.15); tN0 = R(0, NP(0, 0.2)) + 0.12; tQ0 = R(0, NP(0, 0.47)) + 0.03; tS0 = max(tQ0 + 0.9, R(0, 0.84))
tC1 = R(1, 0.27); tF1 = R(1, NP(1, 0.55)) + 0.02; st1 = max(0.16, (tC1 + 0.25 - 0.22) / 6)
tC2 = R(2, NP(2, 0.41)) + 0.03; t32 = R(2, NP(2, 0.88)) + 0.05
tE3 = 0.18 + max(0.8, R(3, 0.42) - 0.18); tA3 = R(3, NP(3, 0.55)) + 0.05; tB3 = R(3, 0.7); tM3 = R(3, 0.82)
tP4 = min(1.0, R(4, 0.1)); tX4 = R(4, NP(4, 0.4)) + 0.05; tS4 = max(tX4 + 0.9, R(4, NP(4, 0.745))); tA4 = R(4, NP(4, 0.8)) + 0.12
tU5 = R(5, NP(5, 0.33)) + 0.38; tR5 = R(5, NP(5, 0.52)) + 0.03; tA5 = tR5 + max(0.5, R(5, 0.74) - tR5); tB5 = tR5 + max(tA5 - tR5 + 0.7, R(5, 0.9) - tR5)
tT6 = R(6, 0.2); tH6 = R(6, NP(6, 0.4)) + 0.03; tQ6 = tH6 + max(0.7, R(6, NP(6, 0.62)) + 0.03 - tH6)
END = R(7, CUT); tZ7 = R(7, 0.2); tV7 = R(7, NP(7, 0.38)) + 0.03; tY7 = R(7, NP(7, 0.465, 0.04)) + 0.03; tC7 = R(7, NP(7, 0.53, 0.04)) + 0.03
CUES = [
    # s0 hook: the ball arrives and dies on the pad; the dotted line reaches the stumps
    c(0, 0.03, 'impact_boom', 0.24, 1.0), c(0, max(0.1, tHit0 - 0.5), 'whoosh', 0.3, 0.5), c(0, tHit0, 'thud', 0.6), c(0, tHit0 + 0.01, 'slap', 0.45), c(0, tN0, 'punch', 0.42),
    c(0, tQ0, 'swoosh_news', 0.24, 0.6)] + [c(0, tQ0 + 0.2 + k * (tS0 - tQ0 - 0.2) / 5, 'ding', 0.1, f) for k, f in enumerate([523, 587, 659, 698, 784])] + [c(0, tS0, 'chime_up', 0.26), c(0, tQ0 + 0.28, 'punch', 0.4),
    # s1 cameras come on one by one; the count; the two rows of pictures
    c(1, 0.05, 'pop', 0.28)] + [c(1, 0.22 + k * st1, 'pop', 0.26) for k in range(6)] + [c(1, tC1, 'punch', 0.42), c(1, tC1 + 0.03, 'ding', 0.15, 784), c(1, tF1 - 0.05, 'whoosh', 0.22, 0.4)] + [
    c(1, tF1 + 0.2 + k * 0.18, 'camera_shutter', 0.16) for k in range(5)] + [c(1, tF1 + 0.7 + k * 0.045, 'ticker_blip', 0.13) for k in range(18)] + [c(1, tF1 + 1.6, 'ding', 0.15, 880),
    # s2 three cameras, the computer joins them, 3D
    c(2, 0.12, 'pop', 0.28), c(2, 0.42, 'pop', 0.28), c(2, 0.72, 'pop', 0.28), c(2, tC2, 'chime_up', 0.26), c(2, tC2 + 0.03, 'pop', 0.3), c(2, t32 - 0.3, 'whoosh', 0.2, 0.35), c(2, t32, 'punch', 0.45), c(2, t32 + 0.03, 'ding', 0.16, 784),
    # s3 the track laid down dot by dot; the bounce; three read-outs
    c(3, 0.05, 'pop', 0.26)] + [c(3, 0.18 + k * (tE3 - 0.18) / 15, 'ticker_blip', 0.14) for k in range(15)] + [c(3, 0.18 + (tE3 - 0.18) * 0.66, 'thud', 0.3), c(3, tE3, 'slap', 0.3),
    c(3, tA3, 'pop', 0.3), c(3, tB3, 'pop', 0.3), c(3, tM3, 'pop', 0.3), c(3, tM3 + 0.03, 'ding', 0.12, 659),
    # s4 the measured line stops at the pad; the dotted line goes on; the stamp
    c(4, 0.05, 'whoosh', 0.22, 0.45), c(4, tP4, 'thud', 0.45), c(4, tP4 + 0.01, 'slap', 0.35), c(4, tP4 + 0.2, 'pop', 0.26), c(4, tX4, 'whoosh', 0.2, 0.8)] + [
    c(4, tX4 + 0.1 + k * (tS4 - tX4 - 0.1) / 5, 'ding', 0.1, f) for k, f in enumerate([523, 587, 659, 698, 784])] + [c(4, tS4, 'chime_up', 0.26), c(4, tX4 + 0.38, 'pop', 0.28), c(4, tA4, 'punch', 0.5), c(4, tA4 + 0.02, 'thud', 0.42),
    # s5 the ICC's reason and the stamp; the wicket, the zone, the two balls
    c(5, 0.12, 'pop', 0.3), c(5, tU5 - 0.35, 'whoosh', 0.2, 0.35), c(5, tU5, 'punch', 0.5), c(5, tU5 + 0.02, 'thud', 0.42), c(5, tR5, 'swoosh_news', 0.24, 0.5), c(5, tR5 + 0.2, 'pop', 0.26),
    c(5, tA5, 'pop', 0.3), c(5, tA5 + 0.28, 'punch', 0.4), c(5, tB5, 'pop', 0.3), c(5, tB5 + 0.28, 'punch', 0.4), c(5, tB5 + 0.3, 'ding', 0.14, 659),
    # s6 the front page, the two dates; the inventor and his words
    c(6, 0.04, 'swoosh_news', 0.26, 0.6), c(6, 0.55, 'camera_shutter', 0.28), c(6, tT6, 'pop', 0.3), c(6, tT6 + 0.5, 'pop', 0.3), c(6, tH6, 'whoosh', 0.22, 0.4), c(6, tH6 + 0.06, 'pop', 0.3),
    c(6, tQ6, 'typewriter_key', 0.45), c(6, tQ6 + 0.42, 'typewriter_key', 0.45), c(6, tQ6 + 0.84, 'punch', 0.42), c(6, tQ6 + 0.86, 'ding', 0.14, 784),
    # s7 his second remark; the two buttons; the end card
    c(7, 0.1, 'pop', 0.3), c(7, tZ7, 'punch', 0.42), c(7, tV7, 'whoosh', 0.22, 0.4), c(7, tV7 + 0.14, 'pop', 0.32), c(7, tY7, 'pop', 0.32), c(7, tC7, 'thud', 0.42), c(7, tC7 + 0.02, 'ding', 0.14, 659),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
