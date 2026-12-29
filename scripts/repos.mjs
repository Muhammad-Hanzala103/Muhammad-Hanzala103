// What the page says about each public repository, and the picture on its card.
// Every picture lives in a box of 300 x 300 with its corner at 0,0.

const R = (x, y, w, h, r, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
const O = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const L = (d, s, w, extra = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const delay = (i, ms) => `style="animation-delay:${-i * ms}ms"`;

export const groups = {
  android: 'Android',
  windows: 'Windows and .NET',
  web: 'Web',
  ai: 'AI',
  lab: 'Games, security and tools',
};

export const repos = (b64) => [
  {
    repo: 'hamrah', name: 'Hamrah', group: 'android', hue: '#1f8f68',
    lines: ['Prayer times, Quran, hadith', 'and family groups. Four', 'languages, no ads.'],
    art: `${O(150, 150, 140, '#1f8f68', 'opacity=".28"')}<image class="float" x="0" y="0" width="300" height="300" href="data:image/webp;base64,${b64('art/hamrah.webp')}"/>`,
  },
  {
    repo: 'sadaa', name: 'Sadaa', group: 'android', hue: '#2a9aa6',
    lines: ['Sound recorder with 13 studio', 'filters. Three hours in', 'about 20 MB.'],
    art: `<g transform="translate(62 6) rotate(5)">${R(-9, -9, 198, 420, 27, '#04090a')}<clipPath id="p"><rect width="180" height="400" rx="19"/></clipPath><image clip-path="url(#p)" width="180" height="400" preserveAspectRatio="xMidYMin slice" href="data:image/webp;base64,${b64('art/sadaa.webp')}"/></g>`,
  },
  {
    repo: 'AlphaCam', name: 'AlphaCam', group: 'android', hue: '#3f6fe0',
    lines: ['Your phone becomes the', 'webcam and microphone', 'of a Windows PC.'],
    art: `${R(86, 60, 214, 150, 10, '#04081a')}<image x="92" y="66" width="202" height="138" preserveAspectRatio="xMidYMid slice" href="data:image/png;base64,${b64('art/alphacam.png')}"/>${R(168, 210, 50, 24, 0, '#0b1433')}${R(140, 232, 106, 10, 5, '#0b1433')}
${R(0, 118, 84, 166, 16, '#04081a')}${R(5, 123, 74, 156, 12, '#3f6fe0')}${R(12, 130, 34, 50, 10, '#04081a')}${O(29, 144, 9, '#8fd0ff')}${O(29, 166, 9, '#8fd0ff')}${O(62, 142, 5, '#ff8f73', 'class="blink"')}${L('M42 104C46 60 60 40 82 34', '#58e0b0', 6, 'class="flow"')}`,
  },
  {
    repo: 'Smart_Campus_Navigation_Safety_Assistant-Mobile-App-', name: 'Smart Campus', group: 'android', hue: '#e0823a',
    lines: ['Finds the way across campus,', 'reports incidents and calls', 'for help with one tap.'],
    art: `${R(10, 40, 280, 226, 22, '#26323f')}${R(30, 60, 84, 66, 8, '#3c4f5f')}${R(188, 60, 82, 92, 8, '#3c4f5f')}${R(30, 176, 104, 70, 8, '#3c4f5f')}${R(204, 192, 66, 54, 8, '#4d8a62')}${L('M52 150H150V104H172V172H232', '#ffd9a8', 7, 'class="flow"')}${O(52, 150, 11, '#f3efe4')}<g class="float"><path d="M232 172C206 138 204 122 204 112a28 28 0 0 1 56 0C260 122 258 138 232 172Z" fill="#ff5a4a"/>${O(232, 112, 11, '#f3efe4')}</g>`,
  },
  {
    repo: 'University-Library-Management-system', name: 'Ilm o Kutub', group: 'windows', hue: '#b8405e',
    lines: ['Runs a university library:', 'loans, fines, clearance and', '17 reports. 475 tests.'],
    art: `${[[30, 190, '#e9b44c'], [36, 160, '#f3e3cf'], [28, 206, '#e0644a'], [40, 178, '#f3e3cf'], [30, 196, '#4b9a86'], [34, 168, '#e9b44c'], [38, 204, '#f3e3cf']].reduce((a, [w, h, f], i) => {
      a.s += `<g ${i === 4 ? 'class="float"' : ''}>${R(a.x, 262 - h, w, h, 4, f)}${R(a.x + w * 0.72, 262 - h, w * 0.28, h, 4, '#1a0710', 'opacity=".2"')}${R(a.x + 6, 262 - h + 20, w - 12, 5, 0, '#1a0710', 'opacity=".5"')}</g>`;
      a.x += w + 5; return a;
    }, { x: 14, s: '' }).s}${R(0, 262, 300, 12, 4, '#6d2438')}`,
  },
  {
    repo: 'Hostel-Management-System-', name: 'Hostel Manager', group: 'windows', hue: '#8a63e8',
    lines: ['Rooms, payments, visitors and', 'leave, in a console app with', 'a web dashboard.'],
    art: `${R(50, 34, 200, 236, 8, '#4a3a86')}${R(50, 34, 200, 18, 8, '#8a63e8')}${Array.from({ length: 15 }, (_, i) => R(72 + (i % 3) * 56, 70 + Math.floor(i / 3) * 32, 40, 20, 3, [1, 3, 5, 8, 9, 13].includes(i) ? '#ffd36b' : '#241b4a', [3, 8, 13].includes(i) ? `class="blink" ${delay(i, 300)}` : '')).join('')}${R(130, 230, 40, 40, 4, '#ffd36b')}${R(20, 270, 260, 10, 5, '#241b4a')}`,
  },
  {
    repo: 'Open-Ended-Lab', name: 'Task Manager', group: 'windows', hue: '#3a9bd8',
    lines: ['Tasks with a web page and an', 'API, in containers with', 'SQL Server.'],
    art: `${[0, 1, 2].map((c) => R(12 + c * 96, 40, 86, 226, 12, '#1c3a55')).join('')}${[[0, 58, '#ffd36b'], [0, 112, '#8fd0ff'], [1, 58, '#ff8f73'], [2, 58, '#58c08a'], [2, 112, '#58c08a'], [2, 166, '#58c08a']].map(([c, y, f], i) => `<g ${i === 1 ? 'class="slide"' : ''}>${R(20 + c * 96, y, 70, 44, 7, '#f3efe4')}${R(28 + c * 96, y + 10, 28, 7, 3, f)}${R(28 + c * 96, y + 24, 52, 6, 3, '#b9c6cc')}</g>`).join('')}`,
  },
  {
    repo: 'Quiz', name: 'Employee Records', group: 'windows', hue: '#5f79d9',
    lines: ['Add, edit and list employees', 'with checked forms, in', 'ASP.NET Core MVC.'],
    art: `${R(16, 44, 268, 216, 14, '#f3efe4')}${R(16, 44, 268, 42, 14, '#5f79d9')}${[0, 1, 2, 3].map((i) => `${O(46, 112 + i * 38, 12, ['#e0823a', '#1f8f68', '#b8405e', '#8a63e8'][i])}${R(70, 102 + i * 38, 92, 8, 4, '#33415f')}${R(70, 116 + i * 38, 60, 6, 3, '#a9b4cc')}${R(218, 102 + i * 38, 44, 20, 10, i === 1 ? '#5f79d9' : '#d5dcee', i === 1 ? 'class="blink"' : '')}`).join('')}`,
  },
  {
    repo: 'PharmaNotes', name: 'PharmaNotes', group: 'web', hue: '#17a398',
    lines: ['Notes, flashcards, questions', 'and timed mock exams for', 'pharmacy students.'],
    art: `${R(60, 40, 170, 214, 12, '#0c5f59', 'transform="rotate(-9 145 147)"')}${R(74, 40, 170, 214, 12, '#f3efe4')}${[80, 100, 120].map((y, i) => R(96, y, [120, 126, 84][i], 8, 4, '#9cc8c3')).join('')}<g class="float" transform="rotate(-38 170 196)">${R(92, 164, 156, 64, 32, '#f7f4ec')}<path d="M170 164H216a32 32 0 0 1 0 64H170Z" fill="#ff5a4a"/>${R(116, 174, 100, 10, 5, '#ffffff', 'opacity=".55"')}</g>`,
  },
  {
    repo: 'sabz-plants', name: 'Sabz Plants', group: 'web', hue: '#7aa05a',
    lines: ['A plant shop in React that', 'picks plants for the light', 'in your room.'],
    art: `<clipPath id="p"><rect width="300" height="300" rx="150"/></clipPath><image clip-path="url(#p)" width="300" height="300" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${b64('art/sabz.jpg')}"/>`,
  },
  {
    repo: 'Ecommerce-Store', name: 'Ecommerce Store', group: 'web', hue: '#d9508a',
    lines: ['Products, cart, checkout and', 'an admin area, with React', 'and Supabase.'],
    art: `<g class="float">${L('M104 116V84a46 46 0 0 1 92 0v32', '#f3efe4', 11)}<path d="M56 104H244L260 268H40Z" fill="#d9508a"/><path d="M196 104H244L260 268H204Z" fill="#a5316a"/>${O(104, 132, 8, '#f3efe4')}${O(196, 132, 8, '#f3efe4')}${L('M116 196l24 24 46-50', '#f3efe4', 12)}</g>`,
  },
  {
    repo: 'Muhammad-Hanzala103.github.io', name: 'Aether Studio', group: 'web', hue: '#c9a25b',
    lines: ['A shop for desk hardware, with', 'a Shopify theme. Runs on', 'GitHub Pages.'],
    art: `${R(76, 26, 148, 248, 20, '#2b2620')}${R(76, 26, 26, 248, 20, '#47402f')}${O(150, 90, 34, '#c9a25b')}${O(150, 90, 22, '#17140f')}${O(150, 90, 8, '#c9a25b')}${O(150, 194, 56, '#c9a25b')}${O(150, 194, 44, '#17140f')}${O(150, 194, 22, '#47402f', 'class="beat"')}${L('M248 150a60 60 0 0 1 0 88M270 128a92 92 0 0 1 0 132', '#c9a25b', 6, 'class="blink"')}`,
  },
  {
    repo: 'Vision-Forge-AI-PRO', name: 'VisionForge AI', group: 'ai', hue: '#e8b62c',
    lines: ['Finds and follows objects in', 'webcam, video and images', 'with YOLO.'],
    art: `${R(10, 40, 280, 220, 14, '#1d2a33')}<path d="M10 216H290V246a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14Z" fill="#33454f"/><path d="M44 206l14-36h66l22 36h16v28H34v-28Z" fill="#ff5a4a"/>${O(68, 234, 15, '#0b1114')}${O(132, 234, 15, '#0b1114')}${O(228, 112, 17, '#f0c8a0')}<path d="M202 224v-62a26 26 0 0 1 52 0v62Z" fill="#6fc7cf"/><g class="blink">${L('M26 178v-20h20M150 158h20v20M170 236v20h-20M46 256H26v-20', '#e8b62c', 5)}${L('M192 104V84h18M248 84h18v20M266 216v18h-18M210 234h-18v-18', '#58e0b0', 5)}</g>${R(14, 60, 272, 3, 1, '#e8b62c', 'class="scan"')}`,
  },
  {
    repo: 'ai-chatbot-builder', name: 'Chatbot Builder', group: 'ai', hue: '#6d6bf0',
    lines: ['Turns your documents into a', 'support chatbot that sits on', 'your website.'],
    art: `<path d="M20 50h190a18 18 0 0 1 18 18v66a18 18 0 0 1-18 18H70l-34 28v-28H20a18 18 0 0 1-18-18V68a18 18 0 0 1 18-18Z" fill="#f3efe4"/>${R(26, 78, 150, 10, 5, '#a9a8e8')}${R(26, 102, 110, 10, 5, '#a9a8e8')}<path d="M282 158H122a18 18 0 0 0-18 18v52a18 18 0 0 0 18 18h118l32 28v-28h10a18 18 0 0 0 18-18v-52a18 18 0 0 0-18-18Z" fill="#6d6bf0"/>${[0, 1, 2].map((i) => O(168 + i * 34, 202, 10, '#f3efe4', `class="hop" ${delay(3 - i, 160)}`)).join('')}`,
  },
  {
    repo: 'ai-agent-rules', name: 'AI Agent Rules', group: 'ai', hue: '#e06a3a',
    lines: ['One file that teaches coding', 'agents to push safely and', 'keep keys private.'],
    art: `<path d="M56 24H196l52 52V276H56Z" fill="#f3efe4"/><path d="M196 24l52 52h-52Z" fill="#c9bfa8"/>${[0, 1, 2, 3].map((i) => `${O(88, 116 + i * 40, 12, i ? '#3fae78' : '#ff5a4a')}${i ? L(`M82 ${116 + i * 40}l5 5 8-10`, '#fff', 4) : L('M83 111l10 10m0-10l-10 10', '#fff', 4)}${R(112, 111 + i * 40, [96, 108, 78, 100][i], 9, 4, '#8b8570')}`).join('')}<g class="float"><path d="M226 150l52 18v36c0 34-24 54-52 64-28-10-52-30-52-64v-36Z" fill="#e06a3a"/>${L('M204 208l16 17 30-34', '#fff', 9)}</g>`,
  },
  {
    repo: 'Cheesy-Burgur-SaaS-Text-To-Speach-Speach-to-Text-agent-', name: 'Cheesy Burger', group: 'ai', hue: '#f0932b',
    lines: ['A burger shop that takes', 'orders by voice, with order', 'tracking. Built on a fork.'],
    art: `<path d="M50 132a100 78 0 0 1 200 0Z" fill="#e79a45"/>${[[104, 92], [150, 76], [194, 94], [132, 112], [172, 114]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#fbe6bd"/>`).join('')}<path d="M44 140h212q0 18-18 18t-18 10-20 0-20 0-20 0-20 0-20 0-20 0-18-10-18-10q-20 0-20-8Z" fill="#6cb353"/><path d="M52 164h196l-30 24-20-12-26 22-24-20Z" fill="#ffd043"/>${R(50, 182, 200, 32, 16, '#6e3a24')}<path d="M54 220h192v12a34 34 0 0 1-34 34H88a34 34 0 0 1-34-34Z" fill="#e79a45"/>${L('M268 96a50 50 0 0 1 0 60M286 78a80 80 0 0 1 0 96', '#ffd043', 7, 'class="blink"')}`,
  },
  {
    repo: 'Subway-Surfing-Game', name: 'Subway Runner', group: 'lab', hue: '#ef5350',
    lines: ['Endless runner in 3D with', 'daily challenges and a shop,', 'in Python and OpenGL.'],
    art: `<path d="M118 110h64l118 170H0Z" fill="#3b2f3a"/>${L('M136 112L70 278M164 112l66 166', '#c9bcc6', 6)}${[0, 1, 2, 3].map((i) => R(120 - i * 20, 132 + i * 38, 60 + i * 40, 5 + i * 2, 2, '#8a6a52')).join('')}<g class="beat">${R(96, 40, 108, 124, 18, '#ef5350')}${R(108, 56, 84, 44, 8, '#bfe6f5')}${R(96, 112, 108, 12, 0, '#ffd043')}${O(116, 142, 8, '#fff6cf')}${O(184, 142, 8, '#fff6cf')}</g>${[0, 1, 2].map((i) => O(244 + i * 8, 176 + i * 34, 9 + i * 3, '#ffd043', `class="blink" ${delay(i, 260)}`)).join('')}`,
  },
  {
    repo: 'Cyber', name: 'Wireless Security Lab', group: 'lab', hue: '#35c46a',
    lines: ['Shows how attacks on Wi-Fi', 'work and how to defend', 'against them.'],
    art: `${[130, 96, 62].map((r, i) => L(`M${150 - r} ${168 - r * 0.42}A${r * 1.08} ${r * 1.08} 0 0 1 ${150 + r} ${168 - r * 0.42}`, '#35c46a', 13, `class="blink" ${delay(i, 260)}`)).join('')}${L('M124 196v-22a26 26 0 0 1 52 0v22', '#f3efe4', 10)}${R(102, 192, 96, 78, 12, '#f3efe4')}${O(150, 224, 10, '#12351f')}${R(146, 226, 8, 24, 3, '#12351f')}`,
  },
  {
    repo: 'Library', name: 'Library on the Web', group: 'lab', hue: '#4b8bd0',
    lines: ['Catalogue, loans, roles and', 'backup for a library, in', 'Python and FastAPI.'],
    art: `${R(10, 44, 280, 214, 14, '#f3efe4')}${R(10, 44, 280, 34, 14, '#4b8bd0')}${[0, 1, 2].map((i) => O(32 + i * 20, 61, 6, '#f3efe4')).join('')}<g class="float"><path d="M150 122c-28-20-66-20-88-10v102c22-10 60-10 88 10Z" fill="#8fb9e6"/><path d="M150 122c28-20 66-20 88-10v102c-22-10-60-10-88 10Z" fill="#4b8bd0"/>${L('M80 134c16-4 34-2 50 6M80 158c16-4 34-2 50 6', '#f3efe4', 5)}${L('M220 134c-16-4-34-2-50 6M220 158c-16-4-34-2-50 6', '#dcebfa', 5)}</g>`,
  },
  {
    repo: 'unlock_phone', name: 'Media Rescue', group: 'lab', hue: '#a0a7b8',
    lines: ['Reads raw USB drives, finds', 'lost videos and photos, and', 'repairs broken MP4 files.'],
    art: `<g transform="rotate(-10 150 150)">${R(20, 84, 176, 92, 12, '#a0a7b8')}${R(20, 84, 176, 26, 12, '#c4cad8')}${R(196, 98, 62, 64, 4, '#e6e9f0')}${R(222, 112, 18, 12, 1, '#5a6172')}${R(222, 136, 18, 12, 1, '#5a6172')}${O(46, 144, 8, '#58e0b0', 'class="blink"')}</g><g class="float">${R(110, 170, 160, 100, 10, '#1d2230')}${[0, 1, 2, 3, 4].map((i) => R(122 + i * 30, 178, 16, 10, 2, '#f3efe4') + R(122 + i * 30, 252, 16, 10, 2, '#f3efe4')).join('')}<path d="M174 200l40 20-40 20Z" fill="#ff5a4a"/></g>`,
  },
];
