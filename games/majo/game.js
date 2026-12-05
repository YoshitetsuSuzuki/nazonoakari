/* 魔女の薬屋、店じまい — シナリオ */

/* ============ 小道具 ============ */
let mjSeed = 7;
const mjRnd = () => (mjSeed = (mjSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;

/* 薬びん（背景用の小さなもの） */
function bgBottle(x, base, c, kind, s = 1) {
  const hl = `fill="#fff" opacity=".35"`;
  if (kind === 0) { // まるいフラスコ
    const r = 17 * s;
    return `<rect x="${x - 5 * s}" y="${base - r * 2 - 16 * s}" width="${10 * s}" height="${18 * s}" fill="${c}" opacity=".8"/>
      <rect x="${x - 6 * s}" y="${base - r * 2 - 22 * s}" width="${12 * s}" height="${7 * s}" rx="2" fill="#a4774b"/>
      <circle cx="${x}" cy="${base - r}" r="${r}" fill="${c}"/><ellipse cx="${x - r * .4}" cy="${base - r * 1.3}" rx="${r * .25}" ry="${r * .4}" ${hl}/>
      <path d="M${x - r * .9} ${base - r * .7} Q${x} ${base - r * .4} ${x + r * .9} ${base - r * .7}" stroke="#fff" stroke-width="1.5" fill="none" opacity=".35"/>`;
  }
  if (kind === 1) { // 背の高いびん
    const h = 54 * s, w = 20 * s;
    return `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" rx="${5 * s}" fill="${c}"/>
      <path d="M${x - w / 2 + 2} ${base - h} Q${x} ${base - h - 12 * s} ${x + w / 2 - 2} ${base - h}Z" fill="${c}"/>
      <rect x="${x - 4 * s}" y="${base - h - 18 * s}" width="${8 * s}" height="${10 * s}" rx="2" fill="#a4774b"/>
      <rect x="${x - w / 2 + 3}" y="${base - h * .55}" width="${w - 6}" height="${h * .26}" fill="#f6ecd2"/>
      <rect x="${x - w / 2 + 3}" y="${base - h + 5}" width="${w * .18}" height="${h - 12}" ${hl}/>`;
  }
  if (kind === 2) { // つぼ
    const w = 30 * s, h = 34 * s;
    return `<path d="M${x - w / 2} ${base} Q${x - w * .62} ${base - h * .6} ${x - w * .3} ${base - h} L${x + w * .3} ${base - h} Q${x + w * .62} ${base - h * .6} ${x + w / 2} ${base}Z" fill="${c}"/>
      <rect x="${x - w * .36}" y="${base - h - 7 * s}" width="${w * .72}" height="${8 * s}" rx="3" fill="#8a5d3b"/>
      <ellipse cx="${x - w * .2}" cy="${base - h * .55}" rx="${w * .08}" ry="${h * .22}" ${hl}/>`;
  }
  // 小びん
  const h = 30 * s, w = 18 * s;
  return `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" rx="${4 * s}" fill="${c}"/>
    <rect x="${x - 3.5 * s}" y="${base - h - 9 * s}" width="${7 * s}" height="${10 * s}" fill="${c}" opacity=".85"/>
    <circle cx="${x}" cy="${base - h - 11 * s}" r="${4.5 * s}" fill="#a4774b"/>
    <rect x="${x - w / 2 + 3}" y="${base - h + 4}" width="${w * .2}" height="${h - 8}" ${hl}/>`;
}

/* ============ 背景（1600x900）：店の中と、店の外 ============ */
function makeBG() {
  mjSeed = 7;
  const cols = ['#c94f5c', '#e9a23b', '#4f86c6', '#5aa86b', '#8d5fbf', '#e57aa0', '#3bb0a6', '#d9c45a', '#b5603a', '#7fc3e0'];
  // 棚の薬びん
  let shelf = '';
  [250, 360, 470, 580].forEach((base, row) => {
    let x = 500;
    while (x < 1100) {
      if (row === 2 && x > 840 && x < 1000) { // 本の段
        let bx = x;
        while (bx < 1000) { const w = 14 + mjRnd() * 10, h = 60 + mjRnd() * 26, c = ['#7a3b3b', '#38506e', '#4f6b3a', '#6b4a7a', '#8a6a3a'][Math.floor(mjRnd() * 5)];
          shelf += `<rect x="${bx}" y="${base - h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${bx + 2}" y="${base - h + 8}" width="${w - 4}" height="3" fill="#e8c88f" opacity=".7"/><rect x="${bx + 2}" y="${base - 14}" width="${w - 4}" height="3" fill="#e8c88f" opacity=".7"/>`;
          bx += w + 2; }
        x = 1010; continue;
      }
      const kind = Math.floor(mjRnd() * 4), c = cols[Math.floor(mjRnd() * cols.length)], s = .85 + mjRnd() * .35;
      shelf += bgBottle(x + 16 * s, base, c, kind, s);
      x += 34 * s + 8 + mjRnd() * 10;
    }
    shelf += `<rect x="478" y="${base}" width="644" height="14" fill="#6e4a2c"/><rect x="478" y="${base}" width="644" height="4" fill="#9a6d45"/>
      <rect x="478" y="${base + 14}" width="644" height="6" fill="#000" opacity=".18"/>`;
  });
  // 吊るした薬草
  let herbs = '';
  for (let k = 0; k < 13; k++) {
    const x = 90 + k * 118 + (mjRnd() - .5) * 30, len = 26 + mjRnd() * 30, c = ['#6f9a52', '#8aa85a', '#5d8048', '#9c8a4a'][k % 4];
    const fl = ['#a98ad8', '#f2d35b', '#f4f1e6', '#e88aa0'][Math.floor(mjRnd() * 4)];
    herbs += `<line x1="${x}" y1="78" x2="${x}" y2="${84 + len}" stroke="#6b4a2e" stroke-width="2"/>
      <g transform="translate(${x} ${84 + len})">
        <rect x="-7" y="-2" width="14" height="7" rx="2" fill="#c9a26b"/>
        ${[-24, -12, 0, 12, 24].map(a => `<path d="M0 4 Q${a * .5} 30 ${a} 62" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${a * .8}" cy="${44}" rx="5" ry="10" fill="${c}" transform="rotate(${-a} ${a * .8} 44)"/>`).join('')}
        ${[[-18, 62], [-6, 66], [6, 66], [18, 62], [0, 58]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${fl}"/>`).join('')}
      </g>`;
  }
  // 暖炉の石
  let stones = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) {
    const x = 1190 + c * 62 + (r % 2) * 31, y = 300 + r * 46;
    if (x > 1540) continue;
    const inner = x > 1250 && x < 1470 && y > 420;
    if (!inner) stones += `<rect x="${x}" y="${y}" width="58" height="42" rx="10" fill="${['#9b948a', '#a8a196', '#8e877d'][(r + c) % 3]}" stroke="#6f685f" stroke-width="2"/>`;
  }
  // 窓の外の森
  let trees = '';
  for (let i = 0; i < 16; i++) { const x = 40 + i * 26 + mjRnd() * 10, h = 120 + mjRnd() * 90, y = 470;
    trees += `<path d="M${x} ${y - h} L${x + 30} ${y} L${x - 30} ${y}Z" fill="${['#4f7d52', '#5f8f5a', '#3f6a48'][i % 3]}" opacity=".9"/>`; }
  let trees2 = '';
  for (let i = 0; i < 10; i++) { const x = 60 + i * 42, r = 34 + mjRnd() * 20;
    trees2 += `<circle cx="${x}" cy="${520 - r * .4}" r="${r}" fill="${['#6fa25f', '#7cb26a', '#5f9254'][i % 3]}"/>`; }
  // 床板
  let planks = '';
  for (let k = 0; k < 24; k++) planks += `<line x1="${k * 72 - 40}" y1="610" x2="${(k * 72 - 40 - 800) * 1.5 + 800}" y2="760" stroke="#7a5233" stroke-width="2" opacity=".55"/>`;
  // 外：花と草
  let flowersOut = '';
  for (let i = 0; i < 70; i++) { const x = mjRnd() * 1600, y = 700 + mjRnd() * 190; if (x > 880 && x < 1200 && y < 840) continue;
    flowersOut += `<circle cx="${x}" cy="${y}" r="${3 + mjRnd() * 3}" fill="${['#fff6e0', '#f6d35b', '#e88aa0', '#b9a0e8'][i % 4]}"/>`; }
  let elder = '';
  for (let i = 0; i < 26; i++) { const a = mjRnd() * Math.PI * 2, d = mjRnd() * 90;
    elder += `<g transform="translate(${1290 + Math.cos(a) * d * 1.3} ${590 + Math.sin(a) * d * .7})">${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${Math.cos(k) * 7}" cy="${Math.sin(k) * 5}" r="3.4" fill="#fbf7e6"/>`).join('')}</g>`; }

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="mjWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ead8b2"/><stop offset="1" stop-color="#d6bd8f"/></linearGradient>
    <linearGradient id="mjSkyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ee"/><stop offset=".7" stop-color="#d9f0f2"/><stop offset="1" stop-color="#fff2cf"/></linearGradient>
    <linearGradient id="mjSkyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5a9a"/><stop offset=".45" stop-color="#e7848a"/><stop offset="1" stop-color="#ffcf7a"/></linearGradient>
    <linearGradient id="mjFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f6240"/><stop offset="1" stop-color="#b07c50"/></linearGradient>
    <linearGradient id="mjCounter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a26c40"/><stop offset="1" stop-color="#7d4f2d"/></linearGradient>
    <linearGradient id="mjShelfBack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3b24"/><stop offset=".5" stop-color="#6e4a2e"/><stop offset="1" stop-color="#5a3b24"/></linearGradient>
    <radialGradient id="mjFire" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
    <radialGradient id="mjGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ff0b0" stop-opacity=".7"/><stop offset="1" stop-color="#9ff0b0" stop-opacity="0"/></radialGradient>
    <radialGradient id="mjLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/></radialGradient>
    <radialGradient id="mjVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#2a160a" stop-opacity="0"/><stop offset="1" stop-color="#2a160a" stop-opacity=".5"/></radialGradient>
    <linearGradient id="mjRay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8dc" stop-opacity=".38"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></linearGradient>
    <linearGradient id="mjOutSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f0"/><stop offset=".6" stop-color="#d6eff3"/><stop offset="1" stop-color="#fdf3d2"/></linearGradient>
    <linearGradient id="mjRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8563f"/><stop offset="1" stop-color="#8e3f2f"/></linearGradient>
    <linearGradient id="mjBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8863a"/><stop offset=".5" stop-color="#f2d27a"/><stop offset="1" stop-color="#a87a30"/></linearGradient>
  </defs>

  <!-- ===== 店の中 ===== -->
  <g id="mjIn">
    <rect width="1600" height="900" fill="url(#mjWall)"/>
    <!-- 壁のしっくいのむら -->
    ${[[200, 120, 140], [1050, 160, 120], [1480, 110, 90], [760, 90, 70]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .5}" fill="#fff" opacity=".12"/>`).join('')}
    <!-- 天井のはり -->
    <rect width="1600" height="66" fill="#4f331f"/>
    <rect y="60" width="1600" height="22" fill="#6b4529"/><rect y="60" width="1600" height="5" fill="#8a5d38"/>
    ${[160, 560, 1040, 1440].map(x => `<rect x="${x - 18}" y="0" width="36" height="84" fill="#5a3a22"/><rect x="${x - 18}" y="0" width="8" height="84" fill="#7a5232"/>`).join('')}
    ${herbs}
    <!-- 窓（左） -->
    <g>
      <path d="M50 600 L50 300 A185 185 0 0 1 420 300 L420 600Z" fill="#6b4a2e"/>
      <path d="M66 588 L66 304 A169 169 0 0 1 404 304 L404 588Z" fill="url(#mjSkyM)" id="mjWinM"/>
      <path d="M66 588 L66 304 A169 169 0 0 1 404 304 L404 588Z" fill="url(#mjSkyE)" id="mjWinE" style="display:none"/>
      <g clip-path="url(#mjWinClip)">
        <circle cx="330" cy="230" r="46" fill="#fff6c9" opacity=".9" id="mjSun"/>
        ${trees}${trees2}
        <rect x="60" y="520" width="360" height="80" fill="#8cbf6a"/>
        ${[[110, 545], [180, 560], [260, 548], [340, 565]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity=".9"/><circle cx="${x + 10}" cy="${y + 4}" r="3" fill="#f6d35b"/>`).join('')}
      </g>
      <clipPath id="mjWinClip"><path d="M66 588 L66 304 A169 169 0 0 1 404 304 L404 588Z"/></clipPath>
      <rect x="229" y="130" width="12" height="460" fill="#6b4a2e"/><rect x="66" y="380" width="338" height="12" fill="#6b4a2e"/>
      <rect x="36" y="590" width="400" height="22" rx="4" fill="#7d5434"/><rect x="36" y="590" width="400" height="5" fill="#9e6f47"/>
      <!-- 窓辺の鉢 -->
      <g transform="translate(110 590)"><path d="M-20 0 L-16 -30 L16 -30 L20 0Z" fill="#c4683f"/><rect x="-22" y="-36" width="44" height="8" rx="2" fill="#d77b4f"/>
        ${[-14, -6, 2, 10].map((a, i) => `<path d="M${a} -36 Q${a - 8 + i * 4} -70 ${a + 2} -86" stroke="#4f8a46" stroke-width="3" fill="none"/><ellipse cx="${a + 2}" cy="-80" rx="5" ry="9" fill="#5fa055"/>`).join('')}</g>
      <g transform="translate(330 590)"><path d="M-18 0 L-14 -26 L14 -26 L18 0Z" fill="#5a8fb0"/><rect x="-20" y="-32" width="40" height="8" rx="2" fill="#6ea3c4"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(k => `<circle cx="${Math.cos(k * .9) * 14}" cy="${-46 + Math.sin(k * .9) * 10}" r="7" fill="#f6d35b"/>`).join('')}<circle cx="0" cy="-46" r="6" fill="#c98a2a"/></g>
    </g>
    <!-- 窓から差しこむ光 -->
    <path d="M404 300 L404 590 L900 760 L760 520Z" fill="url(#mjRay)" id="mjRayM"/>
    <!-- 薬棚（中央） -->
    <rect x="470" y="120" width="660" height="490" rx="6" fill="url(#mjShelfBack)"/>
    <rect x="470" y="112" width="660" height="20" rx="4" fill="#7d5434"/>
    <path d="M470 112 Q800 70 1130 112" stroke="#7d5434" stroke-width="14" fill="none"/>
    <g transform="translate(800 92)"><circle r="16" fill="#e8c88f"/><path d="M-6 -8 L0 -14 L6 -8 L4 0 L-4 0Z M-10 2 L10 2 L6 8 L-6 8Z" fill="#7d5434"/></g>
    ${shelf}
    <rect x="462" y="120" width="16" height="490" fill="#7d5434"/><rect x="1122" y="120" width="16" height="490" fill="#7d5434"/>
    <!-- 暖炉（右） -->
    <rect x="1180" y="240" width="380" height="20" rx="4" fill="#7d5434"/><rect x="1172" y="232" width="396" height="12" rx="4" fill="#9a6d45"/>
    ${stones}
    <path d="M1258 700 L1258 470 Q1360 400 1462 470 L1462 700Z" fill="#2a1c16"/>
    <ellipse cx="1360" cy="660" rx="110" ry="60" fill="url(#mjFire)"/>
    ${[[1320, 690, 30], [1360, 700, 40], [1400, 690, 28]].map(([x, y, h]) => `<path d="M${x - 16} ${y} Q${x - 18} ${y - h * .6} ${x} ${y - h - 20} Q${x + 18} ${y - h * .6} ${x + 16} ${y}Z" fill="#ffb347"/><path d="M${x - 8} ${y} Q${x - 9} ${y - h * .4} ${x} ${y - h} Q${x + 9} ${y - h * .4} ${x + 8} ${y}Z" fill="#ffe9a0"/>`).join('')}
    <!-- 大なべ -->
    <g transform="translate(1360 600)">
      <ellipse cx="0" cy="40" rx="96" ry="22" fill="#000" opacity=".25"/>
      <path d="M-86 -30 Q-96 50 0 58 Q96 50 86 -30Z" fill="#2d2a2e"/>
      <path d="M-70 -20 Q-74 30 -40 44" stroke="#4a464c" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-30" rx="90" ry="22" fill="#3a363c"/><ellipse cx="0" cy="-30" rx="78" ry="16" fill="#5fd38a"/>
      <ellipse cx="-20" cy="-33" rx="30" ry="6" fill="#b6f5c9" opacity=".7"/>
      ${[[-30, -34, 7], [10, -30, 5], [36, -36, 6], [-4, -38, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9ff0b0" stroke="#3fae6a" stroke-width="1.5"/>`).join('')}
      <ellipse cx="0" cy="-80" rx="120" ry="70" fill="url(#mjGlow)"/>
      ${[[-20, -70], [14, -104], [-8, -140]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${12 - i * 3}" fill="#c9f7d6" opacity="${.5 - i * .12}"/>`).join('')}
    </g>
    <!-- 暖炉の上 -->
    ${[1210, 1250].map(x => `<rect x="${x}" y="196" width="14" height="36" rx="3" fill="#fbf3dd"/><path d="M${x + 7} 182 Q${x + 13} 190 ${x + 7} 196 Q${x + 1} 190 ${x + 7} 182Z" fill="#ffb347"/><circle cx="${x + 7}" cy="190" r="16" fill="url(#mjLamp)"/>`).join('')}
    <g transform="translate(1330 232)"><path d="M-12 0 L12 0 L4 -18 L12 -36 L-12 -36 L-4 -18Z" fill="#c9e6ee" stroke="#a4774b" stroke-width="3"/><path d="M-6 -4 L6 -4 L0 -14Z" fill="#e8c88f"/></g>
    ${bgBottle(1410, 232, '#8d5fbf', 0, 1.1)}${bgBottle(1460, 232, '#3bb0a6', 3, 1.1)}${bgBottle(1510, 232, '#e9a23b', 2, 1)}
    <!-- 壁のほうき -->
    <g transform="translate(1260 180) rotate(-28)"><rect x="-4" y="-150" width="8" height="150" rx="3" fill="#8a5d38"/>
      <path d="M-6 0 L6 0 L22 64 L-22 64Z" fill="#d9b25e"/>${[-14, -6, 2, 10].map(a => `<line x1="${a * .3}" y1="6" x2="${a * 1.4}" y2="62" stroke="#b08a3e" stroke-width="2"/>`).join('')}
      <rect x="-8" y="-4" width="16" height="8" rx="2" fill="#7a3b3b"/></g>
    <!-- 床 -->
    <rect x="0" y="610" width="1600" height="160" fill="url(#mjFloor)"/>
    ${planks}
    <ellipse cx="800" cy="690" rx="420" ry="50" fill="#7a3b4a" opacity=".85"/>
    <ellipse cx="800" cy="690" rx="380" ry="38" fill="none" stroke="#e8c88f" stroke-width="3" stroke-dasharray="10 8" opacity=".7"/>
    <!-- ノワのクッション -->
    <ellipse cx="1180" cy="720" rx="62" ry="18" fill="#8d5fbf"/><ellipse cx="1180" cy="714" rx="48" ry="10" fill="#a87fd6"/>
    <!-- カウンター -->
    <rect x="0" y="740" width="1600" height="160" fill="#6e4528"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${30 + k * 200}" y="790" width="170" height="90" rx="8" fill="none" stroke="#5a3820" stroke-width="4"/>`).join('')}
    <path d="M0 724 L1600 724 L1600 770 L0 770Z" fill="url(#mjCounter)"/>
    <rect y="724" width="1600" height="6" fill="#c08a58"/>
    <!-- すりばち -->
    <g transform="translate(380 724)"><path d="M-44 -44 Q-40 0 0 2 Q40 0 44 -44Z" fill="#cfc6b8"/><ellipse cx="0" cy="-44" rx="44" ry="11" fill="#e4ddd0"/><ellipse cx="0" cy="-44" rx="34" ry="7" fill="#7a9a5a"/>
      <rect x="6" y="-104" width="14" height="70" rx="7" fill="#9b8e7c" transform="rotate(22 13 -60)"/></g>
    <!-- 注文帳 -->
    <g transform="translate(630 718)">
      <path d="M-120 0 L-116 -54 Q-60 -64 0 -50 Q60 -64 116 -54 L120 0 Q60 -10 0 4 Q-60 -10 -120 0Z" fill="#7a3b3b"/>
      <path d="M-110 -6 L-108 -54 Q-56 -62 -2 -48 L-2 -2 Q-56 -14 -110 -6Z" fill="#fbf3dd"/>
      <path d="M110 -6 L108 -54 Q56 -62 2 -48 L2 -2 Q56 -14 110 -6Z" fill="#f4ead0"/>
      ${[0, 1, 2, 3].map(k => `<path d="M-96 ${-44 + k * 9} Q-56 ${-50 + k * 9} -14 ${-40 + k * 9}" stroke="#a89878" stroke-width="2" fill="none"/><path d="M14 ${-40 + k * 9} Q56 ${-50 + k * 9} 96 ${-44 + k * 9}" stroke="#a89878" stroke-width="2" fill="none"/>`).join('')}
      <path d="M40 -52 L40 6 L46 0 L52 6 L52 -54" fill="#c0392b"/>
    </g>
    <!-- 天秤 -->
    <g transform="translate(1010 724)">
      <ellipse cx="0" cy="-4" rx="52" ry="10" fill="#7d5434"/><rect x="-40" y="-16" width="80" height="12" rx="4" fill="url(#mjBrass)"/>
      <rect x="-5" y="-150" width="10" height="136" fill="url(#mjBrass)"/>
      <circle cx="0" cy="-152" r="9" fill="#f2d27a" stroke="#a87a30" stroke-width="2"/>
      <rect x="-92" y="-150" width="184" height="7" rx="3" fill="url(#mjBrass)"/>
      ${[-84, 84].map(x => `<path d="M${x} -146 L${x - 30} -84 M${x} -146 L${x + 30} -84" stroke="#a87a30" stroke-width="2"/><path d="M${x - 38} -86 Q${x} -60 ${x + 38} -86Z" fill="url(#mjBrass)"/>`).join('')}
      <path d="M-14 -178 L0 -192 L14 -178 L0 -164Z" fill="#f2d27a" stroke="#a87a30" stroke-width="2"/>
    </g>
    <!-- ランプ -->
    <g transform="translate(1260 724)"><circle cx="0" cy="-70" r="80" fill="url(#mjLamp)"/>
      <rect x="-26" y="-12" width="52" height="12" rx="4" fill="#5a3a22"/><path d="M-18 -12 Q-24 -60 0 -92 Q24 -60 18 -12Z" fill="#fff4cf" opacity=".7" stroke="#a87a30" stroke-width="3"/>
      <path d="M0 -40 Q8 -52 0 -64 Q-8 -52 0 -40Z" fill="#ffb347"/><rect x="-10" y="-100" width="20" height="10" rx="3" fill="#a87a30"/></g>
    <!-- 夕方の色 -->
    <rect width="1600" height="900" fill="#ff8a3d" opacity="0" id="mjTint" style="mix-blend-mode:multiply"/>
    <rect width="1600" height="900" fill="url(#mjVig)"/>
  </g>

  <!-- ===== 店の外 ===== -->
  <g id="mjOut" style="display:none">
    <rect width="1600" height="900" fill="url(#mjOutSky)"/>
    <circle cx="1320" cy="150" r="70" fill="#fff6c9"/><circle cx="1320" cy="150" r="130" fill="#fff6c9" opacity=".3"/>
    ${[[300, 140], [880, 100], [1100, 210]].map(([x, y]) => `<g transform="translate(${x} ${y})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="22"/><ellipse cx="-34" cy="-12" rx="34" ry="22"/><ellipse cx="26" cy="-18" rx="40" ry="28"/></g>`).join('')}
    <!-- 遠くの森 -->
    ${(() => { let s = ''; for (let x = -40; x < 1660; x += 70) { const h = 160 + ((x * 13) % 120); s += `<path d="M${x} ${560 - h} L${x + 60} 560 L${x - 60} 560Z" fill="#5f8f6a"/>`; } return s; })()}
    ${(() => { let s = ''; for (let x = -20; x < 1660; x += 90) { const r = 60 + ((x * 7) % 40); s += `<circle cx="${x}" cy="${600 - r * .3}" r="${r}" fill="#78ad66"/>`; } return s; })()}
    <rect y="600" width="1600" height="300" fill="#9ccc72"/>
    <path d="M0 640 Q800 600 1600 650 L1600 900 L0 900Z" fill="#a9d67d"/>
    <!-- 小道 -->
    <path d="M980 700 Q940 800 800 900 L1280 900 Q1140 800 1100 700Z" fill="#e6d2a4"/>
    ${[[1030, 730], [1000, 780], [1070, 790], [960, 850], [1120, 860], [1040, 830]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="#cdb789"/>`).join('')}
    <!-- 家 -->
    <g>
      <rect x="470" y="420" width="660" height="290" fill="#f3e6c8"/>
      ${[520, 680, 920, 1080].map(x => `<rect x="${x}" y="420" width="16" height="290" fill="#8a5d38"/>`).join('')}
      <rect x="470" y="560" width="660" height="14" fill="#8a5d38"/>
      <rect x="456" y="690" width="688" height="30" fill="#a69a88"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${462 + k * 86}" y="694" width="78" height="22" rx="6" fill="#bdb2a0"/>`).join('')}
      <path d="M420 440 L800 200 L1180 440Z" fill="url(#mjRoof)"/>
      ${[260, 300, 340, 380, 420].map(y => { const hw = (y - 200) / 240 * 380 - 6; return `<path d="M${800 - hw} ${y} L${800 + hw} ${y}" stroke="#7d3528" stroke-width="3" opacity=".5"/>`; }).join('')}
      <rect x="1000" y="250" width="60" height="120" fill="#9b8e7c"/><rect x="992" y="240" width="76" height="18" fill="#8a7e6c"/>
      ${[[1030, 210, 22], [1050, 160, 28], [1040, 100, 34]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.7 - i * .18}"/>`).join('')}
      <!-- 丸窓とまど -->
      <circle cx="800" cy="350" r="34" fill="#6b4a2e"/><circle cx="800" cy="350" r="26" fill="#ffe7a6"/><path d="M800 324 L800 376 M774 350 L826 350" stroke="#6b4a2e" stroke-width="5"/>
      ${[600, 800].map(x => `<rect x="${x - 50}" y="450" width="100" height="90" rx="6" fill="#6b4a2e"/><rect x="${x - 42}" y="458" width="84" height="74" fill="#ffe7a6"/><path d="M${x} 458 L${x} 532 M${x - 42} 495 L${x + 42} 495" stroke="#6b4a2e" stroke-width="5"/>
        <rect x="${x - 56}" y="540" width="112" height="22" rx="4" fill="#8a5d38"/>${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${x - 44 + k * 18}" cy="${536 - (k % 2) * 6}" r="8" fill="${['#e88aa0', '#f6d35b', '#b9a0e8'][k % 3]}"/>`).join('')}`).join('')}
      <!-- 戸 -->
      <g transform="translate(240 0)">
      <path d="M740 690 L740 520 Q800 470 860 520 L860 690Z" fill="#3f7a5a"/>
      <path d="M752 690 L752 524 Q800 484 848 524 L848 690Z" fill="none" stroke="#2f5c44" stroke-width="4"/>
      <circle cx="840" cy="610" r="7" fill="#f2d27a"/>
      <!-- 戸の貼り紙 -->
      <g transform="translate(800 568) rotate(-2)">
        <rect x="-46" y="-34" width="92" height="66" fill="#fffaf0" stroke="#d6c9a8"/>
        <circle cx="0" cy="-30" r="4" fill="#c0392b"/>
        <text x="0" y="-8" text-anchor="middle" font-size="15" fill="#3a2a1a" ${MIN} font-weight="700">本日</text>
        <text x="0" y="18" text-anchor="middle" font-size="17" fill="#3a2a1a" ${MIN} font-weight="700" id="mjPaper">店じまい</text>
      </g></g>
      <!-- 看板 -->
      <path d="M560 600 L700 600" stroke="#5a3a22" stroke-width="8"/><path d="M700 600 L700 580" stroke="#5a3a22" stroke-width="8"/>
      <g transform="translate(610 600)">
        <line x1="-40" y1="0" x2="-40" y2="24" stroke="#5a3a22" stroke-width="3"/><line x1="40" y1="0" x2="40" y2="24" stroke="#5a3a22" stroke-width="3"/>
        <rect x="-62" y="22" width="124" height="46" rx="8" fill="#8a5d38" stroke="#5a3a22" stroke-width="3"/>
        <text x="0" y="54" text-anchor="middle" font-size="22" fill="#fbecc8" ${MIN} font-weight="700" letter-spacing="2">ニワトコ堂</text>
        <g id="mjSignSub" style="display:none"><rect x="-50" y="70" width="100" height="24" rx="5" fill="#fbecc8" stroke="#8a5d38" stroke-width="2"/>
          <text x="0" y="87" text-anchor="middle" font-size="13" fill="#5a3a22" ${MIN} font-weight="700">二代目 ツムギ</text></g>
      </g>
    </g>
    <!-- ニワトコのしげみ -->
    <ellipse cx="1290" cy="610" rx="150" ry="90" fill="#5f9254"/><ellipse cx="1250" cy="580" rx="90" ry="60" fill="#6fa25f"/>
    ${elder}
    <ellipse cx="330" cy="640" rx="120" ry="60" fill="#5f9254"/>
    ${flowersOut}
  </g>
</svg>`;
}

/* ============ 立ち絵：使い魔ノワ（魔女の帽子・ねこ耳・しっぽを重ねる） ============ */
const CHARA_OPT = { name: 'ノワ', hair: 'short', hairColor: '#2c2638', outfit: 'coat', outfitColor: '#45387c', accent: '#e6b94a', eyeColor: '#c58f1a', accessory: 'none' };
const MJ_TAIL = `<path d="M206 470 Q262 470 262 404 Q262 352 236 332 Q226 326 222 336 Q244 356 244 404 Q244 452 204 452Z" fill="#2c2638" stroke="#120e18" stroke-width="2" stroke-linejoin="round"/>
  <path d="M234 340 Q250 356 252 392" stroke="#5b5270" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>`;
const MJ_HAT = `<g id="mj-hat">
  <path d="M86 100 L90 36 L130 80Z" fill="#2c2638" stroke="#120e18" stroke-width="2" stroke-linejoin="round"/>
  <path d="M96 88 L98 52 L120 80Z" fill="#e7a2b0"/>
  <path d="M214 100 L210 36 L170 80Z" fill="#2c2638" stroke="#120e18" stroke-width="2" stroke-linejoin="round"/>
  <path d="M204 88 L202 52 L180 80Z" fill="#e7a2b0"/>
  <path d="M108 96 Q118 64 136 36 Q156 6 214 6 Q184 20 174 44 Q184 70 192 96Z" fill="#3a2e6b" stroke="#191230" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M128 60 Q140 34 160 20" stroke="#6a5aa8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M110 86 Q150 74 190 86 L192 98 Q150 86 108 98Z" fill="#e6b94a" stroke="#8a6a1e" stroke-width="1.2"/>
  <ellipse cx="150" cy="100" rx="98" ry="17" fill="#3a2e6b" stroke="#191230" stroke-width="2.2"/>
  <path d="M60 98 Q150 80 240 98" stroke="#6a5aa8" stroke-width="2.4" fill="none" opacity=".7"/>
  <path d="M168 80 l3 6 6 1 -4.5 4 1.2 6.4 -5.7 -3.2 -5.7 3.2 1.2 -6.4 -4.5 -4 6 -1Z" fill="#fff4c4" stroke="#8a6a1e" stroke-width=".8"/>
  <path d="M214 6 Q222 10 220 18" stroke="#191230" stroke-width="2" fill="none"/><circle cx="220" cy="20" r="4" fill="#e6b94a" stroke="#8a6a1e" stroke-width="1"/>
  <g transform="translate(150 271)"><path d="M0 -9 L2.6 -3 9 -2.6 4 1.6 5.6 8 0 4.6 -5.6 8 -4 1.6 -9 -2.6 -2.6 -3Z" fill="#fff4c4" stroke="#8a6a1e" stroke-width="1"/></g>
</g>`;
const CHARA_SVG = (() => {
  let s = Nazo.charaSVG(CHARA_OPT);
  s = s.replace(/(<g style="color:[^"]*">)/, '$1' + MJ_TAIL);
  const k = s.lastIndexOf('</g></svg>');
  return s.slice(0, k) + MJ_HAT + s.slice(k);
})();

/* ============ 人物：エルダ先生 ============ */
function witch(o = {}) {
  return `<g>
    <path d="M30 230 Q36 150 100 140 Q164 150 170 230Z" fill="#3f5a4a"/>
    <path d="M44 230 Q50 168 100 158 Q150 168 156 230" fill="none" stroke="#2f4638" stroke-width="2"/>
    <path d="M58 150 Q100 190 142 150 L150 176 Q100 214 50 176Z" fill="#8a4a6a"/>
    ${[66, 84, 100, 116, 134].map((x, i) => `<path d="M${x} ${170 + (i % 2) * 6} l-3 14 M${x} ${170 + (i % 2) * 6} l3 14" stroke="#e6b94a" stroke-width="1.6"/>`).join('')}
    <circle cx="100" cy="182" r="7" fill="#e6b94a" stroke="#8a6a1e" stroke-width="1.5"/>
    ${o.board ? `<g transform="translate(118 176) rotate(8)"><rect x="-6" y="-10" width="70" height="56" rx="6" fill="#d9c49a" stroke="#a68b5a" stroke-width="2"/><path d="M-6 6 Q30 0 64 10 M-6 26 Q30 20 64 30" stroke="#a68b5a" stroke-width="2" fill="none"/><path d="M28 -10 L32 46" stroke="#c0392b" stroke-width="4"/></g>` : ''}
    <!-- 顔 -->
    <path d="M64 70 Q62 140 100 146 Q138 140 136 70Z" fill="#f2d6c2"/>
    <ellipse cx="62" cy="104" rx="7" ry="10" fill="#ecc8b0"/><ellipse cx="138" cy="104" rx="7" ry="10" fill="#ecc8b0"/>
    <!-- 髪（銀） -->
    <path d="M60 96 Q56 60 100 56 Q144 60 140 96 Q130 74 100 72 Q70 74 60 96Z" fill="#dcd8e2"/>
    <circle cx="54" cy="104" r="14" fill="#e6e2ea"/><circle cx="146" cy="104" r="14" fill="#e6e2ea"/>
    <path d="M48 98 Q54 92 60 98 M140 98 Q146 92 152 98" stroke="#b8b2c2" stroke-width="2" fill="none"/>
    <!-- 目元（めがね） -->
    ${o.noGlasses ? `<path d="M76 104 Q84 98 92 104 M108 104 Q116 98 124 104" stroke="#5a3a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : `<path d="M77 106 Q84 100 91 106 M109 106 Q116 100 123 106" stroke="#5a3a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="84" cy="105" r="14" fill="#dfeaff" fill-opacity=".25" stroke="#7a5a2a" stroke-width="3.2"/><circle cx="116" cy="105" r="14" fill="#dfeaff" fill-opacity=".25" stroke="#7a5a2a" stroke-width="3.2"/>
      <path d="M98 104 Q100 101 102 104" stroke="#7a5a2a" stroke-width="2.6" fill="none"/>
      <path d="M76 98 L82 92 M108 98 L114 92" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>`}
    ${o.tear ? `<path d="M126 112 Q129 120 126 124 Q123 120 126 112Z" fill="#9fd4f5"/>` : ''}
    <path d="M70 92 Q76 88 82 92 M118 92 Q124 88 130 92" stroke="#b8b2c2" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M98 112 Q100 120 104 118" stroke="#c99a84" stroke-width="2" fill="none"/>
    <path d="M86 128 Q100 138 114 128" stroke="#9a4a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M70 120 l-5 3 M130 120 l5 3 M80 130 q-3 3 -6 3 M120 130 q3 3 6 3" stroke="#d4ae96" stroke-width="1.6" fill="none"/>
    <ellipse cx="74" cy="122" rx="8" ry="4" fill="#f0a0a0" opacity=".45"/><ellipse cx="126" cy="122" rx="8" ry="4" fill="#f0a0a0" opacity=".45"/>
    <!-- 帽子 -->
    <ellipse cx="100" cy="66" rx="92" ry="18" fill="#4a2f5e"/>
    <path d="M52 64 Q66 30 86 4 Q102 -18 150 -14 Q120 -2 116 22 Q128 46 148 64Z" fill="#5a3a72"/>
    <path d="M56 58 Q100 46 146 58 L148 66 Q100 54 54 66Z" fill="#c9a24a"/>
    <rect x="92" y="50" width="16" height="13" rx="2" fill="none" stroke="#fbe7a6" stroke-width="2.4"/>
    <path d="M14 66 Q100 52 186 66" stroke="#6e4a8a" stroke-width="2.4" fill="none"/>
    <path d="M150 -14 Q160 -10 158 -2" stroke="#4a2f5e" stroke-width="3" fill="none"/>
    ${[[64, 30], [84, 14], [128, 0]].map(([x, y]) => `<path d="M${x} ${y} l1.6 3.4 3.6 .5 -2.6 2.4 .7 3.6 -3.3 -1.8 -3.3 1.8 .7 -3.6 -2.6 -2.4 3.6 -.5Z" fill="#fbe7a6" opacity=".8"/>`).join('')}
  </g>`;
}

/* ============ パネル用の部品 ============ */
const COLOR_NAME = { '#d9444a': 'あか', '#f2c230': 'きいろ', '#3f7fd0': 'あお', '#f08a2a': 'オレンジ', '#4fa85a': 'みどり', '#8a4fc0': 'むらさき', '#8a5a34': 'ちゃいろ', '#f6f3ea': 'しろ' };
const C = { red: '#d9444a', yel: '#f2c230', blu: '#3f7fd0', ora: '#f08a2a', grn: '#4fa85a', pur: '#8a4fc0', brn: '#8a5a34', wht: '#f6f3ea' };
// 札つきの薬びん（大）
function tagBottle(x, base, c, letter, shape) {
  const dark = c === C.wht ? '#c9c2b0' : 'rgba(0,0,0,.25)';
  let body;
  if (shape === 'round') body = `<rect x="${x - 6}" y="${base - 58}" width="12" height="20" fill="${c}" stroke="${dark}"/><circle cx="${x}" cy="${base - 20}" r="21" fill="${c}" stroke="${dark}"/>
      <ellipse cx="${x - 8}" cy="${base - 28}" rx="5" ry="8" fill="#fff" opacity=".45"/>`;
  else if (shape === 'tall') body = `<rect x="${x - 13}" y="${base - 50}" width="26" height="50" rx="6" fill="${c}" stroke="${dark}"/><rect x="${x - 6}" y="${base - 60}" width="12" height="12" fill="${c}" stroke="${dark}"/>
      <rect x="${x - 9}" y="${base - 44}" width="5" height="36" rx="2" fill="#fff" opacity=".45"/>`;
  else body = `<path d="M${x - 18} ${base} Q${x - 22} ${base - 30} ${x - 7} ${base - 42} L${x - 7} ${base - 56} L${x + 7} ${base - 56} L${x + 7} ${base - 42} Q${x + 22} ${base - 30} ${x + 18} ${base}Z" fill="${c}" stroke="${dark}"/>
      <path d="M${x - 12} ${base - 8} Q${x - 14} ${base - 26} ${x - 6} ${base - 34}" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/>`;
  return `<g>${body}<rect x="${x - 7}" y="${base - 66}" width="14" height="9" rx="2" fill="#a4774b"/>
    <path d="M${x + 5} ${base - 58} Q${x + 18} ${base - 56} ${x + 22} ${base - 48}" stroke="#8a6a4a" stroke-width="1.2" fill="none"/>
    <g transform="translate(${x + 24} ${base - 46}) rotate(8)"><path d="M-11 0 L11 0 L11 26 L-11 26Z" fill="#fffaf0" stroke="#b8a37a"/><circle cx="0" cy="4" r="1.8" fill="#b8a37a"/>
      <text x="0" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#3a2a1a" ${FONT}>${letter}</text></g>
    <text x="${x}" y="${base + 19}" text-anchor="middle" font-size="9.5" fill="#e9d8b8" ${FONT}>${COLOR_NAME[c]}</text></g>`;
}
function drop(x, y, c, name) {
  return `<path d="M${x} ${y - 13} Q${x + 10} ${y - 1} ${x + 9} ${y + 4} A9 9 0 0 1 ${x - 9} ${y + 4} Q${x - 10} ${y - 1} ${x} ${y - 13}Z" fill="${c}" stroke="rgba(0,0,0,.25)"/>
    <ellipse cx="${x - 3}" cy="${y + 1}" rx="2" ry="3.5" fill="#fff" opacity=".6"/>
    <text x="${x}" y="${y + 24}" text-anchor="middle" font-size="9.5" fill="#6b5236" ${FONT}>${name}</text>`;
}
// 月（満ちていく形）。k: 1=三日月 0.0=半月 -1=ふくらんだ月 'full'=満月
function moon(cx, cy, r, k) {
  const base = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a3566"/>`;
  if (k === 'full') return base + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe27a"/>`;
  const rx = Math.abs(k) * r * .62, sweep = k > 0 ? 0 : 1;
  const d = k === 0 ? `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}Z` : `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${rx} ${r} 0 0 ${sweep} ${cx} ${cy - r}Z`;
  return base + `<path d="${d}" fill="#ffe27a"/>`;
}
function moonJar(x, base, k, letter, glaze) {
  return `<g>
    <path d="M${x - 30} ${base} Q${x - 40} ${base - 44} ${x - 22} ${base - 70} L${x + 22} ${base - 70} Q${x + 40} ${base - 44} ${x + 30} ${base}Z" fill="${glaze}" stroke="rgba(0,0,0,.25)"/>
    <rect x="${x - 25}" y="${base - 82}" width="50" height="14" rx="5" fill="#8a5d3b"/><rect x="${x - 21}" y="${base - 88}" width="42" height="8" rx="4" fill="#a4774b"/>
    <path d="M${x - 24} ${base - 10} Q${x - 30} ${base - 40} ${x - 18} ${base - 62}" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>
    <rect x="${x - 23}" y="${base - 62}" width="46" height="46" rx="6" fill="#f8efd8" stroke="#b8a37a"/>
    ${moon(x, base - 39, 18, k)}
    <g transform="translate(${x + 26} ${base - 84}) rotate(10)"><line x1="-8" y1="2" x2="-2" y2="10" stroke="#8a6a4a" stroke-width="1.2"/><path d="M-12 8 L12 8 L12 36 L-12 36Z" fill="#fffaf0" stroke="#b8a37a"/>
      <text x="0" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#3a2a1a" ${FONT}>${letter}</text></g>
  </g>`;
}
// さじ（size: 3=大 2=中 1=小）
function spoon(x, y, size, rot = 0, hl = 1) {
  const r = { 3: 12, 2: 9, 1: 6 }[size], L = { 3: 40, 2: 34, 1: 28 }[size] * hl;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-2.2" y="${r * .7}" width="4.4" height="${L}" rx="2" fill="#a8a8b0" stroke="#6a6a74" stroke-width=".8"/>
    <ellipse cx="0" cy="0" rx="${r * .8}" ry="${r}" fill="#c9c9d2" stroke="#6a6a74" stroke-width="1"/>
    <ellipse cx="-${r * .2}" cy="-${r * .25}" rx="${r * .3}" ry="${r * .5}" fill="#fff" opacity=".7"/></g>`;
}
// 花のつぼ（天秤用）
const FL_NAME = { bara: 'ばら', sumire: 'すみれ', yuri: 'ゆり', kiku: 'きく' };
function flowerJar(x, y, kind, named) {
  const name = FL_NAME[kind];
  const icon = {
    bara: `<circle r="7" fill="#d94a5a"/><path d="M-3 -2 Q0 -6 3 -2 Q4 3 0 3 Q-3 2 -2 -1" stroke="#9a2a3a" stroke-width="1.3" fill="none"/>`,
    sumire: [0, 1, 2, 3, 4].map(i => `<ellipse cx="${Math.cos(i * 1.256 - 1.57) * 4.5}" cy="${Math.sin(i * 1.256 - 1.57) * 4.5}" rx="3.6" ry="3.6" fill="#8a5ad0"/>`).join('') + `<circle r="2" fill="#f6d35b"/>`,
    yuri: `<path d="M0 6 L-7 -6 Q0 -2 0 -8 Q0 -2 7 -6Z" fill="#fbf7ee" stroke="#c9bfa4" stroke-width="1"/><path d="M0 -2 L0 -6" stroke="#e0a030" stroke-width="1.4"/>`,
    kiku: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<ellipse cx="${Math.cos(i * .5236) * 4.6}" cy="${Math.sin(i * .5236) * 4.6}" rx="3" ry="1.5" transform="rotate(${i * 30} ${Math.cos(i * .5236) * 4.6} ${Math.sin(i * .5236) * 4.6})" fill="#f2c230"/>`).join('') + `<circle r="2.6" fill="#d98a1a"/>`,
  }[kind];
  return `<g transform="translate(${x} ${y})">
    <path d="M-13 0 Q-16 -18 -8 -26 L8 -26 Q16 -18 13 0Z" fill="#e8dcc2" stroke="#a8946c"/>
    <rect x="-10" y="-31" width="20" height="6" rx="2" fill="#a4774b"/>
    <g transform="translate(0 -13)">${icon}</g>
    ${named ? `<text x="0" y="-36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2a1a" ${FONT}>${name}</text>` : ''}</g>`;
}
function acorn(x, y) {
  return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-6" rx="5.5" ry="6.5" fill="#b8763a"/><path d="M-6.5 -9 Q0 -15 6.5 -9 Q6 -6 0 -6.5 Q-6 -6 -6.5 -9Z" fill="#7a4a24"/><path d="M0 -14 L1 -17" stroke="#5a3418" stroke-width="1.6"/><ellipse cx="-2" cy="-5" rx="1.4" ry="2.4" fill="#fff" opacity=".4"/></g>`;
}
// 天秤（つりあっている）。L / R は [種類, …]
function balance(ox, oy, L, R, label) {
  const pan = (cx, items) => {
    const ac = items.filter(t => t === 'acorn').length, fl = items.filter(t => t !== 'acorn');
    let g = '';
    if (fl.length === 2) g += flowerJar(cx - 14, 88, fl[0], false) + flowerJar(cx + 14, 88, fl[1], false) + `<text x="${cx}" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2a1a" ${FONT}>${FL_NAME[fl[0]]}</text>`;
    else if (fl.length === 1 && !ac) g += flowerJar(cx, 88, fl[0], true);
    else if (fl.length === 1) g += flowerJar(cx - 11, 88, fl[0], true) + acorn(cx + 17, 88);
    else { const P = { 1: [[0, 0]], 2: [[-7, 0], [7, 0]], 3: [[-14, 0], [0, 0], [14, 0]], 4: [[-14, 0], [0, 0], [14, 0], [0, -12]] }[ac]; P.forEach(([dx, dy]) => g += acorn(cx + dx, 88 + dy)); }
    return g;
  };
  return `<g transform="translate(${ox} ${oy})">
    <rect x="0" y="0" width="164" height="128" rx="8" fill="#fbf4e2" stroke="#d8c7a0"/>
    <text x="10" y="17" font-size="11" font-weight="700" fill="#8a6a3a" ${FONT}>${label}</text>
    <rect x="62" y="112" width="40" height="7" rx="3" fill="#a87a30"/><rect x="79" y="30" width="6" height="84" fill="url(#mjPBrass)"/>
    <circle cx="82" cy="28" r="5" fill="#f2d27a" stroke="#a87a30"/>
    <rect x="20" y="27" width="124" height="5" rx="2" fill="url(#mjPBrass)"/>
    ${[38, 126].map(x => `<path d="M${x} 30 L${x - 26} 88 M${x} 30 L${x + 26} 88" stroke="#a87a30" stroke-width="1.2"/><path d="M${x - 32} 88 Q${x} 104 ${x + 32} 88Z" fill="url(#mjPBrass)" stroke="#a87a30"/>`).join('')}
    ${pan(38, L)}${pan(126, R)}
    <path d="M78 12 L82 6 L86 12" stroke="#5fae6a" stroke-width="2" fill="none"/><text x="96" y="16" font-size="9.5" fill="#5f8a5a" ${FONT}>つりあい</text>
  </g>`;
}

/* ============ おとどけきろく ============ */
const REC = [
  { no: '①', who: 'ぼうや', f: 'q1', w: 'りんご' },
  { no: '②', who: 'グスタフ', f: 'q2', w: 'うめぼし' },
  { no: '③', who: 'ピピ', f: 'q3', w: 'かりん' },
  { no: '④', who: '？', f: 'q4', w: 'きく' },
];
const HOLES = [[0, 2], [1, 0], [2, 0], [3, 1]]; // [段, 列]
const CELL = 30, GX = 70, GY = 40;
function recordSVG(f, x0 = 0) {
  let s = `<g transform="translate(${x0} 0)">
    <rect x="4" y="4" width="${GX + CELL * 4 + 14}" height="${GY + CELL * 4 + 14}" rx="6" fill="#fffaf0" stroke="#c9b48a"/>
    <text x="${(GX + CELL * 4 + 22) / 2}" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3a22" ${MIN} letter-spacing="2">おとどけきろく</text>`;
  REC.forEach((r, i) => {
    const y = GY + i * CELL;
    s += `<text x="10" y="${y + 20}" font-size="${r.who.length > 3 ? 10.5 : 11.5}" font-weight="700" fill="#7a5a3a" ${FONT}>${r.no}${r.who}</text>`;
    for (let c = 0; c < 4; c++) {
      s += `<rect x="${GX + c * CELL}" y="${y}" width="${CELL}" height="${CELL}" fill="#fff" stroke="#b9a47a"/>`;
      const ch = f[r.f] ? r.w[c] : '';
      if (ch) s += `<text x="${GX + c * CELL + CELL / 2}" y="${y + 21}" text-anchor="middle" font-size="17" font-weight="700" fill="#3a3a5a" ${FONT}>${ch}</text>`;
    }
  });
  s += [[GX, GY], [GX + CELL * 4, GY], [GX, GY + CELL * 4], [GX + CELL * 4, GY + CELL * 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#5fae6a"/>`).join('');
  return s + '</g>';
}
function stencilSVG(x0) {
  const W = CELL * 4;
  let holes = '', grid = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const h = HOLES.some(([a, b]) => a === r && b === c);
    if (!h) grid += `<rect x="${GX + c * CELL}" y="${GY + r * CELL}" width="${CELL}" height="${CELL}" fill="none" stroke="#b7c9a0" stroke-dasharray="2 3"/>`;
  }
  HOLES.forEach(([r, c]) => holes += `<rect x="${GX + c * CELL + 1}" y="${GY + r * CELL + 1}" width="${CELL - 2}" height="${CELL - 2}" fill="#4a3424" stroke="#3a7a4a" stroke-width="2"/>`);
  // 葉の形の紙（グリッドを包む）
  const cx = GX + W / 2, cy = GY + W / 2;
  return `<g transform="translate(${x0} 0)">
    <path d="M${cx} ${GY - 28} C${cx + 64} ${GY - 28} ${cx + 82} ${GY + 10} ${cx + 82} ${cy} C${cx + 82} ${GY + W - 6} ${cx + 52} ${GY + W + 30} ${cx} ${GY + W + 38} C${cx - 52} ${GY + W + 30} ${cx - 82} ${GY + W - 6} ${cx - 82} ${cy} C${cx - 82} ${GY + 10} ${cx - 64} ${GY - 28} ${cx} ${GY - 28}Z" fill="#cfe6b8" stroke="#6f9a52" stroke-width="2"/>
    <path d="M${cx} ${GY - 26} L${cx} ${GY - 4} M${cx} ${GY + W + 4} L${cx} ${GY + W + 36}" stroke="#a9c98c" stroke-width="1.4"/>
    ${grid}${holes}
    ${[[GX, GY], [GX + W, GY], [GX, GY + W], [GX + W, GY + W]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#5fae6a"/>`).join('')}
  </g>`;
}

/* ============ パネル ============ */
const PDEFS = `<defs><linearGradient id="mjPBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8863a"/><stop offset=".5" stop-color="#f2d27a"/><stop offset="1" stop-color="#a87a30"/></linearGradient></defs>`;
const PANELS = {
  notice: () => `<div class="paper notice"><div class="pin"></div>
      <div class="nt">おしらせ</div>
      <p>ニワトコ堂は<br>本日をもちまして<br><b>店じまい</b> いたします。</p>
      <p class="sm">ながいあいだ、ありがとうございました。</p>
      <div class="sg">店主　エルダ</div></div><div class="cap">けさ、店の戸に貼ってあった紙</div>`,
  open: () => `<div class="paper notice"><div class="pin"></div>
      <div class="nt">おしらせ</div>
      <p>ニワトコ堂は<br>本日より<br><b>開店</b> いたします。</p>
      <p class="sm">どうぞ、ごひいきに。</p>
      <div class="sg">二代目店主　ツムギ</div></div><div class="cap">つぎの朝、店の戸に貼った紙</div>`,
  letter: () => `<div class="paper letter">
      <div class="lt">ツムギへ</div>
      <p>今日で ニワトコ堂は 店じまいです。</p>
      <p>注文帳に、さいごの お客さんの 注文が のこっています。ぜんぶ しあげて、とどけておくれ。</p>
      <p>調合の しかたは、それぞれの ページに はさんで あります。</p>
      <p>わたしは 夕方に もどります。</p>
      <div class="sg">エルダ</div><div class="seal">✿</div></div><div class="cap">カウンターに置いてあった、先生の手紙</div>`,
  book: api => {
    const f = api.flags, done = n => f['q' + n] ? '<span class="dn">できた</span>' : '';
    return `<div class="paper book"><div class="bh">ちゅうもんちょう<span>店じまいの日</span></div>
      <ol>
        <li><b>①</b> ふもとの パン屋の ぼうや<small>かぜで ねこんでいる</small>${done(1)}</li>
        <li><b>②</b> きこりの グスタフさん<small>からだが だるく 力が出ない</small>${done(2)}</li>
        <li><b>③</b> コマドリ合唱団の ピピさん<small>のどが ガラガラ</small>${done(3)}</li>
        <li class="big"><b>④</b> （名前なし）<small>目が かすんで こまかい字が 読めない</small>${done(4)}</li>
        <li class="seal5"><b>⑤</b> ${f.q4 ? 'のりが はがれた。さいごの注文。' : '…… のりで とじてある ……'}${done(5)}</li>
      </ol></div><div class="cap">今日のページ。④だけ、字が大きい</div>`;
  },
  old: () => `<div class="paper old"><div class="oh">ちゅうもんちょう　七年前</div>
      <svg viewBox="0 0 300 120" width="100%" style="display:block">
        ${[...'くすりやさんに'].map((ch, i) => `<text x="${22 + i * 30}" y="${46 + (i % 2) * 5}" font-size="${24 + (i % 3) * 2}" fill="#e0603a" ${FONT} font-weight="700" transform="rotate(${(i % 2 ? 6 : -5)} ${22 + i * 30} 46)">${ch}</text>`).join('')}
        ${[...'なりたい'].map((ch, i) => `<text x="${40 + i * 32}" y="${92 + (i % 2) * 4}" font-size="${25 + (i % 2) * 3}" fill="#e0603a" ${FONT} font-weight="700" transform="rotate(${(i % 2 ? -6 : 4)} ${40 + i * 32} 92)">${ch}</text>`).join('')}
        <text x="200" y="104" font-size="15" fill="#4a7ac0" ${FONT} font-weight="700" transform="rotate(-4 200 104)">つむぎ 8さい</text>
        <g transform="translate(258 60)">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${Math.cos(i * 1.256) * 9}" cy="${Math.sin(i * 1.256) * 9}" rx="7" ry="7" fill="none" stroke="#e88aa0" stroke-width="2.4"/>`).join('')}<circle r="4" fill="#f6d35b"/></g>
      </svg>
      <div class="om">ちゅうもんぬし：ツムギ　　うけたまわりました　エルダ</div></div><div class="cap">注文帳の、いちばん古いページ</div>`,
  mix: () => `<div class="pp mixp"><svg viewBox="0 0 340 330" width="100%" style="display:block">
      <rect x="6" y="4" width="328" height="128" rx="6" fill="#fdf6e3" stroke="#d6c39a"/>
      <text x="170" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3a22" ${MIN}>① かぜの ぼうやの くすり</text>
      ${[[C.red, 'あか', C.yel, 'きいろ'], [C.blu, 'あお', C.yel, 'きいろ'], [C.red, 'あか', C.blu, 'あお']].map(([a, an, b, bn], i) => {
        const y = 50, x0 = 22 + i * 106;
        return `<g><circle cx="${x0}" cy="${y - 4}" r="9" fill="#5a3a22"/><text x="${x0}" y="${y}" text-anchor="middle" font-size="11" fill="#fff" font-weight="700" ${FONT}>${i + 1}</text>
          ${drop(x0 + 22, y + 8, a, an)}<text x="${x0 + 42}" y="${y + 14}" text-anchor="middle" font-size="16" fill="#5a3a22" ${FONT}>＋</text>${drop(x0 + 62, y + 8, b, bn)}
          <text x="${x0 + 42}" y="${y + 46}" text-anchor="middle" font-size="13" fill="#5a3a22" ${FONT}>↓</text>
          <path d="M${x0 + 32} ${y + 50} L${x0 + 52} ${y + 50} L${x0 + 52} ${y + 60} Q${x0 + 42} ${y + 68} ${x0 + 32} ${y + 60}Z" fill="#fff" stroke="#b8a37a" stroke-dasharray="3 2"/><text x="${x0 + 42}" y="${y + 62}" text-anchor="middle" font-size="11" fill="#b8a37a" ${FONT}>？</text></g>`;
      }).join('')}
      <text x="170" y="126" text-anchor="middle" font-size="10.5" fill="#7a5a3a" ${FONT}>まぜて できる 色の びんの 札を、1から じゅんに</text>
      <rect x="6" y="138" width="328" height="188" rx="6" fill="#5a3b24"/>
      ${[[C.grn, 'ン', 'tall'], [C.red, 'ス', 'round'], [C.wht, 'ナ', 'flask'], [C.pur, 'ゴ', 'round']].map(([c, l, s], i) => tagBottle(40 + i * 78, 210, c, l, s)).join('')}
      <rect x="10" y="210" width="320" height="8" fill="#8a5d38"/>
      ${[[C.yel, 'ミ', 'flask'], [C.ora, 'リ', 'tall'], [C.brn, 'ト', 'round'], [C.blu, 'ハ', 'flask']].map(([c, l, s], i) => tagBottle(40 + i * 78, 302, c, l, s)).join('')}
      <rect x="10" y="302" width="320" height="8" fill="#8a5d38"/>
    </svg></div><div class="cap">先生の調合メモ（上）と、札のさがった薬びんの棚（下）</div>`,
  moon: () => `<div class="pp moonp"><svg viewBox="0 0 340 214" width="100%" style="display:block">
      <rect x="6" y="4" width="328" height="44" rx="6" fill="#fdf6e3" stroke="#d6c39a"/>
      <text x="170" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3a22" ${MIN}>② グスタフさんの くすり</text>
      <text x="170" y="40" text-anchor="middle" font-size="11.5" fill="#7a5a3a" ${FONT}>つぼの 札を、月の じゅんに よむ</text>
      <rect x="6" y="56" width="328" height="154" rx="6" fill="#5a3b24"/>
      ${[[0, 'め', '#d9cbb0'], ['full', 'し', '#c9d6c0'], [1, 'う', '#e0c4b0'], [-1, 'ぼ', '#c8c8d8']].map(([k, l, g], i) => moonJar(48 + i * 80, 194, k, l, g)).join('')}
      <rect x="10" y="194" width="320" height="10" fill="#8a5d38"/>
    </svg></div><div class="cap">棚の四つのつぼ。ラベルに月の絵</div>`,
  spoon: () => {
    const rows = [[3, 1], [2, 2, 1], [3, 3, 2]];
    return `<div class="pp spoonp"><svg viewBox="0 0 340 330" width="100%" style="display:block">
      <rect x="6" y="4" width="328" height="122" rx="6" fill="#fdf6e3" stroke="#d6c39a"/>
      <text x="170" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3a22" ${MIN}>③ ピピさんの のどぐすり</text>
      ${rows.map((r, i) => `<circle cx="28" cy="${44 + i * 24}" r="8" fill="#5a3a22"/><text x="28" y="${48 + i * 24}" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="700" ${FONT}>${i + 1}</text>
        ${r.map((s, j) => (j ? `<text x="${58 + j * 60 - 22}" y="${49 + i * 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#5a3a22" ${FONT}>＋</text>` : '') + spoon(58 + j * 60, 44 + i * 24, s, -90, .42)).join('')}`).join('')}
      <text x="170" y="118" text-anchor="middle" font-size="9.8" fill="#7a5a3a" ${FONT}>小さじで なんばい分？　その ばんごうの 引き出しの 札を、じゅんに</text>
      <!-- さじかけ -->
      <rect x="6" y="134" width="136" height="192" rx="6" fill="#efe2c4" stroke="#c9b48a"/>
      <text x="74" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5a3a22" ${FONT}>さじかけ</text>
      <rect x="16" y="160" width="116" height="6" rx="3" fill="#8a5d38"/>
      ${[[38, 3, '大さじ'], [74, 2, '中さじ'], [108, 1, '小さじ']].map(([x, s, n]) => `<circle cx="${x}" cy="163" r="2.5" fill="#5a3a22"/>${spoon(x, 222 - ({ 3: 0, 2: 6, 1: 12 })[s], s, 180)}<text x="${x}" y="246" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5a3a22" ${FONT}>${n}</text>`).join('')}
      <rect x="14" y="256" width="120" height="62" rx="4" fill="#fffaf0" stroke="#c9b48a"/>
      <text x="74" y="274" text-anchor="middle" font-size="10" fill="#5a3a22" ${FONT}>大さじ1ぱい</text><text x="74" y="286" text-anchor="middle" font-size="10" fill="#a0402a" font-weight="700" ${FONT}>＝小さじ3ばい</text>
      <text x="74" y="300" text-anchor="middle" font-size="10" fill="#5a3a22" ${FONT}>中さじ1ぱい</text><text x="74" y="312" text-anchor="middle" font-size="10" fill="#a0402a" font-weight="700" ${FONT}>＝小さじ2はい</text>
      <!-- 薬草だんす -->
      <rect x="150" y="134" width="184" height="192" rx="6" fill="#7d5434"/>
      <text x="242" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbecc8" ${FONT}>薬草だんす</text>
      ${[...'ほのさかりはねんま'].map((l, i) => { const c = i % 3, r = Math.floor(i / 3), x = 158 + c * 58, y = 160 + r * 54;
        return `<rect x="${x}" y="${y}" width="52" height="48" rx="4" fill="#a26c40" stroke="#5a3a22" stroke-width="1.5"/>
          <rect x="${x + 4}" y="${y + 4}" width="18" height="15" rx="2" fill="#f2d27a"/><text x="${x + 13}" y="${y + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#5a3a22" ${FONT}>${i + 1}</text>
          <circle cx="${x + 26}" cy="${y + 34}" r="3.4" fill="#f2d27a" stroke="#5a3a22"/>
          <g transform="translate(${x + 40} ${y + 8}) rotate(6)"><path d="M-9 0 L9 0 L9 22 L-9 22Z" fill="#fffaf0" stroke="#b8a37a"/><text x="0" y="17" text-anchor="middle" font-size="14" font-weight="700" fill="#3a2a1a" ${FONT}>${l}</text></g>`; }).join('')}
    </svg></div><div class="cap">調合メモ（上）・さじかけ（左）・薬草だんす（右）</div>`;
  },
  scale: () => `<div class="pp scalep"><svg viewBox="0 0 340 318" width="100%" style="display:block">${PDEFS}
      <rect x="6" y="4" width="328" height="46" rx="6" fill="#fdf6e3" stroke="#d6c39a"/>
      <text x="170" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3a22" ${MIN}>④ 目の くすり</text>
      <text x="170" y="41" text-anchor="middle" font-size="12" fill="#7a5a3a" ${FONT}>どんぐり 1こと おなじ おもさの 花を つかう</text>
      ${balance(4, 56, ['bara'], ['acorn', 'acorn', 'acorn', 'acorn'], 'ア')}
      ${balance(172, 56, ['bara'], ['sumire', 'sumire'], 'イ')}
      ${balance(4, 188, ['bara'], ['yuri', 'acorn'], 'ウ')}
      ${balance(172, 188, ['sumire'], ['kiku', 'kiku'], 'エ')}
    </svg></div><div class="cap">メモの天秤は、四つとも、ぴったりつりあっている</div>`,
  record: api => `<div class="pp recp"><svg viewBox="0 0 ${GX + CELL * 4 + 22} ${GY + CELL * 4 + 22}" width="100%" style="display:block">${recordSVG(api.flags)}</svg></div><div class="cap">おとどけきろく（とどけた薬の名前を書く）</div>`,
  final: api => `<div class="pp finp"><svg viewBox="0 0 370 222" width="100%" style="display:block">
      ${recordSVG(api.flags, 0)}
      ${stencilSVG(156)}
      <text x="286" y="216" text-anchor="middle" font-size="10" fill="#e9d8b8" ${FONT}>はさまっていた紙（■は穴）</text>
    </svg></div><div class="cap">さいごのページ「この かみを、おとどけきろくに かさねなさい」</div>`,
  witch: api => `<div class="pp witchp"><svg viewBox="-10 -24 220 254" width="100%" style="display:block">
      <rect x="-10" y="-24" width="220" height="254" fill="${api.flags.time === 'evening' ? '#f3b27a' : '#f4e3c0'}"/>
      <circle cx="100" cy="100" r="120" fill="#fff" opacity=".25"/>
      ${witch({ board: !api.flags.signShown, noGlasses: api.flags.noGlasses, tear: api.flags.wTear })}
    </svg></div><div class="cap">エルダ先生</div>`,
  sign: () => `<div class="pp signp"><svg viewBox="0 0 320 170" width="100%" style="display:block">
      <rect width="320" height="170" fill="#f3b27a"/>
      <path d="M90 0 L100 34 M230 0 L220 34" stroke="#6b5a4a" stroke-width="3"/>
      <rect x="40" y="30" width="240" height="120" rx="12" fill="#8a5d38" stroke="#5a3a22" stroke-width="4"/>
      <rect x="50" y="40" width="220" height="100" rx="8" fill="none" stroke="#c9a26b" stroke-width="2"/>
      <text x="160" y="86" text-anchor="middle" font-size="34" font-weight="700" fill="#fbecc8" ${MIN} letter-spacing="4">ニワトコ堂</text>
      <text x="160" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#f2d27a" ${MIN} letter-spacing="2">二代目店主　ツムギ</text>
      <g transform="translate(64 128)">${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${Math.cos(k) * 7}" cy="${Math.sin(k) * 5}" r="3.4" fill="#fbf7e6"/>`).join('')}</g>
      <g transform="translate(256 124) scale(.85)"><path d="M-10 10 Q-12 -4 -6 -8 L-8 -16 L-2 -10 L4 -10 L8 -16 L7 -7 Q12 -2 10 10Z" fill="#2c2638"/><path d="M10 6 Q20 4 18 -8" stroke="#2c2638" stroke-width="3" fill="none"/><circle cx="-3" cy="-4" r="1.3" fill="#f2d27a"/><circle cx="4" cy="-4" r="1.3" fill="#f2d27a"/></g>
    </svg></div><div class="cap">布の中から出てきた、新しい看板</div>`,
  newpage: () => `<div class="paper book np"><div class="bh">ちゅうもんちょう<span>開店の日</span></div>
      <p><b>ちゅうもん</b>　目に やさしい、きくの お茶</p>
      <p><b>おとどけさき</b>　海の見える町の、エルダ先生</p>
      <p><b>まいつき</b>　かならず とどけること</p>
      <div class="sg">うけたまわりました　二代目 ツムギ</div></div><div class="cap">二代目の、さいしょの一行</div>`,
};

const CSS = `:root{--accent:#6a4fa8;--gold:#f2d27a;--panel:rgba(36,22,40,.88);--line:rgba(242,210,122,.45)}
.btn.primary{border-color:#b8a0e8}
.overlay{background:radial-gradient(ellipse at center, rgba(60,36,70,.84), rgba(14,8,20,.97))}
#panel{background:rgba(42,26,30,.94)}
.pp{background:#3a2618;border-radius:10px;padding:4px;font-family:"Zen Maru Gothic",sans-serif}
.paper{background:#fbf3dd;color:#3a2a1a;border-radius:4px;box-shadow:0 6px 18px rgba(0,0,0,.35);font-family:"Zen Maru Gothic",sans-serif;position:relative}
.notice{width:min(76vw,270px);padding:20px 18px 14px;text-align:center;background:#fffaf0}
.notice .pin{position:absolute;top:6px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#c0392b;box-shadow:0 2px 3px rgba(0,0,0,.4)}
.notice .nt{font-family:"Shippori Mincho",serif;font-weight:700;letter-spacing:.3em;color:#7a3b3b;margin-bottom:6px}
.notice p{font-family:"Shippori Mincho",serif;font-size:15px;line-height:1.8}.notice b{font-size:20px;color:#a0302a}
.notice .sm{font-size:11.5px;margin-top:6px;color:#6b5236}.notice .sg{text-align:right;font-family:"Shippori Mincho",serif;font-size:13px;margin-top:6px}
.letter{width:min(82vw,340px);padding:16px 18px 18px;background:linear-gradient(#fbf1d6,#f1e2bc);border:1px solid #d9c49a}
.letter .lt{font-family:"Shippori Mincho",serif;font-weight:700;font-size:19px;margin-bottom:6px}
.letter p{font-family:"Shippori Mincho",serif;font-size:clamp(14px,3.9vw,16.5px);line-height:1.75;margin-bottom:3px}
.letter .sg{text-align:right;font-family:"Shippori Mincho",serif;font-weight:700;font-size:18px;margin-top:4px;padding-right:34px}
.letter .seal{position:absolute;right:12px;bottom:12px;width:30px;height:30px;border-radius:50%;background:#a0302a;color:#fbe7c6;display:grid;place-items:center;font-size:16px;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.book{width:min(84vw,350px);padding:12px 14px 10px;background:repeating-linear-gradient(#fbf3dd 0 27px,#e6d6b0 27px 28px)}
.book .bh{font-family:"Shippori Mincho",serif;font-weight:700;color:#7a3b3b;letter-spacing:.12em;display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}
.book .bh span{font-size:11px;color:#8a6a4a;letter-spacing:0}
.book ol{list-style:none;font-size:13.5px;line-height:1.4}
.book li{padding:3px 0 4px;position:relative}.book li b{color:#6a4fa8;margin-right:4px}
.book li small{display:block;font-size:11.5px;color:#7a6248;padding-left:1.6em}
.book li.big{font-size:16px;letter-spacing:.06em}.book li.big small{font-size:13.5px}
.book li.seal5{color:#8a6a4a}
.book .dn{position:absolute;right:0;top:4px;font-size:11px;color:#fff;background:#5fae6a;border-radius:999px;padding:0 7px}
.book.np p{font-size:13.5px;line-height:28px}.book.np b{color:#6a4fa8;margin-right:6px}
.book .sg{text-align:right;font-size:12px;color:#6b5236;margin-top:4px}
.old{width:min(80vw,320px);padding:10px 12px 8px;background:#efe0b8;filter:sepia(.25)}
.old .oh{font-family:"Shippori Mincho",serif;font-size:12px;color:#8a6a4a;letter-spacing:.1em}
.old .om{font-size:10.5px;color:#8a6a4a;text-align:right;margin-top:2px}
.mixp{width:min(84vw,350px)}.moonp{width:min(84vw,350px)}.spoonp{width:min(84vw,350px)}.scalep{width:min(84vw,350px)}
.recp{width:min(62vw,240px);background:#3a2618}.finp{width:min(88vw,370px)}
.witchp{width:min(46vw,200px);padding:4px}.signp{width:min(78vw,320px)}
.note .pv .pp,.note .pv .paper{max-width:100%}
@media (max-height:600px){.mixp,.spoonp,.scalep{width:min(84vw,300px)}}`;

/* 場面の切り替え */
function setScene(api) {
  const f = api.flags, out = !!f.outside, eve = f.time === 'evening';
  const show = (id, on) => { const e = api.$(id); if (e) e.style.display = on ? '' : 'none'; };
  show('mjIn', !out); show('mjOut', out);
  show('mjWinM', !eve); show('mjWinE', eve); show('mjRayM', !eve);
  const t = api.$('mjTint'); if (t) t.setAttribute('opacity', eve ? '.28' : '0');
  const sun = api.$('mjSun'); if (sun) { sun.setAttribute('cy', eve ? '470' : '230'); sun.setAttribute('fill', eve ? '#ffb070' : '#fff6c9'); }
  show('mjSignSub', !!f.newSign);
  const p = api.$('mjPaper'); if (p) { p.textContent = f.newSign ? '開店' : '店じまい'; p.setAttribute('fill', f.newSign ? '#a0302a' : '#3a2a1a'); }
}

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'majo',
  title: '魔女の薬屋、店じまい',
  titleHTML: '魔女の薬屋、<br>店じまい',
  label: '謎解きノベル',
  minutes: '約15分',
  hashtag: '魔女の薬屋店じまい',
  clearTitle: 'ご注文の品、おとどけ。',
  cardTitle: ['魔女の薬屋、', '店じまい'],
  cardTop: '#3a2650', cardBottom: '#140c1e',
  workPage: '../../works/majo.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'bright',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: '先生の手紙', p: '「注文を ぜんぶ しあげて、とどけておくれ」。先生は夕方にもどるらしい。', pv: 'letter' },
    { if: f => f.intro, t: '今日の注文帳', p: '注文は四つ。さいごのページは、のりでとじてある。④のページだけ、字が大きい。', pv: 'book' },
    { if: f => f.sawOld, t: 'いちばん古いページ', p: '七年前、この店に来た日に、わたしが書いたもの。', pv: 'old' },
    { if: f => f.seen1 && !f.q1, t: '① かぜのぼうや', p: 'しずくの絵の調合メモと、札のさがった薬びんの棚。', pv: 'mix' },
    { if: f => f.q1, t: '① かぜのぼうや', p: '解けた：「りんご」（まぜてできる色のびんの札）', pv: 'mix' },
    { if: f => f.seen2 && !f.q2, t: '② グスタフさん', p: '「つぼの札を、月のじゅんによむ」。ラベルの月は、形がぜんぶちがう。', pv: 'moon' },
    { if: f => f.q2, t: '② グスタフさん', p: '解けた：「うめぼし」（三日月 → 半月 → ふくらんだ月 → 満月）', pv: 'moon' },
    { if: f => f.seen3 && !f.q3, t: '③ ピピさん', p: 'さじの絵の調合メモ。さじは、大きさで量がちがう。', pv: 'spoon' },
    { if: f => f.q3, t: '③ ピピさん', p: '解けた：「かりん」（小さじ4・5・8ぱい分の引き出し）', pv: 'spoon' },
    { if: f => f.seen4 && !f.q4, t: '④ 名前のない注文', p: '「どんぐり1こと おなじ おもさの 花」。天秤は四つとも、つりあっている。', pv: 'scale' },
    { if: f => f.q4, t: '④ 名前のない注文', p: '解けた：「きく」（ばら＝どんぐり4、すみれ＝2、ゆり＝3、きく＝1）', pv: 'scale' },
    { if: f => f.q1 && !f.q4, t: 'おとどけきろく', p: 'とどけた薬の名前を、一マスに一文字ずつ書いていく。', pv: 'record' },
    { if: f => f.q4 && !f.q5, t: 'さいごのページ', p: '「この かみを、おとどけきろくに かさねなさい」。ニワトコの葉の形の、穴のあいた紙がはさまっていた。', pv: 'final' },
    { if: f => f.q5, t: 'さいごのページ', p: '解けた：「ごうかく」（穴からのぞく文字を、上の段から）', pv: 'final' },
    { if: f => f.t1, t: 'ノワの話（先生のこと）', p: '先生はこのごろ、びんのラベルや天秤の目盛りを、わたしに読ませてばかりいた。先週は、お茶にさとうではなく、しおを入れていた。' },
    { if: f => f.t2, t: 'ノワの話（きのうの夜）', p: '先生は夜おそくまで、大きな木の板に、なにか描いていた。' },
    { if: f => f.v1, t: 'パン屋のおかみさん', p: '「あしたからも、よろしくね。たのしみにしてるから！」……店じまいなのに？' },
    { if: f => f.v2, t: 'グスタフさん', p: '「看板は、もう見たか？」先生に口止めされているらしい。' },
    { if: f => f.v3, t: 'ピピさん', p: '「あしたは、合唱団みんなで歌いにくるの」……まだ、ないしょだったらしい。' },
  ],
  setup(api) { setScene(api); },
  onReset(api) { setScene(api); },
  onContinue(api) { setScene(api); },
  drawCard(x) {
    // 右側に、星のしずくの薬びん
    x.save();
    x.translate(950, 330);
    const glow = x.createRadialGradient(0, 40, 10, 0, 40, 220); glow.addColorStop(0, 'rgba(255,226,140,.45)'); glow.addColorStop(1, 'rgba(255,226,140,0)');
    x.fillStyle = glow; x.beginPath(); x.arc(0, 40, 220, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#8a4fc0'; x.beginPath(); x.arc(0, 70, 110, 0, Math.PI * 2); x.fill();
    x.fillRect(-34, -110, 68, 100);
    x.fillStyle = '#b07ae0'; x.beginPath(); x.arc(0, 70, 92, Math.PI, Math.PI * 2); x.fill();
    x.fillStyle = '#a4774b'; x.fillRect(-40, -146, 80, 40);
    x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(-48, 40, 16, 34, -.3, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fffaf0'; x.fillRect(-78, 40, 156, 84);
    x.fillStyle = '#5a3a22'; x.font = '700 38px "Shippori Mincho", serif'; x.textAlign = 'center'; x.fillText('ニワトコ', 0, 96);
    x.restore();
    x.fillStyle = '#fbe7a6';
    [[800, 120, 5], [1100, 90, 6], [1140, 260, 4], [790, 520, 5], [1120, 540, 6], [770, 320, 4]].forEach(([a, b, r]) => {
      x.beginPath(); for (let i = 0; i < 10; i++) { const ang = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r : r * 2.4; x.lineTo(a + Math.cos(ang) * rr, b + Math.sin(ang) * rr); } x.fill();
    });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    const WRONG = ['うーん、ちがうみたいにゃ。\nもう一度、よく見てみよう。', 'それだと、薬の名前にならないにゃ……。\n困ったら「ヒント」を押してね。'];
    const BELL = () => Audio.seq([84, 79, 76, 72], .14, 'box');
    // 表記ゆれ（漢字→かな）をそろえてから norm
    const kana = a => norm(String(a)
      .replace(/林檎/g, 'りんご')
      .replace(/梅/g, 'うめ').replace(/干し?/g, 'ぼし')
      .replace(/花梨|榠樝|花林/g, 'かりん')
      .replace(/菊/g, 'きく')
      .replace(/合格/g, 'ごうかく')
      .replace(/薔薇/g, 'ばら').replace(/百合/g, 'ゆり').replace(/菫/g, 'すみれ').replace(/団栗/g, 'どんぐり')
      .replace(/([ゴご])[ーｰ]/g, '$1う'))
      .replace(/ringo/g, 'りんご').replace(/umeboshi/g, 'うめぼし').replace(/karin/g, 'かりん').replace(/kiku/g, 'きく').replace(/gou?kaku/g, 'ごうかく');
    const ok = n => fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags['q' + n] = true; });

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('bright'); flags.outside = true; flags.newSign = false; flags.time = 'morning'; setScene(api); api.showChara(false); }),
        N('森のおくの、小さな薬屋「ニワトコ堂」。\n朝の光が、屋根のこけをきらきら照らしている。'),
        N('わたしはツムギ。この店の、魔女の弟子。\n八つのときから七年、ここで薬づくりを習ってきた。'),
        N('……でも、けさ。\n店の戸に、見なれない紙が貼ってあった。'),
        fx(() => showPanel('notice')),
        N('「本日をもちまして、店じまいいたします」\nまちがいなく、先生の字だった。'),
        fx(() => { hidePanel(); flags.outside = false; setScene(api); }),
        fx(() => api.showChara()),
        S('surprise', 'ツムギ！ たいへんにゃ、\n先生が、どこにもいない！', 'bounce'),
        N('使い魔の黒猫、ノワ。\n先生の魔法で、昼のあいだだけ、人の姿になれる。'),
        S('worry', 'ほうきも、旅のかばんもないにゃ。\nカウンターに、ツムギあての手紙があったよ。'),
        fx(() => { showPanel('letter'); flags.intro = true; }),
        N('手紙は、先生の字で書かれていた。\nいつもより、ずっと大きな字で。'),
        S('think', '「ぜんぶしあげて、とどけておくれ」……。\n先生、なんで自分でやらないのにゃ。'),
        fx(() => hidePanel()),
        N('店じまい。じゃあ、わたしは……\nあしたから、どこへ行けばいいんだろう。'),
        S('worry', '……ツムギ。'),
        S('normal', 'とにかく、注文帳を見るにゃ。\nお客さんを待たせたら、先生におこられる。'),
        fx(() => showPanel('book')),
        N('注文帳の、今日のページ。注文が四つと、\nのりでとじられた、さいごのページ。'),
        S('think', 'それぞれのページに、先生のメモが\nはさまってる。でも、ふつうのメモじゃないにゃ。'),
        S('normal', 'あ、いちばん古いページが、\nぱらっとひらいたにゃ。'),
        fx(() => { showPanel('old'); flags.sawOld = true; }),
        N('黄ばんだページに、クレヨンの大きな字。\n「くすりやさんに なりたい　つむぎ 8さい」'),
        N('……わたしが、この店に来た日に書いたものだ。\n先生、こんなの、まだ取ってたんだ。'),
        S('smile', 'ちっちゃいツムギの字にゃ。\n「うけたまわりました」って、先生の字もある。'),
        fx(() => hidePanel()),
        S('normal', 'わかったことは、右上の「📖 手がかり」に\nメモしておくにゃ。いつでも見返せるよ。'),
        S('smile', 'さあ、①の注文からいくにゃ！', 'bounce'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Audio.play(flags.time === 'evening' ? 'mystery' : 'bright'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '🧪 ① かぜのぼうやの薬をつくる', to: 'o1', if: f => !f.q1 },
          { label: '🫙 ② グスタフさんの薬をつくる', to: 'o2', if: f => f.q1 && !f.q2 },
          { label: '🥄 ③ ピピさんの薬をつくる', to: 'o3', if: f => f.q2 && !f.q3 },
          { label: '⚖ ④ 名前のない注文の薬をつくる', to: 'o4', if: f => f.q3 && !f.q4 },
          { label: '📕 さいごのページをひらく', to: 'o5', if: f => f.q4 && !f.q5 },
          { label: '📒 注文帳を見る', to: 'bookV' },
          { label: '💬 ノワと話す', to: 'talk1', if: f => !f.t1 && !f.q4 },
          { label: '💬 ノワと話す', to: 'talk2', if: f => f.t1 && f.q2 && !f.t2 && !f.q4 },
        ]},
      ],

      /* ---- 寄り道 ---- */
      bookV: [fx(() => showPanel('book')), S('normal', '今日の注文帳にゃ。\n④のページだけ、字が大きいね。'), jump('hub')],
      talk1: [
        S('think', '先生ね、このごろ、びんのラベルを\nツムギに読ませてばかりだったにゃ。'),
        S('normal', '先週なんて、お茶にさとうじゃなくて、\nしおを入れてたにゃ。びんを、まちがえて。'),
        S('smile', '……ま、先生も、としにゃ。'),
        N('そういえば、天秤の目盛りも、\nこのごろは、わたしに読ませていた。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        S('think', 'きのうの夜、先生、おそくまで起きてたにゃ。\n大きな木の板に、なにか描いてた。'),
        S('worry', 'のぞこうとしたら、しっぽをつかまれて、\n外に出されたにゃ。ひどいにゃ。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],

      /* ---- 謎1：色をまぜる ---- */
      o1: [when(f => f.seen1, 'o1Again', 'o1First')],
      o1First: [
        fx(() => { showPanel('mix'); flags.seen1 = true; }),
        S('normal', '①は、ふもとのパン屋のぼうや。\nかぜで、ねこんでるんだって。'),
        N('はさまっていたメモには、絵の具のしずくの絵。\n棚の薬びんには、一文字ずつ札がさがっていた。'),
        S('think', 'びんに札……？\nきのうまで、こんなのなかったにゃ。'),
        jump('q1'),
      ],
      o1Again: [fx(() => showPanel('mix')), S('think', 'しずくの色と、びんの札……。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: '① かぜのぼうやに、とどける薬は？',
          check: a => kana(a).includes('りんご'),
          near: a => {
            const n = kana(a);
            if (/^(すみ|はみ|すは)/.test(n) || n.includes('すみはみ')) return ['think', 'それは、まぜる前の色の札だね。\nふたつの色をまぜたら、何色になる？'];
            if (n.includes('おれんじ') || n.includes('だいだい') || n.includes('みどり') || n.includes('むらさき')) return ['smile', '色は、ばっちりにゃ！\nこんどは、その色のびんの札を読んでみて。'];
            if (n.includes('ごんり')) return ['think', '逆から読んでるかも。\nメモの1から、じゅんばんにね。'];
            if (/^りん/.test(n)) return ['smile', 'いい感じにゃ！\n3ばんめの色も、まぜてみて。'];
            return null;
          },
          hints: [
            'メモのしずくは、ふたつずつ。\nふたつの色を「まぜる」と、何色になるかな？',
            'あか＋きいろ＝オレンジ、あお＋きいろ＝みどり。\nできた色の、びんの札を読んでみて。',
            'オレンジのびんは「リ」、みどりは「ン」、\nむらさきは「ゴ」……つなげると？',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        ok(1),
        S('surprise', '「リンゴ」！', 'bounce'),
        N('かぜの子には、すりおろしたりんご。\nわたしが熱を出すたび、先生が作ってくれた薬だ。'),
        S('smile', 'それに、先生のとっておきのはちみつを、\nひとさじ。……あれ、おいしいにゃ。'),
        N('りんごをすりおろして、びんにつめた。\nおとどけきろくに、「りんご」と書きこむ。'),
        fx(() => showPanel('record')),
        S('normal', 'きろくは、一マスに一文字ずつ。\n先生、こういうところ、きっちりしてるにゃ。'),
        fx(() => hidePanel()),
        N('昼前、パン屋のおかみさんが、受け取りに来た。'),
        T('パン屋のおかみさん', 'ありがとう、ツムギちゃん。\nこれで、ぼうやもすぐ元気になるわ。'),
        T('パン屋のおかみさん', 'あしたからも、よろしくね。\nたのしみにしてるから！'),
        S('think', '……「あしたからも」？\n店じまい、なのににゃ。'),
        fx(() => { flags.v1 = true; }),
        jump('hub'),
      ],

      /* ---- 謎2：月の満ち欠け ---- */
      o2: [when(f => f.seen2, 'o2Again', 'o2First')],
      o2First: [
        fx(() => { showPanel('moon'); flags.seen2 = true; }),
        S('normal', '②は、きこりのグスタフさん。\nからだがだるくて、力が出ないって。'),
        N('メモには「つぼの札を、月のじゅんに よむ」。\n棚には四つのつぼ。ラベルには、月の絵。'),
        S('think', 'ふとった月に、ほそい月……。\nラベルの月の形が、ぜんぶちがうにゃ。'),
        jump('q2'),
      ],
      o2Again: [fx(() => showPanel('moon')), S('think', 'ラベルの月の形……。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '② グスタフさんに、とどける薬は？',
          check: a => kana(a).includes('うめぼし'),
          near: a => {
            const n = kana(a);
            if (n.includes('めしうぼ')) return ['think', 'それは、棚にならんでるままの順番にゃ。\n「月のじゅん」に、ならべかえてみて。'];
            if (n.includes('しぼめう')) return ['think', '逆から読んでるかも。\nいちばんほそい月から、はじめてみて。'];
            if (/^うめ/.test(n)) return ['smile', 'いい感じにゃ！\nのこりの二つの月も、じゅんばんに。'];
            return null;
          },
          hints: [
            'つぼのラベルの月は、形がぜんぶちがうね。\n月って、だんだん形が変わっていくよね。',
            '月は、ほそい三日月から、だんだんふくらんで、\nまんまるの満月になる。その順にならべてみて。',
            '三日月の「う」、半月の「め」、ふくらんだ月の「ぼ」、\n満月の「し」……つなげると？',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        ok(2),
        S('surprise', '「うめぼし」にゃ！', 'bounce'),
        N('先生が毎年、夏につけている、すっぱいうめぼし。\n「つかれたら、これがいちばん」が口ぐせだ。'),
        N('いちばん古いつぼから、三つぶ。\nおとどけきろくに、「うめぼし」と書きこむ。'),
        fx(() => showPanel('record')),
        fx(() => hidePanel()),
        N('お昼すぎ、グスタフさんが、のっそりやってきた。'),
        T('グスタフさん', 'おお、すまんな。……ところで、ツムギ。\n看板は、もう見たか？'),
        T('グスタフさん', 'いや、なんでもない。\nエルダに、口止めされとるんじゃった。'),
        S('think', '……看板？\nグスタフさん、なにか知ってるにゃ。'),
        fx(() => { flags.v2 = true; }),
        jump('hub'),
      ],

      /* ---- 謎3：さじの分量 ---- */
      o3: [when(f => f.seen3, 'o3Again', 'o3First')],
      o3First: [
        fx(() => { showPanel('spoon'); flags.seen3 = true; }),
        S('normal', '③は、コマドリ合唱団のピピさん。\n歌いすぎて、のどがガラガラなんだって。'),
        N('メモには、さじの絵が三組。\n薬草だんすの引き出しには、1から9の番号。'),
        S('think', 'さじの絵の、大きさがばらばらにゃ。\nさじかけのさじと、同じ形……。'),
        jump('q3'),
      ],
      o3Again: [fx(() => showPanel('spoon')), S('think', 'さじの大きさと、引き出しの番号……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '③ ピピさんに、とどける薬は？',
          check: a => { const n = kana(a); return n.includes('かりん') && !n.includes('かりんとう'); },
          near: a => {
            const n = kana(a), d = digits(a);
            if (n.includes('のささ')) return ['think', 'さじの数を、そのまま数えたのかな？\nさじは、大きさで量がちがうにゃ。'];
            if (d === '458' || d === '4' || d === '45') return ['smile', 'その番号で、合ってるにゃ！\n引き出しの札を、読んでみて。'];
            if (n.includes('んりか')) return ['think', '逆から読んでるかも。\nメモの1から、じゅんばんにね。'];
            if (/^かり/.test(n)) return ['smile', 'いい感じにゃ！\n3ばんめも、たしてみて。'];
            return null;
          },
          hints: [
            'さじかけを見て。大さじ、中さじ、小さじ。\n大きさで、すくえる量がちがうんだ。',
            '大さじは小さじ3ばい、中さじは小さじ2はい。\nメモのさじを、小さじ何ばい分か、たしてみよう。',
            '大＋小＝4、中＋中＋小＝5、大＋大＋中＝8。\n4ばん「か」、5ばん「り」、8ばん「ん」！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        ok(3),
        fx(() => { flags.time = 'evening'; setScene(api); }),
        S('surprise', '「かりん」にゃ！', 'bounce'),
        N('ごつごつした、黄色い実。はちみつにつけて、\nのどの薬にする。ピピさんのお気に入りだ。'),
        N('おとどけきろくに、「かりん」と書きこむ。'),
        fx(() => showPanel('record')),
        fx(() => hidePanel()),
        N('日がかたむくころ、窓べにコマドリがとまった。'),
        T('ピピさん', 'ありがと、ツムギちゃん！\nこれで、あしたの歌に、まにあうわ。'),
        T('ピピさん', 'あしたは、合唱団みんなで歌いにくるの。\n……あっ、まだ、ないしょだった！'),
        N('ピピさんは、あわてて森へ飛んでいった。'),
        S('think', 'あしたの、歌……？\nみんな、なにかかくしてるにゃ。'),
        fx(() => { flags.v3 = true; }),
        when(f => !f.t2, 'talk2', 'hub'),
      ],

      /* ---- 謎4：天秤 ---- */
      o4: [when(f => f.seen4, 'o4Again', 'o4First')],
      o4First: [
        fx(() => { showPanel('book'); }),
        S('normal', '④は……名前が、書いてないにゃ。\n「目がかすんで、こまかい字が読めない」って。'),
        N('このページだけ、字が大きい。\nふるえた線で、ゆっくり書いたような字。'),
        fx(() => { showPanel('scale'); flags.seen4 = true; }),
        N('メモには、天秤の絵が四つ。\nそして「どんぐり1こと おなじ おもさの 花」。'),
        S('think', 'ばら、すみれ、ゆり、きく……。\n天秤は、ぜんぶ、ぴったりつりあってるにゃ。'),
        jump('q4'),
      ],
      o4Again: [fx(() => showPanel('scale')), S('think', 'どんぐり1こと、おなじ重さの花……。'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '④ 名前のない注文に、とどける薬は？',
          check: a => { const n = kana(a); return n.includes('きく') && !/すみれ|ばら|ゆり|どんぐり|きくらげ/.test(n); },
          near: a => {
            const n = kana(a);
            if (n.includes('すみれ')) return ['think', 'すみれは、どんぐり2こ分にゃ。\nもっと軽い花が、あるみたい。'];
            if (n.includes('ばら')) return ['think', 'ばらは、どんぐり4こ分にゃ。\nもっと軽い花を、さがそう。'];
            if (n.includes('ゆり')) return ['think', 'ゆりは、ばらより、どんぐり1こ分軽いから……\nどんぐり3こ分にゃ。ほかの花は？'];
            if (n.includes('どんぐり')) return ['think', 'どんぐりと、同じ重さの「花」だよ。\n花の名前を、こたえてね。'];
            if (/^(1|一|いち)$/.test(n)) return ['smile', 'そう、どんぐり1こ分！\nその重さの花の名前は？'];
            return null;
          },
          hints: [
            '天秤は、ぜんぶつりあってる。\nつまり、左と右が「同じ重さ」ってことだね。',
            'アの天秤で、ばらは、どんぐり4こ分。イの天秤で、\nすみれ2つが、ばら1つ分。すみれは、どんぐり何こ？',
            'すみれは、どんぐり2こ分。エの天秤で、\nそのすみれと、花2つがつりあう……「きく」！',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        ok(4),
        S('surprise', '「きく」にゃ！', 'bounce'),
        N('きくの花のお茶は、つかれた目に、よくきく。\n先生に教わった、いちばん最初の薬のひとつだ。'),
        N('ほした花びらで、お茶をいれた。\nおとどけきろくに、「きく」と書きこむ。'),
        fx(() => showPanel('record')),
        fx(() => hidePanel()),
        N('……でも、日がしずみかけても、\n④のお客さんは、だれも来なかった。'),
        S('worry', '目がかすんで、こまかい字が読めない人……。\nその人、どこにいるんだろうにゃ。'),
        fx(() => { save(); Audio.sfx('unlock'); }),
        N('そのとき。注文帳のさいごのページで、\nのりが、ぱちんと音をたててはがれた。'),
        jump('o5'),
      ],

      /* ---- 謎5：さいごのページ（ぜんぶを合わせる） ---- */
      o5: [when(f => f.seen5, 'o5Again', 'o5First')],
      o5First: [
        fx(() => { showPanel('final'); flags.seen5 = true; Audio.play('mystery'); }),
        N('さいごのページに書かれていたのは、たった一行。\n「この かみを、おとどけきろくに かさねなさい」'),
        N('はさまっていたのは、ニワトコの葉の形をした、\n穴のあいた、かたい紙。'),
        S('think', '穴が四つ……。きろくのマス目と、\n大きさがぴったりにゃ。'),
        jump('q5'),
      ],
      o5Again: [fx(() => showPanel('final')), S('think', '穴のあいた紙を、きろくにかさねると……。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: 'さいごのページが、伝えていることは？',
          check: a => { const n = kana(a); return n.includes('ごうかく') && !/りんご|うめぼし|かりん/.test(n); },
          near: a => {
            const n = kana(a);
            if (n.includes('りんご') && n.includes('うめぼし')) return ['think', '四つの名前は、ぜんぶ合ってる！\n穴からのぞく文字だけを、読んでみて。'];
            if (n.includes('くかうご')) return ['think', '下から読んでるかも。\n上の段から、じゅんばんにね。'];
            if (/^ごうか/.test(n)) return ['smile', 'あと一文字にゃ！\nいちばん下の段の穴は？'];
            if (/^ご/.test(n)) return ['smile', 'いい感じにゃ！\nその下の段の穴も、のぞいてみて。'];
            return null;
          },
          hints: [
            '穴のあいた紙を、おとどけきろくの上に\nぴったりかさねたら、どうなるかな？',
            '四すみの緑の点を合わせてかさねて、\n穴からのぞく文字を、上の段から読んでみて。',
            '1段めは「ご」、2段めは「う」、3段めは「か」、\n4段めは「く」……つなげると？',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q5 = true; Audio.play(null); }),
        S('surprise', 'ご・う・か・く……。'),
        S('surprise', '「合格」……？'),
        fx(() => hidePanel()),
        N('りんご、うめぼし、かりん、きく。\n今日、わたしが作った、四つの薬。'),
        N('その名前の中に、さいしょから、\nこの言葉がかくれていた。'),
        S('think', 'ってことは……今日の注文、\nぜんぶ、先生の試験だったのにゃ？'),
        fx(BELL),
        N('そのとき、店の戸のベルが鳴った。'),
        jump('back'),
      ],

      /* ---- 結末 ---- */
      back: [
        fx(() => { Audio.play('ending'); showPanel('witch'); }),
        T('エルダ先生', 'ただいま。……おや、\nもう、解いちまったのかい。'),
        N('エルダ先生。大きな帽子に、分厚いめがね。\nわきに、布でつつんだ大きな板をかかえている。'),
        S('surprise', '先生！ どこ行ってたにゃ！', 'shake'),
        T('エルダ先生', 'ふふ。ちょいと、村のみんなに\nあいさつ回りをね。'),
        N('「先生……今日の注文、\nぜんぶ、試験だったんですか？」'),
        T('エルダ先生', 'そうさ。ニワトコ堂の、卒業試験。\n……ツムギ。あんたは、合格だよ。'),
        N('「でも……店じまいって。わたし、\nあしたから、どこへ行けば……」'),
        T('エルダ先生', 'どこへも行かなくていい。\nここに、いておくれ。'),
        T('エルダ先生', '店じまいするのは、「わたしの」店さ。'),
        fx(() => { flags.noGlasses = true; showPanel('witch'); }),
        N('先生は、めがねをはずして、\nしょぼしょぼと、目をこすった。'),
        T('エルダ先生', 'わたしの目はね、もう、天秤の目盛りも、\nラベルの小さな字も、よく見えないんだよ。'),
        T('エルダ先生', '見えないまま、薬を作るわけには\nいかないだろう？ だから、店じまい。'),
        S('sad', '……だから、ラベルも、天秤も、\nツムギに読ませてたのにゃ……。'),
        T('エルダ先生', '④の注文は、わたしの注文さ。\n……いいにおいだね。きくのお茶だ。'),
        N('わたしは、いれておいたお茶を、先生にさし出した。\n先生は目を細めて、ひとくち飲んだ。'),
        T('エルダ先生', '……うん。よく、きく。\nわたしが教えたのより、ずっとおいしい。'),
        fx(() => showPanel('old')),
        T('エルダ先生', '覚えてるかい。七年前の雪の日、\n小さな女の子が、この店の戸をたたいたのを。'),
        T('エルダ先生', 'その子は、注文帳に、自分で注文を書いた。\n「くすりやさんに なりたい」ってね。'),
        T('エルダ先生', '長いこと、待たせたね。\nようやく、ご注文の品を、おとどけできる。'),
        fx(() => { flags.signShown = true; showPanel('sign'); }),
        N('先生が、布をほどいた。\n出てきたのは、新しい看板だった。'),
        N('「ニワトコ堂　二代目店主　ツムギ」'),
        S('tearsmile', '……きのうの夜、描いてたの、\nこれだったのにゃ。'),
        T('エルダ先生', 'あしたから、ここは、あんたの店だ。\n村のみんなにも、もう話してある。'),
        N('「あしたからも、よろしくね」\n「看板は、もう見たか」「あしたの、歌」'),
        N('みんな、知っていたんだ。\n知らなかったのは、わたしだけ。'),
        fx(() => { flags.noGlasses = false; showPanel('witch'); }),
        N('「……先生は、これから、どうするんですか」'),
        T('エルダ先生', '海の見える町に、妹がいてね。\nずっと見たかった海を、のんびりながめるさ。'),
        T('エルダ先生', '目の薬は、毎月とどけておくれ。\nそれが、二代目への、さいしょの注文だ。'),
        T('エルダ先生', 'それから、ノワ。\nツムギを、たのんだよ。'),
        S('tearsmile', '……しかたないにゃ。\nまかされてやるにゃ。'),
        N('「先生。……七年間、\nほんとうに、ありがとうございました」'),
        fx(() => { flags.wTear = true; showPanel('witch'); }),
        T('エルダ先生', 'こちらこそ。\n……いい弟子を、持ったよ。'),
        N('夕日の中で、先生は、いつものように笑った。\nめがねのおくの目が、少しだけ、ぬれていた。'),
        jump('epilogue'),
      ],
      epilogue: [
        fx(() => { hidePanel(); Object.assign(flags, { outside: true, newSign: true, time: 'morning' }); setScene(api); Audio.play('bright'); }),
        N('つぎの日の朝。'),
        fx(() => showPanel('open')),
        N('ニワトコ堂の戸に、新しい貼り紙。\n「本日　開店」'),
        fx(() => hidePanel()),
        fx(() => Audio.seq([72, 76, 79, 84, 79, 76, 72], .22, 'box')),
        N('森のおくから、コマドリ合唱団の歌が聞こえてきた。\nピピさんの声も、すっかり、もとどおりだ。'),
        S('smile', 'ツムギ！ さいしょのお客さんにゃ！\nパン屋のぼうや、すっかり元気になってる！', 'bounce'),
        N('わたしは、注文帳の新しいページをひらいた。\n二代目の、さいしょの一行を書く。'),
        fx(() => showPanel('newpage')),
        N('先生の大きな字のとなりに、\nわたしの字が、ならんだ。'),
        fx(() => hidePanel()),
        S('smile', 'さあ、開店にゃ！'),
        N('「いらっしゃいませ。\nニワトコ堂へ、ようこそ！」'),
        { t: 'clear' },
      ],
    };
  },
});
