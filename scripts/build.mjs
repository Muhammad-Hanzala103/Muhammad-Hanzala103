// Draws every picture of the profile page as a self-contained SVG.
// No dependencies. Needs Node 20 and a GitHub token in GITHUB_TOKEN:
//   node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { groups, repos as describe } from './repos.mjs';

const LOGIN = 'Muhammad-Hanzala103';
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'assets');

// ---------- shared parts ----------

const b64 = (file) => fs.readFileSync(path.join(here, file)).toString('base64');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const n = (x) => Math.round(x * 10) / 10;
const REPOS = describe(b64);
const ICONS = JSON.parse(fs.readFileSync(path.join(here, 'art/icons.json'), 'utf8'));

const FONTS = `
@font-face{font-family:Fraunces;font-weight:600;src:url(data:font/woff2;base64,${b64('fonts/fraunces-600.woff2')}) format('woff2')}
@font-face{font-family:Figtree;font-weight:400 700;src:url(data:font/woff2;base64,${b64('fonts/figtree.woff2')}) format('woff2')}
.h{font-family:Fraunces,Georgia,serif;font-weight:600}
.t{font-family:Figtree,'Segoe UI',system-ui,sans-serif;font-weight:500}
.b{font-family:Figtree,'Segoe UI',system-ui,sans-serif;font-weight:700}`;

const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>${FONTS}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}
</svg>
`;
const text = (x, y, size, cls, fill, s, extra = '') =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" class="${cls}" fill="${fill}" ${extra}>${esc(s)}</text>`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
const C = { space: '#080b1c', ivory: '#f6f1e4', mist: '#aab3d0', gold: '#ffc857', red: '#ff5a4a' };
const LANG = {
  Kotlin: '#a97bff', Java: '#e08a2e', 'C#': '#3fbf5a', Rust: '#e6a07a', TypeScript: '#4b93e6', JavaScript: '#f1e05a', Python: '#4f9bd6',
  PHP: '#8f97d8', 'C++': '#f34b7d', HTML: '#e8623a', CSS: '#8a63c8', PLpgSQL: '#6f9ac0', Liquid: '#67b8de', TeX: '#7fa35a', PowerShell: '#5f8fd0',
};
const color = (l) => LANG[l] || '#8b93ad';

// The same sky every time, so that a new run changes only what is new.
function random(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
const stars = (w, h, count, seed) => {
  const r = random(seed);
  return Array.from({ length: count }, (_, i) =>
    `<circle cx="${n(r() * w)}" cy="${n(r() * h)}" r="${n(0.6 + r() * 1.7)}" fill="#fff" opacity="${n(0.25 + r() * 0.6)}"${i % 6 ? '' : ` class="tw" style="animation-delay:-${n(r() * 5)}s"`}/>`).join('');
};
const SKY = '.tw{animation:tw 4s ease-in-out infinite}@keyframes tw{50%{opacity:.05}}';

// ---------- every repository as a planet ----------

function hero(sizes, narrow) {
  const W = narrow ? 720 : 1280;
  const H = narrow ? 900 : 760;
  const cx = W / 2;
  const cy = narrow ? 440 : 372;
  const rings = Object.keys(groups).map((g, i) => ({
    items: REPOS.filter((r) => r.group === g),
    rx: narrow ? 205 + i * 23 : 372 + i * 58,
    ry: narrow ? 232 + i * 39 : 178 + i * 38,
    time: 80 + i * 26,
  }));
  const defs = `<radialGradient id="sun"><stop offset="0" stop-color="#ff9d3c" stop-opacity=".55"/><stop offset=".45" stop-color="#d4456b" stop-opacity=".25"/><stop offset="1" stop-color="#080b1c" stop-opacity="0"/></radialGradient>
<radialGradient id="shade" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#03040c" stop-opacity=".75"/></radialGradient>`;
  let orbits = '';
  let planets = '';
  rings.forEach((ring, i) => {
    const d = `M${cx + ring.rx} ${cy}A${ring.rx} ${ring.ry} 0 0 1 ${cx - ring.rx} ${cy}A${ring.rx} ${ring.ry} 0 0 1 ${cx + ring.rx} ${cy}`;
    orbits += `<path d="${d}" fill="none" stroke="#7f8cc4" stroke-opacity="${0.42 - i * 0.05}" stroke-width="1.4"/>`;
    ring.items.forEach((r, k) => {
      const at = (k / ring.items.length + i * 0.137) % 1;
      const size = Math.max(9, Math.min(29, Math.log10((sizes[r.repo] || 1000) / 1000) * 8)) * (narrow ? 0.95 : 1);
      planets += `<g class="p" style="offset-path:path('${d}');offset-distance:${n(at * 100)}%;animation-duration:${ring.time}s;animation-delay:-${n(at * ring.time)}s"><circle r="${n(size)}" fill="${r.hue}"/><circle r="${n(size)}" fill="url(#shade)"/>${
        k === 0 ? `<ellipse rx="${n(size * 1.75)}" ry="${n(size * 0.42)}" fill="none" stroke="#f6f1e4" stroke-opacity=".75" stroke-width="2.4" transform="rotate(-18)"/>` : ''
      }${narrow ? '' : text(0, size + 21, 18, 't', '#d5dbf0', r.name, 'text-anchor="middle"')}</g>`;
    });
  });
  const css = `${SKY}
.p{offset-rotate:0deg;animation:orbit linear infinite}
@keyframes orbit{0%{offset-distance:0%;transform:scale(1)}25%{transform:scale(1.18)}50%{transform:scale(1)}75%{transform:scale(.74)}100%{offset-distance:100%;transform:scale(1)}}
.sun{transform-box:fill-box;transform-origin:center;animation:sun 9s ease-in-out infinite}@keyframes sun{50%{transform:scale(1.12)}}`;
  const size = narrow ? 74 : 124;
  const mid = 'text-anchor="middle"';
  const body = `<defs>${defs}<clipPath id="k"><rect width="${W}" height="${H}" rx="22"/></clipPath></defs><g clip-path="url(#k)">
<rect width="${W}" height="${H}" fill="${C.space}"/>
${stars(W, H, narrow ? 130 : 210, 77)}
<ellipse class="sun" cx="${cx}" cy="${cy}" rx="${narrow ? 330 : 520}" ry="300" fill="url(#sun)"/>
${orbits}${planets}
${text(cx, cy - size * 0.24, size, 'h', C.ivory, 'Muhammad', mid)}
${text(cx, cy + size * 0.74, size, 'h', C.ivory, 'Hanzala', mid)}
${narrow
    ? text(cx, cy + 108, 26, 't', C.ivory, 'Android, Windows, web', mid) + text(cx, cy + 140, 26, 't', C.ivory, 'and AI, from Islamabad', mid)
    : text(cx, cy + 138, 25, 't', C.ivory, 'Android, Windows, web and AI, from Islamabad', mid)}
</g>`;
  return svg(W, H, `Muhammad Hanzala. ${REPOS.length} public repositories circle the name as planets, larger ones for more code.`, css, body);
}

// ---------- one card for each repository, 800 x 400 ----------

const MOTION = `
.float{animation:float 6s ease-in-out infinite}@keyframes float{50%{translate:0 -10px}}
.blink{animation:blink 2s ease-in-out infinite}@keyframes blink{50%{opacity:.25}}
.flow{stroke-dasharray:3 15;animation:flow 1s linear infinite}@keyframes flow{to{stroke-dashoffset:-18}}
.beat{transform-box:fill-box;transform-origin:center;animation:beat 1.4s ease-in-out infinite}@keyframes beat{50%{transform:scale(1.06)}}
.hop{animation:hop 1.1s ease-in-out infinite}@keyframes hop{30%{transform:translateY(-9px)}60%{transform:none}}
.scan{animation:scan 4s ease-in-out infinite}@keyframes scan{50%{transform:translateY(176px)}}
.slide{animation:slide 7s ease-in-out infinite}@keyframes slide{0%,30%{transform:none}50%,80%{transform:translateX(96px)}100%{transform:none}}`;

function card(r, languages) {
  const all = languages.reduce((a, e) => a + e.size, 0) || 1;
  let x = 44;
  const bar = languages.map((e) => {
    const w = (e.size / all) * 712;
    const s = `<rect x="${n(x)}" y="330" width="${n(w)}" height="12" fill="${color(e.node.name)}"/>`;
    x += w;
    return s;
  }).join('');
  let lx = 44;
  const legend = languages.slice(0, 3).map((e) => {
    const p = (e.size / all) * 100;
    const label = `${e.node.name} ${p < 1 ? 'under 1' : Math.round(p)}%`;
    const s = `<circle cx="${n(lx + 7)}" cy="367" r="7" fill="${color(e.node.name)}"/>${text(lx + 22, 374, 22, 't', C.mist, label)}`;
    lx += label.length * 11.6 + 50;
    return s;
  }).join('');
  const size = r.name.length > 19 ? 41 : r.name.length > 15 ? 46 : r.name.length > 11 ? 56 : 66;
  return svg(800, 400, `${r.name}: ${r.lines.join(' ')}`, `${SKY}${MOTION}`, `<defs><clipPath id="k"><rect width="800" height="400" rx="24"/></clipPath><clipPath id="b"><rect x="44" y="330" width="712" height="12" rx="6"/></clipPath>
<radialGradient id="g" cx=".84" cy=".36" r=".8"><stop offset="0" stop-color="${r.hue}" stop-opacity=".62"/><stop offset="1" stop-color="${r.hue}" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#k)"><rect width="800" height="400" fill="#0d1128"/>${stars(800, 320, 46, r.name.length * 991 + r.repo.length)}<rect width="800" height="400" fill="url(#g)"/>
<svg x="480" y="4" width="306" height="312" viewBox="-3 -6 306 312">${r.art}</svg>
<rect y="314" width="800" height="86" fill="#0d1128"/>
${text(42, 92, size, 'h', C.ivory, r.name)}${r.lines.map((l, i) => text(44, 144 + i * 38, 29, 't', '#dfe4f3', l)).join('')}
<rect x="44" y="330" width="712" height="12" rx="6" fill="#232a4d"/><g clip-path="url(#b)">${bar}</g>${legend}</g>
<rect x="1.5" y="1.5" width="797" height="397" rx="23" fill="none" stroke="${r.hue}" stroke-width="3" stroke-opacity=".75"/>`);
}

// ---------- the year as a city ----------

function longestRun(days) {
  let best = 0;
  let now = 0;
  for (const d of days) { now = d.count ? now + 1 : 0; best = Math.max(best, now); }
  return best;
}
function mix(hex, k) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `#${v.map((c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k).toString(16).padStart(2, '0')).join('')}`;
}

function city(allDays, narrow) {
  const W = narrow ? 720 : 1280;
  const H = narrow ? 900 : 780;
  const days = narrow ? allDays.slice(-182) : allDays;
  const shift = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cols = Math.floor((days.length - 1 + shift) / 7) + 1;
  const [ax, ay, bx, by] = narrow ? [20.5, 8.4, -15, 11] : [19.4, 5.6, -15, 11.5];
  const ox = narrow ? 140 : 146;
  const oy = narrow ? 490 : 330;
  const max = Math.max(1, ...days.map((d) => d.count));
  const tone = (c) => (c === 0 ? '#1b2248' : c < 4 ? '#3f5fd0' : c < 12 ? '#36a9c9' : c < 30 ? '#ffc857' : '#ff5a4a');
  const pt = (c, r, z = 0) => `${n(ox + c * ax + r * bx)} ${n(oy + c * ay + r * by - z)}`;
  const g = 0.86;
  let body = '';
  days.forEach((d, i) => {
    const c = Math.floor((i + shift) / 7);
    const r = (i + shift) % 7;
    const z = d.count ? 12 + Math.sqrt(d.count / max) * (narrow ? 190 : 200) : 3;
    const f = tone(d.count);
    if (d.count) body += `<path d="M${pt(c, r)}L${pt(c + g, r)}L${pt(c + g, r + g)}L${pt(c, r + g)}Z" fill="${mix('#1b2248', 0.16)}"/>`;
    body += `<g${d.count ? ` class="up" style="animation-delay:${c * 10}ms"` : ''}><path d="M${pt(c, r + g, z)}L${pt(c + g, r + g, z)}L${pt(c + g, r + g)}L${pt(c, r + g)}Z" fill="${mix(f, -0.28)}"/><path d="M${pt(c + g, r, z)}L${pt(c + g, r + g, z)}L${pt(c + g, r + g)}L${pt(c + g, r)}Z" fill="${mix(f, -0.52)}"/><path d="M${pt(c, r, z)}L${pt(c + g, r, z)}L${pt(c + g, r + g, z)}L${pt(c, r + g, z)}Z" fill="${mix(f, 0.16)}"/></g>`;
  });
  let seen = '';
  for (let c = 0; c < cols; c += 1) {
    const m = days[Math.max(0, c * 7 - shift)]?.date.slice(5, 7);
    if (m && m !== seen) {
      if (c < cols - 2 && !(c === 0 && days[14 - shift].date.slice(5, 7) !== m)) body += text(ox + c * ax + 7 * bx - 6, oy + c * ay + 7 * by + 26, narrow ? 22 : 19, 't', C.mist, MONTHS[Number(m) - 1]);
      seen = m;
    }
  }
  const best = allDays.reduce((a, d) => (d.count > a.count ? d : a));
  const facts = [
    [allDays.reduce((a, d) => a + d.count, 0).toLocaleString('en-US'), 'contributions in a year'],
    [allDays.filter((d) => d.count).length, 'days with work'],
    [longestRun(allDays), 'days in a row'],
    [best.count, `on the best day, ${day(best.date)}`],
  ];
  facts.forEach(([big, small], i) => {
    const x = narrow ? 40 + (i % 2) * 330 : 56 + i * 298;
    const y = narrow ? 104 + Math.floor(i / 2) * 136 : 116;
    body += text(x - 3, y, narrow ? 78 : 88, 'h', i === 3 ? C.gold : C.ivory, big) + text(x, y + 36, narrow ? 25 : 22, 't', C.mist, small);
  });
  body += text(narrow ? W - 40 : 56, H - 34, narrow ? 22 : 19, 't', C.mist, `${narrow ? 'Last 26 weeks, c' : 'C'}ounted on ${day(allDays.at(-1).date)} ${allDays.at(-1).date.slice(0, 4)}`, narrow ? 'text-anchor="end"' : '');
  return svg(W, H, 'One year of contributions as a city: each day is a building, taller for more contributions',
    `${SKY}.up{animation:up .7s cubic-bezier(.2,.9,.3,1) both}@keyframes up{from{transform:translateY(26px);opacity:0}}`,
    `<rect width="${W}" height="${H}" rx="22" fill="${C.space}"/>${stars(W, H * 0.5, 45, 4242)}${body}`);
}

// ---------- technologies and languages ----------

function wall(narrow) {
  const W = narrow ? 720 : 1280;
  const per = narrow ? 5 : 10;
  const pad = narrow ? 24 : 40;
  const cell = (W - pad * 2) / per;
  const rh = narrow ? 138 : 132;
  const rows = Math.ceil(ICONS.length / per);
  const H = pad * 2 + rows * rh - 6;
  const body = ICONS.map((ic, i) => {
    const x = pad + (i % per) * cell;
    const y = pad + Math.floor(i / per) * rh;
    return `<rect x="${n(x + 5)}" y="${y}" width="${n(cell - 10)}" height="${rh - 10}" rx="16" fill="#141a3a"/><g class="ic" style="animation-delay:${((i % per) + Math.floor(i / per)) * 170}ms"><g transform="translate(${n(x + cell / 2 - 25)} ${y + 20}) scale(2.1)"><path d="${ic.path}" fill="${ic.color}"/></g></g>${text(x + cell / 2, y + rh - 26, narrow ? 21 : 18, 't', '#d5dbf0', ic.name, 'text-anchor="middle"')}`;
  }).join('');
  return svg(W, H, `Technologies: ${ICONS.map((i) => i.name).join(', ')}`,
    '.ic{animation:ic 5s ease-in-out infinite}@keyframes ic{0%,30%,100%{transform:none}12%{transform:translateY(-6px)}}',
    `<rect width="${W}" height="${H}" rx="22" fill="${C.space}"/>${body}`);
}

function languages(list, narrow) {
  const W = narrow ? 720 : 1280;
  const pad = narrow ? 36 : 56;
  const skip = new Set(['HTML', 'CSS', 'SCSS', 'TeX', 'Jupyter Notebook', 'Batchfile', 'Dockerfile', 'Mako', 'Liquid']);
  const sum = {};
  for (const r of list) for (const e of r.languages.edges) if (!skip.has(e.node.name)) sum[e.node.name] = (sum[e.node.name] || 0) + e.size;
  const all = Object.values(sum).reduce((a, b) => a + b, 0) || 1;
  const rows = Object.entries(sum).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const full = W - pad * 2;
  const per = narrow ? 2 : 4;
  let x = pad;
  let bar = '';
  let legend = '';
  rows.forEach(([name, size], i) => {
    const w = (size / all) * full;
    bar += `<rect x="${n(x)}" y="48" width="${n(w + 0.6)}" height="54" fill="${color(name)}"/>`;
    x += w;
    const lx = pad + (i % per) * (full / per);
    const ly = 160 + Math.floor(i / per) * 62;
    const p = (size / all) * 100;
    legend += `<circle cx="${lx + 11}" cy="${ly - 9}" r="11" fill="${color(name)}"/>${text(lx + 34, ly, 27, 'b', C.ivory, name)}${text(lx + full / per - (narrow ? 26 : 40), ly, 25, 't', C.mist, `${p < 1 ? '<1' : Math.round(p)}%`, 'text-anchor="end"')}`;
  });
  const H = 160 + Math.ceil(rows.length / per) * 62 - 20;
  return svg(W, H, 'Programming languages by share of code in the public repositories', '',
    `<defs><clipPath id="b"><rect x="${pad}" y="48" width="${full}" height="54" rx="14"/></clipPath></defs><rect width="${W}" height="${H}" rx="22" fill="${C.space}"/><g clip-path="url(#b)"><rect x="${pad}" y="48" width="${full}" height="54" fill="#232a4d"/>${bar}</g>${legend}`);
}

const button = (label, bg, ink, down) => {
  const w = Math.round(label.length * 14.6 + (down ? 96 : 60));
  return svg(w, 60, label, '', `<rect width="${w}" height="60" rx="30" fill="${bg}"/>${down ? `<path d="M36 18v20m-9-8l9 9 9-9M26 44h20" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${text(down ? w / 2 + 16 : w / 2, 39, 26, 'b', ink, label, 'text-anchor="middle"')}`);
};

// ---------- data ----------

async function load() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is missing');
  const query = `query($login:String!){user(login:$login){
    contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}
    repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC){nodes{name isFork languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'profile-page' },
    body: JSON.stringify({ query, variables: { login: LOGIN } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors || !json.data?.user) throw new Error(`GitHub answered ${res.status}: ${JSON.stringify(json.errors ?? json.message)}`);
  const u = json.data.user;
  const days = u.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
  if (days.length < 300) throw new Error(`Only ${days.length} days came back`);
  return { days, list: u.repositories.nodes };
}

const { days, list } = await load();
const found = Object.fromEntries(list.map((r) => [r.name, r.languages.edges]));
for (const r of list) if (r.name !== LOGIN && !REPOS.some((x) => x.repo === r.name)) console.warn(`No card yet for ${r.name}: add it to scripts/repos.mjs`);
for (const r of REPOS) if (!found[r.repo]) console.warn(`${r.repo} is no longer public: remove it from scripts/repos.mjs and the README`);
const sizes = Object.fromEntries(Object.entries(found).map(([k, e]) => [k, e.reduce((a, x) => a + x.size, 0)]));
const own = list.filter((r) => !r.isFork);

// Everything is drawn before anything is written, so a failure leaves the old pictures in place.
const files = {
  planets: hero(sizes, false), 'planets-narrow': hero(sizes, true),
  city: city(days, false), 'city-narrow': city(days, true),
  tools: wall(false), 'tools-narrow': wall(true),
  languages: languages(own, false), 'languages-narrow': languages(own, true),
  'link-linkedin': button('LinkedIn', '#0a66c2', '#ffffff'),
  'link-fiverr': button('Fiverr', '#11693f', '#ffffff'),
  'link-upwork': button('Upwork', '#2f6b12', '#ffffff'),
  'get-hamrah': button('Hamrah.apk', '#187556', '#ffffff', true),
  'get-sadaa': button('Sadaa.apk', '#19737d', '#ffffff', true),
  'get-alphacam-phone': button('AlphaCam for Android', '#3563cf', '#ffffff', true),
  'get-alphacam-pc': button('AlphaCam for Windows', '#2c4fae', '#ffffff', true),
  'get-rules': button('AGENT-RULES.md', '#b84a1e', '#ffffff', true),
  'get-sabz': button('Sabz-Plants.zip', '#4f7434', '#ffffff', true),
};
for (const r of REPOS) files[`repo-${r.name.toLowerCase().replace(/[^a-z]+/g, '-')}`] = card(r, found[r.repo] || []);
fs.mkdirSync(out, { recursive: true });
for (const [name, s] of Object.entries(files)) fs.writeFileSync(path.join(out, `${name}.svg`), s);
console.log(`${Object.keys(files).length} pictures, ${Math.round(Object.values(files).reduce((a, s) => a + s.length, 0) / 1024)} KB`);
