/* 祖父の遺した将棋盤 — シナリオ */

/* ============ 小道具 ============ */
let sgSeed = 5;
const sgRnd = () => (sgSeed = (sgSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;
const KAN = '〇一二三四五六七八九';
const ZEN = '０１２３４５６７８９';
const sqName = (f, r) => ZEN[f] + KAN[r];

/* ============ 謎のデータ ============ */
// 三十年前の指しかけの局面（▲先手＝父・正彦／△後手＝じいちゃん）。[側, 筋, 段, 字]
const BOARD = [
  ['g', 5, 1, '王'], ['g', 3, 1, '金'], ['g', 3, 2, '銀'], ['g', 2, 1, '桂'], ['g', 1, 1, '香'],
  ['g', 7, 2, '金'], ['g', 8, 1, '桂'], ['g', 9, 1, '香'], ['g', 8, 2, '飛'], ['g', 2, 8, '馬'],
  ['g', 1, 3, '歩'], ['g', 2, 3, '歩'], ['g', 3, 4, '歩'], ['g', 4, 3, '歩'], ['g', 7, 3, '歩'], ['g', 9, 3, '歩'],
  ['s', 8, 8, '玉'], ['s', 7, 8, '金'], ['s', 6, 6, '銀'], ['s', 5, 7, '銀'], ['s', 8, 9, '桂'], ['s', 2, 9, '桂'],
  ['s', 9, 9, '香'], ['s', 1, 9, '香'], ['s', 6, 8, '角'], ['s', 8, 3, 'と'],
  ['s', 9, 7, '歩'], ['s', 7, 6, '歩'], ['s', 6, 7, '歩'], ['s', 4, 7, '歩'], ['s', 3, 6, '歩'], ['s', 2, 6, '歩'], ['s', 1, 7, '歩'], ['s', 5, 3, '歩'],
];
const HANDS = { g: [['飛', 1], ['銀', 1], ['歩', 3]], s: [['金', 1]] }; // 父の金は、盤のまわりに見当たらない
const KIFU = [
  [80, '▲', '８四歩'], [81, '△', '６六歩打'], [82, '▲', '同　銀'], [83, '△', '４六角打'],
  [84, '▲', '５三歩打'], [85, '△', '２八角成'], [86, '▲', '８三歩成'], [87, '△', '７二金'],
];
// ひらがな盤（段一〜九。各行は左＝９筋 → 右＝１筋）
const HIRA = [
  'そほけるひみたさね',
  'うゆにましへめらつ',
  'くあすおのはむわせ',
  'えばちやてきをりふ',
  'かろもなぬいとばれ',
  'ひよゆんつまくけち',
  'みさぬふりそこえろ',
  'てなこいねおゆすう',
  'しわにらけめかほあ',
];
const hiraAt = (f, r) => HIRA[r - 1][9 - f];
const FUSEN = [[3, 7], [6, 2], [2, 5], [7, 8]]; // → こ・ま・ば・こ
// 王のにげみち（5×5。[列0-4 左→右, 行0-4 上→下]。王は中央。s＝父の駒（上向き）、g＝じいちゃんの駒（さかさま））
const NIGE = [
  { s: [[0, 3, '飛'], [4, 1, '飛']], g: [[1, 2, '金']], k: { '1,1': 'ろ', '2,1': 'せ', '3,1': 'ほ', '3,2': 'つ', '1,3': 'す', '2,3': 'き', '3,3': 'ゆ' } },
  { s: [[0, 1, '角'], [4, 3, '角'], [3, 4, '歩']], g: [[1, 1, '銀'], [3, 1, '金']], k: { '2,1': 'ね', '1,2': 'た', '3,2': 'こ', '1,3': 'み', '2,3': 'く', '3,3': 'ぬ' } },
  { s: [[2, 4, '金'], [2, 0, '銀'], [4, 3, '金']], g: [[2, 1, '金']], k: { '1,1': 'う', '3,1': 'て', '1,2': 'が', '3,2': 'へ', '1,3': 'め', '2,3': 'な', '3,3': 'り' } },
  { s: [[1, 4, '香'], [4, 4, '桂'], [4, 3, '桂'], [2, 4, '歩']], g: [[2, 1, '銀']], k: { '1,1': 'ひ', '3,1': 'も', '1,2': 'ち', '3,2': 'そ', '1,3': 'け', '2,3': 'わ', '3,3': 'あ' } },
  { s: [[0, 1, '龍'], [1, 4, 'と'], [3, 4, '馬']], g: [], k: { '1,1': 'さ', '2,1': 'に', '3,1': 'お', '1,2': 'し', '3,2': 'る', '1,3': 'ま', '2,3': 'よ', '3,3': 'む' } },
];

/* ============ 駒の絵 ============ */
function koma(cx, cy, w, ch, o = {}) {
  const h = w * 1.1, x1 = w * .35, x2 = w * .46;
  const d = `M0 ${-h / 2} L${x1} ${-h * .34} L${x2} ${h / 2} L${-x2} ${h / 2} L${-x1} ${-h * .34}Z`;
  const red = 'と杏圭全馬龍'.includes(ch);
  const rot = o.gote ? ' rotate(180)' : '';
  if (o.ghost) return `<g transform="translate(${cx} ${cy})${rot}"><path d="${d}" fill="rgba(255,250,235,.35)" stroke="#a0522d" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="0" y="${w * .2}" text-anchor="middle" font-size="${w * .54}" font-weight="700" fill="#a0522d" opacity=".75" ${MIN}>${ch}</text></g>`;
  return `<g transform="translate(${cx} ${cy})${rot}"><path d="${d}" fill="${o.hl ? '#ffe9a8' : '#f1d293'}" stroke="${o.hl ? '#c0392b' : '#7a5a2e'}" stroke-width="${o.hl ? 1.8 : .9}" stroke-linejoin="round"/>
    <path d="M${-x1 + 1.5} ${-h * .34 + 2} L0 ${-h / 2 + 2} L${x1 - 1.5} ${-h * .34 + 2}" stroke="#fff8e2" stroke-width="1" fill="none" opacity=".7"/>
    <text x="0" y="${w * .2}" text-anchor="middle" font-size="${w * .56}" font-weight="700" fill="${red ? '#b3261e' : '#1d1612'}" ${MIN}>${ch}</text></g>`;
}

/* ============ 背景（1600x900）：和室・縁側 ============ */
function makeBG() {
  sgSeed = 5;
  // 障子の桟
  let kumiko = '';
  for (let p = 0; p < 4; p++) {
    const x0 = 624 + p * 136;
    kumiko += `<rect x="${x0}" y="178" width="132" height="384" fill="url(#sgShoji)"/>`;
    for (let k = 1; k < 3; k++) kumiko += `<rect x="${x0 + k * 44 - 1.5}" y="178" width="3" height="384" fill="#b89a6c"/>`;
    for (let k = 1; k < 8; k++) kumiko += `<rect x="${x0}" y="${178 + k * 48 - 1.5}" width="132" height="3" fill="#b89a6c"/>`;
    kumiko += `<rect x="${x0 - 4}" y="174" width="140" height="6" fill="#8a6a44"/><rect x="${x0 - 4}" y="562" width="140" height="40" fill="#8a6a44"/><rect x="${x0 - 4}" y="174" width="6" height="428" fill="#8a6a44"/>`;
  }
  // 障子に映る庭木の影
  let leafShadow = '';
  for (let i = 0; i < 46; i++) {
    const x = 640 + sgRnd() * 520, y = 200 + sgRnd() * 250;
    leafShadow += `<ellipse cx="${x}" cy="${y}" rx="${9 + sgRnd() * 12}" ry="${5 + sgRnd() * 7}" fill="#7b8a62" opacity="${.07 + sgRnd() * .08}" transform="rotate(${sgRnd() * 180} ${x} ${y})"/>`;
  }
  // 畳（遠近）
  const vx = 800, vy = 330;
  const tx = (x, y) => vx + (x - vx) * (y - vy) / (900 - vy);
  let tatami = '';
  [600, 690, 900].forEach(y => { tatami += `<line x1="0" y1="${y}" x2="1600" y2="${y}" stroke="#2f3a2a" stroke-width="${y === 900 ? 0 : 5}" opacity=".75"/>`; });
  [-600, 0, 600, 1200, 1800, 2400].forEach(x => { tatami += `<line x1="${tx(x, 600)}" y1="600" x2="${tx(x, 900)}" y2="900" stroke="#2f3a2a" stroke-width="5" opacity=".75"/>`; });
  let weave = '';
  for (let y = 606; y < 900; y += 9) weave += `<line x1="0" y1="${y}" x2="1600" y2="${y}" stroke="#a9a364" stroke-width="1" opacity=".35"/>`;
  // 盤の上の駒（背景用の小さな駒）
  let bgKoma = '';
  BOARD.forEach(([s, f, r]) => {
    const u = (9 - f + .5) / 9, v = (r - .5) / 9;
    const y = 604 + v * 42, half = 110 + v * 22, x = 1196 + (u - .5) * 2 * half;
    bgKoma += `<path d="M${x} ${y - 4.5} L${x + 4} ${y - 2} L${x + 4.6} ${y + 3.5} L${x - 4.6} ${y + 3.5} L${x - 4} ${y - 2}Z" fill="#f4dca4" stroke="#8a6a3a" stroke-width=".7" ${s === 'g' ? `transform="rotate(180 ${x} ${y})"` : ''}/>`;
  });
  // くちなしの花
  const flower = (x, y, s = 1, op = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="0" cy="-7" rx="4.2" ry="8" fill="#fbf8ee" stroke="#d9d2bc" stroke-width=".8" transform="rotate(${i * 60 + 15})"/>`).join('')}<circle r="2.6" fill="#f2df9a"/></g>`;
  let bushFlowers = '';
  for (let i = 0; i < 34; i++) bushFlowers += flower(300 + sgRnd() * 330, 430 + sgRnd() * 150, .8 + sgRnd() * .6);
  let bushLeaves = '';
  for (let i = 0; i < 120; i++) {
    const x = 290 + sgRnd() * 360, y = 410 + sgRnd() * 200;
    bushLeaves += `<ellipse cx="${x}" cy="${y}" rx="${10 + sgRnd() * 8}" ry="${5 + sgRnd() * 3}" fill="${['#2f5a2e', '#3c6b34', '#24492a', '#46773a'][Math.floor(sgRnd() * 4)]}" transform="rotate(${sgRnd() * 180} ${x} ${y})"/>`;
  }
  // 縁側の床板
  let planks = '';
  for (let k = -8; k <= 8; k++) planks += `<line x1="${800 + k * 70}" y1="640" x2="${800 + k * 210}" y2="900" stroke="#6e4a2c" stroke-width="2.4" opacity=".55"/>`;

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="sgWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c8a2"/><stop offset="1" stop-color="#c7b38a"/></linearGradient>
    <linearGradient id="sgShoji" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1e8d2"/></linearGradient>
    <linearGradient id="sgTatami" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9b26c"/><stop offset="1" stop-color="#d2cb87"/></linearGradient>
    <linearGradient id="sgKaya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c879"/><stop offset="1" stop-color="#e2b25e"/></linearGradient>
    <linearGradient id="sgKayaSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98f45"/><stop offset="1" stop-color="#a8702f"/></linearGradient>
    <linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc0e6"/><stop offset=".7" stop-color="#d8ecf2"/><stop offset="1" stop-color="#f3f1df"/></linearGradient>
    <linearGradient id="sgEve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2a5a" stop-opacity=".55"/><stop offset=".5" stop-color="#e0784a" stop-opacity=".32"/><stop offset="1" stop-color="#ffb060" stop-opacity=".2"/></linearGradient>
    <linearGradient id="sgFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6c40"/><stop offset="1" stop-color="#c4925c"/></linearGradient>
    <linearGradient id="sgBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5536"/><stop offset="1" stop-color="#5b3c24"/></linearGradient>
    <radialGradient id="sgVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#1a1008" stop-opacity="0"/><stop offset="1" stop-color="#1a1008" stop-opacity=".5"/></radialGradient>
    <linearGradient id="sgBeamLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".32"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
  </defs>

  <!-- ===== 和室 ===== -->
  <g id="sgWashitsu">
    <rect width="1600" height="900" fill="url(#sgWall)"/>
    <!-- 天井 -->
    <rect width="1600" height="70" fill="#4a3424"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(k => `<rect x="${k * 100}" y="0" width="3" height="70" fill="#382618"/>`).join('')}
    <rect y="66" width="1600" height="8" fill="#5e432c"/>
    <!-- 欄間 -->
    <rect x="610" y="78" width="560" height="74" fill="#6b4a30"/>
    <rect x="620" y="86" width="540" height="58" fill="#fff4dc" opacity=".55"/>
    <path d="M620 130 Q660 100 700 124 Q740 148 780 118 Q820 92 860 122 Q900 150 940 118 Q980 92 1020 124 Q1060 150 1100 118 Q1130 100 1160 126 L1160 144 L620 144Z" fill="#6b4a30"/>
    <path d="M640 104 q20 -14 40 0 M760 100 q24 -12 44 2 M900 102 q20 -12 40 0 M1040 100 q22 -12 42 2" stroke="#6b4a30" stroke-width="7" fill="none" stroke-linecap="round"/>
    <!-- 長押 -->
    <rect y="152" width="1600" height="22" fill="url(#sgBeam)"/>
    <rect y="152" width="1600" height="3" fill="#a07a52" opacity=".6"/>
    <!-- 床の間 -->
    <rect x="236" y="174" width="348" height="400" fill="#c9b386"/>
    <rect x="236" y="174" width="348" height="40" fill="#7a5536"/>
    <rect x="236" y="208" width="348" height="6" fill="#4f3420"/>
    <rect x="236" y="214" width="348" height="360" fill="#000" opacity=".06"/>
    <!-- 掛け軸「初心」 -->
    <rect x="368" y="226" width="6" height="10" fill="#4a3424"/><path d="M371 222 L352 240 M371 222 L390 240" stroke="#4a3424" stroke-width="2"/>
    <rect x="346" y="238" width="50" height="10" rx="3" fill="#5b3c24"/>
    <rect x="350" y="248" width="42" height="270" fill="#8a7a5a"/>
    <rect x="356" y="262" width="30" height="236" fill="#f5eedb"/>
    <text x="371" y="320" text-anchor="middle" font-size="30" fill="#2a2018" ${MIN} font-weight="700">初</text>
    <text x="371" y="364" text-anchor="middle" font-size="30" fill="#2a2018" ${MIN} font-weight="700">心</text>
    <rect x="364" y="446" width="14" height="14" fill="none" stroke="#b3261e" stroke-width="2"/>
    <rect x="344" y="516" width="54" height="10" rx="4" fill="#5b3c24"/>
    <!-- 床板と花 -->
    <rect x="236" y="560" width="348" height="30" fill="#7a5434"/><rect x="236" y="560" width="348" height="5" fill="#a07a52"/>
    <path d="M492 556 Q478 520 488 500 L508 500 Q518 520 504 556Z" fill="#3e4a5a"/><ellipse cx="498" cy="500" rx="11" ry="4" fill="#2c3644"/>
    ${[[-30, -60], [-14, -84], [6, -72], [22, -96], [34, -56]].map(([dx, dy]) => `<path d="M498 500 Q${498 + dx * .4} ${500 + dy * .5} ${498 + dx} ${500 + dy}" stroke="#3c6b34" stroke-width="2.4" fill="none"/>`).join('')}
    ${[[-30, -60], [6, -72], [34, -56]].map(([dx, dy]) => `<ellipse cx="${498 + dx}" cy="${500 + dy + 8}" rx="9" ry="4.5" fill="#2f5a2e" transform="rotate(${dx} ${498 + dx} ${500 + dy + 8})"/>`).join('')}
    ${flower(484, 440, 1.2)}${flower(520, 404, 1.1)}${flower(468, 416, .9)}
    <!-- 床柱 -->
    <rect x="580" y="152" width="28" height="452" fill="#8d6a46"/>
    <path d="M586 170 Q590 300 584 420 Q588 520 586 600 M598 160 Q602 280 596 400 Q600 500 600 600" stroke="#6b4a2c" stroke-width="2" fill="none" opacity=".6"/>
    <!-- 障子 -->
    ${kumiko}
    ${leafShadow}
    <rect x="620" y="178" width="544" height="384" fill="#fff6d6" opacity=".18"/>
    <!-- 右の柱と襖 -->
    <rect x="1170" y="152" width="30" height="452" fill="#9a7650"/>
    <path d="M1178 170 Q1182 300 1176 440 L1178 600" stroke="#6b4a2c" stroke-width="1.6" fill="none" opacity=".5"/>
    <!-- 柱のきず（背くらべ） -->
    ${[[372, 'まさひこ'], [404, 'さわこ'], [428, 'まさひこ'], [452, 'さわこ']].map(([y, t], i) => `<path d="M1173 ${y} L1196 ${y + 1}" stroke="#4a3018" stroke-width="2"/><text x="1210" y="${y + 4}" font-size="11" fill="#5a3a20" opacity=".7" ${FONT}>${t}${['15', '10', '7', '5'][i]}</text>`).join('')}
    <rect x="1200" y="174" width="400" height="430" fill="#efe3c6"/>
    <path d="M1200 420 Q1300 380 1400 410 Q1500 440 1600 400" stroke="#c9b27e" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M1200 460 Q1320 420 1420 450 Q1520 480 1600 440" stroke="#c9b27e" stroke-width="2" fill="none" opacity=".5"/>
    <circle cx="1480" cy="300" r="40" fill="#d9c08a" opacity=".45"/>
    <rect x="1396" y="174" width="6" height="430" fill="#b89a6c"/>
    <rect x="1370" y="380" width="14" height="40" rx="4" fill="#6b4a30"/>
    <rect x="1416" y="380" width="14" height="40" rx="4" fill="#6b4a30"/>
    <rect y="596" width="1600" height="10" fill="#6b4a30"/>
    <!-- 畳 -->
    <rect y="604" width="1600" height="296" fill="url(#sgTatami)"/>
    ${weave}${tatami}
    <!-- 差しこむ光 -->
    <path d="M640 600 L1160 600 L1300 900 L520 900Z" fill="url(#sgBeamLight)"/>
    <!-- 座布団（奥：じいちゃんの席） -->
    <path d="M1140 586 Q1196 576 1252 586 L1262 604 Q1196 612 1130 604Z" fill="#6a4a7a"/>
    <!-- 将棋盤（足つき） -->
    <ellipse cx="1196" cy="742" rx="170" ry="16" fill="#2a1c10" opacity=".28"/>
    ${[[1100, 700], [1292, 700], [1126, 690], [1266, 690]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(${i > 1 ? .85 : 1})"><path d="M-14 0 Q-22 16 -12 28 Q-18 36 -8 44 L8 44 Q18 36 12 28 Q22 16 14 0Z" fill="#b5803d" stroke="#7a5228" stroke-width="1.4"/><path d="M-10 26 L10 26" stroke="#7a5228" stroke-width="1.2"/><path d="M-6 6 Q-9 16 -4 24" stroke="#f0c879" stroke-width="2" fill="none" opacity=".6"/></g>`).join('')}
    <path d="M1076 600 L1316 600 L1346 646 L1046 646Z" fill="url(#sgKaya)"/>
    ${[1, 2, 3, 4, 5, 6, 7, 8].map(k => { const v = k / 9, y = 600 + v * 46, h = 120 + v * 30; return `<line x1="${1196 - h}" y1="${y}" x2="${1196 + h}" y2="${y}" stroke="#6b4a1e" stroke-width=".8" opacity=".7"/>`; }).join('')}
    ${[1, 2, 3, 4, 5, 6, 7, 8].map(k => { const u = k / 9; return `<line x1="${1076 + u * 240}" y1="600" x2="${1046 + u * 300}" y2="646" stroke="#6b4a1e" stroke-width=".8" opacity=".7"/>`; }).join('')}
    ${bgKoma}
    <path d="M1046 646 L1346 646 L1346 700 L1046 700Z" fill="url(#sgKayaSide)"/>
    <path d="M1046 646 L1346 646" stroke="#fff0c8" stroke-width="2" opacity=".6"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${1060 + k * 52} 652 Q${1066 + k * 52} 672 ${1058 + k * 52} 696" stroke="#9a6328" stroke-width="1.4" fill="none" opacity=".5"/>`).join('')}
    <!-- 駒台と駒箱 -->
    <g transform="translate(1004 676)"><rect x="-20" y="0" width="40" height="8" fill="#b5803d" stroke="#7a5228"/><rect x="-5" y="8" width="10" height="34" fill="#9a6a32"/><rect x="-16" y="40" width="32" height="6" fill="#7a5228"/></g>
    <g transform="translate(1390 676)"><rect x="-20" y="0" width="40" height="8" fill="#b5803d" stroke="#7a5228"/><rect x="-5" y="8" width="10" height="34" fill="#9a6a32"/><rect x="-16" y="40" width="32" height="6" fill="#7a5228"/>
      <path d="M-12 -2 L-8 -9 L-4 -2Z M2 -2 L6 -9 L10 -2Z" fill="#f4dca4" stroke="#8a6a3a" stroke-width=".6"/></g>
    <g transform="translate(1440 760)"><path d="M-44 -20 L36 -20 L52 -4 L-28 -4Z" fill="#c99a5a"/><path d="M-28 -4 L52 -4 L52 18 L-28 18Z" fill="#a8783f"/><path d="M-44 -20 L-28 -4 L-28 18 L-44 2Z" fill="#8a5e2e"/>
      <path d="M-20 4 L44 4" stroke="#7a4e22" stroke-width="1.2"/></g>
    <!-- 座布団（手前：父の席） -->
    <path d="M1096 806 Q1196 788 1296 806 L1316 850 Q1196 870 1076 850Z" fill="#7a5a8a"/>
    <path d="M1096 806 Q1196 788 1296 806" stroke="#9a7aaa" stroke-width="3" fill="none"/>
    <circle cx="1196" cy="828" r="5" fill="#d9b44a"/>
    <rect width="1600" height="900" fill="url(#sgVig)"/>
  </g>

  <!-- ===== 縁側 ===== -->
  <g id="sgEngawa" style="display:none">
    <rect width="1600" height="900" fill="url(#sgSky)"/>
    <path d="M0 360 Q200 280 420 330 Q620 380 820 300 Q1020 230 1240 310 Q1420 370 1600 300 L1600 520 L0 520Z" fill="#8fa6a0" opacity=".7"/>
    <path d="M0 420 Q240 360 480 400 Q720 440 960 380 Q1200 330 1600 400 L1600 540 L0 540Z" fill="#6f8a72"/>
    <!-- 生け垣 -->
    <rect y="470" width="1600" height="90" fill="#2f4f2c"/>
    ${(() => { let s = ''; for (let x = 0; x < 1600; x += 34) s += `<circle cx="${x}" cy="${474 + (x * 7 % 9)}" r="22" fill="${x % 68 ? '#355a30' : '#3e6838'}"/>`; return s; })()}
    <!-- 庭の地面 -->
    <rect y="540" width="1600" height="120" fill="#7d8f4e"/>
    <path d="M0 560 Q400 548 800 566 Q1200 584 1600 560 L1600 660 L0 660Z" fill="#6f8445"/>
    ${[[760, 610, 46], [880, 586, 40], [990, 566, 34], [1084, 552, 28]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .36}" fill="#a9a493"/><ellipse cx="${x - 4}" cy="${y - 3}" rx="${r * .7}" ry="${r * .2}" fill="#c4c0b0"/>`).join('')}
    <!-- くちなしの茂み -->
    ${bushLeaves}${bushFlowers}
    <!-- 石灯籠 -->
    <g transform="translate(1180 470)">
      <rect x="-18" y="70" width="36" height="76" fill="#8e8b80"/><rect x="-34" y="140" width="68" height="16" fill="#7a776c"/>
      <rect x="-30" y="54" width="60" height="18" fill="#9a978c"/><rect x="-24" y="18" width="48" height="38" fill="#a4a196"/><rect x="-12" y="26" width="24" height="22" fill="#4a473e"/>
      <path d="M-46 20 Q0 -14 46 20Z" fill="#8e8b80"/><circle cx="0" cy="-10" r="8" fill="#8e8b80"/>
      <path d="M-30 150 Q-10 140 10 150" stroke="#5e7a3a" stroke-width="5" fill="none" opacity=".7"/></g>
    <!-- 軒 -->
    <rect width="1600" height="84" fill="#3e2a1a"/>
    ${(() => { let s = ''; for (let x = 0; x < 1600; x += 46) s += `<rect x="${x}" y="40" width="22" height="48" fill="#5a3c26"/><rect x="${x}" y="84" width="22" height="6" fill="#2a1a10"/>`; return s; })()}
    <rect y="84" width="1600" height="12" fill="#6b4a30"/>
    <!-- 風鈴 -->
    <g transform="translate(1260 96)"><line x1="0" y1="0" x2="0" y2="30" stroke="#555"/><path d="M-14 50 Q-14 30 0 30 Q14 30 14 50Z" fill="#cfe6f2" opacity=".85" stroke="#8ab0c4"/>
      <path d="M-10 44 q5 -4 10 0 q5 4 10 0" stroke="#4a8ac4" stroke-width="1.6" fill="none"/><line x1="0" y1="50" x2="0" y2="80" stroke="#777"/><rect x="-6" y="80" width="12" height="22" fill="#fffaf0" stroke="#c9b27e"/></g>
    <!-- 柱 -->
    <rect x="196" y="90" width="34" height="560" fill="#7a5536"/><rect x="1380" y="90" width="34" height="560" fill="#7a5536"/>
    <rect x="196" y="90" width="6" height="560" fill="#a07a52" opacity=".6"/><rect x="1380" y="90" width="6" height="560" fill="#a07a52" opacity=".6"/>
    <!-- 縁側の床 -->
    <rect y="640" width="1600" height="260" fill="url(#sgFloor)"/>
    ${planks}
    <rect y="636" width="1600" height="10" fill="#5a3c24"/>
    <!-- 父の背中 -->
    <g id="sgFather" style="display:none" transform="translate(830 520)">
      <ellipse cx="0" cy="160" rx="90" ry="14" fill="#2a1c10" opacity=".25"/>
      <path d="M-58 150 Q-66 70 -40 48 Q0 34 40 48 Q66 70 58 150Z" fill="#d6d8d4"/>
      <path d="M-40 48 Q0 34 40 48 Q34 58 0 60 Q-34 58 -40 48Z" fill="#c4c6c2"/>
      <path d="M0 60 L0 150" stroke="#b8bab6" stroke-width="2"/>
      <path d="M-58 150 Q-62 110 -54 84" stroke="#b8bab6" stroke-width="2" fill="none"/>
      <rect x="-12" y="26" width="24" height="16" fill="#d9b493"/>
      <ellipse cx="0" cy="8" rx="26" ry="30" fill="#2a2420"/>
      <path d="M-24 0 Q-20 -18 0 -22 Q20 -18 24 0" stroke="#8a8580" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M-14 -16 q6 -4 12 0 M4 -14 q6 -4 12 0" stroke="#9a958f" stroke-width="2" fill="none" opacity=".6"/>
      <ellipse cx="-26" cy="10" rx="5" ry="8" fill="#d9b493"/><ellipse cx="26" cy="10" rx="5" ry="8" fill="#d9b493"/>
    </g>
    <rect width="1600" height="900" fill="url(#sgVig)"/>
  </g>

  <!-- 夕方 -->
  <rect id="sgEveL" width="1600" height="900" fill="url(#sgEve)" style="display:none"/>
</svg>`;
}

/* ============ 立ち絵：いとこのミツキ（パーカーにエプロン） ============ */
const APRON = `<g id="sg-apron">
  <path d="M128 262 Q122 282 120 304 M172 262 Q178 282 180 304" stroke="#b7a98a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M116 302 Q150 296 184 302 L186 366 Q198 400 202 520 L98 520 Q102 400 114 366Z" fill="#efe7d2" stroke="#9a8d6e" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M116 302 Q150 296 184 302 L185 316 Q150 310 115 316Z" fill="#e2d8bf"/>
  <path d="M100 372 Q150 382 200 372" stroke="#b7a98a" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M100 372 Q150 382 200 372" stroke="#9a8d6e" stroke-width="1.2" fill="none"/>
  <path d="M126 424 L174 424 L172 462 Q150 468 128 462Z" fill="#e4dbc3" stroke="#9a8d6e" stroke-width="1.6" stroke-linejoin="round"/>
  <g transform="translate(150 444) scale(.62)">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="0" cy="-7" rx="4" ry="7.5" fill="#fffdf6" stroke="#c9b98f" stroke-width="1" transform="rotate(${i * 60 + 15})"/>`).join('')}<circle r="2.4" fill="#e8c860"/></g>
  <path d="M150 316 L150 372" stroke="#d8cdb2" stroke-width="1.2" stroke-dasharray="3 3"/>
</g>`;
const CHARA_OPT = { name: 'ミツキ', hair: 'bob', hairColor: '#3b2a22', outfit: 'hoodie', outfitColor: '#5d7fa6', accent: '#e8a23c', accessory: 'clip', eyeColor: '#4a3226' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT).replace('<ellipse cx="150" cy="168"', APRON + '<ellipse cx="150" cy="168"');

/* ============ パネル ============ */
// 盤面（mode: 'dust' 駒台にほこりの跡 / 'ghost' 父の持ち駒の金を点線で / 'mate' 5二に金）
function boardSVG(mode) {
  const C = 27, BX = 40, BY = 18, W = C * 9;
  const X = f => BX + (9 - f) * C + C / 2, Y = r => BY + (r - 1) * C + C / 2;
  let s = `<rect x="${BX - 4}" y="${BY - 4}" width="${W + 8}" height="${W + 8}" rx="3" fill="#d9a85a"/><rect x="${BX}" y="${BY}" width="${W}" height="${W}" fill="#ecc477"/>`;
  for (let k = 0; k <= 9; k++) s += `<line x1="${BX + k * C}" y1="${BY}" x2="${BX + k * C}" y2="${BY + W}" stroke="#5a3d16" stroke-width="${k % 9 ? .8 : 1.6}"/><line x1="${BX}" y1="${BY + k * C}" x2="${BX + W}" y2="${BY + k * C}" stroke="#5a3d16" stroke-width="${k % 9 ? .8 : 1.6}"/>`;
  [[3, 3], [6, 3], [3, 6], [6, 6]].forEach(([a, b]) => { s += `<circle cx="${BX + a * C}" cy="${BY + b * C}" r="2.2" fill="#5a3d16"/>`; });
  for (let f = 1; f <= 9; f++) s += `<text x="${X(f)}" y="${BY - 6}" text-anchor="middle" font-size="10" fill="#f5e6c4" ${FONT}>${f}</text>`;
  for (let r = 1; r <= 9; r++) s += `<text x="${BX + W + 9}" y="${Y(r) + 4}" text-anchor="middle" font-size="10" fill="#f5e6c4" ${MIN}>${KAN[r]}</text>`;
  if (mode === 'mate') s += `<rect x="${X(5) - C / 2}" y="${Y(2) - C / 2}" width="${C}" height="${C}" fill="#ffd36b" opacity=".55"/>`;
  BOARD.forEach(([side, f, r, ch]) => { s += koma(X(f), Y(r) + 1, C * .86, ch, { gote: side === 'g' }); });
  if (mode === 'mate') s += koma(X(5), Y(2) + 1, C * .86, '金', { hl: true });
  // 駒台（左：じいちゃん、右：父）
  const dai = (x, y, h) => `<rect x="${x}" y="${y}" width="30" height="${h}" rx="3" fill="#b5803d" stroke="#7a5228"/>`;
  s += dai(4, BY, 132) + `<text x="19" y="${BY + 13}" text-anchor="middle" font-size="9" fill="#fff2d6" ${FONT}>△</text>`;
  HANDS.g.forEach(([ch, n], i) => { s += koma(19, BY + 32 + i * 34, 22, ch, { gote: true }) + (n > 1 ? `<text x="30" y="${BY + 48 + i * 34}" font-size="9" fill="#fff2d6" font-weight="700" ${FONT}>${n}</text>` : ''); });
  const dy = BY + W - 76;
  s += dai(BX + W + 18, dy, 76) + `<text x="${BX + W + 33}" y="${dy + 70}" text-anchor="middle" font-size="9" fill="#fff2d6" ${FONT}>▲</text>`;
  if (mode === 'ghost') s += koma(BX + W + 33, dy + 30, 22, '金', { ghost: true });
  else if (mode === 'dust') s += `<g opacity=".9"><rect x="${BX + W + 20}" y="${dy + 4}" width="26" height="54" fill="#c9a57a" opacity=".55"/>${koma(BX + W + 33, dy + 30, 22, '', { ghost: true })}</g>`;
  return `<svg viewBox="0 0 ${BX + W + 54} ${BY + W + 6}" width="100%" style="display:block">${s}</svg>`;
}
function hiraSVG(hl) {
  const C = 27, BX = 8, BY = 18, W = C * 9;
  let s = `<rect x="${BX - 4}" y="${BY - 14}" width="${W + 30}" height="${W + 20}" rx="4" fill="#f6eedb"/>`;
  for (let k = 0; k <= 9; k++) s += `<line x1="${BX + k * C}" y1="${BY}" x2="${BX + k * C}" y2="${BY + W}" stroke="#8a7a62" stroke-width="${k % 9 ? .7 : 1.4}"/><line x1="${BX}" y1="${BY + k * C}" x2="${BX + W}" y2="${BY + k * C}" stroke="#8a7a62" stroke-width="${k % 9 ? .7 : 1.4}"/>`;
  for (let f = 1; f <= 9; f++) s += `<text x="${BX + (9 - f) * C + C / 2}" y="${BY - 4}" text-anchor="middle" font-size="10" fill="#7a5a3a" font-weight="700" ${FONT}>${f}</text>`;
  for (let r = 1; r <= 9; r++) s += `<text x="${BX + W + 10}" y="${BY + (r - 1) * C + C / 2 + 4}" text-anchor="middle" font-size="10" fill="#7a5a3a" font-weight="700" ${MIN}>${KAN[r]}</text>`;
  for (let r = 1; r <= 9; r++) for (let f = 1; f <= 9; f++) {
    const x = BX + (9 - f) * C + C / 2, y = BY + (r - 1) * C + C / 2, on = hl && hl.some(([a, b]) => a === f && b === r);
    if (on) s += `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#c0392b" stroke-width="1.6"/>`;
    s += `<text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="15" fill="#2e2620" ${MIN} font-weight="700">${hiraAt(f, r)}</text>`;
  }
  return `<svg viewBox="0 0 ${BX + W + 24} ${BY + W + 4}" width="100%" style="display:block">${s}</svg>`;
}
function nigeSVG(d, n) {
  const C = 18, B = 6;
  let s = `<rect x="0" y="0" width="${C * 5 + B * 2}" height="${C * 5 + B * 2 + 14}" rx="5" fill="#f8f1de" stroke="#c9b48a"/>`;
  s += `<text x="${C * 2.5 + B}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#8a3a2a" ${FONT}>${'①②③④⑤'[n]}</text>`;
  const ox = B, oy = 16;
  for (let k = 0; k <= 5; k++) s += `<line x1="${ox + k * C}" y1="${oy}" x2="${ox + k * C}" y2="${oy + C * 5}" stroke="#9a8a6a" stroke-width=".7"/><line x1="${ox}" y1="${oy + k * C}" x2="${ox + C * 5}" y2="${oy + k * C}" stroke="#9a8a6a" stroke-width=".7"/>`;
  Object.entries(d.k).forEach(([kk, ch]) => { const [c, r] = kk.split(',').map(Number); s += `<text x="${ox + c * C + C / 2}" y="${oy + r * C + C / 2 + 4.5}" text-anchor="middle" font-size="12.5" fill="#6a5a8a" ${MIN} font-weight="700">${ch}</text>`; });
  s += koma(ox + 2 * C + C / 2, oy + 2 * C + C / 2 + 1, C * .86, '王', { gote: true });
  d.g.forEach(([c, r, ch]) => { s += koma(ox + c * C + C / 2, oy + r * C + C / 2 + 1, C * .86, ch, { gote: true }); });
  d.s.forEach(([c, r, ch]) => { s += koma(ox + c * C + C / 2, oy + r * C + C / 2 + 1, C * .86, ch); });
  return `<svg viewBox="-1 -1 ${C * 5 + B * 2 + 2} ${C * 5 + B * 2 + 16}" width="100%" style="display:block">${s}</svg>`;
}
// 入門ノートの動きの図
function moveMini(ch, label) {
  const C = 10, O = 2;
  const dirs = {
    '王': { s: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]] },
    '金': { s: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [0, 1]] },
    '銀': { s: [[-1, -1], [0, -1], [1, -1], [-1, 1], [1, 1]] },
    '桂': { s: [[-1, -2], [1, -2]] },
    '歩': { s: [[0, -1]] },
    '香': { l: [[0, -1]] },
    '飛': { l: [[0, -1], [0, 1], [-1, 0], [1, 0]] },
    '角': { l: [[-1, -1], [1, -1], [-1, 1], [1, 1]] },
    '龍': { l: [[0, -1], [0, 1], [-1, 0], [1, 0]], s: [[-1, -1], [1, -1], [-1, 1], [1, 1]] },
    '馬': { l: [[-1, -1], [1, -1], [-1, 1], [1, 1]], s: [[0, -1], [0, 1], [-1, 0], [1, 0]] },
  }[ch];
  let s = `<rect x="${O}" y="${O}" width="${C * 5}" height="${C * 5}" fill="#fffaf0" stroke="#b9a37a" stroke-width=".8"/>`;
  for (let k = 1; k < 5; k++) s += `<line x1="${O + k * C}" y1="${O}" x2="${O + k * C}" y2="${O + C * 5}" stroke="#d9c9a4" stroke-width=".5"/><line x1="${O}" y1="${O + k * C}" x2="${O + C * 5}" y2="${O + k * C}" stroke="#d9c9a4" stroke-width=".5"/>`;
  const cx = O + 2.5 * C, cy = O + 2.5 * C;
  (dirs.l || []).forEach(([dx, dy]) => { s += `<line x1="${cx + dx * C * .5}" y1="${cy + dy * C * .5}" x2="${cx + dx * C * 2.4}" y2="${cy + dy * C * 2.4}" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/><circle cx="${cx + dx * C * 2.4}" cy="${cy + dy * C * 2.4}" r="1.6" fill="#c0392b"/>`; });
  (dirs.s || []).forEach(([dx, dy]) => { s += `<circle cx="${cx + dx * C}" cy="${cy + dy * C}" r="2.8" fill="#c0392b"/>`; });
  s += koma(cx, cy + .5, C * .9, ch);
  return `<div class="mm"><svg viewBox="0 0 ${C * 5 + O * 2} ${C * 5 + O * 2}" width="100%">${s}</svg><span>${label}</span></div>`;
}

const PANELS = {
  hira: () => `<div class="paper hirap">${hiraSVG()}<div class="fusen">たからさがし その一<b>３七・６二・２五・７八</b></div></div>
    <div class="cap">文机の封筒の中身。じいちゃんの手づくりの「ひらがな盤」と付箋</div>`,
  board: api => `<div class="bdw">${boardSVG(api.flags.boardMode || 'dust')}</div>
    <div class="cap">${api.flags.kifuRead ? '三十年前の局面。上向きが父（▲）、さかさまが じいちゃん（△）。点線は棋譜帳にある父の持ち駒' : '和室の将棋盤。上向きの駒と、さかさまの駒。左右は駒台（とった駒を置く台）'}</div>`,
  lid: () => `<div class="box"><svg viewBox="0 0 300 200" width="100%" style="display:block">
      <path d="M20 18 L280 18 L270 92 L30 92Z" fill="#c99a5a" stroke="#7a4e22" stroke-width="2"/>
      <path d="M32 26 L268 26 L260 86 L40 86Z" fill="#e3bd7e"/>
      <text x="150" y="50" text-anchor="middle" font-size="16" fill="#4a2a12" ${MIN} font-weight="700">駒、四十。</text>
      <text x="150" y="74" text-anchor="middle" font-size="15" fill="#4a2a12" ${MIN} font-weight="700">足らぬ駒の名を、底に問え。</text>
      <path d="M30 96 L270 96 L284 190 L16 190Z" fill="#8a5e2e" stroke="#5a3a18" stroke-width="2"/>
      <path d="M44 104 L256 104 L266 180 L34 180Z" fill="#b8874a"/>
      ${['王', '飛', '角', '金', '銀', '桂', '香', '歩'].map((c, i) => { const x = 62 + (i % 4) * 58 + (i < 4 ? 2 : -2), y = i < 4 ? 126 : 160; return `<g transform="translate(${x} ${y})"><rect x="-17" y="-13" width="34" height="26" rx="5" fill="#e9c78c" stroke="#6b4420" stroke-width="1.4"/><rect x="-14" y="-10" width="28" height="4" rx="2" fill="#fff4d8" opacity=".5"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#3a2010" ${MIN}>${c}</text></g>`; }).join('')}
    </svg></div><div class="cap">じいちゃん手づくりの駒箱。ふたの裏の字と、底の八つのボタン</div>`,
  tally: () => `<div class="memo"><div class="mh">ミツキのメモ（盤と駒台の駒を数えた）</div>
      <div class="tg">${[['王', 1], ['玉', 1], ['飛', 2], ['角', 1], ['金', 3], ['銀', 4], ['桂', 4], ['香', 4], ['歩', 17], ['馬', '1？'], ['と', '1？']].map(([c, n]) => `<span><b class="${'馬と'.includes(c) ? 'r' : ''}">${c}</b>${n}</span>`).join('')}</div>
      <div class="mf">ぜんぶで 39枚。あと「馬」「と」って なに？</div></div>
    <div class="cap">字ごとに数えたメモ。赤い字は ノートの表にない字</div>`,
  kifu: () => `<div class="kb"><div class="kh">棋譜帳　<span>先手 正彦・後手 わし</span></div>
      <table>${[['第一局', '昭和61年4月', '●', '泣いた'], ['第五十局', '昭和62年5月', '●', 'また泣いた'], ['第百局', '昭和63年6月', '●', '角の使い方 よし'], ['第三百局', '平成6年5月', '●', '強くなった'], ['第三百六十四局', '平成8年3月', '●', ''], ['第三百六十五局', '平成8年3月', '', '指しかけ']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="m">${r[2]}</td><td class="n">${r[3]}</td></tr>`).join('')}</table>
      <div class="kt">正彦　〇勝 三百六十四敗</div></div>
    <div class="cap">駒箱の二重底にあった、古いノート。●は正彦の負け。土曜の夜、時間があれば一局</div>`,
  kifuEnd: () => `<div class="kb ke"><div class="kh">第三百六十五局　<span>平成八年三月九日</span></div>
      <ol>${KIFU.map(([n, m, t]) => `<li><i>${n}</i><b class="${m === '▲' ? 's' : 'g'}">${m}</b>${t}</li>`).join('')}</ol>
      <div class="kf">まで　指しかけ</div>
      <div class="kp">持駒　▲金　△飛・銀・歩三</div>
      <div class="kn">つづきは 来週</div></div>
    <div class="cap">棋譜帳の最後のページ。▲は先手（正彦）、△は後手（じいちゃん）の手</div>`,
  nige: () => `<div class="ng"><div class="nh">王の にげみち</div><div class="ngg">${NIGE.map((d, i) => `<div>${nigeSVG(d, i)}</div>`).join('')}</div>
      <div class="nf">さかさま＝じいちゃん、上向き＝正彦。図の外に駒はない</div></div>
    <div class="cap">二重底の、もう一枚の紙</div>`,
  note5: () => `<div class="paper n5"><p>たからの ありかは、</p><p>あの夜の 正彦の手が 知っておる。</p><p>しまいの 四手と、</p><p>まだ 盤にない 五手め。</p><p>その行き先を、<em>ひらがな盤</em>で 読め。</p></div>
    <div class="cap">父の駒台の裏に、テープでとめてあった封筒。新しいインクの字</div>`,
  n1: () => `<div class="nt"><div class="np">しょうぎ入門ノート　その一　<b>こまの なまえ</b></div>
      <table class="kt1"><tr><th>駒</th><th>よみ</th><th>まい数</th><th>うら（成る）</th></tr>
      ${[['王・玉', 'おう・ぎょく', 2, 'なし'], ['飛', 'ひしゃ', 2, '龍'], ['角', 'かく', 2, '馬'], ['金', 'きん', 4, 'なし'], ['銀', 'ぎん', 4, '全'], ['桂', 'けい', 4, '圭'], ['香', 'きょう', 4, '杏'], ['歩', 'ふ', 18, 'と']].map(r => `<tr><td class="kc">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="ur">${r[3]}</td></tr>`).join('')}</table>
      <p>ぜんぶで <b>40まい</b>。王は ふたりの王さま、上手（うわて）が「王」、下手（したて）が「玉」を つかう。</p>
      <p>あいての陣地（おくの3段）に 入ると、駒を うらがえして「成る」ことが できる。うらの字は 赤い。</p></div>
    <div class="cap">子どものわたしに、じいちゃんが書いてくれたノート</div>`,
  n2: () => `<div class="nt"><div class="np">その二　<b>こまの うごき</b></div>
      <div class="mg">${[['王', '王・玉'], ['飛', '飛'], ['角', '角'], ['金', '金'], ['銀', '銀'], ['桂', '桂'], ['香', '香'], ['歩', '歩'], ['龍', '龍'], ['馬', '馬']].map(([c, l]) => moveMini(c, l)).join('')}</div>
      <p>●は1マス、線は どこまでも（駒に ぶつかるまで）。龍は飛が、馬は角が 成った駒。<b>桂</b>だけは 駒を とびこえる。と・全・圭・杏は <b>金と おなじ</b>。</p>
      <p>あいての駒は さかさま。うごく向きも さかさま。駒が うごけるマスを「利き」という。</p></div>
    <div class="cap">上向きの駒の動き。上が「前」</div>`,
  n3: () => `<div class="nt"><div class="np">その三　<b>マスの なまえと 棋譜</b></div>
      <div class="n3g">${(() => { const C = 13; let s = ''; for (let k = 0; k <= 9; k++) s += `<line x1="${4 + k * C}" y1="12" x2="${4 + k * C}" y2="${12 + C * 9}" stroke="#9a8a6a" stroke-width=".6"/><line x1="4" y1="${12 + k * C}" x2="${4 + C * 9}" y2="${12 + k * C}" stroke="#9a8a6a" stroke-width=".6"/>`; for (let f = 1; f <= 9; f++) s += `<text x="${4 + (9 - f) * C + C / 2}" y="9" text-anchor="middle" font-size="7" fill="#7a5a3a" ${FONT}>${f}</text>`; for (let r = 1; r <= 9; r++) s += `<text x="${4 + C * 9 + 6}" y="${12 + (r - 1) * C + 9}" text-anchor="middle" font-size="7" fill="#7a5a3a" ${MIN}>${KAN[r]}</text>`; s += `<rect x="${4 + 2 * C}" y="${12 + 5 * C}" width="${C}" height="${C}" fill="#c0392b" opacity=".75"/>`; return `<svg viewBox="0 0 ${C * 9 + 16} ${C * 9 + 16}" width="100%">${s}</svg>`; })()}<div><p>たての列は <b>右から</b> 1〜9。<br>よこの段は <b>上から</b> 一〜九。</p><p>赤いマスは「<b>７六</b>」<br>（7の列の 六の段）。</p></div></div>
      <p>棋譜（きふ）は 指した手の記録。「▲７六歩」は 先手の歩が ７六へ。▲先手、△後手。</p>
      <p>「打」は 持ち駒を 打った手。「成」は 成った手。「<b>同</b>」は <b>ひとつ前の手と おなじマス</b>に 行った手（とりかえしの手）。</p></div>
    <div class="cap">マスの呼び方と、棋譜の書き方</div>`,
  n4: () => `<div class="nt"><div class="np">その四　<b>王手と つみ</b></div>
      <p>あいての駒を とったら、自分の「持ち駒」。空いたマスなら どこにでも 打てる。</p>
      <p>次に 王を とるぞ、という手が「<b>王手</b>」。</p>
      <p>王手をかけられて、王が どこへ にげても とられる。王手の駒も とれない。あいだに駒も 入れられない。これが「<b>つみ</b>」。つませたら 勝ち。</p>
      <p>負けたほうは「<b>負けました</b>」と 頭を下げる。それから ふたりで「ありがとうございました」。将棋は 礼に はじまり、礼に おわる。</p></div>
    <div class="cap">王手と詰みのこと</div>`,
  n5: () => `<div class="nt"><div class="np">その五　<b>盤の こと</b></div>
      <div class="n5g"><svg viewBox="0 0 120 92" width="100%"><path d="M10 10 L110 10 L110 46 L10 46Z" fill="#e2b25e" stroke="#7a5228"/><path d="M10 10 L110 10" stroke="#fff0c8" stroke-width="2"/>
        ${[24, 96].map(x => `<g transform="translate(${x} 46)"><path d="M-9 0 Q-15 12 -8 22 Q-12 30 -5 36 L5 36 Q12 30 8 22 Q15 12 9 0Z" fill="#b5803d" stroke="#7a5228"/><path d="M-7 21 L7 21" stroke="#7a5228"/></g>`).join('')}
        <path d="M44 46 Q60 40 76 46" stroke="#7a5228" stroke-dasharray="2 2" fill="none"/><text x="60" y="62" text-anchor="middle" font-size="8" fill="#7a5228" ${FONT}>うら：へそ</text></svg>
      <div><p>盤の うらの くぼみは「<b>へそ</b>」。</p><p>盤の 足は「<b>くちなし</b>」の 実の形。<b>口なし</b>、つまり 見ている人は 口を出すな、という しるし。</p></div></div>
      <p class="sm">（じいちゃんは 指物師。この盤の足も、じいちゃんが けずったもの）</p></div>
    <div class="cap">盤のこと</div>`,
  kin: () => `<div class="pp kinp"><svg viewBox="0 0 220 150" width="100%" style="display:block">
      <rect width="220" height="150" rx="8" fill="#2e221c"/>
      <path d="M38 122 Q34 70 66 58 L154 58 Q186 70 182 122 Q182 136 168 136 L52 136 Q38 136 38 122Z" fill="#6b3f26" stroke="#3e2414" stroke-width="2"/>
      <path d="M52 64 Q110 52 168 64" stroke="#c9a46a" stroke-width="3" fill="none" stroke-dasharray="4 3"/>
      <path d="M44 120 Q110 128 176 120" stroke="#4e2c18" stroke-width="2" fill="none"/>
      <path d="M60 64 Q110 96 160 64 L160 70 Q110 104 60 70Z" fill="#4e2c18"/>
      ${[[72, 104, 9, '#c9b37a'], [92, 112, 8, '#b9b4ac'], [150, 106, 9, '#c98a4a']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#5a4a3a" stroke-width="1"/>`).join('')}
      <g transform="translate(118 84) rotate(-10)">${koma(0, 0, 52, '金').replace('#f1d293', '#ddb877')}
        <path d="M-18 24 Q-20 10 -16 -4 M18 24 Q20 10 16 -4" stroke="#9a7444" stroke-width="2" fill="none" opacity=".55"/>
        <path d="M-10 -20 L10 -20" stroke="#9a7444" stroke-width="1.4" opacity=".5"/></g>
    </svg></div><div class="cap">父の財布の、小銭入れの奥から</div>`,
  leg: () => `<div class="pp legp"><svg viewBox="0 0 260 150" width="100%" style="display:block">
      <rect width="260" height="150" rx="8" fill="#c9c47e"/>
      <path d="M20 40 L170 40 L170 86 L20 86Z" fill="#c98f45" stroke="#7a5228"/><path d="M20 40 L170 40" stroke="#fff0c8" stroke-width="2"/>
      ${[44, 146].map(x => `<g transform="translate(${x} 86)"><path d="M-12 0 Q-20 16 -11 28 Q-16 38 -7 46 L7 46 Q16 38 11 28 Q20 16 12 0Z" fill="#b5803d" stroke="#7a5228" stroke-width="1.4"/><path d="M-9 27 L9 27" stroke="#7a5228"/></g>`).join('')}
      <g transform="translate(212 96) rotate(24)"><path d="M-12 0 Q-20 16 -11 28 Q-16 38 -7 46 L7 46 Q16 38 11 28 Q20 16 12 0Z" fill="#b5803d" stroke="#7a5228" stroke-width="1.4"/><ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#5a3a18"/></g>
      <g transform="translate(206 60) rotate(-20)"><rect x="-26" y="-7" width="52" height="14" rx="7" fill="#fbf6e8" stroke="#c9b98f"/><line x1="-14" y1="-7" x2="-14" y2="7" stroke="#c0392b" stroke-width="2"/></g>
    </svg></div><div class="cap">くちなしの形の足。一本だけ、外れた</div>`,
  letter: () => `<div class="paper ltr"><p class="to">正彦へ</p><p class="bl">これを読んでいるなら</p><p class="bl">おまえは ５二に 金を</p><p class="bl dim">…………</p></div><div class="cap">足の中に入っていた、じいちゃんの手紙</div>`,
  letterEnd: () => `<div class="paper ltr"><p class="dim">…………</p><p>最後に、正彦。</p><p class="big">負けました。</p></div><div class="cap">じいちゃんの手紙の、最後の一行</div>`,
};

const CSS = `:root{--accent:#8a5a2b;--gold:#f0cf8e;--panel:rgba(30,20,12,.88);--line:rgba(240,207,142,.42)}
.btn.primary{border-color:#d9a86a}
.overlay{background:radial-gradient(ellipse at center, rgba(60,38,22,.86), rgba(10,6,3,.97))}
#panel{background:rgba(34,24,16,.94)}
.pp{background:#fffdf6;color:#3a2c22;border-radius:10px;padding:6px;font-family:"Zen Maru Gothic",sans-serif}
.paper{background:#fbf6e8;color:#2e2620;border-radius:6px;padding:8px;box-shadow:0 4px 14px rgba(0,0,0,.35);font-family:"Shippori Mincho",serif}
.hirap{width:min(80vw,300px);margin:0 auto;position:relative;padding:6px 6px 8px}
.fusen{display:block;margin:6px auto 0;width:max-content;max-width:100%;background:#fff07a;color:#3a3010;padding:4px 12px 5px;transform:rotate(-2deg);box-shadow:0 3px 6px rgba(0,0,0,.25);font-size:12px;font-family:"Zen Maru Gothic",sans-serif;text-align:center}
.fusen b{display:block;font-size:17px;letter-spacing:.06em;font-family:"Shippori Mincho",serif}
.bdw{width:min(86vw,340px);margin:0 auto;background:#5a3d22;border-radius:8px;padding:6px 4px 4px}
.box{width:min(80vw,300px);margin:0 auto}
.memo{width:min(82vw,320px);background:#fffef6;color:#33405a;border-radius:4px;padding:8px 12px;font-family:"Zen Maru Gothic",sans-serif;background-image:repeating-linear-gradient(#fffef6 0 23px,#d6e0ee 23px 24px)}
.memo .mh{font-size:12px;color:#5a6a8a;font-weight:700}
.memo .tg{display:grid;grid-template-columns:repeat(6,1fr);gap:4px 6px;margin:6px 0;font-size:15px}
.memo .tg span{white-space:nowrap}.memo .tg b{font-family:"Shippori Mincho",serif;font-size:18px;margin-right:2px;color:#1d1612}.memo .tg b.r{color:#b3261e}
.memo .mf{font-size:12px;color:#8a4a4a}
.kb{width:min(84vw,340px);background:#efe4c8;color:#2e2620;border-radius:4px;padding:8px 12px;font-family:"Shippori Mincho",serif;box-shadow:inset 0 0 20px rgba(140,100,40,.3)}
.kb .kh{font-weight:700;font-size:15px;letter-spacing:.06em;border-bottom:1px solid #b89a6c;padding-bottom:3px;margin-bottom:4px}.kb .kh span{font-size:11px;font-weight:500;color:#6a5a40}
.kb table{width:100%;border-collapse:collapse;font-size:12.5px}.kb td{padding:2px 2px;border-bottom:1px dotted #c9b48a}.kb td.m{text-align:center;width:1.4em}.kb td.n{color:#7a3a2a;font-size:11.5px}
.kb .kt{text-align:right;font-weight:700;margin-top:6px;font-size:14px;color:#5a2a1a}
.ke ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:1px 10px;font-size:14px}
.ke li i{font-style:normal;font-size:10.5px;color:#7a6a50;display:inline-block;width:1.9em}.ke li b{font-weight:700;margin-right:2px}.ke li b.g{color:#555}
.ke .kf,.ke .kp{font-size:13px;margin-top:4px}.ke .kf{font-weight:700}
.ke .kn{text-align:right;font-size:13px;color:#6a6a6a;font-family:"Zen Maru Gothic",sans-serif;transform:rotate(-3deg);margin-top:2px}
.ng{width:min(86vw,420px);background:#fbf3df;border-radius:6px;padding:6px 8px;color:#3a2c22;font-family:"Zen Maru Gothic",sans-serif}
.ng .nh{text-align:center;font-family:"Shippori Mincho",serif;font-weight:700;letter-spacing:.2em;font-size:14px}
.ngg{display:flex;flex-wrap:wrap;justify-content:center;gap:5px 6px;margin:4px 0}.ngg>div{width:calc((100% - 12px) / 3)}
.ng .nf{font-size:11px;color:#6a5a40;text-align:center}
.n5{width:min(80vw,300px);font-size:15px;line-height:1.75;font-weight:700;padding:10px 16px}.n5 p{margin:0}.n5 em{font-style:normal;color:#b3261e}
.nt{width:min(86vw,350px);background:repeating-linear-gradient(#fffdf4 0 22px,#e6dcc4 22px 23px);color:#2e2620;border-radius:4px;padding:6px 12px 8px;font-family:"Zen Maru Gothic",sans-serif;font-size:12.5px;line-height:1.6;border-left:3px solid #c9a06a}
.nt .np{font-size:11px;color:#7a5a3a;margin-bottom:3px}.nt .np b{font-family:"Shippori Mincho",serif;font-size:15px;color:#3a2010}
.nt p{margin:3px 0}.nt b{color:#8a3a1a}.nt .sm{font-size:11px;color:#7a6a50}
.kt1{width:100%;border-collapse:collapse;font-size:12.5px;background:#fffdf4}.kt1 th{font-size:10.5px;color:#7a5a3a;font-weight:500;border-bottom:1px solid #c9b48a}.kt1 td{text-align:center;border-bottom:1px dotted #d9c9a4;padding:1px 0}
.kt1 td.kc{font-family:"Shippori Mincho",serif;font-weight:700;font-size:15px}.kt1 td.ur{font-family:"Shippori Mincho",serif;font-weight:700;font-size:15px;color:#b3261e}
.mg{display:grid;grid-template-columns:repeat(5,1fr);gap:3px 5px;margin:2px 0 4px}.mm{text-align:center;font-size:9.5px;line-height:1.2;color:#5a3a20}.mm svg{display:block}
.n3g,.n5g{display:grid;grid-template-columns:44% 1fr;gap:8px;align-items:center}
.kinp{width:min(64vw,230px);padding:4px;background:#3a2a22}.legp{width:min(76vw,270px);padding:4px;background:#c9c47e}
.ltr{width:min(76vw,280px);font-size:16px;line-height:1.9;padding:12px 18px;font-weight:700}.ltr p{margin:0}.ltr .to{font-size:18px}.ltr .dim{color:#a09480;letter-spacing:.3em}.ltr .big{font-size:26px;text-align:center;margin:8px 0 4px;letter-spacing:.12em}
.note .pv .nt,.note .pv .kb,.note .pv .ng,.note .pv .bdw,.note .pv .paper,.note .pv .memo,.note .pv .box{max-width:100%}
@media (max-width:640px){#panel{padding:8px 8px 6px}#panel .cap{margin-top:4px;font-size:11px}.nt{font-size:12px;line-height:1.5}
  .hirap{width:min(66vw,300px)}.fusen{font-size:11px;padding:3px 10px 4px}.fusen b{font-size:15px}}
@media (max-height:600px){.nt p{margin:1px 0}}`;

/* 場所の切り替え */
function setScene(api, loc) {
  if (loc) api.flags.loc = loc;
  const l = api.flags.loc || 'washitsu';
  const w = api.$('sgWashitsu'), e = api.$('sgEngawa'), ev = api.$('sgEveL'), fa = api.$('sgFather');
  if (w) w.style.display = l === 'washitsu' ? '' : 'none';
  if (e) e.style.display = l === 'engawa' ? '' : 'none';
  if (ev) ev.style.display = api.flags.eve ? '' : 'none';
  if (fa) fa.style.display = api.flags.fatherOn ? '' : 'none';
}

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'shogi',
  title: '祖父の遺した将棋盤',
  titleHTML: '祖父の遺した<br>将棋盤',
  label: '謎解きノベル',
  minutes: '約20分',
  hashtag: '祖父の遺した将棋盤',
  clearTitle: '三十年目の、その一手。',
  cardTitle: ['祖父の遺した', '将棋盤'],
  cardTop: '#4a3220', cardBottom: '#140c06',
  workPage: '../../works/shogi.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'mystery',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro && !f.q1, t: 'ひらがな盤と付箋', p: '文机の封筒に「わしの いちばんの宝の ありかを ここに記す」というメモと一緒に入っていた。\n子どものころ、じいちゃんとこれで宝さがしをした。', pv: 'hira' },
    { if: f => f.q1, t: 'ひらがな盤と付箋', p: '解けた：「こまばこ」（付箋のマスの字を順に）', pv: 'hira' },
    { if: f => f.intro, t: '入門ノート その一（駒の名前）', p: '子どものわたしに、じいちゃんが書いてくれたノート。', pv: 'n1' },
    { if: f => f.intro, t: '入門ノート その二（駒の動き）', pv: 'n2' },
    { if: f => f.intro, t: '入門ノート その三（マスと棋譜）', pv: 'n3' },
    { if: f => f.intro, t: '入門ノート その四（王手と詰み）', pv: 'n4' },
    { if: f => f.intro, t: '入門ノート その五（盤のこと）', pv: 'n5' },
    { if: f => f.seenBoard, t: '和室の将棋盤', p: 'じいちゃんが、だれにも触らせなかった盤。駒が並んだまま。\n手前（上向きの駒の側）の駒台には、ほこりの中に駒ひとつぶんの跡。', pv: 'board' },
    { if: f => f.seenBox && !f.q2, t: '駒箱', p: 'ふたの裏に「駒、四十。足らぬ駒の名を、底に問え。」底に駒の名前のボタンが八つ。', pv: 'lid' },
    { if: f => f.seenBox && !f.q2, t: 'ミツキのメモ', p: '盤と駒台の駒を、字ごとに数えたもの。', pv: 'tally' },
    { if: f => f.q2, t: '駒箱', p: '解けた：「金」（馬は角、とは歩が成った駒。足りないのは金が一枚）\n二重底から、棋譜帳と一枚の紙が出てきた。', pv: 'lid' },
    { if: f => f.kifuRead, t: '棋譜帳', p: '先手は正彦（父）、後手はじいちゃん。昭和61年から十年、時間のある土曜の夜に一局ずつ。\n父は一度も勝っていない。', pv: 'kifu' },
    { if: f => f.kifuRead, t: '第三百六十五局（最後のページ）', p: '途中で終わった「指しかけ」。和室の盤は、この局面のまま。次は▲（父）の番。\n父の持ち駒には金があるのに、盤のまわりに金はない。', pv: 'kifuEnd' },
    { if: f => f.seenNige && !f.q3, t: '王のにげみち', p: '王が動けるのは、まわりの8マス。父の駒が動けるマスと、じいちゃんの駒があるマスには行けない。', pv: 'nige' },
    { if: f => f.q3, t: '王のにげみち', p: '解けた：「つみがある」（王が逃げられる一マスの字を、①から順に）', pv: 'nige' },
    { if: f => f.q4, t: 'あの夜の次の一手', p: '解けた：「５二金」（頭金）。持ち駒の金を、５三の歩が守る５二に打つ。王はどこへも逃げられない。', pv: 'board' },
    { if: f => f.q4 && !f.q5, t: '駒台の裏の封筒', pv: 'note5' },
    { if: f => f.q5, t: '駒台の裏の封筒', p: '解けた：「盤の足」（父の手の行き先：８四・６六・５三・８三、そして５二）', pv: 'note5' },
  ],
  setup(api) { setScene(api, 'washitsu'); },
  onReset(api) { api.flags.eve = false; api.flags.fatherOn = false; setScene(api, 'washitsu'); },
  onContinue(api) { setScene(api); },
  drawCard(x) {
    // 右側に、盤の角と金の駒
    x.save();
    x.translate(950, 300); x.rotate(-.04);
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-176, -176, 352, 352);
    x.fillStyle = '#ecc477'; x.fillRect(-186, -186, 352, 352);
    x.strokeStyle = '#5a3d16'; x.lineWidth = 2;
    for (let k = 0; k <= 4; k++) { x.beginPath(); x.moveTo(-186 + k * 88, -186); x.lineTo(-186 + k * 88, 166); x.stroke(); x.beginPath(); x.moveTo(-186, -186 + k * 88); x.lineTo(166, -186 + k * 88); x.stroke(); }
    const piece = (cx, cy, w, ch, rot, red) => {
      x.save(); x.translate(cx, cy); x.rotate(rot); const h = w * 1.1;
      x.beginPath(); x.moveTo(0, -h / 2); x.lineTo(w * .35, -h * .34); x.lineTo(w * .46, h / 2); x.lineTo(-w * .46, h / 2); x.lineTo(-w * .35, -h * .34); x.closePath();
      x.fillStyle = '#f1d293'; x.fill(); x.strokeStyle = '#7a5a2e'; x.lineWidth = 2; x.stroke();
      x.fillStyle = red ? '#b3261e' : '#1d1612'; x.font = `700 ${w * .56}px "Shippori Mincho", serif`; x.textAlign = 'center'; x.fillText(ch, 0, w * .2); x.restore();
    };
    piece(-54, -142, 68, '王', Math.PI);
    piece(122, -142, 68, '銀', Math.PI);
    piece(-54, 34, 68, '歩');
    x.fillStyle = 'rgba(255,211,107,.5)'; x.fillRect(-98, -98, 88, 88);
    piece(-54, -54, 74, '金');
    x.restore();
    x.fillStyle = 'rgba(255,240,200,.8)';
    [[790, 80, 4], [1120, 70, 5], [1150, 560, 4], [800, 560, 4], [1170, 330, 3]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const WRONG = ['うーん、ちがうみたい。\nもう一度、よく見てみよう。', 'それだと、合わないかも。\n困ったら「ヒント」を押してね。'];
    const go = (loc, more) => fx(() => { if (more) Object.assign(flags, more); setScene(api, loc); });
    const solved = k => fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags[k] = true; });
    // 「答えは〜」「〜です」など自然な言い足しだけ外す
    const NF = a => String(a).normalize('NFKC').trim().replace(/^(答えは|こたえは|正解は|せいかいは)/, '').replace(/(です|でした|だよ|だね|だ)[!！。]*$/, '');
    const has = (n, ...ws) => ws.some(w => n.includes(w));
    // 謎ごとの表記ゆれ（漢字→かな）
    const k1 = a => norm(NF(a).replace(/駒箱/g, 'こまばこ').replace(/駒/g, 'こま').replace(/[箱函]/g, 'ばこ'));
    const k2 = a => norm(NF(a).replace(/お金/g, 'おかね').replace(/金将/g, 'きんしょう').replace(/金/g, 'きん').replace(/枚/g, 'まい').replace(/1/g, 'いち').replace(/足りない|足らない/g, 'たりない')
      .replace(/角行?/g, 'かく').replace(/馬/g, 'うま').replace(/歩兵?/g, 'ふ').replace(/[王玉]将?/g, 'おう'));
    const k3 = a => norm(NF(a).replace(/詰/g, 'つ').replace(/罪/g, 'つみ').replace(/有る/g, 'ある'));
    const k4 = a => NF(a).replace(/[\s▲△☗☖・、。「」!！?？]/g, '').replace(/[一二三四五六七八九]/g, c => '一二三四五六七八九'.indexOf(c) + 1)
      .replace(/金将|きん|キン/g, '金').replace(/打つ|うつ|打ち|うち/g, '打').replace(/[をにへの]/g, '');
    const k5 = a => norm(NF(a).replace(/将棋盤/g, 'しょうぎばん').replace(/盤/g, 'ばん').replace(/[足脚]/g, 'あし').replace(/中/g, 'なか').replace(/将棋/g, 'しょうぎ'));

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('bright'); flags.eve = false; flags.fatherOn = false; setScene(api, 'washitsu'); api.showChara(false); }),
        N('七月。祖父の四十九日がすんで、\n家の片づけに親戚が集まった。'),
        N('山あいの、古い一軒家。\n庭のクチナシが、甘くにおう。'),
        N('わたしは大学一年。\nこの家に来るのは、十年ぶりだ。'),
        T('叔母さん', 'ちょっと、みんな来て！\nじいちゃんの文机から、\nこんなのが出てきた！'),
        fx(() => showPanel('hira')),
        N('封筒には、一枚のメモと、\nひらがなを書いた厚紙。'),
        T('叔母さん', '「わしの いちばんの宝の\nありかを ここに記す」……'),
        T('叔母さん', 'やっぱり！ 隠し財産よ！\nじいちゃん、腕のいい指物師で\nけっこう稼いでたもの！'),
        fx(() => api.showChara()),
        S('normal', 'お母さん、声おおきい……。\nあ、ひさしぶり。ミツキだよ。'),
        N('いとこのミツキ。高校二年。\n叔母さんの娘で、謎解き好き。'),
        S('smile', 'ねえ、この厚紙、見覚えない？\nマス目に、ひらがな。'),
        N('見覚えがあった。\n子どものころ、この家で――'),
        fx(() => { hidePanel(); api.memory(true); Audio.play('night'); }),
        T('じいちゃん', '宝さがしじゃ。わしの言う\nマスの字を、集めてみい。'),
        N('マスの名前を言われて、\n字をひとつずつ拾っていく。'),
        N('見つかる「宝」は、いつも\n縁側に隠した、おまんじゅう。'),
        fx(() => { api.memory(false); Audio.play('bright'); showPanel('hira'); }),
        S('think', 'じいちゃんの宝さがし、か。\nお母さんは本気みたいだけど。'),
        S('normal', '付箋に、マスの名前が四つ。\n「３七・６二・２五・７八」'),
        fx(() => { hidePanel(); flags.intro = true; }),
        N('和室のまん中に、将棋盤。\n駒が並んだまま置かれている。'),
        fx(() => { showPanel('board'); flags.seenBoard = true; }),
        S('worry', 'この盤、じいちゃんが\nだれにも触らせなかったの。'),
        S('think', 'わたし、将棋は全然わからない。\nでも、上向きの駒と、\nさかさまの駒があるね。'),
        N('盤にも駒台にも、\nほこりが、うっすら積もっていた。'),
        fx(() => hidePanel()),
        N('書棚には、見覚えのあるノート。\n「しょうぎ入門ノート」。'),
        N('子どものわたしに、じいちゃんが\n書いてくれたものだ。'),
        S('smile', 'これがあれば、将棋を知らない\nわたしでも、なんとかなるかも。'),
        N('父は、縁側に座ったきり、\n和室に入ってこない。'),
        S('worry', 'おじさん、じいちゃんとは\nずっと仲が悪かったんだよね。'),
        N('父と祖父は、三十年近く、\nほとんど口をきかなかった。'),
        S('normal', 'わかったことは「📖 手がかり」に\nメモしていくね。ノートも、\nいつでも見返せるよ。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); setScene(api, 'washitsu'); api.showChara(); Audio.play(flags.q3 ? 'tense' : 'mystery'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '🔍 ひらがな盤と付箋を見る', to: 'q1v', if: f => !f.q1 },
          { label: '📦 駒箱を調べる', to: 'box', if: f => f.q1 && !f.q2 },
          { label: '📒 棋譜帳を読む', to: 'kifu', if: f => f.q2 && !f.kifuRead },
          { label: '🗒 「王のにげみち」を見る', to: 'nige', if: f => f.kifuRead && !f.q3 },
          { label: '☗ あの夜の局面を見る', to: 'mateV', if: f => f.q3 && !f.q4 },
          { label: '✉ 駒台の裏の封筒を読む', to: 'finalV', if: f => f.q4 && !f.q5 },
          { label: '📖 入門ノートを読む', to: 'nyumon' },
          { label: '☗ 盤をながめる', to: 'boardV', if: f => !f.q3 },
          { label: '🌿 縁側の父に話しかける', to: 'father1', if: f => !f.tF1 },
          { label: '🌿 縁側の父に話しかける', to: 'father2', if: f => f.tF1 && f.kifuRead && !f.tF2 },
          { label: '💬 叔母さんの様子を見る', to: 'aunt1', if: f => f.q1 && !f.tA },
        ]},
      ],

      /* ---- 寄り道 ---- */
      nyumon: [
        { t: 'choice', prompt: 'どのページを読む？', options: [
          { label: 'その一　こまの なまえ', to: 'ny1' },
          { label: 'その二　こまの うごき', to: 'ny2' },
          { label: 'その三　マスの なまえと 棋譜', to: 'ny3' },
          { label: 'その四　王手と つみ', to: 'ny4' },
          { label: 'その五　盤の こと', to: 'ny5' },
          { label: '戻る', to: 'hub' },
        ]},
      ],
      ny1: [fx(() => showPanel('n1')), S('normal', '駒の名前と、枚数。\nぜんぶで四十枚なんだって。'), S('think', '成ると、裏返して\n別の字になる駒があるんだ。'), jump('nyumon')],
      ny2: [fx(() => showPanel('n2')), S('normal', '駒の動き方。上が「前」。\n赤い●は一マス、線はどこまでも。'), S('think', 'じいちゃんの駒はさかさまだから、\n動く向きも、さかさま。'), jump('nyumon')],
      ny3: [fx(() => showPanel('n3')), S('normal', 'マスの名前は「数字＋漢数字」。\n数字は右から、漢数字は上から。'), S('think', '「同」は、ひとつ前の手と\nおなじマス……覚えとこ。'), jump('nyumon')],
      ny4: [fx(() => showPanel('n4')), S('normal', '王がどこにも逃げられなくなったら\n「詰み」。それで勝ち。'), S('smile', '負けたら「負けました」。\n……礼儀正しいゲームだね。'), jump('nyumon')],
      ny5: [fx(() => showPanel('n5')), S('normal', '盤の足が、くちなしの実の形？\n「口なし」……だじゃれだ。'), S('smile', '庭のクチナシ、ちょうど\n咲いてるね。いいにおい。'), jump('nyumon')],
      boardV: [
        fx(() => { showPanel('board'); flags.seenBoard = true; }),
        S('think', '上向きの駒と、さかさまの駒。\n色じゃなくて、向きで\n敵と味方を分けるんだって。'),
        S('normal', '手前の駒台、ほこりの中に\n駒ひとつぶんの跡がある……。'),
        jump('hub'),
      ],
      father1: [
        go('engawa', { fatherOn: true }),
        fx(() => api.showChara(false)),
        N('縁側。父は庭のクチナシを\nぼんやり眺めていた。'),
        T('父', '……宝さがし？ くだらん。'),
        T('父', 'あの盤には、触るなよ。\n……いや。もう、好きにしろ。'),
        N('父はそれきり、黙ってしまった。'),
        S('worry', '……おじさん、なんだか\nさびしそう。'),
        fx(() => { flags.tF1 = true; flags.fatherOn = false; }),
        jump('hub'),
      ],
      father2: [
        go('engawa', { fatherOn: true }),
        fx(() => api.showChara(false)),
        N('棋譜帳のことを、父に話した。\n三百六十五局めの、指しかけ。'),
        T('父', '……まだ、あったのか。'),
        S('normal', 'おじさん、盤の金が一枚ないの。\nなにか知りませんか？'),
        T('父', '金？ ……知らんな。'),
        N('父は、ズボンのポケットに\n手を入れたまま、横を向いた。'),
        S('think', '……いま、ポケットを\nぎゅっと押さえたよね。'),
        fx(() => { flags.tF2 = true; flags.fatherOn = false; }),
        jump('hub'),
      ],
      aunt1: [
        T('叔母さん', '駒箱ねえ。小さくても\n株券とか、入ってるかもよ！'),
        T('叔母さん', 'この家も古いわねえ。\nあの柱、兄さんとあたしの\n背くらべの傷があるのよ。'),
        S('normal', 'あ、ほんとだ。\n「まさひこ」「さわこ」って。'),
        T('叔母さん', '兄さんたら、毎年この柱で\n背くらべしたがってね。'),
        fx(() => { flags.tA = true; }),
        jump('hub'),
      ],

      /* ---- 謎1：ひらがな盤（マスの名前） ---- */
      q1v: [
        fx(() => showPanel('hira')),
        S('normal', '付箋は「３七・６二・２五・７八」。\nひらがな盤の、マスの名前だね。'),
        jump('q1'),
      ],
      q1: [
        { t: 'input', id: 'q1', prompt: '付箋のマスの字を、順に読むと？',
          check: a => /^こま(ば|は)こ$/.test(k1(a)),
          near: a => {
            const n = k1(a);
            if (n === 'ぬへろゆ') return ['think', '数字の列は、左からじゃなくて\n「右から」数えるんだって。'];
            if (/^こまば/.test(n) || n === 'こま') return ['smile', 'いい感じ！\n最後のマスまで読んでみて。'];
            if (n.length === 4 && n[0] !== 'こ') return ['think', '数字は上の目もり、漢数字は\n右の目もりで、合わせてみて。'];
            return null;
          },
          hints: [
            '付箋の「３七」は、マスの名前。\n入門ノートの「その三」に\n読み方が書いてあったよ。',
            '数字は上の目もり（右から1〜9）、\n漢数字は右の目もり（上から）。\n３七は、3の列の七段め。',
            '３七＝こ、６二＝ま、\n２五＝ば、７八＝こ……！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        solved('q1'),
        S('surprise', '「こまばこ」……駒箱！', 'bounce'),
        S('normal', '駒をしまう木の箱。\n盤の横に置いてあるやつだ！'),
        T('叔母さん', '駒箱!? そこに財産が！？'),
        S('think', 'お母さん、駒箱は小さいよ……。\nとにかく、開けてみよう。'),
        jump('hub'),
      ],

      /* ---- 謎2：駒箱（足りない駒） ---- */
      box: [when(f => f.seenBox, 'boxAgain', 'boxFirst')],
      boxFirst: [
        fx(() => { showPanel('lid'); flags.seenBox = true; }),
        S('normal', 'じいちゃん手づくりの駒箱。\n指物師だったもんね。'),
        N('指物師は、釘を使わずに\n木を組んで、箱や棚を作る職人だ。'),
        S('think', 'ふたの裏に、字が彫ってある。\n「駒、四十。足らぬ駒の名を、\n底に問え」'),
        S('surprise', '底に、駒の名前のボタンが八つ！\nからくり箱だ！'),
        S('think', '足りない駒の名前を押せ、ってこと？\n盤の駒、数えてみたんだけど……'),
        fx(() => showPanel('tally')),
        S('worry', '歩も角も金も、ノートの枚数より\n少ないの。足りないのだらけ。'),
        S('think', 'それに「馬」と「と」って何？\nノートの駒の名前にないよ。'),
        jump('q2'),
      ],
      boxAgain: [fx(() => showPanel('tally')), S('think', 'ノートの枚数と、\nわたしのメモをくらべて……。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '足りない駒の名前は？',
          check: a => /^(きん|きんしょう)(が)?(いちまい)?(たりない)?$/.test(k2(a)),
          near: a => {
            const n = k2(a);
            if (/^かく/.test(n)) return ['think', '角は、たしかに一枚だけ。\nでも「馬」って、もしかして……'];
            if (/^ふ/.test(n)) return ['think', '歩は十七枚。でも「と」が一枚。\nノートの「うら」の欄を見て。'];
            if (/^(うま|と)$/.test(n)) return ['think', 'その字は、ノートの表の\n「うら」の欄にあったかも。'];
            if (/^(おう|ぎょく)/.test(n)) return ['think', '王と玉は、ふたりの王さま。\n一枚ずつで、ちゃんと二枚だよ。'];
            if (has(n, 'おかね')) return ['smile', 'お母さんみたいなこと言わないで！\n駒の名前だよ。'];
            return null;
          },
          hints: [
            '入門ノート「その一」の枚数と、\nメモをくらべてみよう。\n知らない字が、ふたつあるね。',
            '成った駒は、裏返っただけ。\n「馬」は角の裏、「と」は歩の裏。\nそれも数に入れると……？',
            '角＝1＋1、歩＝17＋1で、ぴったり。\n足りないのは、成らない駒の「金」！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        solved('q2'),
        S('surprise', '金だ！ 金が一枚だけ足りない！', 'bounce'),
        fx(() => { Audio.sfx('unlock'); showPanel('lid'); }),
        N('「金」のボタンを押しこむと、\nカチリ、と底板が浮いた。'),
        S('surprise', '二重底！'),
        N('中には、古いノートが一冊と、\n折りたたんだ紙が一枚。'),
        T('叔母さん', '金が足りない!? やっぱり\nお金の話じゃない！'),
        S('normal', 'お母さん、駒の「金」だってば。'),
        S('think', 'でも、盤の金が一枚ないのは\n本当なんだよね。どこへ……？'),
        fx(() => hidePanel()),
        jump('hub'),
      ],

      /* ---- 棋譜帳（物語） ---- */
      kifu: [
        fx(() => { showPanel('kifu'); Audio.play('night'); }),
        S('normal', '「棋譜帳」。表紙に\n「先手 正彦・後手 わし」。'),
        N('正彦は、父の名前だ。'),
        S('surprise', 'おじさんと、じいちゃんの！？'),
        N('ページには、日付と勝ち負けが\nびっしり並んでいた。'),
        S('think', '第一局は、昭和六十一年。\nおじさんが七歳のころだ。'),
        S('normal', '土曜の夜、時間があれば一局。\n十年で、三百六十五局。'),
        S('surprise', '……おじさん、一回も\n勝ってない。三百六十四敗。'),
        S('smile', '「第一局　泣いた」\n「第五十局　また泣いた」\n……じいちゃんのメモ、かわいい。'),
        fx(() => showPanel('kifuEnd')),
        S('think', '最後の三百六十五局だけ、\n勝ち負けがない。\n「まで　指しかけ」。'),
        S('normal', '途中で、終わったまま……。\nこの指し手、和室の盤と同じ？'),
        N('平成八年、三月。\n父は十七歳だった。'),
        N('その春、父は家を出て、\nこの家には戻らなかった。'),
        S('worry', 'あの盤は……三十年前の、\nおじさんとの一局のままなんだ。'),
        S('think', 'あれ？「持駒 ▲金」。\nおじさんの持ち駒に、金がある。'),
        S('surprise', 'でも、盤のまわりに金はない。\n足りない一枚って、これだ！'),
        S('normal', '「つづきは 来週」って、\nえんぴつで書いてある……。'),
        fx(() => { flags.kifuRead = true; flags.boardMode = 'ghost'; hidePanel(); }),
        jump('hub'),
      ],

      /* ---- 謎3：王のにげみち（駒の動き） ---- */
      nige: [when(f => f.seenNige, 'nigeAgain', 'nigeFirst')],
      nigeFirst: [
        fx(() => { showPanel('nige'); flags.seenNige = true; }),
        S('normal', '二重底の、もう一枚の紙。\n「王の にげみち」だって。'),
        S('think', 'じいちゃんの王を、\nおじさんの駒が攻めてる図が五つ。'),
        S('normal', 'まわりのマスに、うすく字が。\n王が逃げられるマスは……'),
        S('smile', 'また宝さがしだね。\nノートの「動き」を見ながら\nやってみよう。'),
        jump('q3'),
      ],
      nigeAgain: [fx(() => showPanel('nige')), S('think', '王が逃げられるマスは、\nどの図も、ひとつだけ……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '王が逃げられるマスの字を、①から順に読むと？',
          check: a => /^つみがある$/.test(k3(a)),
          near: a => {
            const n = k3(a);
            if (/^つみが?あ?$/.test(n) || /^つみがあ/.test(n)) return ['smile', 'いい感じ！\n残りの図も、同じように。'];
            if (n === 'るあがみつ') return ['think', '逆から読んでるかも。\n①から順に、だよ。'];
            if (/^つ/.test(n) && n.length === 5) return ['think', '①は合ってそう！\nほかの図の駒の動き、\nもう一度たしかめて。'];
            return null;
          },
          hints: [
            '王は、まわり8マスのどこかに\n一歩だけ動ける。おじさんの駒が\n動けるマスには、行けないよ。',
            'おじさんの駒（上向き）が動ける\nマスを、ノートの図で消していく。\nじいちゃんの駒があるマスも×。',
            '①は右の「つ」、②は左下の「み」、\n③は左の「が」……\n「つみがある」！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        solved('q3'),
        S('surprise', '「つみがある」……詰み！？'),
        S('think', 'ノートに書いてあった。王が\nどこにも逃げられない形。\n詰ませたら、勝ち。'),
        S('think', 'どこに、詰みがあるの？\n……まさか。'),
        S('surprise', 'あの夜の局面！', 'bounce'),
        jump('hub'),
      ],

      /* ---- 謎4：あの夜の局面（王手と詰み） ---- */
      mateV: [when(f => f.seenMate, 'mateAgain', 'mateFirst')],
      mateFirst: [
        fx(() => { flags.boardMode = 'ghost'; showPanel('board'); flags.seenMate = true; }),
        S('normal', '三十年前の、あの夜の局面。\n次は、おじさんの番。'),
        S('think', 'じいちゃんの王は、上の５一。\nおじさんの持ち駒は、金が一枚。'),
        T('叔母さん', 'あら。兄さん、飛車まで\n取られて、ぼろ負けじゃない。'),
        S('worry', 'お母さん、将棋わかるの？'),
        T('叔母さん', '並べ方くらいはね。でも、\nじいちゃんの王はまだ元気よ。'),
        S('think', 'でも、じいちゃんは\n「詰みがある」って……。'),
        jump('q4'),
      ],
      mateAgain: [fx(() => { flags.boardMode = 'ghost'; showPanel('board'); }), S('think', 'じいちゃんの王を詰ませる、\nおじさんの一手は……。'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '王を詰ませる一手は？（例：７六歩）',
          check: a => /^(52金|金52)打?$/.test(k4(a)) || /^ごにきん(うつ)?$/.test(norm(NF(a))),
          near: a => {
            const s = k4(a), n = norm(NF(a));
            if (/頭金|あたまきん/.test(s + n)) return ['smile', '「頭金」！ その形だよ。\nマスの名前で言うと？'];
            const m = s.match(/^(?:(\d\d)金|金(\d\d))打?$/);
            if (m) {
              const q = m[1] || m[2];
              if (q === '42') return ['think', '王手だね！ でも王は\n６一や６二へ逃げられちゃう。'];
              if (q === '62') return ['think', '王手だね！ でも王は\n４一や４二へ逃げられちゃう。'];
              if (q === '41' || q === '61') return ['think', '王手だけど、その金は\n守りがないから、王に取られちゃう。'];
              if (q === '53') return ['think', '５三には、もう歩がいるよ。'];
              return ['think', '金を打つのは、いい考え！\nでも、もっと王のそばに。'];
            }
            if (/^52(歩|と)/.test(s) || /^52成/.test(s)) return ['think', '歩を進めても、だれも守ってない。\n王に取られちゃうよ。'];
            if (s === '52') return ['smile', 'そのマスに、何を打つ？'];
            if (s === '金' || s === '金打') return ['smile', '金を、どのマスに打つ？'];
            return null;
          },
          hints: [
            '持ち駒の金は、空いたマスなら\nどこにでも打てる。じいちゃんの\n王（５一）のそばに打ってみよう。',
            '金を打って王手をかけても、\n王に取られたら意味がない。\nおじさんの駒が守ってるマスは……',
            '５三の歩が、すぐ上の５二を守ってる。\n５二に金を打てば、王は動けない。\n答えは「５二金」！',
          ],
          wrong: ['うーん、それだと詰まないみたい。\n王が逃げられないか、たしかめて。', '王のまわりのマスを、\nひとつずつ見てみよう。\n困ったら「ヒント」を押してね。'],
          ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q4 = true; flags.boardMode = 'mate'; showPanel('board'); }),
        S('surprise', '５二に金！ 王はもう、\nどこにも逃げられない！', 'bounce'),
        S('think', '金を取ろうとしても、\n５三の歩に取り返される……\n詰みだ！'),
        T('叔母さん', 'あら、「頭金」ね。\n王の頭に打つ金だから、頭金。'),
        T('叔母さん', '……頭金!? やっぱり\nお金の話じゃないの！？'),
        S('normal', 'もう、お母さんってば……。'),
        N('三十年前の、あの夜。\n父には、勝ちがあった。'),
        S('worry', 'でも、その金がない。\nこれじゃ、打てないね。'),
        fx(() => hidePanel()),
        S('think', '……あれ？ おじさん側の\n駒台の裏に、なにか。'),
        fx(() => { Audio.sfx('select'); showPanel('note5'); }),
        N('駒台の裏に、白い封筒が\nテープでとめてあった。'),
        S('normal', 'じいちゃんの字。でも\nインクが新しい……最近の字だ。'),
        jump('hub'),
      ],

      /* ---- 謎5：しまいの五手（棋譜とひらがな盤） ---- */
      finalV: [
        fx(() => showPanel('note5')),
        S('think', '「あの夜の 正彦の手」……\nおじさんの手、つまり▲の手。'),
        S('normal', '棋譜帳の最後のページと、\nひらがな盤。両方いるね。'),
        fx(() => showPanel('kifuEnd')),
        jump('q5'),
      ],
      q5: [
        { t: 'input', id: 'q5', prompt: '宝のありかは？',
          check: a => /^(しょうぎ)?ばんのあし(のなか)?$/.test(k5(a)),
          near: a => {
            const n = k5(a);
            if (n === 'ばのあし' || n === 'ばのあ') return ['think', '８二手めの「同」、飛ばしてない？\n「同」は、ひとつ前の手と\nおなじマスだよ。'];
            if (n === 'ばんのあ') return ['smile', 'いい感じ！ 五手めは、\nまだ盤にない、あの一手。'];
            if (/^ばんの/.test(n)) return ['smile', 'その読み方で合ってる！\n最後まで、ていねいに。'];
            if (n === 'あし' || n === 'くちなし') return ['think', 'なんの足だろう？\n読んだ字を、そのまま答えてみて。'];
            if (/^んま/.test(n)) return ['think', 'それ、じいちゃんの△の手かも。\n正彦さんの▲の手だけ、だよ。'];
            if (/^ばんん/.test(n)) return ['think', '△の手も読んでるかも。\n正彦さんの▲の手だけ、だよ。'];
            return null;
          },
          hints: [
            '棋譜帳の▲の手を四つ。\nその行き先のマスを、\nひらがな盤で読んでみよう。',
            '８四・「同」・５三・８三。\n「同」は、ひとつ前の△６六歩と\nおなじマス、つまり６六。',
            '８四＝ば、６六＝ん、５三＝の、\n８三＝あ、そして５二金の５二＝し。\n「ばんのあし」！',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        solved('q5'),
        S('surprise', '「ばんの あし」……\n盤の足！', 'bounce'),
        fx(() => showPanel('n5')),
        S('think', '入門ノートの「その五」。\n盤の足は、くちなしの実の形。\n「口出し無用」のしるし……。'),
        fx(() => hidePanel()),
        N('盤の、四本の足。\nそのひとつに、細い継ぎ目がある。'),
        S('worry', 'でも、足を外すには、\n盤を持ち上げないと……。'),
        S('sad', 'そしたら、三十年このままの\n局面が、くずれちゃう。'),
        N('三十年、だれも動かさなかった一局。'),
        N('……終わらせなきゃいけない。\nこの一局を。'),
        T('叔母さん', 'くちなし!? 庭のクチナシの\n根もとね！ スコップ、スコップ！'),
        S('normal', 'あっ、お母さん、ちがう……\n行っちゃった。'),
        S('normal', '……行こう。縁側へ。'),
        jump('climax'),
      ],

      /* ---- 結末 ---- */
      climax: [
        go('engawa', { eve: true, fatherOn: true }),
        fx(() => { Audio.play('night'); api.showChara(false); }),
        N('縁側。夕方の風が、\nクチナシの香りを運んでくる。'),
        N('父は、庭を見たまま、\n振り向かなかった。'),
        T('父', '……盤のことか。'),
        N('わたしは、話した。\n三百六十五局めの、指しかけ。\nそして、５二の金。'),
        T('父', '……そうか。\nまだ、あのままか。'),
        fx(() => { api.memory(true); setScene(api, 'washitsu'); }),
        N('十年前。小学生のわたしは、\nあの盤に、手をのばした。'),
        T('じいちゃん', 'それには、触るな。\n指しかけ、じゃ。'),
        T('じいちゃん', '続きを指すのは、\nおまえの父さんじゃよ。'),
        N('「じゃあ、父さんを連れてくる」\nわたしは、そう言った。'),
        T('じいちゃん', '……そうか。\n約束じゃな。'),
        fx(() => { api.memory(false); setScene(api, 'engawa'); }),
        N('約束は、守れなかった。\nじいちゃんが、いなくなるまで。'),
        N('「父さん。じいちゃんと、\n約束したんだ」'),
        T('父', '…………。'),
        N('父は、黙って財布を出した。\n小銭入れの奥から、何かをつまむ。'),
        fx(() => showPanel('kin')),
        N('すり減った、将棋の駒。\n「金」が、一枚。'),
        T('父', '三十年、持ってた。'),
        T('父', 'あの夜、東京に行くと言った。\n親父は「勝手にしろ」と。'),
        T('父', '５二に金で詰み。\nわかってたよ。でも、打てなかった。'),
        T('父', '打ったら、それで全部\n終わる気がしてな。'),
        T('父', '握ったまま、部屋を出た。\n……それきりだ。'),
        fx(() => hidePanel()),
        N('父は、しばらく金を見つめて、\nゆっくり立ち上がった。'),
        jump('finale'),
      ],
      finale: [
        go('washitsu', { eve: true, fatherOn: false }),
        fx(() => Audio.play('ending')),
        N('父は、三十年ぶりに、\n盤の前の座布団に座った。'),
        N('向かいの座布団は、\n空いたまま。'),
        fx(() => { api.showChara(); flags.boardMode = 'ghost'; showPanel('board'); }),
        S('worry', '……おじさん。'),
        N('父の指が、金をつまむ。'),
        fx(() => { Audio.sfx('tick'); flags.boardMode = 'mate'; showPanel('board'); }),
        N('パチン。'),
        N('５二、金。'),
        S('surprise', '……詰み。'),
        N('三十年かかった、\n父の、はじめての勝ち。'),
        fx(() => { hidePanel(); showPanel('leg'); }),
        N('みんなで盤を下ろし、\nくちなしの足をひねる。'),
        N('足の中は空洞で、\nまるめた紙が入っていた。'),
        fx(() => { showPanel('letter'); api.setFace('sad'); }),
        T('じいちゃんの手紙', '正彦へ。これを読んでいるなら、\nおまえは５二に金を\n打ったのだろう。'),
        T('じいちゃんの手紙', 'あの夜、わしは腹を立てて、\n悪い手を指した。'),
        T('じいちゃんの手紙', '詰みに気づいたのは、\nおまえが家を出たあとじゃ。'),
        T('じいちゃんの手紙', '言わねばと、三十年思った。\n言えなかった。'),
        T('じいちゃんの手紙', 'わしは、この盤の足と同じ。\nくちなし、じゃった。'),
        T('じいちゃんの手紙', 'おまえの選んだ道を、\nほんとうは誇りに思っておる。'),
        T('じいちゃんの手紙', '孫へ。約束を守ってくれて、\nありがとう。\n宝さがしは、これでおしまいじゃ。'),
        N('いつのまにか、叔母さんが\nスコップを持って立っていた。'),
        T('じいちゃんの手紙', '佐和子へ。財産は、ない。すまん。\nかわりに、柱のきずを見よ。\nあれが、わしの宝じゃ。'),
        T('叔母さん', '……もう。なによ、それ。\n背くらべの傷なんて……。'),
        N('叔母さんの声が、ふるえた。'),
        T('じいちゃんの手紙', '最後に、正彦。'),
        fx(() => { showPanel('letterEnd'); Audio.seq([67, 72, 76, 79], .55, 'harm'); }),
        T('じいちゃんの手紙', '負けました。'),
        N('父は、長いあいだ、\n手紙を見つめていた。'),
        fx(() => api.setFace('tearsmile')),
        N('それから、空いた座布団に向かって、\n深く、頭を下げた。'),
        T('父', '……ありがとうございました。'),
        S('tearsmile', '将棋は、礼にはじまり、\n礼に終わる……。'),
        N('三十年かかった一局が、\nようやく、終わった。'),
        jump('epilogue'),
      ],
      epilogue: [
        go('washitsu', { eve: false }),
        fx(() => { hidePanel(); Audio.play('bright'); }),
        N('その夜。'),
        S('smile', 'じいちゃんの宝、\n結局、お金じゃなかったね。'),
        S('smile', 'お母さん、柱の前から\nずっと動かないの。'),
        N('和室から、駒を並べる音がした。'),
        T('父', '……その入門ノート、\nおれも子どものころ、\n親父に書いてもらった。'),
        T('父', '……おい。一局、指すか。'),
        N('父が、盤の向こう側で\n駒を並べている。'),
        N('三十年前に、じいちゃんが\n座っていた場所に。'),
        S('smile', 'いってらっしゃい。\nわたしは、見てるだけ。'),
        S('smile', '口出し無用、でしょ？', 'bounce'),
        N('パチン、と。\n新しい一局が、はじまった。'),
        { t: 'clear' },
      ],
    };
  },
});
