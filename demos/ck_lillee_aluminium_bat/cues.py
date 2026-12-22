# sound cues, placed on the same marks of each voice line that scenes.js uses (R = VR, NP = NP). The thread is the bat's own sound:
# a short metallic ring (clang) in the hook, on the drive and when it lands on the outfield; wood and leather get soft knocks; cards get pops.
import sys, numpy as np
sys.path.insert(0, os.path.join(HERE, '../../render')); import audio as A
def _clang(f=640.0, d=1.0, hit=0.5):                      # struck metal bar: inharmonic partials with their own decays, plus a short click
    n = int(A.SR * d); x = sum(A.sine(f * m, d) * A.expdec(n, k) * g for m, k, g in ((1, 5, 1.0), (2.76, 7, 0.6), (5.4, 11, 0.35), (8.93, 16, 0.2)))
    return A.norm(x + A.bpf(A.noise(d), 1500, 7000) * A.expdec(n, 70) * hit, 0.9)
A.clang = _clang
D = lambda i: TL[i]['dur']
tA0 = 0.3; tM0 = R(0, 0.7)
tG1 = R(1, 0.3); tV1 = R(1, NP(1, 0.38)) + 0.05; tL1 = R(1, NP(1, 0.63)) + 0.05
tC2 = R(2, 0.1); tS2 = R(2, 0.26); tN2 = R(2, NP(2, 0.49)) + 0.05; tX2 = R(2, 0.88)
tH3 = R(3, 0.19); tR3 = R(3, NP(3, 0.35)) - 0.3; tC3 = R(3, 0.43); tW3 = R(3, NP(3, 0.75)) + 0.05
tU4 = R(4, 0.27); tB4 = R(4, NP(4, 0.42)) + 0.05; tA4 = R(4, NP(4, 0.66)) + 0.05; tT4 = R(4, NP(4, 0.78)) + 0.05
tT5 = R(5, 0.8)
tM6 = R(6, NP(6, 0.27)) + 0.05; tL16 = R(6, 0.56); tL26 = R(6, 0.8)
END = R(7, CUT); tW7 = R(7, 0.14); tQ7 = min(R(7, NP(7, 0.32)) + 0.05, END - 1.3)
CUES = [
    # s0 hook: the bat swings in and rings; the title lands; the clock
    c(0, 0.04, 'whoosh', 0.35, 0.4), c(0, 0.12, 'impact_boom', 0.4, 1.2), c(0, 0.14, 'clang', 0.45, 520.0, 1.2), c(0, tA0, 'punch', 0.5), c(0, tA0 + 0.02, 'clang', 0.4, 780.0, 0.9),
    c(0, tM0, 'slap', 0.4), c(0, tM0 + 0.03, 'ding', 0.2, 392),
] + [c(0, tM0 + 0.15 + i * 0.13, 'ticker_blip', 0.16) for i in range(5)] + [
    # s1 date card, the ground, the two sides; he walks out, and the new bat catches the light
    c(1, 0.06, 'swoosh_news', 0.3, 0.8), c(1, 0.12, 'thud', 0.4), c(1, tG1, 'pop', 0.25), c(1, tV1, 'whoosh', 0.25, 0.3), c(1, tV1 + 0.12, 'pop', 0.28), c(1, tV1 + 0.42, 'pop', 0.2),
    c(1, tL1 + 0.1, 'cheer', 0.3), c(1, tL1 + 0.5, 'pop', 0.28), c(1, tL1 + 1.35, 'punch', 0.4), c(1, tL1 + 1.38, 'clang', 0.25, 1040.0, 0.8),
    # s2 the drawing: name, metal, purpose; the rule book and its answer
    c(2, 0.05, 'swoosh_news', 0.22, 0.5), c(2, tC2, 'punch', 0.45), c(2, tC2 + 0.03, 'ding', 0.2, 1175), c(2, tC2 + 0.35, 'clang', 0.22, 900.0, 0.7), c(2, tS2, 'thud', 0.4), c(2, tS2 + 0.03, 'pop', 0.28),
    c(2, tS2 + 0.4, 'pop', 0.22), c(2, tS2 + 0.75, 'pop', 0.22), c(2, tN2 - 0.05, 'whoosh', 0.25, 0.3), c(2, tN2 + 0.2, 'thud', 0.4), c(2, tX2, 'slap', 0.45), c(2, tX2 + 0.03, 'ding', 0.2, 392),
    # s3 the drive: leather on metal; three; the captain's thought; the twelfth man runs out with wood
    c(3, tH3 - 0.44, 'whoosh', 0.28, 0.4), c(3, tH3, 'clang', 0.6, 640.0, 1.1), c(3, tH3 + 0.01, 'punch', 0.35), c(3, tH3 + 0.2, 'cheer', 0.3), c(3, tR3, 'punch', 0.45), c(3, tR3 + 0.03, 'ding', 0.2, 1175),
    c(3, tC3, 'pop', 0.3), c(3, tC3 + 0.05, 'boing', 0.14, 0.5), c(3, tW3, 'cartoon_run', 0.22, 1.1), c(3, tW3 + 0.35, 'thud', 0.4), c(3, tW3 + 0.4, 'bonk', 0.25),
    # s4 the complaint; the umpires; the stand-off; ten minutes on the clock
    c(4, 0.06, 'pop', 0.25), c(4, tU4, 'pop', 0.25), c(4, tB4, 'slap', 0.35), c(4, tB4 + 0.05, 'pop', 0.3), c(4, tA4, 'punch', 0.45), c(4, tA4 + 0.04, 'thud', 0.4), c(4, tT4, 'thud', 0.4),
] + [c(4, tT4 + 0.12 + i * 0.1, 'ticker_blip', 0.16) for i in range(8)] + [
    c(4, tT4 + 0.95, 'ding', 0.2, 392),
    # s5 footsteps across the outfield; the throw; the bat rings as it lands
    c(5, 0.08, 'pop', 0.25),
] + [c(5, 0.35 + i * 0.42, 'footstep', 0.3, 'hard', i) for i in range(max(1, int((tT5 - 1.3) / 0.42)))] + [
    c(5, tT5 - 0.7, 'pop', 0.3), c(5, tT5 - 0.05, 'whoosh', 0.4, 0.8), c(5, tT5 + 0.1, 'slap', 0.4), c(5, tT5 + 0.12, 'punch', 0.4), c(5, tT5 + 0.95, 'clang', 0.5, 560.0, 1.2), c(5, tT5 + 0.97, 'thud', 0.4),
    # s6 the front page; the two lines of Law
    c(6, 0.04, 'whoosh', 0.3, 0.45), c(6, 0.4, 'thud', 0.4), c(6, 0.5, 'camera_shutter', 0.2), c(6, 0.9, 'pop', 0.22), c(6, tM6, 'pop', 0.22), c(6, tL16 - 0.25, 'thud', 0.4), c(6, tL16 - 0.2, 'pop', 0.25),
    c(6, tL26, 'punch', 0.45), c(6, tL26 + 0.03, 'chime_up', 0.3),
    # s7 the signed bat; the line written on it; the question; the end card
    c(7, 0.05, 'whoosh', 0.3, 0.3), c(7, 0.3, 'clang', 0.2, 900.0, 0.7), c(7, tW7, 'pop', 0.3), c(7, tW7 + 1.1, 'ding', 0.18, 1175), c(7, tQ7, 'punch', 0.45), c(7, tQ7 + 0.03, 'ding', 0.2, 784),
    c(7, END + 0.05, 'chime_up', 0.3), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
