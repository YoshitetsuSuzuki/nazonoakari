/* 午前二時のコンビニ — シナリオ */

/* ============ 小道具 ============ */
let kbSeed = 11;
const kbRnd = () => (kbSeed = (kbSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;

/* ============ 背景（1600x900）：店内と、店の外 ============ */
function makeBG() {
  kbSeed = 11;
  // 奥の棚の商品
  const prodCols = ['#e4574a', '#f2b33d', '#4f8fd1', '#6bb56b', '#f08bb0', '#8c6bc9', '#f6e7c1', '#e9874a', '#3f9f9a', '#d9d24a'];
  let goods = '';
  [250, 340, 430, 520].forEach((sy, row) => {
    let x = 482;
    while (x < 1120) {
      const w = 16 + kbRnd() * 20, h = 34 + kbRnd() * 34, c = prodCols[Math.floor(kbRnd() * prodCols.length)];
      const round = kbRnd() > .7;
      goods += round
        ? `<ellipse cx="${x + w / 2}" cy="${sy - h * .35}" rx="${w / 2}" ry="${h * .35}" fill="${c}"/><rect x="${x + w * .2}" y="${sy - h * .45}" width="${w * .6}" height="${h * .12}" fill="#fff" opacity=".55"/>`
        : `<rect x="${x}" y="${sy - h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x + 2}" y="${sy - h + 6}" width="${w - 4}" height="${h * .22}" fill="#fff" opacity=".5"/><rect x="${x}" y="${sy - h}" width="${w * .25}" height="${h}" fill="#fff" opacity=".12"/>`;
      x += w + 3;
    }
    goods += `<rect x="470" y="${sy}" width="660" height="10" fill="#c9ccd0"/><rect x="470" y="${sy + 10}" width="660" height="12" fill="#f7f4ea"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => `<rect x="${486 + k * 58}" y="${sy + 12}" width="34" height="8" fill="${k % 3 ? '#fff6c8' : '#ffd8d0'}"/>`).join('')}`;
    void row;
  });
  // 冷蔵ケースの飲み物
  let drinks = '';
  const dCols = ['#d94b3d', '#f4f1e6', '#4aa0d8', '#86c76a', '#f2a93b', '#5a3a2a', '#e86f9a', '#2f6fb3'];
  for (let d = 0; d < 4; d++) {
    const dx = 1162 + d * 106;
    for (let r = 0; r < 5; r++) {
      const by = 236 + r * 84;
      for (let k = 0; k < 5; k++) {
        const bx = dx + 10 + k * 18, c = dCols[Math.floor(kbRnd() * dCols.length)], tall = kbRnd() > .45;
        const h = tall ? 56 : 38;
        drinks += `<rect x="${bx}" y="${by - h}" width="14" height="${h}" rx="${tall ? 5 : 3}" fill="${c}"/><rect x="${bx + 3}" y="${by - h - 6}" width="8" height="7" rx="2" fill="${tall ? '#e8e8e8' : c}"/><rect x="${bx}" y="${by - h * .62}" width="14" height="${h * .26}" fill="#fff" opacity=".55"/>`;
      }
      drinks += `<rect x="${dx + 4}" y="${by}" width="98" height="5" fill="#b9c3cc"/>`;
    }
  }
  // 窓の外の雪
  let snow = '';
  for (let i = 0; i < 70; i++) snow += `<circle cx="${30 + kbRnd() * 400}" cy="${160 + kbRnd() * 470}" r="${1.2 + kbRnd() * 2.4}" fill="#fff" opacity="${.45 + kbRnd() * .5}"/>`;
  let snowOut = '';
  for (let i = 0; i < 160; i++) snowOut += `<circle cx="${kbRnd() * 1600}" cy="${kbRnd() * 820}" r="${1.2 + kbRnd() * 3}" fill="#fff" opacity="${.35 + kbRnd() * .55}"/>`;
  // 時計の目盛り
  let ticks = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ticks += `<line x1="${1000 + Math.sin(a) * 24}" y1="${118 - Math.cos(a) * 24}" x2="${1000 + Math.sin(a) * 28}" y2="${118 - Math.cos(a) * 28}" stroke="#333" stroke-width="${i % 3 ? 1.5 : 3}"/>`; }

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="kbWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7e9e4"/><stop offset="1" stop-color="#d4d6cf"/></linearGradient>
    <linearGradient id="kbNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1430"/><stop offset=".7" stop-color="#1d2b52"/><stop offset="1" stop-color="#3a3f5c"/></linearGradient>
    <radialGradient id="kbLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>
    <linearGradient id="kbFridge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset="1" stop-color="#cfe3ee"/></linearGradient>
    <linearGradient id="kbFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cbc6"/><stop offset="1" stop-color="#e6e6e0"/></linearGradient>
    <linearGradient id="kbCounter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ead6"/><stop offset="1" stop-color="#dccfb2"/></linearGradient>
    <linearGradient id="kbHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a6"/><stop offset="1" stop-color="#f0a04a"/></linearGradient>
    <radialGradient id="kbVig" cx=".5" cy=".45" r=".8"><stop offset=".62" stop-color="#0a0c1e" stop-opacity="0"/><stop offset="1" stop-color="#0a0c1e" stop-opacity=".55"/></radialGradient>
    <linearGradient id="kbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d24"/><stop offset=".6" stop-color="#18264a"/><stop offset="1" stop-color="#2c3558"/></linearGradient>
    <radialGradient id="kbCone" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff1c2" stop-opacity=".55"/><stop offset="1" stop-color="#fff1c2" stop-opacity="0"/></radialGradient>
    <linearGradient id="kbShop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfbf0"/><stop offset="1" stop-color="#e9f1ee"/></linearGradient>
  </defs>

  <!-- ===== 店内 ===== -->
  <g id="kbIn">
    <rect width="1600" height="900" fill="url(#kbWall)"/>
    <!-- 天井と蛍光灯 -->
    <rect width="1600" height="96" fill="#cfd1cc"/>
    <rect y="92" width="1600" height="6" fill="#b8bbb5"/>
    ${[[120, 420], [600, 1000], [1180, 1480]].map(([a, b]) => `<rect x="${a - 20}" y="22" width="${b - a + 40}" height="42" rx="10" fill="#fff" opacity=".35"/><rect x="${a}" y="32" width="${b - a}" height="20" rx="6" fill="#fbfffe"/>`).join('')}
    <!-- 窓と外 -->
    <rect x="16" y="140" width="440" height="510" fill="#5a6168"/>
    <rect x="28" y="150" width="416" height="490" fill="url(#kbNight)"/>
    <circle cx="300" cy="300" r="130" fill="url(#kbLamp)"/>
    <rect x="296" y="300" width="7" height="340" fill="#1a2036"/><rect x="282" y="292" width="34" height="12" rx="4" fill="#fff0bf"/>
    <rect x="28" y="590" width="416" height="50" fill="#41486a"/>
    <rect x="28" y="584" width="416" height="8" fill="#e8ecf4" opacity=".7"/>
    <!-- ベンチ（うすれた「ひなたや」） -->
    <g transform="translate(110 520)"><rect x="0" y="0" width="170" height="30" rx="3" fill="#5a3c2a"/><text x="85" y="21" text-anchor="middle" font-size="16" fill="#c9a77a" opacity=".55" ${MIN}>ひなたや</text>
      <rect x="-4" y="40" width="178" height="12" rx="3" fill="#6b4630"/><rect x="8" y="52" width="10" height="28" fill="#3b2a20"/><rect x="152" y="52" width="10" height="28" fill="#3b2a20"/>
      <rect x="-4" y="38" width="178" height="4" fill="#fff" opacity=".8"/></g>
    ${snow}
    <rect x="232" y="150" width="8" height="490" fill="#5a6168"/>
    <!-- 窓のポスター -->
    <g transform="translate(50 180)"><rect width="110" height="140" rx="4" fill="#fff6e6"/><rect x="8" y="8" width="94" height="30" rx="3" fill="#d9533f"/>
      <text x="55" y="29" text-anchor="middle" font-size="17" fill="#fff" ${FONT} font-weight="700">あつあつ</text>
      <text x="55" y="70" text-anchor="middle" font-size="26" fill="#a33b2c" ${MIN} font-weight="700">おでん</text>
      <circle cx="34" cy="104" r="14" fill="#f2c46a"/><path d="M55 90 L69 118 L41 118Z" fill="#c98d55"/><rect x="72" y="92" width="22" height="26" rx="4" fill="#f4f1e2" stroke="#d9c9a0"/>
      <line x1="34" y1="80" x2="34" y2="128" stroke="#8a6a3a" stroke-width="2"/></g>
    <text x="350" y="625" text-anchor="middle" font-size="14" fill="#cfe3ff" opacity=".7" ${FONT}>自動ドア</text>
    <!-- 奥の棚 -->
    <rect x="466" y="150" width="668" height="470" fill="#eef0ec"/>
    <rect x="466" y="150" width="668" height="20" fill="#3f8f7e"/>
    ${goods}
    <!-- 吊り看板 -->
    ${[[560, 'パン・おかし'], [820, 'おにぎり'], [1060, 'デザート']].map(([x, t]) => `<line x1="${x - 40}" y1="96" x2="${x - 40}" y2="118" stroke="#888"/><line x1="${x + 40}" y1="96" x2="${x + 40}" y2="118" stroke="#888"/><rect x="${x - 66}" y="116" width="132" height="30" rx="6" fill="#3f8f7e"/><text x="${x}" y="137" text-anchor="middle" font-size="16" fill="#fff" ${FONT} font-weight="700">${t}</text>`).join('')}
    <!-- 冷蔵ケース -->
    <rect x="1148" y="140" width="452" height="490" fill="#5d6770"/>
    <rect x="1154" y="150" width="446" height="470" fill="url(#kbFridge)"/>
    ${drinks}
    ${[0, 1, 2, 3, 4].map(d => `<rect x="${1150 + d * 106}" y="146" width="8" height="478" fill="#5d6770"/>`).join('')}
    ${[0, 1, 2, 3].map(d => `<rect x="${1252 + d * 106 - 16}" y="330" width="5" height="90" rx="2" fill="#9aa5ae"/>`).join('')}
    <rect x="1154" y="150" width="446" height="470" fill="#fff" opacity=".12"/>
    <path d="M1180 160 L1230 160 L1170 600 L1160 600Z" fill="#fff" opacity=".18"/>
    <!-- 壁の時計 -->
    <circle cx="1000" cy="118" r="34" fill="#4a4f55"/><circle cx="1000" cy="118" r="30" fill="#fbfbf6"/>
    ${ticks}
    <g id="kbHourH"><line x1="1000" y1="118" x2="1000" y2="101" stroke="#222" stroke-width="4" stroke-linecap="round"/></g>
    <g id="kbMinH"><line x1="1000" y1="118" x2="1000" y2="93" stroke="#222" stroke-width="2.5" stroke-linecap="round"/></g>
    <circle cx="1000" cy="118" r="3" fill="#c0392b"/>
    <!-- 床 -->
    <rect x="0" y="620" width="1600" height="140" fill="url(#kbFloor)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(k => `<line x1="${k * 100}" y1="620" x2="${(k * 100 - 800) * 1.4 + 800}" y2="760" stroke="#b9bbb5" stroke-width="2"/>`).join('')}
    <line x1="0" y1="668" x2="1600" y2="668" stroke="#b9bbb5" stroke-width="2"/><line x1="0" y1="716" x2="1600" y2="716" stroke="#b9bbb5" stroke-width="2"/>
    <!-- レジまわり（手前のカウンター） -->
    <rect x="0" y="736" width="1600" height="164" fill="#2f3a42"/>
    <path d="M0 728 L1600 728 L1600 772 L0 772Z" fill="url(#kbCounter)"/>
    <rect y="772" width="1600" height="8" fill="#b7a988"/>
    <!-- レジ -->
    <g transform="translate(250 600)">
      <rect x="0" y="96" width="210" height="60" rx="6" fill="#3d454c"/><rect x="10" y="104" width="190" height="10" rx="3" fill="#5b646b"/>
      <rect x="40" y="70" width="14" height="30" fill="#2b3137"/>
      <path d="M6 4 L150 0 L158 74 L14 80Z" fill="#2b3137"/><path d="M16 12 L142 9 L148 66 L22 70Z" fill="#7fd0c0"/>
      <path d="M24 18 L136 16 L138 30 L26 32Z" fill="#fff" opacity=".35"/>
      <rect x="160" y="64" width="48" height="36" rx="5" fill="#4a535a"/><rect x="168" y="56" width="32" height="12" rx="2" fill="#f8f6ef"/>
      <path d="M170 56 L198 56 L196 30 L172 34Z" fill="#fbfaf3"/>
    </g>
    <!-- カルトン -->
    <ellipse cx="800" cy="752" rx="58" ry="13" fill="#3f7fb3"/><ellipse cx="800" cy="749" rx="48" ry="9" fill="#5b9bd0"/>
    <!-- ホットスナックのケース -->
    <g transform="translate(1110 600)">
      <rect x="0" y="0" width="250" height="132" rx="10" fill="#c4c8cc"/>
      <rect x="10" y="10" width="230" height="112" rx="6" fill="url(#kbHot)"/>
      ${[0, 1, 2].map(r => `<rect x="14" y="${46 + r * 34}" width="222" height="4" fill="#d58a3a"/>`).join('')}
      ${[[30, 40], [58, 38], [86, 40], [130, 42], [168, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="9" fill="#b46a2a"/><ellipse cx="${x - 3}" cy="${y - 3}" rx="5" ry="3" fill="#e9a35b"/>`).join('')}
      ${[[40, 76], [80, 76], [120, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="12" fill="#fbf7ee"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="6" ry="3" fill="#fff"/>`).join('')}
      ${[[170, 108], [200, 108]].map(([x, y]) => `<rect x="${x - 14}" y="${y - 10}" width="28" height="16" rx="5" fill="#c4442a"/>`).join('')}
      <rect x="10" y="10" width="230" height="20" fill="#fff" opacity=".25"/>
    </g>
    <rect width="1600" height="900" fill="url(#kbVig)"/>
  </g>

  <!-- ===== 店の外（雪の夜） ===== -->
  <g id="kbOut" style="display:none">
    <rect width="1600" height="900" fill="url(#kbSky)"/>
    <!-- 遠くの家並み -->
    ${(() => { let s = ''; for (let x = 640; x < 1640; x += 120) { const h = 120 + ((x * 7) % 90); s += `<rect x="${x}" y="${560 - h}" width="104" height="${h}" fill="#141c36"/><polygon points="${x - 8},${560 - h} ${x + 52},${520 - h} ${x + 112},${560 - h}" fill="#1a2342"/>${(x / 120) % 2 ? `<rect x="${x + 36}" y="${590 - h}" width="22" height="18" fill="#ffd98a" opacity=".7"/>` : ''}`; } return s; })()}
    <!-- コンビニの建物 -->
    <rect x="-20" y="250" width="700" height="430" fill="#e9e6dc"/>
    <rect x="-20" y="250" width="700" height="70" fill="#3f8f7e"/>
    <g transform="translate(330 285)"><circle cx="-150" cy="0" r="20" fill="#ffd36b"/><path d="M-158 -8 Q-150 -22 -142 -8 Q-142 8 -150 10 Q-158 8 -158 -8Z" fill="#f08a3a"/>
      <text x="20" y="11" text-anchor="middle" font-size="34" fill="#fff" ${FONT} font-weight="700" letter-spacing="4">トモシビマート</text></g>
    <rect x="10" y="340" width="640" height="330" fill="url(#kbShop)"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${30 + k * 100}" y="380" width="70" height="${90 + (k % 3) * 20}" rx="3" fill="${['#e4574a', '#4f8fd1', '#f2b33d', '#6bb56b', '#f08bb0', '#8c6bc9'][k]}" opacity=".35"/>`).join('')}
    ${[180, 340, 500].map(x => `<rect x="${x}" y="340" width="8" height="330" fill="#9aa3a8"/>`).join('')}
    <rect x="10" y="660" width="640" height="20" fill="#bfc6c9"/>
    <!-- 店の明かりが雪にこぼれる -->
    <path d="M10 680 L650 680 L900 900 L-200 900Z" fill="#fff6d8" opacity=".22"/>
    <!-- 地面 -->
    <rect y="680" width="1600" height="220" fill="#dfe6f0"/>
    <path d="M0 680 L1600 680 L1600 700 L0 700Z" fill="#c9d3e2"/>
    <path d="M0 780 Q800 760 1600 790 L1600 900 L0 900Z" fill="#edf1f7"/>
    <!-- 街灯 -->
    <rect x="1212" y="300" width="10" height="400" fill="#1c2240"/>
    <path d="M1217 300 Q1217 268 1180 266" stroke="#1c2240" stroke-width="9" fill="none"/>
    <rect x="1150" y="262" width="56" height="14" rx="5" fill="#fff0bf"/>
    <path d="M1150 276 L1206 276 L1340 720 L1010 720Z" fill="url(#kbCone)"/>
    <ellipse cx="1178" cy="722" rx="200" ry="34" fill="#fff6d0" opacity=".35"/>
    <!-- ベンチとおじいさん -->
    <g id="kbGp" transform="translate(1110 452) scale(.78)">${grandpa({ snow: true })}</g>
    <g transform="translate(1060 600)"><rect x="0" y="0" width="250" height="40" rx="4" fill="#6b4630"/><text x="125" y="28" text-anchor="middle" font-size="22" fill="#d9b88a" opacity=".55" ${MIN}>ひなたや</text>
      <rect x="0" y="-4" width="250" height="6" rx="3" fill="#fff" opacity=".85"/>
      <rect x="-6" y="56" width="262" height="16" rx="4" fill="#7a5238"/><rect x="-6" y="52" width="262" height="6" rx="3" fill="#fff" opacity=".9"/>
      <rect x="14" y="72" width="14" height="46" fill="#3b2a20"/><rect x="222" y="72" width="14" height="46" fill="#3b2a20"/></g>
    ${snowOut}
    <rect width="1600" height="900" fill="url(#kbVig)"/>
  </g>
</svg>`;
}

/* ============ 立ち絵：夜勤の先輩ナギ（コンビニの制服を重ねる） ============ */
const UNIFORM = `<g id="kb-uni">
  <defs><pattern id="kbStripe" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#eef5f8"/><rect width="3" height="8" fill="#cfe2ea"/></pattern></defs>
  <path d="M66 520 L82 300 Q96 262 150 255 Q204 262 218 300 L234 520 Z" fill="url(#kbStripe)"/>
  <path d="M66 520 L82 300 Q96 262 150 255 Q204 262 218 300 L234 520 Z" fill="none" stroke="#7d97a3" stroke-width="2.4"/>
  <path d="M100 300 Q104 400 100 520 M200 300 Q196 400 200 520" stroke="#9fb6c0" stroke-width="2" fill="none"/>
  <path d="M96 300 Q100 276 124 264 L148 352 L148 520 L92 520 Q98 420 96 300Z" fill="#2f7a6c" stroke="#1f5248" stroke-width="2" stroke-linejoin="round"/>
  <path d="M204 300 Q200 276 176 264 L152 352 L152 520 L208 520 Q202 420 204 300Z" fill="#296d60" stroke="#1f5248" stroke-width="2" stroke-linejoin="round"/>
  <path d="M124 266 L148 352 M176 266 L152 352" stroke="#f2c14e" stroke-width="3" fill="none"/>
  <path d="M126 258 L139 290 L150 268 Q137 266 126 258Z M174 258 L161 290 L150 268 Q163 266 174 258Z" fill="#fff" stroke="#b9c7cc" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M146 272 L154 272 L152 300 L148 300Z" fill="#eef5f8"/>
  <circle cx="150" cy="372" r="3.4" fill="#f2c14e"/><circle cx="150" cy="412" r="3.4" fill="#f2c14e"/><circle cx="150" cy="452" r="3.4" fill="#f2c14e"/>
  <g transform="translate(100 356) rotate(-3)"><rect width="40" height="22" rx="3" fill="#fff" stroke="#b3c0c2"/><rect width="40" height="6" rx="2" fill="#f08a3a"/>
    <text x="20" y="18.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2b2b2b" font-family="'Zen Maru Gothic',sans-serif">ナギ</text></g>
  <g transform="translate(176 362)"><circle r="7" fill="#ffd36b"/><path d="M-3 -2 Q0 -8 3 -2 Q3 4 0 5 Q-3 4 -3 -2Z" fill="#f08a3a"/></g>
  <path d="M100 470 L144 470 L144 500 L100 500Z" fill="#245f54" opacity=".7"/>
</g>`;
const CHARA_OPT = { name: 'ナギ', hair: 'pony', hairColor: '#4a2f27', outfit: 'hoodie', outfitColor: '#2f7a6c', accent: '#f2c14e', accessory: 'none', eyeColor: '#5a3a2e' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT).replace('<ellipse cx="150" cy="168"', UNIFORM + '<ellipse cx="150" cy="168"');

/* ============ 人物：無口なおじいさん ============ */
function grandpa(o = {}) {
  const maskOn = o.mask !== false;
  return `<g>
    <path d="M24 210 Q30 136 70 122 L130 122 Q170 136 176 210Z" fill="#5d636b"/>
    <path d="M100 126 L100 210" stroke="#454b52" stroke-width="2"/>
    <path d="M70 122 Q56 150 58 210 M130 122 Q144 150 142 210" stroke="#4a5058" stroke-width="2" fill="none"/>
    <circle cx="92" cy="160" r="3" fill="#3a3f45"/><circle cx="92" cy="186" r="3" fill="#3a3f45"/>
    <path d="M60 46 Q60 120 100 124 Q140 120 140 46Z" fill="#e6c4a2"/>
    <ellipse cx="66" cy="84" rx="7" ry="10" fill="#dcb592"/><ellipse cx="134" cy="84" rx="7" ry="10" fill="#dcb592"/>
    <path d="M76 70 Q84 64 92 69 M108 69 Q116 64 124 70" stroke="#d9d4cc" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M80 80 Q85 84 90 80 M110 80 Q115 84 120 80" stroke="#3b2f2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M74 84 L70 87 M126 84 L130 87" stroke="#b58d6c" stroke-width="1.4"/>
    ${maskOn
      ? `<path d="M74 90 Q100 86 126 90 Q127 114 100 118 Q73 114 74 90Z" fill="#f5f5f1" stroke="#d6d6d0" stroke-width="1"/>
         <path d="M78 98 Q100 95 122 98 M78 106 Q100 104 122 106" stroke="#dcdcd4" stroke-width="1.2" fill="none"/>
         <path d="M74 92 L64 84 M126 92 L136 84" stroke="#e8e8e2" stroke-width="1.6"/>`
      : `<path d="M90 104 Q100 102 110 104" stroke="#8d5e4a" stroke-width="2" fill="none" stroke-linecap="round"/>
         <path d="M84 96 Q88 99 86 104 M116 96 Q112 99 114 104" stroke="#c9a283" stroke-width="1.3" fill="none"/>
         <path d="M80 118 Q100 128 120 118 L120 124 Q100 132 80 124Z" fill="#f5f5f1" stroke="#d6d6d0" stroke-width="1"/>`}
    <path d="M64 118 Q100 140 136 118 L140 138 Q100 156 60 138Z" fill="#2b3a5c"/>
    <path d="M64 124 Q100 144 136 124" stroke="#3d4f78" stroke-width="2" fill="none"/>
    <path d="M114 140 L126 196 L112 194 L106 144Z" fill="#2b3a5c"/><path d="M112 186 L126 190 M114 192 L125 195" stroke="#3d4f78" stroke-width="1.5"/>
    <path d="M58 66 Q58 18 100 16 Q142 18 142 66Z" fill="#8a3b2e"/>
    ${[70, 80, 90, 100, 110, 120, 130].map(x => `<path d="M${x} 26 L${x} 60" stroke="#76302a" stroke-width="2"/>`).join('')}
    <rect x="56" y="56" width="88" height="16" rx="7" fill="#7a3328"/>
    <circle cx="100" cy="14" r="10" fill="#c9644f"/>
    ${o.snow ? `<g fill="#fff">${[[66, 30, 3], [84, 20, 2.5], [120, 24, 3], [134, 44, 2.4], [42, 140, 3.5], [56, 132, 2.5], [150, 136, 3], [162, 146, 2.5], [106, 10, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` : ''}
  </g>`;
}

/* ============ レシート ============ */
const RECEIPTS = {
  1: { date: '12月02日(月)', time: '02:01', items: [['おにぎり うめ', 140], ['メロンパン', 150], ['でんち 単3 4本', 330], ['とうふ', 100], ['うどん', 300]] },
  2: { date: '12月03日(火)', time: '02:04', items: [['おはぎ', 260, 2, 130], ['ゆでたまご', 240, 3, 80], ['ちくわ', 110], ['とりのからあげ', 480, 4, 120]] },
  3: { date: '12月04日(水)', time: '02:03', items: [['まくのうちべんとう', 650], ['ちらしずし', 650], ['ホットココア', 140], ['てぶくろ', 720]] },
  4: { date: '12月05日(木)', time: '02:02', items: [['うめしゅ 小びん', 480], ['りんごパン', 160], ['とうにゅう', 130], ['あめ', 200], ['ガトーショコラ', 280]] },
};
const yen = n => '¥' + n.toLocaleString('ja-JP');
function receipt(n) {
  const r = RECEIPTS[n];
  const total = r.items.reduce((s, it) => s + it[1], 0);
  const lines = r.items.map(([name, p, q, u]) => `<div class="row"><span>${name}</span><span>${yen(p)}</span></div>${q ? `<div class="qty">${q}コ × @${u}</div>` : ''}`).join('');
  return `<div class="rc">
    <div class="hd"><svg viewBox="-10 -12 20 24" width="14" height="17"><circle r="9" fill="#ffd36b"/><path d="M-4 -2 Q0 -10 4 -2 Q4 5 0 6 Q-4 5 -4 -2Z" fill="#f08a3a"/></svg>トモシビマート</div>
    <div class="sh">三ツ辻店</div>
    <div class="dt"><span>${r.date}</span><span>${r.time}</span></div>
    <div class="dt sm"><span>責任者 ナギ</span><span>${r.items.reduce((s, it) => s + (it[2] || 1), 0)}点</span></div>
    <hr>${lines}<hr>
    <div class="row tot"><span>合計</span><span>${yen(total)}</span></div>
    <div class="ft">またのご来店をお待ちしております</div>
  </div>`;
}

/* ============ 商品のイラスト（カウンター用） ============ */
function item(kind, x, y, label, tagOnly) {
  const tw = Math.max(76, label.length * 11 + 8);
  const tag = `<g transform="translate(${x} ${y + 31})"><rect x="${-tw / 2}" y="0" width="${tw}" height="17" rx="4" fill="#fffef6" stroke="#c8b98f"/><text x="0" y="12.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2c22" ${FONT}>${label}</text></g>`;
  const g = {
    jam: `<rect x="-30" y="-22" width="60" height="44" rx="10" fill="#fdfbf3" stroke="#d8cfb8"/><ellipse cx="0" cy="2" rx="22" ry="14" fill="#d9a05a"/><ellipse cx="-4" cy="-2" rx="10" ry="5" fill="#f0c88a"/><circle cx="6" cy="4" r="5" fill="#c23b4a"/><rect x="-30" y="-22" width="60" height="9" rx="4" fill="#e45a6a"/>`,
    soup: `<rect x="-18" y="-24" width="36" height="46" rx="4" fill="#f2c443"/><ellipse cx="0" cy="-24" rx="18" ry="5" fill="#d8d8d8"/><rect x="-18" y="-8" width="36" height="14" fill="#fff6d4"/><circle cx="0" cy="-1" r="5" fill="#f2a62e"/><ellipse cx="0" cy="22" rx="18" ry="5" fill="#c9a12e"/>`,
    socks: `<path d="M-20 -24 L-8 -24 L-8 6 Q-8 16 -18 16 L-30 16 Q-34 8 -26 6 L-20 4Z" fill="#7f6bc9"/><path d="M2 -24 L14 -24 L14 6 Q14 16 4 16 L-8 16 Q-12 8 -4 6 L2 4Z" fill="#9b88de"/><path d="M-20 -18 L-8 -18 M2 -18 L14 -18" stroke="#fff" stroke-width="2.5"/><rect x="14" y="-16" width="14" height="18" rx="2" fill="#fff" stroke="#c8c0e0"/>`,
    mikan: `<path d="M-28 -10 Q0 -34 28 -10 L24 20 Q0 30 -24 20Z" fill="none" stroke="#e85a2a" stroke-width="1.5" stroke-dasharray="3 2"/>${[[-12, 4], [10, 4], [0, -10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="#f39a2a"/><circle cx="${a - 3}" cy="${b - 4}" r="3" fill="#ffc46a"/><path d="M${a} ${b - 12} l2 -3" stroke="#4c7a2a" stroke-width="2"/>`).join('')}`,
    temaki: `<path d="M-26 -18 L26 -18 L0 24Z" fill="#26302a"/><path d="M-26 -18 L26 -18 L18 -6 L-18 -6Z" fill="#f8f6ee"/><circle cx="-8" cy="-14" r="5" fill="#f08060"/><circle cx="6" cy="-14" r="4" fill="#f4c35a"/><path d="M-30 -22 L30 -22 L0 30Z" fill="#fff" opacity=".18" stroke="#c9d6dc"/>`,
    natto: `${[0, 1, 2].map(k => `<rect x="-24" y="${-18 + k * 10}" width="48" height="12" rx="3" fill="${k === 2 ? '#fff' : '#f4efe0'}" stroke="#c9bfa4"/>`).join('')}<rect x="-24" y="2" width="48" height="16" rx="3" fill="#fff" stroke="#c9bfa4"/><circle cx="-10" cy="10" r="4" fill="#c9952a"/><rect x="0" y="6" width="18" height="6" rx="2" fill="#d9533f"/>`,
    manju: `<rect x="-30" y="-20" width="60" height="40" rx="6" fill="#f6f2ea" stroke="#d6cdb8"/><ellipse cx="-12" cy="2" rx="12" ry="10" fill="#fdfbf6" stroke="#e6dccb"/><ellipse cx="12" cy="2" rx="12" ry="10" fill="#fdfbf6" stroke="#e6dccb"/><circle cx="-12" cy="0" r="2.4" fill="#d9533f"/><circle cx="12" cy="0" r="2.4" fill="#d9533f"/>`,
    sand: `<path d="M-28 18 L0 -24 L28 18Z" fill="#fbf2d8" stroke="#d9c9a0"/><path d="M-20 12 L0 -16 L20 12Z" fill="#f7d65a"/><path d="M-28 18 L28 18" stroke="#c9b37a" stroke-width="3"/><rect x="-10" y="-2" width="20" height="8" rx="2" fill="#fff" opacity=".7"/>`,
    kuri: `<ellipse cx="0" cy="4" rx="28" ry="18" fill="#c98a4a"/><ellipse cx="-6" cy="-2" rx="14" ry="6" fill="#e6b07a"/><path d="M8 -8 Q16 -18 22 -6 Q16 0 8 -8Z" fill="#7a4a2a"/><path d="M-28 4 Q0 26 28 4" stroke="#a8692e" stroke-width="2" fill="none"/>`,
    rooibos: `<rect x="-12" y="-26" width="24" height="50" rx="7" fill="#b3522e"/><rect x="-6" y="-34" width="12" height="9" rx="2" fill="#e8e8e8"/><rect x="-12" y="-8" width="24" height="16" fill="#fff4e4"/><path d="M-6 0 Q0 -8 6 0" stroke="#b3522e" stroke-width="2" fill="none"/>`,
  }[kind];
  if (tagOnly === 'tag') return tag;
  if (tagOnly === 'item') return `<g transform="translate(${x} ${y})">${g}</g>`;
  return `<g transform="translate(${x} ${y})">${g}</g>${tag}`;
}
const items = list => list.map(a => item(a[0], a[1], a[2], a[3], 'item')).join('') + list.map(a => item(a[0], a[1], a[2], a[3], 'tag')).join('');

/* ============ パネル ============ */
const CHART_COLS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や・ゆ・よ', 'らりるれろ', 'わ・・・を'];
const PANELS = {
  r1: () => receipt(1) + '<div class="cap">月曜の夜のレシート（品物は、並べられた順）</div>',
  r2: () => receipt(2) + '<div class="cap">火曜の夜のレシート</div>',
  r3: () => receipt(3) + '<div class="cap">水曜の夜のレシート</div>',
  r4: () => receipt(4) + '<div class="cap">木曜の夜のレシート（かごから出した、ばらばらの順）</div>',
  stack: api => {
    const f = api.flags, words = [f.q1 && 'おめでとう', f.q2 && 'はたちか', f.q3 && 'ほほえみ', f.q4 && 'ありがとう'];
    return `<div class="stk">${[1, 2, 3, 4].map((n, i) => `<div class="slip" style="--r:${[-3, 2, -1.5, 3][i]}deg">
      <div class="lg">トモシビマート</div><div class="dy">${RECEIPTS[n].date.replace('月', '/').replace('日', '')}</div>
      <div class="tm">${RECEIPTS[n].time}</div><div class="ln"></div><div class="ln s"></div><div class="ln"></div>
      <div class="w">${words[i] || ''}</div></div>`).join('')}</div>
      <div class="cap">四枚のレシート${f.q1 ? '（赤い字は、解いた言葉をナギさんが書きこんだもの）' : ''}</div>`;
  },
  chart: () => {
    let cells = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) {
      const k = CHART_COLS[c][r];
      const show = (r === 0 || c === 0) && k !== '・';
      cells += k === '・' ? '<div class="ck nil"></div>' : `<div class="ck"><b>${k}</b><i>${show ? (c + 1) * 100 + (r + 1) * 10 : ''}</i></div>`;
    }
    return `<div class="chart"><div class="ctop"><span class="stamp">ひなたや</span><span class="ttl">おかいもの あいうえお</span></div>
      <div class="csub">ねだんで もじを かおう（たんい：えん）</div>
      <div class="cg">${cells}</div>
      <div class="crayon"><svg viewBox="0 0 40 40" width="26" height="26"><circle cx="20" cy="20" r="8" fill="none" stroke="#f08a3a" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<line x1="${20 + Math.cos(a) * 12}" y1="${20 + Math.sin(a) * 12}" x2="${20 + Math.cos(a) * 17}" y2="${20 + Math.sin(a) * 17}" stroke="#f08a3a" stroke-width="3" stroke-linecap="round"/>`; }).join('')}</svg><span>ゆき 6さい</span></div>
    </div><div class="cap">バックルームの額。昔の酒屋「ひなたや」のころからある表</div>`;
  },
  notebook: () => `<div class="nb">
      <div class="nbh">れんらくノート</div>
      <p><b>11/04</b> 夜勤のみなさんへ。2時ごろ来られるご年配の男性のお客さまは、<u>声が出せない方</u>です。急かさず、ゆっくり待ってあげてください。<span class="sg">三好</span></p>
      <p><b>12/02</b> 今週から新人さんが夜勤に入ります。ナギちゃん、よろしく！<span class="sg">三好</span></p>
      <p><b>12/05</b> ナギちゃん、今夜は、とくべつな夜だね。<span class="sg">三好</span></p>
    </div><div class="cap">レジ横の連絡ノート（店長・三好さんの字）</div>`,
  map: () => {
    // 横長の棚：番号・分類・（★品物）
    const hbox = (n, x, y, w, label, star) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="4" fill="${star ? '#fff3c4' : '#e6efe9'}" stroke="${star ? '#e0a020' : '#8fb3a7'}" stroke-width="${star ? 2 : 1.2}"/>
      <circle cx="${x + 11}" cy="${y + 17}" r="8" fill="#2f7a6c"/><text x="${x + 11}" y="${y + 20.6}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" ${FONT}>${n}</text>
      <text x="${x + 23}" y="${star ? y + 14 : y + 21}" font-size="10" fill="#2b3a35" ${FONT}>${label}</text>
      ${star ? `<text x="${x + 23}" y="${y + 28}" font-size="9.5" font-weight="700" fill="#c0392b" ${FONT}>★${star}</text>` : ''}`;
    // 縦長の棚（壁ぞい）
    const vbox = (n, x, y, w, h, label, star) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${star ? '#fff3c4' : '#e6efe9'}" stroke="${star ? '#e0a020' : '#8fb3a7'}" stroke-width="${star ? 2 : 1.2}"/>
      <circle cx="${x + w / 2}" cy="${y + 13}" r="8" fill="#2f7a6c"/><text x="${x + w / 2}" y="${y + 16.6}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" ${FONT}>${n}</text>
      <text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" font-size="10" fill="#2b3a35" ${FONT}>${label}</text>
      ${star ? `<text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c0392b" ${FONT}>★${star}</text>` : ''}`;
    return `<div class="pp mapw"><svg viewBox="0 0 340 252" width="100%" style="display:block">
      <rect x="2" y="2" width="336" height="248" rx="6" fill="#fbfaf4" stroke="#b9b6a8"/>
      ${hbox(6, 54, 10, 80, 'おにぎり')}${hbox(7, 138, 10, 108, 'デザート', 'ガトーショコラ')}${hbox(8, 250, 10, 82, 'のみもの', 'とうにゅう')}
      <rect x="62" y="84" width="200" height="72" rx="3" fill="#d9e3dd"/>
      ${hbox(5, 64, 86, 96, 'パン', 'りんごパン')}${hbox(4, 164, 86, 96, 'カップめん')}
      ${hbox(2, 64, 120, 96, 'にちようひん')}${hbox(3, 164, 120, 96, 'おかし', 'あめ')}
      ${vbox(1, 8, 70, 40, 130, 'ざっし')}
      ${vbox(9, 280, 60, 52, 70, 'おさけ', 'うめしゅ')}${vbox(10, 280, 136, 52, 64, 'アイス')}
      <rect x="168" y="212" width="96" height="26" rx="5" fill="#3f8f7e"/><text x="216" y="229.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" ${FONT}>レジ</text>
      <path d="M10 242 L52 242" stroke="#3f8f7e" stroke-width="5"/><text x="58" y="246" font-size="10.5" fill="#3f8f7e" font-weight="700" ${FONT}>入口</text>
      <path d="M28 232 L28 212 M23 218 L28 211 L33 218" stroke="#e0a020" stroke-width="2" fill="none"/>
    </svg></div><div class="cap">売り場図。棚番号は入口から順。★は木曜の夜の品物があった棚</div>`;
  },
  guest: () => `<div class="pp guest"><svg viewBox="0 0 200 210" width="100%" style="display:block">
      <rect width="200" height="210" fill="#1d2848"/><circle cx="160" cy="40" r="60" fill="#2a3a66" opacity=".6"/>
      ${[[20, 30], [40, 80], [170, 120], [150, 20], [30, 150], [185, 70], [12, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".8"/>`).join('')}
      ${grandpa({ snow: true })}
      <rect y="196" width="200" height="14" fill="#efe6d2"/></svg></div><div class="cap">午前二時のお客さん</div>`,
  counter: () => `<div class="pp ctr"><svg viewBox="0 0 300 290" width="100%" style="display:block">
      <rect x="0" y="0" width="300" height="290" rx="8" fill="#efe6d2"/>
      <rect x="0" y="0" width="300" height="22" rx="8" fill="#d8cbab"/><text x="150" y="15.5" text-anchor="middle" font-size="10.5" fill="#6b5a3a" ${FONT}>▲ お客さまの側</text>
      <rect x="0" y="268" width="300" height="22" rx="8" fill="#2f7a6c"/><text x="150" y="283" text-anchor="middle" font-size="10.5" fill="#fff" ${FONT}>▼ レジの側（わたしたち）</text>
      ${items([['mikan', 96, 56, 'みかん'], ['jam', 204, 56, 'ジャムパン'], ['temaki', 96, 138, 'てまきずし'], ['soup', 204, 138, 'コーンスープ'], ['natto', 96, 218, 'なっとう'], ['socks', 204, 218, 'くつした']])}
    </svg></div><div class="cap">今夜、カウンターに並べられた品物（縦に三つ、二列）</div>`,
  counter2: () => `<div class="pp ctr2"><svg viewBox="0 0 320 120" width="100%" style="display:block">
      <rect width="320" height="120" rx="8" fill="#efe6d2"/>
      ${items([['manju', 39, 46, 'まんじゅう'], ['sand', 116, 46, 'たまごサンド'], ['kuri', 192, 46, 'くりパン'], ['rooibos', 273, 46, 'ルイボスティー']])}
    </svg></div><div class="cap">一週間後の午前二時</div>`,
  bench: api => `<div class="pp benchp"><svg viewBox="0 0 320 190" width="100%" style="display:block">
      <rect width="320" height="190" fill="#0f1a38"/>
      <path d="M190 20 L214 20 L290 170 L120 170Z" fill="#fff1c2" opacity=".2"/>
      <rect x="198" y="8" width="5" height="170" fill="#1c2240"/><rect x="186" y="16" width="26" height="7" rx="3" fill="#fff0bf"/>
      <rect y="160" width="320" height="30" fill="#dfe6f0"/>
      <g transform="translate(118 46) scale(.6)">${grandpa({ mask: !api.flags.maskOff, snow: true })}</g>
      <g transform="translate(96 140)"><rect width="128" height="22" rx="3" fill="#6b4630"/><text x="64" y="16" text-anchor="middle" font-size="13" fill="#d9b88a" opacity=".6" ${MIN}>ひなたや</text><rect y="-3" width="128" height="4" rx="2" fill="#fff" opacity=".85"/>
        <rect x="-4" y="24" width="136" height="8" rx="2" fill="#7a5238"/><rect x="8" y="32" width="7" height="16" fill="#3b2a20"/><rect x="113" y="32" width="7" height="16" fill="#3b2a20"/></g>
      ${[[20, 30], [60, 90], [280, 60], [250, 120], [30, 130], [140, 20], [300, 20], [100, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff" opacity=".85"/>`).join('')}
    </svg></div><div class="cap">店の前の、古いベンチ</div>`,
  gift: () => `<div class="pp giftp"><svg viewBox="0 0 300 150" width="100%" style="display:block">
      <rect width="300" height="150" fill="#16213f"/><rect y="104" width="300" height="46" fill="#6b4630"/><rect y="100" width="300" height="6" fill="#fff" opacity=".85"/>
      <g transform="translate(70 84)">
        <path d="M-40 18 L-40 -24 Q-40 -40 -26 -40 Q-14 -40 -14 -26 L-14 -34 Q-14 -46 -2 -46 Q10 -46 10 -34 L10 -20 L20 -26 Q30 -30 32 -20 L14 4 L14 18Z" fill="#c9443a"/>
        <path d="M-40 6 L14 6" stroke="#fff" stroke-width="4"/><path d="M-40 12 L14 12" stroke="#f2c14e" stroke-width="3"/>
        <path d="M-34 -30 L-30 -20 M-24 -32 L-22 -22 M-8 -36 L-6 -26 M2 -36 L2 -26" stroke="#a83228" stroke-width="2"/>
        <path d="M30 18 L30 -20 Q30 -34 42 -34 Q54 -34 54 -22 L54 -30 Q54 -42 66 -42 Q78 -42 78 -30 L78 18Z" fill="#d9574a"/>
        <path d="M30 6 L78 6" stroke="#fff" stroke-width="4"/><path d="M30 12 L78 12" stroke="#f2c14e" stroke-width="3"/>
      </g>
      <g transform="translate(212 54)">
        <rect x="-18" y="0" width="36" height="52" rx="8" fill="#f2e2a6" opacity=".9"/><rect x="-7" y="-14" width="14" height="16" rx="3" fill="#e6d8a8"/><rect x="-8" y="-20" width="16" height="7" rx="2" fill="#c9a23a"/>
        <rect x="-14" y="16" width="28" height="22" rx="2" fill="#fffaf0"/><text x="0" y="31" text-anchor="middle" font-size="11" fill="#7a3328" ${MIN} font-weight="700">梅酒</text>
        <circle cx="-6" cy="44" r="4" fill="#d9b53a" opacity=".8"/><circle cx="5" cy="46" r="3.4" fill="#d9b53a" opacity=".8"/>
      </g>
      ${[[20, 20], [140, 30], [280, 40], [250, 14], [110, 70], [180, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".8"/>`).join('')}
    </svg></div><div class="cap">水曜の手袋と、木曜の梅酒</div>`,
};

const CSS = `:root{--accent:#2f7a6c;--gold:#ffd98a;--panel:rgba(12,18,38,.88);--line:rgba(255,217,138,.42)}
.btn.primary{border-color:#7fc4b4}
.overlay{background:radial-gradient(ellipse at center, rgba(22,40,60,.84), rgba(4,8,18,.97))}
#panel{background:rgba(16,24,44,.94)}
.pp{background:#fffdf6;color:#3a2c22;border-radius:10px;padding:8px;font-family:"Zen Maru Gothic",sans-serif}
.rc{width:min(70vw,236px);margin:0 auto 10px;background:#fdfcf7;color:#2b2b2b;font:500 12.5px/1.5 "Zen Maru Gothic",sans-serif;padding:12px 14px 10px;position:relative;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.rc::after{content:"";position:absolute;left:0;right:0;bottom:-8px;height:8px;background:radial-gradient(circle at 6px 0,#fdfcf7 6px,transparent 6.5px) repeat-x;background-size:12px 8px}
.rc .hd{display:flex;align-items:center;justify-content:center;gap:5px;font-weight:700;font-size:14px;letter-spacing:.12em}
.rc .sh{text-align:center;font-size:11px;color:#555;letter-spacing:.2em}
.rc .dt{display:flex;justify-content:space-between;font-size:12px;margin-top:4px;font-weight:700}
.rc .dt.sm{font-weight:500;font-size:11px;color:#555;margin-top:0}
.rc hr{border:none;border-top:1px dashed #9a9a9a;margin:5px 0}
.rc .row{display:flex;justify-content:space-between;gap:8px}
.rc .qty{padding-left:1.2em;font-size:11px;color:#555;line-height:1.3;margin-bottom:2px}
.rc .tot{font-weight:700;font-size:14px}
.rc .ft{text-align:center;font-size:10px;color:#777;margin-top:4px}
.stk{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;width:min(80vw,340px);margin:4px auto 6px}
.slip{background:#fdfcf7;color:#333;padding:6px 3px 10px;text-align:center;transform:rotate(var(--r));box-shadow:0 4px 10px rgba(0,0,0,.35)}
.slip .lg{font-size:clamp(7px,2vw,9px);font-weight:700;letter-spacing:.02em;white-space:nowrap;overflow:hidden}
.slip .dy{font-size:clamp(9px,2.6vw,11px);margin-top:2px}
.slip .tm{font-size:clamp(15px,4.4vw,19px);font-weight:700;letter-spacing:.02em;line-height:1.2}
.slip .ln{height:3px;background:#ddd;margin:4px 6px 0}.slip .ln.s{margin-right:20px}
.slip .w{font-family:"Shippori Mincho",serif;font-weight:700;color:#c0392b;font-size:clamp(10px,3vw,13px);margin-top:6px;min-height:1.3em;white-space:nowrap}
.chart{width:min(82vw,380px);background:#f2e4c4;color:#3a2a1a;border-radius:6px;padding:8px 8px 6px;position:relative;box-shadow:inset 0 0 24px rgba(150,110,50,.35)}
.ctop{display:flex;align-items:center;justify-content:center;gap:8px}
.ctop .ttl{font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(14px,4vw,17px);letter-spacing:.12em}
.stamp{border:2px solid #b0412e;color:#b0412e;border-radius:4px;font-family:"Shippori Mincho",serif;font-weight:700;font-size:11px;padding:0 4px;transform:rotate(-6deg)}
.csub{text-align:center;font-size:10.5px;color:#7a5a38;margin:2px 0 5px}
.cg{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;direction:rtl}
.ck{direction:ltr;background:#fffaf0;border-radius:3px;text-align:center;padding:1px 0}
.ck.nil{background:transparent}
.ck b{display:block;font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(13px,3.7vw,17px);line-height:1.25}
.ck i{display:block;font-style:normal;font-size:clamp(7.5px,2.1vw,9.5px);color:#b0412e;min-height:1.15em;line-height:1.15em;font-weight:700}
.crayon{display:flex;align-items:center;gap:2px;margin:3px 0 -2px 2px;transform:rotate(-4deg);color:#e0603a;font-weight:700;font-size:13px;text-shadow:0 0 1px #e0603a}
.nb{width:min(82vw,360px);background:repeating-linear-gradient(#fffef8 0 25px,#cfe0f0 25px 26px);color:#2b3a4a;border-radius:4px;padding:6px 12px 8px 26px;position:relative;font-size:12.5px;line-height:26px;border-left:3px solid #e8a0a0}
.nbh{font-family:"Shippori Mincho",serif;font-weight:700;color:#3f5f7a;letter-spacing:.2em}
.nb p{margin:0}.nb b{color:#3f8f7e;margin-right:4px}.nb u{text-decoration-color:#d9533f;text-decoration-thickness:2px}
.nb .sg{display:inline-block;margin-left:6px;color:#6a7a8a;font-size:11px}
.mapw{width:min(82vw,360px);padding:4px}
.guest{width:min(54vw,210px);padding:4px;background:#1d2848}
.ctr{width:min(76vw,300px);padding:4px}
.ctr2{width:min(82vw,340px);padding:4px}
.benchp{width:min(80vw,330px);padding:4px;background:#0f1a38}
.giftp{width:min(78vw,310px);padding:4px;background:#16213f}
.note .pv .pp,.note .pv .rc,.note .pv .chart,.note .pv .nb{max-width:100%}
@media (max-width:640px){#panel{padding:10px 10px 8px}.rc{font-size:11.5px;padding:10px 12px 8px}}
@media (max-height:560px){.rc{font-size:11px;line-height:1.35}.chart .ck b{font-size:13px}}`;

/* クロックと場面の切り替え */
function setClock(api) {
  const [h, m] = (api.flags.clock || '1:30').split(':').map(Number);
  const hh = api.$('kbHourH'), mm = api.$('kbMinH');
  if (hh) hh.setAttribute('transform', `rotate(${(h % 12 + m / 60) * 30} 1000 118)`);
  if (mm) mm.setAttribute('transform', `rotate(${m * 6} 1000 118)`);
}
function setScene(api) {
  const out = !!api.flags.outside;
  const a = api.$('kbIn'), b = api.$('kbOut');
  if (a) a.style.display = out ? 'none' : '';
  if (b) b.style.display = out ? '' : 'none';
  const gp = api.$('kbGp');
  if (gp) gp.innerHTML = grandpa({ snow: true, mask: !api.flags.maskOff });
  setClock(api);
}

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'konbini',
  title: '午前二時のコンビニ',
  titleHTML: '午前二時の<br>コンビニ',
  label: '謎解きノベル',
  minutes: '約15〜20分',
  hashtag: '午前二時のコンビニ',
  clearTitle: '午前二時の、おかえり。',
  cardTitle: ['午前二時の', 'コンビニ'],
  cardTop: '#13254a', cardBottom: '#060b1c',
  workPage: '../../works/konbini.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'night',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: '午前二時のお客さん', p: '一か月ほど前から、毎晩午前二時ちょうどに来る、ご年配の男性。ニット帽にマスク、紺のマフラー。\n一度も声を聞いたことがない。会計のあとは小さくおじぎをして、レシートは受け取らない。', pv: 'guest' },
    { if: f => f.intro, t: '四枚のレシート', p: 'ここ四日間の、あのお客さんのレシート。ナギさんが取っておいた。', pv: 'stack' },
    { if: f => f.intro && !f.q1, t: '月曜のレシート', p: 'あの人は品物をカウンターにひとつずつ並べ、ナギさんはその順にレジを通した。', pv: 'r1' },
    { if: f => f.q1, t: '月曜のレシート', p: '解けた：「おめでとう」（品物の頭文字）', pv: 'r1' },
    { if: f => f.sawChart, t: 'バックルームの額', p: '昔この店だった酒屋「ひなたや」のころからある表。ひらがなに値段がついている（書いてあるのは一部だけ）。すみにクレヨンで「ゆき 6さい」。', pv: 'chart' },
    { if: f => f.q1 && !f.q2, t: '火曜のレシート', p: 'この夜は、同じものをいくつも買っていた。', pv: 'r2' },
    { if: f => f.q2, t: '火曜のレシート', p: '解けた：「はたちか」（個数の数だけ数えた文字）', pv: 'r2' },
    { if: f => f.q2 && !f.q3, t: '水曜のレシート', p: '頭文字でも個数でもなさそう。値段がきれいにそろっている。', pv: 'r3' },
    { if: f => f.q3, t: '水曜のレシート', p: '解けた：「ほほえみ」（値段を額の表で文字に）', pv: 'r3' },
    { if: f => f.q3 && !f.q4, t: '木曜のレシート', p: 'この夜だけ、かごを使った。ナギさんは、かごから出したばらばらの順でレジを通した。\nあの人はいつも、入口から店をぐるっと一周してからレジに来る。', pv: 'r4' },
    { if: f => f.seen4 && !f.q4, t: '売り場図', p: '棚番号は入口から順についている。★は木曜の品物があった棚。', pv: 'map' },
    { if: f => f.q4, t: '木曜のレシート', p: '解けた：「ありがとう」（棚番号の順＝あの人が歩いた順）', pv: 'r4' },
    { if: f => f.tNote, t: '連絡ノート', pv: 'notebook' },
    { if: f => f.seen5 && !f.q5, t: '今夜のカウンター', p: 'あの人は品物を、縦に三つずつ、二列に並べた。そして会計をせずに出ていった。', pv: 'counter' },
    { if: f => f.q5, t: '今夜のカウンター', p: '解けた：「じこく みてな」（縦書きで、右の列から読む）', pv: 'counter' },
    { if: f => f.q6, t: 'さいごの言葉', p: '解けた：「おかえり」\nレシートの時刻の数字が、それぞれの言葉の何文字めかを指していた。' },
  ],
  setup(api) { setScene(api); },
  onReset(api) { setScene(api); },
  onContinue(api) { setScene(api); },
  drawCard(x) {
    // 右側に、雪の夜のレシート
    x.save();
    x.translate(950, 320); x.rotate(-.06);
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-128, -232, 268, 470);
    x.fillStyle = '#fdfcf7'; x.fillRect(-138, -244, 268, 470);
    x.beginPath(); for (let i = 0; i <= 22; i++) x.arc(-138 + 6 + i * 12, 226, 6, 0, Math.PI); x.fill();
    x.fillStyle = '#ffd36b'; x.beginPath(); x.arc(-72, -200, 13, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#2b2b2b'; x.font = '700 26px "Zen Maru Gothic", sans-serif'; x.fillText('トモシビマート', -50, -190);
    x.font = '700 64px "Zen Maru Gothic", sans-serif'; x.textAlign = 'center'; x.fillText('02:00', -4, -100);
    x.fillStyle = '#bbb'; [[-40], [0], [40], [80]].forEach(([y], i) => { x.fillRect(-110, y - 10, 140 - i * 14, 9); x.fillRect(50, y - 10, 50, 9); });
    x.strokeStyle = '#999'; x.setLineDash([6, 5]); x.lineWidth = 2; x.beginPath(); x.moveTo(-118, 112); x.lineTo(110, 112); x.stroke(); x.setLineDash([]);
    x.fillStyle = '#c0392b'; x.font = '700 30px "Shippori Mincho", serif'; x.fillText('？', -4, 172);
    x.restore();
    x.fillStyle = 'rgba(255,255,255,.75)';
    [[790, 90, 4], [1110, 70, 5], [1150, 200, 3], [800, 520, 4], [1120, 560, 5], [760, 300, 3], [1160, 420, 4], [880, 40, 3]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const WRONG = ['うーん、ちがうみたい。\nもう一度、よく見てみよう。', 'それじゃ、意味が通らないかな……。\n困ったら「ヒント」を押してね。'];
    const CHIME = () => Audio.seq([79, 76, 72, 76, 79, 84], .16, 'box');
    const clock = t => fx(() => { flags.clock = t; setClock(api); });
    // 表記ゆれ（漢字→かな）をそろえてから norm
    const kana = a => norm(String(a).normalize('NFKC').replace(/\s/g, '')
      .replace(/御目出度|お目出度/g, 'おめでと').replace(/目出度/g, 'めでと').replace(/目出/g, 'めで')
      .replace(/二十歳|二十才|20歳|20才|20さい|にじゅっさい|にじゅうさい/g, 'はたち')
      .replace(/(微笑|頬笑|ほほ笑|ホホ笑)み?/g, 'ほほえみ')
      .replace(/有り?難う?/g, 'ありがとう')
      .replace(/時刻/g, 'じこく').replace(/[見観視]/g, 'み')
      .replace(/御帰|お帰|お還|おか帰/g, 'おかえ'));
    // 答えの言葉そのもの（前後に余計な語がつくと不正解。「〜です」「答えは〜」だけは許す）
    const ROMA = { おめでと: /^omedeto[uo]?(gozaimasu)?$/, はたちか: /^hatachika$/, ほほえみ: /^hohoemi$/, ありがと: /^arigato[uo]?(gozaimasu)?$/, じこく: /^jikoku(wo|o)?mite(na|ne)?$/, おかえり: /^okaeri(nasai)?$/ };
    const exact = (a, re, roma) => {
      const n = kana(a).replace(/^(こたえは|こたえ|答えは|答え)/, '').replace(/(です|だ)$/, '');
      return re.test(n) || (!!roma && ROMA[roma].test(n));
    };

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('night'); flags.clock = '1:30'; flags.outside = false; setScene(api); api.showChara(false); }),
        N('午前一時半。国道ぞいのコンビニ「トモシビマート 三ツ辻店」。\n外では、今年はじめての雪がちらついている。'),
        N('夜勤をはじめて、今日で三日め。\n品出しを終えて、わたしはレジにもどった。'),
        fx(() => api.showChara()),
        S('smile', 'おつかれさま、新人さん。\n品出し、もうすっかり慣れたね。'),
        N('夜勤の先輩、澄川ナギさん。\n大学二年生で、この店では一年先輩だ。'),
        S('think', 'ねえ。ちょっと変なこと聞くけど……\n新人さんって、謎解きとか、得意だったりする？'),
        S('normal', '毎晩、午前二時ちょうどに来るお客さんがいるの。\n帽子にマスク、マフラーのおじいさん。'),
        fx(() => showPanel('guest')),
        S('normal', '一か月くらい前から、毎晩。\nでもね、一度も声を聞いたことがないんだ。'),
        S('normal', '会計がすむと、小さくおじぎして帰るの。\nレシートは、いつも受け取らない。'),
        fx(() => hidePanel()),
        S('worry', 'ここ四日くらい、その人の買い方が、なんだか変で。\n捨てられなくて、レシートを取っておいたの。'),
        fx(() => { showPanel('stack'); flags.intro = true; }),
        N('ナギさんはレジの下から、四枚のレシートを出して並べた。\n月曜、火曜、水曜、木曜。'),
        S('think', 'おにぎりに、メロンパン、電池にお豆腐……。\n真夜中の買い物にしては、ばらばらでしょ？'),
        S('normal', 'あの人、なにかを伝えようとしてる気がするの。\n……わたしの、気のせいかもしれないけど。'),
        S('smile', '二時まで、あと三十分。\nそれまで、いっしょに考えてくれない？'),
        S('normal', 'わかったことは「📖 手がかり」にメモしていくね。\nレシートは、いつでも見返せるよ。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Audio.play(flags.q4 ? 'mystery' : 'night'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '🧾 月曜のレシートを見る', to: 'r1', if: f => !f.q1 },
          { label: '🧾 火曜のレシートを見る', to: 'r2', if: f => f.q1 && !f.q2 },
          { label: '🧾 水曜のレシートを見る', to: 'r3', if: f => f.q2 && !f.q3 },
          { label: '🧾 木曜のレシートを見る', to: 'r4', if: f => f.q3 && !f.q4 },
          { label: '🥫 カウンターの品物を見る', to: 'c5', if: f => f.q4 && !f.q5 },
          { label: '🧾 四枚のレシートを並べる', to: 's6', if: f => f.q5 && !f.q6 },
          { label: '🖼 バックルームの額を見る', to: 'chartV', if: f => f.sawChart },
          { label: '📓 連絡ノートを読む', to: 'note', if: f => !f.tNote },
          { label: '💬 ナギさんと話す', to: 'talk1', if: f => !f.t1 && !f.q4 },
          { label: '💬 ナギさんと話す', to: 'talk2', if: f => f.t1 && f.q2 && !f.t2 && !f.q4 },
        ]},
      ],

      /* ---- 寄り道 ---- */
      talk1: [
        S('normal', 'わたし？ 大学は、となり町。\nこの町は……母が生まれた町なんだ。'),
        S('think', '母は、もうずっと、この町に帰ってないけどね。\nだから、ちょっと見てみたかったの。'),
        S('smile', '……なんて、関係ない話だったね。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        S('normal', 'あの人ね、来るとまず、外のベンチを見るの。\n窓の向こうの、古い木のベンチ。'),
        S('think', '前の酒屋さんのころからあるんだって。\n背もたれに、うすく「ひなたや」って字が残ってる。'),
        S('normal', 'それから、店の中をゆっくり一周して、\n最後に、わたしのレジに来るの。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],
      note: [
        fx(() => { showPanel('notebook'); flags.tNote = true; }),
        N('レジ横の、店長と夜勤の連絡ノート。'),
        S('normal', '店長の三好さんは、前のお店で働いてた人なの。\nお店を引きついで、コンビニにしたんだって。'),
        S('think', '「とくべつな夜」……？\n店長、なに書いてるんだろ。'),
        jump('hub'),
      ],
      chartV: [
        fx(() => showPanel('chart')),
        S('normal', '「ひなたや」のころからある、あいうえおの表。\nひらがなに、ひとつずつ値段がついてるの。'),
        S('think', '値段が書いてあるのは、いちばん上の段と、\nいちばん右の列だけ。あとは空っぽ。'),
        jump('hub'),
      ],

      /* ---- 謎1：月曜（頭文字） ---- */
      r1: [when(f => f.seen1, 'r1Again', 'r1First')],
      r1First: [
        fx(() => { showPanel('r1'); flags.seen1 = true; }),
        S('normal', '月曜の夜。あの人、品物をカウンターに\nひとつずつ、横一列に並べたの。'),
        S('think', 'わたしは、並んだ順にレジを通した。\nだから、レシートの順番が、並べた順番。'),
        S('think', 'おにぎり、メロンパン、電池、お豆腐、うどん。\n……真夜中に、この組み合わせ？'),
        jump('q1'),
      ],
      r1Again: [fx(() => showPanel('r1')), S('think', '月曜のレシート。並べた順のままだよ。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: '月曜のレシートが伝えていることは？',
          check: a => exact(a, /^(お?誕生日|お?たんじょうび)?おめでと(う|うございます)?$/, 'おめでと'),
          near: a => {
            const n = kana(a);
            if (n.includes('おめでと')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (n.includes('うとでめお')) return ['think', '逆から読んでるかも。\n上から順に、だね。'];
            if (/^おめで/.test(n)) return ['smile', 'いい感じ！\n最後の品物まで、読んでみて。'];
            if (/^(おめ|お)$/.test(n)) return ['think', 'その調子！\nほかの品物も、同じように読んでみて。'];
            return null;
          },
          hints: [
            '品物の名前を、上から順に見てみて。\n真夜中に、どうしてこの五つなんだろう？',
            '品物の名前の「最初の一文字」だけを、\n上から順につなげて読んでみよう。',
            'お・め・で・と・う……。\nおにぎり、メロンパン、でんち、とうふ、うどん！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q1 = true; }),
        S('surprise', '「おめでとう」……！', 'bounce'),
        S('think', 'これ……「お買い物暗号」だ。'),
        S('normal', 'うちの母がね、よくやるの。口では言いにくいとき、\n買ってきたものを並べて、頭文字で伝えるの。'),
        S('smile', 'けんかした次の日は、ごぼう、めんつゆ、ねぎ。\n「ごめんね」って。……ずるいでしょ。'),
        S('think', '母が子どものころから、家でやってた遊びなんだって。\n……でも、知らないおじいさんが、なんで？'),
        N('ナギさんは少しのあいだ、レシートを見つめていた。'),
        S('normal', '……あ。暗号っぽいものなら、\nこの店には、もうひとつあるの。'),
        fx(() => { showPanel('chart'); flags.sawChart = true; }),
        S('normal', 'バックルームの壁の額。この店、昔は\n「ひなたや」っていう酒屋さんだったんだって。'),
        S('think', 'ひらがなに、値段がついてるの。\n子どもに字を教えるための表、かな。'),
        S('smile', 'すみっこに、クレヨンで「ゆき 6さい」。\n……かわいいよね。'),
        N('ナギさんの指が、その字を一度だけ、そっとなでた。'),
        jump('hub'),
      ],

      /* ---- 謎2：火曜（個数） ---- */
      r2: [when(f => f.seen2, 'r2Again', 'r2First')],
      r2First: [
        fx(() => { showPanel('r2'); flags.seen2 = true; }),
        S('normal', '火曜の夜。この日は、同じものを\nいくつもまとめて買ってたの。'),
        S('think', '頭文字は……お、ゆ、ち、と。\nこのままじゃ、読めないね。'),
        jump('q2'),
      ],
      r2Again: [fx(() => showPanel('r2')), S('think', '火曜のレシート。同じものを、いくつも。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '火曜のレシートが伝えていることは？',
          check: a => exact(a, /^はたちか[あぁ]?$/, 'はたちか'),
          near: a => {
            const n = kana(a);
            if (n.includes('はたちか')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (n.includes('おゆちと')) return ['think', 'それは頭文字だね。\n今度は、別の決まりがあるみたい。'];
            if (n === 'はたち' || n === 'はたちの') return ['think', '「はたち」……二十歳？ いい感じ！\nでも品物は四つ。最後のひとつも読んでみて。'];
            if (/^はた/.test(n)) return ['smile', 'その読み方で合ってると思う！\n最後まで、ていねいに数えてみて。'];
            return null;
          },
          hints: [
            'このレシートだけ、品物の下に\n「2コ」「3コ」って、個数が書いてあるね。',
            '個数の数だけ、名前の文字を数えてみて。\n「おはぎ」が2コなら、2文字めは……？',
            'お「は」ぎ、ゆで「た」まご、「ち」くわ、\nとりの「か」らあげ。……「はたちか」！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q2 = true; flags.clock = '1:45'; setClock(api); }),
        S('surprise', '「はたちか」……二十歳、か。'),
        S('think', '「おめでとう」と「はたちか」。\nだれかの、二十歳のお祝い……？'),
        N('ナギさんは、なにか言いかけて、口をとじた。'),
        S('normal', '……つぎは、水曜のレシート。'),
        jump('hub'),
      ],

      /* ---- 謎3：水曜（値段と額の表） ---- */
      r3: [when(f => f.seen3, 'r3Again', 'r3First')],
      r3First: [
        fx(() => { showPanel('r3'); flags.seen3 = true; }),
        S('normal', '水曜の夜。お弁当がふたつと、\nココアと、毛糸の手袋。'),
        S('think', '頭文字は「ま・ち・ほ・て」。個数もぜんぶ1コ。\nでも、値段が妙にそろってるんだよね。'),
        S('think', '650円、650円、140円、720円……。\nこういう数字、どこかで見たような。'),
        jump('q3'),
      ],
      r3Again: [fx(() => showPanel('r3')), S('think', '650円、650円、140円、720円……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '水曜のレシートが伝えていることは？',
          check: a => exact(a, /^ほほえみ$/, 'ほほえみ'),
          near: a => {
            const n = kana(a);
            if (n.includes('ほほえみ')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (n.includes('まちほて')) return ['think', '頭文字じゃ、読めないね。\n値段のほうを見てみよう。'];
            if (/^ほほえ/.test(n) || n === 'ほほ') return ['smile', 'いい感じ！\n最後の720円も、同じように。'];
            if (/^(はは|ほは|はほ)/.test(n)) return ['think', '行は合ってる！\n十の位で、段を数えなおしてみて。'];
            return null;
          },
          hints: [
            '値段の数字に、意味があるのかも。\n値段のついた表……バックルームの額、覚えてる？',
            '額の表では、あ＝110、い＝120、か＝210。\n百の位が「行」、十の位が「段」になってる！',
            '650は「は行」の5段め、140は「あ行」の4段め、\n720は「ま行」の2段め……ほ・ほ・え・み！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q3 = true; }),
        S('surprise', '「ほほえみ」……。'),
        S('think', 'おめでとう。はたちか。ほほえみ……。\nなんだか、手紙みたい。'),
        S('normal', '残りは、木曜のレシートだけ。'),
        jump('hub'),
      ],

      /* ---- 謎4：木曜（棚番号） ---- */
      r4: [when(f => f.seen4, 'r4Again', 'r4First')],
      r4First: [
        fx(() => showPanel('r4')),
        S('normal', '木曜の夜。この日だけ、あの人、かごを使ったの。'),
        S('worry', 'わたし、かごから適当に取り出して、\nばらばらの順にレジを通しちゃった。'),
        S('think', 'だから頭文字は、う・り・と・あ・が。\n……このままじゃ、読めないね。'),
        S('normal', 'あの人、いつも入口から、\nお店の中をぐるっと一周してからレジに来るの。'),
        fx(() => { showPanel('map'); flags.seen4 = true; }),
        S('normal', 'これ、バックルームの売り場図。\nあの夜の品物があった棚に、★をつけてみた。'),
        jump('q4'),
      ],
      r4Again: [fx(() => showPanel('map')), S('think', 'あの人が、かごに入れた順番は……。'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '木曜のレシートが伝えていることは？',
          check: a => exact(a, /^ありがと(う|うございます)?$/, 'ありがと'),
          near: a => {
            const n = kana(a);
            if (n.includes('ありがと')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (n.includes('うりとあが')) return ['think', 'それは、わたしがレジを通した順。\nあの人が品物を取った順は、どうだろう？'];
            if (/^ありが/.test(n)) return ['smile', 'いい感じ！\n最後の棚まで、たどってみて。'];
            if (n.includes('うとがりあ')) return ['think', '逆から読んでるかも。\n入口から、順番に歩いてみて。'];
            return null;
          },
          hints: [
            'あの人がお店を歩いて、品物をかごに入れた順。\nそれが、本当の並び順なのかも。',
            '売り場図の棚番号は、入口から順についてる。\n★の棚を、番号の小さい順にたどってみて。',
            '3番のあめ、5番のりんごパン、7番のガトーショコラ、\n8番のとうにゅう、9番のうめしゅ……！',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q4 = true; }),
        S('surprise', '「ありがとう」……。'),
        S('think', 'おめでとう。はたちか。\nほほえみ、ありがとう。'),
        N('二十歳のお祝いと、だれかの笑顔へのお礼。'),
        S('sad', '……新人さん。\nわたしね、今日が誕生日なの。'),
        S('worry', '日付が変わったから、もう今日。十二月六日。\nわたし、今日で二十歳になったの。'),
        S('worry', 'でも……なんで？ あの人、わたしの誕生日を、\nどうして知ってるの……？'),
        fx(() => { flags.clock = '2:00'; setClock(api); Audio.play(null); CHIME(); }),
        N('そのとき、自動ドアが開いた。'),
        N('壁の時計の針は、午前二時ちょうど。'),
        jump('arrive'),
      ],
      arrive: [
        fx(() => { Audio.play('mystery'); showPanel('guest'); }),
        N('ニット帽に、マスク。古い紺のマフラー。\n肩に、雪がうっすら積もっている。'),
        S('surprise', '……い、いらっしゃいませ。'),
        N('おじいさんは、いつものように、\nゆっくりと店の中を一周した。'),
        N('そして、カウンターに品物をひとつずつ置いていく。\n縦に三つ。それを、二列。'),
        fx(() => { showPanel('counter'); flags.seen5 = true; }),
        N('並べ終えると、おじいさんは深く頭を下げた。\nそして、会計もせずに店を出ていった。'),
        S('surprise', 'あっ、お客さま！ お会計……！', 'shake'),
        N('自動ドアが閉まる。\n雪の向こうに、背中が消えていった。'),
        S('think', '今夜は、レシートがない……。\nこの並べ方そのものが、メッセージなんだ。'),
        jump('q5'),
      ],

      /* ---- 謎5：今夜（縦に並べた品物） ---- */
      c5: [fx(() => showPanel('counter')), S('think', '縦に三つ、二列。……どう読むんだろう。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: 'カウンターの品物が伝えていることは？',
          check: a => exact(a, /^じこく(を)?(みて(な|ね|ください)?|みろ|みよ)$/, 'じこく'),
          near: a => {
            const n = kana(a);
            if (/^みて.*じこく/.test(n)) return ['think', '読む順番が、逆かも。\n縦書きは、右の列から読むんだよね。'];
            if (n.includes('じこく') && n.includes('みて')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (n.includes('みじてこなく')) return ['think', '横に読むと、意味が通らないね。\nあの人、「縦に」三つずつ並べてた……。'];
            if (n.includes('じこく')) return ['smile', '「じこく」……時刻！\n左の列も、つづけて読んでみて。'];
            if (n.includes('みてな')) return ['smile', '「みてな」……見てな？\nなにを見ればいいんだろう。もう一列は？'];
            if (n.includes('なてみ') || n.includes('くこじ')) return ['think', '下から読んでるかも。\n縦書きは、上から下へ、だよね。'];
            return null;
          },
          hints: [
            'これも頭文字かな。でも、横に読むと\n「みじ・てこ・なく」……読めないね。',
            'あの人、縦に三つずつ並べてた。\n昔の手紙みたいに、縦書きで読むとしたら？',
            '縦書きは、右の列の上から。\nじ・こ・く、み・て・な……「時刻見てな」！',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q5 = true; flags.clock = '2:10'; setClock(api); }),
        S('surprise', '「じこく、みてな」……時刻？'),
        S('think', '時刻……そうか、レシート！\n四枚とも、二時ちょっとすぎの時刻が印字されてる。'),
        jump('s6'),
      ],

      /* ---- 謎6：四枚のレシート（ぜんぶを合わせる） ---- */
      s6: [
        fx(() => showPanel('stack')),
        S('normal', '四枚のレシートと、解いた四つの言葉。\n並べてみよう。'),
        jump('q6'),
      ],
      q6: [
        { t: 'input', id: 'q6', prompt: '四枚のレシートが、最後に伝えていることは？',
          check: a => exact(a, /^おかえり(なさい)?$/, 'おかえり'),
          near: a => {
            const n = kana(a);
            if (n.includes('おかえり')) return ['think', '答えは、ひとつの言葉だけで\n入れてみて。'];
            if (/^おはほあ|^おかえあ/.test(n)) return ['think', '最初の文字だけじゃ、ないみたい。\n時刻の数字を、使ってみて。'];
            if (/^(1432|0104010302|01040302|0201020402030202)/.test(api.digits(a))) return ['think', 'その数字で、言葉の中の文字を選ぶのかも。\nたとえば「4」なら……？'];
            if (/^おかえ/.test(n)) return ['smile', 'あと一枚！\n木曜の時刻は「02」だよ。'];
            if (/^おか/.test(n)) return ['smile', 'いい感じ！ その読み方で、\n水曜と木曜も読んでみて。'];
            return null;
          },
          hints: [
            '時刻は、ぜんぶ「2時0◯分」。ちがうのは\n最後の数字だけ。1、4、3、2……。',
            '数字は、言葉の何文字めかを指してるのかも。\n火曜は「4」。「はたちか」の4文字めは？',
            'おめでとうの1文字め、はたちかの4文字め、\nほほえみの3文字め、ありがとうの2文字め……！',
          ],
          wrong: WRONG, ok: 'q6ok' },
      ],
      q6ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q6 = true; Audio.play(null); }),
        S('surprise', 'お・か・え・り……。'),
        S('worry', '「おかえり」……？'),
        fx(() => hidePanel()),
        N('ナギさんの手から、レシートが一枚、すべり落ちた。'),
        S('sad', '……新人さん。わたし、ずっと\nだまってたことがあるの。'),
        S('sad', 'この店の前の「ひなたや」。\nあれは、わたしの母の実家なの。'),
        S('sad', '額のすみの「ゆき」は、母の名前。\n母は二十歳のとき、祖父と大げんかして町を出たの。'),
        S('worry', 'それきり、一度も帰ってない。\nわたしは、祖父の顔も知らない。'),
        S('think', 'となり町の大学を選んだのも、ここで働きはじめたのも、\n母の生まれた場所を、見てみたかったから。'),
        S('worry', 'だれにも言ってない。……なのに。'),
        N('おめでとう。はたちか。ほほえみ、ありがとう。\n――おかえり。'),
        N('連絡ノートの、店長の字を思い出す。\n「声が出せない方です。急かさず、ゆっくり」'),
        S('surprise', '……声が、出せない……。'),
        N('窓の外。雪の中の、古いベンチに、\n人影がひとつ、座っている。'),
        S('surprise', '新人さん、いっしょに来て！', 'bounce'),
        jump('bench'),
      ],

      /* ---- 結末 ---- */
      bench: [
        fx(() => { flags.outside = true; setScene(api); Audio.play('ending'); }),
        N('外は、しんと冷えていた。\n街灯の下の、古い木のベンチ。'),
        N('背もたれに、うすれた字が残っている。\n「ひなたや」。'),
        fx(() => showPanel('bench')),
        N('おじいさんは、そこに座っていた。\nひざの上に、小さなメモ帳をのせて。'),
        S('worry', '……あの。'),
        S('sad', '……おじいちゃん、ですか。'),
        fx(() => { flags.maskOff = true; setScene(api); showPanel('bench'); }),
        N('おじいさんは、ゆっくりとマスクを下ろした。\nそして一度だけ、深くうなずいた。'),
        N('マフラーのすきまに、のどの手術のあとが見えた。\nメモ帳に、ふるえる字が走る。'),
        T('メモ帳の字', '「声をなくして、やっと気づいた。\n言いたいことが、たくさんあった」'),
        T('メモ帳の字', '「ゆきが子どものころ、この店でよくやった遊びだ。\nおまえが気づかなければ、それでいいと思っていた」'),
        S('tearsmile', '……母から、教わりました。\nけんかした次の日は、いつもこの遊びで。'),
        N('おじいさんの肩が、小さくふるえた。'),
        T('メモ帳の字', '「三好から聞いた。ゆきの娘が、夜、ここで働いていると」'),
        T('メモ帳の字', '「毎晩、顔を見に来た。いつも笑って、\nいらっしゃいませと言ってくれた。うれしかった」'),
        fx(() => showPanel('gift')),
        N('おじいさんは、紙袋から何かを取り出した。\n水曜日の、毛糸の手袋。'),
        S('surprise', '……これ、わたしに？'),
        N('うなずく。それから、木曜日の梅酒の小びんを、\nそっと持ち上げてみせた。'),
        S('smile', '……かんぱい、したかったんですね。\n二十歳になった、わたしと。'),
        S('tearsmile', 'ごめんなさい。わたし、まだ勤務中なんです。'),
        S('smile', 'だから……お正月。母を連れてきます。\nそのとき、三人でかんぱいしませんか。'),
        N('おじいさんは、しばらく動かなかった。\nそれから、何度も、何度もうなずいた。'),
        fx(() => showPanel('bench')),
        S('tearsmile', 'ずっと、言えなかったんです。\nこの町に来てから、一度も。'),
        fx(() => Audio.seq([72, 76, 79, 84], .5, 'box')),
        S('tearsmile', '……ただいま、おじいちゃん。'),
        N('おじいさんの口が、ゆっくりと動いた。\n声は、出なかった。'),
        N('でも、わたしにも、ちゃんと聞こえた。\n――おかえり。'),
        N('雪が、ベンチの「ひなたや」の字に、\nやわらかく降りつもっていった。'),
        jump('epilogue'),
      ],
      epilogue: [
        fx(() => { hidePanel(); flags.outside = false; flags.clock = '2:00'; setScene(api); Audio.play('bright'); }),
        N('一週間後。午前二時。'),
        fx(CHIME),
        N('自動ドアが開いて、いつものお客さんが入ってきた。\nマスクは、もうしていなかった。'),
        S('smile', 'いらっしゃいませ。……じゃなかった。\nおかえり、おじいちゃん。'),
        N('おじいさんは目を細めて、カウンターに品物を並べた。\n今夜は、わたしの前に。'),
        fx(() => showPanel('counter2')),
        S('smile', '「ま・た・く・る」。\n……新人さんにも、だって。', 'bounce'),
        S('smile', 'お正月、母が帰ってくるの。二十年以上ぶりに。\nかんぱいは、それまでおあずけ。'),
        S('smile', 'ね、新人さん。この店にはね、\n言葉のいらない常連さんがいるんだよ。'),
        fx(() => hidePanel()),
        N('午前二時のコンビニに、\n「いらっしゃいませ」と「おかえり」が、まざって聞こえた。'),
        { t: 'clear' },
      ],
    };
  },
});
