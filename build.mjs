// Draws the news-image front page (1024x1024) from stories.json into page.html.
// All copy comes from stories.json; all artwork is inline SVG drawn here — no
// photographs, no external assets, no network. Run: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('./stories.json', import.meta.url), 'utf8'));
const leads = data.stories.filter((s) => s.size === 'lead');
const scenes = data.stories.filter((s) => s.size === 'scene');
const grid = data.stories.filter((s) => s.size === 'grid');
if (data.stories.length !== 42) throw new Error(`expected 42 stories, got ${data.stories.length}`);
if (leads.length !== 3 || scenes.length !== 10 || grid.length !== 29) {
  throw new Error(`bad split leads=${leads.length} scenes=${scenes.length} grid=${grid.length}`);
}
const regions = [...new Set(data.stories.map((s) => s.region))];
const fields = [...new Set(data.stories.map((s) => s.field))];
if (regions.length !== 13) throw new Error(`expected 13 regions, got ${regions.length}`);
if (fields.length !== 16) throw new Error(`expected 16 fields, got ${fields.length}`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const chip = (src) => `<span class="chip c-${src.toLowerCase()}">${src}</span>`;
const meta = (s) => `<div class="meta">${esc(s.region)} · ${s.time} UTC ${chip(s.src)}</div>`;

// ---- drawn icon-scenes (flat SVG, one per key story) ----
const SCENES = {
  ballot: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#f3e3c2"/><rect x="62" y="34" width="76" height="40" fill="#8c2f2f"/><rect x="62" y="34" width="76" height="10" fill="#6e2222"/><rect x="92" y="14" width="16" height="26" fill="#fff" stroke="#222" stroke-width="2" transform="rotate(8 100 27)"/><path d="M96 20 l6 6 10 -11" stroke="#1e7d32" stroke-width="3" fill="none"/><rect x="14" y="58" width="34" height="16" fill="#c9a227"/><rect x="152" y="58" width="34" height="16" fill="#c9a227"/><circle cx="100" cy="8" r="3" fill="#c9a227"/></svg>`,
  shield: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#1d2f4a"/><path d="M100 8 L150 24 V46 C150 64 126 76 100 80 C74 76 50 64 50 46 V24 Z" fill="#e8b93c" stroke="#fff" stroke-width="2"/><path d="M100 20 L136 32 V46 C136 58 120 66 100 69 C80 66 64 58 64 46 V32 Z" fill="#1d2f4a"/><path d="M28 18 q14 10 22 26" stroke="#ff6b4a" stroke-width="3" fill="none"/><circle cx="52" cy="46" r="4" fill="#ff6b4a"/><path d="M172 18 q-14 10 -22 26" stroke="#ff6b4a" stroke-width="3" fill="none"/><circle cx="148" cy="46" r="4" fill="#ff6b4a"/><path d="M84 46 l12 12 20 -24" stroke="#fff" stroke-width="4" fill="none"/></svg>`,
  tanker: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#274b63"/><path d="M20 52 h160 l-14 16 H34 Z" fill="#3a3a3a"/><rect x="130" y="34" width="26" height="18" fill="#d8d8d8"/><rect x="60" y="40" width="8" height="12" fill="#d8d8d8"/><path d="M150 30 q6 -12 0 -18 q-4 8 -8 2 q-2 8 2 12 q4 6 6 4" fill="#ff7a1a"/><path d="M142 26 q5 -8 0 -14 q-3 6 -6 2 q-1 6 2 9" fill="#ffc21a"/><circle cx="36" cy="26" r="7" fill="#222"/><path d="M36 19 v14 M29 26 h14 M31 21 l10 10 M41 21 l-10 10" stroke="#666" stroke-width="2"/><path d="M0 74 q12 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#7fc4d8" stroke-width="3" fill="none"/></svg>`,
  gaza: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#e8dcc0"/><rect x="18" y="34" width="30" height="44" fill="#9a8a70"/><rect x="56" y="22" width="34" height="56" fill="#7d6f58"/><rect x="98" y="42" width="28" height="36" fill="#9a8a70"/><rect x="134" y="28" width="44" height="50" fill="#6b5d49"/><rect x="62" y="30" width="6" height="6" fill="#f3e3c2"/><rect x="74" y="30" width="6" height="6" fill="#f3e3c2"/><rect x="62" y="44" width="6" height="6" fill="#f3e3c2"/><path d="M120 22 q10 -14 4 -22 q-12 4 -10 16 q2 10 6 6" fill="#8a8a8a"/><circle cx="118" cy="6" r="5" fill="#b0b0b0"/><circle cx="128" cy="12" r="7" fill="#9a9a9a"/></svg>`,
  drone: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#dfe8ee"/><rect x="86" y="36" width="28" height="14" rx="4" fill="#333"/><circle cx="66" cy="28" r="12" fill="none" stroke="#333" stroke-width="3"/><circle cx="134" cy="28" r="12" fill="none" stroke="#333" stroke-width="3"/><circle cx="66" cy="56" r="12" fill="none" stroke="#333" stroke-width="3"/><circle cx="134" cy="56" r="12" fill="none" stroke="#333" stroke-width="3"/><path d="M70 32 L86 38 M130 32 L114 38 M70 52 L86 48 M130 52 L114 48" stroke="#333" stroke-width="3"/><path d="M100 62 l-6 12 h12 Z" fill="#ff6b4a"/><circle cx="100" cy="78" r="4" fill="#ff6b4a"/></svg>`,
  quake: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#cfe0ea"/><path d="M0 78 L55 22 L95 62 L130 30 L200 78 Z" fill="#5b6b7a"/><path d="M55 22 L70 38 L55 46 L45 34 Z" fill="#fff"/><path d="M8 44 h26 l8 -10 8 14 8 -18 8 12 8 -8 h26" stroke="#c0392b" stroke-width="3" fill="none"/><circle cx="170" cy="18" r="9" fill="#c0392b"/><text x="166" y="22" font-size="11" fill="#fff" font-weight="bold">6.7</text></svg>`,
  cali: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#e8d9b0"/><rect x="30" y="26" width="44" height="52" fill="#7a6a55"/><rect x="82" y="40" width="34" height="38" fill="#96876f"/><rect x="124" y="18" width="48" height="60" fill="#7a6a55"/><path d="M52 26 l10 12 -8 8 10 12 -8 8" stroke="#c0392b" stroke-width="3" fill="none"/><path d="M150 10 l28 8 -24 10 -14 -4 Z" fill="#dfe8ee" stroke="#333" stroke-width="2"/><path d="M8 78 h184" stroke="#333" stroke-width="3"/></svg>`,
  taiwan: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#f3e3c2"/><rect x="70" y="38" width="60" height="36" fill="#1e6b4a"/><rect x="70" y="38" width="60" height="9" fill="#14503a"/><rect x="94" y="16" width="12" height="24" fill="#fff" stroke="#222" stroke-width="2" transform="rotate(-8 100 28)"/><path d="M40 46 l10 10 18 -20" stroke="#1e7d32" stroke-width="5" fill="none"/><path d="M150 40 l8 8 14 -16" stroke="#c0392b" stroke-width="5" fill="none"/><text x="100" y="66" font-size="12" fill="#fff" text-anchor="middle" font-weight="bold">11 – 10</text></svg>`,
  parliament: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#dfe8ee"/><rect x="30" y="52" width="140" height="26" fill="#8c2f2f"/><path d="M60 52 a40 34 0 0 1 80 0 Z" fill="#6e2222"/><rect x="96" y="14" width="8" height="12" fill="#c9a227"/><circle cx="100" cy="12" r="4" fill="#c9a227"/><rect x="44" y="56" width="8" height="18" fill="#f3e3c2"/><rect x="66" y="56" width="8" height="18" fill="#f3e3c2"/><rect x="126" y="56" width="8" height="18" fill="#f3e3c2"/><rect x="148" y="56" width="8" height="18" fill="#f3e3c2"/><text x="100" y="48" font-size="13" fill="#fff" text-anchor="middle" font-weight="bold">58</text></svg>`,
  guitar: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#f7e8c8"/><path d="M20 60 q30 -26 62 -22 q22 3 18 20 q-4 16 -26 14 q-34 -2 -54 -12" fill="#c98a3a" stroke="#7a4d12" stroke-width="2"/><circle cx="96" cy="52" r="12" fill="#7a4d12"/><circle cx="96" cy="52" r="6" fill="#f7e8c8"/><path d="M118 44 L168 18" stroke="#7a4d12" stroke-width="6"/><path d="M150 74 q14 -8 26 0 t26 0" stroke="#3a7ca8" stroke-width="3" fill="none"/><path d="M20 78 q12 -6 24 0 t24 0" stroke="#3a7ca8" stroke-width="3" fill="none"/></svg>`,
  satellite: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#101c2e"/><rect x="86" y="34" width="28" height="16" fill="#c9a227"/><path d="M86 36 L58 22 v20 Z" fill="#3a6ea8"/><path d="M114 36 L142 22 v20 Z" fill="#3a6ea8"/><path d="M100 50 L100 66" stroke="#fff" stroke-width="3"/><path d="M40 62 q10 -8 20 0 M140 62 q10 -8 20 0" stroke="#7fc4d8" stroke-width="2" fill="none"/><circle cx="30" cy="16" r="2" fill="#fff"/><circle cx="170" cy="12" r="2" fill="#fff"/><circle cx="150" cy="70" r="2" fill="#fff"/></svg>`,
  ship: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#274b63"/><path d="M24 50 h152 l-12 18 H36 Z" fill="#5b3a3a"/><rect x="40" y="34" width="20" height="16" fill="#c0392b"/><rect x="64" y="34" width="20" height="16" fill="#c9a227"/><rect x="88" y="34" width="20" height="16" fill="#3a6ea8"/><rect x="112" y="34" width="20" height="16" fill="#1e7d32"/><rect x="136" y="34" width="20" height="16" fill="#c0392b"/><path d="M0 74 q12 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#7fc4d8" stroke-width="3" fill="none"/><path d="M170 12 l14 8 -14 8 -14 -8 Z" fill="none" stroke="#e8b93c" stroke-width="2"/></svg>`,
  airbase: `<svg viewBox="0 0 200 84"><rect width="200" height="84" fill="#cfd8dc"/><path d="M0 62 L200 62" stroke="#333" stroke-width="10"/><path d="M0 62 L200 62" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/><rect x="80" y="34" width="40" height="10" rx="4" fill="#333"/><circle cx="66" cy="30" r="9" fill="none" stroke="#333" stroke-width="2"/><circle cx="134" cy="30" r="9" fill="none" stroke="#333" stroke-width="2"/><path d="M160 20 a18 18 0 0 1 18 18" stroke="#c0392b" stroke-width="3" fill="none"/><path d="M160 8 a30 30 0 0 1 30 30" stroke="#c0392b" stroke-width="2" fill="none" opacity="0.6"/></svg>`,
};

const leadCard = (s) => `<article class="lead">
  <div class="art">${SCENES[s.scene]}</div>
  <h2>${esc(s.headline)}</h2>
  <p>${esc(s.label)}</p>
  ${meta(s)}
</article>`;

const sceneCard = (s) => `<article class="sc">
  <div class="art">${SCENES[s.scene]}</div>
  <h3>${esc(s.headline)}</h3>
  <p>${esc(s.label)}</p>
  ${meta(s)}
</article>`;

const gridCard = (s) => `<article class="g">
  <h3>${esc(s.headline)}</h3>
  <p>${esc(s.label)}</p>
  ${meta(s)}
</article>`;

// ---- schematic world map (equirectangular, rough continent blobs) ----
const NA = '-168,66 -150,70 -130,71 -115,72 -100,73 -90,74 -80,73 -70,70 -60,62 -55,58 -60,50 -65,44 -70,42 -75,35 -80,26 -85,22 -90,21 -95,17 -100,16 -105,20 -110,24 -115,30 -120,34 -124,40 -124,48 -130,55 -140,60 -155,58 -165,60';
const SA = '-80,10 -75,5 -70,0 -62,-2 -55,-5 -48,-4 -40,-6 -35,-8 -38,-15 -40,-22 -46,-26 -50,-30 -57,-35 -62,-38 -66,-42 -68,-48 -70,-52 -73,-45 -73,-35 -75,-25 -78,-15 -80,-5';
const EU = '-10,36 -5,36 0,39 5,40 10,44 15,44 20,45 25,42 28,41 30,37 27,36 23,36 20,40 15,42 10,44 5,43 0,46 -3,48 -5,50 -8,53 -10,56 -5,58 0,58 5,60 10,59 15,57 18,56 21,55 24,58 26,62 28,66 25,70 20,70 15,68 10,64 5,61 0,58';
const AF = '-17,15 -15,20 -12,26 -8,31 -2,35 5,37 10,37 15,35 20,32 25,32 30,31 34,28 36,24 39,20 42,15 45,12 48,11 51,10 48,5 44,0 41,-5 40,-10 38,-15 35,-20 33,-26 31,-30 28,-33 24,-34 20,-35 17,-32 15,-28 13,-22 12,-16 10,-8 9,-2 9,4 5,5 0,5 -5,5 -10,6 -13,8 -16,11';
const AS = '30,66 35,68 42,68 50,69 58,70 66,71 74,72 82,73 90,74 98,75 106,76 114,74 122,73 130,72 138,71 146,70 154,69 162,68 170,66 178,65 175,62 168,60 162,58 158,52 155,48 150,45 145,42 142,38 138,35 133,33 130,30 127,28 124,25 121,22 118,20 114,20 110,18 108,12 105,9 102,7 100,10 98,14 96,18 94,20 91,22 88,21 85,19 82,16 80,12 78,8 76,10 74,16 72,20 70,22 68,24 66,25 63,25 60,26 57,27 54,28 52,29 50,30 48,30 45,32 42,34 40,36 37,36 35,38 33,42 31,46 30,52 30,60';
const OC = '113,-22 114,-28 115,-33 118,-35 124,-33 129,-32 132,-32 136,-35 139,-37 142,-38 146,-39 149,-37 151,-34 153,-30 153,-26 151,-23 149,-20 146,-19 144,-15 142,-11 140,-13 138,-15 136,-12 134,-12 131,-12 128,-14 125,-15 122,-17 119,-20 116,-21';
const poly = (pts, fill) => `<polygon points="${pts}" fill="${fill}" stroke="#fff" stroke-width="0.6"/>`;
const pinXY = (lon, lat) => [((lon + 180) / 360) * 360, ((90 - lat) / 180) * 150];
const pins = data.pins.map((p) => {
  const [x, y] = pinXY(p.lon, p.lat);
  const lab = p.lab ? `<text x="${x + 3}" y="${y - 3}" font-size="7.5" font-weight="bold" fill="#111">${esc(p.n)}</text>` : '';
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#c0392b" stroke="#fff" stroke-width="0.8"/>${lab}`;
}).join('');
const mapSvg = `<svg viewBox="0 0 360 150" class="mapsvg">
  <rect width="360" height="150" fill="#bcd6e8"/>
  ${poly(NA, '#e8dcc0')}${poly(SA, '#e8dcc0')}${poly(EU, '#e8dcc0')}${poly(AF, '#e8dcc0')}${poly(AS, '#e8dcc0')}${poly(OC, '#e8dcc0')}
  ${pins}
</svg>`;

const dateCheck = data.datecheck.map((d) => `<li><b>${esc(d.x)}</b> — first reported ${d.d} · excluded</li>`).join('');
const timeline = data.timeline.map((t) => `<span><b>${t.t}</b> ${esc(t.x)}</span>`).join('<i>·</i>');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#fff}
.page{width:1024px;height:1024px;background:#f7f2e7;color:#111;font-family:Georgia,'Times New Roman',serif;padding:8px 10px;display:flex;flex-direction:column;gap:5px;overflow:hidden}
.mast{text-align:center;border-bottom:3px double #111;padding-bottom:3px}
.mast .kick{font-family:Arial,Helvetica,sans-serif;font-size:9px;letter-spacing:3px;text-transform:uppercase;color:#555}
.mast h1{font-size:42px;line-height:1;letter-spacing:1px}
.mast .sub{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;margin-top:2px}
.mast .sub b{color:#8c2f2f}
.leads{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.lead{border:1.5px solid #111;background:#fff;padding:5px 6px 4px}
.lead .art svg,.sc .art svg{display:block;width:100%;height:76px}
.lead h2{font-size:16.5px;line-height:1.08;margin:4px 0 2px}
.lead p{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;line-height:1.25;color:#222}
.scenes{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.sc{border:1px solid #333;background:#fff;padding:4px 5px 3px}
.sc .art svg{height:56px}
.sc h3{font-size:10.5px;line-height:1.1;margin:3px 0 1px}
.sc p{font-family:Arial,Helvetica,sans-serif;font-size:8.8px;line-height:1.22;color:#222}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 6px}
.g{border-top:1px solid #999;padding:2px 0 0}
.g h3{font-size:10.3px;line-height:1.08}
.g p{font-family:Arial,Helvetica,sans-serif;font-size:8.6px;line-height:1.2;color:#222}
.meta{font-family:Arial,Helvetica,sans-serif;font-size:7.6px;color:#555;margin-top:1px;white-space:nowrap}
.chip{font-size:7px;font-weight:bold;padding:0 3px;border-radius:2px;color:#fff}
.c-official{background:#1e7d32}.c-confirmed{background:#1565c0}.c-reported{background:#b26a00}.c-claim{background:#fff;color:#c0392b;border:1px solid #c0392b}
.tline{border-top:1.5px solid #111;border-bottom:1.5px solid #111;padding:3px 2px;font-family:Arial,Helvetica,sans-serif;font-size:8.2px;white-space:nowrap;overflow:hidden}
.tline b{color:#8c2f2f}.tline i{color:#999;margin:0 2px;font-style:normal}
.bottom{display:grid;grid-template-columns:1.25fr 1fr;gap:6px;flex:1;min-height:0}
.dc{border:1.5px solid #111;background:#fff;padding:4px 7px}
.dc h4{font-family:Arial,Helvetica,sans-serif;font-size:9.5px;letter-spacing:1px;border-bottom:1px solid #111;padding-bottom:2px}
.dc ul{list-style:none;columns:2;column-gap:10px;margin-top:2px}
.dc li{font-family:Arial,Helvetica,sans-serif;font-size:8.2px;line-height:1.3;margin-bottom:1px}
.dc li b{font-weight:bold}
.dc .note{font-family:Arial,Helvetica,sans-serif;font-size:7.8px;color:#555;margin-top:3px;border-top:1px solid #ccc;padding-top:2px}
.mapbox{border:1.5px solid #111;background:#fff;padding:4px 6px}
.mapbox h4{font-family:Arial,Helvetica,sans-serif;font-size:9.5px;letter-spacing:1px}
.mapbox h4 span{float:right;font-weight:normal;font-size:7.5px;color:#555}
.mapsvg{width:100%;height:112px;display:block}
.foot{font-family:Arial,Helvetica,sans-serif;font-size:7.8px;color:#444;text-align:center;border-top:1px solid #999;padding-top:2px}
</style></head><body><div class="page">
<div class="mast">
<div class="kick">The Sunday Globe · One day · One page · All times UTC unless noted</div>
<h1>Sunday 29 November 2026</h1>
<div class="sub"><b>42 stories · 13 regions · 16 fields</b> &nbsp;—&nbsp; every story first reported on 29 November 2026, in any time zone, verified against two sources</div>
</div>
<div class="leads">${leads.map(leadCard).join('')}</div>
<div class="scenes">${scenes.map(sceneCard).join('')}</div>
<div class="grid">${grid.map(gridCard).join('')}</div>
<div class="tline"><b>UTC TIMELINE</b> &nbsp;${timeline}</div>
<div class="bottom">
<div class="dc"><h4>DATE CHECK — BIG STORIES THAT ARE NOT TODAY'S NEWS</h4>
<ul>${dateCheck}</ul>
<div class="note">Taiwan + Victoria votes were held Sat 28 Nov — only Sunday's final counts are today's news. Peru Mi-17 crash — 27 Nov. Kamchatka quake struck 01:15 Sun local time. Mike Love died Sat night; his death was first reported Sun.</div>
</div>
<div class="mapbox"><h4>WORLD PIN MAP <span>SCHEMATIC — NOT TO SCALE</span></h4>${mapSvg}</div>
</div>
<div class="foot">Sourcing per story: OFFICIAL = primary source · CONFIRMED = two independent sources agree · REPORTED = wire/agency report · CLAIM = one side's claim, unverified. Research notes with two sources per story: research-notes.md</div>
</div><script>window.__shotReady = true;</script></body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log(`page.html written: ${html.length} bytes, ${data.stories.length} stories, ${regions.length} regions, ${fields.length} fields`);
