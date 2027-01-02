# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Kept sparse and low under the voice:
# camera shutters for the TV frame, a soft scrape for the rubbing, a stamp for the ban, pops as cards come on, typewriter keys for the board,
# a hit for the sandpaper reveal, a small cheer for the comeback hundreds, a chime for the end card.
D = lambda i: TL[i]['dur']
tA0 = R(0, NP(0, 0.48)) + 0.03; tB0 = R(0, 0.78)
tP1 = R(1, 0.3); tV1 = R(1, NP(1, 0.42)) + 0.04; tD1 = R(1, NP(1, 0.72)) + 0.03
tN2 = R(2, NP(2, 0.14)) + 0.03; tR2 = R(2, 0.42); tH2 = R(2, NP(2, 0.68)) + 0.05; tE2 = R(2, 0.9)
tP3 = R(3, 0.3); tB3 = R(3, NP(3, 0.55)) + 0.04; tF3 = R(3, NP(3, 0.72)) + 0.04
tS4 = R(4, NP(4, 0.26)) + 0.03; tT4 = R(4, 0.55); tN4 = R(4, NP(4, 0.68)) + 0.03; t34 = R(4, 0.86)
tJ5 = R(5, 0.16); tX5 = R(5, 0.56); tP5 = R(5, 0.745); tR5 = R(5, NP(5, 0.86)) + 0.04
tW6 = R(6, 0.12); tS6 = R(6, NP(6, 0.31)) + 0.05; tZ6 = R(6, NP(6, 0.52)) + 0.03; t126 = R(6, 0.74); t96 = R(6, NP(6, 0.86)) + 0.05
END = R(7, CUT); t1447 = R(7, 0.355); t1427 = R(7, 0.425); tQ7 = R(7, NP(7, 0.47, 0.05)) + 0.03; tY7 = R(7, NP(7, 0.56, 0.04)) + 0.03
CUES = [
    # s0 hook: the camera finds the hands; the ban is stamped
    c(0, 0.03, 'impact_boom', 0.24, 1.0), c(0, 0.05, 'camera_shutter', 0.4), c(0, 0.2, 'punch', 0.45), c(0, 0.75, 'camera_shutter', 0.25), c(0, tA0, 'whoosh', 0.25, 0.4), c(0, tA0 + 0.12, 'pop', 0.3),
    c(0, tB0, 'punch', 0.55), c(0, tB0 + 0.02, 'thud', 0.5), c(0, tB0 + 0.05, 'ding', 0.12, 523),
    # s1 the date, the ground, the sides
    c(1, 0.08, 'swoosh_news', 0.24, 0.6), c(1, tP1, 'pop', 0.3), c(1, tV1, 'pop', 0.32), c(1, tV1 + 0.03, 'ding', 0.12, 659), c(1, tD1, 'pop', 0.32),
    # s2 the rubbing seen by the camera; the hand goes to the trousers
    c(2, 0.04, 'camera_shutter', 0.35), c(2, tN2, 'pop', 0.3), c(2, tR2 - 0.25, 'whoosh', 0.2, 0.3)] + [c(2, tR2 - 0.1 + k * 0.19, 'typewriter_key', 0.22) for k in range(6)] + [
    c(2, tH2, 'whoosh', 0.24, 0.5), c(2, tH2 + 0.2, 'punch', 0.42), c(2, tH2 + 0.22, 'pop', 0.3), c(2, tE2, 'pop', 0.28),
    # s3 the pouch; the two things that did not happen
    c(3, 0.04, 'pop', 0.26), c(3, tP3, 'whoosh', 0.2, 0.35), c(3, tP3 + 0.05, 'pop', 0.32), c(3, tB3, 'punch', 0.42), c(3, tB3 + 0.25, 'slap', 0.3), c(3, tF3, 'punch', 0.45), c(3, tF3 + 0.25, 'slap', 0.3), c(3, tF3 + 0.03, 'ding', 0.12, 587),
    # s4 two statements at the table; the next day's board
    c(4, 0.08, 'camera_shutter', 0.3), c(4, 0.4, 'camera_shutter', 0.22), c(4, tS4, 'pop', 0.32), c(4, tT4, 'pop', 0.32), c(4, tN4, 'swoosh_news', 0.26, 0.6),
    c(4, tN4 + 0.25, 'typewriter_key', 0.4), c(4, tN4 + 0.55, 'typewriter_key', 0.4), c(4, t34 - 0.05, 'punch', 0.45), c(4, t34 - 0.03, 'ding', 0.13, 523), c(4, t34 + 0.35, 'pop', 0.26),
    # s5 not tape: sandpaper
    c(5, 0.06, 'pop', 0.3), c(5, tJ5, 'pop', 0.3), c(5, tX5, 'slap', 0.4), c(5, tX5 + 0.15, 'slap', 0.4), c(5, tP5 - 0.3, 'whoosh', 0.28, 0.35), c(5, tP5, 'punch', 0.6), c(5, tP5 + 0.02, 'thud', 0.5), c(5, tP5 + 0.12, 'impact_boom', 0.22, 1.0), c(5, tR5, 'pop', 0.32), c(5, tR5 + 0.03, 'ding', 0.12, 659),
    # s6 the findings; the front page and the bans
    c(6, 0.06, 'pop', 0.3), c(6, tW6, 'punch', 0.4), c(6, tS6, 'punch', 0.4), c(6, tZ6, 'swoosh_news', 0.26, 0.6), c(6, tZ6 + 0.3, 'camera_shutter', 0.26),
    c(6, t126 - 0.25, 'typewriter_key', 0.42), c(6, t126, 'typewriter_key', 0.42), c(6, t126 + 0.02, 'thud', 0.4), c(6, t96, 'typewriter_key', 0.42), c(6, t96 + 0.02, 'thud', 0.35), c(6, t96 + 0.3, 'pop', 0.22), c(6, t96 + 0.5, 'pop', 0.22),
    # s7 the comeback hundreds; the question; the end card
    c(7, 0.08, 'pop', 0.3), c(7, t1447, 'punch', 0.42), c(7, t1447 + 0.03, 'ding', 0.14, 784), c(7, t1427, 'punch', 0.42), c(7, t1427 + 0.03, 'ding', 0.14, 880), c(7, t1427 + 0.05, 'cheer', 0.3),
    c(7, tQ7, 'whoosh', 0.22, 0.4), c(7, tQ7 + 0.1, 'pop', 0.3), c(7, tY7, 'punch', 0.45), c(7, tY7 + 0.3, 'pop', 0.3),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
