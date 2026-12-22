// World: x east, y up, z = -north, metres from City Hall. game.cineCam {p, t, snap} is the game's own film camera.
const cam = (clock, at, from, to, dur, extra = {}) => ({ nohud: true, dur,
  init: `(() => { game.clock = ${clock}; game.dayN = 0; game.teleport(${at[0]}, ${at[1]}); game.player.char && game.player.char.group && (game.player.char.group.visible = false); game.cineCam = { p: ${JSON.stringify(from[0])}, t: ${JSON.stringify(from[1])}, snap: true }; })()`,
  frame: `(t, u) => { const e = u * u * (3 - 2 * u) * 0.5 + u * 0.5, A = ${JSON.stringify(from)}, B = ${JSON.stringify(to)}, L = (a, b) => a.map((v, i) => v + (b[i] - v) * e); game.cineCam = { p: L(A[0], B[0]), t: L(A[1], B[1]), snap: true }; }`, ...extra });
const walk = (clock, x, y, h, dur, keys = 'KeyW', extra = {}) => ({ dur,
  init: `(() => { game.clock = ${clock}; game.dayN = 0; game.teleport(${x}, ${y}, ${h}); game.input.zoom = 1; })()`,
  ready: `(() => { for (const k of '${keys}'.split(',')) window.dispatchEvent(new KeyboardEvent('keydown', { code: k })); })()`, ...extra });
module.exports = {
  title: { dom: true, settle: 3, dur: 3, init: `(() => { document.querySelector('#intro-presents').hidden = true; document.querySelector('#intro-title').hidden = false; })()` },
  who: { dom: true, settle: 3, dur: 3, init: `(() => { for (const s of document.querySelectorAll('.intro-screen')) s.hidden = true; document.querySelector('#intro-who').hidden = false; const c = document.querySelectorAll('.chars > *'); if (c[0]) c[0].click(); })()` },
  lang: { dom: true, settle: 3, dur: 3, init: `(() => { for (const s of document.querySelectorAll('.intro-screen')) s.hidden = true; document.querySelector('#intro-lang').hidden = false; })()` },
  skyline: cam(18.6, [-420, 500], [[-1150, 60, -1150], [-350, 90, 0]], [[-820, 170, -1050], [-330, 90, 40]], 5),
  night: cam(21.5, [-300, 200], [[-1000, 210, 760], [-280, 110, 0]], [[-560, 240, 900], [-260, 110, 0]], 5),
  bow: cam(16.5, [-267, 282], [[-420, 12, -470], [-260, 60, -250]], [[-400, 90, -520], [-262, 130, -250]], 4),
  tower: cam(20.2, [-352, -112], [[-560, 60, 330], [-352, 120, 112]], [[-480, 170, 330], [-352, 150, 112]], 4),
  peace: cam(13, [-1463, 962], [[-1580, 7, -905], [-1440, 9, -985]], [[-1545, 16, -900], [-1430, 8, -1000]], 4),
  cityhall: cam(10.5, [104, 30], [[30, 6, 70], [110, 18, -16]], [[60, 22, 95], [112, 22, -16]], 4),
  sadd: cam(20.6, [420, -760], [[760, 60, 1150], [410, 22, 880]], [[640, 90, 1210], [410, 20, 870]], 4),
  stampede: cam(20.3, [470, -600], [[380, 14, 700], [500, 20, 590]], [[440, 40, 720], [500, 18, 590]], 4),
  ctrain: cam(12, [-620, 96], [[-700, 5, -88], [-600, 6, -100]], [[-690, 9, -86], [-580, 6, -100]], 5),
  walkpeace: walk(12.5, -1430, 905, 0, 4),
  walksteph: walk(14, -560, -28, -1.57, 4),
  drive: walk(17.4, -1150, 20, 1.57, 5, 'KeyW', { init: `(() => { game.clock = 17.4; game.dayN = 0; game.teleport(-1150, 20, 1.57); })()`,
    ready: `(() => { const c = game.traffic.nearestCar(game.player.x, game.player.y, 400); if (c) { game.traffic.take(c); game.player.enter(c); game.camSnap(); document.querySelector('#speed').hidden = false; } window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyW' })); })()` }),
  heli: walk(18.3, -700, 700, 2.4, 6, 'KeyW', { init: `(() => { game.clock = 18.3; game.dayN = 0; game.teleport(-1500, 1150, 2.2); })()`,
    ready: `(() => { const h = game.heli; h.x = game.player.x; h.y = game.player.y; h.h = 2.2; h.alt = 1090 > 0 ? game.groundAt(h.x, h.y) + 120 : 0; h.rot = 1; game.player.enterHeli(h); game.camSnap(); document.querySelector('#speed').hidden = false; window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyW' })); })()` }),
  r311: walk(15, 640, 60, 1.2, 4, 'KeyW'),
  mission: { start: 'story', dur: 4, init: `(() => { game.clock = 11; game.dayN = 0; })()`, settle: 30 },
};
