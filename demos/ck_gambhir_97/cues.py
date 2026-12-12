# sound cues, placed with the same fractions of each voice line that scenes.js uses (R = VR)
va = TL[7]['vo_at']; END = R(7, CUT); at7 = lambda f: va + (END - va) * (f / CUT); t07 = at7(0.02); tQ7 = at7(0.395)
tS0 = 0.75; tB0 = R(0, 0.635)
tA1 = R(1, 0.29); tJ1 = R(1, 0.5); tB1 = R(1, 0.756)
tH2 = R(2, 0.2); tSw2 = R(2, 0.364) - 0.08; tE2 = R(2, 0.6); tK2 = tE2 + 0.2; tB2 = R(2, 0.765)
tA3 = R(3, 0.351)
t14 = R(4, 0.2); tA4 = R(4, 0.546)
tA5 = R(5, 0.194); tH5 = R(5, 0.6); tR5 = tH5 - 0.44; tC5 = R(5, 0.726)
tA6 = R(6, 0.264); tS6 = R(6, 0.43); t916 = R(6, 0.58); tB6 = R(6, 0.704)
CUES = [
    # s0 hook: the title, the six into the stands, then the 97
    c(0, 0.03, 'whoosh', 0.5, 0.5), c(0, 0.05, 'impact_boom', 0.45, 1.3), c(0, 0.05, 'thud', 0.55), c(0, tS0 - 0.3, 'whoosh', 0.4, 0.3), c(0, tS0, 'bonk', 0.5), c(0, tS0 + 0.02, 'punch', 0.45), c(0, tS0 + 0.1, 'cheer', 0.4),
    c(0, tS0 + 0.35, 'pop', 0.3), c(0, tS0 + 1.5, 'cheer', 0.45), c(0, tS0 + 1.5, 'ding', 0.2, 1319), c(0, tB0 - 0.55, 'riser', 0.16, 0.7), c(0, tB0 - 0.05, 'pop', 0.3),
    c(0, tB0 + 0.25, 'impact_boom', 0.5, 1.4), c(0, tB0 + 0.25, 'thud', 0.6), c(0, tB0 + 0.6, 'pop', 0.3), c(0, tB0 + 0.62, 'ding', 0.22, 1047),
    # s1 the date, Sri Lanka's 274, Jayawardene's hundred, the target
    c(1, 0.1, 'swoosh_news', 0.4, 0.8), c(1, 0.12, 'thud', 0.4), c(1, 0.5, 'pop', 0.3), c(1, tA1 - 0.2, 'whoosh', 0.3, 0.3), c(1, tA1 + 0.1, 'thud', 0.45), c(1, tA1 + 0.15, 'ding', 0.2, 1047), c(1, tJ1, 'pop', 0.3), c(1, tJ1 + 0.05, 'ding', 0.22, 1319), c(1, tJ1 + 0.4, 'pop', 0.22),
    c(1, tB1 - 0.4, 'riser', 0.14, 0.4), c(1, tB1, 'impact_boom', 0.45, 1.3), c(1, tB1, 'thud', 0.55), c(1, tB1 + 0.1, 'chime_up', 0.25),
] + [c(1, tA1 + 0.5 + i * 0.15, 'ticker_blip', 0.2) for i in range(3)] + [
    # s2 Sehwag lbw, Tendulkar caught behind, 31 for 2
    c(2, 0.1, 'swoosh_news', 0.35, 0.8), c(2, 0.12, 'pop', 0.3), c(2, 0.3, 'pop', 0.25), c(2, tH2 - 0.4, 'whoosh', 0.45, 0.4), c(2, tH2, 'thud', 0.6), c(2, tH2, 'punch', 0.5), c(2, tH2 + 0.05, 'impact_boom', 0.45, 1.3), c(2, tH2 + 0.12, 'ding', 0.22, 880),
    c(2, tSw2, 'whoosh', 0.3, 0.3), c(2, tSw2 + 0.1, 'pop', 0.3), c(2, tE2 - 0.4, 'whoosh', 0.45, 0.4), c(2, tE2, 'bonk', 0.35), c(2, tK2, 'thud', 0.55), c(2, tK2 + 0.02, 'pop', 0.3), c(2, tK2 + 0.05, 'impact_boom', 0.45, 1.3), c(2, tK2 + 0.1, 'ding', 0.22, 784),
    c(2, tB2 - 0.3, 'riser', 0.14, 0.3), c(2, tB2 + 0.05, 'impact_boom', 0.5, 1.4), c(2, tB2 + 0.05, 'thud', 0.6), c(2, tB2 + 0.35, 'pop', 0.3), c(2, tB2 + 0.6, 'pop', 0.25), c(2, tB2 + 0.3, 'heartbeat', 0.4),
    # s3 Gambhir at the crease; 83 with Kohli
    c(3, 0.03, 'whoosh', 0.4, 0.4), c(3, 0.1, 'thud', 0.5), c(3, 0.12, 'pop', 0.3), c(3, 0.5, 'heartbeat', 0.35), c(3, tA3 + 0.05, 'whoosh', 0.3, 0.3), c(3, tA3 + 0.3, 'thud', 0.5), c(3, tA3 + 0.32, 'pop', 0.3), c(3, tA3 + 0.55, 'pop', 0.25),
] + [c(3, tA3 + 0.45 + i * 0.13, 'ticker_blip', 0.2) for i in range(6)] + [
    c(3, tA3 + 1.3, 'ding', 0.24, 1319), c(3, tA3 + 1.0, 'pop', 0.3), c(3, tA3 + 1.35, 'cheer', 0.3),
    # s4 the batting order swap; 109 with Dhoni
    c(4, 0.1, 'swoosh_news', 0.35, 0.8), c(4, 0.12, 'pop', 0.3), c(4, t14, 'whoosh', 0.4, 0.5), c(4, t14 + 0.5, 'thud', 0.5), c(4, t14 + 0.52, 'ding', 0.22, 1175), c(4, t14 + 0.55, 'pop', 0.3), c(4, tA4 + 0.15, 'thud', 0.5), c(4, tA4 + 0.17, 'pop', 0.3),
] + [c(4, tA4 + 0.3 + i * 0.13, 'ticker_blip', 0.2) for i in range(8)] + [
    c(4, tA4 + 1.35, 'ding', 0.24, 1568), c(4, tA4 + 0.9, 'pop', 0.3), c(4, tA4 + 1.4, 'cheer', 0.35),
    # s5 three short; the charge; bowled; 97 off 122
    c(5, 0.1, 'swoosh_news', 0.3, 0.7), c(5, 0.12, 'pop', 0.3), c(5, 0.3, 'riser', 0.12, 0.9), c(5, 0.45, 'pop', 0.3), c(5, 0.9, 'heartbeat', 0.45), c(5, 1.9, 'heartbeat', 0.45), c(5, tA5 + 0.2, 'pop', 0.25), c(5, tR5 - 0.3, 'pop', 0.3), c(5, tR5 - 0.6, 'riser', 0.16, 0.6), c(5, tR5, 'whoosh', 0.5, 0.44),
    c(5, tH5, 'punch', 0.7), c(5, tH5, 'impact_boom', 0.55, 1.5), c(5, tH5 + 0.02, 'bonk', 0.45), c(5, tH5 + 0.12, 'ding', 0.22, 784), c(5, tH5 + 0.5, 'heartbeat', 0.4),
    c(5, tC5 - 0.1, 'whoosh', 0.3, 0.3), c(5, tC5, 'thud', 0.55), c(5, tC5 + 0.02, 'pop', 0.3), c(5, tC5 + 0.45, 'thud', 0.5), c(5, tC5 + 0.47, 'pop', 0.3), c(5, tC5 + 0.8, 'pop', 0.3), c(5, tC5 + 1.05, 'pop', 0.25),
    # s6 52 to win; the six; the World Cup after 28 years
    c(6, 0.08, 'swoosh_news', 0.3, 0.7), c(6, 0.3, 'thud', 0.5), c(6, 0.32, 'pop', 0.3), c(6, 0.55, 'thud', 0.45), c(6, 0.57, 'pop', 0.3), c(6, 0.9, 'heartbeat', 0.4), c(6, tA6 + 0.4, 'pop', 0.25), c(6, tS6 - 0.7, 'riser', 0.18, 0.7), c(6, tS6 - 0.2, 'whoosh', 0.45, 0.25),
    c(6, tS6, 'bonk', 0.55), c(6, tS6 + 0.02, 'punch', 0.6), c(6, tS6 + 0.1, 'cheer', 0.6), c(6, tS6 + 0.2, 'impact_boom', 0.5, 1.4), c(6, tS6 + 0.2, 'thud', 0.55), c(6, tS6 + 1.1, 'cheer', 0.7), c(6, tS6 + 1.1, 'chime_up', 0.3), c(6, t916, 'pop', 0.3), c(6, t916 + 0.02, 'ding', 0.22, 1319),
] + [c(6, tS6 + 1.2 + dt, 'pop', 0.3) for dt in (0.2, 0.55, 0.9, 1.3, 1.7, 2.1)] + [
    c(6, tB6, 'impact_boom', 0.5, 1.5), c(6, tB6, 'thud', 0.55), c(6, tB6 + 0.05, 'cheer', 0.7), c(6, tB6 + 0.3, 'thud', 0.55), c(6, tB6 + 0.35, 'chime_up', 0.35), c(6, tB6 + 0.7, 'pop', 0.3), c(6, tB6 + 0.95, 'pop', 0.3), c(6, tB6 + 1.2, 'cheer', 0.4),
    # s7 the front page, the two finals, the question, the end card
    c(7, 0.05, 'whoosh', 0.4, 0.4), c(7, 0.3, 'thud', 0.45), c(7, 0.4, 'camera_shutter', 0.3), c(7, t07 + 1.0, 'thud', 0.5), c(7, t07 + 1.02, 'pop', 0.3), c(7, t07 + 1.05, 'ding', 0.2, 1047), c(7, t07 + 1.9, 'thud', 0.5), c(7, t07 + 1.92, 'pop', 0.3), c(7, t07 + 1.95, 'ding', 0.22, 1319),
    c(7, tQ7, 'ding', 0.22, 1175), c(7, tQ7 + 0.05, 'pop', 0.3), c(7, END, 'cheer', 0.3), c(7, END + 0.05, 'chime_up', 0.35), c(7, END + 0.4, 'pop', 0.3), c(7, END + 1.0, 'pop', 0.3), c(7, END + 1.4, 'pop', 0.3),
]
