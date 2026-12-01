/* Calgary Insight: Election Battleground, inside the Election Data Centre. Every electoral division on Alberta's three
   maps (the map in force, the independent commission's 89-seat map and the adopted 91-seat map) with the 2023 votes,
   the party that led, the lead, the swing that would change hands, population, and young adults where the Census allows;
   and seat strategy from the election analyst (passcode), the same for any candidate or party.
   Data: data/election_battleground.json (built from the published electoral map study), served as battleground.json. */
'use strict';
let BG = null, bgMap = 'adopted', bgRegion = 'Calgary', bgSort = 'close', bgSeat = '', bgBusy = false, bgThread = [];
const bgP = (v, d = 1) => isNum(v) ? fmt(v, d) : '–';
// fixed for this screen (blue and amber, readable on the dark card and for most colour vision), so the map never
// changes colour with what else the visitor opened first
const BG_COL = { UCP: '#3B82F6', NDP: '#F59E0B' };
const bgCol = p => BG_COL[p] || '#94A3B8';
// the map: three solid shades per party by the size of the lead at the chosen swing (no transparency, so it stays
// clear on any background), and a striped overlay on seats that have changed hands
const BG_SHADE = { UCP: ['#1D4ED8', '#3B82F6', '#7FB5F5'], NDP: ['#C2410C', '#F59E0B', '#F5D36B'] };
const BG_BANDS = [[15, 'big', '15 points or more'], [5, 'mid', '5 to 15 points'], [0, 'small', 'under 5 points']];
const bgShade = (l, m) => { const a = Math.abs(m), i = a >= 15 ? 0 : a >= 5 ? 1 : 2; return l === 'Tie' ? '#CBD5E1' : (BG_SHADE[l] || BG_SHADE.UCP)[i]; };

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

// ------------------------------------------------------------------------------------------------ the battle map
// Every division drawn on its map, coloured by the party that leads at the chosen uniform swing; the race to a
// majority; and the front line (every seat in order of its lead). Positive swing: points of all votes moving from the
// UCP to the NDP; negative: from the NDP to the UCP. The same arithmetic as the table: a seat changes hands when the
// swing passes half its lead.
let GEO = null, bgSwing = 0, bgZoom = 'calgary', bgAnim = 0, bgZoomAnim = 0, bgHover = '';
const BG_MAX = 10;
async function bgGeoLoad() {
  if (GEO) return GEO;
  for (const u of ['battleground_geo.json', '../data/battleground_geo.json']) {
    try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) { GEO = await r.json(); return GEO; } } catch (e) { /* next */ }
  }
  return null;
}
const bgMargin = (r, s) => (r.total ? (r.ucp - r.ndp) / r.total * 100 : 0) - 2 * s;     // UCP minus NDP, points
const bgLead = (r, s) => { const m = bgMargin(r, s); return m > 0 ? 'UCP' : m < 0 ? 'NDP' : 'Tie'; };
function bgTally(k, s) {
  const M = BG.maps[k], t = { UCP: 0, NDP: 0, Tie: 0, calUCP: 0, calNDP: 0, changed: 0 };
  (M.rows || []).forEach(r => { const l = bgLead(r, s); t[l]++; if (r.region === 'Calgary' && l !== 'Tie') t['cal' + l]++; if (l !== r.leader && l !== 'Tie') t.changed++; });
  t.gov = t.UCP >= M.majority ? 'UCP' : t.NDP >= M.majority ? 'NDP' : '';
  return t;
}
const bgShort = n => n.replace(/^(Calgary|Edmonton)-/, '');
function bgSwingText(s) {
  if (Math.abs(s) < 0.005) return 'No swing: the 2023 votes as cast';
  return `${fmt(Math.abs(s), 2)} pts from ${s > 0 ? 'UCP to NDP' : 'NDP to UCP'}`;
}

// the equal-seat view: one hexagon per division (tools/battleground_geo.py places them)
const bgHexD = (c, r) => 'M' + [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 180 * (60 * i - 30); return `${Math.round(c[0] + r * Math.cos(a))} ${Math.round(c[1] + r * Math.sin(a))}`; }).join('L') + 'Z';
const bgView = z => { if (z !== 'seats') return GEO.views[z]; const S = GEO.seats && GEO.seats[bgMap]; if (!S) return GEO.views.alberta;
  const v = S.view, m = S.r * 7.5, t = S.r * 2; return [v[0] - m, v[1] - t, v[2] + 2 * m, v[3] + t]; };   // room beside the shape for the city names
const bgShapeD = name => { if (!GEO) return ''; if (bgZoom === 'seats') { const S = GEO.seats && GEO.seats[bgMap]; return S && S.cells[name] ? bgHexD(S.cells[name], S.r) : ''; }
  const g = GEO.maps[bgMap] && GEO.maps[bgMap][name]; return g ? g.d : ''; };
function bgBattle() {
  const M = BG.maps[bgMap], maj = M.majority, n = M.seats;
  if (!GEO || !GEO.maps || !GEO.maps[bgMap]) return '';
  const G = GEO.maps[bgMap], V = bgView(bgZoom), S = (GEO.seats || {})[bgMap];
  const rows = (M.rows || []).filter(r => G[r.name]);
  const paths = rows.map(r => `<path class="bgm-d" data-bgm="${esc(r.name)}" d="${G[r.name].d}"></path>`).join('');
  const hatch = rows.map(r => `<path class="bgm-h" data-bgh="${esc(r.name)}" d="${G[r.name].d}" fill="url(#bgm-hatch)" display="none"></path>`).join('');
  const halo = rows.map(r => G[r.name].d).join('');
  let hexes = '', hexH = '', cityL = '';
  if (S) {
    hexes = (M.rows || []).filter(r => S.cells[r.name]).map(r => `<path class="bgm-d bgm-x" data-bgm="${esc(r.name)}" d="${bgHexD(S.cells[r.name], S.r)}"></path>`).join('');
    hexH = (M.rows || []).filter(r => S.cells[r.name]).map(r => `<path class="bgm-h" data-bgh="${esc(r.name)}" d="${bgHexD(S.cells[r.name], S.r)}" fill="url(#bgm-hatch)" display="none"></path>`).join('');
    // each city's seats outlined together, its name beside the shape at the cluster's height
    const vx = (i, c) => { const a = Math.PI / 180 * (60 * i - 30); return [Math.round(c[0] + S.r * 1.04 * Math.cos(a)), Math.round(c[1] + S.r * 1.04 * Math.sin(a))]; };
    cityL = ['Calgary', 'Edmonton'].map(city => { const cs = (M.rows || []).filter(r => r.region === city && S.cells[r.name]).map(r => S.cells[r.name]); if (!cs.length) return '';
      const sp = S.r * Math.sqrt(3) / 0.96, has = (x, y) => cs.some(q => Math.abs(q[0] - x) < sp * .25 && Math.abs(q[1] - y) < sp * .25);
      let d = ''; cs.forEach(c => { for (let i = 0; i < 6; i++) { const t = Math.PI / 180 * 60 * i; if (has(c[0] + sp * Math.cos(t), c[1] + sp * Math.sin(t))) continue; const a = vx(i, c), b = vx((i + 1) % 6, c); d += `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; } });
      const y = cs.reduce((a, c) => a + c[1], 0) / cs.length, ry = cs.reduce((b, c) => Math.abs(c[1] - y) < Math.abs(b - y) ? c[1] : b, cs[0][1]);
      const row = cs.filter(c => Math.abs(c[1] - ry) < S.r * .3), xl = Math.min(...row.map(c => c[0])), xr = Math.max(...row.map(c => c[0]));
      const left = city === 'Calgary', x = left ? S.view[0] - S.r * 0.6 : S.view[0] + S.view[2] + S.r * 0.6;
      const xe = left ? xl - S.r * 1.05 : xr + S.r * 1.05;
      return `<path class="bgm-cityo" d="${d}"></path><path class="bgm-cityl" d="M${Math.round(x)} ${Math.round(ry)}L${Math.round(xe)} ${Math.round(ry)}"></path><text class="bgm-city" x="${Math.round(x)}" y="${Math.round(ry)}" text-anchor="${left ? 'end' : 'start'}" dy="-0.45em">${city}</text>`; }).join('');
  }
  const labels = (M.rows || []).filter(r => r.region !== 'Rest of Alberta').map(r => { const g = G[r.name]; if (!g || !g.c) return '';
    return `<text class="bgm-l" data-n="${esc(r.name)}" x="${g.c[0]}" y="${g.c[1]}">${esc(bgShort(r.name))}</text>`; }).join('');
  const zooms = [['calgary', 'Calgary'], ['edmonton', 'Edmonton'], ['alberta', 'All of Alberta'], ['seats', 'Seats, equal size']];
  const src = (GEO.sources || []).find(s => s.map === bgMap) || {};
  const tick = isNum(M.ndp_majority_swing_pts) ? `<i class="bgs-tick" style="left:${50 + 50 * M.ndp_majority_swing_pts / BG_MAX}%" title="The majority changes hands just past this swing"><span>majority changes hands · past ${fmt(M.ndp_majority_swing_pts, 2)}</span></i>` : '';
  const others = ['old', 'commission', 'adopted'].map(k => `<tr data-bgcmp="${k}"${k === bgMap ? ' class="is-on"' : ''}><th scope="row">${esc(BG.maps[k].label)}</th><td class="num" data-c="UCP"></td><td class="num" data-c="NDP"></td><td data-c="gov"></td></tr>`).join('');
  return `<section class="el-cr span-12 bgb" id="bg-battle">
    <div class="el-cr-kicker">The race to ${maj} · ${esc(M.label)}</div>
    <h2 class="el-cr-title">Who reaches ${maj} first?</h2>
    <div class="el-cr-sub">Move the swing and watch the seats change hands: every electoral division, coloured by the party that leads at that swing. Deeper colour means a bigger lead; stripes mark seats that have changed hands. Choose a division on the map for its numbers.</div>
    <div class="bgb-grid">
      <div class="bgb-mapcol">
        <div class="bgb-mapbar"><div class="seg small bgb-zoom" role="radiogroup" aria-label="Zoom">${zooms.map(([k, t]) => `<button type="button" role="radio" aria-checked="${k === bgZoom}" data-bgzoom="${k}">${t}</button>`).join('')}</div>
          <div class="bgb-legend" aria-label="Key"><span class="bgl-row"><b>UCP</b>${BG_SHADE.UCP.map((c, i) => `<i style="background:${c}" title="UCP lead ${BG_BANDS[i][2]}"></i>`).join('')}</span><span class="bgl-row"><b>NDP</b>${BG_SHADE.NDP.map((c, i) => `<i style="background:${c}" title="NDP lead ${BG_BANDS[i][2]}"></i>`).join('')}</span><span class="bgl-txt">lead: 15+ pts · 5 to 15 · under 5</span><span><i class="bgb-flip"></i>changed hands</span></div></div>
        <div class="bgb-map" id="bgb-map"><svg id="bgb-svg" class="${bgZoom === 'seats' ? 'is-seats' : ''}" viewBox="${V.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Map of the ${esc(M.label)}, every division coloured by the party that leads at the chosen swing; the table below lists every division"><defs><pattern id="bgm-hatch" patternUnits="userSpaceOnUse" width="${bgZoom === 'alberta' ? 260 : 26}" height="${bgZoom === 'alberta' ? 260 : 26}" patternTransform="rotate(45)"><rect width="${bgZoom === 'alberta' ? 90 : 9}" height="${bgZoom === 'alberta' ? 260 : 26}" fill="#0F172A" fill-opacity=".5"></rect></pattern></defs><g class="bgm-geo"><path class="bgm-halo" d="${halo}"></path>${paths}<g class="bgm-hatches">${hatch}</g></g><g class="bgm-hex">${hexes}${hexH}${cityL}</g><path class="bgm-selo bgm-selo-o" d=""></path><path class="bgm-selo" d=""></path><g class="bgm-labels${bgZoom === 'alberta' || bgZoom === 'seats' ? ' is-off' : ''}">${labels}</g></svg>
          <div class="bgb-score" aria-hidden="true"><span class="bgsc-u" style="--c:${BG_SHADE.UCP[1]}">UCP <b id="bgsc-UCP">0</b></span><span class="bgsc-n" style="--c:${BG_SHADE.NDP[1]}">NDP <b id="bgsc-NDP">0</b></span><span class="bgsc-m">${maj} to govern</span></div>
          <ol class="bgb-ticker" id="bgb-ticker" aria-live="polite"></ol>
          <div class="bgb-tip" id="bgb-tip" hidden></div>
</div>
          <div class="bgb-hint" data-for="alberta"${bgZoom === 'alberta' ? '' : ' hidden'}>The big rural divisions cover most of the land, but each holds a broadly similar number of people to a city division. Choose “Seats, equal size” to see every division at the same size.</div>
          <div class="bgb-hint" data-for="seats"${bgZoom === 'seats' ? '' : ' hidden'}>Every division drawn the same size: one hexagon, one seat. Neighbours stay together, but positions are approximate: Calgary and Edmonton hold more than half the seats, so they spread far beyond their place on a real map.</div>
        <div class="bgb-swing">
          <label for="bgb-range" class="bgb-sl">Swing</label><output id="bgb-out" for="bgb-range"></output>
          <div class="bgs-wrap"><input type="range" id="bgb-range" min="${-BG_MAX}" max="${BG_MAX}" step="0.05" value="${bgSwing}" aria-describedby="bgb-out">${tick}<i class="bgs-zero"></i></div>
          <div class="bgs-ends"><span>← toward UCP</span><span>2023</span><span>toward NDP →</span></div>
          <p class="bgs-note">A what-if on the 2023 votes, not a forecast.</p>
          <div class="bgs-btns"><button type="button" class="btn small" data-bgrun="-1">◀ Run toward UCP</button><button type="button" class="btn small" data-bgrun="0">Reset</button><button type="button" class="btn small" data-bgrun="1">Run toward NDP ▶</button></div>
        </div>
        <div class="bgb-seat" id="bgb-seat"></div>
      </div>
      <div class="bgb-side">
        <div class="bgb-race">
          <div class="bgb-nums"><b id="bgb-n-UCP">0</b><b id="bgb-n-NDP">0</b></div>
          <div class="bgb-cols"><div class="bgb-col"><div class="bgb-fill" id="bgb-f-UCP" style="background:${bgCol('UCP')}"></div></div><div class="bgb-col"><div class="bgb-fill" id="bgb-f-NDP" style="background:${bgCol('NDP')}"></div></div>
            <i class="bgb-line" style="bottom:${maj / n * 100}%"><span>${maj} to govern</span></i></div>
          <div class="bgb-parties"><span><i style="background:${bgCol('UCP')}"></i>UCP</span><span><i style="background:${bgCol('NDP')}"></i>NDP</span></div>
        </div>
        <div class="bgb-gov" id="bgb-gov" aria-live="polite"></div>
        <div class="bgb-stats"><div><b id="bgb-chg">0</b><span id="bgb-chl">seats change hands</span></div><div><b id="bgb-cal">–</b><span>Calgary seats (UCP · NDP)</span></div></div>
        <table class="bgb-cmp"><caption>The same swing on the three maps</caption><thead><tr><th scope="col">Map</th><th scope="col" class="num">UCP</th><th scope="col" class="num">NDP</th><th scope="col">Majority</th></tr></thead><tbody>${others}</tbody></table>
      </div>
    </div>
    <div class="bgb-front"><div class="bgb-fh"><h3>Every seat, in order</h3><span>Every seat in order of its 2023 lead, safest UCP on the left and safest NDP on the right. A uniform swing moves the white line across; the gold marks are the ${maj}th seat from each end; Calgary seats are underlined.</span></div>
      <div class="bgb-strip" id="bgb-strip"></div>
      <div class="bgb-next" id="bgb-next"></div></div>
    <p class="bgb-src">Outlines: ${src.url ? `<a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.name)}</a>` : esc(src.name || '')}${src.licence ? (src.licence === 'CC BY-NC-SA 4.0' ? `, licensed <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>; reprojected and simplified here, and these simplified outlines are shared under the same licence` : `; licence: ${esc(src.licence)}; simplified here`) : '; simplified here'}. Outlines are drawn for the screen and are not legal boundaries.${bgMap === 'adopted' ? ' The adopted map’s outlines are an unofficial rebuild until official boundary files are published.' : ''} Votes: ${esc(M.basis)}. A uniform swing is a model: real swings differ from seat to seat.</p>
  </section>`;
}

function bgSeatCard() {
  const box = $('#bgb-seat'); if (!box) return;
  const M = BG.maps[bgMap], r = (M.rows || []).find(x => x.name === bgSeat);
  if (!r) { box.innerHTML = '<p class="bgb-muted">Choose a division on the map.</p>'; return; }
  const l = bgLead(r, bgSwing), m = Math.abs(bgMargin(r, bgSwing)), y = bgYouth(r);
  const flip = l !== r.leader && l !== 'Tie';
  box.innerHTML = `<div class="bgb-seat-h"><i style="background:${bgCol(l === 'Tie' ? r.leader : l)}"></i><div><b>${esc(r.name)}</b><span>${esc(r.region)}${flip ? ' · <em>changes hands at this swing</em>' : ''}</span></div></div>
    <div class="bgb-seat-k">
      <div><span>${bgMap === 'old' ? 'Won 2023' : 'Led on 2023 votes'}</span><b>${esc(r.leader)} by ${fmt(r.lead_votes)}</b></div>
      <div><span>Swing to change hands</span><b>${bgP(r.swing_pts, 2)} pts</b></div>
      <div><span>At this swing</span><b>${l === 'Tie' ? 'Tied' : `${esc(l)} by ${fmt(m, 2)} pts`}</b></div>
      <div><span>Votes UCP · NDP · other</span><b>${fmt(r.ucp)} · ${fmt(r.ndp)} · ${fmt(r.other)}</b></div>
      ${isNum(r.population) ? `<div><span>Population</span><b>${fmt(r.population)}</b></div>` : ''}
      ${y ? `<div><span>Aged 18 to 24 (estimate)</span><b>${fmt(Math.round(y.n / 10) * 10)}</b></div>` : ''}
    </div>
    <div class="bgb-seat-b"><button type="button" class="btn small" data-bggo="strategy">Seat strategy ↓</button><button type="button" class="btn small" data-bggo="table">Find in the table ↓</button></div>`;
  box.querySelectorAll('[data-bggo]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.bggo === 'table') {
      const go = () => { const row = [...document.querySelectorAll('.bg-table [data-bgseat]')].find(x => x.dataset.bgseat === r.name); if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); row.focus({ preventScroll: true }); } };
      if (bgRegion !== 'All' && r.region !== bgRegion) { bgRegion = r.region; renderBattleground(true).then(go); } else go(); }
    else { const s = $('#bg-strategy'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }));
}

function bgUpdate() {
  const M = BG.maps[bgMap], s = bgSwing, svg = $('#bgb-svg'); if (!svg) return;
  const ucp = bgCol('UCP'), ndp = bgCol('NDP');
  const flips = [];
  svg.querySelectorAll('.bgm-d').forEach(p => { const r = (M.rows || []).find(x => x.name === p.dataset.bgm); if (!r) return;
    const m = bgMargin(r, s), l = m > 0 ? 'UCP' : m < 0 ? 'NDP' : 'Tie', was = p.dataset.lead;
    p.style.fill = bgShade(l, m);
    const flip = l !== r.leader && l !== 'Tie';
    p.classList.toggle('is-flip', flip);
    if (p.classList.contains('bgm-x') || !p.parentNode.closest('.bgm-hex')) svg.querySelectorAll(`.bgm-h[data-bgh="${CSS.escape(r.name)}"]`).forEach(h => h.setAttribute('display', flip ? 'inline' : 'none'));
    if (was && was !== 'Tie' && was !== l && l !== 'Tie' && !p.classList.contains('bgm-x')) { flips.push([r.name, l]); }
    if (was && was !== l && l !== 'Tie') { p.classList.remove('is-pop'); void p.getBoundingClientRect(); p.classList.add('is-pop'); }
    p.dataset.lead = l;
    p.classList.toggle('is-sel', r.name === bgSeat); });
  const tk = $('#bgb-ticker');
  if (tk && flips.length) { flips.slice(-3).forEach(([nm, l]) => { const li = document.createElement('li'); li.style.setProperty('--c', BG_SHADE[l][1]); li.textContent = `${nm} → ${l}`; tk.prepend(li); setTimeout(() => li.classList.add('is-out'), 2600); setTimeout(() => li.remove(), 3200); });
    while (tk.children.length > 4) tk.lastElementChild.remove(); }
  const sd = bgShapeD(bgSeat); svg.querySelectorAll('.bgm-selo').forEach(so => so.setAttribute('d', sd));
  const t = bgTally(bgMap, s), n = M.seats;
  ['UCP', 'NDP'].forEach(p => { const f = $('#bgb-f-' + p); if (f) { f.style.height = (t[p] / n * 100) + '%'; f.classList.toggle('is-maj', t[p] >= M.majority); }
    const c = $('#bgb-n-' + p); if (c) c.textContent = t[p];
    const sc = $('#bgsc-' + p); if (sc) sc.textContent = t[p]; });
  const scb = document.querySelector('.bgb-score'); if (scb) { scb.classList.toggle('is-u', t.gov === 'UCP'); scb.classList.toggle('is-n', t.gov === 'NDP'); }
  const out = $('#bgb-out'), st = bgSwingText(s); if (out && out.textContent !== st) out.textContent = st;
  const rg = $('#bgb-range'); if (rg && Math.abs(+rg.value - s) > 0.001) rg.value = s;
  const gov = $('#bgb-gov');
  if (gov) { const base = bgTally(bgMap, 0).gov;
    gov.className = 'bgb-gov' + (t.gov !== base ? ' is-change' : '');
    const h = t.gov ? `<b>${t.gov} majority</b> · ${t[t.gov]} of ${n} seats${t.gov !== base ? ' · the majority has changed hands' : ''}` : `<b>No majority</b> · ${t.UCP} UCP, ${t.NDP} NDP${t.Tie ? `, ${t.Tie} tied` : ''}`;
    if (gov.innerHTML !== h) gov.innerHTML = h; }
  const chg = $('#bgb-chg'); if (chg) chg.textContent = t.changed;
  const chl = $('#bgb-chl'); if (chl) chl.textContent = t.changed === 1 ? 'seat changes hands' : 'seats change hands';
  const cal = $('#bgb-cal'); if (cal) cal.textContent = `${t.calUCP} · ${t.calNDP}`;
  document.querySelectorAll('.bgb-cmp [data-bgcmp]').forEach(tr => { const x = bgTally(tr.dataset.bgcmp, s);
    tr.querySelector('[data-c="UCP"]').textContent = x.UCP; tr.querySelector('[data-c="NDP"]').textContent = x.NDP;
    tr.querySelector('[data-c="gov"]').textContent = x.gov ? `${x.gov} (${BG.maps[tr.dataset.bgcmp].majority} needed)` : 'none'; });
  // the front line
  const strip = $('#bgb-strip');
  if (strip) { const rows = (M.rows || []).slice().sort((a, b) => bgMargin(b, 0) - bgMargin(a, 0));
    if (!strip.children.length) strip.innerHTML = rows.map(r => `<button type="button" class="bgb-blk${r.region === 'Calgary' ? ' is-cal' : ''}" data-bgm="${esc(r.name)}" title="${esc(r.name)}" tabindex="-1" aria-hidden="true"></button>`).join('')
      + `<i class="bgb-mk" style="left:${M.majority / n * 100}%"></i><i class="bgb-mk" style="left:${(n - M.majority) / n * 100}%"></i><i class="bgb-fl" id="bgb-fl"></i>`;
    let line = 0;
    strip.querySelectorAll('.bgb-blk').forEach((b, i) => { const r = rows[i], m = bgMargin(r, s), l = m > 0 ? 'UCP' : m < 0 ? 'NDP' : 'Tie';
      if (l === 'UCP') line = i + 1;
      b.style.backgroundColor = bgShade(l, m);
      b.classList.toggle('is-flip', l !== r.leader && l !== 'Tie'); b.classList.toggle('is-sel', r.name === bgSeat); });
    const fl = $('#bgb-fl'); if (fl) fl.style.left = (line / n * 100) + '%';
    const nx = $('#bgb-next');
    if (nx) { const up = (M.rows || []).filter(r => bgMargin(r, s) > 0).sort((a, b) => bgMargin(a, s) - bgMargin(b, s)).slice(0, 5);
      const dn = (M.rows || []).filter(r => bgMargin(r, s) < 0).sort((a, b) => bgMargin(b, s) - bgMargin(a, s)).slice(0, 5);
      const li = (r, dir) => `<li><button type="button" class="link-btn" data-bgm="${esc(r.name)}">${esc(r.name)}</button><span>${fmt(Math.abs(bgMargin(r, s)) / 2, 2)} pts more ${dir}</span></li>`;
      nx.innerHTML = `<div><h4>Next to change hands toward the NDP</h4><ol>${up.map(r => li(r, 'toward the NDP')).join('') || '<li>none</li>'}</ol></div><div><h4>Next to change hands toward the UCP</h4><ol>${dn.map(r => li(r, 'toward the UCP')).join('') || '<li>none</li>'}</ol></div>`;
      nx.querySelectorAll('[data-bgm]').forEach(b => b.addEventListener('click', () => bgPick(b.dataset.bgm, true))); }
  }
  bgSeatCard();
}

function bgPick(name, zoomTo) {
  bgSeat = name; bgThread = [];
  const r = (BG.maps[bgMap].rows || []).find(x => x.name === name);
  if (zoomTo && r) { const z = r.region === 'Calgary' ? 'calgary' : r.region === 'Edmonton' ? 'edmonton' : 'alberta';
    if (z !== bgZoom && bgZoom !== 'seats') { bgZoomTo(z); } }
  bgUpdate();
  const st = $('#bg-strategy'); if (st) { const fresh = document.createElement('div'); fresh.innerHTML = bgStrategy(); st.replaceWith(fresh.firstElementChild); bgWireStrategy(); }
  document.querySelectorAll('.bg-table tbody tr').forEach(tr => { const b = tr.querySelector('[data-bgseat]'); tr.classList.toggle('is-on', !!b && b.dataset.bgseat === name); });
}

// division names at about 11 px whatever the zoom and screen: the font is set in map units from the shown scale
function bgLabelSize() {
  const svg = $('#bgb-svg'); if (!svg) return;
  const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number), r = svg.getBoundingClientRect();
  if (vb.length !== 4 || !r.width || !r.height) return;
  const k = Math.max(vb[2] / r.width, vb[3] / r.height);
  svg.style.setProperty('--bgl', (k * (r.width < 560 ? 10 : 11.5)).toFixed(1) + 'px');
  const pat = svg.querySelector('#bgm-hatch'), w = (k * 9).toFixed(1);
  if (pat) { pat.setAttribute('width', w); pat.setAttribute('height', w); const rc = pat.querySelector('rect'); if (rc) { rc.setAttribute('width', (k * 3.2).toFixed(1)); rc.setAttribute('height', w); } }
  // hide names that would overlap a name already placed (larger divisions first) or run outside the view
  const placed = [], G = GEO && GEO.maps[bgMap];
  const order = [...svg.querySelectorAll('.bgm-l')].map(t => { t.style.display = ''; return t; })
    .sort((a, b) => ((G && G[b.dataset.n] && G[b.dataset.n].a) || 0) - ((G && G[a.dataset.n] && G[a.dataset.n].a) || 0));
  order.forEach(t => { let b; try { b = t.getBBox(); } catch (e) { return; }
    const pad = k * 3, box = [b.x - pad, b.y - pad, b.x + b.width + pad, b.y + b.height + pad];
    const out = box[0] < vb[0] || box[2] > vb[0] + vb[2] || box[1] < vb[1] || box[3] > vb[1] + vb[3];
    const hit = placed.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]);
    if (out || hit) t.style.display = 'none'; else placed.push(box); });
}
function bgZoomTo(z) {
  const svg = $('#bgb-svg'); if (!svg || !GEO) return;
  const from = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number), was = bgZoom, to = bgView(z);
  bgZoom = z;
  svg.classList.toggle('is-seats', z === 'seats');
  document.querySelectorAll('.bgb-hint[data-for]').forEach(h => { h.hidden = h.dataset.for !== z; });
  const sd = bgShapeD(bgSeat); svg.querySelectorAll('.bgm-selo').forEach(so => so.setAttribute('d', sd));
  document.querySelectorAll('[data-bgzoom]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.bgzoom === z)));
  const lab = svg.querySelector('.bgm-labels'); if (lab) lab.classList.toggle('is-off', z === 'alberta' || z === 'seats');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || from.length !== 4 || z === 'seats' || was === 'seats') {
    cancelAnimationFrame(bgZoomAnim); svg.classList.remove('is-fade'); void svg.getBoundingClientRect(); svg.classList.add('is-fade'); svg.setAttribute('viewBox', to.join(' ')); bgLabelSize(); return; }
  cancelAnimationFrame(bgZoomAnim);
  const t0 = performance.now(), D = 650, ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const step = now => { const k = ease(Math.min(1, (now - t0) / D)); svg.setAttribute('viewBox', from.map((v, i) => v + (to[i] - v) * k).join(' ')); if (k < 1) bgZoomAnim = requestAnimationFrame(step); else bgLabelSize(); };
  svg.querySelectorAll('.bgm-l').forEach(t => { t.style.display = 'none'; });
  bgZoomAnim = requestAnimationFrame(step);
}

function bgRun(dir) {
  cancelAnimationFrame(bgAnim);
  if (!dir) { bgSwing = 0; bgUpdate(); return; }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { bgSwing = dir * BG_MAX * 0.6; bgUpdate(); return; }
  let last = performance.now(), hold = 0, gov = bgTally(bgMap, bgSwing).gov;
  const target = dir > 0 ? Math.max(bgSwing, BG_MAX * 0.8) : Math.min(bgSwing, -BG_MAX * 0.8);
  const step = now => {
    const dt = Math.min(64, now - last); last = now;
    if (hold > 0) { hold -= dt; bgAnim = requestAnimationFrame(step); return; }
    bgSwing = dir > 0 ? Math.min(target, bgSwing + dt * 0.0016) : Math.max(target, bgSwing - dt * 0.0016);
    bgUpdate();
    const g = bgTally(bgMap, bgSwing).gov;
    if (g !== gov) { gov = g; hold = 1400; const b = $('#bgb-gov'); if (b) { b.classList.remove('is-bang'); void b.offsetWidth; b.classList.add('is-bang'); } }
    if (bgSwing !== target) bgAnim = requestAnimationFrame(step);
  };
  bgAnim = requestAnimationFrame(step);
}

function bgWireBattle() {
  const svg = $('#bgb-svg'); if (!svg) return;
  const tip = $('#bgb-tip'), box = $('#bgb-map');
  const show = (e, name) => { const r = (BG.maps[bgMap].rows || []).find(x => x.name === name); if (!r || !tip) return;
    const l = bgLead(r, bgSwing), m = Math.abs(bgMargin(r, bgSwing));
    tip.innerHTML = `<b>${esc(r.name)}</b><span>${l === 'Tie' ? 'Tied' : `${esc(l)} leads by ${fmt(m, 2)} pts`}</span><span>2023: ${esc(r.leader)} by ${fmt(r.lead_votes)} votes · swing to change hands ${bgP(r.swing_pts, 2)} pts</span>`;
    tip.hidden = false;
    const bb = box.getBoundingClientRect(), x = (e.clientX || bb.left + bb.width / 2) - bb.left, y = (e.clientY || bb.top + 40) - bb.top;
    tip.style.left = Math.min(Math.max(8, x + 14), bb.width - 250) + 'px'; tip.style.top = Math.max(8, y - 10) + 'px'; };
  svg.addEventListener('pointermove', e => { const p = e.target.closest('.bgm-d'); if (p) { if (bgHover !== p.dataset.bgm) { bgHover = p.dataset.bgm; p.classList.add('is-hov'); svg.querySelectorAll('.bgm-d.is-hov').forEach(q => { if (q !== p) q.classList.remove('is-hov'); }); } show(e, p.dataset.bgm); } else { tip.hidden = true; bgHover = ''; svg.querySelectorAll('.bgm-d.is-hov').forEach(q => q.classList.remove('is-hov')); } });
  svg.addEventListener('pointerleave', () => { tip.hidden = true; bgHover = ''; svg.querySelectorAll('.bgm-d.is-hov').forEach(q => q.classList.remove('is-hov')); });
  svg.addEventListener('click', e => { const p = e.target.closest('.bgm-d'); if (p) bgPick(p.dataset.bgm, false); });
  svg.addEventListener('keydown', e => { const p = e.target.closest('.bgm-d'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); bgPick(p.dataset.bgm, false); } });
  document.querySelectorAll('[data-bgzoom]').forEach(b => b.addEventListener('click', () => bgZoomTo(b.dataset.bgzoom)));
  const rg = $('#bgb-range'); if (rg) rg.addEventListener('input', () => { cancelAnimationFrame(bgAnim); bgSwing = +rg.value; bgUpdate(); });
  document.querySelectorAll('[data-bgrun]').forEach(b => b.addEventListener('click', () => bgRun(+b.dataset.bgrun)));
  const strip = $('#bgb-strip');
  bgUpdate();
  bgLabelSize();
  if (!window.__bgRz) { window.__bgRz = 1; window.addEventListener('resize', () => { clearTimeout(window.__bgRzT); window.__bgRzT = setTimeout(bgLabelSize, 200); }); }
  if (strip) strip.addEventListener('click', e => { const bs = strip.querySelectorAll('.bgb-blk'), bb = strip.getBoundingClientRect();
    const i = Math.max(0, Math.min(bs.length - 1, Math.floor((e.clientX - bb.left) / bb.width * bs.length))); if (bs[i]) bgPick(bs[i].dataset.bgm, true); });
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
    ${!r ? '' : bgLocked() ? `<div class="web-lock ea-lock"><h3>The election analyst needs its passcode</h3><p>Every figure here is open to everyone. Strategy briefs use the Election Analytics passcode: unlock it under Election Analytics. <b>To get a passcode, contact Calgary Insight.</b></p><button type="button" class="btn" data-elsub-go="analytics">Go to Election Analytics</button></div>`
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
@media (max-width:700px){.bg-maps{grid-template-columns:1fr}}
.bgb{position:relative;isolation:isolate}
.bgb:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(520px 420px at 100% 0%,rgba(242,179,61,.10),transparent 70%);pointer-events:none}
.bgb-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,1fr);gap:22px;margin-top:18px}
.bgb-mapbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.bgb .seg{background:rgba(255,255,255,.06);border:1px solid #2b4a72} .bgb .seg button{color:#CBD5E1;background:transparent} .bgb .seg button:hover{color:#fff} .bgb .seg button[aria-checked="true"]{background:#f2b33d;color:#0A1626}
.bgb .btn{background:rgba(255,255,255,.07);color:#F1F5F9;border:1px solid #2b4a72} .bgb .btn:hover{background:rgba(255,255,255,.14)}
.bgb-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:#94A3B8} .bgb-legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.bgb-legend .bgb-flip{background:repeating-linear-gradient(45deg,#F59E0B 0 3px,#7A4F12 3px 6px);border:1px solid #fff}
.bgl-row{display:inline-flex;align-items:center;gap:2px} .bgl-row b{font-size:11px;color:#CBD5E1;margin-right:4px;letter-spacing:.06em} .bgl-row i{margin-right:0!important;border-radius:2px!important} .bgl-txt{font-size:11px}
.bgb-map{position:relative;height:540px;border-radius:14px;background:#0B1A30;border:1px solid #1E3A5F;overflow:hidden}
.bgb-score{position:absolute;left:10px;top:10px;z-index:2;display:flex;gap:6px;align-items:center;pointer-events:none;font:700 12px/1 "Fira Sans",system-ui,sans-serif}
.bgb-score span{padding:6px 9px;border-radius:999px;background:rgba(6,13,24,.88);color:#E2E8F0;border:1px solid #2b4a72}
.bgb-score .bgsc-u,.bgb-score .bgsc-n{border-left:6px solid var(--c)} .bgb-score b{font-size:15px;color:#fff;margin-left:3px;font-variant-numeric:tabular-nums}
.bgb-score.is-u .bgsc-u,.bgb-score.is-n .bgsc-n{box-shadow:0 0 0 2px #f2b33d} .bgb-score .bgsc-m{color:#f2b33d;font-weight:600}
.bgb-ticker{position:absolute;right:10px;top:10px;z-index:2;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px;pointer-events:none;max-width:60%}
.bgb-ticker li{padding:5px 9px;border-radius:8px;background:rgba(6,13,24,.9);color:#fff;font:600 12px "Fira Sans",system-ui,sans-serif;border-left:5px solid var(--c);animation:bgIn .25s ease-out;transition:opacity .5s} .bgb-ticker li.is-out{opacity:0}
@keyframes bgIn{from{transform:translateX(16px);opacity:0}to{transform:none;opacity:1}}
.bgb-mapcol .bgb-swing{margin-top:12px;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid #1E3A5F}
.bgb-map svg{width:100%;height:100%;display:block;touch-action:manipulation}
.bgm-halo{fill:none;stroke:#F8FAFC;stroke-width:5;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.bgm-d{stroke:#F8FAFC;stroke-width:.9;stroke-opacity:.85;stroke-linejoin:round;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .3s ease;outline:none}
.bgm-d.is-hov{stroke:#fff;stroke-width:2.6;stroke-opacity:1}
.bgm-h{pointer-events:none}
#bgb-svg.is-seats .bgm-geo,#bgb-svg:not(.is-seats) .bgm-hex{display:none}
#bgb-svg.is-fade{animation:bgFade .35s ease-out} @keyframes bgFade{from{opacity:.2}to{opacity:1}}
.bgm-city{font:700 calc(var(--bgl,26px) * 1.1) "Fira Sans",system-ui,sans-serif;fill:#F8FAFC;letter-spacing:.04em;pointer-events:none}
.bgm-cityo{fill:none;stroke:#F8FAFC;stroke-width:3.2;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}
.bgm-cityl{fill:none;stroke:#F8FAFC;stroke-width:1.2;stroke-dasharray:3 3;vector-effect:non-scaling-stroke;pointer-events:none}
.bgm-d.is-pop{animation:bgPop .7s ease-out}
@keyframes bgPop{0%{filter:brightness(2.2)}100%{filter:brightness(1)}}
.bgm-selo{fill:none;stroke:#fff;stroke-width:3.2;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none} .bgm-selo-o{stroke:#0F172A;stroke-width:7.5}
@keyframes bgPulse{0%,100%{stroke-opacity:1}50%{stroke-opacity:.35}}
.bgm-labels{pointer-events:none;transition:opacity .3s} .bgm-labels.is-off{opacity:0}
.bgm-l{font:600 var(--bgl,26px) "Fira Sans",system-ui,sans-serif;fill:#0F172A;text-anchor:middle;dominant-baseline:middle;paint-order:stroke;stroke:rgba(255,255,255,.9);stroke-width:calc(var(--bgl,26px) / 4.5);stroke-linejoin:round}
.bgb-tip{position:absolute;z-index:3;max-width:240px;padding:9px 11px;border-radius:10px;background:rgba(6,13,24,.94);border:1px solid #2b4a72;color:#E2E8F0;font-size:12px;pointer-events:none;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.bgb-tip b{display:block;font-size:13px;margin-bottom:2px;color:#fff} .bgb-tip span{display:block;color:#94A3B8}
.bgb-hint{margin:8px 2px 0;font-size:12px;line-height:1.45;color:#CBD5E1}
.bgb-seat{margin-top:12px;padding:14px 16px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid #1E3A5F}
.bgb-seat-h{display:flex;gap:10px;align-items:center} .bgb-seat-h>i{width:14px;height:40px;border-radius:4px} .bgb-seat-h b{font-size:18px;color:#fff;display:block} .bgb-seat-h span{font-size:12px;color:#94A3B8} .bgb-seat-h em{color:#f2b33d;font-style:normal;font-weight:600}
.bgb-seat-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 16px;margin:12px 0} .bgb-seat-k span{display:block;font-size:11px;color:#94A3B8;text-transform:uppercase;letter-spacing:.06em} .bgb-seat-k b{font-size:15px;color:#F8FAFC;font-variant-numeric:tabular-nums}
.bgb-seat-b{display:flex;gap:8px;flex-wrap:wrap} .bgb-muted{color:#94A3B8;margin:0}
.bgb-race{padding:14px 16px 10px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid #1E3A5F}
.bgb-nums,.bgb-parties{display:grid;grid-template-columns:1fr 1fr;gap:18px;text-align:center}
.bgb-nums b{font-size:46px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums;color:#F8FAFC;text-shadow:0 0 22px rgba(255,255,255,.12)}
.bgb-parties span{font-size:13px;font-weight:700;letter-spacing:.12em;color:#CBD5E1;margin-top:8px} .bgb-parties i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}
.bgb-cols{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:18px;height:230px;margin-top:10px;border-bottom:1px solid #334155}
.bgb-col{position:relative;border-radius:10px 10px 0 0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 10px);overflow:hidden}
.bgb-fill{position:absolute;left:0;right:0;bottom:0;height:0;border-radius:10px 10px 0 0;transition:height .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;opacity:.95}
.bgb-fill.is-maj{box-shadow:0 0 28px rgba(242,179,61,.55),inset 0 2px 0 #f2b33d}
.bgb-line{position:absolute;left:-6px;right:-6px;height:0;border-top:2px dashed #f2b33d;z-index:2}
.bgb-line span{position:absolute;right:0;top:-22px;font-size:11px;font-weight:700;color:#f2b33d;background:#0A1626;padding:1px 6px;border-radius:6px;letter-spacing:.04em}
.bgb-gov{margin:12px 0;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid #1E3A5F;font-size:13px;color:#CBD5E1;text-align:center}
.bgb-gov b{color:#fff} .bgb-gov.is-change{border-color:#f2b33d;background:rgba(242,179,61,.12)} .bgb-gov.is-change b{color:#f2b33d}
.bgb-gov.is-bang{animation:bgBang .9s ease-out}
@keyframes bgBang{0%{transform:scale(1)}20%{transform:scale(1.06);box-shadow:0 0 0 6px rgba(242,179,61,.35)}100%{transform:scale(1);box-shadow:0 0 0 0 rgba(242,179,61,0)}}
.bgb-swing{padding:12px 4px 4px}
.bgb-sl{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#7DD3FC;font-weight:600;margin-right:8px} .bgb-swing output{font-weight:700;color:#fff;font-size:14px;font-variant-numeric:tabular-nums}
.bgs-wrap{position:relative;margin:24px 0 4px;height:28px}
.bgs-wrap input{width:100%;margin:0;position:relative;z-index:2;accent-color:#f2b33d;height:28px;background:transparent}
.bgs-zero{position:absolute;left:50%;top:2px;bottom:2px;width:2px;background:#475569;transform:translateX(-1px)}
.bgs-tick{position:absolute;top:-6px;width:2px;height:40px;background:#f2b33d;transform:translateX(-1px);z-index:1}
.bgs-tick span{position:absolute;top:-14px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:10px;color:#f2b33d;font-weight:700}
.bgs-ends{display:flex;justify-content:space-between;font-size:11px;color:#94A3B8}
.bgs-btns{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;margin-top:10px} .bgs-btns .btn{white-space:nowrap;padding-left:8px;padding-right:8px}
.bgs-note{margin:8px 0 0;font-size:12px;color:#94A3B8}
.bgb-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0} .bgb-stats div{padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid #1E3A5F}
.bgb-stats b{display:block;font-size:24px;color:#fff;font-variant-numeric:tabular-nums} .bgb-stats span{font-size:12px;color:#94A3B8}
.bgb-cmp{width:100%;border-collapse:collapse;font-size:13px;color:#CBD5E1} .bgb-cmp caption{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#7DD3FC;font-weight:600;padding-bottom:6px}
.bgb-cmp th,.bgb-cmp td{padding:6px 6px;border-bottom:1px solid #1E3A5F;text-align:left;font-weight:500} .bgb-cmp .num{text-align:right;font-variant-numeric:tabular-nums}
.bgb-cmp tr.is-on th,.bgb-cmp tr.is-on td{color:#fff;font-weight:700} .bgb-cmp thead th{color:#94A3B8;font-size:11px}
.bgb-front{margin-top:22px} .bgb-fh{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline} .bgb-fh h3{margin:0;color:#fff;font-size:18px} .bgb-fh span{font-size:12px;color:#94A3B8}
.bgb-strip{position:relative;display:flex;gap:2px;height:54px;margin:14px 0 8px}
.bgb-blk{flex:1 1 0;min-width:0;border:0;padding:0;border-radius:3px;cursor:pointer;transition:background .3s,opacity .3s,transform .15s}
.bgb-blk:hover,.bgb-blk:focus-visible{transform:scaleY(1.12);outline:none}
.bgb-blk.is-cal{box-shadow:inset 0 -6px 0 rgba(255,255,255,.55)}
.bgb-blk.is-flip{background-image:repeating-linear-gradient(45deg,rgba(15,23,42,.5) 0 2px,transparent 2px 6px)}
.bgb-blk.is-sel{transform:scaleY(1.25);box-shadow:0 0 0 2px #fff}
.bgb-mk{position:absolute;top:-8px;bottom:-8px;width:2px;background:#f2b33d;opacity:.8;pointer-events:none}
.bgb-fl{position:absolute;top:-14px;bottom:-14px;width:4px;background:#fff;border-radius:2px;box-shadow:0 0 14px #fff;transform:translateX(-2px);transition:left .3s;pointer-events:none}
.bgb-next{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:10px;font-size:13px}
.bgb-next h4{margin:0 0 6px;font-size:12px;color:#94A3B8;text-transform:uppercase;letter-spacing:.08em}
.bgb-next ol{margin:0;padding-left:20px;color:#CBD5E1} .bgb-next li{margin:3px 0} .bgb-next li span{color:#94A3B8;margin-left:6px;font-size:12px}
.bgb .link-btn{color:#7DD3FC}
.bgb-src{margin:16px 0 0;font-size:11px;color:#94A3B8} .bgb-src a{color:#7DD3FC}
.bgb-legend-cal{font-size:11px;color:#94A3B8}
@media (max-width:900px){.bgb-grid{grid-template-columns:minmax(0,1fr)}.bgb-map{height:440px}.bgb-cols{height:170px}.bgb-nums b{font-size:38px}}
@media (max-width:600px){.bgb-map{height:400px}.bgb-score{font-size:11px}.bgb-score .bgsc-m{display:none}.bgb-ticker{top:auto;bottom:8px;right:8px;max-width:75%}.bgb-ticker li{font-size:11px;padding:4px 7px}.bgb-ticker li:nth-child(n+3){display:none}.bgs-btns{grid-template-columns:1fr 1fr}.bgs-btns .btn{white-space:normal}.bgs-btns [data-bgrun="0"]{grid-column:1/-1;grid-row:2}.bgb-next{grid-template-columns:1fr}.bgb-strip{height:40px;gap:1px}.bgb-blk{border-radius:1px}}
@media (prefers-reduced-motion:reduce){.bgm-d.is-pop,.bgb-ticker li,#bgb-svg.is-fade{animation:none}.bgb-ticker li{transition:none}.bgb-fill,.bgb-fl,.bgm-d,.bgb-blk{transition:none}}`;
  document.head.appendChild(st);
}

function bgWireStrategy() {
  document.querySelectorAll('#bg-strategy [data-bgsug]').forEach(b => b.addEventListener('click', () => bgAsk(b.dataset.bgsug)));
  document.querySelectorAll('#bg-strategy [data-elsub-go]').forEach(b => b.addEventListener('click', () => { if (typeof elSub !== 'undefined') { elSub = b.dataset.elsubGo; window.renderElections(); } }));
  const f = $('#bg-form');
  if (f) { f.addEventListener('submit', e => { e.preventDefault(); bgAsk($('#bg-q').value); });
    $('#bg-q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } }); }
}

async function renderBattleground(keepScroll) {
  const body = $('#bg-body'); if (!body) return;
  const y = window.scrollY;
  bgStyle();
  try { await bgLoad(); } catch (e) { body.innerHTML = `<section class="card span-12"><p>${esc(e.message)}</p></section>`; return; }
  await bgGeoLoad();
  cancelAnimationFrame(bgAnim);
  try { if (typeof ecCityView === 'function' && !ecCityView() && typeof peekView === 'function') await peekView(0); } catch (e) { /* Census figures are optional */ }
  if (!bgSeat || !(BG.maps[bgMap].rows || []).some(r => r.name === bgSeat)) bgSeat = (bgRows()[0] || {}).name || '';
  body.innerHTML = bgHero() + bgBattle() + bgTable() + bgStrategy()
    + `<section class="card span-12"><p class="card-note">${esc(BG.notes)} How it is worked out: ${esc(BG.method.lead)} ${esc(BG.method.swing)} ${esc(BG.method.majority)} Sources: ${BG.sources.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)).join('; ')}.</p></section>`;
  body.querySelectorAll('[data-bgmap]').forEach(b => b.addEventListener('click', () => { bgMap = b.dataset.bgmap; bgThread = []; renderBattleground(true); }));
  body.querySelectorAll('[data-bgreg]').forEach(b => b.addEventListener('click', () => { bgRegion = b.dataset.bgreg; renderBattleground(true); }));
  body.querySelectorAll('[data-bgsort]').forEach(b => b.addEventListener('click', () => { bgSort = b.dataset.bgsort; renderBattleground(true); }));
  body.querySelectorAll('[data-bgseat]').forEach(b => b.addEventListener('click', () => { bgPick(b.dataset.bgseat, true); const s = $('#bg-strategy'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  bgWireStrategy();
  bgWireBattle();
  const th = $('#bg-thread'); if (th) th.scrollTop = th.scrollHeight;
  if (keepScroll) window.scrollTo(0, y);
}
window.renderBattleground = renderBattleground;
document.addEventListener('cdd-unlocked', () => { if ($('#bg-body')) renderBattleground(true); });
