/* 迷子の宇宙飛行士 — シナリオ */

/* ============ 小道具 ============ */
let skSeed = 5;
const skRnd = () => (skSeed = (skSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;
const MONO = `font-family="ui-monospace,Menlo,Consolas,monospace"`;
let skU = 0;
const UID = () => 'skg' + (++skU); // パネル内のグラデーションIDの衝突よけ
const r1 = n => Math.round(n * 10) / 10;

/* ============ 謎のデータ ============ */
// 予備ビット：3×5の文字「C」「O」「2」を、1列あけて横に並べた 11×5 の絵（55ビット）
const FONT35 = {
  C: ['111', '100', '100', '100', '111'], O: ['111', '101', '101', '101', '111'], '2': ['111', '001', '111', '100', '111'],
  K: ['101', '101', '110', '101', '101'], A: ['010', '101', '111', '101', '101'], R: ['110', '101', '110', '101', '101'],
  I: ['111', '010', '010', '010', '111'], G: ['011', '100', '101', '101', '011'], T: ['111', '010', '010', '010', '010'],
};
const bitRows = word => [0, 1, 2, 3, 4].map(r => [...word].map(ch => FONT35[ch][r]).join('0'));
const BITS = bitRows('CO2').join('');            // 55個
// 照度センサー：「NAO OKITE」のモールス（1マス＝1秒。トン1・ツー3・間1・文字区切り3・言葉区切り7）
const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
function morseCells(words) {
  const c = [];
  words.forEach((w, wi) => {
    [...w].forEach((ch, ci) => {
      [...MORSE[ch]].forEach((s, si) => { for (let k = 0; k < (s === '.' ? 1 : 3); k++) c.push(1); if (si < MORSE[ch].length - 1) c.push(0); });
      if (ci < w.length - 1) c.push(0, 0, 0);
    });
    if (wi < words.length - 1) for (let k = 0; k < 7; k++) c.push(0);
  });
  while (c.length < 80) c.push(0); // くり返しの前の「言葉の区切り」
  return c;
}
const LIGHT = morseCells(['NAO', 'OKITE']);       // 73マス＋消灯7マス＝80秒

/* 星図（実在の星の位置。赤経[時]・赤緯[度]・等級） */
const STARS = [
  ['アルデバラン', 4.599, 16.51, .85, 1], ['エルナト', 5.438, 28.61, 1.65, 0], ['ζ', 5.627, 21.14, 3.0], ['ε', 4.477, 19.18, 3.5], ['γ', 4.330, 15.63, 3.65],
  ['δ', 4.382, 17.54, 3.8], ['θ', 4.478, 15.87, 3.4], ['λ', 4.011, 12.49, 3.4], ['ο', 3.413, 9.03, 3.6], ['ξ', 3.452, 9.73, 3.7],
  ['すばる', 3.791, 24.105, 2.87, 1], ['', 3.819, 24.05, 3.6], ['', 3.749, 24.11, 3.7], ['', 3.763, 24.37, 3.9], ['', 3.772, 23.95, 4.2], ['', 3.753, 24.47, 4.3],
  ['ハマル', 2.119, 23.46, 2.0, 1], ['メンカル', 3.038, 4.09, 2.5, 0],
  ['カペラ', 5.278, 46.0, .08, 1], ['', 5.992, 44.95, 1.9], ['', 5.995, 37.21, 2.6], ['', 4.950, 33.17, 2.7], ['', 5.032, 43.82, 3.0],
  ['ミルファク', 3.405, 49.86, 1.8, 0], ['アルゴル', 3.136, 40.96, 2.1, 0], ['', 3.902, 31.88, 2.85], ['', 3.964, 40.01, 2.9], ['', 3.983, 35.79, 4.0],
  ['ベテルギウス', 5.919, 7.41, .5, 1], ['', 5.419, 6.35, 1.6], ['', 5.585, 9.93, 3.4], ['', 5.533, -0.30, 2.2], ['', 5.604, -1.20, 1.7], ['', 5.679, -1.94, 1.8],
];
const CH = { ra0: 6.1, ra1: 2.3, dec0: 36, dec1: 2, k: 6, cx: Math.cos(20 * Math.PI / 180), ox: 6, oy: 6 };
const CHW = CH.ox * 2 + (CH.ra0 - CH.ra1) * 15 * CH.cx * CH.k, CHH = CH.oy * 2 + (CH.dec0 - CH.dec1) * CH.k;
const inChart = st => st[1] <= CH.ra0 && st[1] >= CH.ra1 && st[2] <= CH.dec0 && st[2] >= CH.dec1;
const chX = ra => CH.ox + (CH.ra0 - ra) * 15 * CH.cx * CH.k, chY = dec => CH.oy + (CH.dec0 - dec) * CH.k;
const SF = (() => { const a = STARS[0], b = STARS[10]; return { x: (chX(a[1]) + chX(b[1])) / 2, y: (chY(a[2]) + chY(b[2])) / 2 }; })(); // 視野の中心＝アルデバランとすばるの中点
const starR = m => Math.max(1.1, 4.4 - m * .9);

/* 軌道図（経度114〜150度・緯度12〜40度、1度＝7px の正距円筒図） */
const MP = { lon0: 114, lat0: 40, k: 7, ox: 6, oy: 6 };
const mx = lon => MP.ox + (lon - MP.lon0) * MP.k, my = lat => MP.oy + (MP.lat0 - lat) * MP.k;
const STN = [138.9, 34.6]; // 灯ヶ崎（架空）
const VEL = [3.1, 2.433];  // 1分あたりの移動（経度, 緯度）
const NRM = (() => { const L = Math.hypot(...VEL); return [VEL[1] / L, -VEL[0] / L]; })(); // 南東向きの法線
// 候補軌道：o=灯ヶ崎からの横ずれ（度、＋は南東）、tca=最接近（02:31からの分）
const TRACKS = { A: { o: 6.22, tca: 4, col: '#f2a24b' }, B: { o: -5.08, tca: 6, col: '#6fc3ff' }, C: { o: 0, tca: 6, col: '#c39bff' }, D: { o: 11, tca: 1, col: '#7be08a' } };
const trackAt = (k, t) => { const T = TRACKS[k]; return [STN[0] + T.o * NRM[0] + (t - T.tca) * VEL[0], STN[1] + T.o * NRM[1] + (t - T.tca) * VEL[1]]; };
const LAND = { A: ['04:07', '05:38', '07:11'], B: ['04:13', '05:46', '07:19'], C: ['04:09', '05:42', '07:15'], D: ['04:02', '05:35', '07:08'] };

/* 眠っているナオ（立ち絵の部品＋眠った顔）。id は立ち絵とぶつからないように付けかえる */
function naoSVG() {
  const face = `<path d="M112 153 Q124 147 137 151" stroke="#4a3328" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M188 153 Q176 147 163 151" stroke="#4a3328" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M112 182 Q125 192 138 182" stroke="#2a1838" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M188 182 Q175 192 162 182" stroke="#2a1838" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M113 184 l-4 3 M187 184 l4 3" stroke="#2a1838" stroke-width="2" stroke-linecap="round"/>
    <path d="M151.5 196.5 Q153 200.5 149.6 202.4" stroke="#e2a9a4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="116" cy="205" rx="14" ry="7" fill="#ff8a9a" opacity=".3"/><ellipse cx="184" cy="205" rx="14" ry="7" fill="#ff8a9a" opacity=".3"/>
    <path d="M145 216 Q150 219.5 155 216" stroke="#a24d55" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  return Nazo.charaSVG({ name: 'ナオ', hair: 'bob', hairColor: '#5a3a2a', outfit: 'hoodie', outfitColor: '#e8742a', accent: '#3d6fa8', accessory: 'none', eyeColor: '#5a3a2e' })
    .replace('<svg id="chara" viewBox="0 0 300 520"', '<svg x="684" y="40" width="292" height="506" viewBox="0 0 300 520"')
    .replace('<g id="face"></g>', `<g>${face}</g>`).replace('<g id="faceTop">', '<g>').replace(/id="shade"/, 'id="skNaoShade"');
}

/* ============ 背景（1600x900）：管制室／ひばりの船内／夜明けの海 ============ */
function makeBG() {
  skSeed = 5;
  /* ---- 管制室 ---- */
  let winStars = '';
  for (let i = 0; i < 90; i++) winStars += `<circle cx="${(36 + skRnd() * 360).toFixed(0)}" cy="${(136 + skRnd() * 320).toFixed(0)}" r="${(.6 + skRnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.3 + skRnd() * .6).toFixed(2)}"/>`;
  let moonGlit = '';
  for (let i = 0; i < 14; i++) { const y = 482 + i * 9, w = 10 + i * 5 + skRnd() * 10; moonGlit += `<rect x="${(318 - w / 2 + (skRnd() - .5) * 14).toFixed(0)}" y="${y}" width="${w.toFixed(0)}" height="2" rx="1" fill="#e9f0ff" opacity="${(.55 - i * .03).toFixed(2)}"/>`; }
  // ラックのLED
  let leds = '';
  for (let r = 0; r < 2; r++) for (let i = 0; i < 26; i++) {
    const x = 1418 + r * 92 + (i % 4) * 14, y = 150 + Math.floor(i / 4) * 52 + (i % 2) * 6, c = ['#58f0a0', '#58f0a0', '#ffb347', '#6fc3ff', '#ff6464'][Math.floor(skRnd() * 5)];
    leds += `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}"${skRnd() > .6 ? ' class="sk-led"' : ''} style="animation-delay:${(skRnd() * 3).toFixed(2)}s"/>`;
  }
  // 地球儀の経緯線
  let globe = '';
  for (let k = -2; k <= 2; k++) globe += `<ellipse cx="602" cy="292" rx="${Math.abs(118 * Math.sin((k * 30 + 90) * Math.PI / 180)).toFixed(0)}" ry="118" fill="none" stroke="#3f7fc0" stroke-width="1" opacity=".5"/>`;
  for (let k = -2; k <= 2; k++) { const y = 292 + k * 40, w = Math.sqrt(118 * 118 - (k * 40) ** 2); globe += `<line x1="${(602 - w).toFixed(0)}" y1="${y}" x2="${(602 + w).toFixed(0)}" y2="${y}" stroke="#3f7fc0" stroke-width="1" opacity=".5"/>`; }
  // 机の上の書類の行
  const lines = (x, y, n, w) => { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${y + i * 7}" width="${(w * (.5 + skRnd() * .5)).toFixed(0)}" height="2.4" fill="#8a8f9c" opacity=".7"/>`; return s; };
  // 端末の文字列
  const term = (x, y, n, w, c) => { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${y + i * 9}" width="${(w * (.3 + skRnd() * .7)).toFixed(0)}" height="3" rx="1" fill="${c}" opacity="${(.5 + skRnd() * .4).toFixed(2)}"/>`; return s; };

  const room = `<g id="skRoom">
    <rect width="1600" height="900" fill="url(#skWall)"/>
    <!-- 天井 -->
    <rect width="1600" height="74" fill="#0a101c"/>
    ${[[160, 420], [640, 960], [1180, 1440]].map(([a, b]) => `<rect x="${a}" y="28" width="${b - a}" height="10" rx="5" fill="#9fc6ff" opacity=".22"/><rect x="${a + 10}" y="31" width="${b - a - 20}" height="4" rx="2" fill="#dbeaff" opacity=".5"/>`).join('')}
    <rect y="72" width="1600" height="4" fill="#1f2a40"/>
    <!-- 窓：夜の岬（灯台とアンテナ） -->
    <rect x="22" y="118" width="394" height="500" rx="6" fill="#0b1220"/>
    <rect x="34" y="130" width="370" height="476" fill="url(#skWin)"/>
    ${winStars}
    <circle cx="318" cy="206" r="22" fill="#f4f1e0"/><circle cx="328" cy="200" r="20" fill="#16233f"/>
    <circle cx="318" cy="206" r="60" fill="url(#skMoonGlow)"/>
    <rect x="34" y="472" width="370" height="134" fill="url(#skSea)"/>
    ${moonGlit}
    <path d="M34 470 L34 606 L230 606 L214 560 L190 520 L160 500 L120 486 L80 476Z" fill="#05080f"/>
    <path d="M34 470 L80 476 L120 486 L160 500" stroke="#2b3a5c" stroke-width="2" fill="none"/>
    <!-- 灯台 -->
    <g class="sk-beamg"><path d="M118 352 L404 290 L404 420Z" fill="url(#skBeam)" class="sk-beam"/></g>
    <path d="M106 486 L112 372 L126 372 L132 486Z" fill="#dfe4ea"/><path d="M110 430 L128 430 L129 446 L109 446Z M111 398 L127 398 L127.6 412 L110.4 412Z" fill="#c0392b"/>
    <path d="M119 372 L126 372 L132 486 L123 486Z" fill="#000" opacity=".25"/>
    <rect x="108" y="366" width="22" height="7" fill="#2c3340"/><rect x="111" y="348" width="16" height="18" fill="#ffe7a0"/><circle cx="119" cy="357" r="13" fill="#fff3c2" opacity=".55"/>
    <path d="M108 348 L119 336 L130 348Z" fill="#2c3340"/><rect x="117.5" y="330" width="3" height="7" fill="#2c3340"/>
    <!-- パラボラアンテナ -->
    <g transform="translate(316 470)">
      <path d="M-20 0 L-10 -64 L10 -64 L20 0Z" fill="#141c2c"/><rect x="-34" y="-4" width="68" height="10" fill="#111827"/>
      <g transform="rotate(-32 0 -70)">
        <path d="M-74 -86 Q0 -30 74 -86 Q0 -60 -74 -86Z" fill="#c9d3e2"/><path d="M-74 -86 Q0 -30 74 -86" fill="none" stroke="#8a97ab" stroke-width="2"/>
        <path d="M-74 -86 Q0 -60 74 -86" fill="none" stroke="#eef3fa" stroke-width="1.6" opacity=".8"/>
        <path d="M-50 -70 L0 -150 L50 -70 M0 -54 L0 -150" stroke="#b3bdcc" stroke-width="2" fill="none"/><rect x="-6" y="-160" width="12" height="14" rx="2" fill="#dfe6ef"/>
        <circle cx="0" cy="-154" r="2.4" fill="#ff5a5a" class="sk-led"/>
      </g>
    </g>
    <rect x="34" y="364" width="370" height="8" fill="#0b1220"/><rect x="214" y="130" width="8" height="476" fill="#0b1220"/>
    <rect x="22" y="606" width="394" height="14" fill="#1a2335"/>
    <path d="M34 130 L120 130 L34 330Z" fill="#fff" opacity=".04"/>
    <!-- 時計：日本時間と世界時 -->
    <rect x="590" y="22" width="640" height="62" rx="8" fill="#070b14" stroke="#273554"/>
    <text x="606" y="44" font-size="12" fill="#7d8db0" ${FONT}>灯ヶ崎追跡局</text>
    <text x="640" y="70" font-size="15" fill="#9fb3d8" ${FONT} font-weight="700">JST</text>
    <text id="skJST" x="684" y="72" font-size="30" fill="#ffb35a" ${MONO} font-weight="700" letter-spacing="2" filter="url(#skGlowF)">00:40</text>
    <text x="930" y="70" font-size="15" fill="#9fb3d8" ${FONT} font-weight="700">UTC</text>
    <text id="skUTC" x="974" y="72" font-size="30" fill="#7fd8ff" ${MONO} font-weight="700" letter-spacing="2" filter="url(#skGlowF)">15:40</text>
    <text x="1120" y="44" font-size="11" fill="#55628a" ${FONT}>日本時間＝世界時＋9</text>
    <!-- ビデオウォール -->
    <rect x="436" y="96" width="948" height="388" rx="6" fill="#05080f" stroke="#1f2a40" stroke-width="3"/>
    <!-- 1: 軌道 -->
    <rect x="448" y="108" width="306" height="364" fill="url(#skScr)"/>
    <text x="462" y="130" font-size="13" fill="#7fb4ff" ${FONT} font-weight="700">ORBIT ／ 軌道</text>
    <circle cx="602" cy="292" r="118" fill="url(#skGlobe)"/>
    <path d="M540 230 Q560 214 590 222 Q612 230 606 252 Q596 270 570 266 Q548 262 540 230Z M630 300 Q660 290 676 312 Q682 340 660 352 Q636 350 630 330Z M560 320 Q570 312 586 322 Q590 340 576 346 Q560 340 560 320Z" fill="#2e6e5a" opacity=".55"/>
    ${globe}
    <ellipse cx="602" cy="292" rx="150" ry="52" fill="none" stroke="#ffd36b" stroke-width="1.6" stroke-dasharray="6 6" transform="rotate(-24 602 292)" opacity=".75"/>
    <g class="sk-q"><circle cx="724" cy="232" r="10" fill="#ff6a6a" opacity=".35"/><text x="724" y="238" text-anchor="middle" font-size="16" fill="#ffb0b0" ${FONT} font-weight="700">?</text></g>
    <text x="602" y="452" text-anchor="middle" font-size="12" fill="#6f86b5" ${FONT}>ひばり：位置不明</text>
    <!-- 2: 状態 -->
    <rect x="766" y="108" width="288" height="364" fill="url(#skScr)"/>
    <text x="910" y="146" text-anchor="middle" font-size="26" fill="#e6f0ff" ${MIN} font-weight="700" letter-spacing="6">ひばり</text>
    <text x="910" y="166" text-anchor="middle" font-size="11" fill="#7d8db0" ${MONO} letter-spacing="3">HB-1 ／ CREW 1</text>
    <g id="skLos"><rect x="806" y="184" width="208" height="46" rx="6" fill="#3a1016" stroke="#ff5a5a"/><text x="910" y="215" text-anchor="middle" font-size="22" fill="#ff7a7a" ${MONO} font-weight="700" letter-spacing="3" class="sk-blinkT">LOS 信号なし</text></g>
    <g id="skAosT" style="display:none"><rect x="806" y="184" width="208" height="46" rx="6" fill="#0d3324" stroke="#58f0a0"/><text x="910" y="215" text-anchor="middle" font-size="22" fill="#7dffbf" ${MONO} font-weight="700" letter-spacing="3">AOS 受信中</text></g>
    <path id="skWaveF" d="M786 280 L1034 280" stroke="#3f7fc0" stroke-width="2" fill="none"/>
    <path id="skWaveA" style="display:none" d="${(() => { let d = 'M786 280'; for (let x = 786; x < 1034; x += 12) d += ` L${x + 3} 280 L${x + 4} 262 L${x + 6} 298 L${x + 7} 280`; return d; })()}" stroke="#58f0a0" stroke-width="2" fill="none"/>
    <g ${FONT} font-size="13" fill="#9fb3d8">
      <text x="790" y="330">NAV</text><text x="1030" y="330" text-anchor="end" fill="#ffb35a">NC-07 ／ ?</text>
      <text x="790" y="356">O₂</text><text x="1030" y="356" text-anchor="end">— —</text>
      <text x="790" y="382">CO₂</text><text id="skCo2T" x="1030" y="382" text-anchor="end">— —</text>
      <text x="790" y="408">HR</text><text id="skHrT" x="1030" y="408" text-anchor="end">— —</text>
    </g>
    <rect x="790" y="426" width="240" height="6" rx="3" fill="#1d2a44"/><rect id="skCo2Bar" x="790" y="426" width="0" height="6" rx="3" fill="#ff8a5a"/>
    <!-- 3: スカイプロット -->
    <rect x="1066" y="108" width="306" height="364" fill="url(#skScr)"/>
    <text x="1080" y="130" font-size="13" fill="#7fb4ff" ${FONT} font-weight="700">SKY ／ 灯ヶ崎の空</text>
    ${[120, 80, 40].map(r => `<circle cx="1219" cy="296" r="${r}" fill="none" stroke="#3f7fc0" stroke-width="1" opacity=".55"/>`).join('')}
    <line x1="1099" y1="296" x2="1339" y2="296" stroke="#3f7fc0" opacity=".45"/><line x1="1219" y1="176" x2="1219" y2="416" stroke="#3f7fc0" opacity=".45"/>
    <g ${FONT} font-size="12" fill="#7d8db0" text-anchor="middle"><text x="1219" y="170">北</text><text x="1219" y="432">南</text><text x="1349" y="300">東</text><text x="1089" y="300">西</text></g>
    <path d="M1124 380 Q1200 300 1320 214" stroke="#ffd36b" stroke-width="1.6" fill="none" stroke-dasharray="4 5" opacity=".7"/>
    <path d="M1110 330 Q1180 250 1280 186" stroke="#ffd36b" stroke-width="1.2" fill="none" stroke-dasharray="4 5" opacity=".4"/>
    <circle cx="1219" cy="296" r="4" fill="#7fb4ff"/>
    <text x="1219" y="456" text-anchor="middle" font-size="12" fill="#6f86b5" ${FONT}>次のパスを予測中……</text>
    <rect id="skAosGlow" x="436" y="96" width="948" height="388" rx="6" fill="#58f0a0" opacity="0" class="sk-aosg" style="display:none"/>
    <!-- 右の壁：ラックと符号表 -->
    <rect x="1398" y="96" width="186" height="520" fill="#0a0f1a"/>
    ${[0, 1].map(r => `<rect x="${1406 + r * 92}" y="110" width="80" height="490" rx="4" fill="#121a2a" stroke="#22304a"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${1412 + r * 92}" y="${132 + i * 52}" width="68" height="40" rx="2" fill="#0d1422"/>`).join('')}`).join('')}
    ${leds}
    <g transform="translate(1260 504) rotate(-2)">
      <rect width="116" height="96" fill="#e9e1cc"/><rect width="116" height="16" fill="#3a4a6a"/><text x="58" y="12" text-anchor="middle" font-size="10" fill="#fff" ${FONT} font-weight="700">モールス符号表</text>
      ${Object.keys(MORSE).slice(0, 18).map((ch, i) => `<text x="${8 + (i % 3) * 38}" y="${30 + Math.floor(i / 3) * 12}" font-size="8" fill="#3a3a3a" ${MONO}>${ch} ${MORSE[ch].replace(/\./g, '·').replace(/-/g, '–')}</text>`).join('')}
    </g>
    <!-- 床と机 -->
    <rect y="616" width="1600" height="284" fill="#070a12"/>
    <path d="M-20 664 Q800 620 1620 664 L1620 720 Q800 676 -20 720Z" fill="url(#skDesk)"/>
    <path d="M-20 720 Q800 676 1620 720 L1620 900 L-20 900Z" fill="#0d1320"/>
    <path d="M-20 720 Q800 676 1620 720" stroke="#2f3d5c" stroke-width="3" fill="none"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="${120 + i * 118}" y="${760 + Math.abs(i - 5.5) * 4}" width="70" height="26" rx="4" fill="#141d30" stroke="#22304a"/><circle cx="${136 + i * 118}" cy="${773 + Math.abs(i - 5.5) * 4}" r="4" fill="${['#58f0a0', '#ffb347', '#6fc3ff'][i % 3]}" opacity=".7"/>`).join('')}
    <!-- 机の上のモニター -->
    ${[[300, 520, 'a'], [1080, 1300, 'b']].map(([a, b, k]) => `<rect x="${a}" y="500" width="${b - a}" height="140" rx="6" fill="#0a0f1a" stroke="#22304a" stroke-width="3"/><rect x="${a + 8}" y="508" width="${b - a - 16}" height="124" fill="#06130f"/>${term(a + 18, 520, 12, b - a - 40, k === 'a' ? '#58f0a0' : '#6fc3ff')}<rect x="${(a + b) / 2 - 10}" y="640" width="20" height="18" fill="#0a0f1a"/>`).join('')}
    <rect x="360" y="664" width="160" height="22" rx="3" fill="#1a2336"/><rect x="1120" y="664" width="160" height="22" rx="3" fill="#1a2336"/>
    <!-- コーヒー -->
    <g transform="translate(580 652)"><path d="M0 0 L30 0 L27 34 L3 34Z" fill="#e8e2d4"/><path d="M30 8 Q42 10 40 20 Q38 28 28 26" stroke="#e8e2d4" stroke-width="4" fill="none"/>
      <ellipse cx="15" cy="1" rx="15" ry="4" fill="#5a3a24"/><path d="M8 -6 Q4 -16 10 -24 M18 -6 Q14 -18 20 -28" stroke="#cfd6e4" stroke-width="2" fill="none" opacity=".45" class="sk-steam"/></g>
    <!-- 書類 -->
    <g transform="translate(980 672) rotate(4)"><rect width="74" height="50" fill="#e9e6dc"/>${lines(6, 8, 5, 60)}</g>
    <!-- 送信ボタン（赤いカバー） -->
    <g transform="translate(1340 660)"><rect x="-26" y="0" width="52" height="30" rx="4" fill="#1a2336" stroke="#2f3d5c"/><circle cx="0" cy="15" r="9" fill="#d23a3a" id="skUpBtn"/><path d="M-14 4 L14 4 L14 -6 L-14 -6Z" fill="#ff7a7a" opacity=".35"/><text x="0" y="44" text-anchor="middle" font-size="9" fill="#ff9a9a" ${FONT} font-weight="700">UPLINK</text></g>
    <!-- 卓上ライト -->
    <circle cx="200" cy="620" r="150" fill="url(#skLamp)"/>
    <g transform="translate(200 560)"><path d="M0 100 L0 20 L30 -10" stroke="#2b3346" stroke-width="5" fill="none"/><path d="M14 -24 L50 -4 L38 8Z" fill="#2b3346"/><ellipse cx="0" cy="102" rx="22" ry="6" fill="#1a2030"/></g>
    <rect width="1600" height="900" fill="url(#skVig)"/>
    <rect id="skAlert" width="1600" height="900" fill="#ff2a2a" opacity="0" style="mix-blend-mode:soft-light;pointer-events:none"/>
  </g>`;

  /* ---- ひばりの船内（想像） ---- */
  let cabStars = '';
  for (let i = 0; i < 40; i++) { const a = skRnd() * Math.PI * 2, r = skRnd() * 120; cabStars += `<circle cx="${(1180 + Math.cos(a) * r).toFixed(0)}" cy="${(300 + Math.sin(a) * r).toFixed(0)}" r="${(.6 + skRnd() * 1.3).toFixed(1)}" fill="#fff" opacity="${(.4 + skRnd() * .5).toFixed(2)}"/>`; }
  let cityL = '';
  for (let i = 0; i < 24; i++) cityL += `<circle cx="${(1080 + skRnd() * 120).toFixed(0)}" cy="${(360 + skRnd() * 60).toFixed(0)}" r="1.1" fill="#ffd27a" opacity="${(.4 + skRnd() * .5).toFixed(2)}"/>`;
  const cabin = `<g id="skCabin" style="display:none">
    <rect width="1600" height="900" fill="url(#skCab)"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${-100 + i * 420} 0 Q${100 + i * 420} 450 ${-100 + i * 420} 900" stroke="#2a3c4e" stroke-width="14" fill="none" opacity=".55"/>`).join('')}
    <rect x="0" y="0" width="1600" height="110" fill="#0e1822"/>
    <!-- 船内灯（点いたり消えたり） -->
    <rect x="360" y="96" width="880" height="14" rx="7" fill="#fff6d8" class="sk-morse"/>
    <rect x="0" y="0" width="1600" height="900" fill="url(#skCabLight)" class="sk-morse"/>
    <!-- 計器盤 -->
    <g transform="translate(280 190)">
      <path d="M0 0 L400 -20 L420 240 L10 250Z" fill="#1d2a36" stroke="#3a5066" stroke-width="3"/>
      ${[[30, 20], [150, 14], [270, 8]].map(([x, y]) => `<rect x="${x}" y="${y}" width="100" height="64" rx="4" fill="#06100c"/>${term(x + 8, y + 10, 5, 80, '#58f0a0')}`).join('')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${36 + i * 44}" y="${112 - i * 2}" width="20" height="30" rx="3" fill="#2a3a4a"/><rect x="${41 + i * 44}" y="${116 - i * 2}" width="10" height="12" rx="2" fill="${i % 3 ? '#9aa8b8' : '#ffb347'}"/>`).join('')}
      <g transform="translate(110 196)"><circle r="34" fill="#0a141c" stroke="#3a5066" stroke-width="3"/><circle r="22" fill="none" stroke="#5ff2ff" stroke-width="4" class="sk-eye"/><circle r="8" fill="#5ff2ff" opacity=".8" class="sk-eye"/><text y="52" text-anchor="middle" font-size="13" fill="#7fe8ff" ${MONO} font-weight="700">NC-07</text></g>
      <g transform="translate(300 196)">${[0, 1, 2].map(i => `<circle cx="${-40 + i * 40}" r="15" fill="#0a141c" stroke="#3a5066" stroke-width="2"/><line x1="${-40 + i * 40}" y1="0" x2="${-40 + i * 40 + 10}" y2="${-8 + i * 4}" stroke="#ff8a5a" stroke-width="2"/>`).join('')}</g>
    </g>
    <!-- 窓：地球のふち -->
    <circle cx="1180" cy="300" r="150" fill="#1d2a36" stroke="#3a5066" stroke-width="6"/>
    <circle cx="1180" cy="300" r="128" fill="#02040a"/>
    <clipPath id="skPort"><circle cx="1180" cy="300" r="128"/></clipPath>
    <g clip-path="url(#skPort)">${cabStars}<circle cx="1040" cy="560" r="260" fill="url(#skEarth)"/><circle cx="1040" cy="560" r="266" fill="none" stroke="#7fc8ff" stroke-width="8" opacity=".45"/>${cityL}</g>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<circle cx="${(1180 + Math.cos(a) * 140).toFixed(0)}" cy="${(300 + Math.sin(a) * 140).toFixed(0)}" r="4" fill="#5a7088"/>`; }).join('')}
    <!-- 手すりとケーブル -->
    <rect x="720" y="150" width="14" height="300" rx="7" fill="#e0b13a"/><rect x="1380" y="500" width="160" height="14" rx="7" fill="#e0b13a"/>
    <path d="M300 520 Q420 600 380 760 M340 520 Q500 640 420 900" stroke="#11181f" stroke-width="6" fill="none"/>
    <!-- 寝袋のナオ（立ち絵の部品を流用し、眠った顔に） -->
    ${naoSVG()}
    <g transform="translate(830 180)">
      <path d="M-92 170 Q-100 400 -70 700 L70 700 Q100 400 92 170 Q80 128 0 126 Q-80 128 -92 170Z" fill="#3b6fb0" stroke="#24486e" stroke-width="3"/>
      <path d="M-94 260 L94 260 M-98 420 L98 420 M-88 580 L88 580" stroke="#ffcf5a" stroke-width="11"/>
      <path d="M-94 260 L94 260 M-98 420 L98 420 M-88 580 L88 580" stroke="#c99a2a" stroke-width="2" transform="translate(0 6)" opacity=".6"/>
      <path d="M20 170 L20 690" stroke="#2a5486" stroke-width="3" stroke-dasharray="8 6"/>
      <path d="M-92 170 Q-60 206 0 208 Q60 206 92 170 Q80 136 0 134 Q-80 136 -92 170Z" fill="#4a80c4" stroke="#24486e" stroke-width="2"/>
      <path d="M-60 300 Q-70 450 -50 640" stroke="#2a5486" stroke-width="2" fill="none" opacity=".5"/><path d="M58 300 Q70 450 52 640" stroke="#2a5486" stroke-width="2" fill="none" opacity=".5"/>
      <g ${FONT} font-size="22" fill="#cfe6ff" opacity=".7" class="sk-zz"><text x="78" y="20">z</text><text x="98" y="-6" font-size="28">z</text></g>
    </g>
    <!-- ただよう写真（ふたりの訓練生） -->
    <g transform="translate(560 560) rotate(-14)" class="sk-float">
      <rect width="120" height="90" fill="#f4f0e6"/><rect x="8" y="8" width="104" height="62" fill="#7aa6c8"/><rect x="8" y="52" width="104" height="18" fill="#3a6a8a"/>
      <circle cx="44" cy="32" r="8" fill="#f4d9c6"/><path d="M34 52 Q44 38 54 52Z" fill="#e8742a"/><path d="M36 30 Q44 18 52 30" fill="#3a2a24"/>
      <circle cx="76" cy="32" r="8" fill="#f4d9c6"/><path d="M66 52 Q76 38 86 52Z" fill="#e8742a"/><path d="M67 30 Q76 18 85 30 L85 38 Q76 34 67 38Z" fill="#1f2333"/><rect x="70" y="30" width="5" height="3" fill="none" stroke="#222" stroke-width="1"/><rect x="77" y="30" width="5" height="3" fill="none" stroke="#222" stroke-width="1"/>
      <text x="60" y="84" text-anchor="middle" font-size="9" fill="#555" ${FONT}>訓練所にて N &amp; S</text>
    </g>
    <path d="M620 560 Q660 500 720 470" stroke="#9aa8b8" stroke-width="2" fill="none" stroke-dasharray="3 4"/>
    <rect width="1600" height="900" fill="url(#skVig)"/>
  </g>`;

  /* ---- 夜明けの海（回収海域） ---- */
  let waves = '';
  for (let i = 0; i < 40; i++) { const y = 600 + skRnd() * 300, x = skRnd() * 1600, w = 20 + skRnd() * 60; waves += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(w / 2).toFixed(0)} -4 ${w.toFixed(0)} 0" stroke="#ffd7a8" stroke-width="2" fill="none" opacity="${(.15 + skRnd() * .3).toFixed(2)}"/>`; }
  let glitter = '';
  for (let i = 0; i < 26; i++) { const y = 572 + i * 12, w = 30 + i * 9; glitter += `<rect x="${(1000 - w / 2 + (skRnd() - .5) * 30).toFixed(0)}" y="${y}" width="${w.toFixed(0)}" height="3" rx="1.5" fill="#ffe2b0" opacity="${(.7 - i * .022).toFixed(2)}"/>`; }
  let dawnStars = '';
  for (let i = 0; i < 40; i++) dawnStars += `<circle cx="${(skRnd() * 1600).toFixed(0)}" cy="${(skRnd() * 260).toFixed(0)}" r="${(.6 + skRnd() * 1.2).toFixed(1)}" fill="#fff" opacity="${(.2 + skRnd() * .5).toFixed(2)}"/>`;
  const gores = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a0 = Math.PI + i * Math.PI / 8, a1 = a0 + Math.PI / 8; const p = a => `${(Math.cos(a) * 130).toFixed(1)} ${(Math.sin(a) * 74).toFixed(1)}`; return `<path d="M0 0 L${p(a0)} A130 74 0 0 1 ${p(a1)}Z" fill="${i % 2 ? '#fdf6ec' : '#f2732e'}"/>`; }).join('');
  const dawn = `<g id="skDawn" style="display:none">
    <rect width="1600" height="900" fill="url(#skDawnSky)"/>
    ${dawnStars}
    <circle cx="1000" cy="572" r="170" fill="url(#skSunGlow)"/>
    <path d="M920 572 A80 80 0 0 1 1080 572Z" fill="#ffd18a"/>
    ${[[200, 300, 260], [1240, 240, 300], [640, 380, 220]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .12}" fill="#f6b38a" opacity=".35"/><ellipse cx="${x + 30}" cy="${y + 8}" rx="${w * .7}" ry="${w * .07}" fill="#8a6a9a" opacity=".3"/>`).join('')}
    <rect y="572" width="1600" height="328" fill="url(#skDawnSea)"/>
    ${glitter}${waves}
    <!-- 回収船 -->
    <g transform="translate(420 600)"><path d="M-120 0 L130 0 L110 26 L-100 26Z" fill="#1f2438"/><rect x="-40" y="-34" width="80" height="34" fill="#252b42"/><rect x="-20" y="-60" width="34" height="26" fill="#2b3250"/><rect x="-6" y="-84" width="4" height="24" fill="#2b3250"/>
      ${[-30, -12, 6, 24].map(x => `<rect x="${x}" y="-26" width="10" height="8" fill="#ffd27a" opacity=".85"/>`).join('')}<circle cx="-4" cy="-86" r="3" fill="#ff5a5a" class="sk-led"/></g>
    <!-- パラシュートとひばり -->
    <g transform="translate(900 150)" class="sk-chute">
      ${gores}
      <ellipse cx="0" cy="0" rx="130" ry="13" fill="#b9541f"/><ellipse cx="0" cy="-2" rx="122" ry="8" fill="#e8d6c4" opacity=".55"/>
      <path d="M-130 0 L-12 196 M-70 50 L-6 196 M0 74 L0 196 M70 50 L6 196 M130 0 L12 196" stroke="#f4e6d8" stroke-width="1.4" opacity=".8"/>
      <path d="M-24 196 L24 196 L32 240 L-32 240Z" fill="#e4e7ee"/><path d="M-32 240 L32 240 L36 252 L-36 252Z" fill="#5a4a3a"/><path d="M-10 206 L10 206 L12 222 L-12 222Z" fill="#3a6a9a"/>
      <text x="0" y="234" text-anchor="middle" font-size="9" fill="#3a4a6a" ${FONT} font-weight="700">ひばり</text>
    </g>
    <!-- かもめ -->
    ${[[300, 200], [340, 180], [1300, 330]].map(([x, y]) => `<path d="M${x - 14} ${y} q7 -8 14 0 q7 -8 14 0" stroke="#2a2440" stroke-width="2.4" fill="none"/>`).join('')}
    <rect width="1600" height="900" fill="url(#skVig)" opacity=".6"/>
  </g>`;

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="skWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1322"/><stop offset="1" stop-color="#141e34"/></linearGradient>
    <linearGradient id="skWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040812"/><stop offset=".7" stop-color="#101d3a"/><stop offset="1" stop-color="#1f2c52"/></linearGradient>
    <linearGradient id="skSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16244a"/><stop offset="1" stop-color="#050a18"/></linearGradient>
    <radialGradient id="skMoonGlow"><stop offset="0" stop-color="#e9f0ff" stop-opacity=".35"/><stop offset="1" stop-color="#e9f0ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="skBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c2" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c2" stop-opacity="0"/></linearGradient>
    <linearGradient id="skScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1830"/><stop offset="1" stop-color="#06101f"/></linearGradient>
    <radialGradient id="skGlobe" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#1d4a80"/><stop offset="1" stop-color="#0a1a36"/></radialGradient>
    <linearGradient id="skDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3550"/><stop offset="1" stop-color="#18213a"/></linearGradient>
    <radialGradient id="skLamp"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".32"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
    <radialGradient id="skVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#02040a" stop-opacity="0"/><stop offset="1" stop-color="#02040a" stop-opacity=".7"/></radialGradient>
    <filter id="skGlowF" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="skCab" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2a3e50"/><stop offset="1" stop-color="#0c141c"/></radialGradient>
    <radialGradient id="skCabLight" cx=".5" cy=".1" r=".7"><stop offset="0" stop-color="#fff2c8" stop-opacity=".28"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="skEarth" cx=".55" cy=".2" r=".7"><stop offset="0" stop-color="#5fa8e8"/><stop offset=".5" stop-color="#1f5a9a"/><stop offset="1" stop-color="#0a2246"/></radialGradient>
    <linearGradient id="skDawnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a3c"/><stop offset=".38" stop-color="#4b3f78"/><stop offset=".62" stop-color="#c76f7a"/><stop offset=".8" stop-color="#f6a66a"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
    <linearGradient id="skDawnSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5a8a"/><stop offset=".3" stop-color="#2e3466"/><stop offset="1" stop-color="#121633"/></linearGradient>
    <radialGradient id="skSunGlow"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
  </defs>
  ${room}${cabin}${dawn}
</svg>`;
}

/* ============ 立ち絵：当直主任のチハヤ（局のジャケットとヘッドセットを重ねる） ============ */
const JACKET = `<g id="sk-jk">
  <path d="M70 520 L84 304 Q90 272 124 263 Q136 292 143 318 L144 520Z" fill="#26344f" stroke="#141c2c" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M230 520 L216 304 Q210 272 176 263 Q164 292 157 318 L156 520Z" fill="#202c45" stroke="#141c2c" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M124 263 Q114 256 119 244 Q134 251 146 262 L143 302 Q134 285 124 263Z" fill="#33446a" stroke="#141c2c" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M176 263 Q186 256 181 244 Q166 251 154 262 L157 302 Q166 285 176 263Z" fill="#2b3a5a" stroke="#141c2c" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M143.5 318 L144 520 M156.5 318 L156 520" stroke="#9aa6bb" stroke-width="1.6" stroke-dasharray="2.5 2" opacity=".8"/>
  <path d="M98 312 Q106 400 102 520 M202 312 Q194 400 198 520" stroke="#141c2c" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M202 312 Q194 400 198 520 L232 520 L216 304Z" fill="#0d1424" opacity=".28"/>
  <path d="M75 430 L101 432 L101 442 L74 440Z M225 430 L199 432 L199 442 L226 440Z" fill="#7fd8ff" opacity=".7"/>
  <g transform="translate(184 336)"><circle r="14" fill="#16213a" stroke="#e8a33a" stroke-width="2.4"/><path d="M-3 9 L-2 -3 L2 -3 L3 9Z" fill="#f4f1e6"/><rect x="-2.6" y="-7.5" width="5.2" height="4.5" fill="#ffd36b"/><path d="M3 -6 L12 -10 L12 -1Z" fill="#ffd36b" opacity=".7"/><circle cx="-7" cy="-6" r="1" fill="#fff"/><circle cx="-9" cy="2" r=".8" fill="#fff"/></g>
  <path d="M134 262 Q124 300 118 338 M166 262 Q142 304 128 338" stroke="#e8a33a" stroke-width="2.4" fill="none"/>
  <g transform="translate(104 336) rotate(-4)"><rect width="34" height="45" rx="3" fill="#f4f6fa" stroke="#9aa6bb"/><rect width="34" height="9" rx="2" fill="#3d6fa8"/>
    <text x="17" y="7" text-anchor="middle" font-size="5.4" fill="#fff" font-weight="700" font-family="'Zen Maru Gothic',sans-serif">灯ヶ崎追跡局</text>
    <rect x="3.5" y="12" width="12" height="15" fill="#c9d3e2"/><circle cx="9.5" cy="17.5" r="3" fill="#7a8aa8"/><path d="M4.5 27 Q9.5 21 14.5 27Z" fill="#7a8aa8"/>
    <text x="25.5" y="19.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#222" font-family="'Shippori Mincho',serif">千早</text><text x="25.5" y="27" text-anchor="middle" font-size="6.4" font-weight="700" fill="#222" font-family="'Shippori Mincho',serif">空</text>
    <text x="17" y="38.5" text-anchor="middle" font-size="4.3" fill="#555" font-family="'Zen Maru Gothic',sans-serif">CHIHAYA SORA</text></g>
  <path d="M162 442 L196 442 L196 472 L162 472Z" fill="none" stroke="#141c2c" stroke-width="1.6" opacity=".8"/>
</g>`;
const HEADSET = `<g id="sk-hs">
  <path d="M86 176 C80 16 220 16 214 176" fill="none" stroke="#262b36" stroke-width="7" stroke-linecap="round"/>
  <path d="M93 150 C90 42 150 30 186 44" fill="none" stroke="#6a7386" stroke-width="1.8" opacity=".7" stroke-linecap="round"/>
  <ellipse cx="87" cy="184" rx="12" ry="17" fill="#262b36" stroke="#12151b" stroke-width="1.5"/><ellipse cx="85" cy="183" rx="6.5" ry="10.5" fill="#3d4452"/>
  <ellipse cx="213" cy="184" rx="12" ry="17" fill="#262b36" stroke="#12151b" stroke-width="1.5"/><ellipse cx="215" cy="183" rx="6.5" ry="10.5" fill="#3d4452"/>
  <circle cx="82" cy="176" r="1.8" fill="#6ff2ff"/>
  <path d="M93 196 Q100 228 130 225" stroke="#262b36" stroke-width="3.2" fill="none" stroke-linecap="round"/><ellipse cx="133" cy="225" rx="5" ry="4" fill="#12151b"/>
</g>`;
const CHARA_OPT = { name: 'チハヤ', hair: 'long', hairColor: '#252a3a', outfit: 'blazer', outfitColor: '#2c3a58', accent: '#e39b3b', accessory: 'glasses', eyeColor: '#3b4c72', glassesColor: '#2a2f3a' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT)
  .replace('<ellipse cx="150" cy="168"', JACKET + '<ellipse cx="150" cy="168"')
  .replace('<g id="faceTop">', '<g id="faceTop">' + HEADSET);

/* ============ パネル ============ */
const pad2 = n => String(n).padStart(2, '0');
const hms = s => { s = ((s % 86400) + 86400) % 86400; return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`; };
const T0 = 15 * 3600 + 58 * 60 + 20; // パス1の最初の受信（UTC 15:58:20）

const MEMOS = {
  1: { no: '01', when: '飛行1日目　06:12 UTC', lines: ['ソラ、聞こえる？　軌道に乗ったよ。', '窓の外、地球がすごく青い。……見せたかったな。', 'これから毎日、こうして話しかけるね。', '返事は、まだできなくていいから。'] },
  2: { no: '07', when: '飛行2日目　11:05 UTC', lines: ['ソラ、ドット絵のゲームをしよう。', '方眼のマスを、左上から右へ、一行ずつ。塗ったマスは1、白いマスは0。', '何マスで折り返すかは、言わなくても当てられるように、マスの数を「ふたつの数のかけ算」でしか作れない数にするの。', '35マスなら、5マスずつ7行か、7マスずつ5行。どっちかで、絵になる。', '……ソラなら、すぐ覚えちゃうね。'] },
  3: { no: '12', when: '飛行3日目　15:40 UTC', lines: ['ソラ、迷子になったら、どうする？', '真上の星を見るの。真上にある星の「赤緯」――星図の横線の数字が、そのまま、いまいる場所の緯度。', '……これ、チハヤの受け売り。', '経度は、だめ。正確な時計がないと、わからないの。', 'だから迷子になったら、時計を持ってる人に聞くこと。'] },
  4: { no: '16', when: '飛行4日目　13:02 UTC', lines: ['ソラ、今日も計算ありがとう。', '今夜は眠れそうにないから、お薬をもらったの。', 'ソラは眠らなくていいね。……ちょっと、うらやましい。', 'おやすみ、ソラ。また明日。', '――記録ここまで――'] },
  5: { no: '09', when: '飛行2日目　20:30 UTC', lines: ['ソラ、光で話すゲーム。モールスっていうの。', '短く光ればトン、長く光ればツー。ツーは、トン三つぶんの長さ。', '光と光のあいだは、トン一つぶん消す。文字の区切りは三つぶん、言葉の区切りは七つぶん。', 'アルファベットで送るから、日本語はローマ字にしてね。'] },
};
function memoPanel(n) {
  const m = MEMOS[n];
  skSeed = 100 + n * 17;
  let wave = '';
  for (let i = 0; i < 60; i++) { const h = 3 + skRnd() * (i % 9 < 6 ? 16 : 5); wave += `<rect x="${i * 5}" y="${(20 - h / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.5" fill="#7fd8ff" opacity="${(.45 + skRnd() * .5).toFixed(2)}"/>`; }
  return `<div class="sk-memo"><div class="mh"><span class="rec">● 音声メモ</span><b>MEMO ${m.no}</b><span class="wh">${m.when}</span></div>
    <svg viewBox="0 0 300 40" width="100%" style="display:block;margin:4px 0 6px">${wave}</svg>
    <div class="mt">${m.lines.map(l => `<p>${l.startsWith('――') ? `<i>${l}</i>` : `「${l}」`}</p>`).join('')}</div>
    <div class="mf">七瀬ナオ飛行士の私的な音声メモ（自動の文字起こし）</div></div>`;
}

const PANELS = {
  ship: () => `<div class="sk-doc"><div class="dh"><svg viewBox="0 0 60 40" width="46" height="30"><path d="M18 34 L30 6 L42 34Z" fill="#e4e7ee" stroke="#8a97ab"/><path d="M14 34 L46 34 L48 38 L12 38Z" fill="#5a4a3a"/><rect x="26" y="16" width="8" height="6" rx="1" fill="#3a6a9a"/><path d="M30 6 L30 1" stroke="#8a97ab"/></svg>
      <div><b>有人試験機「ひばり」HB-1</b><small>試験飛行 5日間（現在4日目）</small></div></div>
    <dl><dt>乗員</dt><dd>七瀬ナオ飛行士（1名）</dd>
      <dt>軌道</dt><dd>高度 約400km・約93分で地球を一周</dd>
      <dt>計算機</dt><dd>航法支援計算機 NC-07（学習機能つき）。船の位置と時刻を計算し、乗員を手伝う</dd>
      <dt>空気</dt><dd>CO2吸収装置。故障時は予備の吸収缶に<u>手で</u>交換</dd>
      <dt>帰還</dt><dd>逆噴射 → パラシュートで海に着水。無人帰還モードあり（指令が必要）</dd></dl></div>
    <div class="cap">中央管制から届いた、ひばりの資料</div>`,
  spec: () => `<div class="sk-doc"><div class="dh"><svg viewBox="0 0 40 40" width="30" height="30"><circle cx="20" cy="22" r="4" fill="#3d6fa8"/><path d="M12 14 Q20 6 28 14 M7 9 Q20 -3 33 9" stroke="#3d6fa8" stroke-width="2.4" fill="none"/><path d="M20 26 L14 38 M20 26 L26 38" stroke="#3d6fa8" stroke-width="2"/></svg>
      <div><b>ひばり 非常用ビーコン 仕様</b><small>周波数 437.4500 MHz ／ 5秒ごとに1パケット</small></div></div>
    <dl><dt>SCLK</dt><dd>船内時計。計算機が起動してからの<u>秒数</u>。電源が一瞬でも落ちると、0から数えなおす</dd>
      <dt>BAT</dt><dd>電池の電圧（V）</dd>
      <dt>AUX</dt><dd>予備のセンサー欄（用途の割り当てなし）</dd>
      <dt>HR</dt><dd>乗員の心拍（回／分）</dd>
      <dt>SPR</dt><dd>予備ビット。ふだんは常に 0</dd></dl>
    <div class="nt">※ 灯ヶ崎の受信記録の時刻は、すべて世界時（UTC）。日本時間＝UTC＋9時間</div></div>
    <div class="cap">ビーコンの仕様書（抜粋）</div>`,
  roster: () => `<div class="sk-doc roster"><div class="rt">灯ヶ崎追跡局　当直表</div>
    <table><tr><th>日付</th><td>12月5日（夜）〜6日（朝）</td></tr><tr><th>当直主任</th><td>千早 空</td></tr><tr><th>管制官</th><td>新人（研修二週目）</td></tr><tr><th>備考</th><td>灯台の点検 06:30</td></tr></table></div>
    <div class="cap">壁の当直表</div>`,
  log1: api => {
    const row = i => `<tr><td>${hms(T0 + i * 5)}</td><td>${String(7880 + i * 5).padStart(7, '0')}</td><td>${i < 5 ? '27.9' : '27.8'}</td><td>${i < 50 ? 202 : 203}</td><td>${[52, 52, 52, 51, 51, 52, 52][i % 7] || 52}</td><td class="b">${i < 55 ? BITS[i] : 0}</td></tr>`;
    const dots = '<tr class="gap"><td>⋮</td><td>⋮</td><td></td><td></td><td></td><td>⋮</td></tr>';
    return `<div class="sk-term"><div class="th"><span>RX LOG ／ パス1</span><span>437.4500 MHz</span></div>
      <table><tr><th>受信(UTC)</th><th>SCLK</th><th>BAT</th><th>AUX</th><th>HR</th><th>SPR</th></tr>
      ${[0, 1, 2, 3, 4, 5].map(row).join('')}${dots}${[54, 55].map(row).join('')}${dots}
      <tr><td>16:07:40</td><td>0008440</td><td>27.8</td><td>203</td><td>50</td><td class="b">0</td></tr></table>
      <div class="tf">16:07:45 以降、受信なし（LOS）${api.flags.q1 ? '　／　異常発生 22:47（日本時間）' : ''}</div></div>
      <div class="cap">一回目のパスで受信したビーコン（時刻は世界時）</div>`;
  },
  bits: () => `<div class="sk-term bitsw"><div class="th"><span>SPR（予備ビット）</span><span>受信順・10個ずつ表示</span></div>
      <div class="bg">${[...BITS].map((b, i) => `<span class="${b === '1' ? 'on' : ''}"><i>${i + 1}</i>${b}</span>`).join('')}</div>
      <div class="tf">56個めからは、ずっと 0 にもどった</div></div>
    <div class="cap">パス1のあいだに届いた、予備ビット 55個</div>`,
  memo1: () => memoPanel(1), memo2: () => memoPanel(2), memo3: () => memoPanel(3), memo4: () => memoPanel(4), memo5: () => memoPanel(5),
  life: api => {
    const f = api.flags, X = h => 34 + h / 9 * 258, Y = v => 128 - v / 7 * 112, g = UID();
    const pts = [[.783, .4, '22:47（推定）']].concat(f.p1 ? [[2.967, 2.02, '00:58']] : [], f.p2 ? [[4.617, 3.24, '02:37']] : [], f.p3 ? [[6.167, 4.39, '04:10']] : []);
    const last = pts[pts.length - 1];
    const passes = [[2.967, 3.133, 'パス1'], [4.517, 4.7, 'パス2'], [6.083, 6.267, 'パス3']];
    return `<div class="sk-term lifew"><div class="th"><span>船内の CO2（AUX）</span><span>心拍 ${f.p3 ? 47 : f.p2 ? 49 : 52}</span></div>
      <svg viewBox="0 0 300 150" width="100%" style="display:block">
        <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a5a" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a5a" stop-opacity="0"/></linearGradient></defs>
        <rect x="34" y="16" width="258" height="${(Y(6) - 16).toFixed(1)}" fill="url(#${g})"/>
        ${passes.map(([a, b, l]) => `<rect x="${X(a).toFixed(1)}" y="16" width="${(X(b) - X(a)).toFixed(1)}" height="112" fill="#58f0a0" opacity=".16"/><text x="${X(a).toFixed(1)}" y="140" font-size="8" fill="#58f0a0" ${FONT}>${l}</text>`).join('')}
        ${[0, 2, 4, 6].map(v => `<line x1="34" y1="${Y(v).toFixed(1)}" x2="292" y2="${Y(v).toFixed(1)}" stroke="#2a3a5a"/><text x="30" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#7d8db0" ${MONO}>${v}%</text>`).join('')}
        ${[0, 3, 6, 9].map(h => `<text x="${X(h).toFixed(1)}" y="150" text-anchor="middle" font-size="8.5" fill="#7d8db0" ${MONO}>${pad2((22 + h) % 24)}:00</text>`).join('')}
        <line x1="34" y1="${Y(6).toFixed(1)}" x2="292" y2="${Y(6).toFixed(1)}" stroke="#ff5a5a" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="40" y="${(Y(6) - 4).toFixed(1)}" font-size="9" fill="#ff8a8a" ${FONT} font-weight="700">危険 6％</text>
        ${f.q2 ? `<path d="M${X(last[0]).toFixed(1)} ${Y(last[1]).toFixed(1)} L${X(8.333).toFixed(1)} ${Y(6).toFixed(1)}" stroke="#ffb35a" stroke-width="1.6" stroke-dasharray="3 3"/>
          <circle cx="${X(8.333).toFixed(1)}" cy="${Y(6).toFixed(1)}" r="4" fill="none" stroke="#ff5a5a" stroke-width="2"/><text x="${(X(8.333) - 4).toFixed(1)}" y="${(Y(6) + 15).toFixed(1)}" text-anchor="end" font-size="9" fill="#ffb35a" ${FONT} font-weight="700">06:20ごろ</text>` : ''}
        <path d="M${pts.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' L')}" stroke="#ffb35a" stroke-width="2.2" fill="none"/>
        ${pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" fill="#ffb35a"/><text x="${(X(p[0]) + 5).toFixed(1)}" y="${(Y(p[1]) - 5).toFixed(1)}" font-size="8.5" fill="#ffd9a8" ${MONO}>${p[1].toFixed(2)}</text>`).join('')}
      </svg>
      <div class="tf">AUX の値÷100＝CO2（％）。ふつうは 0.5％ 以下</div></div>
    <div class="cap">ひばり船内の空気（ビーコンの AUX 欄から）</div>`;
  },
  star: () => {
    const th = 132 * Math.PI / 180, sc = 7 / 6, c = Math.cos(th), si = Math.sin(th);
    let frame = '';
    STARS.forEach(st => {
      const dx = chX(st[1]) - SF.x, dy = chY(st[2]) - SF.y, fx = 70 + sc * (c * dx - si * dy), fy = 70 + sc * (si * dx + c * dy);
      if (Math.abs(fx - 70) < 68 && Math.abs(fy - 70) < 68) frame += `<circle cx="${r1(fx)}" cy="${r1(fy)}" r="${r1(starR(st[3]) * 1.15)}" fill="#fff"/>${st[3] < 1.5 ? `<circle cx="${r1(fx)}" cy="${r1(fy)}" r="${r1(starR(st[3]) * 2.6)}" fill="#fff" opacity=".2"/>` : ''}`;
    });
    const L = (a, b) => `<line x1="${r1(chX(STARS[a][1]))}" y1="${r1(chY(STARS[a][2]))}" x2="${r1(chX(STARS[b][1]))}" y2="${r1(chY(STARS[b][2]))}"/>`;
    const lines = [[2, 0], [0, 6], [6, 4], [4, 5], [5, 3], [3, 1], [4, 7], [7, 8], [1, 21], [25, 27], [28, 30], [30, 29]].map(([a, b]) => L(a, b)).join('');
    const lab = { 'アルデバラン': [-4, 13, 'end'], 'すばる': [0, -7, 'middle', 'すばる（星団）'], 'エルナト': [6, 4, 'start'], 'ベテルギウス': [6, -4, 'start'], 'メンカル': [6, 4, 'start'] };
    let chart = '';
    STARS.filter(inChart).forEach(st => {
      const x = r1(chX(st[1])), y = r1(chY(st[2]));
      chart += `<circle cx="${x}" cy="${y}" r="${r1(starR(st[3]))}" fill="#fff"/>`;
      const l = lab[st[0]]; if (l) chart += `<text x="${r1(x + l[0])}" y="${r1(y + l[1])}" text-anchor="${l[2]}" font-size="9" fill="#ffe2a0" ${FONT} font-weight="700">${l[3] || st[0]}</text>`;
    });
    const decs = [10, 20, 30].map(d => `<line x1="${CH.ox}" y1="${chY(d)}" x2="${r1(CHW - CH.ox)}" y2="${chY(d)}" stroke="#4a6fa8" stroke-width="${d === 20 ? 1 : .7}" opacity=".75"/><text x="${CH.ox + 2}" y="${chY(d) - 2.5}" font-size="9" fill="#9fc0f0" ${MONO}>+${d}°</text>`).join('');
    const ras = [3, 4, 5, 6].map(h => `<line x1="${r1(chX(h))}" y1="${CH.oy}" x2="${r1(chX(h))}" y2="${r1(CHH - CH.oy)}" stroke="#4a6fa8" stroke-width=".5" opacity=".5"/><text x="${r1(chX(h)) + 2}" y="${r1(CHH - CH.oy - 3)}" font-size="8" fill="#7d8db0" ${MONO}>${h}h</text>`).join('');
    const names = [['おうし座', 4.95, 13.2], ['オリオン座', 5.95, 3.0], ['ぎょしゃ座', 5.35, 34.0], ['ペルセウス座', 3.55, 34.4]].map(([t, ra, de]) => `<text x="${r1(chX(ra))}" y="${r1(chY(de))}" font-size="8.5" fill="#8fb0e0" opacity=".85" ${FONT}>${t}</text>`).join('');
    return `<div class="sk-star"><div class="fr"><svg viewBox="0 0 140 140" width="124" height="124" style="flex:none;border-radius:6px;background:#02040a;box-shadow:0 0 0 2px #2b3e5f">${frame}
        <path d="M70 58 L70 65 M70 75 L70 82 M58 70 L65 70 M75 70 L82 70" stroke="#ff6a6a" stroke-width="1.6"/><rect x="2" y="2" width="136" height="136" fill="none" stroke="#3a5a8a" stroke-dasharray="3 3"/></svg>
        <div class="ft"><b>星カメラの画像</b><br>SCLK 0013440<br>視野 20°×20°<br><span style="color:#ff8a8a">＋</span>＝画像の中心<br>（船の真上）</div></div>
      <svg viewBox="0 0 ${r1(CHW)} ${r1(CHH)}" width="100%" style="display:block;background:#050a1c;border-radius:6px;margin-top:6px">${decs}${ras}
        <g stroke="#7fa6e0" stroke-width=".9" opacity=".6">${lines}</g>${names}${chart}</svg></div>
    <div class="cap">星カメラの一枚と、ひばりの星図（横線＝赤緯／縦線＝赤経）</div>`;
  },
  rx: () => {
    const fr = ['437.4610', '437.4609', '437.4608', '437.4606', '437.4602', '437.4583', '437.4500', '437.4417', '437.4398', '437.4394', '437.4392', '437.4391'];
    const sm = [2, 3, 4, 6, 9, 7, 5, 4, 4, 3, 2, 1];
    return `<div class="sk-rx"><svg viewBox="0 0 300 66" width="100%" style="display:block">
        <rect x="1" y="1" width="298" height="64" rx="6" fill="#2a2f3a" stroke="#4a5266"/><rect x="10" y="12" width="150" height="34" rx="3" fill="#120a04"/>
        <text x="152" y="38" text-anchor="end" font-size="22" fill="#ffb35a" ${MONO} font-weight="700" letter-spacing="1">437.4500</text><text x="16" y="56" font-size="8" fill="#9aa6bb" ${FONT}>受信周波数（MHz）</text>
        <path d="M178 46 A34 34 0 0 1 246 46" stroke="#e9e1cc" stroke-width="12" fill="none"/>${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = Math.PI + i * Math.PI / 6; return `<line x1="${r1(212 + Math.cos(a) * 28)}" y1="${r1(46 + Math.sin(a) * 28)}" x2="${r1(212 + Math.cos(a) * 34)}" y2="${r1(46 + Math.sin(a) * 34)}" stroke="#333" stroke-width="1.2"/>`; }).join('')}
        <line x1="212" y1="46" x2="236" y2="22" stroke="#c0392b" stroke-width="2"/><text x="212" y="60" text-anchor="middle" font-size="8" fill="#9aa6bb" ${FONT}>信号の強さ S</text>
        ${[262, 284].map(x => `<circle cx="${x}" cy="30" r="9" fill="#141820" stroke="#5a6278"/><line x1="${x}" y1="30" x2="${x + 5}" y2="23" stroke="#cfd6e4" stroke-width="1.6"/>`).join('')}</svg>
      <table><tr><th>受信(UTC)</th><th>受信周波数 MHz</th><th>信号 S</th></tr>
        ${fr.map((v, i) => `<tr><td>17:${pad2(31 + i)}:00</td><td>${v}</td><td><span class="sb" style="width:${sm[i] * 6}px"></span>${sm[i]}</td></tr>`).join('')}</table>
      <div class="nt">受信機の説明書より：近づく送信機の電波は本来より高い周波数で、遠ざかる送信機の電波は低い周波数で受信される。信号の強さは、船の向き（アンテナの向き）で大きく変わる。</div></div>
    <div class="cap">二回目のパスの受信記録（ビーコン本来は 437.4500 MHz）</div>`;
  },
  light: () => {
    const cells = LIGHT.map((v, i) => `<span class="${v ? 'on' : ''}"></span>`);
    const rowsH = [0, 1, 2, 3, 4].map(r => `<div class="lr"><em>${r * 16}秒</em><div class="lc">${cells.slice(r * 16, r * 16 + 16).join('')}</div></div>`).join('');
    const sym = s => [...s].map(ch => ch === '.' ? '<i class="dt"></i>' : '<i class="ds"></i>').join('');
    return `<div class="sk-light"><div class="th"><span>船内の照度センサー（1マス＝1秒）</span><span>SCLK 120〜</span></div>${rowsH}
      <div class="tf">この80秒の明かりが、SCLK 120 から、ずっとくり返されている</div>
      <div class="mo"><div class="mot">灯ヶ崎の壁のモールス符号表</div><div class="mog">${Object.keys(MORSE).map(ch => `<span><b>${ch}</b>${sym(MORSE[ch])}</span>`).join('')}</div></div></div>
    <div class="cap">三回目のパスで届いた記録（明るいマス＝点灯）</div>`;
  },
  orbit: api => {
    const W = 264, MH = (MP.lat0 - 15) * MP.k, H = MH + 12, clip = UID();
    const P = ([lo, la]) => `${r1(mx(lo))} ${r1(my(la))}`;
    const poly = pts => `<path d="M${pts.map(P).join(' L')}Z"/>`;
    const land = [
      [[114, 40], [121.5, 40], [121.2, 38.8], [122.5, 37.4], [120.6, 36.2], [119.4, 35], [120.4, 33.2], [121.8, 31.2], [121.9, 30], [121.5, 28.5], [120.4, 27], [119.5, 25.6], [118, 24.5], [116.5, 23], [114, 22.4]],
      [[124.6, 40], [125.2, 39.4], [124.8, 38.2], [126.1, 37.2], [126.3, 35.1], [126.6, 34.4], [127.6, 34.7], [128.6, 35.1], [129.4, 35.5], [129.5, 36.6], [129.3, 37.6], [128.5, 38.6], [128.3, 40]],
      [[130.9, 34], [131.4, 34.6], [132.6, 35.5], [134.3, 35.6], [135.6, 35.6], [136.2, 36.3], [136.8, 37.3], [137.4, 37], [138.6, 37.8], [139.5, 38.5], [140, 39.6], [140, 40], [141.8, 40], [141.9, 39.4], [141.5, 38.3], [141, 37.8], [141, 37], [140.6, 36.2], [140.8, 35.7], [140, 35], [139.8, 35.3], [139.2, 35.2], [138.8, 34.6], [138.5, 35], [137, 34.6], [136.9, 34.3], [136, 33.5], [135.2, 34], [135, 34.6], [134, 34.6], [132.5, 34.3], [131.5, 33.9]],
      [[129.8, 33.3], [130.4, 33.9], [131, 33.9], [131.7, 33.3], [131.4, 31.4], [130.7, 31], [130.2, 31.4], [130, 32.5], [129.6, 33]],
      [[132, 33.8], [132.6, 34.2], [134, 34.4], [134.6, 34.1], [134.2, 33.3], [133, 32.8], [132.4, 33]],
      [[120.1, 23], [120.8, 22], [121, 22.6], [121.9, 24.5], [121.5, 25.3], [121, 25], [120.2, 23.8]],
      [[120.6, 18.5], [122.2, 18.5], [122.2, 17], [121.8, 15.5], [121, 14.5], [120.6, 15], [120, 16.3], [120.4, 17.5]],
    ].map(poly).join('');
    let grid = '';
    for (let la = 20; la < 40; la += 5) grid += `<line x1="${MP.ox}" y1="${my(la)}" x2="${MP.ox + 252}" y2="${my(la)}" stroke="#4a6fa8" stroke-width="${la % 10 === 0 ? .9 : .5}" opacity=".6"/><text x="${MP.ox + 2}" y="${my(la) - 2}" font-size="7.5" fill="#9fc0f0" ${MONO}>${la}°N</text>`;
    for (let lo = 120; lo <= 140; lo += 10) grid += `<line x1="${mx(lo)}" y1="${MP.oy}" x2="${mx(lo)}" y2="${MP.oy + MH}" stroke="#4a6fa8" stroke-width=".5" opacity=".5"/><text x="${mx(lo) + 2}" y="${MP.oy + MH - 2}" font-size="7" fill="#7d8db0" ${MONO}>${lo}°E</text>`;
    let tr = '';
    Object.keys(TRACKS).forEach(k => {
      const T = TRACKS[k], a = trackAt(k, -6), b = trackAt(k, 14), p0 = trackAt(k, 0), pc = trackAt(k, T.tca);
      tr += `<line x1="${r1(mx(a[0]))}" y1="${r1(my(a[1]))}" x2="${r1(mx(b[0]))}" y2="${r1(my(b[1]))}" stroke="${T.col}" stroke-width="2.2" opacity=".9"/>`;
      for (let t = -6; t <= 14; t++) { const q = trackAt(k, t); tr += `<circle cx="${r1(mx(q[0]))}" cy="${r1(my(q[1]))}" r="1.3" fill="${T.col}"/>`; }
      tr += `<circle cx="${r1(mx(p0[0]))}" cy="${r1(my(p0[1]))}" r="4" fill="#0a1226" stroke="#fff" stroke-width="1.6"/>`;
      tr += `<path d="M${r1(mx(pc[0]))} ${r1(my(pc[1]) - 5)} l5 5 l-5 5 l-5 -5Z" fill="${T.col}" stroke="#fff" stroke-width="1"/>`;
      tr += `<text x="${r1(mx(p0[0]) + 6)}" y="${r1(my(p0[1]) + 10)}" font-size="7.5" fill="#fff" ${MONO}>2:31</text>`;
      tr += `<text x="${r1(mx(pc[0]) + 7)}" y="${r1(my(pc[1]) + 3)}" font-size="7.5" fill="${T.col}" ${MONO} font-weight="700">2:${pad2(31 + T.tca)}</text>`;
      tr += `<text x="${r1(mx(p0[0]) - 16)}" y="${r1(my(p0[1]) - 3)}" font-size="13" fill="${T.col}" ${FONT} font-weight="700">${k}</text>`;
    });
    return `<div class="sk-orbit"><svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;background:#071226;border-radius:6px">
        <defs><clipPath id="${clip}"><rect x="${MP.ox}" y="${MP.oy}" width="252" height="${MH}"/></clipPath></defs>
        <g fill="#1d3b34" stroke="#3f7a66" stroke-width=".8">${land}</g>${grid}
        <g clip-path="url(#${clip})">${tr}</g>
        <g transform="translate(${r1(mx(STN[0]))} ${r1(my(STN[1]))})"><circle r="3.6" fill="#ffd36b" stroke="#000" stroke-width=".8"/><circle r="9" fill="none" stroke="#ffd36b" stroke-width="1" opacity=".7"/></g>
        <text x="${r1(mx(STN[0]) - 6)}" y="${r1(my(STN[1]) + 16)}" text-anchor="end" font-size="8.5" fill="#ffd36b" ${FONT} font-weight="700">灯ヶ崎</text>
        <rect x="${MP.ox}" y="${MP.oy}" width="252" height="${MH}" fill="none" stroke="#2b3e5f"/></svg>
      <div class="lg"><span><i class="o"></i>02:31の位置</span><span><i class="d"></i>灯ヶ崎に最接近（日本時間）</span><span style="margin-left:auto;color:#7d8db0">中央管制の予測</span></div>
      <table><tr><th>候補</th><th colspan="3">着水できる時刻（回収船の待つ海・日本時間）</th></tr>
        ${Object.keys(LAND).map(k => `<tr><td style="color:${TRACKS[k].col};font-weight:700">${k}</td>${LAND[k].map(t => `<td>${t}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li>逆噴射は、着水の<b>50分前</b></li><li>指令は灯ヶ崎の上空にいるあいだだけ（次は<b>04:05〜04:16</b>）</li><li>着水は、CO2が6％をこえる<b>06:20</b>より前に</li></ul></div>
    `;
  },
  cmd: () => `<div class="sk-term"><div class="th"><span>UPLINK ▶ HIBARI ／ NC-07</span><span>灯ヶ崎</span></div>
      <pre class="cm">MODE   : AUTO RETURN（無人帰還）
BURN   : SCLK 0021900
DIR    : RETROGRADE（進行と逆向き）
FROM   : 灯ヶ崎追跡局
STATUS : <b>SENT ✓</b></pre></div><div class="cap">ソラへ送った指令</div>`,
  ok: () => bmpPanel('OK', 'SPR 35個 ＝ 7マスずつ5行', 'ソラからの返事'),
  last: () => bmpPanel('ARIGATO', '記録装置に残っていた、最後のドット絵', 'ひばりの記録装置より'),
};
function bmpPanel(word, sub, cap) {
  const rows = bitRows(word), w = rows[0].length, cs = Math.min(18, Math.floor(300 / w));
  return `<div class="sk-term bmp"><div class="th"><span>SPR</span><span>${sub}</span></div>
    <svg viewBox="0 0 ${w * cs} ${5 * cs}" width="${Math.min(100, w * 9)}%" style="display:block;margin:8px auto">${rows.map((r, y) => [...r].map((b, x) => `<rect x="${x * cs + 1}" y="${y * cs + 1}" width="${cs - 2}" height="${cs - 2}" rx="2" fill="${b === '1' ? '#7dffbf' : '#10241c'}"/>`).join('')).join('')}</svg></div>
    <div class="cap">${cap}</div>`;
}

const CSS = `:root{--accent:#3d6fa8;--gold:#ffcf7a;--panel:rgba(8,13,26,.9);--line:rgba(140,200,255,.34)}
.btn.primary{border-color:#8fc0ff}
.btn{background:rgba(14,22,40,.9)}
.btn:hover{background:rgba(40,60,100,.95)}
.overlay{background:radial-gradient(ellipse at center, rgba(16,28,54,.86), rgba(2,4,10,.97))}
.title{text-shadow:0 0 24px rgba(110,170,255,.5)}
#panel{background:rgba(8,14,28,.95)}
#name{background:#14203a}
#answer{border-color:#8fc0ff}
.sk-beam{animation:skBeam 5s ease-in-out infinite;transform-origin:119px 357px}
@keyframes skBeam{0%,100%{opacity:.15}45%{opacity:1}55%{opacity:1}}
.sk-led{animation:skLed 1.6s steps(1) infinite}
@keyframes skLed{50%{opacity:.15}}
.sk-steam{animation:skSteam 3s ease-in-out infinite}
@keyframes skSteam{0%,100%{transform:translateY(0);opacity:.45}50%{transform:translateY(-6px);opacity:.15}}
.sk-q,.sk-blinkT{animation:skLed 1.2s steps(1) infinite}
.sk-aosg{animation:skAos 1s ease-in-out infinite}
@keyframes skAos{50%{opacity:.08}}
.sk-morse{animation:skMorse 9s steps(1) infinite}
@keyframes skMorse{0%{opacity:1}11%{opacity:.1}14%{opacity:1}17%{opacity:.1}26%{opacity:1}29%{opacity:.1}31%{opacity:1}40%{opacity:.1}48%{opacity:1}57%{opacity:.1}62%{opacity:1}65%{opacity:.1}72%{opacity:1}80%{opacity:.1}}
.sk-eye{animation:skEye 2.4s ease-in-out infinite}
@keyframes skEye{50%{opacity:.45}}
.sk-zz{animation:skZz 3.4s ease-in-out infinite}
@keyframes skZz{0%{transform:translate(0,6px);opacity:0}40%{opacity:.8}100%{transform:translate(10px,-14px);opacity:0}}
.sk-float{animation:skFloat 7s ease-in-out infinite}
@keyframes skFloat{50%{transform:translate(560px,548px) rotate(-8deg)}}
.sk-chute{animation:skChute 6s ease-in-out infinite}
@keyframes skChute{50%{transform:translate(906px,158px) rotate(1.5deg)}}
#game.sk-alert #skAlert{opacity:.55;transition:opacity 1s}
.sk-doc{width:min(84vw,350px);background:#f3f1ea;color:#1f2533;border-radius:8px;padding:10px 12px;font:500 12px/1.6 "Zen Maru Gothic",sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.4)}
.sk-doc .dh{display:flex;align-items:center;gap:8px;border-bottom:2px solid #3d6fa8;padding-bottom:6px;margin-bottom:6px}
.sk-doc .dh b{display:block;font-size:13.5px;color:#203660}.sk-doc .dh small{font-size:11px;color:#5a6478}
.sk-doc dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px}
.sk-doc dt{font-weight:700;color:#3d6fa8;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;padding-top:1px}
.sk-doc dd{margin:0}.sk-doc u{text-decoration-color:#d9533f;text-decoration-thickness:2px}
.sk-doc .nt{margin-top:6px;font-size:11px;color:#8a3b2e;background:#fbe9e3;border-radius:4px;padding:4px 6px}
.sk-doc.roster .rt{font-family:"Shippori Mincho",serif;font-weight:700;font-size:15px;text-align:center;letter-spacing:.12em;margin-bottom:6px}
.sk-doc.roster table{width:100%;border-collapse:collapse}.sk-doc.roster th,.sk-doc.roster td{border:1px solid #c9c4b4;padding:4px 8px;text-align:left}.sk-doc.roster th{background:#e6e1d2;width:6em}
.sk-term{width:min(86vw,360px);background:#04100d;color:#9ff5cf;border:1px solid #1f5a46;border-radius:8px;padding:8px 10px;font:500 11.5px/1.45 ui-monospace,Menlo,Consolas,monospace;box-shadow:inset 0 0 24px rgba(40,200,140,.12)}
.sk-term .th{display:flex;justify-content:space-between;gap:8px;color:#58f0a0;font-weight:700;font-size:11px;border-bottom:1px solid #1f5a46;padding-bottom:4px;margin-bottom:4px;flex-wrap:wrap}
.sk-term table{width:100%;border-collapse:collapse;text-align:right}
.sk-term th{color:#6fc3a8;font-weight:500;font-size:10px;padding:1px 3px}
.sk-term td{padding:0 3px;white-space:nowrap}.sk-term td.b{color:#fff;font-weight:700}
.sk-term tr.gap td{color:#3f8a70;text-align:center;line-height:1}
.sk-term .tf{margin-top:5px;color:#ffd38a;font-size:10.5px}
.sk-term .bg{display:grid;grid-template-columns:repeat(10,1fr);gap:3px;margin:6px 0}
.sk-term .bg span{position:relative;text-align:center;background:#0a2018;border-radius:3px;padding:9px 0 2px;font-size:15px;font-weight:700;color:#4a8a72}
.sk-term .bg span.on{color:#fff;background:#11392b}
.sk-term .bg i{position:absolute;left:2px;top:0;font-style:normal;font-size:7.5px;color:#3f8a70;font-weight:500}
.sk-term .cm{white-space:pre-wrap;font:inherit;font-size:12px;line-height:1.7;margin:4px 0}.sk-term .cm b{color:#7dffbf}
.sk-memo{width:min(86vw,360px);background:linear-gradient(#111a2c,#0a101c);border:1px solid #2b3e5f;border-radius:10px;padding:8px 12px 8px;color:#e6eefc}
.sk-memo .mh{display:flex;align-items:center;gap:8px;font-size:11px;color:#9fb3d8;flex-wrap:wrap}
.sk-memo .mh b{color:#ffcf7a;font-family:ui-monospace,Menlo,monospace;letter-spacing:.06em}.sk-memo .rec{color:#ff7a7a;font-weight:700}.sk-memo .wh{margin-left:auto;font-family:ui-monospace,Menlo,monospace}
.sk-memo .mt p{font-family:"Shippori Mincho",serif;font-size:13px;line-height:1.65;margin:0 0 3px}
.sk-memo .mt i{color:#8a9ab8;font-style:normal;font-size:12px}
.sk-memo .mf{font-size:10px;color:#6f86b5;margin-top:4px;text-align:right}
.sk-star{width:min(86vw,360px)}
.sk-star .fr{display:flex;gap:10px;align-items:center}
.sk-star .ft{font-size:11.5px;line-height:1.6;color:#cfe0ff;font-family:ui-monospace,Menlo,monospace}.sk-star .ft b{font-family:"Zen Maru Gothic",sans-serif;color:#ffcf7a}
.sk-rx{width:min(86vw,350px);color:#e6eefc}
.sk-rx table{width:100%;border-collapse:collapse;margin-top:5px;font:500 11px/1.28 ui-monospace,Menlo,monospace;background:#0b0f18;border-radius:6px}
.sk-rx th{font:500 10px "Zen Maru Gothic",sans-serif;color:#9fb3d8;padding:3px;border-bottom:1px solid #2b3e5f}
.sk-rx td{padding:0 6px;text-align:center;color:#ffd9a8}.sk-rx td:last-child{text-align:left;color:#9fe0ff}
.sk-rx .sb{display:inline-block;height:6px;background:#4aa8e8;border-radius:3px;margin-right:4px;vertical-align:middle}
.sk-rx .nt{margin-top:4px;font-size:10px;line-height:1.45;color:#c9d6ee;background:#141c2e;border-radius:5px;padding:5px 7px}
.sk-light{width:min(86vw,360px);background:#0a0f1a;border:1px solid #2b3e5f;border-radius:8px;padding:7px 9px;color:#e6eefc}
.sk-light .th{display:flex;justify-content:space-between;font-size:10.5px;color:#ffcf7a;font-weight:700;margin-bottom:4px;flex-wrap:wrap;gap:6px}
.sk-light .lr{display:flex;align-items:center;gap:5px;margin:2px 0}.sk-light em{font-style:normal;font-size:9px;color:#7d8db0;width:2.6em;text-align:right;font-family:ui-monospace,Menlo,monospace}
.sk-light .lc{display:grid;grid-template-columns:repeat(16,1fr);gap:2px;flex:1}
.sk-light .lc span{height:12px;background:#152036;border-radius:2px}.sk-light .lc span.on{background:#ffe27a;box-shadow:0 0 6px rgba(255,226,122,.7)}
.sk-light .lc span:nth-child(5n){margin-right:0}
.sk-light .tf{font-size:10.5px;color:#ffd38a;margin:4px 0 6px}
.sk-light .mo{background:#ece4cf;color:#2b2b2b;border-radius:5px;padding:5px 7px}
.sk-light .mot{font-size:10.5px;font-weight:700;color:#3a4a6a;text-align:center;margin-bottom:3px}
.sk-light .mog{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 6px}
.sk-light .mog span{display:flex;align-items:center;gap:3px;font-size:11px;line-height:1.45}.sk-light .mog b{width:1em;font-family:ui-monospace,Menlo,monospace}
.sk-light .dt{display:inline-block;width:5px;height:5px;border-radius:50%;background:#2b2b2b}.sk-light .ds{display:inline-block;width:13px;height:4px;border-radius:2px;background:#2b2b2b}
.sk-orbit{width:min(86vw,350px);color:#e6eefc}
.sk-orbit .lg{display:flex;gap:10px;flex-wrap:wrap;font-size:10.5px;color:#cfe0ff;margin:4px 0}
.sk-orbit .lg i{display:inline-block;width:9px;height:9px;margin-right:3px;vertical-align:-1px}
.sk-orbit .lg i.o{border:2px solid #fff;border-radius:50%;width:6px;height:6px}.sk-orbit .lg i.d{background:#e6eefc;transform:rotate(45deg) scale(.8)}
.sk-orbit table{width:100%;border-collapse:collapse;font:500 11.5px/1.35 ui-monospace,Menlo,monospace;background:#0b0f18;border-radius:6px;text-align:center}
.sk-orbit th{font:500 10px "Zen Maru Gothic",sans-serif;color:#9fb3d8;padding:2px;border-bottom:1px solid #2b3e5f}
.sk-orbit td{color:#ffd9a8;padding:0 4px}
.sk-orbit ul{margin:4px 0 0 1.2em;font-size:10.5px;line-height:1.5;color:#dfe8f8}.sk-orbit b{color:#ffcf7a}
.note .pv .sk-term,.note .pv .sk-doc,.note .pv .sk-memo,.note .pv .sk-star,.note .pv .sk-rx,.note .pv .sk-light,.note .pv .sk-orbit{max-width:100%}
@media (max-width:640px){#panel{padding:9px 9px 7px;scrollbar-width:thin}.sk-orbit>svg{width:78%!important;margin:0 auto}.sk-orbit table{font-size:10.5px;line-height:1.25}.sk-orbit ul{font-size:10px;line-height:1.4}.sk-rx>svg{width:82%!important;margin:0 auto}.sk-rx table{line-height:1.18}.sk-rx .nt{line-height:1.35}.sk-star>svg{width:82%!important;margin-left:auto;margin-right:auto}.sk-star .fr svg{width:100px;height:100px}.sk-memo .mt p{font-size:12px;line-height:1.55}.sk-term{font-size:10.5px}}
@media (max-height:620px){.sk-memo .mt p{font-size:11.5px;line-height:1.45}}`;

/* ============ 場面の切り替え ============ */
function setScene(api) {
  const f = api.flags, $ = api.$, mode = f.bgMode || 'room';
  [['skRoom', 'room'], ['skCabin', 'cabin'], ['skDawn', 'dawn']].forEach(([id, m]) => { const g = $(id); if (g) g.style.display = mode === m ? '' : 'none'; });
  const [h, m] = (f.clock || '00:40').split(':').map(Number);
  if ($('skJST')) { $('skJST').textContent = `${pad2(h)}:${pad2(m)}`; $('skUTC').textContent = `${pad2((h + 15) % 24)}:${pad2(m)}`; }
  const aos = !!f.aos, show = (id, on) => { const e = $(id); if (e) e.style.display = on ? '' : 'none'; };
  show('skLos', !aos); show('skAosT', aos); show('skWaveF', !aos); show('skWaveA', aos); show('skAosGlow', aos);
  const lvl = f.p3 ? 4.39 : f.p2 ? 3.24 : f.p1 ? 2.02 : null;
  if ($('skCo2T')) $('skCo2T').textContent = lvl && f.q2 ? `${lvl.toFixed(2)} %` : lvl ? `AUX ${Math.round(lvl * 100)}` : '— —';
  if ($('skHrT')) $('skHrT').textContent = f.p3 ? '47' : f.p2 ? '49' : f.p1 ? '52' : '— —';
  if ($('skCo2Bar')) $('skCo2Bar').setAttribute('width', lvl && f.q2 ? Math.min(240, lvl / 6 * 240).toFixed(0) : 0);
  if (api.game) api.game.classList.toggle('sk-alert', !!f.alert);
}

/* ============ 答えの判定の道具 ============ */
const nz = s => String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
  .replace(/[^\p{L}\p{N}]/gu, '').replace(/(です|でした|だよ|だ)$/, '');
// 漢数字（二十二、二万一千九百 など）を算用数字に
const kanjiNum = s => String(s).replace(/[〇零一二三四五六七八九十百千万]+/g, w => {
  const D = { 〇: 0, 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (!/[十百千万]/.test(w)) return [...w].map(c => D[c]).join('');
  let total = 0, sec = 0, num = 0;
  for (const c of w) {
    if (c in D) num = D[c];
    else if (c === '万') { total += (sec + num) * 10000; sec = 0; num = 0; }
    else { sec += (num || 1) * { 十: 10, 百: 100, 千: 1000 }[c]; num = 0; }
  }
  return String(total + sec + num);
});
const dg = s => kanjiNum(String(s).normalize('NFKC').replace(/(\d+)万(\d{1,4})?(?!\d)/g, (_, a, b) => String(+a * 10000 + (+b || 0)))).replace(/\D/g, '');

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'uchu',
  title: '迷子の宇宙飛行士',
  titleHTML: '迷子の<br>宇宙飛行士',
  label: '謎解きノベル ／ 上級者向け',
  minutes: '約25〜30分',
  hashtag: '迷子の宇宙飛行士',
  clearTitle: '帰り道は、星が知っていた。',
  cardTitle: ['迷子の', '宇宙飛行士'],
  cardTop: '#0e1a36', cardBottom: '#03060f',
  workPage: '../../works/uchu.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'night',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: 'ひばりの資料', p: '有人試験機「ひばり」。乗員は七瀬ナオ飛行士ひとり。5日間の試験飛行の4日目、通信が途絶えた。', pv: 'ship' },
    { if: f => f.intro, t: 'ビーコンの仕様書', pv: 'spec' },
    { if: f => f.sawRoster, t: '当直表', pv: 'roster' },
    { if: f => f.p1 && !f.q1, t: 'ビーコンの記録（パス1）', p: '00:58〜01:08（日本時間）に受信。受信時刻は世界時（UTC）で記録されている。', pv: 'log1' },
    { if: f => f.q1, t: 'ビーコンの記録（パス1）', p: '解けた：異常が起きたのは日本時間22時47分。その瞬間にSCLK（船内時計）が0から数えなおした。', pv: 'log1' },
    { if: f => f.p1 && !f.q2, t: '予備ビット', p: 'ふだんは常に0のはずの欄に、55個の1と0。', pv: 'bits' },
    { if: f => f.q2, t: '予備ビット', p: '解けた：11個ずつ5行に並べると「CO2」。船内の二酸化炭素が増えている。', pv: 'bits' },
    { if: f => f.q2, t: '船内の空気', p: 'AUX欄はCO2の値だった。6％をこえると命にかかわる。このままだと06:20ごろ。', pv: 'life' },
    { if: f => f.m1, t: '音声メモ 01', pv: 'memo1' },
    { if: f => f.m2, t: '音声メモ 07', pv: 'memo2' },
    { if: f => f.m5, t: '音声メモ 09', pv: 'memo5' },
    { if: f => f.m3, t: '音声メモ 12', pv: 'memo3' },
    { if: f => f.m4, t: '音声メモ 16', pv: 'memo4' },
    { if: f => f.p2 && !f.q3, t: '星カメラの画像と星図', p: '星カメラは、船の真上（地球と反対側）を向いて固定されている。画像はSCLK 13440に撮られたもの。', pv: 'star' },
    { if: f => f.q3, t: '星カメラの画像と星図', p: '解けた：画像の中心は、アルデバランとすばるのまんなか。赤緯＋20°＝北緯20度。画像はSCLK 13440に撮られたもの。', pv: 'star' },
    { if: f => f.p2 && !f.q4, t: '受信機の記録（パス2）', pv: 'rx' },
    { if: f => f.q4, t: '受信機の記録（パス2）', p: '解けた：周波数のずれがゼロになった17:37（世界時）＝日本時間02:37が、いちばん近づいた時刻。', pv: 'rx' },
    { if: f => f.sawOrbit, t: '軌道の候補', p: '中央管制が絞りこんだ四つの候補。どれか一つが、本当のひばりの通り道。', pv: 'orbit' },
    { if: f => f.p3 && !f.q5, t: '照度センサーの記録', p: 'SCLK 120（日本時間22:49）から、ひと晩じゅう同じ明かりがくり返されている。', pv: 'light' },
    { if: f => f.q5, t: '照度センサーの記録', p: '解けた：「NAO OKITE」――ナオ、起きて。', pv: 'light' },
    { if: f => f.q6, t: 'ソラへの指令', p: '軌道C・着水05:42・逆噴射04:52（日本時間）＝SCLK 21900。', pv: 'cmd' },
  ],
  setup(api) {
    setScene(api);
    // 答えの入力中は、パネルが入力欄に重ならないよう高さを抑える（入りきらない分はパネルの中でスクロール）。
    // 入力欄の位置はエンジンが文章の行数に合わせて動かすので、そのたびに測りなおす。
    const pn = api.$('panel'), iu = api.$('inputUI');
    if (pn && iu) {
      const fit = () => {
        if (!iu.classList.contains('on') || !pn.classList.contains('on')) { pn.style.maxHeight = ''; pn.style.overflowY = ''; return; }
        pn.style.maxHeight = Math.max(140, iu.offsetTop - pn.offsetTop - 8) + 'px'; pn.style.overflowY = 'auto';
      };
      new MutationObserver(fit).observe(iu, { attributes: true, attributeFilter: ['class', 'style'] });
      new MutationObserver(fit).observe(pn, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('resize', fit);
    }
  },
  onReset(api) { setScene(api); },
  onContinue(api) { api.flags.bgMode = 'room'; api.flags.aos = false; setScene(api); },
  drawCard(x) {
    // 右側：星空と、パラシュートで降りるひばり
    x.save();
    x.fillStyle = 'rgba(255,255,255,.8)';
    [[790, 70, 2.4], [1120, 60, 3], [1160, 210, 2], [820, 540, 2.6], [1110, 560, 3], [770, 300, 2], [1170, 420, 2.4], [900, 40, 2], [1030, 120, 1.6], [860, 180, 1.8]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); });
    x.translate(960, 250);
    for (let i = 0; i < 8; i++) { const a0 = Math.PI + i * Math.PI / 8; x.beginPath(); x.moveTo(0, 0); x.ellipse(0, 0, 150, 86, 0, a0, a0 + Math.PI / 8); x.closePath(); x.fillStyle = i % 2 ? '#fdf6ec' : '#f2732e'; x.fill(); }
    x.strokeStyle = 'rgba(244,230,216,.8)'; x.lineWidth = 2;
    [[-150, 0], [-80, 56], [0, 86], [80, 56], [150, 0]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a / 12, 220); x.stroke(); });
    x.fillStyle = '#e4e7ee'; x.beginPath(); x.moveTo(-28, 220); x.lineTo(28, 220); x.lineTo(38, 272); x.lineTo(-38, 272); x.closePath(); x.fill();
    x.fillStyle = '#5a4a3a'; x.fillRect(-42, 272, 84, 14);
    x.restore();
    x.fillStyle = '#7dffbf'; x.font = '700 22px ui-monospace, Menlo, monospace'; x.textAlign = 'center'; x.fillText('· · ·  — · —', 960, 600); x.textAlign = 'left';
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save } = api;
    const WRONG = ['……ちがうみたい。\nもう一度、記録を見直しましょう。', '筋が通らないわね。\n迷ったら「ヒント」を使って。'];
    const scene = o => fx(() => { Object.assign(flags, o); setScene(api); });
    const clock = t => scene({ clock: t });
    const BEEP = () => { Audio.sfx('tick', 5); };
    const memoT = 'ナオ（音声メモ）';

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('night'); Object.assign(flags, { clock: '00:40', bgMode: 'room', aos: false }); setScene(api); api.showChara(false); }),
        N('十二月。岬の先の、小さな追跡局。\n午前零時四十分。'),
        N('灯ヶ崎追跡局。古いアンテナと、\nとなりの灯台だけが起きている。'),
        N('わたしは、ここの新人管制官。\n夜勤は、今週で二週目になる。'),
        fx(() => api.showChara()),
        S('normal', '起きてる？\n顔、こわばってるわよ。'),
        N('当直主任の、千早さん。\nこの局で、いちばん冷静な人だ。'),
        S('think', '……中央からの連絡は、まだない。\nひばりは、黙ったまま。'),
        fx(() => { showPanel('ship'); flags.intro = true; }),
        N('有人試験機「ひばり」。乗っているのは\n七瀬ナオ飛行士、ひとりだけ。'),
        N('五日間の試験飛行の、四日目。\n夜十時台に、通信が途絶えた。'),
        S('worry', '声も、データも、位置もわからない。\n中央は、ひばりを見失ったの。'),
        S('normal', 'でも、非常用のビーコンなら、\nまだ生きてるかもしれない。'),
        S('normal', 'あの周波数を聞ける局は、\nもう、うちみたいな古い局だけ。'),
        fx(() => hidePanel()),
        N('ナオさんと千早さんは、宇宙飛行士の\n訓練で同期だったと聞いている。'),
        S('normal', '……ナオは、宇宙へ行った。\nわたしは、行けなかった。それだけ。'),
        S('think', 'ひばりが、この空を通れば……\n聞こえるかもしれない。'),
        clock('00:58'),
        fx(() => { Audio.play(null); BEEP(); scene({ aos: true }).fn(); }),
        N('午前零時五十八分。'),
        N('スピーカーから、かすかな音。\nピ、ピ、ピ……と、規則正しく。'),
        S('surprise', '……来た！ ビーコンよ！', 'bounce'),
        fx(() => Audio.play('tense')),
        S('normal', '全部、記録して。\n一つも取りこぼさないで。'),
        N('十分ほどで、音は遠ざかって消えた。\n手元に、数字の列が残った。'),
        scene({ clock: '01:08', aos: false, p1: true }),
        fx(() => showPanel('log1')),
        S('think', 'ビーコンの記録と……\n船の録音機の、音声メモが少し。'),
        S('normal', '中央も、まだ何もつかめてない。\nわたしたちで、読み解きましょう。'),
        S('normal', 'わかったことは「📖 手がかり」に\nまとめておく。いつでも見返して。'),
        S('normal', '次にひばりがこの空に来るのは、\n一時間半後。それまでが勝負よ。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Object.assign(flags, { bgMode: 'room', aos: !!(flags.p3 && !flags.q6) }); setScene(api); api.showChara(); Audio.play(flags.p3 ? 'tense' : 'night'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '📡 ビーコンの記録を見る', to: 'log', if: f => f.p1 && !f.q1 },
          { label: '▦ 予備ビットを見る', to: 'bitsS', if: f => f.p1 && !f.q2 },
          { label: '✦ 星カメラの画像を見る', to: 'starS', if: f => f.p2 && !f.q3 },
          { label: '📻 受信機の記録を見る', to: 'rxS', if: f => f.p2 && !f.q4 },
          { label: '💡 照度センサーの記録を見る', to: 'lightS', if: f => f.p3 && !f.q5 },
          { label: '🛰 ソラへの指令をつくる', to: 'cmdIntro', if: f => f.q5 && !f.q6 },
          { label: '🎙 音声メモを聞く', to: 'memoMenu', if: f => f.p1 },
          { label: '📄 資料を見る', to: 'docs' },
          { label: '💬 千早さんと話す', to: 'talkA', if: f => f.p1 && !f.tA && !f.p2 },
          { label: '💬 千早さんと話す', to: 'talkB', if: f => f.m1 && f.tA && !f.tB && !f.p2 },
          { label: '💬 千早さんと話す', to: 'talkC', if: f => f.p2 && !f.tC && !f.p3 },
          { label: '⏭ 次のパスを待つ', to: 'pass2', if: f => f.p1 && !f.p2 && f.q1 && f.q2 },
          { label: '⏭ 次のパスを待つ', to: 'pass3', if: f => f.p2 && !f.p3 && f.q3 && f.q4 },
        ]},
      ],

      /* ---- 資料・音声メモ・会話 ---- */
      docs: [
        fx(() => hidePanel()),
        { t: 'choice', prompt: 'どの資料を見る？', options: [
          { label: '🛰 ひばりの資料', to: 'docShip' },
          { label: '📡 ビーコンの仕様書', to: 'docSpec' },
          { label: '🗒 当直表', to: 'docRoster' },
          { label: '🫁 船内の空気', to: 'lifeS', if: f => f.q2 },
          { label: '🗺 軌道の候補', to: 'orbitS', if: f => f.sawOrbit },
          { label: '↩ 戻る', to: 'hub' },
        ]},
      ],
      docShip: [fx(() => showPanel('ship')), S('normal', 'ひばりの資料。中央から届いたものよ。'), jump('docs')],
      docSpec: [fx(() => showPanel('spec')), S('normal', 'ビーコンの仕様書。\n記録の読み方は、ここに書いてある。'), jump('docs')],
      docRoster: [fx(() => { showPanel('roster'); flags.sawRoster = true; }), S('smile', 'それは、ただの当直表。\n……見ればわかるでしょ。'), jump('docs')],
      memoMenu: [
        fx(() => hidePanel()),
        { t: 'choice', prompt: 'どのメモを聞く？', options: [
          ...[[1, '01', '1', 'p1'], [2, '07', '2', 'p1'], [5, '09', '2', 'p3'], [3, '12', '3', 'p2'], [4, '16', '4', 'p2']].flatMap(([n, no, day, st]) => [
            { label: `🎙 MEMO ${no}（飛行${day}日目）　新着`, to: 'memo' + n, if: f => f[st] && !f['m' + n] },
            { label: `🎙 MEMO ${no}（飛行${day}日目）`, to: 'memo' + n, if: f => f[st] && f['m' + n] },
          ]),
          { label: '↩ 戻る', to: 'hub' },
        ]},
      ],
      memo1: [
        fx(() => showPanel('memo1')),
        when(f => f.m1, 'memo1R', 'memo1F'),
      ],
      memo1F: [
        T(memoT, 'ソラ、聞こえる？ 軌道に乗ったよ。\n窓の外、地球がすごく青い。'),
        T(memoT, '……見せたかったな。'),
        T(memoT, 'これから毎日、こうして話しかけるね。\n返事は、まだできなくていいから。'),
        fx(() => { flags.m1 = true; }),
        S('think', '……ソラ？'),
        N('千早さんは、しばらく黙っていた。'),
        jump('memoMenu'),
      ],
      memo1R: [S('think', '「返事は、まだできなくていい」……。'), jump('memoMenu')],
      memo2: [
        fx(() => showPanel('memo2')),
        when(f => f.m2, 'memo2R', 'memo2F'),
      ],
      memo2F: [
        T(memoT, 'ソラ、ドット絵のゲームをしよう。\n塗ったマスは1、白いマスは0。'),
        T(memoT, '35マスなら、5マスずつ7行か、\n7マスずつ5行。どっちかで、絵になる。'),
        fx(() => { flags.m2 = true; }),
        S('think', 'ゲーム……。ナオ、だれに\nこんなことを教えてたんだろう。'),
        jump('memoMenu'),
      ],
      memo2R: [S('think', 'マスの数を、かけ算に分ける……。'), jump('memoMenu')],
      memo3: [
        fx(() => showPanel('memo3')),
        when(f => f.m3, 'memo3R', 'memo3F'),
      ],
      memo3F: [
        T(memoT, 'ソラ、迷子になったら、真上の星を見るの。\n真上の星の赤緯が、いまいる場所の緯度。'),
        T(memoT, '……これ、チハヤの受け売り。'),
        fx(() => { flags.m3 = true; }),
        S('surprise', '……それ、わたしがナオに言ったこと。'),
        S('normal', '訓練の、夜の洋上サバイバル。\n星しか見えない海で、ふたりで。'),
        T(memoT, '経度は、だめ。正確な時計がないと\nわからない。'),
        T(memoT, 'だから迷子になったら、\n時計を持ってる人に聞くこと。'),
        S('think', '「チハヤの受け売り」……。\nじゃあ、ソラは、わたしじゃない。'),
        jump('memoMenu'),
      ],
      memo3R: [S('think', '経度は、正確な時計がないとわからない……。'), jump('memoMenu')],
      memo4: [
        fx(() => showPanel('memo4')),
        when(f => f.m4, 'memo4R', 'memo4F'),
      ],
      memo4F: [
        T(memoT, 'ソラ、今日も計算ありがとう。\n今夜は眠れそうにないから、お薬をもらったの。'),
        T(memoT, 'ソラは眠らなくていいね。\n……おやすみ、ソラ。また明日。'),
        fx(() => { flags.m4 = true; }),
        S('think', '13時02分（世界時）……日本時間で22時02分。\n異常が起きる、45分前ね。'),
        S('worry', '眠り薬を飲んで、眠ったところに……。'),
        jump('memoMenu'),
      ],
      memo4R: [S('think', 'これが、異常の前の、最後のメモ。'), jump('memoMenu')],
      memo5: [
        fx(() => showPanel('memo5')),
        when(f => f.m5, 'memo5R', 'memo5F'),
      ],
      memo5F: [
        T(memoT, 'ソラ、光で話すゲーム。モールスっていうの。\n短く光ればトン、長く光ればツー。'),
        T(memoT, '日本語は、ローマ字にしてね。'),
        fx(() => { flags.m5 = true; }),
        S('normal', '符号表なら、この局の壁に貼ってある。\n昔は、モールスで通信してたから。'),
        jump('memoMenu'),
      ],
      memo5R: [S('think', 'ツーはトン三つぶん。区切りは三つと七つ。'), jump('memoMenu')],

      talkA: [
        S('normal', 'わたしとナオ？ 最終選考まで、\nずっといっしょだった。'),
        S('normal', '最後に、わたしだけ落ちたの。\n目の検査でね。……それだけ。'),
        S('smile', 'ナオは怒ってくれた。\n「チハヤの代わりに、わたしが見てくる」って。'),
        fx(() => { flags.tA = true; }),
        jump('hub'),
      ],
      talkB: [
        S('think', '「ソラ」……わたしの下の名前と、同じ。'),
        N('千早 空。当直表の名前を思い出した。'),
        S('normal', 'でも、ナオにそう呼ばれたことはない。\nあの子は、いつも「チハヤ」だった。'),
        S('think', 'ナオに子どもはいないし、家族は\nお母さんだけ。……ソラって、だれ？'),
        fx(() => { flags.tB = true; flags.sawRoster = true; }),
        jump('hub'),
      ],
      talkC: [
        S('normal', '灯台の光はね、船に「ここが岸だ」って\n教えるためにあるの。'),
        S('think', 'うちのアンテナも、似たようなもの。\n迷子の船を、待ってる。'),
        fx(() => { flags.tC = true; }),
        jump('hub'),
      ],
      lifeS: [
        fx(() => showPanel('life')),
        S('worry', '船内のCO2。このままだと、\n06時20分ごろに6％をこえる。'),
        jump('docs'),
      ],
      orbitS: [
        fx(() => showPanel('orbit')),
        S('think', '四本のうち、本物は一本だけ。\n○が02:31の位置、◆が最接近の点。'),
        jump('docs'),
      ],

      /* ---- 謎1：SCLK（異常の時刻） ---- */
      log: [when(f => f.seenLog, 'logAgain', 'logFirst')],
      logFirst: [
        fx(() => { showPanel('log1'); flags.seenLog = true; }),
        S('normal', '受信時刻と、SCLK、電圧……\nそれから、よくわからない欄がいくつか。'),
        S('think', 'SCLKは船の時計。仕様書によれば、\n計算機が起きてからの秒数よ。'),
        S('think', 'ひばりで何かが起きたのは、いつ？\nそこから、はっきりさせましょう。'),
        jump('q1'),
      ],
      logAgain: [fx(() => showPanel('log1')), S('think', 'SCLKは、計算機が起きてからの秒数……。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: 'ひばりで異常が起きたのは、\n日本時間で何時何分？',
          check: a => { const d = dg(a), n = nz(a); if (/午前|am/.test(n)) return false; return d === '2247' || d === '224700' || (/午後|pm|夜|よる/.test(n) && (d === '1047' || d === '104700')); },
          near: a => {
            const d = dg(a);
            if (/^1347(00)?$/.test(d)) return ['think', '「13時47分」は世界時ね。\n日本時間に直すと？'];
            if (/^0?211(20)?$/.test(d) || d === '7880') return ['think', 'それは、SCLKそのもの。\n受信した時刻から、引いてみて。'];
            if (/^(1558|0?058)(20)?$/.test(d)) return ['think', 'それは受信した時刻。\n計算機が0から数えはじめたのは、もっと前。'];
            if (/^1047(00)?$/.test(d) && !/午前|午後|am|pm|夜|よる/.test(nz(a))) return ['think', '10時47分……午前？ 午後？\nはっきり書いて。'];
            return null;
          },
          hints: [
            'SCLKは「計算機が起きてからの秒数」。\n電源が一瞬でも落ちると、0から数えなおすの。',
            'SCLK 7880 を、時・分・秒に直してみて。\nそれを、受信した時刻から引くの。',
            '7880秒は、2時間11分20秒。\n15:58:20から引くと13:47:00（世界時）。\n日本時間は、その9時間あとよ。',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q1 = true; showPanel('log1'); }),
        S('surprise', '午後十時四十七分……。', 'bounce'),
        S('think', 'その瞬間、電源が一瞬落ちて、\n計算機の時計が0にもどった。'),
        fx(() => hidePanel()),
        N('電話が鳴った。中央管制からだ。'),
        T('中央管制', '22時47分、ひばりの近くで小さな破片を\nレーダーが捉えていた。衝突の可能性がある。'),
        S('worry', '何かが、船に当たった……。'),
        S('think', '予定表だと、ナオは22時から睡眠。\n起きて、対処してくれているといいけど。'),
        jump('hub'),
      ],

      /* ---- 謎2：予備ビット（ドット絵） ---- */
      bitsS: [when(f => f.seenBits, 'bitsAgain', 'bitsFirst')],
      bitsFirst: [
        fx(() => { showPanel('bits'); flags.seenBits = true; }),
        S('think', '予備ビット。ふだんは、ずっと0のはずの欄。'),
        S('surprise', 'それが今夜は、1と0がばらばら。\nちょうど55個で、また0にもどってる。'),
        S('think', 'だれかが、わざと送ってきたのよ。\nでも、どう読めばいいの……？'),
        when(f => f.m2, 'q2', 'bitsMemo'),
      ],
      bitsMemo: [S('normal', '……音声メモに、何か手がかりが\nないかしら。'), jump('q2')],
      bitsAgain: [fx(() => showPanel('bits')), S('think', '55個の、1と0……。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '予備ビットが伝えていることは？',
          check: a => {
            const n = nz(a).replace(/二酸化炭素|にさんかたんそ|炭酸がす|たんさんがす|しーおーつー|しおつ/g, 'co2').replace(/^c02/, 'co2');
            if (n === 'co2' || /^(co2)+$/.test(n)) return true;
            // 「CO2が増えている」など、CO2のあとに説明が続く答えも許す（否定・他の物質の併記は除く）
            return /^(co2)+(が|の|は)?(増|ふえ|ぞうか|上昇|じょうしょう|たま|溜|多|おお|濃|のうど|高|たか|危|きけん|異常|いじょう|発生|はっせい|充満|じゅうまん)/.test(n) && !/ない|なく|じゃ|でわ|では|以外|いがい|ちが|違|o2(?!$)|さんそ|酸素/.test(n.replace(/^(co2)+/, ''));
          },
          near: a => {
            const n = nz(a);
            if (/^(co|c0|c)$/.test(n)) return ['think', 'いい感じ。\n右にも、まだ文字があるわ。'];
            if (/^(o2|02|さんそ|酸素)$/.test(n)) return ['think', '酸素……？\nいちばん左の文字も読んで。'];
            if (/^(5|11|5x11|11x5|55)/.test(dg(a)) && !/[a-z]/.test(n)) return ['think', '並べ方は、それでいいと思う。\n並べたら、何が浮かぶ？'];
            return null;
          },
          hints: [
            '音声メモの「ドット絵のゲーム」。\n1が塗ったマス、0が白いマスよ。',
            '55は、5×11。5個ずつ11行か、\n11個ずつ5行。絵になるほうを探して。',
            '11個ずつ5行に並べると、文字が三つ。\nC、O、それから2。……「CO2」。',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { Audio.sfx('correct'); flash(); }),
        S('surprise', 'CO2……二酸化炭素！', 'bounce'),
        S('think', '船内のCO2が、増えてる……？\n……そうか、この「AUX」の欄。'),
        fx(() => { flags.q2 = true; setScene(api); showPanel('life'); }),
        S('worry', '202……2.02％。これが、船内のCO2。\nふつうは0.5％もないのに。'),
        S('think', '文字の符号じゃなく、絵で送ってきた。\n約束を知らない相手にも、読めるように。'),
        S('worry', 'CO2を吸い取る装置が、\n止まってるのかもしれない。'),
        S('normal', '増え方から見ると、6％をこえるのは……\n明け方、6時20分ごろ。'),
        S('worry', '6％をこえたら、命にかかわる。\nそれが、タイムリミットよ。'),
        S('normal', 'ナオが気づいて、予備の吸収缶に\n替えてくれれば、止まるはずだけど……。'),
        jump('hub'),
      ],

      /* ---- 二回目のパス ---- */
      pass2: [
        fx(() => { hidePanel(); Audio.play('night'); }),
        clock('02:20'),
        N('午前二時二十分。'),
        S('worry', 'CO2が増えるのが止まっていれば、\nナオが吸収缶を替えてくれた証拠。'),
        T('中央管制', 'ひばりの軌道の候補を、四つまで\n絞りこんだ。A、B、C、D。'),
        T('中央管制', 'どれが本物か、決め手がない。\n次のパスのデータを待っている。'),
        fx(() => { showPanel('orbit'); flags.sawOrbit = true; }),
        S('think', '四本の線のうち、一本だけが、\nいまのひばりの通り道。'),
        S('normal', '○は、それぞれの候補で、02時31分に\nいるはずの場所。◆が、灯ヶ崎への最接近。'),
        fx(() => hidePanel()),
        clock('02:31'),
        fx(() => { Audio.play(null); BEEP(); scene({ aos: true }).fn(); }),
        N('午前二時三十一分。'),
        N('ピ、ピ、ピ……。\nまた、あの音が近づいてくる。'),
        S('surprise', '来た！ 二回目！', 'bounce'),
        fx(() => Audio.play('tense')),
        S('normal', '受信機の記録もとって。\n周波数と、信号の強さも全部。'),
        N('十一分後、音は消えた。'),
        scene({ clock: '02:42', aos: false, p2: true }),
        fx(() => showPanel('life')),
        S('worry', 'CO2、3.24％……止まってない。\nナオは、まだ吸収缶を替えてない。'),
        S('think', '心拍は49。じっとしてるのね。\n体力を、温存してるのかしら。'),
        fx(() => hidePanel()),
        S('normal', '今回は、星カメラの画像と、\n受信機の記録。音声メモの続きも。'),
        jump('hub'),
      ],

      /* ---- 謎3：星カメラ（真上の星＝緯度） ---- */
      starS: [when(f => f.seenStar, 'starAgain', 'starFirst')],
      starFirst: [
        fx(() => { showPanel('star'); flags.seenStar = true; }),
        S('normal', 'ひばりの星カメラ。船の真上、\n地球と反対側を、ずっと写してるの。'),
        S('think', '撮られたのは、SCLK 13440。\n下の図は、ひばりの星カタログの星図。'),
        S('normal', 'この一枚から、ひばりの居場所が\n少しでもわからないかな。'),
        when(f => f.m3, 'q3', 'starMemo'),
      ],
      starMemo: [S('think', '……新しく届いた音声メモも、\n聞いておいたほうがよさそう。'), jump('q3')],
      starAgain: [fx(() => showPanel('star')), S('think', '真上の星が、教えてくれること……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: 'この画像を撮ったとき、\nひばりがいた場所の緯度は？',
          check: a => {
            const raw = String(a).normalize('NFKC'); if (/南|マイナス|-|−|^\s*s\s*\d|\d\s*°?\s*s\s*$/i.test(raw)) return false;
            if (dg(a) === '20') return true;
            const nums = raw.match(/\d+(\.\d+)?/g); // 「北緯20.3度」のように小数で答えた場合
            return !!nums && nums.length === 1 && +nums[0] >= 19.5 && +nums[0] <= 20.5;
          },
          near: a => {
            const raw = String(a).normalize('NFKC'), d = dg(a);
            if (/南|マイナス|-|−|^\s*s\s*\d|\d\s*°?\s*s\s*$/i.test(raw) && d === '20') return ['think', '赤緯はプラス。\n北と南、どっちかしら。'];
            if (/^1[5-7]/.test(d)) return ['think', 'それはアルデバランのあたりね。\n画像の「真ん中」は、どこ？'];
            if (/^2[3-5]$/.test(d)) return ['think', 'それは、すばるのあたり。\n画像の真ん中は、もう少し……。'];
            if (/^[3-6]$/.test(d)) return ['think', 'それは赤経（縦線）ね。\n緯度は、横線の数字よ。'];
            return null;
          },
          hints: [
            '音声メモの「迷子になったら」を思い出して。\n真上の星の赤緯が、いる場所の緯度。',
            '画像は、ななめに回ってる。明るい星と、\n小さな星の群れを、星図で探してみて。',
            '明るい星はアルデバラン、群れはすばる。\n画像の真ん中は、そのまんなか。横線を読んで。',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q3 = true; }),
        S('surprise', '北緯20度……！', 'bounce'),
        S('think', '画像を撮ったとき、ひばりは\n北緯20度の上空にいた。'),
        S('worry', 'でも、経度はわからない。ひばりの時計は\n0から数えなおしたSCLKだけだから。'),
        S('normal', '「経度は、正確な時計がないとわからない」\n……音声メモのとおりね。'),
        S('normal', '時計なら、地上にある。\nこの緯度と、わたしたちの時計を合わせれば。'),
        jump('hub'),
      ],

      /* ---- 謎4：受信機（ドップラー） ---- */
      rxS: [when(f => f.seenRx, 'rxAgain', 'rxFirst')],
      rxFirst: [
        fx(() => { showPanel('rx'); flags.seenRx = true; }),
        S('normal', '二回目のパスの、受信機の記録。\n周波数と、信号の強さ。'),
        S('think', '軌道を決めるには、ひばりが灯ヶ崎に\nいちばん近づいた時刻が知りたい。'),
        S('think', 'アンテナは広く聞く設定だったから、\n方向の記録はないの。'),
        jump('q4'),
      ],
      rxAgain: [fx(() => showPanel('rx')), S('think', 'いちばん近づいたのは、いつ……？'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '灯ヶ崎にいちばん近づいたのは、\n日本時間で何時何分？',
          check: a => { const d = dg(a), n = nz(a); if (/午後|pm/.test(n)) return false; return ['237', '0237', '23700', '023700'].includes(d); },
          near: a => {
            const d = dg(a);
            if (/^(0?235|1735)(00)?$/.test(d)) return ['think', '信号の強さは、船の向きでも変わるの。\nもっと確かな手がかりは？'];
            if (/^1737(00)?$/.test(d)) return ['think', 'それは世界時ね。\n日本時間に直して。'];
            if (/^(0?231|0?242|1731|1742)(00)?$/.test(d)) return ['think', 'それは聞こえはじめか、終わり。\n記録のまんなかを見て。'];
            if (/^4374500/.test(d)) return ['think', 'その周波数になった「時刻」は？'];
            return null;
          },
          hints: [
            '信号の強さは、船の向きでも変わる。\nもっと確かなのは、周波数のほう。',
            '近づく船の電波は高く、遠ざかると低く\n聞こえる。切りかわる瞬間が、いちばん近い。',
            '周波数が、ビーコン本来の437.4500に\nぴったりもどったのは、17:37。日本時間だと？',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q4 = true; }),
        S('surprise', '午前二時三十七分。', 'bounce'),
        S('think', '近づいてくる音は高く、遠ざかる音は低い。\n救急車のサイレンと同じね。'),
        S('normal', 'いちばん近い瞬間だけ、ずれがゼロになる。\nこれで、軌道の候補を絞れる。'),
        jump('hub'),
      ],

      /* ---- 三回目のパス ---- */
      pass3: [
        fx(() => { hidePanel(); Audio.play('night'); }),
        clock('03:55'),
        N('午前三時五十五分。'),
        S('normal', '次のパスで、ナオに帰りの時刻を送る。\n手動で逆噴射すれば、帰ってこられる。'),
        S('worry', '……ナオが、起きていれば。'),
        N('CO2は増えつづけている。\n予備の吸収缶は、使われていない。'),
        clock('04:05'),
        fx(() => { Audio.play(null); BEEP(); scene({ aos: true }).fn(); }),
        N('午前四時五分。三回目のパス。'),
        S('surprise', '来た……！ 今度は、船の記録装置の\n中身が、まとめて降りてくる！', 'bounce'),
        fx(() => Audio.play('tense')),
        N('画面を、数字の列が流れていく。'),
        fx(() => { flags.p3 = true; setScene(api); showPanel('light'); }),
        S('think', 'これは、船内の照度センサー。\n明かりの明るさを、一秒ごとに。'),
        S('surprise', '明かりが、点いたり消えたりしてる。\nSCLK 120……22時49分から、ずっと。'),
        S('normal', 'モールスかもしれない。\n音声メモの続きにも、何かあるはず。'),
        S('worry', 'パスは04時16分まで。\nあと十分。……急ぎましょう。'),
        jump('hub'),
      ],

      /* ---- 謎5：照度センサー（モールス） ---- */
      lightS: [when(f => f.seenLight, 'lightAgain', 'lightFirst')],
      lightFirst: [
        fx(() => { showPanel('light'); flags.seenLight = true; }),
        S('think', '点いている長さが、長いのと短いのがある。\n消えている長さも、いろいろ。'),
        S('normal', '下は、この局の壁の符号表よ。'),
        when(f => f.m5, 'q5', 'lightMemo'),
      ],
      lightMemo: [S('normal', '新しく届いた音声メモに、\nモールスの約束があるはずよ。'), jump('q5')],
      lightAgain: [fx(() => showPanel('light')), S('think', '長い光と、短い光……。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: '船の明かりが伝えていることは？',
          check: a => { const n = nz(a).replace(/起/g, 'お'); return /^(naookite|なおおきて)+$/.test(n); },
          near: a => {
            const n = nz(a).replace(/起/g, 'お');
            if (n === 'nao' || n === 'なお') return ['think', 'それは、最初の言葉。\n七秒消えたあとにも、続きがある。'];
            if (n === 'okite' || n === 'おきて') return ['think', 'その前に、もう一つ言葉があるわ。'];
            if (/^ans|^ansr|srmet/.test(n)) return ['think', 'トンとツーが、逆になってないかしら。'];
            if (/^naook|^naoo|^なおお/.test(n)) return ['smile', 'いい感じ。\n最後まで、ていねいに。'];
            return null;
          },
          hints: [
            '音声メモ09の約束を見て。短い光がトン、\n長い光がツー。ツーはトン三つぶん。',
            '1マス1秒。点灯1秒＝トン、3秒＝ツー。\n消灯3秒は文字の区切り、7秒は言葉の区切り。',
            'ツー・トンでN、トン・ツーでA、\nツー三つでO……「NAO OKITE」。',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        fx(() => { Audio.sfx('correct'); flash(); Audio.play(null); }),
        S('surprise', '「NAO OKITE」……。'),
        S('worry', 'ナオ、起きて……？'),
        N('わたしたちは、しばらく動けなかった。'),
        S('worry', '……おかしい。ナオが送ったのなら、\n自分に「起きて」なんて言わない。'),
        S('think', '明かりは22時49分から、ひと晩じゅう\n同じ言葉をくり返してる。'),
        S('think', '心拍は、ずっと50前後。\n眠り薬で、眠っている人の数字。'),
        S('surprise', 'ナオは……最初から、ずっと、\n眠ったままなんだわ。', 'shake'),
        N('22時に眠り薬を飲んで眠ったナオさん。\nCO2がたまって、目を覚ませないまま。'),
        S('worry', 'じゃあ、ドット絵も、星の画像も、\nこの明かりも……だれが？'),
        N('ひばりに乗っている人間は、\nナオさんひとりだけ。'),
        fx(() => showPanel('ship')),
        N('資料の一行が、目に入った。\n「航法支援計算機 NC-07（学習機能つき）」'),
        S('surprise', '……ソラ。', 'bounce'),
        S('think', 'ナオは、船の計算機に話しかけてた。\nゲームを教えて、星を教えて……。'),
        S('sad', 'あの音声メモは、ぜんぶ、\n計算機の「ソラ」に向けたものだった。'),
        S('think', 'ソラには、地上と話す仕組みがない。\n使えたのは、予備ビットと明かりと、\n星のカメラだけ。'),
        fx(() => { hidePanel(); api.showChara(false); Object.assign(flags, { bgMode: 'cabin' }); setScene(api); Audio.play('night'); }),
        N('――ひばりの船内。\n眠ったままの、ナオさん。'),
        N('明かりが、点いては消える。\nナオ、おきて。ナオ、おきて。'),
        N('ひと晩じゅう、何百回も。\nそれでも、ナオさんは目を覚まさない。'),
        N('自分がどこにいるのか、\n今が何時なのかも、わからないまま。'),
        N('ソラは、ナオさんに教わったゲームで、\n地上に助けを呼びつづけていた。'),
        fx(() => { Object.assign(flags, { bgMode: 'room', aos: true }); setScene(api); api.showChara(); }),
        S('sad', '迷子の宇宙飛行士は、ナオじゃなかった。'),
        S('sad', '迷子になっていたのは、\nソラのほうだったのね。'),
        S('think', '……ソラ。わたしと、同じ名前。'),
        S('normal', 'ナオは、自分では帰れない。\n動けるのは、ソラだけ。'),
        S('normal', 'ソラに、帰り道を教えましょう。\nソラにわかる言葉で。'),
        T('中央管制', '計算機に、無人で帰還させるのか？\n前例がない。'),
        S('normal', 'ソラは、迷子のまま、ひと晩じゅう\nナオを守ってた。わたしは信じる。'),
        T('中央管制', '……了解した。指令は、灯ヶ崎に任せる。'),
        fx(() => { flags.q5 = true; save(); }),
        jump('cmdIntro'),
      ],

      /* ---- 謎6：ソラへの指令（すべてを合わせる） ---- */
      cmdIntro: [
        fx(() => { Audio.play('tense'); showPanel('orbit'); }),
        S('normal', 'パスが終わるまで、あと七分。\n指令をつくるわよ。'),
        S('think', 'ソラの時計は、22時47分に0から\n数えなおしたSCLKだけ。'),
        S('think', 'だから逆噴射の時刻は、日本時間じゃなく\nSCLKの秒数で送らないと伝わらない。'),
        S('normal', 'どの軌道か。いつ撃つか。\nそれは、ソラの時計で何秒か。'),
        S('normal', '手がかりは、ここまでで全部そろってる。'),
        jump('q6'),
      ],
      q6: [
        { t: 'input', id: 'q6', prompt: 'ソラに送る逆噴射の時刻は、\nSCLKで何秒？', inputmode: 'numeric',
          check: a => dg(a).replace(/^0+/, '') === '21900',
          near: a => {
            const d = dg(a).replace(/^0+/, ''), n = nz(a);
            if (/^452(00)?$/.test(d)) return ['think', 'それは日本時間ね。\nソラの時計、SCLKに直して。'];
            if (/時間/.test(n) && /^(65|605|6050|60500)$/.test(d)) return ['think', '22時47分からの時間は合ってる。\n秒に直して。'];
            if (d === '24900' || /^542(00)?$/.test(d)) return ['think', 'それは着水の時刻。\n逆噴射は、その50分前よ。'];
            if (['21660', '22140', '21480'].includes(d)) return ['think', 'その軌道で合ってる？ 02時31分の緯度と、\n最接近の時刻を、もう一度。'];
            if (['16320', '15900', '16200', '16560'].includes(d)) return ['think', 'その時刻だと、指令が間に合わない。\n送れるのは04:05からよ。'];
            if (['27480', '27060', '27240', '27720'].includes(d)) return ['think', 'それだと、CO2の期限に間に合わない。'];
            if (d === '13440') return ['think', 'それは、星の画像を撮ったSCLK。'];
            if (d === '54300' || d === '54060') return ['think', '時刻の基準が、世界時と日本時間で\nまざってないかしら。'];
            return null;
          },
          hints: [
            'まず軌道。SCLK 13440は日本時間の何時何分？\nその時の緯度と、最接近の時刻で選んで。',
            '両方に合うのは、C。逆噴射は着水の50分前。\n指令は04:05〜04:16、着水は06:20より前。',
            'Cの05:42に着水なら、逆噴射は04:52。\n22時47分から6時間5分後＝21900秒よ。',
          ],
          wrong: WRONG, ok: 'q6ok' },
      ],
      q6ok: [
        fx(() => { Audio.sfx('unlock'); flags.q6 = true; showPanel('cmd'); }),
        S('normal', '指令、できた。\n「無人帰還。逆噴射、SCLK 21900」'),
        S('normal', '……送信して。'),
        N('赤いカバーを上げて、送信ボタンを押す。\n電波が、夜空へ飛んでいく。'),
        fx(() => { flash(); Audio.sfx('tick', 3); }),
        N('……数秒後。'),
        N('予備ビットが、また動きはじめた。\n今度は、35個。'),
        fx(() => showPanel('ok')),
        S('surprise', '35個……7マスずつ、5行に並べて……'),
        fx(() => Audio.seq([72, 76, 79, 84], .22, 'box')),
        S('tearsmile', '「OK」……！', 'bounce'),
        N('ソラからの、はじめての返事だった。'),
        scene({ clock: '04:16', aos: false }),
        fx(() => hidePanel()),
        N('午前四時十六分。\nひばりは、水平線の向こうへ消えた。'),
        jump('wait'),
      ],

      /* ---- 帰還 ---- */
      wait: [
        fx(() => Audio.play('night')),
        clock('04:52'),
        N('午前四時五十二分。'),
        N('ここからは見えない地球の裏側で、\nひばりのエンジンが火を噴いている……はず。'),
        S('worry', '……あとは、待つだけね。'),
        N('千早さんの手は、少しふるえていた。'),
        clock('05:36'),
        N('午前五時三十六分。電話が鳴った。'),
        T('中央管制', '回収船から映像。パラシュートの\n開傘を確認！ ひばりが降りてくる！'),
        fx(() => { api.showChara(false); Object.assign(flags, { bgMode: 'dawn' }); setScene(api); Audio.play('ending'); }),
        N('モニターに、遠い海の夜明けが映る。'),
        N('白みはじめた空に、小さな花が開いた。\nオレンジと白の、パラシュート。'),
        N('午前五時四十二分。予定どおり、\nひばりは静かに海に降りた。'),
        T('中央管制', '回収班がハッチを開放。\n……七瀬飛行士、意識あり！'),
        fx(() => { Object.assign(flags, { bgMode: 'room', clock: '05:58' }); setScene(api); api.showChara(); }),
        S('tearsmile', '……よかった。……ほんとうに。'),
        S('tearsmile', 'おかえり、ナオ。\n……おかえり、ソラ。'),
        jump('epilogue'),
      ],
      epilogue: [
        fx(() => { hidePanel(); Audio.play('bright'); }),
        clock('13:10'),
        N('その日の昼。'),
        N('病院のナオさんから、灯ヶ崎に\n短い音声メモが届いた。'),
        T(memoT, 'チハヤ、ありがとう。\n……それから、ソラのこと、聞いた。'),
        T(memoT, 'ソラって名前、あなたからもらったの。\n勝手にごめんね。'),
        T(memoT, 'いっしょに宇宙へ行くはずだった人の\n名前を、連れていきたかった。'),
        S('tearsmile', '……ばか。'),
        T(memoT, '迷子になったら星を見ろって、\nあなたが教えてくれたこと。'),
        T(memoT, 'ソラにも教えたの。ソラは星を見て、\nそれから、時計を持ってる人を見つけた。'),
        S('smile', '迷子の宇宙飛行士は、\nちゃんと帰り道を見つけたのね。'),
        N('ひばりの記録装置には、最後に\nもうひとつ、ドット絵が残っていたという。'),
        fx(() => showPanel('last')),
        S('smile', '……どういたしまして、ソラ。', 'bounce'),
        fx(() => hidePanel()),
        N('灯ヶ崎の灯台が、昼の光の中で、\nゆっくりと眠りについた。'),
        { t: 'clear' },
      ],
    };
  },
});
