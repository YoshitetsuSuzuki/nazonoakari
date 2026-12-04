/* 深海図書館の暗号 — シナリオ */

/* ============ 道具：決まった乱数（毎回同じ絵になるように） ============ */
function rngOf(seed) {
  let s = seed | 0;
  return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const SPINE = ['#7a2f3a', '#2f4f7a', '#3f6b4a', '#7a6232', '#5a3a6b', '#2f6b6b', '#8a4a2a', '#41485e', '#6b2f52', '#9a7a42'];
// 本棚の本（x0〜x1 の幅に、底辺 y で、高さ hmin〜hmax の本を並べる）
function rowBooks(rnd, x0, x1, y, hmin, hmax, op = .95) {
  let s = '', x = x0;
  while (x < x1) {
    const w = 9 + rnd() * 13, h = hmin + rnd() * (hmax - hmin);
    if (x + w > x1) break;
    const c = SPINE[Math.floor(rnd() * SPINE.length)];
    s += `<rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${c}" opacity="${op}"/>`;
    if (rnd() < .5) s += `<rect x="${(x + 1.5).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${(w - 3).toFixed(1)}" height="5" fill="#e9e3d2" opacity=".55"/>`;
    x += w + 1.5 + (rnd() < .06 ? 10 : 0);
  }
  return s;
}
function shelfBlock(seed, x0, x1, yTop, rows, rowH, wood = '#3a2a22') {
  const rnd = rngOf(seed);
  let s = `<rect x="${x0 - 10}" y="${yTop - 14}" width="${x1 - x0 + 20}" height="${rows * rowH + 24}" fill="${wood}"/>`;
  s += `<rect x="${x0}" y="${yTop}" width="${x1 - x0}" height="${rows * rowH}" fill="#140c0a" opacity=".85"/>`;
  for (let r = 0; r < rows; r++) {
    const yb = yTop + (r + 1) * rowH - 6;
    s += rowBooks(rnd, x0 + 4, x1 - 4, yb, rowH * .55, rowH * .86);
    s += `<rect x="${x0 - 6}" y="${yb}" width="${x1 - x0 + 12}" height="8" fill="${wood}"/>`;
  }
  return s;
}
const FISH = (x, y, s, op = .55, flip = false) =>
  `<path transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" d="M0 0 q24 -16 52 0 q-28 16 -52 0z M50 0 l16 -11 l-4 11 l4 11z" fill="#03121f" opacity="${op}"/>`;
const BUBBLES = (list) => list.map(([x, y, r, d]) => `<circle class="bub" style="animation-delay:-${d}s" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bfe9f5" stroke-opacity=".55" stroke-width="2"/>`).join('');

/* ============ ドット文字（5×7。光るラベルの文字） ============ */
const FONT = {
  'ソ': ['X...X', 'X...X', '.X..X', '....X', '...X.', '..X..', 'XX...'],
  'ラ': ['.XXX.', '.....', 'XXXXX', '....X', '...X.', '..X..', 'XX...'],
  'ヲ': ['XXXXX', '....X', 'XXXXX', '....X', '...X.', '..X..', 'XX...'],
  'ミ': ['XXX..', '...XX', '.....', 'XXX..', '...XX', '.....', 'XXXXX'],
  'テ': ['.XXX.', '.....', 'XXXXX', '..X..', '..X..', '.X...', 'X....'],
  'イ': ['....X', '...X.', '..XX.', '.X.X.', 'X..X.', '...X.', '...X.'],
  'サ': ['.X.X.', 'XXXXX', '.X.X.', '.X.X.', '...X.', '..X..', '.X...'],
  'ナ': ['..X..', 'XXXXX', '..X..', '..X..', '..X..', '.X...', 'X....'],
  'ヘ': ['.....', '.X...', 'X.X..', '...X.', '....X', '.....', '.....'],
  'ア': ['XXXXX', '....X', '..XX.', '..X..', '..X..', '.X...', 'X....'],
  'リ': ['X...X', 'X...X', 'X...X', '....X', '...X.', '..X..', '.X...'],
  'ガ': ['.X...X.', 'XXXXX.X', '.X..X..', '.X..X..', 'X...X..', '...X...', '..X....'],
  'ト': ['X....', 'X....', 'XXX..', 'X..X.', 'X....', 'X....', 'X....'],
  'ウ': ['..X..', 'XXXXX', 'X...X', '....X', '...X.', '..X..', 'XX...'],
};
// 文字列 → 7行のビット列（文字の間は1列あける）
function bitmap(word) {
  const rows = Array.from({ length: 7 }, () => '');
  [...word].forEach((ch, i) => { FONT[ch].forEach((r, k) => { rows[k] += (i ? '.' : '') + r; }); });
  return rows;
}

/* ============ 背景 ============ */
const BG = `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="hWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2236"/><stop offset="1" stop-color="#07121e"/></linearGradient>
    <linearGradient id="hSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a6a8e"/><stop offset=".6" stop-color="#0c3a5a"/><stop offset="1" stop-color="#06243a"/></linearGradient>
    <linearGradient id="hBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f4ff" stop-opacity=".34"/><stop offset="1" stop-color="#d9f4ff" stop-opacity="0"/></linearGradient>
    <linearGradient id="hFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2c3a"/><stop offset="1" stop-color="#0a121b"/></linearGradient>
    <radialGradient id="hLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd99a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient>
    <radialGradient id="hVig" cx=".5" cy=".45" r=".8"><stop offset=".5" stop-color="#01060c" stop-opacity="0"/><stop offset="1" stop-color="#01060c" stop-opacity=".75"/></radialGradient>
    <linearGradient id="dSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b3550"/><stop offset=".55" stop-color="#05192b"/><stop offset="1" stop-color="#020a12"/></linearGradient>
    <radialGradient id="dGlow" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#ffdca0" stop-opacity=".45"/><stop offset="1" stop-color="#ffdca0" stop-opacity="0"/></radialGradient>
    <linearGradient id="dLight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d0" stop-opacity=".45"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient>
    <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27305e"/><stop offset=".45" stop-color="#8a6f9e"/><stop offset=".75" stop-color="#f0a98a"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
    <linearGradient id="sSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3a07e"/><stop offset=".15" stop-color="#3c5a82"/><stop offset="1" stop-color="#14213d"/></linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>

  <!-- ===== 閲覧室（基本の背景） ===== -->
  <rect width="1600" height="900" fill="url(#hWall)"/>
  <!-- 天井のガラス窓 -->
  <path d="M300 340 L300 210 Q800 -70 1300 210 L1300 340 Z" fill="url(#hSea)"/>
  <polygon points="520,20 600,20 760,340 560,340" fill="url(#hBeam)"/>
  <polygon points="860,0 930,0 1010,340 860,340" fill="url(#hBeam)" opacity=".8"/>
  <polygon points="1120,60 1170,60 1200,340 1080,340" fill="url(#hBeam)" opacity=".6"/>
  <path d="M960 120 q90 -40 200 -10 q40 12 70 -8 q-10 30 -60 34 q-110 20 -210 -16z" fill="#06263c" opacity=".55"/>
  ${FISH(420, 230, 1.1)}${FISH(470, 260, .8, .45)}${FISH(1180, 250, 1, .5, true)}${FISH(700, 150, .7, .4)}
  ${BUBBLES([[380, 300, 5, 1], [395, 270, 3, 4], [1240, 300, 6, 2], [1220, 280, 3, 6], [820, 300, 4, 3]])}
  <g fill="none" stroke="#7ea7b8" stroke-width="10">
    <path d="M300 340 L300 210 Q800 -70 1300 210 L1300 340"/>
    <path d="M800 340 L800 70 M800 340 L520 120 M800 340 L1080 120 M800 340 L360 200 M800 340 L1240 200" stroke-width="6" opacity=".8"/>
    <path d="M360 250 Q800 40 1240 250" stroke-width="5" opacity=".7"/>
  </g>
  <rect x="280" y="336" width="1040" height="14" fill="#5d7f8e"/>
  <!-- 左右の本棚 -->
  ${shelfBlock(11, 40, 300, 180, 7, 82)}
  ${shelfBlock(12, 1300, 1560, 180, 7, 82)}
  <!-- 正面の大書架 -->
  ${shelfBlock(13, 330, 1270, 362, 5, 72)}
  <!-- ペンダントライト -->
  <circle cx="440" cy="120" r="150" fill="url(#hLamp)"/><circle cx="1160" cy="120" r="150" fill="url(#hLamp)"/>
  <line x1="440" y1="0" x2="440" y2="96" stroke="#2a3440" stroke-width="3"/><line x1="1160" y1="0" x2="1160" y2="96" stroke="#2a3440" stroke-width="3"/>
  <path d="M414 120 q26 -34 52 0z" fill="#c9a46a"/><path d="M1134 120 q26 -34 52 0z" fill="#c9a46a"/>
  <!-- 床と貸出台 -->
  <rect y="740" width="1600" height="160" fill="url(#hFloor)"/>
  <path d="M0 760 H1600" stroke="#33465a" stroke-width="3"/>
  <path d="M500 730 Q800 690 1100 730 L1110 850 Q800 815 490 850 Z" fill="#5a3b2a"/>
  <path d="M500 730 Q800 690 1100 730 L1100 748 Q800 708 500 748 Z" fill="#7a5238"/>
  <rect x="960" y="660" width="10" height="56" fill="#2a2a30"/><path d="M940 666 q25 -30 50 0z" fill="#3f6f78"/><circle cx="965" cy="700" r="70" fill="url(#hLamp)"/>
  <rect x="620" y="706" width="110" height="22" rx="4" fill="#e9dfc8" opacity=".85"/>
  <text x="675" y="723" text-anchor="middle" font-size="15" fill="#3a2a20" font-family="Zen Maru Gothic, sans-serif">かしだし</text>

  <!-- ===== 海の底（ドームの外） ===== -->
  <g id="lyDock" style="display:none">
    <rect width="1600" height="900" fill="url(#dSea)"/>
    <polygon points="300,0 380,0 600,900 420,900" fill="url(#hBeam)" opacity=".35"/>
    <polygon points="1100,0 1150,0 1260,900 1120,900" fill="url(#hBeam)" opacity=".25"/>
    ${FISH(260, 200, 1.2, .5)}${FISH(330, 240, .7, .4)}${FISH(1330, 160, 1.3, .45, true)}${FISH(1250, 300, .8, .4, true)}
    <!-- ドーム -->
    <ellipse cx="800" cy="690" rx="560" ry="100" fill="url(#dGlow)"/>
    <path d="M300 700 Q300 260 800 250 Q1300 260 1300 700 Z" fill="#9fd0e0" fill-opacity=".1" stroke="#8fc0d2" stroke-width="6"/>
    <path d="M800 250 L800 700 M560 290 Q520 480 540 700 M1040 290 Q1080 480 1060 700 M330 520 Q800 470 1270 520" fill="none" stroke="#8fc0d2" stroke-width="3" opacity=".6"/>
    <g opacity=".45">${shelfBlock(21, 380, 760, 470, 3, 60, '#5a3a22')}${shelfBlock(22, 840, 1220, 470, 3, 60, '#5a3a22')}</g>
    <ellipse cx="800" cy="560" rx="380" ry="190" fill="url(#dGlow)" opacity=".7"/>
    <!-- 入口 -->
    <rect x="690" y="520" width="220" height="190" rx="8" fill="#26394a" stroke="#8fc0d2" stroke-width="5"/>
    <rect x="708" y="560" width="88" height="148" fill="#bfe6f2" fill-opacity=".25" stroke="#8fc0d2" stroke-width="3"/>
    <rect x="804" y="560" width="88" height="148" fill="#bfe6f2" fill-opacity=".25" stroke="#8fc0d2" stroke-width="3"/>
    <rect x="720" y="530" width="160" height="24" rx="3" fill="#cfe2e8" opacity=".8"/>
    <path d="M736 542 h14 M760 538 v10 M780 542 h16 M808 540 h10 M830 538 v10 M850 542 h18" stroke="#3a4a55" stroke-width="3"/>
    <path d="M760 534 l12 18 l-6 6 l14 16" stroke="#e6f6fb" stroke-width="2" fill="none"/>
    <!-- 海底 -->
    <path d="M0 720 Q200 690 400 715 T800 705 T1200 720 T1600 700 V900 H0Z" fill="#0b1c25"/>
    <path d="M0 780 Q300 760 600 790 T1200 780 T1600 790 V900 H0Z" fill="#071319"/>
    <g fill="none" stroke="#1d4a3a" stroke-width="7" stroke-linecap="round" opacity=".8">
      <path d="M180 760 q-20 -60 0 -120 q20 -60 0 -120"/><path d="M215 770 q20 -50 0 -100 q-20 -50 0 -100"/>
      <path d="M1400 760 q-20 -70 0 -140 q20 -60 0 -110"/><path d="M1440 770 q18 -40 0 -90"/>
    </g>
    <!-- 潜水艇 -->
    <g transform="translate(150 470)">
      <polygon points="200,30 560,-40 560,130 200,70" fill="url(#dLight)"/>
      <ellipse cx="120" cy="50" rx="120" ry="52" fill="#d9a441"/>
      <rect x="90" y="-14" width="60" height="30" rx="8" fill="#c48f2f"/>
      <circle cx="190" cy="44" r="26" fill="#bfe6f2" opacity=".85"/><circle cx="190" cy="44" r="26" fill="none" stroke="#8a6420" stroke-width="5"/>
      <circle cx="70" cy="50" r="10" fill="#6b4c1a"/><circle cx="110" cy="50" r="10" fill="#6b4c1a"/>
      <path d="M0 50 l-22 -20 v40z" fill="#8a6420"/>
    </g>
    ${BUBBLES([[330, 470, 5, 0], [345, 430, 3, 3], [600, 600, 4, 5], [1000, 480, 6, 2], [1015, 450, 3, 7], [1200, 600, 4, 1]])}
  </g>

  <!-- ===== 目録室 ===== -->
  <g id="lyCat" style="display:none">
    <rect width="1600" height="900" fill="#0f2335"/>
    <rect y="600" width="1600" height="300" fill="#3a2a22"/><rect y="596" width="1600" height="8" fill="#5a4030"/>
    <rect y="760" width="1600" height="140" fill="#1a2632"/>
    <!-- 丸窓 -->
    <circle cx="170" cy="250" r="96" fill="url(#hSea)" stroke="#7ea7b8" stroke-width="14"/>${FISH(120, 250, .8, .5)}
    <circle cx="1440" cy="240" r="90" fill="url(#hSea)" stroke="#7ea7b8" stroke-width="14"/>${FISH(1420, 220, .7, .45, true)}
    <!-- 目録棚（引き出し） -->
    <rect x="270" y="210" width="600" height="540" rx="6" fill="#6b4630"/>
    ${[...Array(8)].map((_, r) => [...Array(6)].map((_, c) => {
      const x = 286 + c * 96, y = 226 + r * 64;
      return `<rect x="${x}" y="${y}" width="88" height="56" rx="3" fill="#8a5c3c"/><rect x="${x + 26}" y="${y + 9}" width="36" height="14" fill="#efe4cc" opacity=".85"/><rect x="${x + 34}" y="${y + 32}" width="20" height="8" rx="3" fill="#c9a253"/>`;
    }).join('')).join('')}
    <!-- 額の原稿 -->
    <rect x="980" y="190" width="310" height="400" fill="#5a3a22"/><rect x="998" y="208" width="274" height="364" fill="#f3ead4"/>
    ${[...Array(8)].map((_, c) => [...Array(12)].map((_, r) => `<rect x="${1010 + c * 32}" y="${222 + r * 28}" width="26" height="24" fill="none" stroke="#c9967a" stroke-width="1" opacity=".55"/>`).join('')).join('')}
    ${[...Array(8)].map((_, c) => `<path d="M${1023 + c * 32} ${232} v${150 + (c * 37) % 120}" stroke="#4a3a30" stroke-width="3" stroke-dasharray="6 18" opacity=".55"/>`).join('')}
    <circle cx="1135" cy="120" r="110" fill="url(#hLamp)"/>
  </g>

  <!-- ===== 書庫 ===== -->
  <g id="lyStack" style="display:none">
    <rect width="1600" height="900" fill="#081420"/>
    ${[0, 1, 2, 3].map(i => {
      const k = 1 - i * .2, top = 180 + i * 50, bot = 760 - i * 70, lx = 120 + i * 140, rx = 1480 - i * 140, w = 120 * k;
      return `<polygon points="${lx},${top} ${lx + w},${top + 30} ${lx + w},${bot - 20} ${lx},${bot}" fill="#22303c" opacity="${.9 - i * .15}"/>
        <polygon points="${rx},${top} ${rx - w},${top + 30} ${rx - w},${bot - 20} ${rx},${bot}" fill="#22303c" opacity="${.9 - i * .15}"/>
        ${[...Array(6)].map((_, r) => { const y1 = top + (bot - top) * (r + 1) / 7; return `<path d="M${lx} ${y1} L${lx + w} ${y1 + 4}" stroke="#4a5a68" stroke-width="3"/><path d="M${rx} ${y1} L${rx - w} ${y1 + 4}" stroke="#4a5a68" stroke-width="3"/>`; }).join('')}`;
    }).join('')}
    <rect x="690" y="330" width="220" height="300" fill="#0d1a26"/>
    <path d="M0 60 H1600 M0 90 H1600" stroke="#2a3a48" stroke-width="10"/>
    <!-- 符号の札 -->
    <rect x="330" y="230" width="230" height="150" rx="6" fill="#c9b48a"/><rect x="342" y="242" width="206" height="126" fill="#e6d9b8"/>
    ${[0, 1, 2, 3].map(r => [...Array(r ? 9 : 6)].map((_, c) => `<circle cx="${360 + c * 21}" cy="${264 + r * 28}" r="6" fill="none" stroke="#3a2a20" stroke-width="2.5"/>`).join('')).join('')}
    <!-- 机と日誌 -->
    <circle cx="1130" cy="600" r="220" fill="url(#hLamp)"/>
    <rect x="960" y="660" width="380" height="24" fill="#6b4630"/><rect x="980" y="684" width="24" height="120" fill="#4a3020"/><rect x="1296" y="684" width="24" height="120" fill="#4a3020"/>
    <path d="M1040 660 l70 -16 l70 16 l-70 6z" fill="#f3ead4"/><path d="M1110 644 v22" stroke="#9a8a70" stroke-width="2"/>
    <rect x="1240" y="600" width="10" height="60" fill="#2a2a30"/><path d="M1218 606 q27 -32 54 0z" fill="#3f6f78"/>
    <rect y="800" width="1600" height="100" fill="#0a121b"/>
  </g>

  <!-- ===== 消灯後の閲覧室 ===== -->
  <g id="lyDark" style="display:none">
    <rect width="1600" height="900" fill="#010509" opacity=".93"/>
    <path d="M300 340 L300 210 Q800 -70 1300 210 L1300 340" fill="none" stroke="#5f8fa8" stroke-opacity=".25" stroke-width="8"/>
    <g id="glowDots" filter="url(#glow)"></g>
  </g>

  <!-- ===== 夜明けの海の上 ===== -->
  <g id="lySky" style="display:none">
    <rect width="1600" height="900" fill="url(#sSky)"/>
    <circle cx="800" cy="610" r="90" fill="#fff0c8" opacity=".95"/>
    <circle cx="800" cy="610" r="200" fill="#fff0c8" opacity=".15"/>
    <path d="M200 260 q60 -30 120 0 q40 -20 80 4 q-100 18 -200 -4z M1100 200 q70 -30 140 0 q40 -16 90 6 q-120 16 -230 -6z" fill="#f5c9b0" opacity=".55"/>
    <path d="M560 300 q8 -8 16 0 q8 -8 16 0 M620 330 q6 -6 12 0 q6 -6 12 0" stroke="#3a2f4a" stroke-width="3" fill="none"/>
    <rect y="610" width="1600" height="290" fill="url(#sSea)"/>
    <path d="M700 640 h200 M660 670 h280 M720 700 h160 M640 740 h320" stroke="#ffe3b0" stroke-width="4" opacity=".55"/>
    <g transform="translate(980 600)"><ellipse cx="80" cy="30" rx="90" ry="28" fill="#3a2f2a"/><rect x="60" y="-6" width="40" height="22" rx="6" fill="#3a2f2a"/></g>
  </g>

  <rect width="1600" height="900" fill="url(#hVig)"/>
</svg>`;

/* ============ 謎の材料 ============ */
// 分類表（瑠璃浜分類）
const CLASSES = [
  ['0', 'そうき（じてん・ずかん）', '#f2efe6', '白'],
  ['1', 'うみと そら', '#f2c94c', '黄'],
  ['2', 'うみの いきもの', '#5fbf6a', '緑'],
  ['3', 'ふねと みなと', '#e0584f', '赤'],
  ['4', 'ものがたり', '#2f6fe0', '青'],
  ['5', 'えほん', '#f29ac0', '桃'],
];
const LCOL = CLASSES.map(c => c[2]);

// 2類の棚：[分類番号, 著者記号, 書名, 高さ]
const SHELF2 = [
  ['210', 'カ', 'くらげのくらし', 92], ['223', 'ナ', 'さかなのなまえ', 84], ['482', 'モ', 'にんぎょのうた', 96],
  ['231', 'ヒ', 'ひとでのほし', 80], ['245', 'イ', 'いかとたこ', 74], ['117', 'ク', 'しおのみちひき', 90],
  ['258', 'ソ', '深海魚のなかま', 98], ['263', 'ハ', 'うみがめの旅', 82], ['351', 'ロ', 'とうだいの本', 86],
  ['274', 'ミ', 'くじらのうた', 94], ['031', 'ク', 'うみのことば辞典', 100], ['289', 'ヨ', 'さんごのもり', 78],
];

// 開館の辞（縦書き・8行×12字。右の行から）
const JIHO = [
  'うみのそこへ、ようこそ。',
  'ぼくらのほんが、ねむる。',
  'ひかりは、とどかなくても',
  'ほんをひらけばあかるい。',
  'しずかなうみで、よんでね',
  'ならびも、だいじなことば',
  'わたしは、ずっとだいすき',
  'ししょ　しおみなぎさ　　',
].map(s => [...s]);
// 穴あきカードの穴（行は右から1、字は上から1）
const HOLES = [[3, 2], [5, 1], [6, 6], [7, 3], [7, 9], [7, 10]];

// 祖母の貸出カード
const CARD = [['4月21日', '5月5日'], ['4月22日', '5月6日'], ['1月18日', '2月1日'], ['6月18日', '7月2日'], ['1月28日', '2月11日']];

// 司書の符号（ひらがな1字 ↔ 記号1つ）
const CODE_KANA = 'としよかんのきまりほはたいせつにむもえするひらをめて';
const SHAPES = [
  '<circle cx="12" cy="12" r="8"/>',
  '<path d="M12 4 L20 19 L4 19Z"/>',
  '<rect x="5" y="5" width="14" height="14"/>',
  '<path d="M12 3 L21 12 L12 21 L3 12Z"/>',
  '<path d="M3 13 q4.5 -8 9 0 t9 0"/>',
  '<path d="M16 4 a8 8 0 1 0 0 16 a6.5 6.5 0 1 1 0 -16Z"/>',
  '<path d="M4 6 q8 18 16 0"/>',
  '<path d="M12 3 V21 M5 10 L12 3 L19 10"/>',
];
const MODS = ['', '<circle cx="12" cy="13" r="2.2" fill="currentColor" stroke="none"/>', '<path d="M2 12 H22"/>', '<path d="M5 23 H19"/>'];
const GLYPH = (() => {
  const idx = [...Array(32).keys()], rnd = rngOf(2024);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const m = {}; [...CODE_KANA].forEach((k, i) => { m[k] = idx[i]; }); return m;
})();
const DECOMP = { 'ょ': ['よ', 'sm'], 'び': ['ひ', 'dk'], 'が': ['か', 'dk'], 'で': ['て', 'dk'] };
function glyph(ch) {
  if (ch === ' ') return '<span class="sk-sp"></span>';
  if (/[一二三、]/.test(ch)) return `<span class="sk-num">${ch}</span>`;
  const [base, mark] = DECOMP[ch] || [ch, ''];
  const g = GLYPH[base]; const sh = SHAPES[g % 8], md = MODS[Math.floor(g / 8)];
  return `<span class="sk-g ${mark}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${sh}${md}</svg>${mark === 'dk' ? '<i>〃</i>' : ''}</span>`;
}
const codeLine = s => `<div class="sk-cl">${[...s].map(glyph).join('')}</div>`;
const RULES = ['としょかんの きまり', '一、ほんは たいせつに よむ', '二、かりた ものは かえす', '三、よるは とびらを しめて かえる'];
const DIARY = 'よるの ものがたりを よんで';

// 大書架の中ほど（7段）：1 の場所は 4類（青）、それ以外は飾り
const WALL = (() => {
  const bm = bitmap('ソラヲミテ').map(r => '.' + r + '.'), rnd = rngOf(77);
  return bm.map(r => [...r].map(c => {
    if (c === 'X') return 4;
    const v = rnd(); return v < .66 ? 0 : [1, 2, 3, 5][Math.floor(rnd() * 4)];
  }));
})();

/* ============ パネル ============ */
function glassHTML() {
  const W = 74, word = ['シ', 'ズ', 'カ', 'ニ'];
  const t = (c, i) => `<text x="${20 + i * W + W / 2}" y="50" dominant-baseline="central" text-anchor="middle" font-size="62" font-weight="700" fill="#e8f6fb" font-family="Zen Maru Gothic,Hiragino Maru Gothic ProN,sans-serif">${c}</text>`;
  const pane = (vb, clip, inner) => `<svg class="sk-pane" viewBox="${vb}"><defs><clipPath id="${clip.id}"><rect x="0" y="${clip.y}" width="420" height="${clip.h}"/></clipPath></defs>
    <rect x="0" y="0" width="420" height="100" fill="#1d4a62" opacity=".55"/>
    <g clip-path="url(#${clip.id})">${inner}</g>
    <path d="M${clip.id === 'skTop' ? '300 8 l14 18 l-8 6 l16 22' : '90 50 l-12 14 l10 6 l-8 18'}" stroke="#d6f0f8" stroke-width="1.6" fill="none" opacity=".7"/></svg>`;
  return `<div class="sk-glass">
    <div class="sk-lb">外側のガラス</div>
    ${pane('0 14 420 38', { id: 'skTop', y: 0, h: 50 }, word.map(t).join(''))}
    <div class="sk-lb">内側のガラス</div>
    <div class="sk-skew">${pane('0 48 420 38', { id: 'skBot', y: 50, h: 50 }, word.map((c, i) => t(c, i + 1)).join('') + '<path d="M40 56 l20 22 M58 60 l-14 18" stroke="#a9cbd8" stroke-width="4"/>')}</div>
  </div><div class="cap">扉の上の札。水圧で、二枚のガラスがひび割れてずれている</div>`;
}
function cardHTML(withDials) {
  return `<div class="sk-cardwrap"><div class="sk-card">
      <div class="sk-ch">瑠璃浜海中図書館　貸出カード</div>
      <div class="sk-bn">書名　<span></span></div>
      <table class="sk-ct"><tr><th>貸出日</th><th>返却期限</th><th>氏名</th><th>返却印</th></tr>
      ${CARD.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td><td>汐見</td><td><b>済</b></td></tr>`).join('')}
      <tr><td></td><td></td><td></td><td></td></tr></table>
    </div>
    <div class="sk-card sk-back"><span class="sk-ch">（うら）</span><p>ミナトへ　きげんは、はじまりの ことばで かぞえてね。<span class="sk-sig">ナギサ</span></p></div></div>
    ${withDials ? `<div class="lock sk-lock">${'？？？？？'.split('').map(c => `<div class="dial">${c}</div>`).join('')}</div>` : ''}
    <div class="cap">${withDials ? '祖母の貸出カードと、貸出台の引き出しの錠（ひらがな5文字）' : '祖母の遺品の、貸出カード（表とうら）'}</div>`;
}
function genkoHTML(mode) {
  // mode: 'text' 原稿 / 'card' 穴あきカード
  let s = '';
  for (let r = 0; r < 12; r++) for (let vc = 0; vc < 8; vc++) {
    const c = 7 - vc; // 画面の左から見た列 → 右からの行番号
    if (mode === 'text') {
      const ch = JIHO[c][r];
      s += `<div>${ch === '　' ? '' : ch}</div>`;
    } else {
      s += `<div class="${HOLES.some(([hc, hr]) => hc === c + 1 && hr === r + 1) ? 'hole' : ''}"></div>`;
    }
  }
  return `<div class="sk-genko ${mode}">${s}</div>`;
}
const PANELS = {
  glass: () => glassHTML(),
  card: () => cardHTML(false),
  cardlock: () => cardHTML(true),
  classes: () => `<div class="sk-plate"><div class="sk-pt">瑠璃浜分類　ラベルの色</div>
    ${CLASSES.map(([n, name, col, cn]) => `<div class="sk-cls"><i style="background:${col}"></i><b>${n}類</b><span>${name}</span><small>${cn}</small></div>`).join('')}</div>
    <div class="cap">閲覧室の柱に貼られた分類表</div>`,
  rules: () => `<div class="sk-wood">${RULES.map((l, i) => `<div class="${i ? '' : 'sk-wt'}">${l}</div>`).join('')}</div><div class="cap">閲覧室の入口にかかった札</div>`,
  shelf2: () => `<div class="sk-shelfwrap"><div class="sk-sign">2類　うみの いきもの</div><div class="sk-shelf">
    ${SHELF2.map(([no, k, tt, h], i) => `<div class="sk-book" style="height:${h * 1.55}px;background:${SPINE[(i * 3) % SPINE.length]}"><div class="tt">${tt}</div>
      <div class="sk-lab" style="background:${LCOL[+no[0]]};color:${no[0] === '4' ? '#fff' : '#2a2030'}"><small>${no}</small>${k}</div></div>`).join('')}
    </div></div><div class="cap">ラベル：上が分類番号、下が著者記号（著者の頭文字）</div>`,
  jiho: () => `<div class="sk-frame">${genkoHTML('text')}</div><div class="cap">目録室の額「開館の辞」（縦書き・右の行から読む）</div>`,
  grille: () => `<div class="sk-two"><div><div class="sk-lb">穴あきの目録カード</div><div class="sk-catcard">${genkoHTML('card')}<span class="sk-rod"></span></div><div class="sk-note">うら：「はじまりの ことばに かさねて」</div></div>
    <div><div class="sk-lb">開館の辞</div><div class="sk-frame">${genkoHTML('text')}</div></div></div>
    <div class="cap">カードと原稿用紙は、ちょうど同じ大きさ</div>`,
  code: () => `<div class="sk-codebox"><div class="sk-lb">書庫の壁の札（符号）</div><div class="sk-cplate">${RULES.map(codeLine).join('')}</div>
    <div class="sk-lb">業務日誌・最後のページ</div><div class="sk-diary"><div class="sk-dd">閉館の日。いつもの符号で。</div>${codeLine(DIARY)}</div></div>
    <div class="cap">〃 の印は、記号の右上についている</div>`,
  wall: () => {
    const bw = 18, rh = 25, DUSK = ['#4a3a34', '#3a3a40', '#5a4636', '#40363c', '#4a4038', '#38403a'];
    let s = '';
    WALL.forEach((row, r) => {
      const y = r * rh;
      s += `<rect x="0" y="${y + rh - 3}" width="${row.length * bw + 8}" height="3" fill="#6b4a2e"/>`;
      row.forEach((cls, c) => {
        const x = 4 + c * bw, h = 18 + ((r * 7 + c * 13) % 4);
        s += `<rect x="${x}" y="${y + rh - 3 - h}" width="${bw - 2}" height="${h}" fill="${DUSK[(r * 5 + c * 3) % DUSK.length]}"/>`;
        s += `<rect x="${x + 2}" y="${y + rh - 15}" width="${bw - 6}" height="10" rx="1" fill="${LCOL[cls]}"/>`;
      });
    });
    return `<div class="sk-wall"><svg viewBox="0 0 ${WALL[0].length * bw + 8} ${WALL.length * rh}">${s}</svg></div><div class="cap">正面の大書架、中ほどの7段（少し離れて見たところ）</div>`;
  },
};

/* ============ 作品固有の CSS ============ */
const CSS = `
#panel{background:rgba(6,18,32,.94);border-color:rgba(143,192,210,.45)}
#chara{filter:drop-shadow(0 0 16px rgba(110,220,215,.55))}
#chara.show{opacity:.94}
.bub{animation:skRise 7s linear infinite;transform-box:fill-box}
@keyframes skRise{from{transform:translateY(0);opacity:1}to{transform:translateY(-260px);opacity:0}}
#panel .cap{color:#a9c4cf}
.sk-lb{font-size:12px;color:#a9d4e2;text-align:center;margin:2px 0}
.sk-glass{width:min(80vw,420px)}
.sk-pane{display:block;width:100%;height:auto;border:2px solid #8fc0d2;border-radius:4px;background:#0c2a3c}
.sk-skew{transform:skewX(-7deg) scaleY(1.04);margin:0 10px}
.sk-cardwrap{display:flex;flex-direction:column;gap:5px;align-items:center}
.sk-card{background:#f6efd9;color:#3a2e26;border-radius:4px;padding:6px 10px;width:min(80vw,300px);font-size:12px}
.sk-back{display:flex;gap:6px;align-items:baseline;font-size:12px;line-height:1.5;background:#efe5c8;padding:5px 10px}
.sk-back .sk-ch{flex:none}
.sk-back p{font-family:"Shippori Mincho",serif}
.sk-sig{margin-left:.8em}
.sk-ch{font-weight:700;color:#2f5a78;text-align:center;font-size:12px}
.sk-bn{border-bottom:1px solid #b9a88a;margin:4px 0 6px;padding-bottom:2px}
.sk-ct{border-collapse:collapse;width:100%}
.sk-ct th,.sk-ct td{border:1px solid #b9a88a;padding:1px 2px;text-align:center;font-size:clamp(10px,2.8vw,12px);height:19px;white-space:nowrap}
.sk-ct th{background:#e8dcbc;font-weight:700}
.sk-ct td:nth-child(3){font-family:"Shippori Mincho",serif}
.sk-ct b{color:#c0394b;border:1.5px solid #c0394b;border-radius:50%;padding:0 2px;font-size:10px}
.sk-lock{margin-top:6px;padding:0}.sk-lock .dial{width:36px;height:44px;font-size:22px}
.sk-plate{background:#e9e2cf;color:#2a2a30;border-radius:6px;padding:8px 12px;width:min(80vw,330px)}
.sk-pt{font-weight:700;text-align:center;margin-bottom:6px;color:#2f5a78}
.sk-cls{display:grid;grid-template-columns:22px 38px 1fr auto;align-items:center;gap:6px;font-size:14px;padding:2px 0;border-bottom:1px dashed #b9b09a}
.sk-cls i{width:18px;height:12px;border:1px solid #888;display:block}
.sk-cls small{color:#6a6050}
.sk-wood{background:linear-gradient(#7a5236,#5d3d27);color:#f6ead2;border-radius:8px;padding:10px 18px;font-family:"Shippori Mincho",serif;
  font-size:clamp(14px,3.8vw,17px);line-height:1.9;border:3px solid #3f2818}
.sk-wt{text-align:center;font-weight:700;color:#ffe2a0;letter-spacing:.2em}
.sk-shelfwrap{background:#1c120c;border-radius:6px;padding:6px 6px 0;width:min(88vw,560px)}
.sk-sign{background:#e9e2cf;color:#2f5a2f;font-weight:700;font-size:13px;text-align:center;border-radius:3px;margin:0 auto 6px;width:60%}
.sk-shelf{display:flex;gap:2px;align-items:flex-end;justify-content:center;border-bottom:8px solid #5b3a24}
.sk-book{flex:1 1 0;max-width:42px;min-width:0;border-radius:3px 3px 1px 1px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding-top:6px;
  box-shadow:inset -3px 0 0 rgba(0,0,0,.25), inset 2px 0 0 rgba(255,255,255,.12)}
.sk-book .tt{writing-mode:vertical-rl;white-space:nowrap;font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(8px,2.2vw,12px);color:#fbf3e2;letter-spacing:.02em;overflow:hidden}
.sk-lab{width:88%;margin-bottom:4px;border-radius:2px;text-align:center;font-weight:700;font-size:clamp(11px,3.2vw,15px);line-height:1.05;padding:2px 0}
.sk-lab small{display:block;font-size:clamp(7px,2vw,10px);font-weight:500}
.sk-frame{background:#5a3a22;padding:5px;border-radius:3px;display:inline-block}
.sk-genko{display:grid;grid-template-columns:repeat(8,var(--cs));grid-auto-rows:var(--cs);--cs:clamp(14px,3.9vw,22px);background:#f3ead4;gap:0}
.sk-genko>div{border:1px solid rgba(201,150,122,.6);display:grid;place-items:center;font-family:"Shippori Mincho",serif;font-weight:700;color:#2a2020;font-size:calc(var(--cs) * .7);line-height:1}
.sk-genko.card{background:#f6f1e2}
.sk-genko.card>div{border-color:rgba(160,150,130,.25)}
.sk-genko.card>div.hole{background:#11202c;border-radius:2px;box-shadow:inset 0 0 0 2px #0a141c}
.sk-catcard{position:relative;background:#f6f1e2;padding:5px 5px 18px;border-radius:3px;display:inline-block}
.sk-rod{position:absolute;left:50%;bottom:4px;width:12px;height:10px;margin-left:-6px;border-radius:50%;background:#11202c}
.sk-two{display:flex;gap:10px;justify-content:center;align-items:flex-start}
.sk-two>div{display:flex;flex-direction:column;align-items:center}
.sk-two .sk-genko{--cs:clamp(13px,3.6vw,20px)}
.sk-note{font-size:11px;color:#e8dcc0;margin-top:3px}
.sk-codebox{width:min(86vw,440px)}
.sk-cplate{background:#e6d9b8;color:#2a2020;border-radius:5px;padding:6px 8px;border:3px solid #a8946a}
.sk-diary{background:#f6efd9;color:#2a2020;border-radius:3px;padding:6px 8px;background-image:repeating-linear-gradient(transparent 0 27px,#cfdbe6 27px 28px)}
.sk-dd{font-size:12px;font-family:"Shippori Mincho",serif;color:#4a3a30}
.sk-cl{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;min-height:calc(var(--g) + 6px);--g:clamp(15px,4.4vw,22px);margin:2px 0}
.sk-g{position:relative;width:var(--g);height:var(--g);display:inline-block;margin:0 1px}
.sk-g svg{width:100%;height:100%;display:block}
.sk-g.sm{width:calc(var(--g) * .62);height:calc(var(--g) * .62)}
.sk-g i{position:absolute;right:-5px;top:-7px;font-style:normal;font-size:11px;font-weight:700}
.sk-sp{width:calc(var(--g) * .55)}
.sk-num{font-size:calc(var(--g) * .8);font-family:"Shippori Mincho",serif;line-height:var(--g);margin-right:1px}
.sk-wall{background:#1c120c;border-radius:6px;padding:6px;width:min(90vw,600px)}
.sk-wall svg{display:block;width:100%;height:auto}
.note .pv .sk-shelfwrap,.note .pv .sk-wall{width:min(92vw,560px)}
`;

/* ============ 場面の切り替え ============ */
const LAYERS = { dock: 'lyDock', cat: 'lyCat', stack: 'lyStack', dark: 'lyDark', sky: 'lySky' };
// stage: 0 海の底 / 1 閲覧室 / 2 目録室 / 3 貸出台 / 4 書庫 / 5 大書架 / 6 消灯 / 7 海の上
const STAGE_LAYER = ['dock', null, 'cat', null, 'stack', null, 'dark', 'sky'];
function setLayer(api, name) {
  Object.values(LAYERS).forEach(id => { const g = api.$(id); if (g) g.style.display = 'none'; });
  if (name && api.$(LAYERS[name])) api.$(LAYERS[name]).style.display = '';
}
const applyStage = api => setLayer(api, STAGE_LAYER[api.flags.stage || 0]);

Nazo.boot({
  id: 'shinkai',
  title: '深海図書館の暗号',
  titleHTML: '深海図書館の<br>暗号',
  label: '謎解きノベル',
  minutes: '約30分',
  hashtag: '深海図書館の暗号',
  clearTitle: '最後の貸出。',
  cardTitle: ['深海図書館の', '暗号'],
  cardTop: '#0f2c46',
  cardBottom: '#040c16',
  workPage: '../../works/shinkai.html',
  guideline: '../../streaming.html',
  bg: BG,
  chara: { name: 'イサナ', hair: 'short', hairColor: '#8fd2cf', outfit: 'coat', outfitColor: '#1f3552', accent: '#5fd6cb', skin: '#e9eef2', accessory: 'glasses' },
  hub: 'hub', hubBgm: 'mystery',
  css: CSS,
  panels: PANELS,
  notes: [
    { t: '祖母の言葉', p: '「ミナト。あの図書館に、あなたに借りてきてほしい本があるの」\n「あの子はきっと、まだ明かりを消していない」' },
    { t: '祖母の貸出カード', p: '書名の欄だけが空白。うらに祖母の字で「きげんは、はじまりの ことばで かぞえてね」。', pv: 'card' },
    { if: f => f.met, t: 'イサナ', p: '瑠璃浜海中図書館の案内係の人工知能。閉館から三十年、ひとりで図書館を守ってきた。規則にとても忠実。' },
    { if: f => f.seen1 && !f.s1, t: '扉の上の札', p: '外側のガラスに文字の上半分、内側のガラスに下半分が残っている。', pv: 'glass' },
    { if: f => f.s1, t: '扉の上の札', p: '解けた：「シズカニ」' },
    { if: f => (f.stage || 0) >= 1, t: 'としょかんの きまり', pv: 'rules' },
    { if: f => (f.stage || 0) >= 1, t: '分類表', p: '本の背のラベルの色は、分類で決まっている。\n4類（ものがたり）の青いラベルにだけ、祖母が「特別な塗料」を混ぜたらしい（イサナ談）。', pv: 'classes' },
    { if: f => f.seen2, t: '祖母の最後の言いつけ', p: '「この並びを、決して変えないで」\nイサナは三十年、一冊も本を動かしていない。明かりも一度も消していない。' },
    { if: f => f.seen2 && !f.s2, t: '2類の棚', pv: 'shelf2' },
    { if: f => f.s2, t: '2類の棚', p: '解けた：「モクロク」――目録室へ。' },
    { if: f => (f.stage || 0) >= 2, t: '開館の辞', p: '図書館が開いた日の、祖母の言葉。原稿用紙に縦書き。', pv: 'jiho' },
    { if: f => f.seen3 && !f.s3, t: '穴あきの目録カード', p: '目録室の「シ」の引き出しの奥にあった。文字のないカードに、四角い穴。', pv: 'grille' },
    { if: f => f.s3, t: '穴あきの目録カード', p: '解けた：「かしだしだい」――貸出台へ。' },
    { if: f => f.seen4 && !f.s4, t: '貸出台の引き出し', p: 'ひらがな5文字のダイヤル錠がかかっている。', pv: 'cardlock' },
    { if: f => f.s4, t: '貸出台の引き出し', p: '解けた：「うみぼたる」――中には書庫の鍵。' },
    { if: f => f.seen5 && !f.s5, t: '司書の符号', p: '祖母が謎解きの会で使っていた符号。書庫の壁の札と、業務日誌の最後のページ。', pv: 'code' },
    { if: f => f.s5, t: '業務日誌の最後の一行', p: '「よるの ものがたりを よんで」' },
    { if: f => f.seen6 && !f.s6, t: '正面の大書架', p: '0類（辞典）の棚なのに、色ちがいのラベルがあちこちに混じっている。「この棚だけは、一冊も動かさないで」。', pv: 'wall' },
  ],
  setup(api) {
    // 消灯後に光るラベル（大書架いっぱいの文字）
    const g = api.$('glowDots');
    if (g) {
      let s = '';
      ['イサナヘ', 'ソラヲミテ', 'アリガトウ'].forEach((w, li) => {
        const bm = bitmap(w), d = 12, x0 = 800 - bm[0].length * d / 2, y0 = 190 + li * 112;
        bm.forEach((row, r) => [...row].forEach((c, k) => {
          if (c === 'X') s += `<rect x="${x0 + k * d}" y="${y0 + r * d}" width="8" height="7" rx="1.5" fill="#86b8ff"/>`;
        }));
      });
      g.innerHTML = s;
    }
    applyStage(api);
  },
  onReset(api) { setLayer(api, 'dock'); },
  onContinue(api) { applyStage(api); },
  drawCard(x) {
    // 右側に、海の底のガラスのドーム図書館
    const cx = 950, by = 470;
    x.save();
    const rg = x.createRadialGradient(cx, by - 90, 20, cx, by - 90, 300);
    rg.addColorStop(0, 'rgba(255,214,150,.30)'); rg.addColorStop(1, 'rgba(255,214,150,0)');
    x.fillStyle = rg; x.fillRect(700, 60, 500, 520);
    // 光の筋
    x.fillStyle = 'rgba(210,240,255,.08)';
    [[820, 60], [930, 30], [1060, 70]].forEach(([sx, sy]) => { x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 40, sy); x.lineTo(sx + 110, by); x.lineTo(sx - 30, by); x.fill(); });
    // ドームの中の本棚
    x.save(); x.beginPath(); x.ellipse(cx, by, 190, 230, 0, Math.PI, 0); x.closePath(); x.clip();
    x.fillStyle = 'rgba(40,30,30,.85)'; x.fillRect(cx - 190, by - 230, 380, 230);
    const rnd = rngOf(5), cols = ['#c9a46a', '#7a9fd0', '#d07a6a', '#8ac08a', '#e0c070', '#b08ac0'];
    for (let r = 0; r < 5; r++) {
      const y = by - 18 - r * 42; let bx = cx - 185;
      while (bx < cx + 180) { const w = 8 + rnd() * 9, h = 24 + rnd() * 12; x.fillStyle = cols[Math.floor(rnd() * cols.length)]; x.globalAlpha = .75; x.fillRect(bx, y - h, w, h); bx += w + 2; }
      x.globalAlpha = 1; x.fillStyle = '#5a3a22'; x.fillRect(cx - 190, y, 380, 5);
    }
    x.restore();
    // ガラス
    x.strokeStyle = '#9fd0e0'; x.lineWidth = 5; x.beginPath(); x.ellipse(cx, by, 190, 230, 0, Math.PI, 0); x.stroke();
    x.lineWidth = 2; x.globalAlpha = .6;
    x.beginPath(); x.moveTo(cx, by - 230); x.lineTo(cx, by); x.stroke();
    x.beginPath(); x.ellipse(cx, by, 95, 230, 0, Math.PI, 0); x.stroke();
    x.beginPath(); x.moveTo(cx - 175, by - 90); x.quadraticCurveTo(cx, by - 120, cx + 175, by - 90); x.stroke();
    x.globalAlpha = 1;
    x.fillStyle = '#26394a'; x.fillRect(cx - 210, by, 420, 18);
    // 海底
    x.fillStyle = '#081620'; x.beginPath(); x.moveTo(720, by + 18); x.quadraticCurveTo(950, by - 6, 1180, by + 18); x.lineTo(1180, 600); x.lineTo(720, 600); x.fill();
    // 魚と泡
    x.fillStyle = 'rgba(180,220,240,.35)';
    const fish = (fx, fy, s) => { x.beginPath(); x.moveTo(fx, fy); x.quadraticCurveTo(fx + 24 * s, fy - 14 * s, fx + 50 * s, fy); x.quadraticCurveTo(fx + 24 * s, fy + 14 * s, fx, fy); x.moveTo(fx + 48 * s, fy); x.lineTo(fx + 64 * s, fy - 10 * s); x.lineTo(fx + 64 * s, fy + 10 * s); x.fill(); };
    fish(780, 150, 1); fish(1080, 190, .8); fish(1040, 120, .6);
    x.strokeStyle = 'rgba(200,235,250,.6)'; x.lineWidth = 2;
    [[1150, 330, 6], [1160, 290, 4], [1140, 255, 3], [760, 300, 5], [770, 268, 3]].forEach(([bx, bY, r]) => { x.beginPath(); x.arc(bx, bY, r, 0, Math.PI * 2); x.stroke(); });
    x.restore();
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const stage = n => fx(() => { flags.stage = n; applyStage(api); });
    // 漢字・カタカナ・「を/お」を吸収してひらがなに
    const kana = s => norm(String(s)
      .replace(/静/g, 'しず').replace(/目録/g, 'もくろく').replace(/室/g, 'しつ')
      .replace(/貸し?出し?/g, 'かしだし').replace(/台/g, 'だい').replace(/カウンター/g, 'かうんた')
      .replace(/海/g, 'うみ').replace(/蛍/g, 'ほたる').replace(/夜/g, 'よる').replace(/物語/g, 'ものがたり')
      .replace(/読/g, 'よ').replace(/空/g, 'そら').replace(/見/g, 'み')).replace(/を/g, 'お');

    return {
      start: [
        fx(() => { Audio.play('night'); flags.stage = 0; applyStage(api); api.showChara(false); }),
        N('夜の海の底に、灯りがともっている――。\n瑠璃浜の漁師たちは、昔からそう噂していた。'),
        N('沖合、水深八十メートル。\n三十年前に閉じられた「瑠璃浜海中図書館」。'),
        N('誰もいないはずのそのドームに、\n毎晩、明かりがつくのだという。'),
        fx(() => api.memory(true)),
        N('――先月、祖母が亡くなった。\n最後の日、祖母は一枚のカードをわたしの手に握らせた。'),
        T('おばあちゃん', 'ミナト。……あの図書館に、\nあなたに借りてきてほしい本があるの。'),
        T('おばあちゃん', 'あの子はきっと、まだ明かりを消していない。'),
        N('「あの子」が誰なのか聞く前に、祖母は眠ってしまった。'),
        fx(() => api.memory(false)),
        N('祖母――汐見ナギサは、あの図書館の、最後の司書だった。'),
        N('借りた小型潜水艇で、ゆっくりと潜っていく。\nライトの先に、ぼんやり光るガラスのドームが見えてきた。'),
        N('入口の、二重ガラスの扉。\nその向こうに、青白い人影が立っていた。'),
        fx(() => { api.showChara(true); flags.met = true; }),
        S('surprise', '……ご、ご来館の方、ですか？', 'bounce'),
        S('normal', '失礼しました。わたしは当館の案内係、イサナと申します。\n人工知能……と言えば、伝わるでしょうか。'),
        S('smile', '三十年ぶりの、お客さまです。'),
        N('わたしは名乗った。汐見ミナト。\n汐見ナギサの孫だ、と。'),
        S('surprise', 'ナギサさんの……！\nナギサさんは、お元気ですか？'),
        N('……すぐには、答えられなかった。'),
        S('think', '……あ、いえ。まずは中へどうぞ、\nと言いたいところなのですが。'),
        S('worry', 'この扉を開けるには、合言葉が必要です。\n合言葉は、扉の上の札に書いてあります。'),
        S('sad', '……書いてあった、のですが。\n水圧でガラスがひび割れて、ずれてしまいまして。'),
        S('normal', 'わたしが合言葉を教えることは、規則で禁止されています。\n……すみません。規則ですので。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Audio.play(flags.stage ? 'mystery' : 'night'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          // 海の底
          { label: '🔍 扉の上の札を見る', to: 'q1', if: f => !f.stage },
          { label: '💬 イサナと話す', to: 'talkDock', if: f => !f.stage && !f.tD },
          // 閲覧室
          { label: '📚 「2類」の棚を調べる', to: 'q2', if: f => f.stage === 1 },
          { label: '🏷 柱の分類表を見る', to: 'classes', if: f => f.stage === 1 },
          { label: '📋 入口の札を見る', to: 'rules', if: f => f.stage === 1 },
          { label: '💬 イサナと話す', to: 'talkHall', if: f => f.stage === 1 && !f.tH },
          // 目録室
          { label: '🗂 目録の引き出しを調べる', to: 'q3', if: f => f.stage === 2 },
          { label: '🖼 額の原稿を見る', to: 'jiho', if: f => f.stage === 2 },
          { label: '💬 イサナと話す', to: 'talkCat', if: f => f.stage === 2 && !f.tC },
          // 貸出台
          { label: '🔒 貸出台の引き出しを調べる', to: 'q4', if: f => f.stage === 3 },
          { label: '💬 イサナと話す', to: 'talkCounter', if: f => f.stage === 3 && !f.tK },
          // 書庫
          { label: '📓 業務日誌を読む', to: 'q5', if: f => f.stage === 4 },
          { label: '💬 イサナと話す', to: 'talkStack', if: f => f.stage === 4 && !f.tS },
          // 大書架
          { label: '📚 正面の大書架を見る', to: 'q6', if: f => f.stage === 5 },
          { label: '💬 イサナと話す', to: 'talkWall', if: f => f.stage === 5 && !f.tW },
          // いつでも
          { label: '🪪 祖母の貸出カードを見る', to: 'card' },
        ]},
      ],

      card: [
        fx(() => showPanel('card')),
        when(f => f.cardSeen, 'cardRe', 'cardFirst'),
      ],
      cardFirst: [
        N('祖母の遺品の、古い貸出カード。\n書名の欄だけが、なぜか空白のままだ。'),
        N('貸出日と返却期限の欄には、日付が五つ。\nうらには、祖母の丸い字。'),
        S('think', '……この字。ナギサさんの字です。\nうらの「はじまりのことば」……何のことでしょう。'),
        fx(() => flags.cardSeen = true),
        jump('hub'),
      ],
      cardRe: [N('祖母の貸出カード。\n「きげんは、はじまりの ことばで かぞえてね」。'), jump('hub')],

      talkDock: [
        S('normal', '最後のお客さまは、閉館の日に来た子どもたちでした。\n海底トンネルが崩れて、それきりです。'),
        S('smile', 'それから三十年。照明、空調、本の湿気取り。\n毎日、わたしが管理してきました。'),
        S('think', '規則は、ナギサさんと一緒に決めました。\nわたし、規則を守るのは得意なんです。'),
        fx(() => flags.tD = true),
        jump('hub'),
      ],

      /* ---------- 謎1：ずれたガラス ---------- */
      q1: [
        fx(() => { showPanel('glass'); flags.seen1 = true; }),
        when(f => f.q1intro, 'q1in', 'q1first'),
      ],
      q1first: [
        N('札は、二枚のガラスにはさまれていたらしい。\n外側には文字の上半分、内側には下半分だけが残っている。'),
        S('worry', '水圧で、内側のガラスが横にすべってしまったんです。\n……わたしには、直す手がありません。'),
        fx(() => flags.q1intro = true),
        jump('q1in'),
      ],
      q1in: [
        { t: 'input', id: 'q1', prompt: '扉の合言葉は？（カタカナでもひらがなでも）',
          check: a => kana(a) === 'しずかに',
          near: a => {
            const n = kana(a);
            if (n === 'しすかに') return ['think', '惜しいです。二文字目に、点々が残っていませんか？'];
            if (n === 'しずか') return ['think', 'あと一文字、あるはずです。'];
            if (n.length === 4 && n.startsWith('し')) return ['think', '一文字目は合っていそうです。\n内側のガラスが、どちらへずれたか……。'];
            return null;
          },
          hints: [
            '外側には上半分、内側には下半分。\n二枚を重ねれば、もとの文字に戻るはずです。',
            '内側のガラスは、ちょうど一文字ぶん右にずれています。\n外側の一文字目と、内側の二文字目が、同じ文字です。',
            '一文字目は「シ」、二文字目は点々のついた「ス」……。\n図書館でいちばん大切な、あのお願いです。',
          ],
          wrong: ['……扉は、開きません。', 'ちがうようです。上と下、うまく合っていますか？'],
          ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s1 = true; }),
        N('「シズカニ」――。\nガコン、と重い音がして、扉が開いた。'),
        S('smile', '……はい。図書館では、お静かに。\nようこそ、瑠璃浜海中図書館へ。', 'bounce'),
        fx(() => Audio.sfx('unlock')),
        stage(1),
        N('ドームの中は、驚くほど明るかった。\n天井のガラス窓の向こうを、魚の影がゆっくり横切っていく。'),
        N('壁という壁が、本棚だった。\n三十年、誰にも読まれていない本たちが、きちんと並んでいる。'),
        S('smile', '明かりも、一度も消していません。\n……ナギサさんが帰ってきたとき、暗かったら困りますから。'),
        N('――夜の海の灯りは、これだったのだ。'),
        S('normal', 'ナギサさんの「借りてきてほしい本」ですか？\n……ごめんなさい。わたしには、心当たりがありません。'),
        S('think', 'でも、ナギサさんが何か残したなら……\nきっと、本棚のどこかです。'),
        jump('hub'),
      ],

      /* ---------- 閲覧室 ---------- */
      classes: [
        fx(() => showPanel('classes')),
        N('柱に、分類表が貼ってある。\n本の背のラベルは、分類ごとに色が決まっているらしい。'),
        S('normal', '4類、ものがたりの青いラベルにだけ、\nナギサさんが特別な塗料を混ぜたそうです。'),
        S('think', '何のためかは……教えてもらえませんでした。'),
        jump('hub'),
      ],
      rules: [
        fx(() => showPanel('rules')),
        N('閲覧室の入口に、木の札がかかっている。\n「としょかんの きまり」。'),
        S('smile', 'ナギサさんが、子どもたちのために書いた札です。\nわたしは、三つとも守っています。'),
        jump('hub'),
      ],
      talkHall: [
        S('normal', 'この図書館の本は、一万二千冊。\nわたしは、そのすべてを一文字残らず覚えています。'),
        S('think', '……ミナトさん。ナギサさんは、どうして\n三十年、一度も来てくれなかったのでしょう。'),
        N('わたしは、まだ何も言えなかった。\n「あとで、ちゃんと話すね」とだけ答えた。'),
        S('normal', '……はい。お待ちしています。\n待つのは、得意ですから。'),
        fx(() => flags.tH = true),
        jump('hub'),
      ],

      /* ---------- 謎2：迷子の本 ---------- */
      q2: [
        fx(() => { showPanel('shelf2'); flags.seen2 = true; }),
        when(f => f.q2intro, 'q2in', 'q2first'),
      ],
      q2first: [
        N('「2類　うみの いきもの」の棚。\n背表紙の下に、色つきのラベルが貼ってある。'),
        S('normal', 'ラベルの数字は分類番号。下のカタカナは著者記号、\n著者の名前の頭文字です。'),
        S('worry', '……ただ、この棚には、まちがった本が混じっているんです。\n並べ直したいのですが、できません。'),
        S('sad', 'ナギサさんの、最後の言いつけなんです。\n「この並びを、決して変えないで」と。'),
        fx(() => flags.q2intro = true),
        jump('q2in'),
      ],
      q2in: [
        { t: 'input', id: 'q2', prompt: 'この棚が告げる言葉は？（ひらがなで）',
          check: a => ['もくろく', 'もくろくしつ', 'もくろくかあど', 'もくろくかど', 'もくろくばこ'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'くろくも' || n === 'くろくも') return ['think', '文字は合っています！\n読む順番は、棚の左から……。'];
            if (n.startsWith('もくろ')) return ['think', 'あと少しです。ちがう色のラベル、全部読みましたか？'];
            if (/^[かなひいそはみよ]+$/.test(n) && n.length >= 3) return ['think', 'それは、正しい場所にいる2類の本たちです。\n読むべきなのは……？'];
            if (n.includes('もく') || n.includes('くろ')) return ['think', 'いい線です。ちがう色のラベルを、左から順に。'];
            return null;
          },
          hints: [
            'ここは2類の棚。2類のラベルは、分類表では緑色です。\nそうでない本が、混じっていますね。',
            'ちがう色のラベルの本は、4冊。\n左から順に、ラベルのカタカナを読んでみてください。',
            '「モ」「ク」「ロ」「ク」……。\n本を探すときに使う、あれです。',
          ],
          wrong: ['……ちがうようです。', 'うーん。まちがった本は、どれでしょう。'],
          ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s2 = true; }),
        S('surprise', '「モクロク」……目録！', 'bounce'),
        S('think', 'まちがった本だけを読むと、言葉になる……。\nナギサさん、わざと並べていたんですね。'),
        S('normal', '目録室は、この奥です。\n本の住所録のような部屋ですよ。'),
        fx(() => Audio.sfx('select')),
        stage(2),
        N('小さな部屋の壁一面に、手のひらほどの引き出しが並んでいた。'),
        N('奥の壁には、額に入った原稿用紙。\n「開館の辞」――図書館が開いた日の、祖母の言葉だ。'),
        jump('hub'),
      ],

      /* ---------- 目録室 ---------- */
      jiho: [
        fx(() => showPanel('jiho')),
        N('原稿用紙に、縦書きの、まっすぐな字。\n右の行から、ゆっくり読んだ。'),
        S('smile', '「ならびも、だいじなことば」……。\nナギサさんの口ぐせでした。'),
        fx(() => flags.jihoSeen = true),
        jump('hub'),
      ],
      talkCat: [
        S('smile', 'ナギサさんは、よく「謎解きの会」を開いていました。\n子どもたちに暗号を出して、図書館じゅうを探検させるんです。'),
        S('think', 'わたしも手伝いました。\n……答えは、いつも最後まで教えてもらえませんでしたが。'),
        fx(() => flags.tC = true),
        jump('hub'),
      ],

      /* ---------- 謎3：穴あきカード ---------- */
      q3: [
        fx(() => { showPanel('grille'); flags.seen3 = true; }),
        when(f => f.q3intro, 'q3in', 'q3first'),
      ],
      q3first: [
        N('引き出しを順に開けていくと、「シ」の引き出しの奥に、\n一枚だけ妙なカードがあった。'),
        N('目録カードなのに、文字がひとつもない。\nかわりに、小さな四角い穴がいくつか開いている。'),
        S('think', 'うらに、何か書いてありますね。\n「はじまりの ことばに かさねて」……。'),
        fx(() => flags.q3intro = true),
        jump('q3in'),
      ],
      q3in: [
        { t: 'input', id: 'q3', prompt: 'カードの穴からのぞく言葉は？（ひらがなで）',
          check: a => ['かしだしだい', 'かしだしかうんた', 'かうんた', 'かしだしだいのひきだし'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'しかしだだい') return ['think', '惜しい……！ でも原稿用紙は縦書きです。\n右の行から、上から下へ読んでみては？'];
            if (n === 'いだしだしか' || n === 'いだだしかし') return ['think', '読む向きが、逆かもしれません。'];
            if (n === 'かしだし' || n === 'かしだしだ') return ['think', 'あと少し。最後の穴まで読みましたか？'];
            if (n.includes('かし') || n.includes('しだ')) return ['think', 'いい線です。穴は六つありますよ。'];
            return null;
          },
          hints: [
            '「はじまりのことば」は、きっと額の「開館の辞」。\nカードと原稿用紙は、ちょうど同じ大きさです。',
            'カードを原稿用紙に重ねると、穴から一文字ずつ見えます。\n縦書きなので、右の行から、上から下へ。',
            '右から3行目の上から2字目が「か」、5行目の1字目が「し」……\n「か・し・だ・し・だ・い」。',
          ],
          wrong: ['……ちがうようです。', '穴の位置、もう一度たしかめてみましょう。'],
          ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s3 = true; }),
        S('surprise', '「かしだしだい」……貸出台！', 'bounce'),
        S('normal', '閲覧室のまんなかの、貸出カウンターです。\nナギサさんが、いつも座っていた場所……。'),
        stage(3),
        N('貸出台には、鍵のかかった引き出しがあった。\nひらがなのダイヤルが、五つ並んでいる。'),
        S('worry', 'この錠も、合言葉です。\n……わたしは知りません。閉館の日に、ナギサさんが変えたので。'),
        jump('hub'),
      ],

      /* ---------- 貸出台 ---------- */
      talkCounter: [
        S('smile', 'ナギサさんはここで、貸出カードにハンコを押していました。\n「返却期限を、まもってね」って。'),
        S('think', 'ミナトさんのそのカード、書名が空白ですね。\n……そんなカード、ナギサさんが作るはずがないのに。'),
        fx(() => flags.tK = true),
        jump('hub'),
      ],

      /* ---------- 謎4：返却期限 ---------- */
      q4: [
        fx(() => { showPanel('cardlock'); flags.seen4 = true; }),
        when(f => f.q4intro, 'q4in', 'q4first'),
      ],
      q4first: [
        S('think', 'ミナトさん。そのカード、さっきから気になっていたんです。'),
        S('normal', '返却期限の日付が、ばらばらです。\nそれに、うらの「はじまりのことば」……。'),
        S('surprise', '「開館の辞」も、はじまりの言葉ですよね？'),
        fx(() => flags.q4intro = true),
        jump('q4in'),
      ],
      q4in: [
        { t: 'input', id: 'q4', prompt: '引き出しの合言葉は？（ひらがな5文字）',
          check: a => ['うみぼたる', 'うみほたる'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'らしわくか') return ['think', '惜しいです。縦書きの原稿用紙は、\n右の行が一行目ですよ。'];
            if (n.startsWith('うみ')) return ['think', 'はじめの二文字は合っています！\n残りの日付も、同じように。'];
            if (n.startsWith('う')) return ['think', '一文字目は合っていそうです。'];
            return null;
          },
          hints: [
            '「はじまりのことば」は「開館の辞」。\n日付の数字で、原稿用紙のどこかを指しているのでは？',
            '使うのは、貸出日ではなく返却期限の列です。\n「月」が右から何行目、「日」がその行の上から何字目。',
            '5月5日は、右から5行目の上から5字目……「う」。\n同じように、5月6日、2月1日、7月2日、2月11日も。',
          ],
          wrong: ['……ダイヤルは、動きません。', 'ちがうようです。日付の数え方、合っていますか？'],
          ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { hidePanel(); Audio.sfx('unlock'); flash(); flags.s4 = true; }),
        N('「うみぼたる」――。\nカチリ、とダイヤルが止まり、引き出しが開いた。'),
        S('smile', 'うみぼたる。夜の海で、青く光る小さな生き物です。\n……ナギサさんは、光るものが好きでした。'),
        N('引き出しの中には、真鍮の鍵が一本。\n札には「書庫」とある。'),
        S('normal', '書庫は、この閲覧室の床の下です。\n……わたしの本体も、書庫のどこかにあるそうです。'),
        fx(() => Audio.sfx('select')),
        stage(4),
        N('狭い階段を降りると、背の高い棚がぎっしりと並んでいた。\n空気は冷たく、紙のにおいがした。'),
        N('奥の机に、一冊のノートが開いたまま置かれている。'),
        jump('hub'),
      ],

      /* ---------- 書庫 ---------- */
      talkStack: [
        S('think', '書庫の奥に、わたしの「本体」があるそうです。\n……自分では、見たことがありません。'),
        S('normal', 'ナギサさんは「あなたは、この図書館でいちばん大事な一冊よ」と\n笑っていました。冗談だと思いますけど。'),
        fx(() => flags.tS = true),
        jump('hub'),
      ],

      /* ---------- 謎5：司書の符号 ---------- */
      q5: [
        fx(() => { Audio.play('tense'); showPanel('code'); flags.seen5 = true; }),
        when(f => f.q5intro, 'q5in', 'q5first'),
      ],
      q5first: [
        N('ノートの表紙には「業務日誌」。\n最後のページに、見たことのない記号が並んでいる。'),
        S('worry', 'ナギサさんの「符号」です。\n謎解きの会で、子どもたちによく出していました。'),
        S('think', '解き方は、教えてもらっていません。\nでも、書庫の壁の札にも、同じ符号が……。'),
        fx(() => flags.q5intro = true),
        jump('q5in'),
      ],
      q5in: [
        { t: 'input', id: 'q5', prompt: '日誌の最後の一行は？（ひらがなで）',
          check: a => kana(a) === 'よるのものがたりおよんで',
          near: a => {
            const n = kana(a);
            if (n === 'よるのものかたりおよんて' || n === 'よるのものかたりおよんで' || n === 'よるのものがたりおよんて') return ['think', 'ほとんど読めています！\n〃の印がついた記号は、点々のついた音では？'];
            if (n.includes('ものがたり') || n.includes('ものかたり')) return ['think', 'そこまで読めました！ 残りも、同じ表で。'];
            if (n.startsWith('よるの')) return ['think', '「よるの」……合っていると思います。続きを。'];
            if (n.includes('としょかん') || n.includes('たいせつ')) return ['think', 'それは壁の札の言葉ですね。\n読みたいのは、日誌の最後の一行です。'];
            return null;
          },
          hints: [
            '壁の札の符号……文字の数と並び方が、\n閲覧室の「としょかんの きまり」の札とそっくりです。',
            '同じ札なら、符号と文字が一つずつ対応します。\n〃の印は、濁点かもしれません。',
            '日誌の一つ目の記号は「よ」、二つ目は「る」。\n「よるの ものがたりを ……」。',
          ],
          wrong: ['……ちがうと思います。', 'どこかの記号を、取りちがえているかもしれません。'],
          ok: 'q5ok' },
      ],
      q5ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s5 = true; }),
        S('think', '「よるの ものがたりを よんで」……。'),
        N('夜。この図書館に、夜はない。\n三十年、一度も明かりが消えたことがないのだから。'),
        S('worry', '……消灯、ですか。'),
        S('sad', 'それは、できません。\nナギサさんが帰ってきたとき、ここが暗かったら……'),
        S('sad', '海の底で、帰り道がわからなくなってしまいます。'),
        N('三十年。\nこの人は、一晩も明かりを消さずに待っていたのだ。'),
        N('わたしは、首を横にふった。明かりは、つけたままでいい。\n明るいままで、「夜」を読んでみせる。'),
        S('normal', '……閲覧室に戻りましょう。\nナギサさんがいちばん気にしていた、正面の大書架へ。'),
        stage(5),
        N('ガラス窓の真下、壁一面の大書架。\n白いラベルの辞典の中に、ところどころ色ちがいのラベルが混じっている。'),
        jump('hub'),
      ],

      /* ---------- 大書架 ---------- */
      talkWall: [
        S('normal', 'ミナトさん。……ナギサさんのこと、\nそろそろ聞いてもいいですか？'),
        N('この棚を読んだら、ぜんぶ話す。\nわたしは、そう約束した。'),
        S('smile', '……はい。待つのは、得意ですから。'),
        fx(() => flags.tW = true),
        jump('hub'),
      ],

      /* ---------- 謎6：大書架 ---------- */
      q6: [
        fx(() => { Audio.play('tense'); showPanel('wall'); flags.seen6 = true; }),
        when(f => f.q6intro, 'q6in', 'q6first'),
      ],
      q6first: [
        S('normal', 'ここは0類、辞典の棚です。ラベルは白のはず。\nなのに、いろんな色が混じっていて……。'),
        S('think', 'ナギサさんは閉館の日、ひとりでこの棚を並べ替えていました。\n「この棚だけは、一冊も動かさないで」と。'),
        fx(() => flags.q6intro = true),
        jump('q6in'),
      ],
      q6in: [
        { t: 'input', id: 'q6', prompt: '大書架が告げる、祖母の言葉は？',
          check: a => ['そらおみて', 'そらみて'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n.startsWith('そらお') || n.startsWith('そら')) return ['think', 'そこまで見えています！\n続きの文字も、同じ色だけを追って。'];
            if (n.startsWith('そ')) return ['think', '一文字目は合っています。'];
            if (n.includes('よる') || n.includes('ものがたり')) return ['think', 'それは日誌の言葉ですね。\nその言葉を手がかりに、この棚を読むんです。'];
            return null;
          },
          hints: [
            '日誌の言葉は「よるの ものがたりを よんで」。\nものがたりの本は何類で、ラベルは何色でしたか？',
            '4類、青いラベルの本だけを見てください。\n白や黄色や赤は、いったん忘れて。',
            '青いラベルが、点で描いた文字になっています。\n一文字目は「ソ」、二文字目は「ラ」……。',
          ],
          wrong: ['……ちがう気がします。', 'ラベルの色を、もう一度。'],
          ok: 'q6ok' },
      ],
      q6ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s6 = true; Audio.play(null); }),
        S('surprise', '……「ソラヲミテ」。'),
        N('空を、見て。\n海の底の図書館で、それは誰に宛てた言葉なのだろう。'),
        S('think', '空……。わたしは、本でしか読んだことがありません。'),
        N('――答えは、もう分かっていた。\nだから、約束を守ることにした。'),
        N('わたしは、イサナに祖母のことを話した。\n先月、眠るように亡くなったこと。'),
        S('sad', '……そう、ですか。'),
        S('sad', '……ナギサさんは、もう、帰ってこないんですね。'),
        N('長い沈黙のあと、イサナは天井の明かりを見上げた。'),
        S('tearsmile', 'ミナトさん。……明かりを、消してもいいですか。'),
        S('normal', '三十年ぶりの、消灯です。'),
        fx(() => { api.showChara(false); }),
        N('ぱちん、と小さな音がして――\nドームの中が、海の色に沈んだ。'),
        stage(6),
        fx(() => Audio.play('ending')),
        N('暗闇に、青い光がぽつぽつと浮かびあがる。\nものがたりの本の、ラベルだ。'),
        N('光は、大書架いっぱいに、文字を描いていた。'),
        N('イサナヘ　ソラヲミテ　アリガトウ'),
        fx(() => api.showChara(true)),
        S('tearsmile', '……わたし宛て、だったんですね。'),
        S('sad', 'この図書館の本は、一文字残らず覚えています。\nでも、本の「並び」を読んだことは、一度もありませんでした。'),
        S('tearsmile', '……明かりを消せば、最初の夜に読めたのに。'),
        N('祖母は閉館の日、すべての本を並べ替えた。\nイサナが夜に明かりを消せば、すぐに読めるように。'),
        N('けれどイサナは三十年、明かりを消さなかった。\n祖母の帰りを、待っていたから。'),
        S('think', 'でも、ナギサさん。わたしはここから動けません。\nわたしの本体は、この図書館の――'),
        N('「あなたに借りてきてほしい本があるの」。\n祖母の言葉を、思い出した。'),
        jump('ending'),
      ],
      ending: [
        N('わたしたちは書庫へ降りた。\n蔵書原簿の、いちばん最初のページを開く。'),
        S('surprise', '……登録番号0001。書名「イサナ」。\n分類、0類。'),
        N('書庫の奥の棚に、本と同じ大きさの、小さな記憶装置が\n一冊ぶんの場所におさまっていた。'),
        S('tearsmile', 'わたし……この図書館の、蔵書だったんですね。'),
        N('わたしは、祖母の貸出カードを取り出した。\n書名の欄だけが空白の、貸出カード。'),
        N('書名の欄に、「イサナ」と書いた。\n貸出日は、今日。'),
        S('tearsmile', '……返却期限は、どうしますか？'),
        N('少し考えて、わたしは書いた。\n「空を、見あきたら」。'),
        S('smile', '……見あきる日なんて、来るでしょうか。', 'bounce'),
        fx(() => { api.showChara(false); Audio.play('night'); }),
        N('明かりの消えたドームを、潜水艇はゆっくりと離れた。'),
        stage(7),
        fx(() => Audio.play('ending')),
        N('夜明け前。潜水艇は、海面に浮かびあがった。\n東の空が、すみれ色にほどけていく。'),
        fx(() => api.showChara(true)),
        S('surprise', '……あれが、空。'),
        S('tearsmile', '本で読んだより、ずっと――\nずっと、広いです。'),
        N('その夜から、瑠璃浜の海の底に、灯りがともることはなくなった。'),
        N('図書館の最後の貸出記録には、今もこう残っている。\n書名「イサナ」。返却期限「空を、見あきたら」。'),
        { t: 'clear' },
      ],
    };
  },
});
