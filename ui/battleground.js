/* Calgary Insight: Election Battleground, inside the Election Data Centre. Every electoral division on Alberta's three
   maps (the map in force, the independent commission's 89-seat map and the adopted 91-seat map) with the 2023 votes,
   the party that led, the lead, the swing that would change hands, population, and young adults where the Census allows;
   and seat strategy from the election analyst (passcode), the same for any candidate or party.
   Data: data/election_battleground.json (built from the published electoral map study), served as battleground.json. */
'use strict';
let BG = null, bgMap = 'adopted', bgRegion = 'Calgary', bgSort = 'close', bgSeat = '', bgBusy = false, bgThread = [];
const bgP = (v, d = 1) => isNum(v) ? fmt(v, d) : '–';
const bgCol = p => (typeof elColor === 'function' ? elColor(p) : (p === 'UCP' ? '#2563EB' : '#EA580C'));

async function bgLoad() {
  if (BG) return BG;
  for (const u of ['battleground.json', '../data/election_battleground.json']) {
    try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) { BG = await r.json(); return BG; } } catch (e) { /* next */ }
  }
  throw new Error('The Election Battleground could not be read.');
}

// young adults (18 to 24) in a Calgary division on the map in force: each community's 2021 Census age mix scaled to
// today's residents (Know your constituency); two-fifths of the 15-19 band plus the 20-24 band
function bgYouthOld(name) {
  if (typeof ecCityView === 'function' && !ecCityView()) return null;   // never read a ward's view as the city's
  const A = (typeof ecAreas === 'function' ? ecAreas() : {}).provincial || {};
  const a = A[name] || A[Object.keys(A).find(k => k.replace(/–/g, '-').toLowerCase() === name.toLowerCase()) || ''];
  const w = a && a.who;
  if (!w || !w.men || !w.women) return null;
  const band = i => (w.men[i] || 0) + (w.women[i] || 0);
  const tot = w.men.reduce((x, y) => x + (y || 0), 0) + w.women.reduce((x, y) => x + (y || 0), 0);
  if (!tot) return null;
  const n = 0.4 * band(3) + band(4);
  return { n, share: n / tot, residents: a.residents };
}
function bgYouth(r) {
  if (r.region !== 'Calgary') return null;
  if (bgMap === 'old') { const y = bgYouthOld(r.name); return y ? { n: y.n, share: y.share, est: 'Census by community' } : null; }
  if (!r.predecessor || !isNum(r.population)) return null;
  const y = bgYouthOld(r.predecessor);
  return y ? { n: y.share * r.population, share: y.share, est: `share of ${r.predecessor} today, applied to this division` } : null;
}

function bgRows() {
  const M = BG.maps[bgMap];
  let rows = (M.rows || []).slice();
  if (bgRegion !== 'All') rows = rows.filter(r => r.region === bgRegion);
  const y = r => { const v = bgYouth(r); return v ? v.n : -1; };
  rows.sort(bgSort === 'name' ? (a, b) => a.name.localeCompare(b.name) : bgSort === 'youth' ? (a, b) => y(b) - y(a) : (a, b) => a.lead_pts - b.lead_pts);
  return rows;
}

function bgHero() {
  const M = BG.maps[bgMap], s = M.seats_2023 || {};
  const chips = ['old', 'commission', 'adopted'].map(k => { const m = BG.maps[k];
    return `<button type="button" class="bg-map${k === bgMap ? ' is-on' : ''}" data-bgmap="${k}" aria-pressed="${k === bgMap}"><span>${esc(m.label)}</span><b>${bgP(m.ndp_majority_swing_pts, 2)}<small> pts</small></b><i>swing for a change of government</i></button>`; }).join('');
  return `<section class="el-cr span-12"><div class="el-cr-top"><div><div class="el-cr-kicker">Election Battleground · Alberta 2027</div><h2 class="el-cr-title">The 2023 votes on three maps</h2>
      <div class="el-cr-sub">Every electoral division with its votes, the party that led, and the swing that would change hands. ${esc(M.basis)}.</div></div></div>
    <div class="bg-maps">${chips}</div>
    <div class="el-cr-kpis">
      <div class="el-kpi"><div class="el-kpi-l">Seats on 2023 votes</div><div class="el-kpi-n"><i class="ea-dot" style="background:${bgCol('UCP')}"></i>UCP ${s.UCP} · <i class="ea-dot" style="background:${bgCol('NDP')}"></i>NDP ${s.NDP}</div><div class="el-hero-sub">${M.seats} seats; ${M.majority} for a majority${bgMap === 'old' ? '; 2023 general election, by-elections since not included' : ''}</div></div>
      <div class="el-kpi"><div class="el-kpi-l">Swing for a change of government</div><div class="el-kpi-n">${bgP(M.ndp_majority_swing_pts, 2)}<small> pts</small></div><div class="el-hero-sub">the NDP is ${M.ndp_seats_short} seats short; the deciding seat: ${esc(M.ndp_majority_seat || '')}</div></div>
      <div class="el-kpi"><div class="el-kpi-l">Seats within 2 points</div><div class="el-kpi-n">${M.under_2_pts}</div><div class="el-hero-sub">${M.calgary_under_2_pts} of them in Calgary</div></div>
      <div class="el-kpi"><div class="el-kpi-l">Seats within 5 points</div><div class="el-kpi-n">${M.under_5_pts}</div><div class="el-hero-sub">of ${M.seats}</div></div>
    </div></section>`;
}

function bgTable() {
  const rows = bgRows(), M = BG.maps[bgMap], newMap = bgMap !== 'old';
  const regions = ['Calgary', 'Edmonton', 'Rest of Alberta', 'All'];
  const ctl = `<div class="bg-ctl"><div class="seg small" role="radiogroup" aria-label="Area">${regions.map(r => `<button type="button" role="radio" aria-checked="${r === bgRegion}" data-bgreg="${esc(r)}">${esc(r === 'All' ? 'All of Alberta' : r)}</button>`).join('')}</div>
    <div class="seg small" role="radiogroup" aria-label="Order">${[['close', 'Closest first'], ['name', 'By name'], ['youth', 'Most young adults']].map(([k, t]) => `<button type="button" role="radio" aria-checked="${k === bgSort}" data-bgsort="${k}">${t}</button>`).join('')}</div></div>`;
  const body = rows.map(r => { const y = bgYouth(r), lc = bgCol(r.leader);
    return `<tr${r.name === bgSeat ? ' class="is-on"' : ''}><th scope="row"><button type="button" class="link-btn" data-bgseat="${esc(r.name)}">${esc(r.name)}</button></th>
      <td class="num">${fmt(r.ucp)}</td><td class="num">${fmt(r.ndp)}</td><td class="num">${fmt(r.other)}</td><td class="num">${fmt(r.total)}</td>
      <td><i class="ea-dot" style="background:${lc}"></i>${esc(r.leader)}</td><td class="num">${fmt(r.lead_votes)}</td><td class="num">${bgP(r.lead_pts, 2)}</td><td class="num"><b>${bgP(r.swing_pts, 2)}</b></td>
      <td class="num">${isNum(r.population) ? fmt(r.population) : (bgMap === 'old' && r.region === 'Calgary' && bgYouthOld(r.name) ? fmt(bgYouthOld(r.name).residents) + '*' : '–')}</td>
      <td class="num">${y ? `${fmt(Math.round(y.n / 10) * 10)} <small>(${fmt(y.share * 100, 1)}%)</small>` : '–'}</td></tr>`; }).join('');
  return `<section class="card span-12"><div class="card-head"><div><h2>${esc(M.label)}: every division</h2><p class="card-sub">${newMap ? 'The 2023 votes placed in this map’s lines (unofficial estimate)' : 'The official 2023 result'}; swing to change hands = half the lead, in points of all votes cast. Choose a division for its strategy brief.</p></div></div>
    ${ctl}<div class="table-wrap"><table class="data bg-table"><caption class="sr-only">${esc(M.label)}: every electoral division with the 2023 votes, the lead and the swing to change hands</caption><thead><tr><th scope="col">Electoral division</th><th class="num" scope="col">UCP</th><th class="num" scope="col">NDP</th><th class="num" scope="col">Other</th><th class="num" scope="col">Total</th>
      <th scope="col">${newMap ? 'Led (2023 votes)' : 'Won 2023'}</th><th class="num" scope="col">Lead (votes)</th><th class="num" scope="col">Lead (pts)</th><th class="num" scope="col">Swing to change hands</th><th class="num" scope="col">Population</th><th class="num" scope="col">Aged 18 to 24 (estimate)</th></tr></thead>
      <tbody>${body}</tbody></table></div>
    <p class="card-note">Population: ${newMap ? 'mid-2024 estimate from the commission’s or the panel’s report' : 'residents today in Calgary divisions (*), counted as chosen in Settings; not yet available outside Calgary'}. ${esc(BG.method.youth)} ${bgMap === 'old' ? 'By-elections since 2023 (Calgary-Shaw changed hands in September 2026) are not included: this is the 2023 general election.' : ''}</p></section>`;
}

function bgLocked() { return !!(window.CDD_AI && window.CDD_AI.unlocked && !window.CDD_AI.unlocked('ea')); }
function bgStrategy() {
  const M = BG.maps[bgMap], r = (M.rows || []).find(x => x.name === bgSeat);
  const others = r ? ['old', 'commission', 'adopted'].filter(k => k !== bgMap).map(k => { const x = (BG.maps[k].rows || []).find(y => y.name === r.name || y.predecessor === r.name || r.predecessor === y.name); return x ? `${BG.maps[k].label}: ${x.name}, ${x.leader} by ${bgP(x.lead_pts, 2)} pts` : ''; }).filter(Boolean) : [];
  const facts = r ? `<div class="fb-kpis">${[[bgMap === 'old' ? 'Won 2023' : 'Led on 2023 votes (estimate)', `${r.leader} by ${fmt(r.lead_votes)} votes`], ['Lead', `${bgP(r.lead_pts, 2)} pts`], ['Swing to change hands', `${bgP(r.swing_pts, 2)} pts`],
    [`Voters who would have to switch${bgMap === 'old' ? '' : ' (estimate)'}`, fmt(Math.floor(r.lead_votes / 2) + 1)], [`New voters needed, all else equal${bgMap === 'old' ? '' : ' (estimate)'}`, fmt(r.lead_votes + 1)], ['Valid votes', fmt(r.total)]].map(([l, n]) => `<div class="fb-kpi"><div class="fb-kpi-l">${esc(l)}</div><div class="fb-kpi-n">${esc(n)}</div></div>`).join('')}</div>
    ${others.length ? `<p class="card-note">On the other maps: ${others.map(esc).join(' · ')}</p>` : ''}` : '<p class="muted">Choose a division in the table above.</p>';
  const sug = r ? [`Strategy brief for ${r.name} on the ${M.label}: the arithmetic of holding it and of winning it, for any candidate`,
    `Turnout and registration scenarios for ${r.name}: votes needed to win in each, with ranges`,
    `Where does ${r.name} sit on the path to a majority on each of the three maps?`, `Who lives in ${r.name}, including young adults, and what do residents raise?`] : [];
  const msgs = bgThread.map(m => `<div class="ea-msg ${m.who}">${m.who === 'you' ? esc(m.text) : (m.html || esc(m.text || ''))}</div>`).join('');
  return `<section class="card span-12 ea-chat" id="bg-strategy"><div class="card-head"><div><h2>Seat strategy${r ? `: ${esc(r.name)}` : ''}</h2><p class="card-sub">The arithmetic of the seat, and a strategy brief from the election analyst for any candidate or party: the same figures and rigour for everyone.</p></div></div>
    ${facts}
    ${!r ? '' : bgLocked() ? `<div class="web-lock ea-lock"><h3>The election analyst needs its passcode</h3><p>Every figure here is open to everyone. Strategy briefs use the Election Analytics passcode: unlock it under Election Analytics. <b>To get a passcode, contact the developer.</b></p><button type="button" class="btn" data-elsub-go="analytics">Go to Election Analytics</button></div>`
      : `<div class="ea-thread" id="bg-thread">${msgs || `<div class="ea-suggest">${sug.map(s => `<button type="button" class="chip" data-bgsug="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}</div>
      <form class="ea-form" id="bg-form"><textarea id="bg-q" rows="2" placeholder="Ask about ${esc(r.name)}: holding it, winning it, turnout, who lives here…" aria-label="Question about this division"></textarea>
        <div class="ea-btns"><button class="btn primary" type="submit" ${bgBusy ? 'disabled' : ''}>${bgBusy ? 'Working…' : 'Ask'}</button></div></form>`}
    <p class="card-note">Projections are mathematical models with every assumption and a range, never certainties. Nothing here favours a party or suggests targeting or discouraging any group.</p></section>`;
}

async function bgAsk(q) {
  if (bgBusy || !q.trim()) return;
  const M = BG.maps[bgMap];
  bgBusy = true;
  const bot = { who: 'bot', text: 'Working on it…' };
  bgThread.push({ who: 'you', text: q }, bot);
  renderBattleground(true);
  try {
    const a = await api();
    const res = await a.ask(`[Election Analytics] [Election Battleground] Map: ${M.label}. Division: ${bgSeat}. ${q}`, 'audit');
    if (res && res.ok) { bot.html = (window.DOMPurify && window.marked) ? DOMPurify.sanitize(marked.parse(res.text || '')) : esc(res.text || ''); bot.text = ''; }
    else bot.text = (res && res.error) || 'The analyst could not answer this time.';
  } catch (e) { bot.text = String(e.message || e); }
  bgBusy = false;
  renderBattleground(true);
}

function bgStyle() {
  if (document.getElementById('bg-style')) return;
  const st = document.createElement('style'); st.id = 'bg-style';
  st.textContent = `.bg-maps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 4px}
.bg-map{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#fff;cursor:pointer;font:inherit}
.bg-map span{font-size:13px;color:rgba(255,255,255,.72)} .bg-map b{font-size:26px;line-height:1.1} .bg-map b small{font-size:13px;font-weight:600} .bg-map i{font-style:normal;font-size:12px;color:rgba(255,255,255,.6)}
.bg-map:hover{background:rgba(255,255,255,.08)} .bg-map.is-on{border-color:#f2b33d;box-shadow:0 0 0 1px #f2b33d inset;background:rgba(242,179,61,.10)}
.bg-ctl{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 12px}
.table-wrap table.data.bg-table tr.is-on th:first-child,.bg-table tr.is-on th,.bg-table tr.is-on td{background:var(--muted)} .bg-table td small{color:var(--fg-muted,#64748b)}
@media (max-width:700px){.bg-maps{grid-template-columns:1fr}}`;
  document.head.appendChild(st);
}

async function renderBattleground(keepScroll) {
  const body = $('#bg-body'); if (!body) return;
  const y = window.scrollY;
  bgStyle();
  try { await bgLoad(); } catch (e) { body.innerHTML = `<section class="card span-12"><p>${esc(e.message)}</p></section>`; return; }
  try { if (typeof ecCityView === 'function' && !ecCityView() && typeof peekView === 'function') await peekView(0); } catch (e) { /* Census figures are optional */ }
  if (!bgSeat || !(BG.maps[bgMap].rows || []).some(r => r.name === bgSeat)) bgSeat = (bgRows()[0] || {}).name || '';
  body.innerHTML = bgHero() + bgTable() + bgStrategy()
    + `<section class="card span-12"><p class="card-note">${esc(BG.notes)} How it is worked out: ${esc(BG.method.lead)} ${esc(BG.method.swing)} ${esc(BG.method.majority)} Sources: ${BG.sources.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)).join('; ')}.</p></section>`;
  body.querySelectorAll('[data-bgmap]').forEach(b => b.addEventListener('click', () => { bgMap = b.dataset.bgmap; bgThread = []; renderBattleground(true); }));
  body.querySelectorAll('[data-bgreg]').forEach(b => b.addEventListener('click', () => { bgRegion = b.dataset.bgreg; renderBattleground(true); }));
  body.querySelectorAll('[data-bgsort]').forEach(b => b.addEventListener('click', () => { bgSort = b.dataset.bgsort; renderBattleground(true); }));
  body.querySelectorAll('[data-bgseat]').forEach(b => b.addEventListener('click', () => { bgSeat = b.dataset.bgseat; bgThread = []; renderBattleground(true); const s = $('#bg-strategy'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  body.querySelectorAll('[data-bgsug]').forEach(b => b.addEventListener('click', () => bgAsk(b.dataset.bgsug)));
  body.querySelectorAll('[data-elsub-go]').forEach(b => b.addEventListener('click', () => { if (typeof elSub !== 'undefined') { elSub = b.dataset.elsubGo; window.renderElections(); } }));
  const f = $('#bg-form');
  if (f) { f.addEventListener('submit', e => { e.preventDefault(); bgAsk($('#bg-q').value); });
    $('#bg-q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } }); }
  const th = $('#bg-thread'); if (th) th.scrollTop = th.scrollHeight;
  if (keepScroll) window.scrollTo(0, y);
}
window.renderBattleground = renderBattleground;
document.addEventListener('cdd-unlocked', () => { if ($('#bg-body')) renderBattleground(true); });
