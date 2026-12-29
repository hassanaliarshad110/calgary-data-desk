const EP = { cold: E_cold, why: E_why, gag: E_gag, power: E_power, rescue: E_rescue, after: E_after, secret: E_secret, cliff: E_cliff, endcard: E_endcard };
const HAZE = id => id === 'endcard' ? '#d6e9f6' : (id === 'cliff' ? '#dcefd8' : (id === 'power' ? '#e6e1d4' : (id === 'why' ? '#e4e9ec' : '#f4ead8')));
const DEFS = () => defs() + skyDefs + skyDefs2 + melaDefs + fogDefs + mallDefs + aandhiDefs + nightDefs + dupDefs + rasDefs;
window.drawFrame = (id, t) => { VY0 = 0;
  const s = TL.scenes.find(x => x.id === id); ABS = s.start + t;
  const svg = document.getElementById('s'); svg.setAttribute('width', 1080); svg.setAttribute('height', 1920); svg.setAttribute('viewBox', '0 0 1080 1920');
  svg.innerHTML = DEFS() + depthDefs(HAZE(id)) + EP[id](t);
};
// =================== 16:9 version (same scenes framed for 1920x1080; captions redrawn; native end screen) ===================
let WIDE = false, CAPW = null;
const _cap2 = caption2;
caption2 = (txt, who, op) => { if (WIDE) { CAPW = [txt, who, op]; return ''; } return _cap2(txt, who, op); };
const VIEWW = { cold: [.85, 250], why: [.85, 260], gag: [.85, 260], power: [.8, 240], rescue: [.85, 230], after: [.85, 240], secret: [.85, 260], cliff: [.85, 250] };
function captionW(txt, who, op) {
  const lines = txt.split('|'), fs = 50, lh = 60, y0 = 1036 - (lines.length - 1) * lh, w = Math.min(1500, Math.max(...lines.map(l => l.length)) * 25 + 120);
  let g = `<g opacity="${op}"><rect x="${960 - w / 2}" y="${y0 - 58}" width="${w}" height="${lines.length * lh + 26}" rx="24" fill="#000" opacity=".62"/>`;
  if (who) g += `<rect x="${960 - w / 2 + 20}" y="${y0 - 98}" width="${who.length * 24 + 46}" height="50" rx="12" fill="${SPK[who]}" stroke="#fff" stroke-width="4"/>${T(960 - w / 2 + 43, y0 - 61, 36, who, { anchor: 'start', sw: 0, ls: 3 })}`;
  lines.forEach((l, i) => g += T(960, y0 + i * lh, fs, l, { font: 'Baloo2', weight: 800, sw: 7, ls: 0 }));
  return g + '</g>';
}
function widen(svg) {
  return svg.replace(/<rect width="1080" height="1920"/g, '<rect x="-1500" y="-300" width="4100" height="2600"')
    .replace(/<rect x="0" y="0" width="1080" height="1920"/g, '<rect x="-1500" y="-300" width="4100" height="2600"')
    .replace(/<rect x="-20" y="([^"]+)" width="1120"/g, '<rect x="-1500" y="$1" width="4100"');
}
window.drawFrameW = (id, t) => {
  const s = TL.scenes.find(x => x.id === id); ABS = s.start + t; WIDE = true; CAPW = null;
  const svg = document.getElementById('s');
  svg.setAttribute('width', 1920); svg.setAttribute('height', 1080); svg.setAttribute('viewBox', '0 0 1920 1080');
  if (id === 'endcard') { E_endcard(t); svg.innerHTML = DEFS() + depthDefsW(HAZE(id)) + E_endcardW(t) + (CAPW ? captionW(...CAPW) : ''); WIDE = false; return; }
  const [S, Y0] = VIEWW[id] || [.85, 120]; VY0 = Y0;
  const body = widen(EP[id](t));
  svg.innerHTML = DEFS() + depthDefsW(HAZE(id)) + `<g transform="translate(960,0) scale(${S}) translate(-540,${-Y0})">${body}</g>` + (CAPW ? captionW(...CAPW) : '');
  WIDE = false;
};
window.drawCast = () => { const svg = document.getElementById('s'); svg.setAttribute('width', 1080); svg.setAttribute('height', 1920); svg.setAttribute('viewBox', '0 0 1080 1920'); svg.innerHTML = DEFS() + depthDefs() + drawCastG(); };
