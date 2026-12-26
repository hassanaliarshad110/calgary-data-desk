"""Sound cues for the film: (shot, caption segment, fraction of that segment, seconds added, sound, gain, *args).
sound = a function name in render/audio.py, or 'cheer'. Gains are before the channel's sfx_scale (0.35).
EXTRA = seconds a shot is held after its voice; SUSPENSE = shot spans that get the suspense bed (the last over);
CROWD = spans with the crowd bed (match scenes only); SOFT = spans where the music bed is halved (the hospital, the tribute);
QUIET = shots with no transition whoosh and no caption pops."""
def c(shot, seg, frac, off, name, g, *arg): return (f's{shot:02d}', seg, frac, off, name, g) + arg
EXTRA = {1: 0.4, 9: 0.4, 26: 0.9, 27: 0.5, 33: 0.8}
SUSPENSE = [('s23', 's26')]
CROWD = [('s00', 's01'), ('s05', 's09'), ('s11', 's13'), ('s17', 's27'), ('s34', 's34')]
SOFT = [('s09', 's10'), ('s33', 's33')]
QUIET = ['s10', 's33']
def ball(shot, seg, off, g=0.5, out='bonk'):      # a delivery: run-up whoosh, then bat or pad
    return [c(shot, seg, 0, off, 'whoosh', 0.25, 0.4), c(shot, seg, 0, off + 0.5, out, g)]
CUES = [
 # cold open: one low note, the clock, the count-up, the finger
 c(0, 0, 0, 0.05, 'impact_boom', 0.35, 1.8), c(0, 0, 0.5, 0, 'ding', 0.25, 880), *[c(0, 1, 0, 0.15 + i * 0.32, 'pop', 0.3) for i in range(4)], c(0, 1, 0.55, 0, 'riser', 0.2, 0.9), c(0, 1, 0.55, 0.9, 'thud', 0.5), c(0, 2, 0, 0.2, 'heartbeat', 0.5), c(0, 2, 0.5, 0, 'heartbeat', 0.5),
 c(1, 0, 0, 0.8, 'impact_boom', 0.45, 1.4), c(1, 0, 0.45, 0, 'chime_up', 0.3), *[c(1, 1, 0, 0.5 + i * 0.3, 'slap', 0.3) for i in range(2)], c(1, 1, 0.45, 0.35, 'slap', 0.3), c(1, 1, 0.72, 0, 'thud', 0.7), c(1, 2, 0, 0.35, 'impact_boom', 0.4, 1.3), c(1, 3, 0, 0, 'swoosh_news', 0.4, 0.9), c(1, 3, 0, 0.3, 'thud', 0.5), c(1, 3, 0.5, 0, 'chime_up', 0.35),
 *[c(2, 0, 0, 0.55 + i * 0.5, 'pop', 0.3) for i in range(3)], *[c(2, 1, 0, 0.55 + i * 0.5, 'ding', 0.2, 1319) for i in range(3)], c(2, 2, 0, 0.15, 'pop', 0.3), c(2, 2, 0.4, 0, 'thud', 0.45),
 # 1 Brisbane 1960
 c(3, 0, 0, 0.15, 'thud', 0.45), c(3, 0, 0.5, 0, 'pop', 0.3), c(3, 1, 0, 0.15, 'thud', 0.45), *[c(3, 1, 0.42, 0.4 + i * 0.35, 'typewriter_key', 0.3) for i in range(3)], *[c(3, 2, 0.4, i * 0.5, 'bonk', 0.5) for i in range(3)], *[c(3, 2, 0.4, 0.05 + i * 0.5, 'cheer', 0.4) for i in range(3)],
 c(4, 0, 0, 2.6, 'whoosh', 0.3, 0.5), c(4, 0, 0, 3.35, 'bonk', 0.7), c(4, 0, 0, 3.4, 'cheer', 0.7), c(4, 0, 0, 3.4, 'thud', 0.6), c(4, 1, 0, 0.5, 'typewriter_key', 0.3), c(4, 1, 0, 0.9, 'typewriter_key', 0.3), c(4, 1, 0.5, 0, 'thud', 0.7), c(4, 2, 0, 0.2, 'pop', 0.3), c(4, 2, 0.3, 0, 'ding', 0.25, 1047), c(4, 2, 0.62, 0, 'pop', 0.35),
 # 2 the Madras furnace
 c(5, 0, 0, 0.1, 'swoosh_news', 0.35, 0.8), c(5, 0, 0.3, 0, 'thud', 0.5), *[c(5, 1, f, 0, 'pop', 0.3) for f in (0.03, 0.33, 0.62)], c(5, 2, 0, 0.05, 'ding', 0.3, 2093), c(5, 2, 0, 1.3, 'chime_up', 0.3),
 c(6, 0, 0, 0.2, 'pop', 0.3), c(6, 1, 0.3, 0, 'pop', 0.35), *[c(6, 2, 0, 0.55 + i * 0.35, 'typewriter_key', 0.3) for i in range(3)],
 c(7, 0, 0, 0.3, 'riser', 0.2, 1.2), c(7, 0, 0.55, 0, 'pop', 0.35), c(7, 1, 0, 0.3, 'thud', 0.4), c(7, 1, 0.5, 0, 'thud', 0.4), *[c(7, 2, 0, 0.3 + i * 1.8, 'bonk', 0.5) for i in range(2)], c(7, 2, 0, 0.2, 'pop', 0.3),
 c(8, 0, 0, 0.2, 'pop', 0.3), c(8, 0, 0.4, 0, 'pop', 0.3), c(8, 1, 0, 0.3, 'thud', 0.5), c(8, 1, 0.62, 0, 'thud', 0.6), c(8, 2, 0, 0.15, 'pop', 0.3), c(8, 2, 0.3, 0, 'pop', 0.3), c(8, 2, 0.62, 0, 'thud', 0.7),
 c(9, 0, 0, 0.1, 'riser', 0.2, 1.1), c(9, 0, 0, 1.2, 'cheer', 0.9), c(9, 0, 0, 1.2, 'chime_up', 0.35), *[c(9, 0, f, 0, 'pop', 0.3) for f in (0.3, 0.45, 0.6, 0.75)], c(9, 1, 0, 0.1, 'swoosh_news', 0.35, 0.8), c(9, 1, 0, 0.5, 'thud', 0.45),
 c(11, 0, 0, 0.15, 'cheer', 0.5), c(11, 0, 0.45, 0, 'thud', 0.6), c(11, 1, 0, 0.3, 'impact_boom', 0.35, 1.2), c(11, 2, 0, 0.1, 'riser', 0.2, 1.0),
 # 3 the captain's reply
 c(12, 0, 0, 0.1, 'thud', 0.45), *[c(12, 0, 0.45, i * 0.3, 'slap', 0.4) for i in range(3)], *[c(12, 1, 0, 0.5 + i * 0.5, 'pop', 0.3) for i in range(3)], c(12, 1, 0.62, 0, 'thud', 0.6), c(12, 2, 0, 0.3, 'riser', 0.18, 0.9), c(12, 2, 0.5, 0, 'pop', 0.35), c(12, 2, 0.7, 0, 'pop', 0.35),
 *[c(13, 0, 0, 0.3 + i * 1.8, 'bonk', 0.6) for i in range(2)], *[c(13, 0, 0, 0.5 + i * 1.8, 'cheer', 0.6) for i in range(2)], c(13, 0, 0, 0.15, 'pop', 0.3), *[c(13, 1, 0, 0.3 + i * 1.5, 'bonk', 0.6) for i in range(4)], *[c(13, 1, 0, 0.5 + i * 1.5, 'cheer', 0.6) for i in range(4)], c(13, 1, 0, 1.3, 'chime_up', 0.35), c(13, 2, 0, 0.15, 'pop', 0.3), c(13, 2, 0.3, 0, 'pop', 0.3), c(13, 2, 0.5, 0.9, 'thud', 0.6), c(13, 2, 0.5, 0.95, 'cheer', 0.7),
 c(14, 0, 0, 0.1, 'thud', 0.5), c(14, 0, 0.45, 0, 'pop', 0.35), c(14, 1, 0, 0.1, 'whoosh', 0.3, 0.6), c(14, 1, 0.4, 0, 'thud', 0.5),
 # 4 Border's gamble
 *[c(15, 0, 0, 0.55 + i * 0.35, 'typewriter_key', 0.3) for i in range(2)], c(15, 1, 0, 0.3, 'pop', 0.3), c(15, 1, 0.5, 0, 'pop', 0.3), c(15, 2, 0.4, 0, 'thud', 0.75), c(15, 2, 0.4, 0.5, 'pop', 0.3),
 c(16, 0, 0, 0.1, 'riser', 0.2, 1.0), c(16, 0, 0, 1.05, 'thud', 0.6), c(16, 0, 0.5, 0, 'pop', 0.35), *[c(16, 1, 0, o, 'pop', 0.3) for o in (0.15, 0.5, 0.75, 1.1)], c(16, 1, 0, 1.4, 'chime_up', 0.35), c(16, 2, 0, 0.2, 'pop', 0.3),
 # 5 the last day
 *[c(17, 0, 0, 0.3 + i * 1.4, 'bonk', 0.6) for i in range(3)], *[c(17, 0, 0, 0.5 + i * 1.4, 'cheer', 0.6) for i in range(3)], c(17, 1, 0, 0.1, 'thud', 0.5), c(17, 2, 0, 0.15, 'pop', 0.3), c(17, 2, 0.3, 0, 'riser', 0.18, 1.1), c(17, 2, 0.3, 1.2, 'chime_up', 0.35), c(17, 2, 0.65, 0, 'pop', 0.3),
 c(18, 0, 0, 0.15, 'pop', 0.3), c(18, 0, 0, 1.3, 'cheer', 0.6), c(18, 1, 0, 0.1, 'thud', 0.5), c(18, 2, 0, 0.3, 'riser', 0.18, 1.0), c(18, 2, 0.5, 0, 'chime_up', 0.3),
 *ball(19, 0, 0.5, 0.6), c(19, 0, 0, 2.4, 'slap', 0.5), c(19, 0, 0, 2.5, 'thud', 0.5), c(19, 1, 0.3, 0, 'pop', 0.35), c(19, 1, 0.6, 0, 'pop', 0.35), c(19, 2, 0, 0.15, 'slap', 0.45), c(19, 2, 0.35, 0, 'slap', 0.45), c(19, 2, 0.62, 0, 'impact_boom', 0.4, 1.3),
 *ball(20, 0, 0.85, 0.7), c(20, 0, 0, 1.9, 'cheer', 0.8), *[c(20, 1, 0, 0.3 + i * 1.4, 'bonk', 0.6) for i in range(3)], *[c(20, 1, 0, 0.5 + i * 1.4, 'cheer', 0.7) for i in range(3)], c(20, 1, 0.6, 0, 'slap', 0.4), c(20, 2, 0, 0.1, 'thud', 0.5), c(20, 2, 0.5, 0, 'pop', 0.35), c(20, 2, 0.7, 0, 'pop', 0.35), c(20, 2, 0.5, 0.1, 'cheer', 0.8),
 # 6 the spinner in a sweater
 *ball(21, 0, 0.65, 0.35, 'thud'), c(21, 1, 0, 0.3, 'pop', 0.3), c(21, 1, 0.4, 0, 'thud', 0.45), c(21, 2, 0, 0.2, 'pop', 0.3),
 c(22, 0, 0, 1.8, 'bonk', 0.6), c(22, 0, 0, 2.75, 'slap', 0.6), c(22, 0, 0, 2.8, 'thud', 0.7), c(22, 0, 0, 3.4, 'impact_boom', 0.4, 1.2), *ball(22, 1, 0.45, 0.6, 'thud'), c(22, 1, 0, 2.15, 'impact_boom', 0.4, 1.2), c(22, 2, 0, 0.3, 'bonk', 0.7), c(22, 2, 0, 0.5, 'cheer', 0.9), c(22, 2, 0.5, 0.6, 'slap', 0.6), c(22, 2, 0.5, 0.65, 'bonk', 0.5), c(22, 2, 0.5, 1.2, 'impact_boom', 0.45, 1.3),
 *[c(23, 0, f, 0, 'thud', 0.55) for f in (0.02, 0.35, 0.65)], c(23, 1, 0, 0.9, 'thud', 0.4), c(23, 1, 0.5, 0.9, 'thud', 0.4), c(23, 2, 0, 0.05, 'swoosh_news', 0.35, 0.8), c(23, 2, 0, 0.3, 'pop', 0.3), c(23, 2, 0.5, 0, 'pop', 0.3),
 # 7 the last over: a heartbeat under it, one clean sound per ball
 c(24, 0, 0, 0.05, 'thud', 0.6), c(24, 0, 0.45, 0, 'thud', 0.6), *ball(24, 1, 0.5, 0.35, 'thud'), c(24, 1, 0, 2.0, 'ding', 0.2, 660), c(24, 2, 0, 0.4, 'bonk', 0.7), c(24, 2, 0, 1.3, 'slap', 0.35), c(24, 2, 0, 1.4, 'cheer', 0.9), c(24, 2, 0, 2.0, 'chime_up', 0.35), c(24, 3, 0, 0.05, 'heartbeat', 0.6),
 c(25, 0, 0, 0.4, 'bonk', 0.6), c(25, 0, 0, 0.6, 'cheer', 0.9), c(25, 0, 0, 1.5, 'chime_up', 0.35), c(25, 1, 0, 0.1, 'impact_boom', 0.4, 1.4), c(25, 1, 0.45, 0, 'thud', 0.7), c(25, 2, 0, 0.1, 'heartbeat', 0.6), c(25, 2, 0.55, 0, 'heartbeat', 0.6),
 *ball(26, 0, 0.35, 0.35, 'thud'), c(26, 0, 0, 1.7, 'ding', 0.2, 660), c(26, 1, 0, 0.35, 'whoosh', 0.25, 0.4), c(26, 1, 0, 1.3, 'slap', 0.7), c(26, 1, 0, 1.6, 'cheer', 0.5), c(26, 2, 0, 0.05, 'heartbeat', 0.7), c(26, 2, 0, 2.0, 'impact_boom', 0.55, 2.0), c(26, 2, 0, 2.8, 'thud', 0.8),
 c(27, 0, 0, 0.05, 'thud', 0.6), c(27, 0, 0.45, 0, 'pop', 0.35), c(27, 0, 0.6, 0, 'ding', 0.25, 880), c(27, 0, 0.75, 0, 'thud', 0.8), c(27, 1, 0, 0.2, 'riser', 0.18, 1.3), c(27, 1, 0, 0.9, 'pop', 0.3), c(27, 1, 0, 1.6, 'chime_up', 0.35), c(27, 2, 0, 0.1, 'cheer', 1.0), c(27, 2, 0, 1.4, 'cheer', 0.8),
 # 8 the decision: quiet, a pop for each card
 c(28, 0, 0.4, 0, 'pop', 0.35), c(28, 1, 0, 0.15, 'pop', 0.3), c(28, 1, 0.55, 0, 'pop', 0.3), c(28, 2, 0.22, 0, 'swoosh_news', 0.3, 0.7),
 c(29, 0, 0.45, 0, 'pop', 0.3), c(29, 1, 0, 0.15, 'pop', 0.3), c(29, 1, 0.2, 0, 'slap', 0.3), c(29, 1, 0.55, 0, 'ding', 0.2, 523), c(29, 2, 0, 0.1, 'thud', 0.45), c(29, 2, 0.3, 0, 'thud', 0.45),
 c(30, 0, 0.3, 0, 'typewriter_key', 0.3), c(30, 0, 0.6, 0, 'typewriter_key', 0.3), c(30, 1, 0.35, 0, 'pop', 0.4), c(30, 2, 0, 0.3, 'pop', 0.3), c(30, 2, 0.4, 0, 'chime_up', 0.3),
 c(31, 0, 0, 0.3, 'chime_up', 0.35), c(31, 0, 0.55, 0, 'pop', 0.3), c(31, 0, 0.55, 0.1, 'cheer', 0.5), c(31, 1, 0, 0.15, 'thud', 0.5), c(31, 1, 0.55, 0, 'pop', 0.3), c(31, 2, 0, 0.15, 'pop', 0.3), c(31, 2, 0.5, 0, 'pop', 0.3),
 *[c(32, 0, 0, 0.5 + i * 0.45, 'pop', 0.3) for i in range(3)], c(32, 0, 0.6, 0, 'thud', 0.55), c(32, 1, 0, 0.25, 'swoosh_news', 0.3, 0.7), c(32, 2, 0, 0.25, 'swoosh_news', 0.3, 0.7),
 c(33, 0, 0, 0.3, 'ding', 0.18, 523),
 c(34, 0, 0, 0.2, 'riser', 0.18, 1.3), c(34, 0, 0.5, 0, 'thud', 0.5), c(34, 1, 0, 0.2, 'swoosh_news', 0.35, 0.8), c(34, 1, 0.45, 0, 'thud', 0.6), c(34, 1, 0.45, 0.2, 'cheer', 0.5),
 # close
 c(35, 0, 0, 0.05, 'chime_up', 0.35), c(35, 0, 0, 0.5, 'pop', 0.35), c(35, 1, 0, 0, 'swoosh_news', 0.3, 0.8), c(35, 2, 0, 0, 'pop', 0.4), c(35, 2, 0, 0.15, 'ding', 0.3, 1568),
]
