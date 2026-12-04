/* 終電と七つの駅 — シナリオ */

/* ---------- 背景（夜の電車の車内） ---------- */
const BG = `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="sd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9a93"/><stop offset="1" stop-color="#5c655f"/></linearGradient>
    <linearGradient id="sd-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9ddd0"/><stop offset="1" stop-color="#9da59a"/></linearGradient>
    <linearGradient id="sd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1c"/><stop offset=".6" stop-color="#16214a"/><stop offset="1" stop-color="#2a3263"/></linearGradient>
    <linearGradient id="sd-seat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d62a3"/><stop offset="1" stop-color="#2d3a6d"/></linearGradient>
    <linearGradient id="sd-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57524a"/><stop offset="1" stop-color="#26231f"/></linearGradient>
    <linearGradient id="sd-door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3b9ae"/><stop offset="1" stop-color="#9aa196"/></linearGradient>
    <linearGradient id="sd-refl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="sd-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6" stop-opacity=".55"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient>
    <radialGradient id="sd-vig" cx=".5" cy=".45" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#sd-wall)"/>
  <!-- 天井と蛍光灯 -->
  <rect width="1600" height="122" fill="url(#sd-ceil)"/>
  <rect y="120" width="1600" height="6" fill="#737b70"/>
  <ellipse cx="420" cy="60" rx="330" ry="70" fill="url(#sd-glow)"/><ellipse cx="1180" cy="60" rx="330" ry="70" fill="url(#sd-glow)"/>
  <rect x="230" y="50" width="380" height="16" rx="8" fill="#fdfff4"/><rect x="990" y="50" width="380" height="16" rx="8" fill="#fdfff4"/>
  <!-- 窓 -->
  <rect x="318" y="278" width="964" height="282" rx="18" fill="#59615b"/>
  <rect x="330" y="290" width="940" height="258" rx="12" fill="url(#sd-sky)"/>
  <g id="sd-out">
    <g id="sd-stars"></g>
    <circle cx="1130" cy="345" r="26" fill="#f7efcf"/><circle cx="1142" cy="337" r="24" fill="#0b1230"/>
    <path d="M330 500 Q420 462 520 486 T720 474 T930 490 T1120 470 T1270 488 L1270 548 L330 548Z" fill="#0a0f24"/>
    <g fill="#ffd27a" opacity=".85">
      <rect x="452" y="505" width="5" height="4"/><rect x="470" y="512" width="4" height="4"/><rect x="610" y="500" width="5" height="4"/>
      <rect x="790" y="508" width="4" height="4"/><rect x="1004" y="503" width="5" height="4"/><rect x="1180" y="510" width="4" height="4"/>
    </g>
  </g>
  <g id="sd-sign" style="display:none">
    <rect x="330" y="496" width="940" height="52" fill="#2a2d38"/><rect x="330" y="494" width="940" height="5" fill="#d9b64a"/>
    ${[485, 1115].map((cx, i) => `<rect x="${cx - 118}" y="420" width="7" height="78" fill="#8b9096"/><rect x="${cx + 111}" y="420" width="7" height="78" fill="#8b9096"/>
    <ellipse cx="${cx}" cy="398" rx="190" ry="66" fill="url(#sd-glow)"/>
    <rect x="${cx - 140}" y="354" width="280" height="72" rx="6" fill="#f5f4ee"/>
    <rect x="${cx - 140}" y="410" width="280" height="8" fill="#3f7d6c"/>
    <text class="sd-signName" x="${cx}" y="398" text-anchor="middle" font-size="36" font-weight="700" fill="#22262c" font-family="'Zen Maru Gothic',sans-serif" letter-spacing="5">きいろ</text>`).join('')}
  </g>
  <rect x="633" y="290" width="14" height="258" fill="#59615b"/><rect x="953" y="290" width="14" height="258" fill="#59615b"/>
  <polygon points="340,292 520,292 380,546 340,546" fill="url(#sd-refl)"/><polygon points="980,292 1100,292 1000,546 980,546" fill="url(#sd-refl)"/>
  <!-- ドア -->
  <g>
    <rect x="96" y="232" width="214" height="590" fill="#7d857a"/>
    <rect x="106" y="242" width="96" height="580" fill="url(#sd-door)"/><rect x="204" y="242" width="96" height="580" fill="url(#sd-door)"/>
    <rect x="122" y="300" width="64" height="200" rx="8" fill="url(#sd-sky)"/><rect x="220" y="300" width="64" height="200" rx="8" fill="url(#sd-sky)"/>
    <rect x="1290" y="232" width="214" height="590" fill="#7d857a"/>
    <rect x="1300" y="242" width="96" height="580" fill="url(#sd-door)"/><rect x="1398" y="242" width="96" height="580" fill="url(#sd-door)"/>
    <rect x="1316" y="300" width="64" height="200" rx="8" fill="url(#sd-sky)"/><rect x="1414" y="300" width="64" height="200" rx="8" fill="url(#sd-sky)"/>
  </g>
  <!-- ドアの上の路線図と電光掲示板 -->
  <rect x="106" y="190" width="194" height="34" rx="4" fill="#f2f0e6"/>
  <line x1="122" y1="208" x2="286" y2="208" stroke="#d98a3a" stroke-width="4"/>
  <g fill="#fff" stroke="#d98a3a" stroke-width="3">${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${124 + i * 27}" cy="208" r="5"/>`).join('')}</g>
  <rect x="1310" y="192" width="174" height="30" rx="4" fill="#111318"/>
  <!-- 中吊り広告 -->
  <g>
    <line x1="470" y1="126" x2="470" y2="142" stroke="#888"/><line x1="610" y1="126" x2="610" y2="142" stroke="#888"/>
    <rect x="440" y="140" width="200" height="96" rx="3" fill="#f4e6c4"/><circle cx="490" cy="188" r="22" fill="#e9b949"/><rect x="530" y="166" width="90" height="10" fill="#c97b4a"/><rect x="530" y="186" width="70" height="8" fill="#d9c49a"/><rect x="530" y="202" width="80" height="8" fill="#d9c49a"/>
    <line x1="770" y1="126" x2="770" y2="142" stroke="#888"/><line x1="890" y1="126" x2="890" y2="142" stroke="#888"/>
    <rect x="740" y="140" width="180" height="96" rx="3" fill="#e5d2e2"/><rect x="760" y="160" width="140" height="12" fill="#8a5d86"/><rect x="760" y="184" width="100" height="8" fill="#c7a9c4"/><rect x="760" y="200" width="120" height="8" fill="#c7a9c4"/>
    <line x1="1050" y1="126" x2="1050" y2="142" stroke="#888"/><line x1="1190" y1="126" x2="1190" y2="142" stroke="#888"/>
    <rect x="1020" y="140" width="200" height="96" rx="3" fill="#cfe0e4"/><path d="M1040 220 q30 -40 60 0 t60 0" stroke="#4c86a0" stroke-width="5" fill="none"/><rect x="1040" y="160" width="120" height="12" fill="#4c86a0"/>
  </g>
  <!-- 吊り革 -->
  <rect x="96" y="250" width="1408" height="8" rx="4" fill="#cfd3c9"/>
  <g>${[380, 480, 580, 700, 800, 900, 1020, 1120, 1220].map(x => `<rect x="${x - 4}" y="256" width="8" height="56" rx="3" fill="#2f343c"/><circle cx="${x}" cy="330" r="19" fill="none" stroke="#ebe8de" stroke-width="7"/>`).join('')}</g>
  <!-- 座席 -->
  <rect x="290" y="520" width="26" height="210" rx="12" fill="#c5cabf"/><rect x="1284" y="520" width="26" height="210" rx="12" fill="#c5cabf"/>
  <rect x="316" y="566" width="968" height="92" rx="18" fill="url(#sd-seat)"/>
  ${[1, 2, 3, 4, 5, 6].map(i => `<line x1="${316 + i * 138}" y1="574" x2="${316 + i * 138}" y2="650" stroke="#26315c" stroke-width="2" opacity=".6"/>`).join('')}
  <rect x="306" y="648" width="988" height="62" rx="16" fill="#3a4a86"/>
  <rect x="316" y="708" width="968" height="66" fill="#34322e"/>
  <g stroke="#4a4740" stroke-width="3">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<line x1="${380 + i * 75}" y1="722" x2="${380 + i * 75}" y2="760"/>`).join('')}</g>
  <rect y="772" width="1600" height="128" fill="url(#sd-floor)"/>
  <rect width="1600" height="900" fill="url(#sd-vig)"/>
</svg>`;

/* ---------- 立ち絵（車掌の少年ソラ）：帽子と「現実の服」を足す ---------- */
const CAP = `<g id="sd-cap">
  <path d="M80 108 Q74 50 150 44 Q226 50 220 108 Z" fill="#1f2a4d"/>
  <path d="M84 96 Q150 84 216 96 L218 112 Q150 100 82 112 Z" fill="#141b33"/>
  <circle cx="150" cy="74" r="11" fill="#d8b45a"/><path d="M144 74 l6 -7 l6 7 l-6 7z" fill="#1f2a4d"/>
  <path d="M86 108 Q150 134 214 108 Q150 120 86 108Z" fill="#0d1224"/>
</g>`;
const REAL = `<g id="sd-real"><path d="M66 520 L82 300 Q96 262 150 255 Q204 262 218 300 L234 520 Z" fill="#e0a13c"/>
  <path d="M96 290 Q150 250 204 290 Q190 316 150 318 Q110 316 96 290 Z" fill="rgba(0,0,0,.15)"/>
  <line x1="138" y1="310" x2="134" y2="372" stroke="#f4f1ea" stroke-width="3"/><line x1="162" y1="310" x2="166" y2="372" stroke="#f4f1ea" stroke-width="3"/>
  <rect x="108" y="420" width="84" height="44" rx="10" fill="rgba(0,0,0,.12)"/></g>`;
const CHARA_OPT = { name: 'ソラ', hair: 'short', hairColor: '#3a2a22', outfit: 'blazer', outfitColor: '#24305a', accent: '#c0394b', accessory: 'none' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT)
  .replace('<ellipse cx="150" cy="168"', REAL + '<ellipse cx="150" cy="168"')
  .replace(/<\/svg>\s*$/, CAP + '</svg>');

/* ---------- パネル（手がかりの絵） ---------- */
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;

function mirrorPanel() {
  return `<svg class="sd-svg" viewBox="0 0 360 170" style="width:min(76vw,360px)">
    <defs><linearGradient id="sd-mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset="1" stop-color="#18204a"/></linearGradient></defs>
    <rect width="360" height="170" fill="url(#sd-mg)"/>
    ${[50, 150, 250, 330].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="22" stroke="rgba(255,255,255,.12)" stroke-width="3"/><circle cx="${x}" cy="32" r="10" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"/>`).join('')}
    <g transform="translate(360 0) scale(-1 1)">
      <rect x="28" y="66" width="304" height="56" rx="6" fill="rgba(255,140,40,.07)" stroke="rgba(255,160,60,.3)"/>
      <text x="180" y="106" text-anchor="middle" font-size="31" font-weight="700" fill="#ffb04f" ${FONT} letter-spacing="3" style="filter:drop-shadow(0 0 5px #ff8a1a)">ツギハ　ロケット</text>
    </g>
    <polygon points="20,170 90,0 130,0 60,170" fill="rgba(255,255,255,.05)"/>
  </svg><div class="cap">向かいの窓ガラスに映る文字（掲示板そのものは真っ暗）</div>`;
}

function adPanel() {
  const kernels = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) kernels.push(`<circle cx="${42 + c * 8}" cy="${92 + r * 10}" r="3.4" fill="#f6c93b" stroke="#d9a520" stroke-width=".8"/>`);
  return `<svg class="sd-svg" viewBox="0 0 400 220" style="width:min(80vw,400px)">
    <rect width="400" height="220" rx="8" fill="#fbf2d8"/>
    <rect x="6" y="6" width="388" height="208" rx="6" fill="none" stroke="#d6a65c" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="200" y="34" text-anchor="middle" font-size="17" font-weight="700" fill="#8a4b22" ${FONT}>ゆめのやおや　なぞなぞ広告</text>
    <text x="200" y="56" text-anchor="middle" font-size="12" fill="#a0703f" ${FONT}>こたえが　つぎの　えき！</text>
    <!-- とうもろこし -->
    <path d="M50 182 Q22 150 30 96 Q38 130 50 150Z" fill="#6fa64a"/><path d="M50 182 Q78 150 70 96 Q62 130 50 150Z" fill="#5d9440"/>
    <ellipse cx="50" cy="122" rx="15" ry="42" fill="#f3c63f"/>${kernels.join('')}
    <path d="M50 80 q-4 -14 -10 -18 M50 80 q2 -16 8 -20" stroke="#b9873a" stroke-width="2" fill="none"/>
    <text x="96" y="134" text-anchor="middle" font-size="28" fill="#5a3a20" ${FONT}>−</text>
    <rect x="110" y="106" width="78" height="38" rx="6" fill="#fff" stroke="#c9a46e"/>
    <text x="149" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="#3a2a1a" ${FONT}>もろこし</text>
    <text x="206" y="134" text-anchor="middle" font-size="28" fill="#5a3a20" ${FONT}>＋</text>
    <!-- だいこん -->
    <path d="M240 96 Q226 70 232 58 Q240 76 244 92Z M246 94 Q248 64 258 56 Q256 78 250 94Z M252 96 Q268 72 276 70 Q266 88 256 98Z" fill="#62a24c"/>
    <path d="M234 96 Q250 90 266 96 Q266 150 250 190 Q236 150 234 96Z" fill="#fbfbf4" stroke="#cfcfbf" stroke-width="1.5"/>
    <path d="M240 120 q6 2 10 0 M244 146 q5 2 9 0" stroke="#d4d4c4" stroke-width="1.4" fill="none"/>
    <text x="294" y="134" text-anchor="middle" font-size="28" fill="#5a3a20" ${FONT}>−</text>
    <rect x="308" y="106" width="48" height="38" rx="6" fill="#fff" stroke="#c9a46e"/>
    <text x="332" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="#3a2a1a" ${FONT}>こん</text>
    <text x="374" y="134" text-anchor="middle" font-size="24" fill="#5a3a20" ${FONT}>＝？</text>
    <text x="200" y="206" text-anchor="middle" font-size="12" fill="#a0703f" ${FONT}>※えきの　なまえで　こたえてね</text>
  </svg><div class="cap">天井から下がる中吊り広告</div>`;
}

function q3Panel() {
  const cols = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や　ゆ　よ', 'らりるれろ', 'わ　　　を'];
  const tint = ['#fde3e0', '#fdf0d6', '#e4f3dc', '#dcecf6', '#ece2f6'];
  let grid = '';
  cols.forEach((col, c) => {
    const x = 330 - c * 30;
    grid += `<rect x="${x - 14}" y="40" width="28" height="152" rx="4" fill="${tint[c % 5]}"/>`;
    [...col].forEach((ch, r) => { if (ch !== '　') grid += `<text x="${x}" y="${62 + r * 30}" text-anchor="middle" font-size="20" font-weight="700" fill="#3a2a2a" ${FONT}>${ch}</text>`; });
  });
  grid += `<text x="22" y="62" text-anchor="middle" font-size="20" font-weight="700" fill="#3a2a2a" ${FONT}>ん</text>`;
  return `<div class="sd-q3">
    <svg class="sd-svg" viewBox="0 0 160 200" style="width:min(40vw,150px)">
      <rect width="160" height="200" rx="6" fill="#fdfaf0"/>
      ${[58, 92, 126, 160].map(y => `<line x1="10" x2="150" y1="${y}" y2="${y}" stroke="#bcd3e6" stroke-width="1"/>`).join('')}
      <line x1="26" x2="26" y1="0" y2="200" stroke="#f0b4b4" stroke-width="1"/>
      <text x="88" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#2f3f66" ${FONT}>とうだい はっしゃ</text>
      <text x="88" y="84" text-anchor="middle" font-size="26" fill="#333" ${MIN}>1:02</text>
      <text x="88" y="118" text-anchor="middle" font-size="26" fill="#333" ${MIN}>9:03</text>
      <text x="88" y="152" text-anchor="middle" font-size="26" fill="#333" ${MIN}>2:01</text>
      <text x="88" y="186" text-anchor="middle" font-size="11.5" fill="#7a5a3a" ${FONT}>つぎのえきは このなか</text>
    </svg>
    <svg class="sd-svg" viewBox="0 0 350 205" style="width:min(80vw,330px)">
      <rect width="350" height="205" rx="8" fill="#fff8ea"/>
      <text x="175" y="27" text-anchor="middle" font-size="16" font-weight="700" fill="#b5523b" ${FONT}>あいうえおひょう</text>
      ${grid}
    </svg>
  </div><div class="cap">ソラの車掌手帳と、壁に貼られたあいうえお表</div>`;
}

function crayfish(cx, cy) {
  return `<g transform="translate(${cx} ${cy}) scale(1.3)" stroke="#8c1f16" stroke-width="1.6" stroke-linejoin="round">
    <path d="M-6 -2 Q0 -10 6 -2 L8 14 Q0 18 -8 14Z" fill="#d8402e"/>
    <path d="M-7 14 L7 14 L6 21 L-6 21Z M-6 21 L6 21 L5 27 L-5 27Z" fill="#d8402e"/>
    <path d="M-5 27 L5 27 L9 33 L0 30 L-9 33Z" fill="#d8402e"/>
    <path d="M-5 -4 Q-14 -12 -14 -22 M5 -4 Q14 -12 14 -22" fill="none"/>
    <path d="M-14 -22 q-9 -2 -8 -10 q4 2 7 5 q1 -6 6 -6 q0 7 -5 11Z M14 -22 q9 -2 8 -10 q-4 2 -7 5 q-1 -6 -6 -6 q0 7 5 11Z" fill="#d8402e"/>
    <path d="M-7 4 l-8 3 M-7 9 l-8 4 M7 4 l8 3 M7 9 l8 4" fill="none"/>
    <path d="M-2 -8 l-3 -9 M2 -8 l3 -9" fill="none"/>
  </g>`;
}
function rainbow(cx, cy) {
  return ['#e0453a', '#f0a03a', '#f2d84a', '#5cb85c', '#4a8fd9', '#8a5ac9'].map((c, i) =>
    `<path d="M${cx - 28 + i * 4} ${cy} A${28 - i * 4} ${24 - i * 4} 0 0 1 ${cx + 28 - i * 4} ${cy}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join('');
}

function mapPanel(f) {
  const xs = [35, 102, 168, 235, 302, 368, 435], Y = 120;
  const names = ['きいろ', f.q1 ? 'ろけっと' : '', f.q2 ? 'とうだい' : '', f.q3 ? 'いるか' : '', f.q4 ? 'かに' : '', f.q4 ? 'にじ' : '', ''];
  const up = i => i % 2 === 0;
  let s = `<rect width="470" height="240" rx="8" fill="#f3f0e4"/>
    <text x="14" y="26" font-size="15" font-weight="700" fill="#7a5a3a" ${FONT}>ろせんず</text>
    <path d="M${xs[0]} ${Y} ${xs.slice(1).map((x, i) => `Q${x - 33} ${Y + (i % 2 ? 6 : -6)} ${x} ${Y}`).join(' ')}" stroke="#e07a2e" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  xs.forEach((x, i) => {
    s += `<circle cx="${x}" cy="${Y}" r="13" fill="#fff" stroke="#e07a2e" stroke-width="3"/><text x="${x}" y="${Y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#7a4a1a" ${FONT}>${i + 1}</text>`;
    const ly = up(i) ? Y - 36 : Y + 50;
    if (i === 4 && f.q3) { s += crayfish(x, Y - 70); if (f.q4) s += `<text x="${x}" y="${Y + 50}" text-anchor="middle" font-size="20" font-weight="700" fill="#2a3a6a" ${FONT}>かに</text>`; return; }
    if (i === 5 && f.q3) { s += rainbow(x, Y + 64); if (f.q4) s += `<text x="${x}" y="${Y - 36}" text-anchor="middle" font-size="20" font-weight="700" fill="#2a3a6a" ${FONT}>にじ</text>`; return; }
    if (i === 6) { s += `<text x="${x}" y="${ly}" text-anchor="middle" font-size="26" font-weight="700" fill="#b0402e" ${FONT}>？</text><text x="${x}" y="${Y + 34}" text-anchor="middle" font-size="11" fill="#7a5a3a" ${FONT}>しゅうてん</text>`; return; }
    if (names[i]) s += `<text x="${x}" y="${ly}" text-anchor="middle" font-size="20" font-weight="700" fill="#2a3a6a" ${FONT}>${names[i]}</text>`;
  });
  const at = !f.q1 ? 1.5 : !f.q2 ? 2 : !f.q3 ? 3 : !f.q4 ? 4 : 6;
  const tx = at % 1 ? (xs[0] + xs[1]) / 2 : xs[at - 1];
  s += `<g transform="translate(${tx} ${Y - 2})"><rect x="-11" y="-30" width="22" height="13" rx="4" fill="#4a7fc1"/><rect x="-7" y="-27" width="5" height="5" fill="#fff"/><rect x="2" y="-27" width="5" height="5" fill="#fff"/><path d="M0 -15 l-4 -2 l8 0z" fill="#4a7fc1"/></g>`;
  return `<svg class="sd-svg" viewBox="0 0 470 240" style="width:min(80vw,470px)">${s}</svg>
    <div class="cap">ドアの上の路線図（駅名はソラのクレヨン）</div>`;
}

function ticketPanel() {
  const boxes = [0, 1, 2, 3, 4].map(i => {
    const x = 150 + i * 30;
    return `<rect x="${x}" y="58" width="26" height="30" rx="3" fill="#fff" stroke="#6b8a6a"/>` + (i < 4
      ? `<ellipse cx="${x + 13 + (i % 2 ? 2 : -2)}" cy="${73 + (i % 2 ? -2 : 2)}" rx="${15 - i}" ry="${12 + i}" fill="#7385a8" opacity=".75"/>`
      : `<text x="${x + 13}" y="80" text-anchor="middle" font-size="20" fill="#333" opacity=".55" ${FONT}>ん</text>`);
  }).join('');
  return `<svg class="sd-svg" viewBox="0 0 340 150" style="width:min(76vw,340px)">
    <rect width="340" height="150" rx="10" fill="#d9ead2"/>
    <rect x="8" y="8" width="324" height="134" rx="6" fill="none" stroke="#7fa07c" stroke-width="1.5"/>
    <circle cx="36" cy="38" r="17" fill="none" stroke="#c0392b" stroke-width="2"/><text x="36" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#c0392b" ${FONT}>小</text>
    <text x="80" y="44" font-size="13" fill="#46603f" ${FONT}>ゆめのでんしゃ　こども</text>
    <text x="74" y="82" text-anchor="middle" font-size="22" font-weight="700" fill="#24301f" ${FONT}>きいろ</text>
    <text x="124" y="82" text-anchor="middle" font-size="20" fill="#24301f" ${FONT}>→</text>
    ${boxes}
    <text x="306" y="82" text-anchor="middle" font-size="16" fill="#24301f" ${FONT}>ゆき</text>
    <text x="170" y="124" text-anchor="middle" font-size="12" fill="#46603f" ${FONT}>しゃしょう　ソラ　（かえりは　いらない）</text>
    <circle cx="8" cy="100" r="8" fill="#141826"/>
  </svg><div class="cap">ソラの切符。行き先は5文字。読めるのは最後の「ん」だけ</div>`;
}

function photoPanel() {
  return `<svg class="sd-svg" viewBox="0 0 300 200" style="width:min(70vw,300px)">
    <rect width="300" height="200" fill="#f6f0e2"/>
    <rect x="12" y="12" width="276" height="176" fill="#cdb48c"/>
    <rect x="12" y="120" width="276" height="68" fill="#b39a74"/>
    <rect x="186" y="34" width="92" height="120" rx="12" fill="#8f7a5c"/><rect x="200" y="50" width="64" height="40" rx="6" fill="#d8c8a6"/>
    <circle cx="214" cy="128" r="7" fill="#efe2c0"/><circle cx="250" cy="128" r="7" fill="#efe2c0"/>
    <!-- 年配の車掌 -->
    <rect x="84" y="94" width="56" height="94" rx="10" fill="#4a4a5a"/>
    <circle cx="112" cy="74" r="20" fill="#ead6b8"/>
    <path d="M93 68 Q112 52 131 68" fill="none" stroke="#f4f2ec" stroke-width="5"/>
    <path d="M90 62 Q112 34 134 62 Z" fill="#3a3a48"/><rect x="88" y="58" width="48" height="7" fill="#2a2a34"/>
    <path d="M104 84 q8 5 16 0" stroke="#f4f2ec" stroke-width="3" fill="none"/>
    <circle cx="105" cy="73" r="1.8" fill="#333"/><circle cx="119" cy="73" r="1.8" fill="#333"/>
    <!-- ぶかぶかの帽子の男の子 -->
    <rect x="148" y="132" width="34" height="56" rx="8" fill="#9a8a6a"/>
    <circle cx="165" cy="118" r="14" fill="#ead6b8"/>
    <path d="M144 116 Q165 86 186 116 Z" fill="#3a3a48"/><rect x="142" y="110" width="46" height="7" fill="#2a2a34"/>
    <path d="M160 126 q5 4 10 0" stroke="#7a4a3a" stroke-width="2" fill="none"/>
    <path d="M140 140 L128 112" stroke="#4a4a5a" stroke-width="8" stroke-linecap="round"/>
    <rect width="300" height="200" fill="#a0783c" opacity=".12"/>
  </svg><div class="cap">写真の裏：『ソラへ　その帽子は、終点で返してくれればいい。』</div>`;
}

function realPanel() {
  const st = [['港中央', ''], ['黄灯町', '①'], ['星渡', '②'], ['白波岬', '③'], ['海音', '④'], ['磯鳴', '⑤'], ['七彩浜', '⑥'], ['汐灯', '⑦']];
  const xs = st.map((_, i) => 30 + i * 58.5), Y = 104;
  let s = `<rect width="470" height="200" rx="8" fill="#f7f7f2"/>
    <text x="14" y="26" font-size="14" font-weight="700" fill="#2f5d8a" ${FONT}>汐灯線　路線図</text>
    <line x1="${xs[0]}" y1="${Y}" x2="${xs[7]}" y2="${Y}" stroke="#2f7fc1" stroke-width="7" stroke-linecap="round"/>`;
  st.forEach(([n, no], i) => {
    const ly = i % 2 ? Y + 44 : Y - 26;
    s += `<circle cx="${xs[i]}" cy="${Y}" r="${i === 7 ? 11 : 8}" fill="#fff" stroke="#2f7fc1" stroke-width="3"/>
      <text x="${xs[i]}" y="${ly}" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2a3a" ${MIN}>${n}</text>
      <text x="${xs[i]}" y="${ly + (i % 2 ? 18 : -22)}" text-anchor="middle" font-size="11" fill="#6a7a8a" ${FONT}>${no}${i === 7 ? '終点' : ''}</text>`;
  });
  return `<svg class="sd-svg" viewBox="0 0 470 200" style="width:min(80vw,470px)">${s}</svg><div class="cap">本物の路線図（汐灯線）</div>`;
}

/* ---------- 背景の演出 ---------- */
function setStation(api, name) {
  api.flags.sta = name || '';
  const sign = api.$('sd-sign');
  if (!sign) return;
  sign.style.display = name ? '' : 'none';
  if (name) sign.querySelectorAll('.sd-signName').forEach(t => { t.textContent = name; });
  api.game.classList.toggle('sd-tunnel', !name);
}

Nazo.boot({
  id: 'shuden',
  title: '終電と七つの駅',
  titleHTML: '終電と<br>七つの駅',
  label: '謎解きノベル',
  minutes: '約20分',
  hashtag: '終電と七つの駅',
  clearTitle: 'つぎは、終点です。',
  cardTitle: ['終電と', '七つの駅'],
  cardTop: '#1c2448', cardBottom: '#080b18',
  workPage: '../../works/shuden.html',
  guideline: '../../streaming.html',
  bg: BG,
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'night',
  css: `.sd-svg{display:block;margin:0 auto;border-radius:10px;height:auto}
.sd-q3{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
#sd-stars circle{animation:sdtw 2.8s ease-in-out infinite alternate}
#sd-stars circle:nth-child(3n){animation-delay:-1.4s}
#sd-stars circle:nth-child(4n+1){animation-duration:3.6s}
@keyframes sdtw{from{opacity:.25}to{opacity:1}}
#sd-out{transition:opacity 1.2s}
#game.sd-tunnel #sd-out{opacity:.1}
#game.sd-dream #bg{filter:saturate(1.25) hue-rotate(-16deg) brightness(.96)}
#sd-real{display:none}
#chara.real #sd-real{display:inline}`,
  panels: {
    mirror: mirrorPanel, ad: adPanel, q3: q3Panel, ticket: ticketPanel, photo: photoPanel, real: realPanel,
    map: api => mapPanel(api.flags),
  },
  notes: [
    { if: f => f.t1, t: 'ソラの話', p: '「ぼく、この電車の車掌。でも行き先も、駅の名前も、ぜんぶ忘れちゃった」\n車掌がつぎの駅の名前を言わないと、電車はつぎの駅に着けない。' },
    { if: f => f.ticket, t: 'ソラの切符', p: '行き先は5文字。にじんで、読めるのは最後の「ん」だけ。', pv: 'ticket' },
    { if: f => f.sawMap, t: 'ドアの上の路線図', p: '駅はぜんぶで七つ。いちばん最後（7番目）が終点。', pv: 'map' },
    { if: f => f.m1 && !f.q1, t: '窓に映る文字', p: '電光掲示板は真っ暗なのに、向かいの窓にだけ文字が映っている。', pv: 'mirror' },
    { if: f => f.q1, t: '窓に映る文字', p: '解けた：つぎの駅は「ろけっと」' },
    { if: f => f.cap, t: 'ソラの帽子', p: '「この帽子、大事な人に借りたの。終点で返す約束なんだ。……誰だったかな」' },
    { if: f => f.a1 && !f.q2, t: '中吊り広告', pv: 'ad' },
    { if: f => f.q2, t: '中吊り広告', p: '解けた：つぎの駅は「とうだい」' },
    { if: f => f.shiri, t: 'しりとりのきまり', p: 'ソラいわく「『ん』がついたら、そこでおしまい」。' },
    { if: f => f.c1 && !f.q3, t: '車掌手帳とあいうえお表', p: '手帳には「とうだい はっしゃ　1:02　9:03　2:01」と「つぎのえきは このなか」。', pv: 'q3' },
    { if: f => f.q3, t: '車掌手帳の時刻表', p: '解けた：つぎの駅は「いるか」' },
    { if: f => f.q4, t: '5番目の駅', p: '解けた：「かに」。そのつぎは「にじ」。' },
    { if: f => f.t5, t: 'ソラの話（2）', p: '「終点には、ぼくを待ってる人がいる。今日だけは、ぜったい会わなきゃいけないんだ」' },
    { if: f => f.photo, t: '車掌かばんの写真', p: '年配の車掌さんと、ぶかぶかの帽子をかぶった小さな男の子。', pv: 'photo' },
  ],
  setup(api) {
    // 窓の外の星
    let html = '', seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 60; i++) html += `<circle cx="${(340 + rnd() * 920).toFixed(0)}" cy="${(300 + rnd() * 170).toFixed(0)}" r="${(0.8 + rnd() * 1.8).toFixed(1)}" fill="#fff"/>`;
    api.$('sd-stars').innerHTML = html;
  },
  onReset(api) {
    api.game.classList.remove('sd-dream', 'sd-tunnel');
    setStation(api, '');
    api.game.classList.remove('sd-tunnel');
  },
  onContinue(api) {
    api.game.classList.add('sd-dream');
    setStation(api, api.flags.sta || '');
  },
  drawCard(x) {
    // 夜を走る電車の窓（右側）
    const L = 780, T = 120, W = 340, H = 330;
    x.fillStyle = '#5b635d'; x.beginPath(); x.roundRect(L - 14, T - 14, W + 28, H + 28, 26); x.fill();
    const g = x.createLinearGradient(0, T, 0, T + H); g.addColorStop(0, '#060a1c'); g.addColorStop(.65, '#18234e'); g.addColorStop(1, '#2c3566');
    x.fillStyle = g; x.beginPath(); x.roundRect(L, T, W, H, 16); x.fill();
    x.save(); x.beginPath(); x.roundRect(L, T, W, H, 16); x.clip();
    let seed = 3; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    x.fillStyle = '#fff';
    for (let i = 0; i < 70; i++) { x.globalAlpha = .3 + rnd() * .7; x.beginPath(); x.arc(L + rnd() * W, T + rnd() * H * .6, .8 + rnd() * 1.8, 0, Math.PI * 2); x.fill(); }
    x.globalAlpha = 1;
    x.fillStyle = '#f7efcf'; x.beginPath(); x.arc(L + 250, T + 70, 30, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#0c1330'; x.beginPath(); x.arc(L + 264, T + 60, 28, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#0a0f24'; x.beginPath(); x.moveTo(L, T + 250);
    x.quadraticCurveTo(L + 90, T + 215, L + 170, T + 240); x.quadraticCurveTo(L + 260, T + 262, L + W, T + 228); x.lineTo(L + W, T + H); x.lineTo(L, T + H); x.fill();
    // 七つの駅の灯り
    x.strokeStyle = 'rgba(255,200,120,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(L + 20, T + 290); x.lineTo(L + W - 20, T + 290); x.stroke();
    for (let i = 0; i < 7; i++) {
      const cx = L + 30 + i * (W - 60) / 6, cy = T + 290;
      const rg = x.createRadialGradient(cx, cy, 0, cx, cy, 16); rg.addColorStop(0, 'rgba(255,214,140,.9)'); rg.addColorStop(1, 'rgba(255,214,140,0)');
      x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, 16, 0, Math.PI * 2); x.fill();
      x.fillStyle = i === 6 ? '#ffe2a0' : '#ffd27a'; x.beginPath(); x.arc(cx, cy, i === 6 ? 6 : 4, 0, Math.PI * 2); x.fill();
    }
    x.restore();
    x.fillStyle = '#59615b'; x.fillRect(L + W / 2 - 6, T, 12, H);
    // 吊り革
    x.strokeStyle = '#ebe8de'; x.lineWidth = 7;
    [L + 70, L + W - 70].forEach(cx => { x.fillStyle = '#2f343c'; x.fillRect(cx - 4, T - 70, 8, 40); x.beginPath(); x.arc(cx, T - 14, 17, 0, Math.PI * 2); x.stroke(); });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    const station = name => fx(() => setStation(api, name));
    const clean = s => norm(s).replace(/^(つぎは|次は)/, '').replace(/(えき|駅|ゆき|行き|行)$/, '');
    const solved = (k, sfx = 'correct') => fx(() => { hidePanel(); Audio.sfx(sfx); flash(); flags[k] = true; });

    return {
      /* ================= プロローグ（現実） ================= */
      start: [
        fx(() => { Audio.play('night'); setStation(api, ''); api.game.classList.remove('sd-tunnel'); }),
        N('――午前0時2分。\n終電の、うしろから二両目。'),
        N('今日も、会社と家を往復するだけの一日だった。\n窓に映る自分の顔が、ひどく疲れて見える。'),
        N('となりの席で、小学生くらいの男の子がひとり、眠っている。\n大事そうに、紙袋を抱えて。'),
        N('こんな時間に、ひとりで……？\n声をかけようか迷ううちに、まぶたが重くなった。'),
        N('わたしの降りる駅まで、あと一駅。\n……少しだけ、目を閉じた。'),
        fx(() => { Audio.play(null); flash(); api.game.classList.add('sd-dream'); setStation(api, 'きいろ'); }),
        N('……ガタン。'),
        fx(() => Audio.play('night')),
        N('目を開けると、車内には誰もいなかった。\n電車は、どこかの駅を出るところだった。'),
        N('窓の外を、駅名標が流れていく。\nそこには、ひらがなで――『きいろ』。'),
        N('……そんな駅、この路線にはない。'),
        fx(() => api.showChara()),
        S('surprise', 'あ！ おきゃくさん、おきた？', 'bounce'),
        S('smile', 'ぼく、この電車の車掌。\nソラっていうんだ。'),
        N('ぶかぶかの制服に、ぶかぶかの帽子。\nどう見ても、小学生の男の子だ。'),
        S('worry', 'あのね、こまってるの。\nこの電車がどこ行きなのか、ぼく、忘れちゃった。'),
        S('think', '駅の名前も、ぜんぶ。\n車掌がつぎの駅を言わないと、電車は駅に着けないのに……。'),
        station(''),
        N('ふっと、窓の外が真っ暗になった。\n電車はトンネルの中で、止まってしまった。'),
        S('normal', 'ねえ、いっしょに考えて。\nこの車両のどこかに、きっと手がかりがあるよ。'),
        fx(() => { flags.t0 = true; }),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); save(); Audio.play('night'); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '💬 ソラと話す', to: 'talk' },
          { label: '🪟 向かいの窓を見る', to: 'mirror', if: f => !f.q1 },
          { label: '🪧 中吊り広告を見る', to: 'ad', if: f => f.q1 && !f.q2 },
          { label: '📒 車掌手帳を見せてもらう', to: 'techo', if: f => f.q2 && !f.q3 },
          { label: '👜 車掌かばんを開ける', to: 'bag', if: f => f.q4 },
          { label: '🗺 ドアの上の路線図を見る', to: 'map' },
          { label: '🎫 ソラの切符を見る', to: 'ticket', if: f => f.ticket },
          { label: '🚉 この電車の行き先を答える', to: 'destQ', if: f => f.q4 && f.photo && f.ticket },
        ]},
      ],

      /* ---- 会話（進み具合で変わる） ---- */
      // 切符（行き先は5文字・最後が「ん」）は謎5の材料なので、どの時点でも最初の会話で必ず見せる
      talk: [jump(f => !f.t1 ? 'talk1a' : !f.q1 ? 'talk1' : !f.q2 ? 'talk2' : !f.q3 ? 'talk3' : !f.q4 ? 'talk4' : 'talk5')],
      talk1: [when(f => f.t1, 'talk1b', 'talk1a')],
      talk1a: [
        S('normal', 'ぼくの切符、見る？\n行き先が書いてあるはずなんだけど……。'),
        fx(() => { showPanel('ticket'); flags.ticket = true; }),
        S('worry', '行き先のところ、にじんじゃって。\n読めるのは、さいごの『ん』だけ。'),
        S('think', '5文字だったのは、おぼえてるんだけどなあ。'),
        fx(() => hidePanel()),
        S('normal', 'おきゃくさんは？ どこまで行くの？'),
        N('「家まで」と答えかけて、言葉が止まった。\n帰っても、誰も待っていない部屋だ。'),
        S('smile', '……そっか。じゃあ、ぼくといっしょだね。\nわすれんぼう同士だ。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk1b: [
        S('think', '電光掲示板、こわれてるみたい。\nでも、どこかに「つぎの駅」が出てた気がするんだ。'),
        jump('hub'),
      ],
      talk2: [when(f => f.cap, 'talk2b', 'talk2a')],
      talk2a: [
        S('smile', 'ねえ見た？ ロケットのすべり台！\nこの駅、ぼく大好きなんだ。'),
        S('normal', 'ぼくね、大きくなったら、本物の車掌になるの。'),
        S('think', 'この帽子も……大事な人に借りたんだ。\n終点で返す約束なの。'),
        S('worry', '……誰だったかな。\nすごく、すごく大事な人なのに。'),
        fx(() => { flags.cap = true; }),
        jump('hub'),
      ],
      talk2b: [S('think', '天井の広告、なにか書いてあるよ。\nなぞなぞみたいなやつ。'), jump('hub')],
      talk3: [when(f => f.shiri, 'talk3b', 'talk3a')],
      talk3a: [
        S('smile', 'ねえ、ひまだから、しりとりしよう！\nぼくからね。……『でんしゃ』！'),
        { t: 'choice', prompt: '『しゃ』で始まる言葉は……', options: [
          { label: '「しゃしん」', to: 'shiriA' },
          { label: '「しゃりょう」', to: 'shiriB' },
        ]},
      ],
      shiriA: [
        S('surprise', 'あー！ 『ん』がついた！\nおきゃくさんの負けー！', 'bounce'),
        jump('shiriRule'),
      ],
      shiriB: [
        S('think', '『う』……『う』……『うんてんし』！'),
        S('surprise', 'あっ、『ん』がついちゃった！\nぼくの負けだ……。', 'shake'),
        jump('shiriRule'),
      ],
      shiriRule: [
        S('smile', 'しりとりはね、『ん』がついたら、そこでおしまい。\nもう、つづきはないの。'),
        S('think', '……あれ？ なんだろう。\nいま、すごく大事なことを言った気がする。'),
        fx(() => { flags.shiri = true; }),
        jump('hub'),
      ],
      talk3b: [S('normal', 'しりとりは『ん』がついたら、おしまい。\n……やっぱり、なんか大事な気がするんだよなあ。'), jump('hub')],
      talk4: [
        S('smile', 'いるか、きれいだったね。\n夜の水族館って、ぼく初めて見た。'),
        S('think', 'つぎの駅とそのつぎ、名前は出てこないけど、絵なら描けたの。\n路線図に描いといたよ。'),
        jump('hub'),
      ],
      talk5: [
        S('normal', '……少しずつ、思い出してきた。\n終点には、ぼくを待ってる人がいるんだ。'),
        S('think', '今日だけは、ぜったいに会わなきゃいけない。\n……どうしてだっけ。'),
        S('smile', 'ねえ、おきゃくさん。切符と、路線図と……\nぜんぶ合わせたら、わかる気がする。'),
        fx(() => { flags.t5 = true; }),
        jump('hub'),
      ],

      /* ---- 路線図 ---- */
      map: [
        fx(() => { showPanel('map'); flags.sawMap = true; }),
        when(f => f.q3 && !f.q4, 'mapQ', 'mapLook'),
      ],
      mapLook: [
        N('ドアの上の路線図。駅は七つ。\n駅の名前は、クレヨンで書きこまれている。'),
        when(f => f.q4, 'mapLook5', 'mapLook1'),
      ],
      mapLook1: [
        S('think', 'わかった駅は、ぼくが書いてるの。\n7番目が終点。でも名前は、ほんとに思い出せない。'),
        jump('hub'),
      ],
      mapLook5: [
        S('think', 'ここまで来たよ。のこるは、7番目。\n終点だけ。'),
        jump('hub'),
      ],

      /* ================= 謎1：窓に映る文字 ================= */
      mirror: [fx(() => { Audio.play('tense'); showPanel('mirror'); }), when(f => f.m1, 'mirrorQ', 'mirror1')],
      mirror1: [
        N('向かいの窓ガラスに、オレンジ色の文字が光っている。'),
        N('なのに、ドアの上の電光掲示板は、真っ暗なままだ。'),
        S('surprise', 'あ！ あれ、つぎの駅の案内だ！\nでも……なんか、読みにくいね。'),
        fx(() => { flags.m1 = true; }),
        jump('mirrorQ'),
      ],
      mirrorQ: [
        { t: 'input', id: 'q1', prompt: '窓に映った、つぎの駅の名前は？',
          check: a => clean(a).includes('ろけっと'),
          near: a => {
            const n = clean(a);
            if (/とっけろ|はぎつ|とつけろ/.test(n)) return ['think', 'あっ、窓に映ってるんだもん。\n読む順番も、反対なのかも！'];
            if (/ろけと|ろけつと/.test(n)) return ['think', 'おしい！ ちっちゃい文字も、ちゃんと入れて！'];
            if (n === 'つぎは') return ['smile', 'うん、「つぎは」……その後ろが駅の名前だよ！'];
            return null;
          },
          hints: [
            '掲示板は真っ暗なのに、窓にだけ映ってる……。\n窓に映るものって、どう見えるんだっけ？',
            '鏡と同じで、左右が反対になってるんだ。\n文字も、右から順に読んでみて。',
            '右から『ツ』『ギ』『ハ』……つぎは。\nそのあとの4文字が、駅の名前だよ。',
          ],
          wrong: ['うーん、そんな駅だったかなあ……。', 'ちがうみたい。電車、動かないや。'],
          ok: 'q1ok', back: 'hub' },
      ],
      q1ok: [
        solved('q1'),
        S('surprise', 'わかった！\n……つぎはー、ろけっとー！ ろけっとですー！', 'bounce'),
        N('少年が声を張り上げると、窓の文字がすっと消えた。\n電車が、ゆっくりと動き出す。'),
        station('ろけっと'),
        N('ホームに、ロケットの形をした大きなすべり台が立っている。\n駅名標には『ろけっと』。'),
        S('smile', 'ほんとに着いた……！ おきゃくさん、すごい！'),
        N('けれど電車は、ここで止まったまま動かない。\nつぎの駅の名前も、わからないらしい。'),
        jump('hub'),
      ],

      /* ================= 謎2：中吊り広告 ================= */
      ad: [fx(() => { Audio.play('tense'); showPanel('ad'); }), when(f => f.a1, 'adQ', 'ad1')],
      ad1: [
        N('天井から下がる中吊り広告に、ふと目が止まった。'),
        N('『ゆめのやおや　なぞなぞ広告』。\n八百屋の広告に、なぞなぞ……？'),
        S('smile', 'ほら、「こたえが つぎの えき」って書いてある！'),
        fx(() => { flags.a1 = true; }),
        jump('adQ'),
      ],
      adQ: [
        { t: 'input', id: 'q2', prompt: '広告のこたえ（つぎの駅）は？',
          check: a => clean(a.normalize('NFKC').replace(/([トと])ー/g, '$1う')) === 'とうだい' || /灯台|東大/.test(a),
          near: a => {
            const n = clean(a);
            if (n === 'とう' || n === 'だい') return ['think', 'それ、半分だけかも！\nもう一つの野菜も引き算して、くっつけてみて。'];
            if (n === 'だいとう') return ['think', '文字はそろってる！ 並べる順番は、広告の左から、だよ。'];
            if (/こん|かぶ|もろこし|だいこん/.test(n)) return ['think', '野菜の名前から、四角の中の文字を「引く」んだよ。'];
            return null;
          },
          hints: [
            '絵の野菜の名前を、ひらがなで考えてみよう。\n「−」は、その文字を取っちゃうってこと。',
            '黄色いのは「とうもろこし」。\nそこから「もろこし」を取ると……？',
            '「とう」と、白い野菜「だいこん」から「こん」を取った「だい」。\nくっつけると？',
          ],
          wrong: ['うーん、そんな駅、あったかなあ。', 'ちがうみたい……。'],
          ok: 'q2ok', back: 'hub' },
      ],
      q2ok: [
        solved('q2'),
        S('surprise', '「とう」と「だい」……とうだい！\nつぎはー、とうだいー！', 'bounce'),
        station(''),
        N('電車が走り出す。\n窓の外の闇を、白い光がゆっくりと横切った。'),
        station('とうだい'),
        N('岬の上に、灯台が立っている。\n駅名標には『とうだい』。'),
        S('smile', 'ロケット、とうだい……。\nなんだか、知ってる駅ばっかりな気がする。'),
        jump('hub'),
      ],

      /* ================= 謎3：時刻表とあいうえお表 ================= */
      techo: [fx(() => { Audio.play('tense'); showPanel('q3'); }), when(f => f.c1, 'techoQ', 'techo1')],
      techo1: [
        N('ソラが胸ポケットから、小さな手帳を取り出した。'),
        S('normal', '車掌手帳。とうだい駅の時刻表が書いてあるの。'),
        N('1:02、9:03、2:01……。\n終電のあとにしても、9時はおかしい。'),
        N('ふと壁を見ると、子ども向けの『あいうえお表』が貼ってある。'),
        S('think', '「つぎのえきは このなか」……ぼくの字だ。\nでも、書いたのおぼえてないや。'),
        fx(() => { flags.c1 = true; }),
        jump('techoQ'),
      ],
      techoQ: [
        { t: 'input', id: 'q3', prompt: '時刻表がしめす、つぎの駅は？',
          check: a => clean(a) === 'いるか' || a.includes('海豚'),
          near: a => {
            const n = clean(a);
            if (/\d/.test(digits(a)) && digits(a).length >= 2) return ['think', '数字のままじゃなくて、文字にするんだと思う。\n壁のあいうえお表、使えないかな？'];
            if (n.length === 3 && n[0] === 'い') return ['think', '最初の『い』は合ってる！\nのこりの二つも、同じやり方で。'];
            if (n.length === 3 && n[2] === 'か') return ['think', 'さいごの『か』は合ってる気がする！'];
            return null;
          },
          hints: [
            '時刻にしては、へんな数字だよね。\n壁の「あいうえお表」と、合わせてみたら？',
            '「時」が右から何番目の列か、「分」が上から何番目か。\n1:02なら、右から1列目の、上から2番目。',
            '1:02は『い』。9:03は、右から9列目（ら行）の3番目。\nあとは2:01。',
          ],
          wrong: ['うーん、ちがうみたい。', 'その駅じゃない気がする……。'],
          ok: 'q3ok', back: 'hub' },
      ],
      q3ok: [
        solved('q3'),
        S('surprise', 'い・る・か……いるか！\nつぎはー、いるかー！', 'bounce'),
        station(''),
        N('電車は、海ぞいを走りはじめた。'),
        station('いるか'),
        N('ホームの向こうに、夜の水族館。\n大きなガラスの中を、イルカの影が横切った。'),
        S('think', 'つぎの駅……名前は出てこないけど、絵なら描けそう！'),
        N('ソラは背のびをして、ドアの上の路線図に、\nクレヨンで何かを描きこんだ。'),
        jump('hub'),
      ],

      /* ================= 謎4：路線図の絵（見て分かる謎） ================= */
      mapQ: [
        fx(() => Audio.play('tense')),
        N('路線図の5番目と6番目に、クレヨンの絵が増えている。\n赤い生きものと、七色の橋のようなもの。'),
        S('think', '5番目の駅、絵は描けたんだけど……。\nなんだったっけ。ザリガニ？ エビ？ うーん……。'),
        { t: 'input', id: 'q4', prompt: '5番目の駅の名前は？',
          check: a => clean(a) === 'かに' || a.includes('蟹'),
          near: a => {
            const n = clean(a);
            if (/ざりがに|えび|ろぶすた|さそり|ざりがね/.test(n)) return ['think', '絵だけなら、そう見えるけど……。\n駅の名前は、前の駅とつながってるはずなんだ。'];
            if (n === 'にじ') return ['normal', 'それは6番目の駅だね。\n知りたいのは、そのひとつ前！'];
            if (n[0] === 'か') return ['think', '『か』で始まるのは、合ってる気がする！'];
            if (/に$/.test(n)) return ['think', '『に』で終わるのは合ってると思う。\nでも、前の駅からのつながりは……？'];
            return null;
          },
          hints: [
            '書いてある駅の名前、1番目から順に読んでみて。\nなにか、気づかない？',
            'きいろ → ろけっと → とうだい → いるか……しりとりだ！\nつぎは『か』で始まるよ。',
            '『か』で始まって、6番目の『にじ』につながる、赤い生きもの。',
          ],
          wrong: ['うーん、ちがう気がする。', 'その駅じゃないみたい……。'],
          ok: 'q4ok', back: 'hub' },
      ],
      q4ok: [
        solved('q4'),
        S('surprise', 'しりとり……！ だから、かに！\nつぎはー、かにー！', 'bounce'),
        station('かに'),
        N('ホームを、赤いカニが一匹、横歩きしていく。'),
        S('smile', 'そのつぎは、もうわかるよね。\nつぎはー、にじー！'),
        station(''),
        fx(() => Audio.play('night')),
        station('にじ'),
        N('夜なのに、海の上に、淡い虹がかかっていた。\n駅名標には『にじ』。'),
        S('worry', '……でも。そのつぎ。\n終点の名前だけ、どうしても思い出せないんだ。'),
        S('think', 'そうだ、車掌かばん。\nなにか入ってたかもしれない。'),
        jump('hub'),
      ],

      /* ---- 車掌かばん ---- */
      bag: [
        fx(() => { showPanel('photo'); }),
        N('車掌かばんの底から、一枚の写真が出てきた。'),
        N('年配の車掌さんと、ぶかぶかの帽子をかぶった小さな男の子が、\n電車の前で並んでいる。'),
        N('裏には、こう書いてある。\n『ソラへ　その帽子は、終点で返してくれればいい。』'),
        S('worry', 'この人……知ってる。\nすごく、知ってる人なのに……。'),
        fx(() => { flags.photo = true; flags.cap = true; }),
        jump('hub'),
      ],
      ticket: [
        fx(() => showPanel('ticket')),
        N('ソラの切符。行き先は5文字。\nにじんで、読めるのは最後の『ん』だけだ。'),
        jump('hub'),
      ],

      /* ================= 謎5：この電車の行き先 ================= */
      destQ: [
        fx(() => { Audio.play('tense'); showPanel('map'); }),
        S('think', '終点の名前……おきゃくさん、わかる？'),
        { t: 'input', id: 'q5', prompt: 'この電車の行き先――終点の名前は？（5文字）',
          // 「じーちゃん」の長音は norm で消えて「おじちゃん（叔父）」と区別できなくなるので、先に「い」へ置きかえる
          check: a => /じいちゃん|じぃちゃん|じっちゃん|爺ちゃん|祖父ちゃん/.test(clean(a.normalize('NFKC').replace(/([じジ])[ー〜~]/g, '$1い'))),
          near: a => {
            const n = clean(a);
            if (/じいじ|じいさん|じいさま|そふ|祖父|爺/.test(n)) return ['tearsmile', 'うん……その人だ、きっと。でも、ぼくは\n別の呼び方をしてた。『ん』で終わる5文字の。'];
            if (/しゃしょう|車掌/.test(n)) return ['think', '車掌さん……うん、その人も車掌さんだった。\nでも、ぼくはなんて呼んでたんだっけ……。'];
            if (n[0] === 'じ' && /ん$/.test(n)) return ['think', '『じ』で始まって『ん』で終わる……合ってる！\nでも、終点で待ってるのは、写真のあの人なんだ。'];
            if (/^ばあちゃん|^おばあちゃん|^とうちゃん|^かあちゃん|^にいちゃん|^ねえちゃん/.test(n)) return ['think', '呼び方は、そんな感じ！\nでも、しりとりなら『にじ』のつぎは……？'];
            if (n === 'ん') return ['smile', '『ん』は最後の1文字だよ。全部で5文字！'];
            return null;
          },
          hints: [
            '路線図の駅は、しりとりでつながってた。\n『にじ』のつぎだから……『じ』で始まる。',
            'しりとりは『ん』がついたらおしまい。\nだから終点は『ん』で終わる。切符の5文字目も『ん』。',
            '『じ』で始まって『ん』で終わる5文字。待ってるのは、\nこの帽子を貸してくれた写真の人……ぼく、なんて呼んでたっけ。',
          ],
          wrong: ['……ちがう、と思う。', 'その駅じゃない気がする……。'],
          ok: 'q5ok', back: 'hub' },
      ],
      q5ok: [
        fx(() => { hidePanel(); Audio.sfx('unlock'); flash(); flags.q5 = true; Audio.play(null); }),
        S('surprise', '……じいちゃん。', 'bounce'),
        S('tearsmile', 'そうだ……じいちゃんだ。\nこの帽子、じいちゃんのだ！'),
        S('normal', 'じいちゃん、車掌さんなんだ。\n四十年以上、ずーっと、この線で。'),
        S('sad', 'それで、今日が……さいごの日なの。\n最後の電車で、最後の「終点です」を言うんだって。'),
        S('worry', 'ぼく、それを聞きにきたんだ。ひとりで。\nなのに、途中で寝ちゃって……。'),
        fx(() => Audio.play('ending')),
        S('smile', 'おきゃくさん、ありがと。……よし。'),
        S('smile', 'つぎはー、終点ー。じいちゃんー。\nお忘れ物のないよう、ご注意くださいー！', 'bounce'),
        station(''),
        N('電車が、まぶしい光の中へすべりこんでいく。'),
        S('normal', 'おきゃくさんも、ちゃんと思い出してね。\n……自分の、行き先。'),
        fx(() => { api.chara.classList.add('vanish'); }),
        N('光の中で、少年の声が遠くなっていった。'),
        fx(() => { flash(); Audio.play(null); }),
        jump('wake'),
      ],

      /* ================= エピローグ（現実） ================= */
      wake: [
        fx(() => { api.game.classList.remove('sd-dream'); setStation(api, ''); api.game.classList.remove('sd-tunnel'); api.chara.classList.remove('vanish', 'show'); api.chara.classList.add('real'); api.setFace('normal'); }),
        N('――ガタン。'),
        fx(() => Audio.play('night')),
        N('目を開けると、見慣れた終電の車内だった。\n向かいの席で、酔った会社員がいびきをかいている。'),
        N('肩が重い。\nとなりの男の子が、わたしにもたれて眠っていた。'),
        N('紙袋から出したらしい古い車掌帽を、\nぶかぶかにかぶったまま。'),
        T('車内放送', 'まもなく、終点、汐灯（しおあかり）です。\nお忘れ物のないよう、ご注意ください。'),
        N('しわがれた、やさしい声だった。'),
        fx(() => showPanel('real')),
        N('ドアの上の路線図を見上げる。\n黄灯町、星渡、白波岬、海音、磯鳴、七彩浜。そして、汐灯。'),
        N('――七つの駅。'),
        N('黄色い駅舎の黄灯町。科学館のロケットが見える星渡。\n灯台の白波岬。水族館の海音。'),
        N('カニの多い磯鳴の浜。虹の名所の七彩浜。\nあの夢の駅は、ぜんぶ、この線の駅だったのだ。'),
        fx(() => { hidePanel(); api.showChara(); }),
        S('surprise', '……ん。……あっ！\nいまの、じいちゃんの声だ！', 'bounce'),
        N('男の子が飛び起きた。\nその顔は――夢の中の、小さな車掌だった。'),
        S('worry', 'どうしよう、寝ちゃった……。\nじいちゃん、いちばんうしろの車掌室にいるのに。'),
        S('normal', 'あのね、じいちゃん、今日で車掌さんをやめるの。\nだから最後の「終点です」を、近くで聞きたくて。'),
        S('smile', 'ぼくね、この線の駅に、ぜんぶ自分で名前をつけてるんだ。\nきいろ、ろけっと、とうだい、いるか、かに、にじ。'),
        S('smile', 'しりとりになってるんだよ！ それで終点が『じいちゃん』。\n『ん』がつくから、そこでおしまい！'),
        N('言葉が出なかった。\n夢の中で、何度も見た路線図だった。'),
        { t: 'choice', prompt: '', options: [{ label: '🚶 いっしょに、最後尾の車掌室へ行く', to: 'walk' }] },
      ],
      walk: [
        N('わたしたちは、ゆれる車内を、うしろへ歩いた。'),
        N('最後尾の車掌室。\nガラスの向こうに、白髪の車掌が立っている。'),
        N('男の子に気づいて、車掌の目が、まんまるになった。'),
        fx(() => Audio.play('ending')),
        T('車内放送', '……本日も、汐灯線をご利用いただき、\nまことにありがとうございました。'),
        T('車内放送', '私事ではございますが、わたくし本日の乗務をもちまして、\n四十二年の車掌の仕事を終えます。'),
        T('車内放送', '最後の終電を、小さな車掌さんにも見送っていただきました。\n……長いあいだ、ありがとうございました。'),
        N('男の子は、ぶかぶかの帽子をかぶりなおして、\nまっすぐに敬礼した。'),
        S('tearsmile', 'じいちゃん、おつかれさまでした！'),
        N('ガラスの向こうで、老いた車掌が、\nゆっくりと敬礼を返した。'),
        station('汐灯'),
        N('――終点、汐灯。'),
        T('車掌', 'お客さん、孫がお世話になったようで。\n肩を借りて、ぐっすりでしたな。'),
        S('normal', 'じいちゃん、帽子、返すね。約束だから。'),
        T('車掌', '……いや。それは、おまえが持っていなさい。\nつぎの車掌さんに、な。'),
        S('tearsmile', '……うん！'),
        T('車掌', '終電を乗り過ごされましたか。\n始発まで、詰所でお茶でもいかがです。'),
        N('四十二年、この線を走った車掌の、最後のお客。\nそれが、わたしだった。'),
        N('ポケットの中で、スマートフォンが光った。\n三日前に届いて、返していなかったメッセージ。'),
        T('母', '元気にしてる？\nたまには帰っておいで。'),
        S('smile', 'おきゃくさんの行き先、思い出した？'),
        N('「うん」とうなずいて、短い返事を打った。\n『こんどの休み、帰るね』'),
        N('終電は、帰りたい場所へ向かう電車なのかもしれない。'),
        { t: 'clear' },
      ],
    };
  },
});
