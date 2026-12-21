# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). Rain is the thread: it starts in the hook,
# comes back when play stops, and thins out as the rule is explained. Scoreboard changes get a low thud; the numbers that matter get a bell.
import sys, numpy as np
sys.path.insert(0, os.path.join(HERE, '../../render')); import audio as A
def _rain_bed(d, fin=0.5, fout=0.6):                      # rain ambience with soft edges, so it never cuts in or out
    x = A.amb_rain(max(1.2, d)); n = len(x); e = np.ones(n); a, b = int(A.SR * fin), int(A.SR * fout); e[:a] = np.linspace(0, 1, a); e[-b:] = np.linspace(1, 0, b); return x * e
A.rain_bed = _rain_bed
D = lambda i: TL[i]['dur']
t220 = R(0, 0.18); tA0 = R(0, NP(0, 0.3)) + 0.05; tB0 = R(0, NP(0, 0.7)) + 0.05; tR0 = R(0, 0.8)
tG1 = R(1, 0.3); tV1 = R(1, NP(1, 0.42)) + 0.05; tF1 = R(1, NP(1, 0.72)) + 0.05
tS2 = R(2, 0.24); tH2 = R(2, NP(2, 0.36)) + 0.05; tO2 = R(2, NP(2, 0.52)) + 0.05; tX2 = R(2, 0.93)
tN3 = R(3, NP(3, 0.42)) + 0.05; t223 = R(3, 0.64); tRn3 = R(3, NP(3, 0.8)) + 0.05
tO4 = R(4, 0.1); tR4 = R(4, NP(4, 0.19)) + 0.05; tT4 = R(4, 0.3); tE4 = R(4, 0.62); t14 = R(4, NP(4, 0.88)) + 0.15; tG4 = tO4 + 0.9
tA5 = R(5, 0.2); tB5 = R(5, NP(5, 0.42)) + 0.12; tC5 = R(5, NP(5, 0.6)) + 0.05; tD5 = R(5, 0.9)
tL6 = R(6, 0.2); tW6 = R(6, NP(6, 0.3)) + 0.05; tM6 = R(6, NP(6, 0.5)) + 0.05; tDL6 = R(6, 0.84)
END = R(7, CUT); tQ7 = min(R(7, 0.14), END - 0.9)
CUES = [
    # s0 hook: the board slams on, "1", then "22"; thunder and the first rain
    c(0, 0.04, 'whoosh', 0.3, 0.4), c(0, 0.12, 'impact_boom', 0.45, 1.2), c(0, 0.13, 'punch', 0.4), c(0, t220, 'punch', 0.5), c(0, t220 + 0.02, 'ding', 0.22, 784),
    c(0, tA0, 'pop', 0.3), c(0, tB0 - 0.15, 'thunder', 0.32, 2.4), c(0, tB0, 'rain_bed', 0.3, max(1.2, D(0) - tB0)), c(0, tR0, 'thud', 0.45), c(0, tR0 + 0.03, 'ding', 0.18, 587),
    # s1 date card, the ground, the two sides; a first World Cup
    c(1, 0.06, 'swoosh_news', 0.3, 0.8), c(1, 0.12, 'thud', 0.4), c(1, tG1, 'pop', 0.25), c(1, tV1, 'whoosh', 0.25, 0.3), c(1, tV1 + 0.12, 'pop', 0.28),
    c(1, tF1, 'punch', 0.4), c(1, tF1 + 0.03, 'chime_up', 0.26), c(1, tF1 + 0.1, 'cheer', 0.4),
    # s2 the innings on the board; the overs tick up and stop at 45
    c(2, 0.06, 'thud', 0.4), c(2, tS2 - 0.5, 'pop', 0.22), c(2, tS2, 'punch', 0.4), c(2, tS2 + 0.03, 'ding', 0.2, 1175), c(2, tH2, 'pop', 0.28), c(2, tO2, 'swoosh_news', 0.22, 0.5),
] + [c(2, tO2 + 0.2 + i * max(0.05, (tX2 - tO2 - 0.4) / 9), 'ticker_blip', 0.2) for i in range(9)] + [
    c(2, tX2, 'slap', 0.4), c(2, tX2 + 0.03, 'ding', 0.2, 392), c(2, tX2 + 0.3, 'pop', 0.25),
    # s3 the chase in two numbers; a heartbeat; thunder, and the rain
    c(3, 0.3, 'pop', 0.25), c(3, tN3, 'thud', 0.4), c(3, tN3 + 0.2, 'heartbeat', 0.3), c(3, t223, 'punch', 0.45), c(3, t223 + 0.03, 'ding', 0.2, 1175), c(3, t223 + 0.3, 'pop', 0.22), c(3, t223 + 0.5, 'pop', 0.22),
    c(3, tRn3 - 0.45, 'thunder', 0.4, 2.6), c(3, tRn3 - 0.4, 'rain_bed', 0.34, max(1.2, D(3) - tRn3 + 0.4)), c(3, tRn3, 'punch', 0.4),
    # s4 the rule: the clock, two overs gone, the blocks, two lifted out, "only 1"
    c(4, 0.0, 'rain_bed', 0.2, max(1.2, tR4 + 1.2), 0.05, 1.2), c(4, 0.12, 'pop', 0.25), c(4, tO4, 'slap', 0.4), c(4, tO4 + 0.25, 'thud', 0.35), c(4, tG4, 'punch', 0.4), c(4, tG4 + 0.03, 'ding', 0.18, 330), c(4, tR4, 'swoosh_news', 0.22, 0.5),
] + [c(4, tR4 + 0.28 + i * 0.09, 'ticker_blip', 0.16) for i in range(6)] + [
    c(4, tE4, 'whoosh', 0.25, 0.3), c(4, tE4 + 0.1, 'ding', 0.18, 988), c(4, tE4 + 0.3, 'pop', 0.25),
    c(4, t14, 'punch', 0.5), c(4, t14 + 0.03, 'ding', 0.2, 392),
    # s5 the ground's board: 13 becomes 7, then 1; the correction; impossible
    c(5, 0.0, 'rain_bed', 0.16, max(1.2, D(5))), c(5, 0.05, 'thud', 0.4), c(5, tA5 - 0.05, 'ticker_blip', 0.25), c(5, tA5 + 0.05, 'ticker_blip', 0.25), c(5, tA5 + 0.15, 'thud', 0.4),
    c(5, tB5 - 0.6, 'riser', 0.14, 0.6), c(5, tB5, 'impact_boom', 0.5, 1.4), c(5, tB5 + 0.02, 'punch', 0.5), c(5, tB5 + 0.12, 'ding', 0.2, 330),
    c(5, tC5, 'pop', 0.3), c(5, tC5 + 0.03, 'ding', 0.18, 784), c(5, tD5, 'punch', 0.45), c(5, tD5 + 0.02, 'slap', 0.3),
    # s6 the last ball: one soft knock, one run; the result; the front page; the new method
    c(6, tL6 - 0.42, 'whoosh', 0.25, 0.4), c(6, tL6, 'bonk', 0.4), c(6, tL6 + 0.15, 'pop', 0.3), c(6, tL6 + 0.5, 'pop', 0.25), c(6, tW6, 'punch', 0.45), c(6, tW6 + 0.05, 'cheer', 0.35),
    c(6, tM6 - 0.05, 'whoosh', 0.3, 0.45), c(6, tM6 + 0.35, 'thud', 0.4), c(6, tM6 + 0.45, 'camera_shutter', 0.2), c(6, tM6 + 0.5, 'pop', 0.25),
    c(6, tDL6, 'punch', 0.45), c(6, tDL6 + 0.03, 'chime_up', 0.3), c(6, tDL6 + 0.45, 'pop', 0.25), c(6, tDL6 + 0.65, 'pop', 0.25),
    # s7 the question; the end card
    c(7, 0.05, 'whoosh', 0.3, 0.3), c(7, 0.1, 'thud', 0.4), c(7, 0.4, 'thud', 0.4), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 1175),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
