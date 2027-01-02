"""Sound cues for the film: (shot, caption segment, fraction of that segment, seconds added, sound, gain, *args).
sound = a function name in render/audio.py, or 'cheer'. Gains are before the channel's sfx_scale (0.35).
EXTRA = seconds a shot is held after its voice; SUSPENSE = shot spans that get the suspense bed (the incident);
CROWD = spans with the crowd bed (match scenes only); SOFT = spans where the music bed is halved (the press conferences);
QUIET = shots with no transition whoosh and no caption pops."""
def c(shot, seg, frac, off, name, g, *arg): return (f's{shot:02d}', seg, frac, off, name, g) + arg
EXTRA = {1: 0.4, 20: 1.2, 22: 0.4, 33: 0.5}
SUSPENSE = [('s05', 's08')]
CROWD = [('s04', 's07'), ('s12', 's12'), ('s27', 's29')]
SOFT = [('s18', 's22')]
QUIET = ['s20']
def rows(shot, seg, n, t0=0.55, step=0.7, name='typewriter_key', g=0.3): return [c(shot, seg, 0, t0 + i * step, name, g) for i in range(n)]
CUES = [
 # cold open
 c(0, 0, 0, 0.05, 'impact_boom', 0.35, 1.8), c(0, 0, 0.2, 0, 'camera_shutter', 0.35), c(0, 0, 0.62, 0, 'thud', 0.45), c(0, 0, 0.8, 0, 'camera_shutter', 0.3), c(0, 1, 0, 0.15, 'thud', 0.45), c(0, 1, 0.5, 0, 'thud', 0.45), c(0, 2, 0.3, 0, 'camera_shutter', 0.3),
 c(1, 0, 0.24, 0, 'pop', 0.3), c(1, 0, 0.38, 0, 'pop', 0.3), c(1, 0, 0.7, 0, 'ding', 0.25, 1319), c(1, 1, 0, 0.15, 'pop', 0.3), c(1, 1, 0.22, 0, 'pop', 0.3), c(1, 1, 0.45, 0, 'thud', 0.5), c(1, 1, 0.72, 0, 'pop', 0.3), c(1, 2, 0, 0, 'swoosh_news', 0.4, 0.9), c(1, 2, 0, 0.3, 'thud', 0.5), c(1, 2, 0.5, 0, 'chime_up', 0.35),
 c(2, 0, 0, 0.2, 'pop', 0.3), c(2, 0, 0.55, 0, 'pop', 0.3), c(2, 1, 0, 0.5, 'slap', 0.35), c(2, 1, 0.42, 0, 'thud', 0.4), c(2, 2, 0.45, 0, 'whoosh', 0.25, 0.6),
 # 1 a heated series
 *[c(3, 0, 0.4, i * 0.28, 'pop', 0.3) for i in range(4)], *rows(3, 1, 2, 0.6, 0.5), c(3, 1, 0.68, 0, 'thud', 0.5),
 c(4, 0, 0, 0.15, 'thud', 0.45), c(4, 0, 0.5, 0, 'pop', 0.3), c(4, 0, 0.72, 0, 'pop', 0.3), c(4, 1, 0, 0.2, 'riser', 0.18, 1.0), c(4, 1, 0, 1.3, 'thud', 0.5), c(4, 2, 0, 0.2, 'pop', 0.3),
 # 2 the yellow object
 c(5, 0, 0, 0.15, 'thud', 0.45), c(5, 0, 0.45, 0, 'pop', 0.3), c(5, 0, 0.7, 0, 'pop', 0.3), c(5, 1, 0, 0.2, 'pop', 0.3), c(5, 2, 0, 0.5, 'camera_shutter', 0.4), c(5, 2, 0.45, 0, 'ding', 0.25, 880),
 c(6, 0, 0, 0.15, 'swoosh_news', 0.3, 0.8), c(6, 1, 0, 0.3, 'ticker_blip', 0.3), c(6, 1, 0, 0.8, 'ticker_blip', 0.3), c(6, 1, 0, 1.3, 'ticker_blip', 0.3), c(6, 2, 0, 1.0, 'whoosh', 0.25, 0.5), c(6, 2, 0, 2.5, 'thud', 0.5),
 c(7, 0, 0, 0.3, 'pop', 0.3), c(7, 0, 0, 0.7, 'pop', 0.3), c(7, 1, 0, 0.15, 'pop', 0.3), c(7, 1, 0.35, 0, 'thud', 0.4), *rows(7, 2, 3, 0.55, 0.9),
 c(8, 0, 0, 0.3, 'thud', 0.4), c(8, 0, 0.55, 0, 'pop', 0.3), c(8, 1, 0, 0.4, 'camera_shutter', 0.35), c(8, 1, 0, 1.4, 'camera_shutter', 0.35), c(8, 1, 0, 2.2, 'camera_shutter', 0.3),
 # 3 the admission
 c(9, 0, 0, 0.2, 'pop', 0.3), c(9, 0, 0.5, 0, 'camera_shutter', 0.3), c(9, 1, 0, 0.15, 'thud', 0.5), c(9, 1, 0.5, 0, 'pop', 0.3),
 c(10, 0, 0, 0.2, 'pop', 0.3), c(10, 0, 0.5, 0, 'camera_shutter', 0.3), c(10, 1, 0, 0.2, 'pop', 0.3), c(10, 1, 0.6, 0, 'pop', 0.3), c(10, 2, 0, 0.1, 'thud', 0.45), c(10, 2, 0.4, 0, 'pop', 0.35),
 c(11, 0, 0, 0.1, 'swoosh_news', 0.35, 0.8), c(11, 0, 0.6, 0, 'pop', 0.3), *rows(11, 1, 4, 0.55, 0.7),
 c(12, 0, 0, 0.2, 'thud', 0.45), c(12, 1, 0, 1.3, 'bonk', 0.45), c(12, 1, 0, 2.7, 'thud', 0.6), c(12, 1, 0.58, 0, 'impact_boom', 0.35, 1.2),
 # 4 investigation and punishment
 c(13, 0, 0, 0.2, 'thud', 0.45), c(13, 0, 0.5, 0, 'pop', 0.3), c(13, 1, 0, 0.2, 'pop', 0.3), *[c(13, 1, 0.5, i * 0.4, 'pop', 0.3) for i in range(3)], c(13, 2, 0, 0.15, 'impact_boom', 0.4, 1.3), c(13, 2, 0.55, 0, 'whoosh', 0.25, 0.8),
 c(14, 0, 0.15, 0, 'ticker_blip', 0.3), c(14, 0, 0.36, 0, 'pop', 0.35), c(14, 0, 0.75, 0, 'pop', 0.3),
 c(15, 0, 0, 0.15, 'thud', 0.45), *[c(15, 0, f, 0, 'riser', 0.16, 0.8) for f in (0.22, 0.45, 0.7)], *[c(15, 0, f, 0.8, 'thud', 0.45) for f in (0.22, 0.45, 0.7)], c(15, 1, 0, 0.5, 'slap', 0.3), c(15, 1, 0.2, 0.35, 'slap', 0.3), c(15, 1, 0.38, 0.35, 'ding', 0.22, 1319), c(15, 1, 0.6, 0, 'pop', 0.3), c(15, 2, 0, 0.3, 'thud', 0.6),
 *[x for k in range(3) for x in [c(16, k, 0, 0.15, 'swoosh_news', 0.25, 0.6)] + rows(16, k, 3, 0.45, 0.9)],
 c(17, 0, 0, 0.5, 'slap', 0.35), c(17, 0, 0, 1.0, 'whoosh', 0.3, 0.6), c(17, 0, 0, 1.5, 'thud', 0.6), c(17, 1, 0, 0.15, 'swoosh_news', 0.25, 0.6), c(17, 1, 0.5, 0, 'pop', 0.3), c(17, 1, 0.5, 0.8, 'slap', 0.3), c(17, 2, 0, 0.1, 'thud', 0.4), c(17, 2, 0.35, 0, 'slap', 0.35),
 # 5 tears (quiet)
 c(18, 0, 0, 0.15, 'thud', 0.4), c(18, 0, 0.3, 0, 'pop', 0.3), c(18, 0, 0.55, 0, 'pop', 0.3), c(18, 1, 0, 0.2, 'camera_shutter', 0.3),
 c(19, 0, 0, 0.3, 'camera_shutter', 0.3), c(19, 0, 0.4, 0, 'camera_shutter', 0.3), c(19, 1, 0, 0.2, 'pop', 0.25), c(19, 2, 0, 0.2, 'pop', 0.25),
 c(20, 1, 0, 0.3, 'heartbeat', 0.35),
 c(21, 0, 0.5, 0, 'pop', 0.25), c(21, 1, 0, 0.2, 'pop', 0.25),
 c(22, 0, 0, 0.15, 'thud', 0.4), c(22, 0, 0.3, 0, 'camera_shutter', 0.3), c(22, 1, 0, 0.2, 'pop', 0.25),
 # 6 the fallout
 c(23, 0, 0, 0.15, 'thud', 0.45), c(23, 1, 0, 0.15, 'riser', 0.2, 1.1), c(23, 1, 0, 1.3, 'impact_boom', 0.45, 1.4), *rows(23, 2, 4, 0.55, 0.5), c(23, 2, 0, 2.2, 'thud', 0.5),
 c(24, 0, 0, 0.1, 'thud', 0.4), *[c(24, 0, 0.45, i * 0.2, 'slap', 0.3) for i in range(3)], c(24, 1, 0, 0.2, 'pop', 0.3),
 c(25, 0, 0, 0.15, 'thud', 0.4), c(25, 0, 0.5, 0, 'whoosh', 0.3, 0.6), c(25, 0, 0.5, 0.7, 'thud', 0.6), c(25, 1, 0, 0.2, 'impact_boom', 0.35, 1.2), c(25, 1, 0.4, 0, 'pop', 0.35),
 # 7 the comeback
 c(26, 0, 0, 0.5, 'riser', 0.16, 2.0), c(26, 0, 0.48, 0, 'ding', 0.22, 1047), c(26, 0, 0.65, 0, 'ding', 0.25, 1319),
 c(27, 0, 0, 0.15, 'thud', 0.4), c(27, 0, 0.5, 0, 'pop', 0.3), c(27, 0, 0.5, 0.5, 'pop', 0.3), c(27, 1, 0.5, 0, 'chime_up', 0.3), *[c(27, 1, 0.5, 0.2 + i * 0.33, 'slap', 0.25) for i in range(5)], c(27, 2, 0, 0.2, 'pop', 0.3), c(27, 2, 0.6, 0, 'chime_up', 0.3),
 c(28, 0, 0, 0.15, 'thud', 0.4), c(28, 1, 0, 0.3, 'pop', 0.3), c(28, 1, 0.52, 0, 'pop', 0.3), c(28, 2, 0, 0.15, 'impact_boom', 0.4, 1.3),
 c(29, 0, 0, 1.25, 'bonk', 0.5), c(29, 0, 0, 3.25, 'bonk', 0.5), c(29, 0, 0, 3.3, 'cheer', 0.6), c(29, 0, 0.72, 0, 'chime_up', 0.3), c(29, 1, 0, 0.15, 'thud', 0.5), c(29, 1, 0, 0.6, 'thud', 0.5), c(29, 1, 0.7, 0, 'cheer', 0.6), c(29, 2, 0, 0.2, 'cheer', 0.7), c(29, 2, 0.35, 0, 'ding', 0.25, 1319),
 c(30, 0, 0, 0.2, 'riser', 0.18, 1.2), c(30, 0, 0, 1.4, 'thud', 0.55), c(30, 0, 0.5, 0, 'pop', 0.3), c(30, 1, 0, 0.15, 'chime_up', 0.3), c(30, 1, 0.5, 0, 'pop', 0.3),
 # 8 today
 c(31, 0, 0, 0.3, 'pop', 0.3), c(31, 0, 0.6, 0, 'ding', 0.22, 1319), c(31, 1, 0, 0.15, 'thud', 0.5), c(31, 1, 0.45, 0, 'pop', 0.3), c(31, 2, 0, 0.15, 'swoosh_news', 0.25, 0.6), c(31, 2, 0.55, 0, 'thud', 0.7),
 c(32, 0, 0, 0.15, 'thud', 0.4), c(32, 0, 0.68, 0, 'pop', 0.35), c(32, 1, 0, 0.1, 'swoosh_news', 0.35, 0.8), *rows(32, 2, 3, 0.55, 0.8),
 *[c(33, 0, 0.16 + i * 0.2, 0, 'pop', 0.3) for i in range(4)], c(33, 1, 0, 0.25, 'thud', 0.5), c(33, 1, 0.55, 0, 'impact_boom', 0.35, 1.2), c(33, 1, 0.75, 0, 'pop', 0.3),
 c(34, 0, 0, 0.05, 'swoosh_news', 0.4, 0.9), c(34, 0, 0, 0.5, 'thud', 0.5), c(34, 1, 0, 0, 'chime_up', 0.35),
]
