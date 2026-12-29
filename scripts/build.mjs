// Draws every picture of the profile page as a self-contained SVG.
// No dependencies. Needs Node 20 and a GitHub token in GITHUB_TOKEN.
//   node scripts/build.mjs            all pictures
//   node scripts/build.mjs --cards    only the pictures that need no data
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LOGIN = 'Muhammad-Hanzala103';
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'assets');

// ---------- shared parts ----------

const b64 = (file) => fs.readFileSync(path.join(here, file)).toString('base64');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const n = (x) => Math.round(x * 10) / 10;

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
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day = (iso) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;

const C = { night: '#0c1a1b', panel: '#13282a', ivory: '#f3efe4', mist: '#a9bfbd', teal: '#6fc7cf', dim: '#2b4b4e', red: '#ff5a4a' };

// ---------- the year as a recording ----------

function hero(days, narrow) {
  const W = narrow ? 720 : 1280;
  const H = narrow ? 860 : 620;
  const pad = narrow ? 40 : 56;
  const total = days.reduce((a, d) => a + d.count, 0);
  const mid = narrow ? 610 : 438;
  const amp = narrow ? 150 : 118;

  // One bar for each week.
  const bars = Array.from({ length: Math.ceil(days.length / 7) }, (_, i) => {
    const w = days.slice(i * 7, i * 7 + 7);
    return { date: w[0].date, count: w.reduce((a, d) => a + d.count, 0) };
  });
  const max = Math.max(1, ...bars.map((b) => b.count));
  const step = (W - pad * 2) / bars.length;
  const bw = step * 0.56;
  const shape = bars.map((b, i) => {
    const h = b.count ? 7 + Math.sqrt(b.count / max) * amp : 1;
    return `M${n(pad + i * step + bw / 2)} ${n(mid - h)}V${n(mid + h)}`;
  }).join('');
  const line = (color) => `<path d="${shape}" stroke="${color}" stroke-width="${n(bw)}" stroke-linecap="round" fill="none"/>`;

  let months = '';
  let last = days[0].date.slice(5, 7);
  let lastX = pad;
  bars.forEach((b, i) => {
    const m = b.date.slice(5, 7);
    const x = pad + i * step;
    if (m !== last && x < W - pad - 40 && x - lastX > (narrow ? 78 : 40)) {
      months += text(x, H - (narrow ? 58 : 44), narrow ? 26 : 22, 't', C.mist, MONTHS[Number(m) - 1]);
      lastX = x;
    }
    last = m;
  });

  const run = W - pad * 2;
  const css = `
.play{transform-box:fill-box;transform-origin:0 0;animation:play 26s linear infinite}
.head{animation:head 26s linear infinite}
.rec{animation:rec 1.6s ease-in-out infinite}
@keyframes play{0%,22%{transform:scaleX(1)}22.01%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@keyframes head{0%,22%{transform:translateX(0)}22.01%{transform:translateX(${-run}px)}100%{transform:translateX(0)}}
@keyframes rec{50%{opacity:.25}}`;

  const intro = narrow
    ? text(pad - 4, 130, 108, 'h', C.ivory, 'Muhammad') + text(pad - 4, 240, 108, 'h', C.ivory, 'Hanzala')
      + text(pad, 308, 33, 't', C.ivory, 'Android apps in Kotlin and Rust.')
      + text(pad, 352, 33, 't', C.ivory, 'Windows apps in C#. Islamabad.')
    : text(pad - 6, 158, 134, 'h', C.ivory, 'Muhammad Hanzala', `textLength="${W - pad * 2 + 6}" lengthAdjust="spacingAndGlyphs"`)
      + text(pad, 226, 32, 't', C.ivory, 'Android apps in Kotlin and Rust. Windows apps in C#. Made in Islamabad.');

  const cy = narrow ? 408 : 276;
  const body = `<defs><clipPath id="c"><rect class="play" x="${pad - 4}" y="0" width="${run + 8}" height="${H}"/></clipPath></defs>
<rect width="${W}" height="${H}" rx="20" fill="${C.night}"/>
${intro}
<circle class="rec" cx="${pad + 9}" cy="${cy - 8}" r="9" fill="${C.red}"/>
${text(pad + 30, cy, narrow ? 26 : 24, 't', C.mist, `One year on GitHub, played back: ${total.toLocaleString('en-US')} contributions`)}
${line(C.dim)}
<g clip-path="url(#c)">${line(C.teal)}</g>
<g class="head"><path d="M${W - pad} ${mid - amp - 14}V${mid + amp + 14}" stroke="${C.red}" stroke-width="3"/><circle cx="${W - pad}" cy="${mid - amp - 14}" r="8" fill="${C.red}"/></g>
${months}`;
  return svg(W, H, 'Muhammad Hanzala. Android apps in Kotlin and Rust, Windows apps in C#. A waveform of one year of contributions on GitHub.', css, body);
}

// ---------- figures ----------

const themes = {
  dark: { bg: '#0c1a1b', ink: '#f3efe4', soft: '#a9bfbd', track: '#1d3638', bar: '#6fc7cf', hot: '#ff5a4a', scale: ['#1a3032', '#24595e', '#3a8d95', '#6fc7cf', '#ff5a4a'] },
  light: { bg: '#eaf2f1', ink: '#0c1a1b', soft: '#46605f', track: '#d3e1df', bar: '#0f6a72', hot: '#d2341f', scale: ['#d3e1df', '#9cc8ca', '#4f9ea5', '#0f6a72', '#d2341f'] },
};

function longestRun(days) {
  let best = 0;
  let now = 0;
  for (const d of days) { now = d.count ? now + 1 : 0; best = Math.max(best, now); }
  return best;
}

function year(days, theme, narrow) {
  const T = themes[theme];
  const W = narrow ? 720 : 1280;
  const pad = narrow ? 36 : 56;
  const best = days.reduce((a, d) => (d.count > a.count ? d : a));
  const facts = [
    [days.reduce((a, d) => a + d.count, 0).toLocaleString('en-US'), 'contributions in a year'],
    [days.filter((d) => d.count).length, 'days with work on GitHub'],
    [longestRun(days), 'days in the longest run'],
    [best.count, `on the best day, ${day(best.date)}`],
  ];
  let body = '';
  const fs1 = narrow ? 84 : 92;
  facts.forEach(([big, small], i) => {
    const x = narrow ? pad + (i % 2) * 330 : pad + i * 298;
    const y = narrow ? 108 + Math.floor(i / 2) * 150 : 122;
    body += text(x - 3, y, fs1, 'h', i === 3 ? T.hot : T.ink, big) + text(x, y + 38, narrow ? 25 : 22, 't', T.soft, small);
  });

  // Calendar: a wide screen shows the year, a phone its last 26 weeks.
  const shift = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let cells = days.map((d, i) => ({ ...d, col: Math.floor((i + shift) / 7), row: (i + shift) % 7 }));
  const lastCol = cells.at(-1).col;
  const first = narrow ? Math.max(0, lastCol - 25) : 0;
  cells = cells.filter((c) => c.col >= first);
  const cols = lastCol - first + 1;
  const step = (W - pad * 2) / cols;
  const size = step * 0.8;
  const top = narrow ? 370 : 232;
  const level = (c) => (c === 0 ? 0 : c < 4 ? 1 : c < 12 ? 2 : c < 30 ? 3 : 4);
  let seen = '';
  const labels = [];
  for (const c of cells) {
    const x = pad + (c.col - first) * step;
    const m = c.date.slice(0, 7);
    if (c.row === 0 && m !== seen) {
      if (x < W - pad - 36) labels.push([x, MONTHS[Number(m.slice(5)) - 1]]);
      seen = m;
    }
    body += `<rect x="${n(x)}" y="${n(top + c.row * step)}" width="${n(size)}" height="${n(size)}" rx="${n(size * 0.24)}" fill="${T.scale[level(c.count)]}"/>`;
  }
  // A month that has almost no room before the next one goes without a label.
  labels.filter(([x], i) => !labels[i + 1] || labels[i + 1][0] - x > 50)
    .forEach(([x, m]) => { body += text(x, top - 14, narrow ? 24 : 20, 't', T.soft, m); });
  const foot = top + 7 * step + (narrow ? 34 : 30);
  body += text(W - pad, foot, narrow ? 24 : 20, 't', T.soft, `Counted on ${day(days.at(-1).date)} ${days.at(-1).date.slice(0, 4)}`, 'text-anchor="end"');
  const H = Math.round(foot + (narrow ? 30 : 34));
  return svg(W, H, 'Contributions on GitHub in the last twelve months', '', `<rect width="${W}" height="${H}" rx="20" fill="${T.bg}"/>${body}`);
}

function languages(repos, theme, narrow) {
  const T = themes[theme];
  const W = narrow ? 720 : 1280;
  const pad = narrow ? 36 : 56;
  const skip = new Set(['HTML', 'CSS', 'SCSS', 'TeX', 'Jupyter Notebook', 'Batchfile', 'Dockerfile', 'Mako', 'Liquid']);
  const sum = {};
  const used = {};
  for (const r of repos) {
    for (const e of r.languages.edges) {
      if (skip.has(e.node.name)) continue;
      sum[e.node.name] = (sum[e.node.name] || 0) + e.size;
      used[e.node.name] = (used[e.node.name] || 0) + 1;
    }
  }
  const all = Object.values(sum).reduce((a, b) => a + b, 0) || 1;
  const rows = Object.entries(sum).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = rows[0]?.[1] || 1;
  const rh = narrow ? 58 : 50;
  const top = narrow ? 128 : 124;
  const label = narrow ? 180 : 210;
  const right = narrow ? 246 : 270;
  const css = `.g{transform-box:fill-box;transform-origin:0 0;animation:g 1.1s cubic-bezier(.2,.8,.2,1) both}@keyframes g{from{transform:scaleX(0)}}`;
  let body = text(pad - 2, narrow ? 68 : 74, narrow ? 42 : 46, 'h', T.ink, 'What the public code is written in');
  rows.forEach(([name, size], i) => {
    const y = top + i * rh;
    const full = W - pad * 2 - label - right;
    const p = (size / all) * 100;
    body += text(pad, y + 25, narrow ? 27 : 25, 'b', T.ink, name)
      + `<rect x="${pad + label}" y="${y + 4}" width="${full}" height="26" rx="5" fill="${T.track}"/>`
      + `<rect class="g" style="animation-delay:${i * 70}ms" x="${pad + label}" y="${y + 4}" width="${n(Math.max(6, (size / max) * full))}" height="26" rx="5" fill="${i ? T.bar : T.hot}"/>`
      + text(W - pad, y + 25, narrow ? 24 : 22, 't', T.soft, `${p < 1 ? 'under 1' : Math.round(p)}%, ${used[name]} ${used[name] === 1 ? 'project' : 'projects'}`, 'text-anchor="end"');
  });
  const H = top + rows.length * rh + (narrow ? 20 : 26);
  return svg(W, H, 'Programming languages by size of code in public repositories', css, `<rect width="${W}" height="${H}" rx="20" fill="${T.bg}"/>${body}`);
}

// ---------- project cards, 800 x 520 ----------

const card = (title, bg, ink, name, lines, css, art) => svg(800, 520, title, css,
  `<defs><clipPath id="k"><rect width="800" height="520" rx="24"/></clipPath></defs>
<g clip-path="url(#k)"><rect width="800" height="520" fill="${bg}"/>${art}
${[name].flat().map((l, i) => text(44, 104 + i * 80, 80, 'h', ink, l)).join('')}
${lines.map((l, i) => text(48, 156 + ([name].flat().length - 1) * 80 + i * 38, 30, 't', ink, l)).join('')}</g>`);

function cards() {
  const wave = Array.from({ length: 34 }, (_, i) => {
    const h = 12 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 74;
    return `<rect class="w" style="animation-delay:${-(i * 137) % 1900}ms" x="${48 + i * 12.4}" y="${n(400 - h)}" width="6.4" height="${n(h * 2)}" rx="3.2" fill="${i < 21 ? '#6fc7cf' : '#2f5d62'}"/>`;
  }).join('');

  const books = [
    [44, 210, '#e9b44c'], [58, 178, '#f3e3cf'], [40, 232, '#c8553d'], [66, 196, '#f3e3cf'], [48, 220, '#3f7d6e'], [38, 170, '#e9b44c'],
    [70, 236, '#f3e3cf'], [46, 188, '#c8553d'], [54, 214, '#3f7d6e'], [42, 240, '#f3e3cf'], [62, 182, '#e9b44c'], [48, 226, '#c8553d'],
  ];
  let bx = 48;
  const shelf = books.map(([w, h, f], i) => {
    const y = 462 - h;
    const s = `<g${i === 6 ? ' class="pull"' : ''}><rect x="${bx}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}"/><rect x="${bx + w * 0.72}" y="${y}" width="${n(w * 0.28)}" height="${h}" rx="4" fill="#2a0f16" opacity=".16"/><rect x="${bx + 9}" y="${y + 24}" width="${w - 18}" height="5" fill="#3a1620" opacity=".55"/><rect x="${bx + 9}" y="${y + h - 36}" width="${w - 18}" height="5" fill="#3a1620" opacity=".55"/></g>`;
    bx += w + 6;
    return s;
  }).join('');

  const checks = [['API key in config.js', 0], ['No .env file inside', 1], ['No database inside', 1], ['No phone numbers', 1]];

  return {
    'card-hamrah': card('Hamrah: prayer, Quran and family groups for Android', '#0a3b2e', '#f6f1e1', 'Hamrah',
      ['Prayer times, Quran, hadith', 'and family groups.', 'No ads, no tracking.'],
      '.f{animation:f 7s ease-in-out infinite}.s{animation:s 4s ease-in-out infinite}@keyframes f{50%{transform:translateY(-14px)}}@keyframes s{50%{opacity:.25}}',
      `<circle cx="590" cy="310" r="330" fill="#0f4b3a"/><circle cx="590" cy="310" r="236" fill="#145c47"/>
${[[380, 60], [742, 92], [690, 44], [440, 470], [350, 410], [758, 470]].map(([x, y], i) => `<circle class="s" style="animation-delay:${-i * 700}ms" cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#e7c35a"/>`).join('')}
<image class="f" x="410" y="130" width="360" height="360" href="data:image/webp;base64,${b64('art/hamrah.webp')}"/>`),

    'card-sadaa': card('Sadaa: sound recorder for Android with studio filters', '#0f2f33', '#f1f6f4', 'Sadaa',
      ['A sound recorder with', 'studio filters. Three hours', 'in about 20 MB.'],
      '.w{transform-box:fill-box;transform-origin:center;animation:w 1.9s ease-in-out infinite}@keyframes w{50%{transform:scaleY(.45)}}',
      `${wave}<g transform="translate(522 52) rotate(6)"><rect x="-12" y="-12" width="274" height="580" rx="36" fill="#050b0c"/><clipPath id="p"><rect width="250" height="556" rx="26"/></clipPath><image clip-path="url(#p)" width="250" height="556" preserveAspectRatio="xMidYMin slice" href="data:image/webp;base64,${b64('art/sadaa.webp')}"/></g>`),

    'card-alphacam': card('AlphaCam: an Android phone as a webcam and microphone for Windows', '#13224a', '#f2f4fb', 'AlphaCam',
      ['Your phone becomes the webcam', 'and microphone of your PC.'],
      '.d{stroke-dasharray:4 20;animation:d 1.1s linear infinite}@keyframes d{to{stroke-dashoffset:-24}}.l{animation:l 1.6s ease-in-out infinite}@keyframes l{50%{opacity:.3}}',
      `<rect y="438" width="800" height="82" fill="#0c1736"/>
<rect x="352" y="222" width="410" height="282" rx="14" fill="#060b18"/><image x="362" y="232" width="390" height="262" preserveAspectRatio="xMidYMid slice" href="data:image/png;base64,${b64('art/alphacam.png')}"/>
<path class="d" d="M196 330C250 290 296 300 346 340" fill="none" stroke="#58e0b0" stroke-width="8" stroke-linecap="round"/>
<rect x="56" y="236" width="138" height="262" rx="24" fill="#060b18"/><rect x="64" y="244" width="122" height="246" rx="17" fill="#24386f"/>
<rect x="74" y="254" width="56" height="78" rx="16" fill="#0c1736"/><circle cx="102" cy="276" r="14" fill="#060b18"/><circle cx="102" cy="276" r="6.5" fill="#58a6e0"/><circle cx="102" cy="311" r="14" fill="#060b18"/><circle cx="102" cy="311" r="6.5" fill="#58a6e0"/><circle class="l" cx="152" cy="272" r="7" fill="#ff8f73"/>`),

    'card-library': card('Ilm o Kutub: library management for Windows', '#4a1524', '#fbeee0', 'Ilm o Kutub',
      ['Runs a university library on Windows:', 'loans, fines, clearance, 17 reports.'],
      '.pull{animation:u 6s ease-in-out infinite}@keyframes u{0%,55%,100%{transform:none}70%,85%{transform:translateY(-20px)}}',
      `<rect y="462" width="800" height="58" fill="#2e0b15"/><rect y="462" width="800" height="9" fill="#7a2c3e"/>${shelf}`),

    'card-rules': card('AI Agent Rules: one file that keeps AI coding agents careful', '#f4c430', '#1b1a12', 'AI Agent Rules',
      ['One file that teaches any coding', 'agent to push safely.'],
      '',
      `<rect x="48" y="238" width="704" height="310" rx="18" fill="#1b1a12"/>${checks.map(([s, ok], i) => {
        const y = 292 + i * 58;
        return (ok ? `<circle cx="92" cy="${y - 9}" r="16" fill="#58c08a"/><path d="M84 ${y - 9}l6 7 11-13" fill="none" stroke="#1b1a12" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<circle cx="92" cy="${y - 9}" r="16" fill="#ff5a4a"/><path d="M85 ${y - 16}l14 14m0-14l-14 14" stroke="#1b1a12" stroke-width="4" stroke-linecap="round"/>`)
          + text(126, y, 30, 't', '#fbf6e3', s) + text(716, y, 28, 'b', ok ? '#58c08a' : '#ff5a4a', ok ? 'clean' : 'STOP', 'text-anchor="end"');
      }).join('')}`),

    'card-sabz': card('Sabz Plants: an online plant shop in React', '#d9c8b8', '#14213d', ['Sabz', 'Plants'],
      ['A React shop that', 'picks plants for', 'your light.'], '',
      `<defs><linearGradient id="e"><stop offset="0" stop-color="#000"/><stop offset=".14" stop-color="#fff"/></linearGradient><mask id="m"><rect x="312" width="488" height="520" fill="url(#e)"/></mask><linearGradient id="v" x2="0" y2="1"><stop offset="0" stop-color="#d8c8bb"/><stop offset="1" stop-color="#cbb7a8"/></linearGradient></defs><rect width="800" height="520" fill="url(#v)"/><image mask="url(#m)" x="312" width="488" height="520" href="data:image/jpeg;base64,${b64('art/sabz.jpg')}"/>`),
  };
}

const button = (label, bg, ink) => {
  const w = Math.round(label.length * 15.5 + 60);
  return svg(w, 60, label, '', `<rect width="${w}" height="60" rx="30" fill="${bg}"/>${text(w / 2, 39, 26, 'b', ink, label, 'text-anchor="middle"')}`);
};

// ---------- data ----------

async function load() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is missing');
  const query = `query($login:String!){user(login:$login){
    contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}
    repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{name languages(first:20){edges{size node{name}}}}}}}`;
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
  return { days, repos: u.repositories.nodes };
}

// Everything is drawn before anything is written, so a failure leaves the old pictures in place.
const files = {
  ...cards(),
  'link-linkedin': button('LinkedIn', '#0a66c2', '#ffffff'),
  'link-email': button('Email', '#d2341f', '#ffffff'),
  'link-fiverr': button('Fiverr', '#11693f', '#ffffff'),
  'link-upwork': button('Upwork', '#2f6b12', '#ffffff'),
};
if (!process.argv.includes('--cards')) {
  const { days, repos } = await load();
  files.hero = hero(days, false);
  files['hero-narrow'] = hero(days, true);
  for (const t of ['dark', 'light']) {
    files[`year-${t}`] = year(days, t, false);
    files[`year-${t}-narrow`] = year(days, t, true);
    files[`languages-${t}`] = languages(repos, t, false);
    files[`languages-${t}-narrow`] = languages(repos, t, true);
  }
}
fs.mkdirSync(out, { recursive: true });
for (const [name, s] of Object.entries(files)) fs.writeFileSync(path.join(out, `${name}.svg`), s);
console.log(`${Object.keys(files).length} pictures, ${Math.round(Object.values(files).reduce((a, s) => a + s.length, 0) / 1024)} KB`);
