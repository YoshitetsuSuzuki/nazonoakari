/* 灯台守の最後の日誌 — シナリオ */

/* ============ 道具 ============ */
function rngOf(seed) {
  let s = seed | 0;
  return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const f1 = n => +n.toFixed(1);
// 方位（度）と距離 → 海図の座標（灯台が中心）
const CX = 180, CY = 182;
const pol = (b, r) => [f1(CX + r * Math.sin(b * Math.PI / 180)), f1(CY - r * Math.cos(b * Math.PI / 180))];

/* ============ 鴎ヶ埼 点滅表（長い光の数＝行、短い光の数＝段） ============ */
const ROWS = ['アイウエオ', 'カキクケコ', 'サシスセソ', 'タチツテト', 'ナニヌネノ', 'ハヒフヘホ', 'マミムメモ', 'ヤ・ユ・ヨ', 'ラリルレロ', 'ワ・・・ヲ'];
function code(ch) {
  if (ch === 'ン') return [1, 0];
  if (ch === '゛') return [0, 1];
  for (let r = 0; r < ROWS.length; r++) { const c = ROWS[r].indexOf(ch); if (c >= 0 && ch !== '・') return [r + 1, c + 1]; }
  throw new Error('点滅表にない字: ' + ch);
}
// 長短のかたまりを SVG で（k は大きさ）
function fgSVG(L, S, k = 1, col = '#f3cf72') {
  let x = 1, s = '';
  for (let i = 0; i < L; i++) { s += `<rect x="${x}" y="3.5" width="18" height="7" rx="3.5"/>`; x += 23; }
  for (let i = 0; i < S; i++) { s += `<circle cx="${x + 3.6}" cy="7" r="3.6"/>`; x += 11; }
  const W = Math.max(8, x - (S ? 3.8 : 5) + 1);
  return `<svg class="fg" width="${f1(W * k)}" height="${f1(14 * k)}" viewBox="0 0 ${f1(W)} 14" fill="${col}">${s}</svg>`;
}
const chips = (word, { k = 1, col, label = false } = {}) => [...word].map(ch => {
  const [L, S] = code(ch);
  return `<span class="td-chip">${fgSVG(L, S, k, col)}${label ? `<i>${ch}</i>` : ''}</span>`;
}).join('');

/* ============ 謎の材料 ============ */
// 謎1 絵はがきの合言葉
const Q1WORD = 'ホシカケ゛';
// 謎2 自由研究：ふだんの灯（15秒ごとに3閃光）＋しゃっくり
const REG = [0, 15, 30, 45].flatMap(t => [t, t + 1, t + 2]).map(t => [t, .5]);
const MSG2 = [[4.0, 'ケ'], [21.0, '゛'], [24.0, 'ン'], [33.6, 'キ']].flatMap(([t0, ch]) => {
  const [L, S] = code(ch), out = []; let t = t0;
  for (let i = 0; i < L; i++) { out.push([t, 1.8]); t += 2.3; }
  for (let i = 0; i < S; i++) { out.push([t, .5]); t += 1.0; }
  return out;
});
const FLASH2 = [...REG, ...MSG2].sort((a, b) => a[0] - b[0]);
// 謎3 一月の日誌：○＝長い光 ●＝短い光 ◎＝区切り
const WX3 = (() => {
  const a = [];
  [...'ハタチ'].forEach(ch => { const [L, S] = code(ch); for (let i = 0; i < L; i++) a.push('○'); for (let i = 0; i < S; i++) a.push('●'); a.push('◎'); });
  while (a.length < 31) a.push('◎');
  return a;
})();
const DIARY3 = (() => {
  const rnd = rngOf(1209), dirs = ['北西', '北西', '西北西', '北北西', '北', '西', '北西'];
  return WX3.map((w, i) => [i + 1, w, dirs[Math.floor(rnd() * dirs.length)], 3 + Math.floor(rnd() * 5), 2 + Math.floor(rnd() * 3)]);
})();
// 謎4 海図
const PORT_B = 320, ISLE_B = 230, ROCK_B = 100, WRECK_B = 160;
// 謎5 第二十一冊・十月三日の夜（方位160の行＝星影丸の灯）
const STORM = (() => {
  const msg = [...'ムスメヲタノム'].map(code);
  const r = (t, b, f, w, note = '') => [t, b, '●', f, w, note];
  return [
    r('2052', PORT_B, 8, 4, '港ノ方ニ灯火'),
    r('2100', WRECK_B, ...msg[0], '沖ニ灯火 明滅ス'),
    r('2101', WRECK_B, ...msg[1]),
    r('2102', WRECK_B, ...msg[2]),
    r('2103', ISLE_B, 6, 3, 'ツバメ島沖ニ漁船灯'),
    r('2104', WRECK_B, ...msg[3]),
    r('2105', WRECK_B, ...msg[4]),
    r('2106', WRECK_B, ...msg[5]),
    r('2107', PORT_B, 9, 4, '巡視船 出港'),
    r('2108', WRECK_B, ...msg[6]),
    r('2110', WRECK_B, '―', '―', '沖ノ灯火 見エズ'),
  ];
})();

/* ============ 背景 ============ */
const STARS = (seed, n, x0, x1, y0, y1, op = .7) => {
  const rnd = rngOf(seed); let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${f1(x0 + rnd() * (x1 - x0))}" cy="${f1(y0 + rnd() * (y1 - y0))}" r="${f1(.8 + rnd() * 1.6)}" fill="#fff6e0" opacity="${f1(op * (.35 + rnd() * .65))}"/>`;
  return s;
};
// 灯台（中心x・地面y・高さh）。lit: 灯がともっているか
function LIGHTHOUSE(cx, gy, h, { lit = false, id = '' } = {}) {
  const wb = h * .3, wt = h * .2, ty = gy - h;
  const lw = wt * 1.05, lh = h * .1;
  return `<g ${id ? `id="${id}"` : ''}>
    <polygon points="${f1(cx - wb / 2)},${gy} ${f1(cx + wb / 2)},${gy} ${f1(cx + wt / 2)},${f1(ty)} ${f1(cx - wt / 2)},${f1(ty)}" fill="url(#tdTower)"/>
    <rect x="${f1(cx - wt * .09)}" y="${f1(ty + h * .3)}" width="${f1(wt * .18)}" height="${f1(h * .06)}" rx="${f1(wt * .09)}" fill="#3a3550" opacity=".7"/>
    <rect x="${f1(cx - wt * .1)}" y="${f1(ty + h * .58)}" width="${f1(wt * .2)}" height="${f1(h * .065)}" rx="${f1(wt * .1)}" fill="#3a3550" opacity=".7"/>
    <rect x="${f1(cx - wt * .72)}" y="${f1(ty - h * .02)}" width="${f1(wt * 1.44)}" height="${f1(h * .03)}" fill="#2a2636"/>
    <path d="M${f1(cx - wt * .72)} ${f1(ty - h * .02)} v${f1(-h * .045)} M${f1(cx + wt * .72)} ${f1(ty - h * .02)} v${f1(-h * .045)} M${f1(cx - wt * .72)} ${f1(ty - h * .062)} H${f1(cx + wt * .72)}" stroke="#2a2636" stroke-width="${f1(Math.max(1.5, h * .006))}" fill="none"/>
    <rect x="${f1(cx - lw / 2)}" y="${f1(ty - h * .02 - lh)}" width="${f1(lw)}" height="${f1(lh)}" fill="${lit ? '#fff1c4' : '#2c3550'}"/>
    ${lit ? '' : `<path d="M${f1(cx - lw / 2)} ${f1(ty - h * .02)} L${f1(cx - lw * .1)} ${f1(ty - h * .02 - lh)} M${f1(cx)} ${f1(ty - h * .02)} L${f1(cx + lw * .4)} ${f1(ty - h * .02 - lh)}" stroke="#56658a" stroke-width="${f1(Math.max(1, h * .004))}" opacity=".8"/>`}
    <path d="M${f1(cx - lw / 2)} ${f1(ty - h * .02 - lh)} v${f1(lh)} M${f1(cx)} ${f1(ty - h * .02 - lh)} v${f1(lh)} M${f1(cx + lw / 2)} ${f1(ty - h * .02 - lh)} v${f1(lh)}" stroke="#1d1a28" stroke-width="${f1(Math.max(1, h * .006))}"/>
    <path d="M${f1(cx - lw * .62)} ${f1(ty - h * .02 - lh)} Q${f1(cx)} ${f1(ty - h * .02 - lh * 2.1)} ${f1(cx + lw * .62)} ${f1(ty - h * .02 - lh)} Z" fill="#7a2f2c"/>
    <circle cx="${f1(cx)}" cy="${f1(ty - h * .02 - lh * 1.62)}" r="${f1(h * .012)}" fill="#7a2f2c"/>
    <path d="M${f1(cx)} ${f1(ty - h * .02 - lh * 1.62)} v${f1(-h * .05)}" stroke="#1d1a28" stroke-width="${f1(Math.max(1, h * .004))}"/>
  </g>`;
}
const GULL = (x, y, s, op = .8) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 0 q7 -8 14 0 q7 -8 14 0" stroke="#2b2238" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="${op}"/>`;

const BG = `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="tdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18203f"/><stop offset=".38" stop-color="#3b3a68"/><stop offset=".62" stop-color="#8b5f80"/><stop offset=".82" stop-color="#e3946c"/><stop offset="1" stop-color="#f7c88f"/></linearGradient>
    <linearGradient id="tdSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5878"/><stop offset=".12" stop-color="#2e3858"/><stop offset="1" stop-color="#111a2e"/></linearGradient>
    <linearGradient id="tdTower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9b3c6"/><stop offset=".38" stop-color="#f6efe6"/><stop offset=".7" stop-color="#d8cfd6"/><stop offset="1" stop-color="#8a83a0"/></linearGradient>
    <linearGradient id="tdCliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a4c"/><stop offset="1" stop-color="#17141f"/></linearGradient>
    <linearGradient id="tdGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5a52"/><stop offset="1" stop-color="#26302d"/></linearGradient>
    <radialGradient id="tdSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe0a8" stop-opacity=".9"/><stop offset=".3" stop-color="#ffb37a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a6a" stop-opacity="0"/></radialGradient>
    <radialGradient id="tdWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd58a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient>
    <radialGradient id="tdBeamG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe9a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="tdBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></linearGradient>
    <linearGradient id="tdBeamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff2c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></linearGradient>
    <linearGradient id="tdNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1e"/><stop offset=".6" stop-color="#16214a"/><stop offset="1" stop-color="#2a3666"/></linearGradient>
    <linearGradient id="tdNSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a52"/><stop offset="1" stop-color="#060b1a"/></linearGradient>
    <linearGradient id="tdWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2a20"/><stop offset="1" stop-color="#22160f"/></linearGradient>
    <linearGradient id="tdLens" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb0bf" stop-opacity=".25"/><stop offset=".45" stop-color="#e8fbff" stop-opacity=".55"/><stop offset=".6" stop-color="#bfe6ee" stop-opacity=".35"/><stop offset="1" stop-color="#5f8a9a" stop-opacity=".25"/></linearGradient>
    <linearGradient id="tdStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0f16"/><stop offset=".6" stop-color="#1e2631"/><stop offset="1" stop-color="#2a3440"/></linearGradient>
    <pattern id="tdRain" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M10 0 v22 M40 26 v20 M26 44 v14" stroke="#c9d6e0" stroke-width="1.6" opacity=".45"/></pattern>
    <radialGradient id="tdVig" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#05040a" stop-opacity="0"/><stop offset="1" stop-color="#05040a" stop-opacity=".7"/></radialGradient>
    <filter id="tdBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>

  <!-- ===== 岬の門（夕暮れ・基本の背景） ===== -->
  <rect width="1600" height="900" fill="url(#tdSky)"/>
  ${STARS(3, 40, 0, 1600, 0, 260, .55)}
  <circle cx="400" cy="600" r="300" fill="url(#tdSun)"/>
  <circle cx="400" cy="606" r="44" fill="#ffe3ae"/>
  <path d="M120 420 q140 -26 300 -4 q90 12 180 -2 q-160 30 -480 6z M820 360 q120 -20 240 -2 q-120 18 -240 2z M200 330 q90 -14 180 0 q-90 10 -180 0z" fill="#f2b08f" opacity=".42"/>
  ${GULL(600, 300, 1.2)}${GULL(660, 330, .8, .7)}${GULL(1250, 250, 1, .6)}
  <rect y="600" width="1600" height="300" fill="url(#tdSea)"/>
  <path d="M300 616 h200 M260 636 h280 M320 660 h160 M240 690 h320 M330 724 h140" stroke="#ffd59a" stroke-width="4" opacity=".5" stroke-linecap="round"/>
  <path d="M0 650 q60 -6 120 0 t120 0 M80 760 q60 -6 120 0 t120 0 M500 800 q60 -6 120 0" stroke="#8fa0c8" stroke-width="2" fill="none" opacity=".35"/>
  <!-- 岬 -->
  <path d="M560 900 L580 720 Q600 650 690 632 L1600 600 L1600 900Z" fill="url(#tdCliff)"/>
  <path d="M600 680 Q660 640 760 628 L1600 596 L1600 640 L760 664 Q680 676 640 720Z" fill="url(#tdGrass)"/>
  <path d="M600 760 l30 -40 l20 30 M650 830 l40 -50 l30 40" stroke="#14111a" stroke-width="3" fill="none" opacity=".6"/>
  <!-- 官舎 -->
  <g>
    <rect x="1010" y="540" width="200" height="96" fill="#e9e2d8"/>
    <rect x="1010" y="540" width="200" height="96" fill="#7a6f8a" opacity=".18"/>
    <polygon points="996,544 1110,486 1224,544" fill="#7f3a33"/>
    <rect x="1040" y="566" width="34" height="34" fill="#3b3653"/><rect x="1150" y="566" width="34" height="34" fill="#3b3653"/>
    <rect x="1094" y="580" width="32" height="56" fill="#5a4a46"/>
    <rect x="1160" y="500" width="14" height="30" fill="#8a7f86"/>
  </g>
  <!-- 灯台 -->
  ${LIGHTHOUSE(930, 630, 400)}
  <!-- 門と塀 -->
  <path d="M380 720 H1220" stroke="#2c2735" stroke-width="5"/>
  <path d="M380 700 H1220" stroke="#2c2735" stroke-width="3"/>
  ${[...Array(18)].map((_, i) => `<path d="M${420 + i * 46} 690 V740" stroke="#2c2735" stroke-width="5"/>`).join('')}
  <rect x="560" y="640" width="56" height="120" fill="#6a6474"/><rect x="552" y="630" width="72" height="16" fill="#7f7888"/>
  <rect x="984" y="640" width="56" height="120" fill="#6a6474"/><rect x="976" y="630" width="72" height="16" fill="#7f7888"/>
  <rect x="566" y="664" width="44" height="34" rx="2" fill="#e8e2cc"/><rect x="570" y="668" width="36" height="5" fill="#2f4a6a"/>
  <g stroke="#1f1b27" stroke-width="5" fill="none">
    <path d="M616 650 H984 M616 750 H984"/>
    ${[...Array(12)].map((_, i) => `<path d="M${640 + i * 30} 650 V750"/>`).join('')}
    <path d="M800 650 Q760 690 800 700 Q840 690 800 650"/>
  </g>
  <rect x="784" y="690" width="32" height="26" rx="4" fill="#8a6a3a" stroke="#3a2a18" stroke-width="3"/>
  <!-- 丸ポスト -->
  <g><rect x="1110" y="650" width="44" height="88" rx="10" fill="#b8352f"/><ellipse cx="1132" cy="650" rx="26" ry="9" fill="#8f2622"/><rect x="1118" y="672" width="28" height="5" fill="#3a1412"/><rect x="1124" y="738" width="16" height="30" fill="#3a2a2a"/></g>
  <rect y="760" width="1600" height="140" fill="#17131c"/>
  <path d="M0 770 q200 -16 400 0 t400 0 t400 0 t400 0" stroke="#2b2533" stroke-width="6" fill="none"/>

  <!-- ===== 町の窓から見た岬（夜） ===== -->
  <g id="lyTown" style="display:none">
    <rect width="1600" height="900" fill="url(#tdNight)"/>
    ${STARS(11, 110, 200, 1400, 80, 470, .9)}
    <path d="M200 520 Q500 480 760 506 Q900 470 1060 452 Q1240 470 1400 500 V560 H200Z" fill="#0e1430"/>
    <rect x="200" y="540" width="1200" height="200" fill="url(#tdNSea)"/>
    <!-- スマホ幅でも灯台が見えるよう、岬ごと左へ寄せる -->
    <g transform="translate(-160 0)">
    <path d="M880 540 Q960 470 1060 464 Q1170 470 1260 540Z" fill="#090d1f"/>
    ${LIGHTHOUSE(1060, 470, 110)}
    <g id="twBeam"><rect x="1048.5" y="346.8" width="23.1" height="11" fill="#fff1c4"/><g class="td-sweep"><polygon points="1060,352 380,296 380,404" fill="url(#tdBeamL)"/><polygon points="1060,352 1560,326 1560,378" fill="url(#tdBeam)" opacity=".7"/></g>
      <circle cx="1060" cy="352" r="44" fill="url(#tdBeamG)"/>
      <path d="M1040 560 v40 M1060 556 v70 M1080 562 v40" stroke="#ffe7a8" stroke-width="3" opacity=".35"/></g>
    </g>
    <g id="twTorch" style="display:none">
      <polygon points="749,621 888,342 912,362" fill="#fff2c4" opacity=".18"/>
      <g transform="translate(720 676) rotate(-62)"><rect x="-6" y="-12" width="56" height="24" rx="6" fill="#2e3346"/><rect x="44" y="-16" width="16" height="32" rx="4" fill="#4a5068"/><circle cx="62" cy="0" r="12" fill="#fff6d0"/></g>
      <circle cx="749" cy="621" r="40" fill="url(#tdBeamG)" opacity=".8"/>
    </g>
    <!-- 町の家並み -->
    <path d="M200 740 V650 l40 -30 l40 30 V640 h60 V610 l30 -24 l30 24 V650 h80 V630 l50 -34 l50 34 V660 h70 V620 h40 V650 l40 -26 l40 26 V740Z" fill="#05070f"/>
    ${[[250, 670], [362, 630], [470, 660], [560, 650], [700, 676], [740, 640]].map(([x, y]) => `<rect x="${x}" y="${y}" width="12" height="14" fill="#ffd27a" opacity=".85"/>`).join('')}
    <!-- 窓枠 -->
    <path fill-rule="evenodd" d="M0 0 H1600 V900 H0Z M220 90 H1380 V720 H220Z" fill="url(#tdWood)"/>
    <rect x="791" y="90" width="18" height="630" fill="#2a1c14"/><rect x="220" y="398" width="1160" height="14" fill="#2a1c14"/>
    <rect x="180" y="720" width="1240" height="46" fill="#5a3e2c"/><rect x="180" y="766" width="1240" height="10" fill="#2a1c14"/>
    <path d="M0 0 H300 Q250 300 300 620 Q200 760 0 800Z" fill="#2c3a5c"/><path d="M1600 0 H1300 Q1350 300 1300 620 Q1400 760 1600 800Z" fill="#2c3a5c"/>
    <path d="M60 0 Q30 400 80 780 M150 0 Q120 400 170 700 M1540 0 Q1570 400 1520 780 M1450 0 Q1480 400 1430 700" stroke="#1d2742" stroke-width="10" fill="none" opacity=".7"/>
  </g>

  <!-- ===== 嵐の夜（回想） ===== -->
  <g id="lyStorm" style="display:none">
    <rect width="1600" height="900" fill="url(#tdStorm)"/>
    <path d="M0 160 q200 -60 420 -10 q200 -70 420 0 q220 -60 440 10 q160 -40 320 0 V0 H0Z" fill="#05070b" opacity=".8"/>
    <path d="M980 560 Q1080 470 1180 462 Q1300 470 1420 560Z" fill="#06080c"/>
    ${LIGHTHOUSE(1180, 468, 120, { lit: true })}
    <polygon points="1180,340 560,560 600,680" fill="#fff2c4" opacity=".16"/>
    <circle cx="1180" cy="340" r="60" fill="url(#tdBeamG)"/>
    <path d="M0 600 Q140 520 280 590 T560 570 T840 600 T1120 560 T1400 600 T1600 580 V900 H0Z" fill="#141c26"/>
    <path d="M0 700 Q160 610 330 690 Q420 730 520 660 Q640 590 760 680 Q900 760 1040 670 Q1180 600 1320 690 Q1460 760 1600 680 V900 H0Z" fill="#0d131b"/>
    <path d="M330 690 q-30 -40 -80 -40 M760 680 q-40 -50 -100 -40 M1320 690 q-40 -40 -90 -36" stroke="#9fb0bf" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
    <g transform="translate(600 640) rotate(-8)">
      <ellipse cx="0" cy="0" rx="90" ry="30" fill="#e2702e"/><ellipse cx="0" cy="-6" rx="74" ry="20" fill="#2a1a12"/>
      <path d="M-60 -10 Q0 -80 60 -10" fill="#e88a3c"/>
      <circle cx="-6" cy="-24" r="12" fill="#f0d0b0"/><path d="M-26 -10 q20 -26 40 0z" fill="#3a4a7a"/>
    </g>
    <rect width="1600" height="900" fill="url(#tdRain)"/>
    <path d="M0 780 Q200 720 400 790 T800 770 T1200 790 T1600 760 V900 H0Z" fill="#070b10"/>
  </g>

  <!-- ===== 官舎の部屋 ===== -->
  <g id="lyHouse" style="display:none">
    <rect width="1600" height="900" fill="#4a3226"/>
    ${[...Array(20)].map((_, i) => `<rect x="${i * 80}" y="0" width="3" height="660" fill="#2e1e16" opacity=".55"/>`).join('')}
    <rect y="0" width="1600" height="40" fill="#2a1a12"/>
    <!-- 窓 -->
    <rect x="250" y="180" width="240" height="300" fill="#141c3a"/>
    ${STARS(21, 18, 255, 485, 185, 380, .8)}
    ${LIGHTHOUSE(400, 480, 250)}
    <rect x="250" y="180" width="240" height="300" fill="none" stroke="#6b4a32" stroke-width="16"/>
    <path d="M370 180 V480 M250 330 H490" stroke="#6b4a32" stroke-width="10"/>
    <rect x="236" y="480" width="268" height="18" fill="#7a5638"/>
    <!-- 帽子かけと紺の制帽 -->
    <rect x="560" y="200" width="70" height="10" fill="#7a5638"/><circle cx="595" cy="216" r="5" fill="#c9a253"/>
    <path d="M565 238 Q595 210 625 238 L628 248 Q595 242 562 248Z" fill="#1f2a4a"/><path d="M560 248 Q595 256 630 248 L636 256 Q595 266 554 256Z" fill="#101626"/><rect x="586" y="226" width="18" height="7" rx="2" fill="#c9a253"/>
    <!-- 海図 -->
    <rect x="660" y="190" width="240" height="190" fill="#efe8d4"/>
    <path d="M660 190 h240 v40 Q840 236 800 260 Q780 300 760 290 Q740 250 700 244 Q680 240 660 250Z" fill="#e3cf94"/>
    <circle cx="780" cy="290" r="70" fill="none" stroke="#9a3a8a" stroke-width="1.5" opacity=".6"/>
    <path d="M780 290 L810 360 M780 290 L730 230" stroke="#555" stroke-width="2" opacity=".7"/>
    <path d="M802 348 l14 14 M816 348 l-14 14" stroke="#b02a2a" stroke-width="3"/>
    <circle cx="668" cy="198" r="4" fill="#c03a3a"/><circle cx="892" cy="198" r="4" fill="#c03a3a"/>
    <!-- 時計 -->
    <circle cx="1000" cy="130" r="46" fill="#e9dfc6" stroke="#6b4a32" stroke-width="8"/><path d="M1000 130 L1000 100 M1000 130 L1024 142" stroke="#2a1a12" stroke-width="4" stroke-linecap="round"/>
    <!-- 自由研究の画用紙 -->
    <rect x="930" y="250" width="160" height="116" fill="#f6f0dc" transform="rotate(-2 1010 308)"/>
    <g transform="rotate(-2 1010 308)">
      <rect x="944" y="262" width="80" height="8" fill="#e46b4a" opacity=".7"/>
      ${[[944, 290, 20], [968, 290, 6], [980, 290, 6], [992, 290, 20], [1020, 290, 6], [1040, 290, 6], [952, 318, 6], [970, 318, 20], [1000, 318, 6], [1012, 318, 6], [960, 346, 6], [972, 346, 6], [990, 346, 6]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="10" fill="#f3c63a"/>`).join('')}
    </g>
    <circle cx="1010" cy="252" r="4" fill="#3a6ac0"/>
    <!-- 日誌の棚 -->
    <rect x="1110" y="200" width="250" height="330" fill="#2a1a12"/>
    ${[0, 1, 2, 3].map(r => [...Array(10)].map((_, c) => { const x = 1118 + c * 23.5, y = 212 + r * 80, h = 64 - (c * 7 + r * 3) % 6; return `<rect x="${x}" y="${y + (66 - h)}" width="20" height="${h}" fill="${['#2f4a6a', '#3a5a7a', '#28405e'][(c + r) % 3]}"/><rect x="${x + 3}" y="${y + (66 - h) + 8}" width="14" height="8" fill="#e8dcbc" opacity=".8"/>`; }).join('') + `<rect x="1112" y="${278 + r * 80}" width="246" height="6" fill="#5a3e2c"/>`).join('')}
    <rect x="1330" y="452" width="20" height="62" fill="#2a1a12"/>
    <!-- 机とランプ -->
    <circle cx="1060" cy="560" r="260" fill="url(#tdWarm)"/>
    <rect x="760" y="600" width="560" height="26" fill="#6b4630"/><rect x="780" y="626" width="26" height="180" fill="#4a3020"/><rect x="1274" y="626" width="26" height="180" fill="#4a3020"/>
    <rect x="860" y="560" width="120" height="40" fill="#2f4a6a"/><rect x="866" y="566" width="108" height="6" fill="#e8dcbc" opacity=".6"/>
    <rect x="1050" y="520" width="8" height="80" fill="#c9a253"/><path d="M1010 528 Q1054 500 1098 528 L1092 540 Q1054 526 1016 540Z" fill="#2f6a4a"/>
    <rect x="1170" y="546" width="56" height="54" fill="#c9b08a"/><rect x="1176" y="552" width="44" height="40" fill="#6a5a4a"/>
    <rect y="806" width="1600" height="94" fill="#1e140e"/>
  </g>

  <!-- ===== 塔の扉（夜） ===== -->
  <g id="lyTower" style="display:none">
    <rect width="1600" height="900" fill="url(#tdNight)"/>
    ${STARS(31, 90, 0, 1600, 0, 560, .9)}
    <circle cx="330" cy="170" r="46" fill="#fff6dc"/><circle cx="350" cy="160" r="44" fill="#121a3c" opacity=".9"/>
    <rect y="620" width="1600" height="280" fill="url(#tdNSea)"/>
    <path d="M0 650 q80 -8 160 0 t160 0 M1300 680 q80 -8 160 0" stroke="#5a6a9a" stroke-width="2" fill="none" opacity=".5"/>
    <polygon points="560,900 1040,900 962,0 638,0" fill="url(#tdTower)"/>
    <polygon points="560,900 1040,900 962,0 638,0" fill="#1a2040" opacity=".35"/>
    <path d="M630 200 H970 M610 420 H990" stroke="#9a94aa" stroke-width="3" opacity=".4"/>
    <circle cx="800" cy="430" r="130" fill="url(#tdWarm)"/>
    <rect x="786" y="420" width="28" height="22" rx="4" fill="#3a3a44"/><circle cx="800" cy="446" r="12" fill="#ffe6a6"/>
    <path d="M716 790 V550 Q716 470 800 470 Q884 470 884 550 V790Z" fill="#244a40" stroke="#14261f" stroke-width="8"/>
    ${[[740, 560], [860, 560], [740, 700], [860, 700]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#14261f"/>`).join('')}
    <path d="M716 630 H884" stroke="#14261f" stroke-width="5"/>
    <rect x="770" y="574" width="60" height="22" rx="2" fill="#c9a253"/><rect x="776" y="579" width="48" height="12" fill="#a8843f"/>
    <rect x="770" y="604" width="60" height="22" rx="3" fill="#2a2a30"/>
    ${[0, 1, 2].map(i => `<rect x="${774 + i * 18}" y="607" width="16" height="16" rx="2" fill="#d8d0b8"/>`).join('')}
    <rect x="520" y="790" width="560" height="30" fill="#5a5868"/><rect x="480" y="820" width="640" height="30" fill="#4a4858"/><rect y="850" width="1600" height="50" fill="#1a1824"/>
  </g>

  <!-- ===== 灯室（夜） ===== -->
  <g id="lyLamp" style="display:none">
    <rect width="1600" height="900" fill="url(#tdNight)"/>
    ${STARS(41, 120, 0, 1600, 0, 520, 1)}
    <rect y="540" width="1600" height="260" fill="url(#tdNSea)"/>
    <path d="M200 552 h120 M900 580 h200 M1300 600 h160" stroke="#6a7aaa" stroke-width="2" opacity=".45"/>
    <!-- 湾の向こうの町と高台の病院 -->
    <path d="M0 560 V500 Q120 470 220 486 Q300 420 400 424 Q480 430 540 480 Q620 500 700 540 V560Z" fill="#0a0f24"/>
    <rect x="300" y="404" width="140" height="56" fill="#141a34"/>
    ${[0, 1, 2, 3, 4, 5].map(c => [0, 1].map(r => `<rect x="${310 + c * 21}" y="${412 + r * 22}" width="12" height="12" fill="${r === 0 && c === 3 ? '#ffd98a' : '#3a4266'}" ${r === 0 && c === 3 ? 'id="hospWin"' : ''}/>`).join('')).join('')}
    ${[[40, 520], [80, 510], [130, 530], [180, 500], [230, 520], [480, 500], [560, 520], [620, 540], [90, 540]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ffd27a" opacity=".85"/>`).join('')}
    <g id="lpReply" style="display:none"><circle cx="375" cy="418" r="40" fill="url(#tdBeamG)" class="td-blink"/></g>
    <!-- ランタンの枠（斜めの格子） -->
    <g stroke="#1a1c26" stroke-width="12" opacity=".95">
      ${[...Array(9)].map((_, i) => `<path d="M${-200 + i * 260} 0 L${200 + i * 260} 620"/>`).join('')}
      ${[...Array(9)].map((_, i) => `<path d="M${400 + i * 260} 0 L${i * 260} 620"/>`).join('')}
    </g>
    <rect y="0" width="1600" height="40" fill="#14161e"/>
    <rect y="600" width="1600" height="40" fill="#1e2230"/>
    <!-- 信号灯の光 -->
    <g id="lpBeam" style="display:none"><polygon points="1190,592 1600,380 1600,700" fill="#fff2c4" opacity=".2"/><circle cx="1196" cy="592" r="70" fill="url(#tdBeamG)"/></g>
    <!-- レンズ -->
    <rect x="690" y="640" width="220" height="180" fill="#20302a"/><rect x="660" y="620" width="280" height="26" fill="#2e4038"/>
    <path d="M620 230 Q800 170 980 230 L980 600 Q800 650 620 600Z" fill="url(#tdLens)" stroke="#a8843f" stroke-width="6"/>
    <g fill="none" stroke="#e8fbff" stroke-width="3" opacity=".55">
      ${[0, 1, 2, 3, 4].map(i => `<path d="M626 ${250 + i * 26} Q800 ${196 + i * 30} 974 ${250 + i * 26}"/>`).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M626 ${520 + i * 18} Q800 ${552 + i * 20} 974 ${520 + i * 18}"/>`).join('')}
      <circle cx="800" cy="440" r="22"/><circle cx="800" cy="440" r="44"/><circle cx="800" cy="440" r="66"/>
    </g>
    <path d="M700 210 V620 M900 210 V620" stroke="#a8843f" stroke-width="4" opacity=".7"/>
    <path d="M650 260 Q660 400 652 560" stroke="#fff" stroke-width="6" opacity=".35" fill="none" stroke-linecap="round"/>
    <!-- 机と日誌・信号灯 -->
    <rect x="1060" y="640" width="320" height="22" fill="#5a3e2c"/><rect x="1080" y="662" width="20" height="150" fill="#3a2a20"/><rect x="1340" y="662" width="20" height="150" fill="#3a2a20"/>
    <rect x="1090" y="616" width="90" height="24" fill="#2f4a6a"/><rect x="1096" y="596" width="86" height="20" fill="#6a3a2a"/>
    <g transform="translate(1196 592)"><rect x="-26" y="-6" width="60" height="48" rx="8" fill="#3a3e4a"/><circle cx="34" cy="18" r="20" fill="#d8d0b8" stroke="#2a2a30" stroke-width="5"/><path d="M-16 -6 Q4 -40 24 -6" stroke="#2a2a30" stroke-width="6" fill="none"/></g>
    <rect y="800" width="1600" height="100" fill="#14161e"/>
    ${[...Array(30)].map((_, i) => `<path d="M${i * 56} 800 V900" stroke="#232634" stroke-width="3"/>`).join('')}
  </g>

  <rect width="1600" height="900" fill="url(#tdVig)"/>
</svg>`;

/* ============ パネル ============ */
const WXSVG = {
  '○': '<svg viewBox="0 0 14 14" class="wx"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  '◎': '<svg viewBox="0 0 14 14" class="wx"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="7" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  '●': '<svg viewBox="0 0 14 14" class="wx"><circle cx="7" cy="7" r="5.6" fill="currentColor"/></svg>',
};

function tableHTML(small) {
  const dots = n => '<i class="td-dot"></i>'.repeat(n);
  return `<div class="td-plate${small ? ' sm' : ''}">
    <div class="td-pt">鴎ヶ埼　点滅表</div>
    <div class="td-ps">灯台へ合図を送るときは<br><b>長い光</b>の数で「行」、<b>短い光</b>の数で「段」</div>
    <table class="td-tb"><tr><th class="td-corner"><span>━の数→</span><span>・の数↓</span></th>${ROWS.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>
    ${[0, 1, 2, 3, 4].map(c => `<tr><th class="td-dh">${dots(c + 1)}</th>${ROWS.map(r => `<td>${r[c] === '・' ? '' : r[c]}</td>`).join('')}</tr>`).join('')}</table>
    <div class="td-pn"><span>${fgSVG(1, 0, .8, '#22324a')} だけ ＝ ン</span><span>${fgSVG(0, 1, .8, '#22324a')} だけ ＝ 前の字に「゛」</span><span>字と字のあいだは、ひと息あける</span></div>
  </div>`;
}

function postcardHTML() {
  return `<div class="td-pc">
    <div class="td-pcf"><svg viewBox="0 0 240 150">
      <defs><linearGradient id="pcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2350"/><stop offset="1" stop-color="#4a4a7e"/></linearGradient></defs>
      <rect width="240" height="150" fill="url(#pcSky)"/>
      ${STARS(5, 26, 0, 240, 0, 80, .9)}
      <polygon points="168,50 0,26 0,74" fill="#fff2c4" opacity=".28"/><polygon points="168,50 240,40 240,62" fill="#fff2c4" opacity=".2"/>
      <rect y="92" width="240" height="58" fill="#1d2a52"/>
      <path d="M20 104 h40 M90 112 h50 M30 126 h70 M150 120 h40" stroke="#ffe7a8" stroke-width="2" opacity=".5"/>
      <path d="M120 96 Q150 70 186 66 Q220 72 240 90 V150 H120Z" fill="#141a30"/>
      <polygon points="160,74 176,74 173,44 163,44" fill="#efe9e0"/><rect x="158" y="40" width="20" height="4" fill="#2a2636"/>
      <rect x="161" y="32" width="14" height="8" fill="#fff1c4"/><path d="M159 32 Q168 22 177 32Z" fill="#7a2f2c"/>
      <circle cx="168" cy="36" r="12" fill="#fff4c8" opacity=".35"/>
      <rect x="4" y="4" width="232" height="142" fill="none" stroke="#f3ead6" stroke-width="5"/>
    </svg><div class="td-pcl">表：灯台の絵（水彩）</div></div>
    <div class="td-pcb">
      <div class="td-stamp"><span>汐浦</span><b>11.20</b></div>
      <p>七海さんへ<br>灯台は今月かぎりで、灯を消します。<br>その前にいちど、来てください。<br>門の合言葉は、下の光で。</p>
      <div class="td-chips">${chips(Q1WORD, { k: .78, col: '#24324d' })}</div>
      <p class="td-sig">鴎ヶ埼灯台　篝 源一郎</p>
    </div>
  </div>`;
}

function researchHTML() {
  const PX = 18, X0 = 22, ROWY = [44, 106, 168];
  let s = '';
  ROWY.forEach((y, r) => {
    const t0 = r * 20;
    s += `<path d="M${X0} ${y} H${X0 + 20 * PX}" stroke="#4a5a7a" stroke-width="1.6"/>`;
    for (let k = 0; k <= 20; k++) s += `<path d="M${X0 + k * PX} ${y} v${k % 5 ? 4 : 8}" stroke="#4a5a7a" stroke-width="${k % 5 ? 1 : 1.6}"/>`;
    for (let k = 0; k <= 20; k += 5) s += `<text x="${X0 + k * PX}" y="${y + 20}" text-anchor="middle" font-size="11" fill="#3a4a6a">${t0 + k}</text>`;
    FLASH2.filter(([t]) => t >= t0 && t < t0 + 20).forEach(([t, d], i) => {
      const x = X0 + (t - t0) * PX;
      s += `<rect x="${f1(x)}" y="${y - 26}" width="${f1(d * PX)}" height="20" rx="2" fill="#f7cd3a" stroke="#d29a10" stroke-width="1.4" transform="rotate(${((i * 7 + r * 3) % 5 - 2) * .4} ${f1(x)} ${y - 16})"/>`;
    });
  });
  s += `<text x="${X0 + 20 * PX + 6}" y="${ROWY[2] + 20}" font-size="10" fill="#3a4a6a">びょう</text>`;
  return `<div class="td-paper">
    <div class="td-rt">なつやすみの じゆうけんきゅう<b>「とうだいの しゃっくり」</b></div>
    <div class="td-rn">4年2組　かがり ことね</div>
    <div class="td-rs">8月12日 よる9時0分0びょう〜1分0びょう　ひかった ところを ぬったよ</div>
    <svg viewBox="0 0 410 190" class="td-rsvg">${s}</svg>
    <div class="td-rm"><b>わかったこと</b>
      <p>・ふだんの とうだいは、<u>15びょうごとに</u> 「ピカッピカッピカッ」と <u>3かい</u> ひかる。</p>
      <p>・9じ ちょうどだけ、ほかの ひかりが まざる。これが しゃっくり。</p>
      <p>・8がつは まいばん おなじ しゃっくり だった。ふしぎ。</p>
    </div>
    <div class="td-hana">よく<br>見たね</div>
  </div><div class="cap">机の前に貼ってあった、コトネの小学四年の自由研究</div>`;
}

function diaryHTML() {
  const half = (a, b) => `<table class="td-dt"><tr><th>日</th><th>天気</th><th>風向</th><th>風力</th><th>波</th></tr>
    ${DIARY3.slice(a, b).map(([d, w, dir, f, wv]) => `<tr><td>${d}</td><td>${WXSVG[w]}</td><td>${dir}</td><td>${f}</td><td>${wv}</td></tr>`).join('')}
    ${b - a < 16 ? '<tr><td></td><td></td><td></td><td></td><td></td></tr>' : ''}</table>`;
  return `<div class="td-book">
    <div class="td-bh"><b>灯台日誌</b><span>一月</span><small>天気　○晴　◎曇　●雨</small></div>
    <div class="td-dts">${half(0, 16)}${half(16, 31)}</div>
    <div class="td-bf"><b>特記</b>九日　大雪ノタメ視程不良。灯火異常ナシ。</div>
  </div><div class="cap">第三十六冊（四年前）の一月のページ</div>`;
}

function chartSVG() {
  let s = '';
  // 海と浅瀬
  s += `<rect width="360" height="360" fill="#f3f1e8"/>`;
  s += `<path d="M0 120 Q60 140 120 128 Q150 160 172 196 Q190 214 206 192 Q226 150 260 134 Q320 140 360 126 V0 H0Z" fill="#cfe2e6" opacity=".7"/>`;
  s += `<path d="M0 150 Q70 170 120 160 Q160 214 180 230 Q210 236 230 188 Q280 160 360 160" fill="none" stroke="#7fa6b4" stroke-width="1" stroke-dasharray="4 3"/>`;
  s += `<path d="M0 250 Q90 240 140 290 Q200 340 260 300 Q320 270 360 280" fill="none" stroke="#7fa6b4" stroke-width="1" stroke-dasharray="4 3"/>`;
  // 陸（北側の海岸と、南へ突き出た岬）
  s += `<path d="M0 0 H360 V96 Q320 108 262 102 Q222 98 207 132 Q197 166 186 180 Q178 188 170 178 Q160 150 152 122 Q140 92 100 96 Q56 100 0 82Z" fill="#e8d6a0" stroke="#8a7440" stroke-width="1.2"/>`;
  s += `<path d="M30 40 l8 -8 l8 8 M60 30 l8 -8 l8 8 M250 40 l8 -8 l8 8 M290 56 l8 -8 l8 8" stroke="#a08a50" stroke-width="1" fill="none"/>`;
  // 港
  const [px, py] = pol(PORT_B, 128);
  s += `<path d="M${px - 18} ${py + 10} q10 -14 26 -12 M${px + 20} ${py + 8} q-6 -12 -18 -12" stroke="#5a4a30" stroke-width="2.4" fill="none"/>`;
  s += `<text x="${px - 22}" y="${py - 2}" font-size="11" text-anchor="end" fill="#4a3a20" font-weight="700">汐浦港</text>`;
  s += `<text x="70" y="40" font-size="12" fill="#6a5a30">汐浦町</text>`;
  // 島と岩
  const [ix, iy] = pol(ISLE_B, 96);
  s += `<path d="M${ix - 18} ${iy} Q${ix - 10} ${iy - 14} ${ix + 6} ${iy - 10} Q${ix + 20} ${iy - 4} ${ix + 14} ${iy + 8} Q${ix} ${iy + 14} ${ix - 18} ${iy}Z" fill="#e8d6a0" stroke="#8a7440" stroke-width="1.2"/>`;
  s += `<text x="${ix}" y="${iy + 26}" font-size="11" text-anchor="middle" fill="#4a3a20">ツバメ島</text>`;
  const [rx, ry] = pol(ROCK_B, 82);
  s += `<path d="M${rx - 6} ${ry} h12 M${rx} ${ry - 6} v12 M${rx + 8} ${ry + 6} h8 M${rx + 12} ${ry + 2} v8" stroke="#3a3a3a" stroke-width="1.6"/>`;
  s += `<text x="${rx + 4}" y="${ry - 9}" font-size="11" text-anchor="middle" fill="#4a3a20">かもめ岩</text>`;
  // 水深
  [[40, 200, 12], [80, 230, 18], [120, 320, 31], [60, 300, 26], [300, 220, 22], [320, 300, 38], [260, 260, 27], [200, 340, 41], [150, 260, 24], [300, 180, 15], [24, 150, 9], [330, 150, 11]]
    .forEach(([x, y, d]) => { s += `<text x="${x}" y="${y}" font-size="9" font-style="italic" fill="#5a7280">${d}</text>`; });
  // コンパスローズ（灯台が中心）
  s += `<circle cx="${CX}" cy="${CY}" r="160" fill="none" stroke="#9a3a8a" stroke-width="1.4" opacity=".8"/>`;
  s += `<circle cx="${CX}" cy="${CY}" r="150" fill="none" stroke="#9a3a8a" stroke-width=".8" opacity=".6"/>`;
  for (let b = 0; b < 360; b += 10) {
    const big = b % 30 === 0, [x1, y1] = pol(b, big ? 144 : 150), [x2, y2] = pol(b, 160);
    s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#9a3a8a" stroke-width="${big ? 1.8 : 1.1}"/>`;
    if (big) { const [tx, ty] = pol(b, 133); s += `<text x="${tx}" y="${f1(ty + 4)}" font-size="11" text-anchor="middle" fill="#7a2a6a" font-weight="700">${b}</text>`; }
  }
  s += `<path d="M${CX} ${CY - 172} l-5 10 h10z" fill="#7a2a6a"/>`;
  // 鉛筆の線
  const [ex, ey] = pol(WRECK_B, 108), [lx, ly] = pol(WRECK_B, 158), [qx, qy] = pol(PORT_B, 118);
  s += `<path d="M${CX} ${CY} L${lx} ${ly}" stroke="#444" stroke-width="1.6" opacity=".75"/>`;
  s += `<path d="M${CX} ${CY} L${qx} ${qy}" stroke="#444" stroke-width="1.2" opacity=".55"/>`;
  s += `<path d="M${ex - 7} ${ey - 7} l14 14 M${ex + 7} ${ey - 7} l-14 14" stroke="#b02a2a" stroke-width="2.6"/>`;
  s += `<text x="${ex - 12}" y="${ey + 2}" font-size="12" text-anchor="end" fill="#b02a2a" font-weight="700">星影丸</text>`;
  s += `<text x="${ex - 12}" y="${ey + 15}" font-size="9" text-anchor="end" fill="#b02a2a">十月三日</text>`;
  // 灯台記号
  s += `<path d="M${CX} ${CY} q10 -22 26 -26 q-6 16 -26 26z" fill="#c0399a" opacity=".85"/>`;
  s += `<circle cx="${CX}" cy="${CY}" r="4" fill="#2a2a2a"/><circle cx="${CX}" cy="${CY}" r="1.6" fill="#fff"/>`;
  s += `<text x="${CX - 14}" y="${CY + 2}" font-size="10" text-anchor="end" fill="#4a3a20" font-weight="700">鴎ヶ埼灯台</text>`;
  s += `<text x="8" y="352" font-size="10" fill="#5a5a5a">海図　鴎ヶ埼付近（目盛りは方位・度）</text>`;
  return `<svg viewBox="0 0 360 360" class="td-chart">${s}</svg>`;
}

function stormHTML() {
  return `<div class="td-book td-storm">
    <div class="td-bh"><b>灯台日誌</b><span>十月三日（夜）</span><small>第二十一冊</small></div>
    <table class="td-st"><tr><th>時刻</th><th>方位</th><th>天気</th><th>風力</th><th>波</th><th>備考</th></tr>
    ${STORM.map(([t, b, w, f, wv, note]) => `<tr><td>${t}</td><td>${b}</td><td>${WXSVG[w]}</td><td>${f}</td><td>${wv}</td><td class="nt">${note}</td></tr>`).join('')}</table>
    <i class="td-rain" style="left:62%;top:20%"></i><i class="td-rain" style="left:18%;top:64%"></i><i class="td-rain" style="left:80%;top:72%"></i>
  </div><div class="cap">「方位」は、沖に見えた灯火の方角（度）</div>`;
}

const PANELS = {
  postcard: () => `${postcardHTML()}<div class="cap">篝 源一郎からの絵はがき（表とうら）</div>`,
  table: () => `${tableHTML(false)}<div class="cap">門柱に打ちつけられた、古いホーローの札</div>`,
  q1: () => `<div class="td-q1"><div class="td-q1h">絵はがきの光</div><div class="td-chips dark">${chips(Q1WORD, { k: .82 })}</div></div>${tableHTML(true)}
    <div class="cap">絵はがきの光の並び（左から）と、門柱の点滅表</div>`,
  research: () => researchHTML(),
  diary: () => diaryHTML(),
  photo: () => `<div class="td-photo"><svg viewBox="0 0 300 200">
      <defs><linearGradient id="phS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfb8"/><stop offset="1" stop-color="#d8b88a"/></linearGradient></defs>
      <rect width="300" height="200" fill="url(#phS)"/>
      <circle cx="80" cy="70" r="30" fill="#fff3d6" opacity=".9"/>
      <rect y="118" width="300" height="82" fill="#a88a64"/>
      <path d="M0 126 h300 M20 140 h80 M160 150 h100" stroke="#c8aa80" stroke-width="2"/>
      <polygon points="236,118 246,118 244,80 238,80" fill="#efe2c8"/><rect x="236" y="74" width="10" height="6" fill="#6a5040"/><path d="M235 74 Q241 66 247 74Z" fill="#6a5040"/>
      <path d="M30 200 L50 150 L250 150 L268 200Z" fill="#6a5040"/><rect x="60" y="150" width="190" height="8" fill="#4a3628"/>
      <text x="196" y="186" font-size="13" fill="#e8d8b8" font-family="Shippori Mincho,serif" font-weight="700">…げ丸</text>
      <path d="M120 140 q2 -26 14 -34 q12 -6 18 4 q8 16 6 34z" fill="#3a2a20"/><circle cx="140" cy="96" r="11" fill="#3a2a20"/>
      <path d="M128 90 q12 -12 26 0 v4 h-28z" fill="#1a1410"/><rect x="124" y="92" width="34" height="4" fill="#1a1410"/>
      <path d="M168 142 q0 -30 14 -38 q14 -6 20 6 q8 18 4 32z" fill="#3a2a20"/><circle cx="186" cy="94" r="11" fill="#3a2a20"/>
      <path d="M150 116 l20 -6" stroke="#3a2a20" stroke-width="5" stroke-linecap="round"/>
    </svg></div><div class="cap">机の写真立て。逆光で、二人の顔はよく見えない</div>`,
  chart: () => `<div class="td-chartwrap">${chartSVG()}</div><div class="cap">官舎の壁の海図。鉛筆の線は灯台から引かれている</div>`,
  q4: () => `<div class="td-chartwrap">${chartSVG()}</div>
    <div class="td-lockrow"><div class="td-brass">友の方位</div><div class="lock">${'？？？'.split('').map(c => `<div class="dial">${c}</div>`).join('')}</div></div>
    <div class="cap">官舎の海図と、塔の扉の数字錠（三桁）</div>`,
  storm: () => stormHTML(),
  lastpage: () => `<div class="td-letter short"><p class="td-lh">十一月三十日</p><p>天気欄の最後まで書き終えて、</p><p>そのあとに一行だけ、ふつうの字。</p><p class="td-lb">七海さんへ　航の言葉は、第二十一冊の十月三日に。</p></div><div class="cap">今年の日誌（第四十冊）の、最後のページ</div>`,
  letter: () => `<div class="td-letter"><p class="td-lh">七海さんへ</p>
    <p>航とは、子どものころからの友だった。</p><p>あの夜、航は最後の灯りで、きみを頼むと送ってきた。</p>
    <p>わたしは、航を助けられなかった。</p><p>だから毎晩九時、航に、きみのことを知らせてきた。</p>
    <p>入学も、卒業も、二十歳の雪の日も。式はいつも、うしろから見させてもらった。</p>
    <p>灯台は灯を消すが、航への便りまで消したくはない。</p><p>勝手な願いだが、これからは、きみが。</p>
    <p class="td-ps2">琴音へ　運動会は毎年、灯室から双眼鏡で見ていた。いちばんよく見える席だった。</p>
    <p class="td-sig">篝 源一郎</p></div><div class="cap">第二十一冊にはさまっていた封筒の手紙</div>`,
  send: () => `<div class="td-night"><div class="td-nh">方位160へ　──　わたしが送った光</div><div class="td-chips dark">${chips('タタ゛イマ', { k: .8, label: true })}</div></div>`,
  reply: () => `<div class="td-night"><div class="td-nh">高台の病院の窓から　──　返ってきた光</div><div class="td-chips dark">${chips('オカエリ', { k: .8, label: true })}</div></div>`,
};

/* ============ 作品固有の CSS ============ */
const CSS = `
#panel{background:rgba(10,14,30,.95);border-color:rgba(243,207,114,.4)}
#panel .cap{color:#b8b6c8}
.td-sweep{animation:tdSweep 7.5s ease-in-out infinite}
@keyframes tdSweep{0%,100%{opacity:.25}35%{opacity:1}60%{opacity:.6}}
.td-blink{animation:tdBlink 1.4s steps(2,jump-none) infinite}
@keyframes tdBlink{0%{opacity:.15}100%{opacity:1}}
.fg{display:block}
.td-chips{display:flex;flex-wrap:wrap;gap:6px 6px;justify-content:center;align-items:flex-start}
.td-chip{display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 6px;border:1px dashed rgba(36,50,77,.45);border-radius:6px}
.td-chips.dark .td-chip{border-color:rgba(243,207,114,.35);background:rgba(255,255,255,.03)}
.td-chip i{font-style:normal;font-family:"Shippori Mincho",serif;font-weight:700;color:#f3cf72;font-size:15px;line-height:1}
/* 点滅表 */
.td-plate{background:#efe9d6;color:#22324a;border:4px solid #2f4a6a;border-radius:10px;padding:8px 10px 6px;width:min(86vw,400px);position:relative;
  box-shadow:inset 0 0 0 2px #efe9d6, inset 0 0 0 4px #9ab0c8}
.td-plate::before,.td-plate::after{content:"";position:absolute;top:6px;width:7px;height:7px;border-radius:50%;background:#8a8a96}
.td-plate::before{left:6px}.td-plate::after{right:6px}
.td-pt{text-align:center;font-family:"Shippori Mincho",serif;font-weight:700;font-size:17px;letter-spacing:.25em}
.td-ps{text-align:center;font-size:11.5px;margin:2px 0 5px;line-height:1.4}
.td-ps b{color:#b8352f}
.td-tb{border-collapse:collapse;width:100%;table-layout:fixed}
.td-tb th,.td-tb td{border:1px solid #9ab0c8;text-align:center;height:clamp(21px,5.6vw,25px);padding:0}
.td-tb td{font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(13px,3.6vw,16px)}
.td-tb tr:first-child th{background:#2f4a6a;color:#efe9d6;font-size:12px}
.td-tb th.td-corner{width:46px;font-size:8.5px !important;line-height:1.15;font-weight:500}
.td-tb th.td-corner span{display:block}
.td-tb th.td-dh{background:#dde3e6;line-height:0}
.td-dot{display:inline-block;width:4px;height:4px;border-radius:50%;background:#22324a;margin:0 .8px}
.td-pn{display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:center;font-size:11px;margin-top:5px}
.td-pn span{display:inline-flex;align-items:center;gap:4px}
.td-plate.sm{padding:5px 8px 4px}.td-plate.sm .td-pt{font-size:14px}.td-plate.sm .td-ps{font-size:10.5px;margin:0 0 3px}
.td-plate.sm .td-tb th,.td-plate.sm .td-tb td{height:clamp(19px,5vw,22px)}
.td-q1{margin-bottom:8px}
.td-q1h,.td-nh{text-align:center;font-size:12px;color:#f3cf72;margin-bottom:5px;letter-spacing:.1em}
/* 絵はがき */
.td-pc{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.td-pcf{width:min(78vw,240px)}
.td-pcf svg{display:block;width:100%;border-radius:3px;box-shadow:0 3px 10px rgba(0,0,0,.5)}
.td-pcl{font-size:11px;color:#b8b6c8;text-align:center;margin-top:3px}
.td-pcb{width:min(78vw,250px);background:#f6f0e0;color:#2a2a36;border-radius:3px;padding:8px 10px 6px;position:relative;font-family:"Shippori Mincho",serif;box-shadow:0 3px 10px rgba(0,0,0,.5)}
.td-pcb p{font-size:12.5px;line-height:1.6}
.td-pcb .td-chips{margin:5px 0 3px;gap:3px}
.td-pcb .td-chip{padding:3px 4px}
.td-sig{text-align:right;font-size:12px !important;margin-top:2px}
.td-stamp{float:right;margin:0 -2px 2px 6px;width:46px;height:46px;border:2px solid #b8352f;border-radius:50%;color:#b8352f;font-size:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;transform:rotate(-12deg);opacity:.75}
/* 自由研究 */
.td-paper{background:#fbf7e8;color:#2a3a5a;border-radius:4px;padding:6px 10px;width:min(90vw,430px);position:relative;font-family:"Zen Maru Gothic",sans-serif;
  background-image:linear-gradient(rgba(120,170,140,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(120,170,140,.18) 1px,transparent 1px);background-size:12px 12px}
.td-rt{font-size:12px;text-align:center}.td-rt b{display:block;font-size:17px;color:#c4432f;letter-spacing:.08em}
.td-rn{text-align:right;font-size:11px;margin-right:52px}
.td-rs{font-size:10.5px;text-align:center;margin:2px 0}
.td-rsvg{display:block;width:100%;height:auto}
.td-rm{font-size:10.5px;line-height:1.35;border-top:1px dashed #9ab0a0;padding-top:4px}
.td-rm b{color:#c4432f}.td-rm u{text-decoration-color:#e46b4a;text-decoration-thickness:2px}
.td-hana{position:absolute;right:8px;top:6px;width:44px;height:44px;border:2px solid #d83a3a;border-radius:50%;color:#d83a3a;font-size:10px;line-height:1.15;display:grid;place-items:center;text-align:center;transform:rotate(10deg)}
/* 日誌 */
.td-book{background:#f4eedc;color:#2a2630;border-radius:3px;padding:7px 9px;width:min(90vw,420px);position:relative;font-family:"Shippori Mincho",serif;box-shadow:inset 0 0 30px rgba(140,110,60,.25)}
.td-bh{display:flex;align-items:baseline;gap:8px;border-bottom:2px solid #6a5a4a;padding-bottom:3px;margin-bottom:4px}
.td-bh b{font-size:15px;letter-spacing:.15em}.td-bh span{font-size:14px;font-weight:700;color:#7a2f2c}
.td-bh small{margin-left:auto;font-size:11px;color:#4a4050}
.td-dts{display:flex;gap:8px}
.td-dt{border-collapse:collapse;flex:1;font-size:clamp(10px,2.9vw,12px)}
.td-dt th{font-size:10px;font-weight:500;border-bottom:1px solid #6a5a4a;padding:1px 0;color:#5a4a40}
.td-dt td{text-align:center;border-bottom:1px solid #d8cdb0;height:clamp(15px,4.2vw,17px);padding:0;line-height:1}
.td-dt td:nth-child(3){font-size:clamp(9px,2.6vw,11px)}
.wx{width:12px;height:12px;vertical-align:middle;color:#2a2630}
.td-bf{font-size:11.5px;margin-top:4px;border-top:1px solid #6a5a4a;padding-top:3px}
.td-bf b{color:#7a2f2c;margin-right:8px}
/* 写真 */
.td-photo{background:#fff;padding:8px 8px 22px;transform:rotate(-1.5deg);box-shadow:0 4px 12px rgba(0,0,0,.5)}
.td-photo svg{display:block;width:min(74vw,300px);filter:sepia(.35)}
/* 海図 */
.td-chartwrap{background:#f3f1e8;border-radius:4px;padding:4px;box-shadow:0 3px 10px rgba(0,0,0,.5)}
.td-chart{display:block;width:min(84vw,47vh,360px);height:auto}
.td-lockrow{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px}
.td-brass{background:linear-gradient(#e0c070,#a8843f);color:#3a2a10;font-family:"Shippori Mincho",serif;font-weight:700;padding:4px 10px;border-radius:3px;font-size:14px;letter-spacing:.15em}
.td-lockrow .lock{padding:0;gap:6px}.td-lockrow .dial{width:34px;height:42px;font-size:20px}
/* 嵐の夜の日誌 */
.td-st{border-collapse:collapse;width:100%;font-size:clamp(10.5px,3vw,12.5px)}
.td-st th{font-size:10px;font-weight:500;border-bottom:1px solid #6a5a4a;color:#5a4a40;padding:1px 2px}
.td-st td{text-align:center;border-bottom:1px solid #d8cdb0;height:clamp(19px,5vw,22px);padding:0 2px;white-space:nowrap}
.td-st td.nt{text-align:left;font-size:clamp(9.5px,2.7vw,11.5px)}
.td-rain{position:absolute;width:60px;height:40px;border-radius:50%;background:rgba(120,140,170,.18);filter:blur(6px);pointer-events:none}
/* 手紙 */
.td-letter{background:#f6f0e0;color:#2a2630;font-family:"Shippori Mincho",serif;padding:10px 14px;border-radius:3px;width:min(88vw,430px);
  background-image:repeating-linear-gradient(transparent 0 23px,#d8cdb0 23px 24px);box-shadow:0 3px 10px rgba(0,0,0,.5)}
.td-letter p{font-size:clamp(12px,3.4vw,14px);line-height:24px}
.td-lh{font-weight:700}.td-letter .td-sig{text-align:right;font-weight:700}
.td-ps2{color:#4a5a7a}
.td-lb{color:#7a2f2c;font-weight:700}
/* 夜の点滅 */
.td-night{background:radial-gradient(ellipse at center,#18224a,#070b1e);border-radius:8px;padding:10px 12px;width:min(86vw,420px)}
.note .pv .td-paper,.note .pv .td-book,.note .pv .td-letter{width:min(92vw,430px)}
/* スマホ：パネルの内側に収める */
@media (max-width:640px){
  #panel{padding:10px 12px 8px}
  #panel .td-paper,#panel .td-book,#panel .td-letter,#panel .td-night,#panel .td-plate{width:calc(100vw - 58px)}
}
/* 背の低いスマホ：入力欄にパネルの下端が隠れないように詰める */
@media (max-width:640px) and (max-height:720px){
  #panel .cap{margin-top:3px;font-size:11px;line-height:1.3}
  .td-chart{width:min(84vw,38vh,360px)}
  .td-lockrow{margin-top:4px}.td-lockrow .dial{width:28px;height:32px;font-size:16px}.td-brass{font-size:12px;padding:2px 8px}
  .td-paper{padding:4px 8px}.td-rt b{font-size:15px}.td-rm{font-size:10px;line-height:1.28;padding-top:2px}.td-rsvg{width:92%;margin:0 auto}.td-rs{margin:0}
  .td-dt td{height:14px}.td-dt th{padding:0}.td-bh{margin-bottom:2px;padding-bottom:2px}.td-bf{margin-top:2px;padding-top:2px}
  .td-q1{margin-bottom:4px}.td-q1h{margin-bottom:3px}.td-plate.sm .td-tb th,.td-plate.sm .td-tb td{height:18px}.td-plate.sm .td-ps{line-height:1.3}.td-pn{margin-top:3px}
}
`;

/* ============ 場面の切り替え ============ */
// stage: 0 門 / 1 官舎 / 2 塔の扉 / 3 灯室 / 4 終幕
const LAYERS = ['lyTown', 'lyStorm', 'lyHouse', 'lyTower', 'lyLamp'];
const STAGE_LAYER = [null, 'lyHouse', 'lyTower', 'lyLamp', 'lyLamp'];
function setLayer(api, id) {
  LAYERS.forEach(l => { const g = api.$(l); if (g) g.style.display = 'none'; });
  if (id && api.$(id)) api.$(id).style.display = '';
}
function setTown(api, lit) {
  setLayer(api, 'lyTown');
  const b = api.$('twBeam'), t = api.$('twTorch');
  if (b) b.style.display = lit ? '' : 'none';
  if (t) t.style.display = lit ? 'none' : '';
}
function setSignal(api, beam, reply) {
  const b = api.$('lpBeam'), r = api.$('lpReply');
  if (b) b.style.display = beam ? '' : 'none';
  if (r) r.style.display = reply ? '' : 'none';
}
const applyStage = api => { setLayer(api, STAGE_LAYER[api.flags.stage || 0]); setSignal(api, false, false); };

Nazo.boot({
  id: 'toudai',
  title: '灯台守の最後の日誌',
  titleHTML: '灯台守の<br>最後の日誌',
  label: '謎解きノベル',
  minutes: '約20分',
  hashtag: '灯台守の最後の日誌',
  clearTitle: '九時の便り。',
  cardTitle: ['灯台守の', '最後の日誌'],
  cardTop: '#1b2550',
  cardBottom: '#070a18',
  workPage: '../../works/toudai.html',
  guideline: '../../streaming.html',
  bg: BG,
  chara: { name: 'コトネ', hair: 'pony', hairColor: '#3b2a26', outfit: 'coat', outfitColor: '#2f4763', accent: '#c9473a', accessory: 'clip' },
  hub: 'hub', hubBgm: 'mystery',
  css: CSS,
  panels: PANELS,
  notes: [
    { t: '灯台のしゃっくり', p: '毎晩九時ちょうど、鴎ヶ埼灯台の光が一分ほど、おかしな瞬き方をする。汐浦の町の人はそう呼んでいる。' },
    { t: '篝 源一郎からの絵はがき', p: '「門の合言葉は、下の光で」。', pv: 'postcard' },
    { t: '鴎ヶ埼 点滅表', p: '門柱の札。長い光の数で「行」、短い光の数で「段」を表す。\n昔、灯台守が漁師たちに教えていたものらしい。', pv: 'table' },
    { if: f => f.met, t: 'コトネ', p: '篝琴音。灯台守・篝源一郎の孫で、高校一年生。祖父は最後の点灯の夜に倒れ、町の高台の病院にいる。' },
    { if: f => f.s1, t: '門の合言葉', p: '解けた：「ほしかげ」――星影丸。十九年前に沈んだ、父の船の名前。' },
    { if: f => f.seen2 && !f.s2, t: 'コトネの自由研究', p: '小学四年の夏、九時ちょうどからの一分間に灯台が光ったところを塗った記録。', pv: 'research' },
    { if: f => f.s2, t: 'しゃっくりの光', p: '解けた：「げんき」――九時の灯台は、誰かに何かを知らせていた。' },
    { if: f => f.photoSeen, t: '机の写真立て', p: '船の上で笑う、若い男の人が二人。片方は紺の制帽。船名は「…げ丸」としか読めない。', pv: 'photo' },
    { if: f => f.seen3 && !f.s3, t: '一月の日誌', p: '天気欄には ○ ◎ ● の三つしかない。九日は、七海の成人式。あの日は大雪だった。', pv: 'diary' },
    { if: f => f.s3, t: '一月の日誌', p: '解けた：「はたち」――天気欄は、毎月、七海のことを知らせていた。' },
    { if: f => f.chartSeen || (f.stage || 0) >= 2, t: '官舎の海図', p: '灯台を中心に、方位の目盛り。鉛筆の線が港と、沖の「×　星影丸」へ引かれている。', pv: 'chart' },
    { if: f => (f.stage || 0) >= 2 && !f.s4, t: '塔の扉', p: '三桁の数字錠。真鍮の札に「友の方位」。', pv: 'q4' },
    { if: f => f.s4, t: '塔の扉', p: '解けた：「160」――星影丸のいた方位。' },
    { if: f => (f.stage || 0) >= 3, t: '今年の日誌の最後のページ', pv: 'lastpage' },
    { if: f => f.seen5 && !f.s5, t: '十九年前の十月三日', p: '星影丸が沈んだ夜。一分ごとの記録。この夜の天気欄は、ぜんぶ「●」。', pv: 'storm' },
    { if: f => f.s5, t: '航の最後の言葉', p: '「ムスメヲ タノム」' },
  ],
  setup(api) { applyStage(api); },
  onReset(api) { setTown(api, true); },
  onContinue(api) { applyStage(api); },
  drawCard(x) {
    // 右側に、夜の岬の灯台と光の帯
    const cx = 960, gy = 470;
    x.save();
    const rg = x.createRadialGradient(cx, 250, 10, cx, 250, 360);
    rg.addColorStop(0, 'rgba(255,240,190,.32)'); rg.addColorStop(1, 'rgba(255,240,190,0)');
    x.fillStyle = rg; x.fillRect(720, 0, 480, 630);
    x.fillStyle = 'rgba(255,242,196,.16)';
    x.beginPath(); x.moveTo(cx, 250); x.lineTo(720, 170); x.lineTo(720, 330); x.fill();
    x.beginPath(); x.moveTo(cx, 250); x.lineTo(1200, 205); x.lineTo(1200, 300); x.fill();
    x.fillStyle = 'rgba(255,246,220,.8)';
    const rnd = rngOf(9); for (let i = 0; i < 40; i++) { x.globalAlpha = .3 + rnd() * .6; x.fillRect(740 + rnd() * 440, 20 + rnd() * 180, 2, 2); }
    x.globalAlpha = 1;
    x.fillStyle = '#0b1230'; x.beginPath(); x.moveTo(780, 630); x.quadraticCurveTo(840, gy - 10, cx, gy - 20); x.quadraticCurveTo(1080, gy - 10, 1180, gy + 40); x.lineTo(1180, 630); x.fill();
    const tg = x.createLinearGradient(cx - 40, 0, cx + 40, 0); tg.addColorStop(0, '#9a94b0'); tg.addColorStop(.4, '#f4eee4'); tg.addColorStop(1, '#7a7490');
    x.fillStyle = tg; x.beginPath(); x.moveTo(cx - 42, gy - 18); x.lineTo(cx + 42, gy - 18); x.lineTo(cx + 26, 290); x.lineTo(cx - 26, 290); x.fill();
    x.fillStyle = '#2a2636'; x.fillRect(cx - 40, 282, 80, 9);
    x.fillStyle = '#fff1c4'; x.fillRect(cx - 24, 238, 48, 44);
    x.fillStyle = '#7a2f2c'; x.beginPath(); x.moveTo(cx - 30, 238); x.quadraticCurveTo(cx, 200, cx + 30, 238); x.fill();
    const lg = x.createRadialGradient(cx, 258, 4, cx, 258, 90); lg.addColorStop(0, 'rgba(255,244,200,.9)'); lg.addColorStop(1, 'rgba(255,244,200,0)');
    x.fillStyle = lg; x.fillRect(cx - 90, 168, 180, 180);
    x.strokeStyle = 'rgba(255,231,168,.45)'; x.lineWidth = 3;
    [[820, 560, 140], [880, 590, 180], [1000, 545, 120]].forEach(([sx, sy, w]) => { x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + w, sy); x.stroke(); });
    x.restore();
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    const stage = n => fx(() => { flags.stage = n; applyStage(api); });
    // 漢字・カタカナ・「を/お」・単独の濁点を吸収してひらがなに
    const kana = a => norm(String(a).normalize('NFKC').replace(/\s+(?=゙)/g, '').normalize('NFC')
      .replace(/星/g, 'ほし').replace(/影/g, 'かげ').replace(/丸/g, 'まる').replace(/元気/g, 'げんき')
      .replace(/二十歳|二十才|20歳|20才|20さい|二十/g, 'はたち')
      .replace(/娘/g, 'むすめ').replace(/頼/g, 'たの')).replace(/を/g, 'お').replace(/゙/g, '');

    return {
      start: [
        fx(() => { Audio.play('night'); flags.stage = 0; setTown(api, true); api.showChara(false); }),
        N('汐浦の町には、昔から「灯台のしゃっくり」という言葉がある。'),
        N('毎晩九時ちょうど。岬の灯台の光が、\n一分ほど、おかしな瞬き方をするのだ。'),
        N('子どものころ、わたしは窓からそれを見るのが好きだった。\n灯台が、何かしゃべっているみたいで。'),
        N('――その灯台が、先月、灯を消した。'),
        fx(() => { setLayer(api, 'lyStorm'); api.memory(true); }),
        N('十九年前の秋。父の漁船は、岬の沖で嵐に遭った。'),
        N('五歳のわたしだけが、明け方、岬の下の岩場で見つかった。\n父の上着にくるまって、救命いかだの中で。'),
        N('覚えているのは、まっ暗な海と――\nずっと話しかけてくるみたいに瞬く、光だけ。'),
        fx(() => { api.memory(false); setTown(api, true); }),
        N('あれから一度も、わたしは岬に近づかなかった。'),
        N('先週、知らない人から絵はがきが届いた。\n差出人は「鴎ヶ埼灯台　篝 源一郎」。'),
        N('「灯台は今月かぎりで、灯を消します。\nその前にいちど、来てください」'),
        N('消印は、十一月。\n……わたしは、間に合わなかった。'),
        fx(() => { Audio.play('mystery'); applyStage(api); }),
        N('十二月。冬の岬は、風の音しかしない。\n灯台の門には、錆びた錠がかかっていた。'),
        fx(() => { api.showChara(true); flags.met = true; }),
        S('surprise', 'あの……！\nもしかして、七海さん？', 'bounce'),
        S('normal', 'あたし、篝琴音です。灯台守の、孫。\nおじいちゃんに頼まれて、待ってました。'),
        S('worry', 'おじいちゃん、最後の点灯の夜に倒れちゃって。\n今は町の病院です。……あんまり、しゃべれなくて。'),
        S('think', '「七海さんが来たら、日誌を」って、それだけ。\nでも、門の合言葉はあたしも知らないんです。'),
        S('normal', 'おじいちゃん、「絵はがきを見ればわかる」って。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); applyStage(api); Audio.play('mystery'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          // 門
          { label: '🔒 門の錠をあける', to: 'q1', if: f => !f.stage },
          { label: '💬 コトネと話す', to: 'talkGate', if: f => !f.stage && !f.tG },
          // 官舎
          { label: '📈 机の前の画用紙を見る', to: 'q2', if: f => f.stage === 1 && !f.s2 },
          { label: '📚 日誌の棚を調べる', to: 'q3', if: f => f.stage === 1 && f.s2 },
          { label: '🖼 机の写真立てを見る', to: 'photo', if: f => f.stage === 1 || f.stage === 2 },
          { label: '🗺 壁の海図を見る', to: 'chart', if: f => f.stage === 1 || f.stage === 2 },
          { label: '💬 コトネと話す', to: 'talkHouse', if: f => f.stage === 1 && !f.tH },
          // 塔の扉
          { label: '🚪 塔の扉を調べる', to: 'q4', if: f => f.stage === 2 },
          { label: '💬 コトネと話す', to: 'talkTower', if: f => f.stage === 2 && !f.tT },
          // 灯室
          { label: '📓 第二十一冊を読む', to: 'q5', if: f => f.stage === 3 },
          { label: '✒ 今年の日誌の最後のページ', to: 'lastpage', if: f => f.stage === 3 },
          { label: '💬 コトネと話す', to: 'talkLamp', if: f => f.stage === 3 && !f.tL },
          // いつでも
          { label: '✉ 絵はがきを見る', to: 'postcard' },
          { label: '🪧 門柱の点滅表を見る', to: 'table' },
        ]},
      ],

      postcard: [
        fx(() => showPanel('postcard')),
        when(f => f.pcSeen, 'postcardRe', 'postcardFirst'),
      ],
      postcardFirst: [
        N('表は、夜の灯台の水彩画。\n光の帯が、海の上にまっすぐ伸びている。'),
        N('うらには、角ばった字。\nそして、長い線と点が、いくつかのかたまりに分けて書いてある。'),
        S('think', '線と点……。\n門柱の札に、似たようなのが描いてあった気がする。'),
        fx(() => flags.pcSeen = true),
        jump('hub'),
      ],
      postcardRe: [N('篝さんの絵はがき。\n「門の合言葉は、下の光で」。'), jump('hub')],

      table: [
        fx(() => { showPanel('table'); flags.tableSeen = true; }),
        S('normal', 'これ、昔おじいちゃんが漁師さんたちに教えてたやつです。\n無線が壊れても、灯りで灯台に話しかけられるようにって。'),
        S('think', '長い光がいくつかで「何行」、\n短い光がいくつかで「何段」……だったかな。'),
        jump('hub'),
      ],

      talkGate: [
        S('normal', 'おじいちゃん、四十年この灯台にいたんです。\n家には、ほとんど帰ってこなかった。'),
        S('worry', 'あたしの運動会も、卒業式も、一回も来なかった。\n……灯台のほうが、大事だったんだと思う。'),
        S('think', '病室も、窓から岬が見える部屋がいいって。\n最後まで、灯台のことばっかり。'),
        fx(() => flags.tG = true),
        jump('hub'),
      ],

      /* ---------- 謎1：絵はがきの光 ---------- */
      q1: [
        fx(() => { showPanel('q1'); flags.seen1 = true; }),
        when(f => f.q1intro, 'q1in', 'q1first'),
      ],
      q1first: [
        N('門の錠は、ひらがなを合わせる古いダイヤル式だった。'),
        S('think', '絵はがきの光の並びと、門柱の点滅表。\nこれで読めってことですよね。'),
        fx(() => flags.q1intro = true),
        jump('q1in'),
      ],
      q1in: [
        { t: 'input', id: 'q1', prompt: '門の合言葉は？',
          check: a => ['ほしかげ', 'ほしかけ', 'ほしかげまる', 'ほしかけまる'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n.includes('ほしかげ') || n.includes('ほしかけ')) return ['think', '「ほしかげ」は読めてると思います！\n錠には、その言葉だけを。'];
            if (n === 'ほしか' || n === 'ほしかけ゛') return ['think', 'あと少し！ 最後の、短い光ひとつだけのかたまりは……？'];
            if (n.startsWith('ほし')) return ['think', '「ほし」までは合ってると思います！\n続きのかたまりも、同じように。'];
            if (n.startsWith('ほ')) return ['think', '一文字目は合ってそう。'];
            return null;
          },
          hints: [
            '長い光の数が「行」、短い光の数が「段」。\nかたまりごとに、表で一文字ずつ読むんだと思う。',
            '最初のかたまりは、長い光が6つ、短い光が5つ。\n6番目の行の、5番目の段は……？',
            '「ほ」「し」「か」「け」、最後の短い光ひとつは「゛」。\n……ほ・し・か・げ？',
          ],
          wrong: ['……錠は、動かない。', 'ちがうみたい。かたまりを、ひとつずつ数えてみよう。'],
          ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { hidePanel(); Audio.sfx('unlock'); flash(); flags.s1 = true; }),
        N('「ほしかげ」――錠が、かちりと外れた。'),
        N('……ほしかげ。星影丸。\n十九年前に沈んだ、父の船の名前だ。'),
        S('surprise', 'え……七海さんの、お父さんの船？', 'bounce'),
        N('どうして、会ったこともない灯台守が、\nその名前を合言葉にしたのだろう。'),
        stage(1),
        N('門の奥の、灯台守が暮らした小さな官舎。\n部屋は、きちんと片づいていた。'),
        S('normal', 'おじいちゃんの部屋です。棚にあるのが、灯台日誌。\n毎日、天気とか風とか、ぜんぶ書くんだって。'),
        N('背表紙には「第一冊」から「第三十九冊」。\n四十年分の、日誌だ。'),
        S('worry', 'でも、今年の第四十冊だけ、ないんです。\nたぶん、灯室。最後の夜は、ずっと上にいたから。'),
        S('think', '塔の扉は、また別の鍵で……。\nひとまず、この部屋を見てみませんか。'),
        N('机の前の壁に、色あせた画用紙が一枚、画びょうで留めてあった。'),
        jump('hub'),
      ],

      /* ---------- 官舎 ---------- */
      photo: [
        fx(() => { showPanel('photo'); }),
        when(f => f.photoSeen, 'photoRe', 'photoFirst'),
      ],
      photoFirst: [
        N('船の上で、若い男の人が二人、肩を組んで笑っている。\n片方は、紺の制帽をかぶっていた。'),
        S('normal', '帽子のほうが、若いころのおじいちゃん。\nもう一人は……誰だろ。'),
        N('船の名前は、しぶきに隠れて「…げ丸」としか読めない。\n逆光で、もう一人の顔はよく見えなかった。'),
        fx(() => flags.photoSeen = true),
        jump('hub'),
      ],
      photoRe: [N('船の上で笑う、二人の男の人。\n「…げ丸」。'), jump('hub')],
      chart: [
        fx(() => { showPanel('chart'); }),
        when(f => f.chartSeen, 'chartRe', 'chartFirst'),
      ],
      chartFirst: [
        N('壁の海図。岬の灯台を中心に、\n方位の目盛りが円く描いてある。'),
        S('think', '灯台から、鉛筆の線が二本。\n港へ向かう線と……沖の、×印へ向かう線。'),
        N('×印のそばに、小さな赤い字。\n「星影丸　十月三日」。'),
        N('……父の船が、沈んだ場所だ。'),
        fx(() => flags.chartSeen = true),
        jump('hub'),
      ],
      chartRe: [N('官舎の海図。\n×印のそばに「星影丸　十月三日」。'), jump('hub')],
      talkHouse: [
        S('normal', 'おじいちゃん、無口で、こわい顔で。\nでも、町の漁師さんには、なぜか好かれてたんです。'),
        S('think', '七海さんは、おじいちゃんに会ったことあります？'),
        N('ない、と思う。\n……たぶん。'),
        fx(() => flags.tH = true),
        jump('hub'),
      ],

      /* ---------- 謎2：しゃっくりの記録 ---------- */
      q2: [
        fx(() => { showPanel('research'); flags.seen2 = true; }),
        when(f => f.q2intro, 'q2in', 'q2first'),
      ],
      q2first: [
        S('surprise', 'あ……これ、あたしの自由研究だ。'),
        S('think', '小四の夏休み。「灯台のしゃっくり」を毎晩見て、\n光ったところをストップウォッチで記録したの。'),
        S('sad', 'おじいちゃんに見せたら、何も言わなかったのに。\n……こんなところに、貼ってたんだ。'),
        S('normal', 'ふだんの灯台の光と、しゃっくりの光が、\nまざっちゃってるんだよね。'),
        fx(() => flags.q2intro = true),
        jump('q2in'),
      ],
      q2in: [
        { t: 'input', id: 'q2', prompt: 'しゃっくりの光が告げる言葉は？',
          check: a => ['げんき', 'けんき'].includes(kana(a)),
          near: a => {
            const n = kana(a);
            if (n.includes('げんき') || n.includes('けんき')) return ['think', '「げんき」は読めてる！\n答えは、その言葉だけでいいと思う。'];
            if (n.startsWith('こ')) return ['think', '最初のかたまり、短い光が多すぎないかな。\nふだんの灯台の光、まざってない？'];
            if (n.includes('けん') || n.includes('げん')) return ['think', 'あと少し！ 最後のかたまりも読んでみて。'];
            if (n.startsWith('け') || n.startsWith('げ')) return ['think', '一文字目は合ってそう！'];
            return null;
          },
          hints: [
            'ふだんの灯台は「15秒ごとに3回」光る。\nその光を消してから、残りを読めばいいのかも。',
            '0秒・15秒・30秒・45秒の、短い光3つずつがふだんの光。\n残りは4かたまり。点滅表で読んでみよう。',
            '長2・短4で「け」、短い光ひとつは「゛」、長い光ひとつだけは「ん」。\n……げ・ん・き？',
          ],
          wrong: ['……ちがうと思う。', 'うーん。ふだんの光と、しゃっくりの光を分けてみよう。'],
          ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s2 = true; }),
        S('surprise', '「げんき」……？', 'bounce'),
        S('think', '元気？ 誰が？\n……灯台が、誰かに「元気」って言ってたの？'),
        N('九時の灯台は、しゃっくりなんかじゃなかった。\n毎晩、誰かに何かを知らせていたのだ。'),
        S('worry', 'あたし、あの夏は毎晩見てた。\n八月は、ずっと同じ光り方だったんです。'),
        S('think', '……日誌に、何か書いてあるかも。\nおじいちゃん、何でも日誌に書く人だったから。'),
        jump('hub'),
      ],

      /* ---------- 謎3：一月の天気 ---------- */
      q3: [
        fx(() => { showPanel('diary'); flags.seen3 = true; }),
        when(f => f.q3intro, 'q3in', 'q3first'),
      ],
      q3first: [
        N('日誌を一冊抜いて、めくる。\n日付、天気、風向、風力、波。きちょうめんな字。'),
        S('worry', '……ねえ、七海さん。この日誌、変じゃないですか。'),
        S('think', 'この町、冬は雪ばっかりなのに。\n雪のマークが、一個もない。'),
        N('天気欄にあるのは、○と◎と●の三つだけ。\n四年前の一月のページで、手が止まった。'),
        N('九日――わたしの、成人式の日だ。\nあの日は大雪で、吹雪の中を式場まで歩いた。'),
        N('……式場のうしろのほうに、紺の帽子のおじいさんが、\n雪まみれで立っていたのを覚えている。'),
        S('normal', 'でも、天気の欄は「○」……晴れ、なんですよね。'),
        fx(() => flags.q3intro = true),
        jump('q3in'),
      ],
      q3in: [
        { t: 'input', id: 'q3', prompt: 'この一月の天気欄が告げる言葉は？',
          check: a => kana(a) === 'はたち' || kana(a) === '20',
          near: a => {
            const n = kana(a);
            if (n.includes('はたち')) return ['think', '「はたち」は読めてる！\n答えは、その言葉だけで。'];
            if (n === 'ちたは') return ['think', '文字は合ってる！ 読む順番は、一日から。'];
            if (n.startsWith('はた')) return ['think', 'あと一文字！'];
            if (n.startsWith('は')) return ['think', '一文字目は合ってそう！ 続きも同じように。'];
            if (n.includes('げんき')) return ['think', 'それはあたしの自由研究の言葉。\nこのページの天気欄は……？'];
            return null;
          },
          hints: [
            '天気の記号は三つだけ。点滅表の「長い光」「短い光」、\nそれと「字の区切り」も、ちょうど三つ……。',
            '「○」が続いて「●」で終わって、「◎」で区切られてる。\n○が長い光、●が短い光、◎が区切りかも。',
            '○6つと●1つで「は」、○4つと●1つで「た」……\n最後は「ち」。は・た・ち？',
          ],
          wrong: ['……ちがうみたい。', '記号の並び方、もう一回見てみよう。'],
          ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s3 = true; }),
        N('「はたち」。……二十歳。'),
        N('四年前の一月。\nわたしが、二十歳になった月だ。'),
        S('surprise', 'え、待って。それって……\n七海さんの、こと？', 'bounce'),
        N('六年前の八月のページを開く。\n天気欄は、やっぱり「げんき」と読めた。'),
        N('次の月も、その次の月も。入学、卒業、引っ越し。\nわたしの十九年が、天気のふりをして並んでいた。'),
        S('sad', 'おじいちゃん……十九年も、毎晩？\nどうして、七海さんのことを……誰に？'),
        N('答えは、たぶん一つしかない。\nでも、それを確かめるのがこわかった。'),
        S('think', '今年の日誌に、きっと全部書いてある。\n……塔に、上がりましょう。'),
        stage(2),
        N('官舎を出ると、日はとっぷりと暮れていた。\n白い塔の根もとに、鉄の扉。'),
        N('扉には、三桁の数字錠。\n真鍮の小さな札に「友の方位」と刻んである。'),
        S('worry', '友……？ おじいちゃんの、友だち？'),
        jump('hub'),
      ],

      /* ---------- 塔の扉 ---------- */
      talkTower: [
        S('sad', '十九年って、あたしが生まれる前からだ。\n毎晩、一回も休まずに？'),
        S('think', 'お正月も、台風の日も、九時はいつも上にいた。\n……あたし、それがずっと嫌だったんです。'),
        fx(() => flags.tT = true),
        jump('hub'),
      ],

      /* ---------- 謎4：友の方位 ---------- */
      q4: [
        fx(() => { showPanel('q4'); flags.seen4 = true; flags.chartSeen = true; }),
        when(f => f.q4intro, 'q4in', 'q4first'),
      ],
      q4first: [
        S('think', '方位って、海図で使うやつですよね。\n官舎の海図、持ってきました。'),
        N('海図の円い目盛りは、北が0。\n時計回りに、ぐるりと360まで。'),
        fx(() => flags.q4intro = true),
        jump('q4in'),
      ],
      q4in: [
        { t: 'input', id: 'q4', prompt: '扉の三桁の数字は？', inputmode: 'numeric',
          check: a => digits(String(a).replace(/百六十/g, '160').replace(/[〇零一二三四五六七八九]/g, c => '〇一二三四五六七八九'.indexOf(c) < 0 ? '0' : '〇一二三四五六七八九'.indexOf(c))) === '160',
          near: a => {
            const d = digits(a);
            if (/南|東|西|北/.test(a)) return ['think', '方角はたぶん合ってる！\nでも錠は、数字のダイヤルなんだよね。'];
            if (d === '150' || d === '170' || d === '165' || d === '155') return ['think', 'すごく惜しい！\n目盛りをもう一回、ひとつずつ数えてみて。'];
            if (d === '340') return ['think', 'それだと、向きが反対かも。\n灯台から、×印のほうへ。'];
            if (d === '320' || d === '330') return ['think', 'それは港への線だと思う。\n「友」がいるのは……？'];
            if (d === '230') return ['think', 'それはツバメ島の方位。\n「友」がいるのは……？'];
            if (d === '100') return ['think', 'それはかもめ岩……。'];
            return null;
          },
          hints: [
            'おじいちゃんの「友」……。\n写真の船の名前、「…げ丸」だったよね。',
            '海図の×印が、星影丸のいた場所。\n灯台からその×へ引いた線が、外の目盛りのどこに届くか。',
            '線は、150の目盛りの、ひとつ先。\n目盛りは10度ずつだから……160？',
          ],
          wrong: ['……開かない。', 'ちがうみたい。線と目盛り、もう一回見てみよう。'],
          ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { hidePanel(); Audio.sfx('unlock'); flash(); flags.s4 = true; }),
        N('一、六、〇。\n重い扉が、きしみながら開いた。'),
        S('sad', '星影丸のいた方位……。\nおじいちゃんの「友」って、七海さんのお父さんだったんだ。'),
        N('写真の、もう一人。\n父と灯台守が友だちだったなんて、知らなかった。'),
        stage(3),
        fx(() => Audio.play('night')),
        N('らせん階段をのぼりきると、\n大きなレンズが、暗いまま静かに立っていた。'),
        N('灯室だ。ガラスの向こうに、冬の夜の海。\n湾の向こうには、町の灯りが見える。'),
        N('レンズの脇の小さな机に、日誌が二冊。\n今年の第四十冊と――十九年前の、第二十一冊。'),
        fx(() => showPanel('lastpage')),
        N('第四十冊の、最後のページ。\n四十年分の日誌で、たった一行の、ふつうの文。'),
        S('think', '航……？'),
        N('父の名前だ。\n十九年前の十月三日は――星影丸が、沈んだ夜。'),
        jump('hub'),
      ],

      /* ---------- 灯室 ---------- */
      lastpage: [fx(() => showPanel('lastpage')), N('「七海さんへ　航の言葉は、第二十一冊の十月三日に」'), jump('hub')],
      talkLamp: [
        S('normal', 'ここから、町がぜんぶ見えるんです。\n学校も、港も、高台の病院も。'),
        S('think', 'おじいちゃんの病室は、あの病院の、\n上の段の、右から三つ目の窓。……もう寝てるかな。'),
        fx(() => flags.tL = true),
        jump('hub'),
      ],

      /* ---------- 謎5：航の言葉（最終） ---------- */
      q5: [
        fx(() => { Audio.play('tense'); showPanel('storm'); flags.seen5 = true; }),
        when(f => f.q5intro, 'q5in', 'q5first'),
      ],
      q5first: [
        N('第二十一冊、十月三日。\nその夜だけ、一分ごとの細かい記録が残っていた。'),
        N('ページのあいだに、封筒が一通。\n「七海さんへ　読み終えたら」。'),
        S('think', '「方位」は、沖に見えた灯りの方角……。\n風力と波の数字が、嵐の夜らしく大きいね。'),
        S('worry', 'でも天気は、ぜんぶ「●」。\nこの夜の天気欄は、暗号じゃないみたい。'),
        fx(() => flags.q5intro = true),
        jump('q5in'),
      ],
      q5in: [
        { t: 'input', id: 'q5', prompt: '父・航の、最後の言葉は？',
          check: a => kana(a) === 'むすめおたのむ',
          near: a => {
            const n = kana(a);
            if (n.includes('むすめおたの')) return ['sad', '……ちゃんと、読めてる。\n日誌の光のとおりの言葉で、答えよう。'];
            if (n === 'むすめたのむ') return ['sad', '……ほとんど、読めてる。\nでも、行をひとつ飛ばしてないかな。風力10の行。'];
            if (n.startsWith('むすめ')) return ['sad', '「むすめ」……。\n続きも、同じ方位の行だけを。'];
            if (n.startsWith('むす')) return ['think', 'そこまで合ってると思う。続きを。'];
            if (n.startsWith('む')) return ['think', '一文字目は、合ってると思う。'];
            if (/^[よふれへ]/.test(n)) return ['think', 'それ、港やツバメ島のほうの灯りの行も読んでない？'];
            return null;
          },
          hints: [
            'この夜、灯台が見た灯りは三つの方角から。\n星影丸の灯りは、どの方位だった？',
            '方位160の行だけを見て。\n風力が「長い光の数」、波が「短い光の数」だったら……？',
            '風力7・波3は「む」、風力3・波3は「す」……\nむ・す・め・を……。',
          ],
          wrong: ['……ちがうと思う。', 'どの行を読むか、もう一回考えてみよう。'],
          ok: 'q5ok' },
      ],
      q5ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s5 = true; Audio.play(null); }),
        N('「ムスメヲ　タノム」'),
        N('……娘を、頼む。'),
        N('あの夜、父は暗い海から、最後の灯りを振ったのだ。\n灯台に向かって。友だちに向かって。'),
        N('篝さんは、急いで光の数を書きとめた。\n手近な、風力と波の欄に。'),
        N('ページのいちばん下に、かすれた鉛筆の字。\n「〇五四〇　岩場ニテ救命いかだ発見。女児一名、無事」'),
        S('sad', 'おじいちゃんが……七海さんを、見つけたんだ。'),
        N('暗い海で、ずっと話しかけてきた光。\nあれは、この灯台だった。'),
        jump('ending'),
      ],
      ending: [
        fx(() => { Audio.play('ending'); showPanel('letter'); }),
        N('封筒の中には、便せんが一枚。'),
        N('航を助けられなかった、と。\nだから毎晩九時、父に、わたしのことを知らせてきた、と。'),
        N('入学式も、卒業式も、成人式の雪の日も。\n紺の帽子のおじいさんは、ずっと、うしろにいたのだ。'),
        S('tearsmile', '……おじいちゃん。\n運動会、ここから見てたんだ。'),
        S('sad', '一回も来ないって、ずっと怒ってたのに。\n……いちばんよく見える席、だって。'),
        fx(() => hidePanel()),
        N('時計を見る。八時五十八分。'),
        S('normal', '七海さん。\n……おじいちゃんの代わりに、送りませんか。'),
        N('レンズは、もう灯らない。\nでも机の上に、古い手提げの信号灯がひとつあった。'),
        N('方位、160。\n父のいる海へ向けて。'),
        fx(() => { setSignal(api, true, false); showPanel('send'); Audio.seq([67, 64, 67, 72], .5, 'harm'); }),
        N('九時。点滅表を思い出しながら、\nゆっくり、スイッチを押す。'),
        N('長く四つ、短く一つ。もう一度。\n短く一つ。長く一つ、短く二つ。長く七つ、短く一つ。'),
        N('「タダイマ」。'),
        N('十九年ぶりに、わたしは、この海に帰ってきた。'),
        fx(() => { hidePanel(); setSignal(api, false, true); }),
        S('surprise', '……七海さん、見て！ 町のほう！', 'bounce'),
        N('湾の向こう、高台の病院。\n上の段の、右から三つ目の窓で――小さな光が瞬いていた。'),
        fx(() => { showPanel('reply'); Audio.seq([72, 76, 79, 84], .45, 'box'); }),
        N('長く一つ、短く五つ。長く二つ、短く一つ。\n長く一つ、短く四つ。長く九つ、短く二つ。'),
        N('「オカエリ」。'),
        S('tearsmile', 'おじいちゃん……起きてる。\nずっと、見てたんだ。'),
        N('十九年間、父のかわりに、灯台が言いたかった言葉。\n……やっと、届いた。'),
        fx(() => { hidePanel(); api.showChara(false); setTown(api, false); Audio.play('night'); }),
        N('春。篝さんは、杖をついて退院した。\nわたしも、汐浦の町に戻ってきた。'),
        N('今も、この町には「灯台のしゃっくり」がある。'),
        N('毎晩九時。町はずれの小さな窓から、\n岬の沖へ向けて、懐中電灯がしゃっくりをする。'),
        N('窓辺には、おじいさんがひとりと、わたしと、\nときどき、高校生がひとり。'),
        fx(() => Audio.play('ending')),
        N('日誌は、わたしが引き継いだ。\n今月の天気欄には、晴れと雨と曇りで、こう書いた。'),
        N('「ゲンキ」。'),
        N('灯台守の最後の日誌は、まだ、続いている。'),
        { t: 'clear' },
      ],
    };
  },
});
