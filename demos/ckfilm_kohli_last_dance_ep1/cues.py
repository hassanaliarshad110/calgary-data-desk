"""Sound cues for the film: (shot, caption segment, fraction of that segment, seconds added, sound, gain, *args).
sound = a function name in render/audio.py, or 'cheer'. Gains are before the channel's sfx_scale (0.35).
EXTRA = seconds a shot is held after its voice; SUSPENSE = shot spans that get the suspense bed;
CROWD = spans with the crowd bed (match scenes only); SOFT = spans where the music bed is halved (the night and the mourning);
QUIET = shots with no transition whoosh and no caption pops. This is a quiet film: the night chapters carry almost no effects."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
def c(shot, seg, frac, off, name, g, *arg): return (f's{shot:02d}', seg, frac, off, name, g) + arg
EXTRA = {0: 0.5, 12: 0.7, 19: 0.5, 30: 0.6, 41: 0.5}
SUSPENSE = [('s28', 's29')]
CROWD = [('s09', 's10'), ('s16', 's18'), ('s21', 's21'), ('s23', 's30'), ('s32', 's34'), ('s36', 's39')]
SOFT = [('s00', 's00'), ('c3', 's15'), ('s19', 's22'), ('s40', 's40')]
QUIET = ['s11', 's12', 's13', 's14', 's15', 's19', 's20', 's22', 's40']
try: _D17 = {s['id']: s for s in json.load(open(f'{HERE}/timeline.json'))['shots']}['s17']['dur']
except Exception: _D17 = 17.0
CUES = [
 # cold open: one low note, a soft bell for the hour
 c(0, 0, 0, 0.05, 'impact_boom', 0.3, 1.8), c(0, 0, 0.5, 0, 'ding', 0.2, 523),
 c(1, 2, 0, 0, 'swoosh_news', 0.35, 0.9), c(1, 2, 0, 0.3, 'thud', 0.4), c(1, 3, 0, 0, 'chime_up', 0.35),
 c(2, 0, 0.4, 0, 'pop', 0.35), *[c(2, 1, 0, 0.3 + i * 0.3, 'ticker_blip', 0.16) for i in range(11)], c(2, 2, 0, 0.15, 'pop', 0.35),
 # 1 a nine-year-old boy
 c(3, 0, 0, 0.15, 'pop', 0.35), c(3, 0, 0.5, 0, 'pop', 0.35), c(4, 0, 0, 0.1, 'chime_up', 0.3), c(4, 0, 0.45, 0, 'pop', 0.3), c(4, 2, 0, 0.1, 'ding', 0.25, 1568), c(4, 2, 0, 0.5, 'ding', 0.25, 1568),
 *[c(5, 0, 0, 0.3 + i * 2.4, 'whoosh', 0.3, 0.9) for i in range(3)], c(5, 1, 0, 0.2, 'pop', 0.35),
 c(6, 0, 0, 0.1, 'pop', 0.3), *[c(6, 0, 0, 0.5 + i * 0.22, 'typewriter_key', 0.25) for i in range(6)], c(6, 2, 0, 0.2, 'thud', 0.4),
 c(7, 1, 0, 0.2, 'pop', 0.3), c(8, 0, 0.5, 0, 'thud', 0.4), c(8, 1, 0, 0.1, 'thud', 0.45), c(8, 1, 0.45, 0, 'swoosh_news', 0.3, 0.7),
 # 2 the Kotla
 c(9, 0, 0, 0.2, 'thud', 0.4), c(9, 1, 0, 0.2, 'impact_boom', 0.35, 1.3), c(10, 0, 0, 0.15, 'thud', 0.55), c(10, 0, 0, 0.17, 'bonk', 0.3), c(10, 1, 0, 0.2, 'pop', 0.3), c(10, 1, 0.45, 0, 'pop', 0.3), c(10, 2, 0, 0.1, 'ding', 0.25, 880), c(10, 3, 0, 1.1, 'thud', 0.5),
 # 3 and 4: the night and the morning: almost nothing
 c(15, 1, 0.45, 0, 'thud', 0.4),
 # 5 the innings
 c(16, 0, 0, 0.2, 'pop', 0.3), c(16, 2, 0, 0.2, 'pop', 0.35),
 *[c(17, 0, 0, 0.2 + i * (_D17 - 3.2) / 16, 'bonk', 0.3) for i in range(16)], c(17, 2, 0, 0.15, 'chime_up', 0.3),
 c(18, 0, 0, 0.1, 'thud', 0.4), c(18, 1, 0, 1.3, 'whoosh', 0.3, 0.4), c(18, 1, 0, 1.9, 'pop', 0.3), c(18, 1, 0, 2.15, 'slap', 0.4), c(18, 1, 0, 3.0, 'thud', 0.5),
 c(21, 0, 0, 0.1, 'pop', 0.3), c(21, 1, 0, 1.3, 'chime_up', 0.3),
 # 6 Malaysia 2008
 c(23, 0, 0, 0.1, 'swoosh_news', 0.35, 0.9), c(23, 0, 0.4, 0, 'thud', 0.45), c(23, 1, 0, 0.15, 'chime_up', 0.3), *[c(23, 2, i / 3.4, 0.1, 'pop', 0.3) for i in range(3)],
 c(24, 0, 0, 0.25, 'ding', 0.3, 1319), c(24, 0, 0.5, 0, 'ding', 0.3, 1568), *[c(24, 1, 0, 0.3 + i * 1.7, 'bonk', 0.5) for i in range(3)], *[c(24, 1, 0, 0.5 + i * 1.7, 'cheer', 0.5) for i in range(3)], c(24, 2, 0, 0.1, 'cheer', 0.7), c(24, 2, 0.5, 0, 'chime_up', 0.3),
 c(25, 0, 0, 0.25, 'ding', 0.3, 1568), c(25, 1, 0, 0.1, 'swoosh_news', 0.35, 0.8), c(25, 1, 0, 0.3, 'thud', 0.45), *[c(25, 2, i / 3.6, 0.15, 'pop', 0.3) for i in range(3)],
 c(26, 0, 0, 1.3, 'whoosh', 0.3, 0.4), c(26, 0, 0, 2.05, 'slap', 0.45), c(26, 0, 0, 2.2, 'bonk', 0.4), c(26, 0, 0, 2.4, 'cheer', 0.6), c(26, 1, 0, 0.2, 'thunder', 0.3, 3.0), c(26, 1, 0, 0.3, 'amb_rain', 0.45, 5), c(26, 2, 0.5, 0, 'chime_up', 0.3), c(26, 2, 0.5, 0.1, 'cheer', 0.6),
 c(27, 0, 0, 0.15, 'thud', 0.45), c(27, 1, 0, 0.1, 'whoosh', 0.3, 0.5), c(27, 1, 0, 1.6, 'ding', 0.3, 2093), c(27, 2, 0, 0.15, 'impact_boom', 0.35, 1.3),
 c(28, 0, 0, 0.1, 'thud', 0.5), c(28, 1, 0, 0.15, 'thud', 0.5), c(28, 1, 0.4, 0, 'thunder', 0.35, 3.0), c(28, 1, 0.4, 0.2, 'amb_rain', 0.45, 6), c(28, 2, 0.5, 0, 'impact_boom', 0.35, 1.3),
 c(29, 0, 0.3, 0, 'thud', 0.5), c(29, 1, 0, 1.05, 'whoosh', 0.3, 0.4), c(29, 1, 0, 1.5, 'bonk', 0.55), c(29, 1, 0, 2.0, 'ding', 0.25, 1319), c(29, 2, 0, 0.2, 'thud', 0.55), c(29, 2, 0, 0.5, 'bonk', 0.35), c(29, 2, 0, 0.9, 'bonk', 0.35),
 c(30, 0, 0, 0.15, 'impact_boom', 0.4, 1.4), c(30, 0, 0.45, 0, 'cheer', 0.8), c(30, 0, 0.45, 0.05, 'chime_up', 0.35), *[c(30, 1, 0, 0.4 + i * 0.3, 'pop', 0.3) for i in range(4)], c(30, 2, 0, 0.2, 'ding', 0.3, 1047), c(30, 2, 0.5, 0, 'ding', 0.3, 1568), c(30, 3, 0, 0.1, 'cheer', 0.9), c(30, 3, 0, 1.6, 'cheer', 0.7), c(30, 3, 0, 0.2, 'chime_up', 0.35),
 # 7 the India cap
 c(31, 0, 0, 0.1, 'pop', 0.3), c(31, 0, 0, 0.4, 'pop', 0.3), c(31, 1, 0, 0.5, 'ding', 0.25, 1047), c(31, 2, 0, 0.3, 'chime_up', 0.35),
 c(32, 0, 0, 0.15, 'thud', 0.4), c(32, 0, 0.45, 0, 'bonk', 0.3), c(32, 0, 0.45, 0.4, 'bonk', 0.3), c(32, 1, 0, 1.9, 'chime_up', 0.35), c(32, 2, 0, 0.2, 'cheer', 0.5),
 c(33, 0, 0, 1.4, 'whoosh', 0.3, 0.4), c(33, 0, 0, 1.9, 'thud', 0.55), c(33, 0, 0, 2.9, 'bonk', 0.35), c(33, 1, 0, 0.1, 'pop', 0.3), c(33, 1, 0.5, 0, 'thud', 0.45),
 c(34, 0, 0, 0.1, 'cheer', 0.6), c(34, 0, 0, 0.15, 'chime_up', 0.3), c(34, 1, 0, 0.1, 'swoosh_news', 0.35, 0.8), c(34, 1, 0, 0.6, 'thud', 0.4),
 *[c(35, 0, 0, 0.3 + i * 0.12, 'ticker_blip', 0.16) for i in range(9)], c(35, 0, 0.72, 0, 'chime_up', 0.3),
 # 8 the first hundred
 c(36, 0, 0, 0.15, 'thud', 0.45), c(36, 0, 0, 0.3, 'cheer', 0.4), c(36, 1, 0, 0.15, 'bonk', 0.3), c(36, 1, 0.45, 0, 'ding', 0.3, 1319), c(36, 2, 0, 0.15, 'impact_boom', 0.35, 1.3),
 c(37, 0, 0, 0.1, 'thud', 0.5), c(37, 0, 0.32, 0, 'bonk', 0.4), c(37, 0, 0.5, 0, 'bonk', 0.4), c(37, 0, 0.7, 0, 'impact_boom', 0.35, 1.2), c(37, 1, 0, 0.15, 'pop', 0.3), c(37, 1, 0.5, 0, 'pop', 0.3),
 c(38, 0, 0, 0.15, 'chime_up', 0.3), *[c(38, 1, 0, 0.3 + i * 1.7, 'bonk', 0.5) for i in range(3)], *[c(38, 1, 0, 0.5 + i * 1.7, 'cheer', 0.5) for i in range(3)], c(38, 2, 0, 0.05, 'cheer', 1.0), c(38, 2, 0, 0.1, 'chime_up', 0.4), c(38, 2, 0, 1.4, 'cheer', 0.7), c(38, 3, 0, 0.1, 'pop', 0.3), c(38, 3, 0.55, 0, 'chime_up', 0.3),
 c(39, 0, 0, 0.15, 'pop', 0.3), c(39, 0, 0.45, 1.2, 'chime_up', 0.35), c(39, 0, 0.45, 1.3, 'cheer', 0.5),
 # close
 c(41, 0, 0, 0.15, 'impact_boom', 0.3, 1.6), c(41, 1, 0, 0.45, 'chime_up', 0.3), c(41, 2, 0, 0.1, 'riser', 0.2, 1.4), c(41, 2, 0, 0.2, 'thud', 0.4), c(41, 2, 0.7, 0, 'impact_boom', 0.3, 1.4),
 c(42, 0, 0, 0.05, 'chime_up', 0.35), c(42, 0, 0, 0.5, 'pop', 0.35), c(42, 1, 0, 0, 'swoosh_news', 0.3, 0.8), c(42, 2, 0, 0, 'pop', 0.4), c(42, 2, 0, 0.15, 'ding', 0.3, 1568),
]
