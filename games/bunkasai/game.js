/* 消えた文化祭 — シナリオ */

/* ============ 小道具 ============ */
let bkSeed = 7;
const bkRnd = () => (bkSeed = (bkSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;

// 棚のカメラ
const shelfCam = (x, y, s = 1, c = '#2b2b30') => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-30" y="-18" width="60" height="36" rx="5" fill="${c}"/><rect x="-30" y="-18" width="60" height="9" rx="4" fill="#cfc9bc"/>
  <rect x="-11" y="-26" width="22" height="9" rx="2" fill="${c}"/><rect x="16" y="-23" width="8" height="5" rx="1.5" fill="#9a958c"/>
  <circle cx="0" cy="3" r="14" fill="#151518" stroke="#5a5a60" stroke-width="3"/><circle cx="0" cy="3" r="7" fill="#33507a"/><circle cx="-3" cy="0" r="2.5" fill="#fff" opacity=".6"/></g>`;

/* ============ 背景（1600x900）：部室・放送室・体育館・廊下・屋上 ============ */
function makeBG() {
  bkSeed = 7;

  /* ---------- 写真部の部室（夕方） ---------- */
  const pinCols = ['#e04848', '#3a7ad9', '#f2c14e', '#3fae6a'];
  const photoCols = [['#f2b36a', '#6a8fc4'], ['#9fd0e6', '#3f7a4a'], ['#f6d27a', '#c0394b'], ['#c9b3e6', '#5a4a8a'], ['#ffd0a8', '#2f6f6a'], ['#b8e0c8', '#a0522d'], ['#f4c2c2', '#334a7a'], ['#e6e0c8', '#7a5a3a']];
  const corkPhotos = [[664, 186, -6], [748, 178, 4], [838, 190, -3], [916, 180, 6], [676, 292, 3], [764, 300, -5], [852, 288, 2], [924, 306, -4]].map(([x, y, r], i) => {
    const [a, b] = photoCols[i];
    return `<g transform="rotate(${r} ${x + 30} ${y + 36})"><rect x="${x}" y="${y}" width="60" height="72" fill="#fbf8f0"/><rect x="${x + 4}" y="${y + 4}" width="52" height="48" fill="${a}"/>
      <path d="M${x + 4} ${y + 52} L${x + 18} ${y + 32} L${x + 29} ${y + 42} L${x + 40} ${y + 26} L${x + 56} ${y + 52}Z" fill="${b}" opacity=".85"/><circle cx="${x + 44}" cy="${y + 14}" r="4.5" fill="#fff" opacity=".7"/>
      <circle cx="${x + 30}" cy="${y + 3}" r="4" fill="${pinCols[i % 4]}"/><circle cx="${x + 29}" cy="${y + 2}" r="1.3" fill="#fff" opacity=".7"/></g>`;
  }).join('');
  const binders = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021].map((yr, i) => {
    const x = 1078 + i * 33, c = ['#3f5f8a', '#a8453a', '#3f7a5a', '#c9a23a', '#6a4a8a', '#2f6f7a', '#b0603a', '#4a4a5a', '#7a8a3a', '#8a3a5a'][i];
    return `<rect x="${x}" y="${246}" width="29" height="82" rx="2" fill="${c}"/><rect x="${x + 4}" y="${258}" width="21" height="30" rx="1" fill="#f4efe2"/>
      <text x="${x + 14.5}" y="${277}" text-anchor="middle" font-size="9" fill="#333" ${FONT} font-weight="700">${String(yr).slice(2)}</text><circle cx="${x + 14.5}" cy="${312}" r="4" fill="#fff" opacity=".4"/>`;
  }).join('');
  const boxesOnShelf = [['2014', 1080], ['2015', 1188]].map(([t, x]) => `<rect x="${x}" y="${374}" width="100" height="64" fill="#c99a62"/><rect x="${x}" y="${374}" width="100" height="10" fill="#b5864f"/>
    <rect x="${x + 20}" y="${394}" width="60" height="26" fill="#fbf6ea"/><text x="${x + 50}" y="${406}" text-anchor="middle" font-size="10" fill="#4a3a2a" ${FONT} font-weight="700">${t}</text><text x="${x + 50}" y="${417}" text-anchor="middle" font-size="8" fill="#4a3a2a" ${FONT}>灯坂祭</text>`).join('');
  const canisters = [0, 1, 2, 3, 4].map(k => `<rect x="${1300 + k * 20}" y="${516}" width="15" height="24" rx="3" fill="${k % 2 ? '#f2c14e' : '#2b2b30'}"/><rect x="${1300 + k * 20}" y="${512}" width="15" height="6" rx="2" fill="#555"/>`).join('');
  const planks = Array.from({ length: 9 }, (_, k) => `<line x1="0" y1="${708 + k * 24}" x2="1600" y2="${708 + k * 24}" stroke="#7a5236" stroke-width="2" opacity=".5"/>`).join('')
    + Array.from({ length: 30 }, () => { const y = 708 + Math.floor(bkRnd() * 8) * 24, x = bkRnd() * 1600; return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 24}" stroke="#7a5236" stroke-width="2" opacity=".45"/>`; }).join('');
  const club = `<g id="bkClub">
    <rect width="1600" height="900" fill="url(#bkWall)"/>
    <rect width="1600" height="64" fill="#d6b694"/><rect y="62" width="1600" height="6" fill="#b89474"/>
    ${[[260, 560], [1040, 1340]].map(([a, b]) => `<rect x="${a}" y="18" width="${b - a}" height="22" rx="6" fill="#f1e8dc"/><rect x="${a + 10}" y="24" width="${b - a - 20}" height="10" rx="4" fill="#e3d8ca"/>`).join('')}
    <!-- 窓 -->
    <rect x="52" y="104" width="536" height="514" fill="#7a5a42"/>
    <rect x="64" y="116" width="512" height="490" fill="url(#bkSunset)"/>
    <circle cx="400" cy="472" r="120" fill="url(#bkSunGlow)"/><circle cx="400" cy="472" r="40" fill="#fff4cf"/>
    <path d="M64 520 L100 506 L100 484 L140 484 L140 470 L176 470 L176 500 L250 496 L250 476 L300 476 L300 494 L360 500 L420 488 L470 492 L470 466 L520 466 L520 494 L576 500 L576 606 L64 606Z" fill="#6b4060" opacity=".78"/>
    <!-- 遠くの病院（五階建て） -->
    <g opacity=".92"><rect x="132" y="404" width="96" height="112" fill="#e9c3b4"/><rect x="132" y="404" width="96" height="8" fill="#d8a898"/>
      ${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${138 + c * 15}" y="${416 + r * 20}" width="9" height="11" fill="${r === 0 && c === 3 ? '#fff3c4' : '#b8868a'}" opacity=".85"/>`).join('')).join('')}
      <rect x="166" y="392" width="28" height="12" fill="#e9c3b4"/></g>
    <rect x="64" y="540" width="512" height="18" fill="#ffcf9a" opacity=".55"/><rect x="64" y="556" width="512" height="50" fill="#5a3a52" opacity=".8"/>
    <rect x="312" y="116" width="14" height="490" fill="#7a5a42"/><rect x="64" y="354" width="512" height="12" fill="#7a5a42"/>
    <path d="M80 130 L180 130 L90 340 L80 340Z" fill="#fff" opacity=".12"/>
    <rect x="40" y="606" width="560" height="18" rx="3" fill="#8a6a4c"/>
    <!-- カーテン -->
    <path d="M30 96 L104 96 Q96 360 112 640 L30 640Z" fill="#f3e6cf"/><path d="M48 100 Q44 380 54 640 M74 100 Q70 380 84 640" stroke="#d9c4a2" stroke-width="4" fill="none"/>
    <path d="M610 96 L540 96 Q548 360 532 640 L610 640Z" fill="#f3e6cf"/><path d="M590 100 Q594 380 586 640 M566 100 Q570 380 558 640" stroke="#d9c4a2" stroke-width="4" fill="none"/>
    <rect x="20" y="88" width="600" height="10" rx="4" fill="#9a7a5a"/>
    <!-- コルクボード -->
    <rect x="642" y="146" width="370" height="282" rx="6" fill="#8a5a36"/><rect x="654" y="158" width="346" height="258" fill="#c99a64"/>
    ${Array.from({ length: 90 }, () => `<circle cx="${658 + bkRnd() * 338}" cy="${162 + bkRnd() * 250}" r="1.2" fill="#a77a46" opacity=".7"/>`).join('')}
    ${corkPhotos}
    <rect x="700" y="112" width="254" height="34" rx="4" fill="#2f3f66"/><text x="827" y="135" text-anchor="middle" font-size="18" fill="#ffe6b0" ${FONT} font-weight="700" letter-spacing="3">写真部 PHOTO CLUB</text>
    <!-- 棚 -->
    <rect x="1060" y="128" width="372" height="476" fill="#7a5236"/><rect x="1070" y="138" width="352" height="456" fill="#5a3a26"/>
    ${[220, 334, 446, 552].map(y => `<rect x="1066" y="${y}" width="360" height="12" fill="#a87a52"/><rect x="1066" y="${y + 12}" width="360" height="4" fill="#3a2418" opacity=".5"/>`).join('')}
    ${shelfCam(1116, 196, 1)}${shelfCam(1206, 200, .8, '#3a3328')}
    <rect x="1262" y="160" width="40" height="60" rx="3" fill="#d9c27a"/><rect x="1270" y="168" width="24" height="20" fill="#fff8dc"/><text x="1282" y="208" text-anchor="middle" font-size="10" fill="#6a4a1a" ${FONT}>賞</text>
    <rect x="1320" y="180" width="78" height="40" rx="4" fill="#2b2b30"/><circle cx="1359" cy="200" r="16" fill="#151518" stroke="#666" stroke-width="3"/><circle cx="1359" cy="200" r="8" fill="#3a5a8a"/>
    ${binders}
    ${boxesOnShelf}
    <rect x="1300" y="380" width="104" height="58" fill="#3a2418" opacity=".35"/><text x="1352" y="414" text-anchor="middle" font-size="11" fill="#d9b88a" opacity=".6" ${FONT}>（2016）</text>
    ${canisters}<path d="M1092 540 L1200 512 L1206 520 L1098 548Z" fill="#555"/><circle cx="1150" cy="530" r="6" fill="#333"/>
    <rect x="1220" y="500" width="54" height="40" rx="6" fill="#2b2b30"/><circle cx="1247" cy="520" r="14" fill="#111" stroke="#777" stroke-width="2"/>
    <!-- 暗室のドア -->
    <rect x="1452" y="140" width="160" height="566" fill="#6a4a36"/><rect x="1466" y="156" width="134" height="540" fill="#8a6248"/>
    <circle cx="1530" cy="118" r="18" fill="#ff5a4a"/><circle cx="1530" cy="118" r="44" fill="url(#bkRedGlow)"/>
    <rect x="1490" y="200" width="84" height="34" rx="4" fill="#f4ecd8"/><text x="1532" y="223" text-anchor="middle" font-size="17" fill="#3a2a20" ${MIN} font-weight="700">暗 室</text>
    <rect x="1478" y="420" width="10" height="44" rx="4" fill="#d9c7a0"/>
    <!-- 床 -->
    <rect y="700" width="1600" height="200" fill="url(#bkWood)"/>${planks}
    <rect y="618" width="1600" height="84" fill="#b88a64" opacity=".55"/><rect y="696" width="1600" height="8" fill="#6a4a32"/>
    <!-- 夕日の帯 -->
    <path d="M588 150 L1120 700 L760 900 L560 900 L588 620Z" fill="#ffd59a" opacity=".13"/>
    <path d="M588 300 L980 900 L700 900 L588 700Z" fill="#ffd59a" opacity=".1"/>
    <!-- 机（左）：アルバム -->
    <path d="M-20 744 L640 744 L640 762 L-20 762Z" fill="#9a6a44"/><rect x="-20" y="762" width="660" height="140" fill="#7a5034"/>
    <path d="M-20 744 L640 744 L626 726 L-6 726Z" fill="#b8865a"/>
    <path d="M290 728 L420 716 L420 740 L290 746Z" fill="#fbf7ec"/><path d="M420 716 L552 726 L552 744 L420 740Z" fill="#f3eddc"/>
    <path d="M286 744 L420 738 L556 744 L556 750 L420 744 L286 750Z" fill="#2a3550"/>
    ${[0, 1, 2, 3].map(k => `<rect x="${302 + k * 28}" y="${724 - k * 1.5}" width="22" height="14" fill="${['#c9a77a', '#8fb3c9', '#e0a0a0', '#a8c99a'][k]}" opacity=".9"/>`).join('')}
    <circle cx="160" cy="732" r="14" fill="none" stroke="#3a3a3a" stroke-width="4"/><path d="M170 742 L190 756" stroke="#3a2a20" stroke-width="7" stroke-linecap="round"/>
    <!-- 机（右）：資料箱 -->
    <path d="M960 744 L1620 744 L1620 762 L960 762Z" fill="#9a6a44"/><rect x="960" y="762" width="660" height="140" fill="#7a5034"/>
    <path d="M960 744 L1620 744 L1620 726 L974 726Z" fill="#b8865a"/>
    <rect x="1050" y="624" width="250" height="110" fill="#c99a62"/><rect x="1050" y="624" width="250" height="14" fill="#b5864f"/>
    <path d="M1050 624 L1010 594 L1180 590 L1190 624Z" fill="#d6aa72"/><path d="M1300 624 L1338 596 L1196 592 L1190 624Z" fill="#ba8c56"/>
    <rect x="1110" y="652" width="130" height="50" fill="#fbf6ea"/><text x="1175" y="674" text-anchor="middle" font-size="18" fill="#3a2a20" ${FONT} font-weight="700">2016</text><text x="1175" y="694" text-anchor="middle" font-size="14" fill="#3a2a20" ${FONT}>灯坂祭 資料</text>
    <rect x="1080" y="604" width="70" height="26" fill="#f4e6c4" transform="rotate(-8 1115 617)"/><rect x="1200" y="600" width="60" height="30" fill="#fff" transform="rotate(6 1230 615)"/>
    <rect width="1600" height="900" fill="url(#bkVig)"/>
  </g>`;

  /* ---------- 放送室 ---------- */
  const faders = Array.from({ length: 16 }, (_, k) => { const x = 330 + k * 60, v = 30 + ((k * 37) % 50);
    return `<rect x="${x}" y="736" width="6" height="110" rx="3" fill="#15181e"/><rect x="${x - 9}" y="${736 + v}" width="24" height="14" rx="3" fill="${k % 4 === 0 ? '#e86a4a' : '#d9dde3'}"/>
      <circle cx="${x + 3}" cy="664" r="9" fill="#3a3f4a" stroke="#6a707c" stroke-width="2"/><line x1="${x + 3}" y1="664" x2="${x + 3 + Math.cos(k) * 7}" y2="${664 + Math.sin(k) * 7}" stroke="#fff" stroke-width="2"/>
      <circle cx="${x + 3}" cy="700" r="7" fill="#3a3f4a" stroke="#6a707c" stroke-width="1.5"/>`; }).join('');
  const meters = Array.from({ length: 2 }, (_, m) => Array.from({ length: 14 }, (_, k) => `<rect x="${1290 + m * 22}" y="${830 - k * 11}" width="16" height="8" rx="1" fill="${k > 11 ? '#ff4a3a' : k > 8 ? '#f2c14e' : '#4adf7a'}" opacity="${k < 9 - m * 2 ? 1 : .22}"/>`).join('')).join('');
  const hosoBinders = Array.from({ length: 24 }, (_, i) => { const row = Math.floor(i / 8), k = i % 8, x = 78 + k * 36, y = 196 + row * 136, c = ['#3f5f8a', '#7a3a3a', '#3f7a5a', '#8a7a3a', '#5a4a7a', '#3a6a7a'][(i * 5) % 6];
    return `<rect x="${x}" y="${y}" width="32" height="104" rx="2" fill="${c}"/><rect x="${x + 5}" y="${y + 10}" width="22" height="46" rx="1" fill="#eef0f2"/><text x="${x + 16}" y="${y + 38}" text-anchor="middle" font-size="9" fill="#333" ${FONT} font-weight="700">${String(2005 + i).slice(2)}</text>`; }).join('');
  const hoso = `<g id="bkHoso" style="display:none">
    <rect width="1600" height="900" fill="url(#bkHosoWall)"/>
    <rect y="70" width="1600" height="560" fill="url(#bkHoles)"/>
    <rect width="1600" height="70" fill="#9aa2b2"/><rect y="66" width="1600" height="6" fill="#7a8292"/>
    <rect x="300" y="20" width="400" height="24" rx="6" fill="#f4f8ff"/><rect x="900" y="20" width="400" height="24" rx="6" fill="#f4f8ff"/>
    <!-- スタジオの窓 -->
    <rect x="430" y="150" width="740" height="330" rx="8" fill="#3a4050"/>
    <rect x="446" y="166" width="708" height="298" fill="url(#bkBooth)"/>
    ${Array.from({ length: 12 }, (_, k) => `<path d="M${450 + k * 59} 170 l29 30 l29 -30 M${450 + k * 59} 210 l29 30 l29 -30" stroke="#3a4560" stroke-width="3" fill="none" opacity=".6"/>`).join('')}
    <rect x="446" y="380" width="708" height="84" fill="#4a5470"/><rect x="560" y="370" width="480" height="14" rx="3" fill="#6a7490"/>
    <line x1="800" y1="370" x2="800" y2="290" stroke="#15181e" stroke-width="6"/><line x1="800" y1="290" x2="860" y2="262" stroke="#15181e" stroke-width="6"/>
    <rect x="848" y="236" width="30" height="46" rx="14" fill="#2a2e38" transform="rotate(-24 863 259)"/><circle cx="828" cy="262" r="22" fill="none" stroke="#888" stroke-width="2"/><circle cx="828" cy="262" r="20" fill="#000" opacity=".25"/>
    <path d="M660 368 Q660 336 690 336 Q720 336 720 368" stroke="#15181e" stroke-width="6" fill="none"/><rect x="652" y="356" width="16" height="16" rx="4" fill="#15181e"/><rect x="712" y="356" width="16" height="16" rx="4" fill="#15181e"/>
    <path d="M460 176 L620 176 L470 456 L460 456Z" fill="#fff" opacity=".1"/><path d="M700 176 L760 176 L620 456 L560 456Z" fill="#fff" opacity=".06"/>
    <!-- ON AIR -->
    <ellipse cx="800" cy="104" rx="140" ry="50" fill="url(#bkRedGlow)"/>
    <rect x="712" y="80" width="176" height="48" rx="10" fill="#d42a2a" stroke="#6a1010" stroke-width="3"/><text x="800" y="114" text-anchor="middle" font-size="26" fill="#fff6e6" ${FONT} font-weight="700" letter-spacing="4">ON AIR</text>
    <!-- 原稿の棚 -->
    <rect x="62" y="166" width="320" height="440" fill="#5a4a3a"/><rect x="70" y="174" width="304" height="424" fill="#3a2e24"/>
    ${[300, 436, 572].map(y => `<rect x="66" y="${y}" width="312" height="10" fill="#7a6248"/>`).join('')}
    ${hosoBinders}
    <rect x="96" y="132" width="252" height="30" rx="4" fill="#f4f0e2"/><text x="222" y="153" text-anchor="middle" font-size="17" fill="#3a3a4a" ${FONT} font-weight="700">放送原稿　保存</text>
    <!-- スピーカーと時計、ポスター -->
    <rect x="1214" y="170" width="96" height="150" rx="6" fill="#22252c"/><circle cx="1262" cy="210" r="22" fill="#111" stroke="#555" stroke-width="3"/><circle cx="1262" cy="276" r="30" fill="#111" stroke="#555" stroke-width="3"/>
    <circle cx="1420" cy="190" r="40" fill="#f4f4f0" stroke="#4a4f5a" stroke-width="6"/><line x1="1420" y1="190" x2="1420" y2="164" stroke="#222" stroke-width="4" stroke-linecap="round"/><line x1="1420" y1="190" x2="1404" y2="204" stroke="#222" stroke-width="5" stroke-linecap="round"/>
    <rect x="1350" y="270" width="190" height="250" rx="4" fill="#fff8e6"/><rect x="1350" y="270" width="190" height="40" rx="4" fill="#3f6f9a"/>
    <text x="1445" y="297" text-anchor="middle" font-size="18" fill="#fff" ${FONT} font-weight="700">放送部 心得</text>
    ${['一、はっきり', '二、ゆっくり', '三、えがおで'].map((t, i) => `<text x="1372" y="${350 + i * 48}" font-size="20" fill="#3a3a4a" ${MIN} font-weight="700">${t}</text>`).join('')}
    <!-- 卓 -->
    <path d="M-20 632 L1620 632 L1620 900 L-20 900Z" fill="#2b2f38"/><path d="M-20 632 L1620 632 L1620 646 L-20 646Z" fill="#4a505c"/>
    <rect x="300" y="644" width="1000" height="230" rx="10" fill="#363b46"/>
    ${faders}
    <rect x="1276" y="676" width="66" height="170" rx="6" fill="#1a1d23"/>${meters}
    <path d="M200 760 Q190 700 236 676" stroke="#1a1d23" stroke-width="8" fill="none"/><rect x="224" y="656" width="22" height="34" rx="9" fill="#2a2e38" transform="rotate(30 235 673)"/>
    <rect x="150" y="760" width="110" height="20" rx="5" fill="#1a1d23"/>
    <rect width="1600" height="900" fill="url(#bkVigCool)"/>
  </g>`;

  /* ---------- 体育館 ---------- */
  const gymWin = Array.from({ length: 9 }, (_, k) => { const x = 20 + k * 180;
    return `<rect x="${x}" y="44" width="130" height="96" fill="#6a5a4a"/><rect x="${x + 6}" y="50" width="118" height="84" fill="url(#bkGymSky)"/><rect x="${x + 62}" y="50" width="6" height="84" fill="#6a5a4a"/>`; }).join('');
  const gymBeams = [0, 1, 2, 3, 4].map(k => `<path d="M${180 + k * 330} 140 L${260 + k * 330} 140 L${520 + k * 330} 900 L${360 + k * 330} 900Z" fill="#ffd9a0" opacity=".08"/>`).join('');
  const curtainFolds = Array.from({ length: 22 }, (_, k) => `<path d="M${320 + k * 44} 262 Q${330 + k * 44} 400 ${318 + k * 44} 548" stroke="${k % 2 ? '#4a0e18' : '#a3303c'}" stroke-width="${k % 2 ? 6 : 3}" fill="none" opacity=".7"/>`).join('');
  const hoop = (x, dir) => `<g transform="translate(${x} 0) scale(${dir} 1)"><rect x="-6" y="200" width="12" height="70" fill="#7a7a7a"/><rect x="-80" y="226" width="160" height="104" rx="3" fill="#fbfbf6" stroke="#9a9a9a" stroke-width="3"/>
    <rect x="-30" y="266" width="60" height="44" fill="none" stroke="#d9533f" stroke-width="4"/><rect x="-4" y="328" width="8" height="14" fill="#9a9a9a"/>
    <ellipse cx="0" cy="346" rx="34" ry="8" fill="none" stroke="#e8642a" stroke-width="5"/>
    <path d="M-32 348 L-22 392 M-16 352 L-11 394 M0 354 L0 396 M16 352 L11 394 M32 348 L22 392 M-26 370 L26 370 M-22 386 L22 386" stroke="#fff" stroke-width="2" opacity=".85"/></g>`;
  const chairs = Array.from({ length: 6 }, (_, k) => `<path d="M${1340 + k * 6} ${640 - k * 12} L${1430 + k * 6} ${640 - k * 12}" stroke="#8a929a" stroke-width="8" stroke-linecap="round"/><path d="M${1350 + k * 6} ${646 - k * 12} L${1340 + k * 6} 720 M${1420 + k * 6} ${646 - k * 12} L${1430 + k * 6} 720" stroke="#5a626a" stroke-width="4"/>`).join('');
  const gym = `<g id="bkGym" style="display:none">
    <rect width="1600" height="900" fill="url(#bkGymWall)"/>
    <rect width="1600" height="160" fill="#8a7458"/>${gymWin}
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<rect x="${k * 200 - 4}" y="160" width="14" height="460" fill="#a8916e"/>`).join('')}
    <!-- ステージ -->
    <rect x="270" y="196" width="1060" height="420" fill="#4a2f22"/>
    <rect x="300" y="256" width="1000" height="300" fill="url(#bkCurtain)"/>${curtainFolds}
    <path d="M300 256 L1300 256 L1300 300 ${Array.from({ length: 20 }, (_, k) => `Q${1275 - k * 50} 326 ${1250 - k * 50} 300`).join(' ')} Z" fill="#7a1a26"/>
    <path d="M300 256 L1300 256 L1300 266 L300 266Z" fill="#c9a23a"/>
    <rect x="530" y="204" width="540" height="44" rx="4" fill="#fffaf0"/><text x="800" y="236" text-anchor="middle" font-size="27" fill="#c0392b" ${MIN} font-weight="700" letter-spacing="6">第50回　灯坂祭</text>
    ${[548, 1052].map(x => `<polygon points="${x},212 ${x + 5},224 ${x + 18},225 ${x + 8},233 ${x + 11},246 ${x},239 ${x - 11},246 ${x - 8},233 ${x - 18},225 ${x - 5},224" fill="#f2c14e"/>`).join('')}
    <rect x="280" y="556" width="1040" height="56" fill="#b9864f"/><rect x="280" y="556" width="1040" height="8" fill="#d9a86a"/><rect x="280" y="604" width="1040" height="10" fill="#6a4a2e"/>
    <rect x="1210" y="560" width="120" height="16" fill="#9a6a3e"/><rect x="1230" y="576" width="100" height="16" fill="#8a5e36"/>
    ${hoop(140, 1)}${hoop(1460, -1)}
    <!-- 床 -->
    <rect y="612" width="1600" height="288" fill="url(#bkGymFloor)"/>
    ${Array.from({ length: 17 }, (_, k) => `<line x1="${k * 100}" y1="612" x2="${(k * 100 - 800) * 1.9 + 800}" y2="900" stroke="#a8743e" stroke-width="2" opacity=".5"/>`).join('')}
    <path d="M-50 700 L1650 700" stroke="#fff" stroke-width="4" opacity=".75"/><path d="M500 900 Q800 760 1100 900" stroke="#fff" stroke-width="4" fill="none" opacity=".75"/>
    <path d="M-50 660 L1650 660" stroke="#f2c14e" stroke-width="3" opacity=".6"/><path d="M200 900 L560 612 M1400 900 L1040 612" stroke="#3a8ad9" stroke-width="3" opacity=".45"/>
    ${chairs}
    <path d="M230 720 L262 430 M290 720 L300 430" stroke="#c9b48a" stroke-width="7"/>${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${258 - k * 4.6}" y1="${460 + k * 46}" x2="${299 - k * 1.4}" y2="${460 + k * 46}" stroke="#c9b48a" stroke-width="5"/>`).join('')}
    ${gymBeams}
    <rect width="1600" height="900" fill="url(#bkVig)"/>
  </g>`;

  /* ---------- 夕方の廊下 ---------- */
  const VX = 650, VY = 330, VB = 540; // 奥の壁
  const L = (t, v) => { const x = VX * t, yt = VY * t, yb = 900 - (900 - VB) * t; return [x, yt + (yb - yt) * v]; };
  const R = (t, v) => { const [x, y] = L(t, v); return [1600 - x, y]; };
  const quad = (f, t1, t2, v1, v2) => [f(t1, v1), f(t2, v1), f(t2, v2), f(t1, v2)].map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  const wins = [[0, .3], [.4, .58], [.64, .74], [.78, .84], [.87, .905]];
  const FL = (t, u) => { const xl = VX * t, xr = 1600 - VX * t, y = 900 - (900 - VB) * t; return [xl + (xr - xl) * u, y]; };
  const hallWins = wins.map(([a, b]) => `<polygon points="${quad(L, a, b, .16, .64)}" fill="#7a5a4a"/><polygon points="${quad(L, a + .012, b - .012, .19, .61)}" fill="url(#bkHallSky)"/>
    <polygon points="${quad(L, (a + b) / 2 - .004, (a + b) / 2 + .004, .19, .61)}" fill="#7a5a4a"/>`).join('');
  const floorLight = wins.map(([a, b]) => `<polygon points="${[FL(a + .02, .02), FL(b - .01, .02), FL(b - .01, .42), FL(a + .02, .62)].map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#ffc98a" opacity=".32"/>`).join('');
  const doors = [[.06, .26, '3-1'], [.46, .58, '3-2'], [.7, .77, '3-3']].map(([a, b, t]) => {
    const [px, py] = R(a, .17);
    const pw = 70 * (1 - a * .8), ph = 34 * (1 - a * .8);
    return `<polygon points="${quad(R, a, b, .22, 1)}" fill="#a8825e"/><polygon points="${quad(R, a + .01, (a + b) / 2, .3, .62)}" fill="#e8d6b8" opacity=".85"/>
      <polygon points="${quad(R, (a + b) / 2 + .005, b - .01, .3, .62)}" fill="#e8d6b8" opacity=".85"/>
      <rect x="${px - pw}" y="${py - ph / 2}" width="${pw}" height="${ph}" rx="3" fill="#fbf6ea" stroke="#8a6a4a" stroke-width="2"/>
      <text x="${px - pw / 2}" y="${py + ph * .28}" text-anchor="middle" font-size="${ph * .7}" fill="#3a2a20" ${FONT} font-weight="700">${t}</text>`; }).join('');
  const garland = Array.from({ length: 16 }, (_, k) => { const t1 = k * .06, t2 = t1 + .06; const [x1, y1] = L(t1, .1), [x2, y2] = L(t2, .1), [xm, ym] = L(t1 + .03, .15);
    return `<path d="M${x1} ${y1} Q${xm} ${ym + 10} ${x2} ${y2}" stroke="${['#e86a8a', '#f2c14e', '#5ab0e0', '#7ac86a'][k % 4]}" stroke-width="${7 - t1 * 5}" fill="none"/>`; }).join('');
  const hall = `<g id="bkHall" style="display:none">
    <rect width="1600" height="900" fill="#d9bfa0"/>
    <polygon points="0,0 1600,0 ${1600 - VX},${VY} ${VX},${VY}" fill="#efe2cf"/>
    ${[.15, .45, .7, .86].map(t => `<polygon points="${[[VX * t + 120 * (1 - t), VY * t], [1600 - VX * t - 120 * (1 - t), VY * t], [1600 - VX * (t + .04) - 120 * (1 - t - .04), VY * (t + .04)], [VX * (t + .04) + 120 * (1 - t - .04), VY * (t + .04)]].map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#fffef6" opacity=".9"/>`).join('')}
    <polygon points="0,0 ${VX},${VY} ${VX},${VB} 0,900" fill="url(#bkHallL)"/>
    <polygon points="1600,0 ${1600 - VX},${VY} ${1600 - VX},${VB} 1600,900" fill="url(#bkHallR)"/>
    <rect x="${VX}" y="${VY}" width="${1600 - 2 * VX}" height="${VB - VY}" fill="#cdb091"/>
    <rect x="${VX + 70}" y="${VY + 40}" width="${1600 - 2 * VX - 140}" height="120" fill="url(#bkHallSky)"/><rect x="${VX + 66}" y="${VY + 36}" width="${1600 - 2 * VX - 132}" height="128" fill="none" stroke="#7a5a4a" stroke-width="6"/>
    ${hallWins}
    <polygon points="0,900 ${VX},${VB} ${1600 - VX},${VB} 1600,900" fill="url(#bkHallFloor)"/>
    ${floorLight}
    <polygon points="${[FL(.05, .4), FL(.95, .47), FL(.95, .53), FL(.05, .6)].map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" opacity=".1"/>
    <polygon points="${quad(R, 0, 1, .86, 1)}" fill="#8a6a4e" opacity=".7"/><polygon points="${quad(L, 0, 1, .86, 1)}" fill="#8a6a4e" opacity=".7"/>
    ${doors}
    <polygon points="${quad(R, .3, .36, .5, .7)}" fill="#d42a2a"/><polygon points="${quad(R, .305, .355, .53, .58)}" fill="#fff" opacity=".85"/>
    ${garland}
    <g transform="translate(1180 520) rotate(-8)"><rect width="230" height="150" rx="4" fill="#3a2a4a"/><rect x="10" y="10" width="210" height="130" fill="#5a3a6a"/>
      <text x="115" y="72" text-anchor="middle" font-size="34" fill="#e8e0ff" ${MIN} font-weight="700">おばけ</text><text x="115" y="116" text-anchor="middle" font-size="30" fill="#c9f2a0" ${MIN} font-weight="700">やしき</text>
      <path d="M150 20 Q170 10 190 26 L194 60 L184 52 L176 62 L168 52 L160 60Z" fill="#fff" opacity=".8"/></g>
    <rect width="1600" height="900" fill="url(#bkVig)"/>
  </g>`;

  /* ---------- 屋上 ---------- */
  const mesh = `<rect x="0" y="512" width="1600" height="282" fill="url(#bkMesh)"/>`;
  const tents = Array.from({ length: 8 }, (_, k) => { const x = 330 + k * 120, y = 600 + (k % 2) * 18;
    return `<path d="M${x} ${y} L${x + 50} ${y - 22} L${x + 100} ${y}Z" fill="${['#e8524a', '#f4f4f0', '#3f8fd9', '#f2c14e'][k % 4]}"/><rect x="${x + 6}" y="${y}" width="88" height="22" fill="#fff" opacity=".7"/>`; }).join('');
  const crowd = Array.from({ length: 160 }, () => `<circle cx="${300 + bkRnd() * 1000}" cy="${620 + bkRnd() * 70}" r="${2 + bkRnd() * 1.6}" fill="${['#2b3a5a', '#f4f4f0', '#e8524a', '#f2c14e', '#3a2a2a'][Math.floor(bkRnd() * 5)]}"/>`).join('');
  const town = Array.from({ length: 26 }, (_, k) => { const x = k * 64, h = 26 + ((k * 53) % 60); return `<rect x="${x}" y="${528 - h}" width="56" height="${h}" fill="#3e2e4e" opacity=".7"/>`; }).join('');
  const roof = `<g id="bkRoof" style="display:none">
    <g id="bkSkyEve"><rect width="1600" height="900" fill="url(#bkRoofSky)"/>
      <circle cx="430" cy="440" r="210" fill="url(#bkSunGlow)"/><circle cx="430" cy="440" r="56" fill="#fff2c8"/>
      <path d="M0 200 Q300 180 620 210 Q300 230 0 220Z M800 150 Q1100 120 1500 160 Q1100 176 800 166Z M1000 300 Q1300 280 1640 310 Q1300 324 1000 316Z" fill="#ffb8a0" opacity=".55"/>
      <rect y="528" width="1600" height="30" fill="#f6b48a" opacity=".85"/></g>
    <g id="bkSkyDay" style="display:none"><rect width="1600" height="900" fill="url(#bkRoofDay)"/>
      ${[[260, 160, 1], [880, 110, 1.3], [1340, 210, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="90" ry="30"/><ellipse cx="-40" cy="-16" rx="46" ry="34"/><ellipse cx="30" cy="-24" rx="56" ry="42"/></g>`).join('')}
      <rect y="528" width="1600" height="30" fill="#9fd0ea"/></g>
    <path d="M0 470 Q200 410 420 450 Q640 400 880 446 Q1120 396 1360 440 Q1500 420 1600 446 L1600 530 L0 530Z" fill="#4a3a6a" opacity=".55"/>
    ${town}
    <!-- 川向こうの市民病院 -->
    <g><rect x="980" y="318" width="250" height="212" fill="#efe6e2"/><rect x="1150" y="318" width="80" height="212" fill="#d8c9c6"/>
      <rect x="1060" y="296" width="90" height="26" fill="#efe6e2"/><rect x="1068" y="300" width="74" height="18" fill="#3f8f7e"/><text x="1105" y="314" text-anchor="middle" font-size="12" fill="#fff" ${FONT} font-weight="700">市民病院</text>
      ${[0, 1, 2, 3, 4].map(r => Array.from({ length: 9 }, (_, c) => `<rect x="${992 + c * 26}" y="${334 + r * 38}" width="16" height="22" fill="${r === 0 && c === 2 ? '#fff0b0' : (c > 5 ? '#9a8e98' : '#b4a8b4')}"/>`).join('')).join('')}
      <circle cx="1060" cy="345" r="26" fill="#fff0b0" opacity=".35"/>
      <rect x="980" y="318" width="250" height="5" fill="#c9bab8"/></g>
    <path d="M820 548 L1400 548 L1400 556 L820 556Z" fill="#7a6a7a" opacity=".6"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${840 + k * 100}" y="548" width="8" height="18" fill="#6a5a6a" opacity=".6"/>`).join('')}
    <!-- 校庭 -->
    <rect y="556" width="1600" height="200" fill="url(#bkGround)"/>
    ${Array.from({ length: 30 }, (_, k) => `<circle cx="${k * 56 + 20}" cy="${560 + (k % 3) * 4}" r="${22 + (k % 4) * 5}" fill="#3a5a3a" opacity=".85"/>`).join('')}
    <ellipse cx="800" cy="680" rx="560" ry="70" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/><ellipse cx="800" cy="680" rx="500" ry="52" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
    <g id="bkFest" style="display:none">${tents}${crowd}</g>
    <!-- フェンスと床 -->
    ${mesh}
    <rect y="508" width="1600" height="10" fill="#3a5a4a"/><rect y="786" width="1600" height="10" fill="#3a5a4a"/>
    ${Array.from({ length: 11 }, (_, k) => `<rect x="${k * 160 - 5}" y="508" width="10" height="290" fill="#2f4a3e"/>`).join('')}
    <rect y="790" width="1600" height="110" fill="url(#bkConcrete)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<line x1="${k * 230}" y1="790" x2="${k * 230 - 160}" y2="900" stroke="#6a6a6a" stroke-width="3"/>`).join('')}
    <!-- 給水タンク -->
    <rect x="40" y="620" width="230" height="160" fill="#7a8288"/>${[60, 120, 180, 240].map(x => `<rect x="${x}" y="600" width="10" height="190" fill="#5a6268"/>`).join('')}
    <rect x="50" y="410" width="210" height="210" fill="url(#bkTank)"/><ellipse cx="155" cy="620" rx="105" ry="16" fill="#9aa2a6"/><ellipse cx="155" cy="410" rx="105" ry="18" fill="#eef2f4"/><ellipse cx="155" cy="410" rx="70" ry="10" fill="#d4dadd"/>
    ${[470, 540].map(y => `<path d="M50 ${y} Q155 ${y + 16} 260 ${y}" stroke="#a8b0b4" stroke-width="5" fill="none"/>`).join('')}<text x="155" y="512" text-anchor="middle" font-size="20" fill="#7a8286" ${FONT} font-weight="700">給水塔</text>
    <path d="M236 420 L236 620 M256 416 L256 620" stroke="#6a7276" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="236" y1="${440 + k * 28}" x2="256" y2="${440 + k * 28}" stroke="#6a7276" stroke-width="3"/>`).join('')}
    <rect width="1600" height="900" fill="url(#bkVig)"/>
  </g>`;

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="bkWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd2b2"/><stop offset="1" stop-color="#cfa47e"/></linearGradient>
    <linearGradient id="bkSunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f4a8c"/><stop offset=".45" stop-color="#e98a6a"/><stop offset=".85" stop-color="#ffd08a"/></linearGradient>
    <radialGradient id="bkSunGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0c0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
    <radialGradient id="bkRedGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a4a" stop-opacity="0"/></radialGradient>
    <linearGradient id="bkWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8744c"/><stop offset="1" stop-color="#7a4e30"/></linearGradient>
    <radialGradient id="bkVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#1a0c10" stop-opacity="0"/><stop offset="1" stop-color="#1a0c10" stop-opacity=".6"/></radialGradient>
    <radialGradient id="bkVigCool" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#0a0c1e" stop-opacity="0"/><stop offset="1" stop-color="#0a0c1e" stop-opacity=".65"/></radialGradient>
    <linearGradient id="bkHosoWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ced8"/><stop offset="1" stop-color="#9aa2b2"/></linearGradient>
    <pattern id="bkHoles" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.4" fill="#5a6274" opacity=".45"/></pattern>
    <linearGradient id="bkBooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6a8a"/><stop offset="1" stop-color="#3a4462"/></linearGradient>
    <linearGradient id="bkGymWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d4b4"/><stop offset="1" stop-color="#c4aa82"/></linearGradient>
    <linearGradient id="bkGymSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a080"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient>
    <linearGradient id="bkCurtain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a1f2a"/><stop offset="1" stop-color="#5a1420"/></linearGradient>
    <linearGradient id="bkGymFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99456"/><stop offset="1" stop-color="#e6b878"/></linearGradient>
    <linearGradient id="bkHallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9a684"/><stop offset="1" stop-color="#b8967a"/></linearGradient>
    <linearGradient id="bkHallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#e8cdb0"/><stop offset="1" stop-color="#d0b394"/></linearGradient>
    <linearGradient id="bkHallSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8806a"/><stop offset=".6" stop-color="#ffb47a"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient>
    <linearGradient id="bkHallFloor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9a7a62"/><stop offset="1" stop-color="#c4a486"/></linearGradient>
    <linearGradient id="bkRoofSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a7a"/><stop offset=".45" stop-color="#d8786a"/><stop offset=".8" stop-color="#ffc58a"/></linearGradient>
    <linearGradient id="bkRoofDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9be0"/><stop offset=".7" stop-color="#a8d8f4"/><stop offset="1" stop-color="#e2f2fa"/></linearGradient>
    <linearGradient id="bkGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a5e"/><stop offset="1" stop-color="#d9a876"/></linearGradient>
    <linearGradient id="bkConcrete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9a96"/><stop offset="1" stop-color="#7a7a76"/></linearGradient>
    <linearGradient id="bkTank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c0c4"/><stop offset=".35" stop-color="#eef2f4"/><stop offset="1" stop-color="#a8b0b4"/></linearGradient>
    <pattern id="bkMesh" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 L0 26 M0 0 L26 0" stroke="#24382e" stroke-width="2.4" opacity=".55"/></pattern>
  </defs>
  ${club}${hoso}${gym}${hall}${roof}
</svg>`;
}

/* ============ 立ち絵：写真部部長のツムギ先輩（ブレザー＋首から下げたカメラ・腕章） ============ */
const CAMERA = `<g id="bk-cam">
  <path d="M74 324 L106 328 L104 356 L71 352Z" fill="#c0394b" stroke="#7a1a26" stroke-width="1.6" stroke-linejoin="round"/>
  <text x="88.5" y="346" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff6e6" transform="rotate(5 88 342)" font-family="'Zen Maru Gothic',sans-serif">写真</text>
  <path d="M130 266 Q116 330 126 388" stroke="#2a2420" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <path d="M170 266 Q184 330 174 388" stroke="#2a2420" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <path d="M130 266 Q116 330 126 388 M170 266 Q184 330 174 388" stroke="#e8c34a" stroke-width="1.4" fill="none" stroke-dasharray="5 4" opacity=".85"/>
  <g transform="translate(150 410) rotate(-4)">
    <rect x="-38" y="-23" width="76" height="46" rx="7" fill="#2b2b30" stroke="#121214" stroke-width="2"/>
    <rect x="-38" y="-23" width="76" height="12" rx="5" fill="#d2ccc0"/><rect x="-38" y="-12" width="76" height="2" fill="#121214" opacity=".4"/>
    <rect x="-14" y="-33" width="28" height="12" rx="3" fill="#2b2b30" stroke="#121214" stroke-width="1.5"/>
    <rect x="22" y="-29" width="10" height="6" rx="2" fill="#9a958c"/><rect x="-32" y="-29" width="8" height="6" rx="2" fill="#9a958c"/>
    <rect x="-35" y="-6" width="11" height="24" rx="2" fill="#3a3a40"/>${[0, 1, 2, 3].map(k => `<line x1="-33" y1="${-2 + k * 5}" x2="-26" y2="${-2 + k * 5}" stroke="#55555c" stroke-width="1"/>`).join('')}
    <circle cx="0" cy="3" r="18" fill="#1a1a1e" stroke="#606068" stroke-width="3.4"/><circle cx="0" cy="3" r="11" fill="#2f4a6a"/><circle cx="0" cy="3" r="5" fill="#13202e"/>
    <circle cx="-4" cy="-1" r="3.6" fill="#fff" opacity=".55"/><circle cx="28" cy="-15" r="3" fill="#c0394b"/>
  </g>
</g>`;
const CHARA_OPT = { name: 'ツムギ', hair: 'pony', hairColor: '#4a3226', outfit: 'blazer', outfitColor: '#2e3d63', accent: '#b8373f', accessory: 'clip', eyeColor: '#5a3a2e' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT).replace('<ellipse cx="150" cy="168"', CAMERA + '<ellipse cx="150" cy="168"');

/* ============ 人物：早瀬先生 と 用務員の田所さん ============ */
function sensei(o = {}) {
  return `<g>
    <path d="M52 60 Q46 14 100 12 Q154 14 148 60 L152 118 Q138 128 126 118 L74 118 Q62 128 48 118Z" fill="#3a2a2a"/>
    <path d="M26 212 Q30 144 70 128 L130 128 Q170 144 174 212Z" fill="#d9c09a"/>
    <path d="M84 128 L100 172 L116 128Z" fill="#f8f4ec"/><path d="M84 128 L94 138 L100 128 L106 138 L116 128" stroke="#ddd3c4" stroke-width="1.6" fill="none"/>
    <path d="M70 130 Q60 170 66 212 M130 130 Q140 170 134 212" stroke="#c4a87e" stroke-width="2.4" fill="none"/>
    <path d="M84 128 L100 172 L100 212 M116 128 L100 172" stroke="#c4a87e" stroke-width="2"/>
    ${[184, 200].map(y => `<circle cx="100" cy="${y}" r="2.6" fill="#a88a60"/>`).join('')}
    <path d="M80 130 Q90 172 98 186 M120 130 Q110 172 102 186" stroke="#3f6f9a" stroke-width="3" fill="none"/>
    <rect x="86" y="184" width="28" height="20" rx="2" fill="#fff" stroke="#9ab0c4" stroke-width="1.4"/><rect x="89" y="188" width="8" height="10" fill="#c9d6e2"/><path d="M100 190 L110 190 M100 196 L108 196" stroke="#8aa" stroke-width="1.4"/>
    <rect x="90" y="104" width="20" height="28" rx="6" fill="#f0d0b8"/>
    <ellipse cx="100" cy="74" rx="36" ry="40" fill="#f6dcc8"/>
    <ellipse cx="64" cy="80" rx="6" ry="9" fill="#efcfb8"/><ellipse cx="136" cy="80" rx="6" ry="9" fill="#efcfb8"/><circle cx="136" cy="90" r="2" fill="#e8c34a"/>
    <path d="M62 68 Q62 28 100 26 Q140 28 140 70 Q132 52 116 50 Q104 44 92 52 Q76 50 62 68Z" fill="#3a2a2a"/>
    <path d="M92 52 Q86 60 80 72" stroke="#2a1c1c" stroke-width="2" fill="none" opacity=".6"/>
    <path d="M78 66 Q85 63 92 66 M108 66 Q115 63 122 66" stroke="#4a3434" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${o.tear
      ? `<path d="M78 78 Q85 82 92 78 M108 78 Q115 82 122 78" stroke="#3a2a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M118 84 Q120 92 117 98" stroke="#9fd0f0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="85" cy="78" rx="5" ry="6" fill="#3a2a2a"/><ellipse cx="115" cy="78" rx="5" ry="6" fill="#3a2a2a"/><circle cx="86.5" cy="76" r="1.8" fill="#fff"/><circle cx="116.5" cy="76" r="1.8" fill="#fff"/>
         <path d="M79 73 Q85 70 91 73 M109 73 Q115 70 121 73" stroke="#2a1c1c" stroke-width="1.6" fill="none"/>`}
    <path d="M99 84 L97 92 L101 93" stroke="#d9a890" stroke-width="1.4" fill="none"/>
    <path d="M92 100 Q100 ${o.tear ? 98 : 105} 108 100" stroke="#b86a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="78" cy="92" rx="7" ry="3.6" fill="#f0a0a0" opacity=".35"/><ellipse cx="122" cy="92" rx="7" ry="3.6" fill="#f0a0a0" opacity=".35"/>
  </g>`;
}
function tadokoro() {
  return `<g>
    <path d="M24 212 Q30 140 70 126 L130 126 Q170 140 176 212Z" fill="#6a7a8a"/>
    <path d="M100 128 L100 212" stroke="#55636f" stroke-width="2"/><rect x="108" y="150" width="30" height="22" rx="2" fill="#5a6876" stroke="#4a5662"/>
    <path d="M86 126 L100 146 L114 126" fill="#e8e2d6" stroke="#cfc6b6"/>
    <rect x="66" y="152" width="26" height="14" rx="2" fill="#fff"/><text x="79" y="162.5" text-anchor="middle" font-size="8.5" fill="#333" ${FONT} font-weight="700">田所</text>
    <rect x="90" y="102" width="20" height="28" rx="6" fill="#e2b896"/>
    <ellipse cx="100" cy="76" rx="36" ry="40" fill="#e9c4a2"/>
    <ellipse cx="64" cy="80" rx="7" ry="10" fill="#dfb592"/><ellipse cx="136" cy="80" rx="7" ry="10" fill="#dfb592"/>
    <path d="M66 62 Q64 66 66 76 M134 62 Q136 66 134 76" stroke="#cfcac2" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 52 Q62 20 100 18 Q138 20 140 52Z" fill="#2f4a6a"/><path d="M56 52 Q100 40 150 54 L148 60 Q100 48 56 58Z" fill="#253c58"/>
    <rect x="88" y="28" width="24" height="12" rx="2" fill="#f2c14e"/>
    <path d="M78 70 Q85 66 92 70 M108 70 Q115 66 122 70" stroke="#d6d0c6" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <g fill="none" stroke="#5a4a3a" stroke-width="2"><circle cx="85" cy="80" r="9"/><circle cx="115" cy="80" r="9"/><path d="M94 80 L106 80"/></g>
    <path d="M80 81 Q85 85 90 81 M110 81 Q115 85 120 81" stroke="#3a2f2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M99 86 L96 96 L101 97" stroke="#c9946e" stroke-width="1.5" fill="none"/>
    <path d="M86 102 Q100 96 114 102 Q100 108 86 102Z" fill="#e8e2d6"/><path d="M90 108 Q100 114 110 108" stroke="#a0604a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M74 92 L70 96 M126 92 L130 96" stroke="#c9946e" stroke-width="1.4"/>
  </g>`;
}

/* ============ データ ============ */
const MENU = [['ブレンドコーヒー', 200], ['はちみつレモン', 100], ['ミルクティー', 180], ['やきマシュマロ', 80], ['ほしぞらパフェ', 350],
  ['ジンジャーエール', 120], ['クリームソーダ', 250], ['マドレーヌ', 90], ['ホットケーキ', 300], ['いちごあめ', 110]];
const ROOMS = [['図書室', '視聴覚室', '会議室', '印刷室', '校長室', '職員室'], ['美術室', '生徒会室', '放送室', '事務室', '保健室', '購買'],
  ['家庭科室', '被服室', '進路室', '相談室', '休けい所', '受付'], ['音楽室', '書道室', '理科室', '写真部', '倉庫', '昇降口']];
const SCRIPT = ['にぎやかな灯坂祭も、あと半日です。', 'じつは、ひとつお知らせがあります。', 'にんきの三年二組の劇は、', 'こんかい、出演者の急病により、',
  'うちあわせの末、中止となりました。', 'てんきは、夕方まで晴れの予報です。', 'いじょう、放送部からでした。'];
const STAGE = [['9:30', '吹奏楽部', '演奏'], ['10:10', 'ダンス部', 'ダンス'], ['10:50', '軽音楽部', 'バンド'], ['11:30', '2年5組', '漫才'], ['12:10', '合唱部', '合唱'], ['12:50', '演劇部', '劇「王さまの耳」']];
const SHOW = { '1-1': 'おばけやしき', '1-2': 'たこやき', '1-3': 'かえでカフェ', '1-4': 'わたあめ', '1-5': 'ふしぎなみせ', '1-6': 'めいろ',
  '2-1': 'はしまき', '2-2': 'わなげ', '2-3': 'おでん', '2-4': 'やきそば', '2-5': 'まんざい', '2-6': 'かきごおり',
  '3-1': 'りんごあめ', '3-2': 'ほしぞら', '3-3': 'えいがかん', '3-4': 'ステンドグラス', '3-5': 'からあげどん', '3-6': 'ほたるのランプ' };
const TAG = ['1-2', '2-3', '3-5', '2-1', '1-5', '3-6', '2-2', '1-3'];
// 最終カード：［アイコン, 文字数, 色マスの位置(1から)］
const CARD = [['menu', 5, 1, 'はやじまい'], ['mic', 7, 4, 'にじにこうてい'], ['cam', 6, 4, 'ごかいのまど'], ['map', 6, 3, 'ほうそうしつ'], ['shirt', 8, 1, 'こんどはみんなで']];

/* ============ ステージ写真（120x84） ============ */
function fig(x, y, c, pose = 'stand', s = 1) {
  const arms = { stand: 'M-6 -18 L-9 -4 M6 -18 L9 -4', up: 'M-6 -18 L-14 -32 M6 -18 L14 -32', wave: 'M-6 -18 L-14 -6 M6 -18 L15 -30', point: 'M-6 -18 L-10 -5 M6 -18 L19 -16',
    v: 'M-6 -18 L-15 -28 M6 -18 L13 -8', side: 'M-6 -18 L-18 -18 M6 -18 L18 -18' }[pose];
  const legs = pose === 'up' || pose === 'v' ? 'M-3 -4 L-9 9 M3 -4 L9 9' : 'M-3 -4 L-4 9 M3 -4 L4 9';
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${arms}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="${legs}" stroke="#2b2b35" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="-6" y="-21" width="12" height="18" rx="4" fill="${c}"/><circle cx="0" cy="-26" r="5.2" fill="#f2d2b2"/><path d="M-5.2 -27 Q0 -34 5.2 -27 Q3 -30 0 -30 Q-3 -30 -5.2 -27Z" fill="#2a1e1a"/></g>`;
}
const STAGE_BG = `<rect width="120" height="84" fill="#5a1a24"/>${[8, 22, 36, 50, 64, 78, 92, 106].map(x => `<path d="M${x} 0 Q${x + 3} 34 ${x} 66" stroke="#3e0e18" stroke-width="3" fill="none" opacity=".7"/>`).join('')}
  <path d="M0 0 L120 0 L120 8 Q105 14 90 8 Q75 14 60 8 Q45 14 30 8 Q15 14 0 8Z" fill="#7a1a26"/><rect y="64" width="120" height="20" fill="#a8743f"/><rect y="64" width="120" height="3" fill="#c99456"/>`;
const PHOTO = {
  brass: `${STAGE_BG}${[22, 46, 70, 94].map((x, i) => `${fig(x, 70, '#2e3d63', 'stand', .9)}<line x1="${x + 10}" y1="58" x2="${x + 10}" y2="72" stroke="#111" stroke-width="1.6"/><rect x="${x + 4}" y="52" width="13" height="8" fill="#222"/>
    ${i % 2 ? `<path d="M${x + 3} 49 Q${x + 9} 60 ${x + 2} 64 Q${x - 3} 62 ${x - 1} 58" stroke="#e8c34a" stroke-width="2.4" fill="none"/>` : `<path d="M${x + 4} 45 L${x + 15} 45" stroke="#e8c34a" stroke-width="2.4"/><path d="M${x + 14} 41 L${x + 19} 41 L${x + 19} 49 L${x + 14} 49Z" fill="#e8c34a"/>`}`).join('')}`,
  dance: `${STAGE_BG}<path d="M20 0 L36 0 L48 64 L4 64Z M84 0 L100 0 L116 64 L72 64Z" fill="#fff6c8" opacity=".22"/>
    ${fig(28, 66, '#e8524a', 'up', 1.05)}${fig(60, 64, '#f2c14e', 'v', 1.1)}${fig(92, 66, '#3fae9a', 'up', 1.05)}`,
  band: `${STAGE_BG}<rect x="88" y="44" width="22" height="22" rx="2" fill="#222"/><rect x="91" y="48" width="16" height="12" fill="#444"/>
    <circle cx="60" cy="56" r="10" fill="#f4f0e6" stroke="#c0392b" stroke-width="2"/><ellipse cx="46" cy="50" rx="6" ry="3" fill="#d9d9d9"/><ellipse cx="74" cy="50" rx="6" ry="3" fill="#d9d9d9"/>
    <line x1="40" y1="32" x2="40" y2="64" stroke="#999" stroke-width="1.2"/><ellipse cx="40" cy="32" rx="9" ry="2.4" fill="#e8c34a"/><line x1="82" y1="30" x2="82" y2="64" stroke="#999" stroke-width="1.2"/><ellipse cx="82" cy="30" rx="9" ry="2.4" fill="#e8c34a"/>
    ${fig(60, 48, '#3a3a44', 'side', .8)}
    ${fig(22, 70, '#c0394b', 'stand', 1)}<path d="M12 56 Q20 52 30 58 Q32 66 22 66 Q12 64 12 56Z" fill="#a0602a"/><line x1="28" y1="57" x2="40" y2="48" stroke="#5a3a1a" stroke-width="2"/>`,
  manzai: `${STAGE_BG}<rect x="20" y="10" width="80" height="14" rx="2" fill="#f4e6c4"/><text x="60" y="21" text-anchor="middle" font-size="9" fill="#7a1a26" ${FONT} font-weight="700">2-5</text>
    <line x1="60" y1="70" x2="60" y2="44" stroke="#bbb" stroke-width="1.8"/><ellipse cx="60" cy="42" rx="2.4" ry="3.6" fill="#333"/><ellipse cx="60" cy="70" rx="7" ry="2" fill="#888"/>
    ${fig(42, 70, '#2f6fb3', 'point', 1.15)}${fig(78, 70, '#f2a23a', 'wave', 1.15)}
    <path d="M86 26 l4 -6 M92 30 l6 -4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
  chorus: `${STAGE_BG}<rect x="10" y="50" width="100" height="14" fill="#6a4a3a"/><rect x="18" y="38" width="84" height="12" fill="#7a5a48"/><rect x="26" y="26" width="68" height="12" fill="#8a6a56"/>
    ${[[30, 26, 6], [24, 38, 8], [18, 50, 9]].map(([x0, y, n]) => Array.from({ length: n }, (_, k) => `<rect x="${x0 + k * 10.5 - 3.5}" y="${y - 3}" width="7" height="9" rx="2" fill="#f4f4f0"/><circle cx="${x0 + k * 10.5}" cy="${y - 6}" r="3.6" fill="#f2d2b2"/><path d="M${x0 + k * 10.5 - 3.6} ${y - 6.5} Q${x0 + k * 10.5} ${y - 11} ${x0 + k * 10.5 + 3.6} ${y - 6.5}Z" fill="#2a1e1a"/>`).join('')).join('')}
    <g transform="translate(60 80) scale(1.25)"><path d="M6 -18 L16 -32" stroke="#1a1a22" stroke-width="3.4" stroke-linecap="round"/><path d="M16 -32 L22 -40" stroke="#fff" stroke-width="1.2"/><path d="M-6 -18 L-12 -8" stroke="#1a1a22" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="-7" y="-21" width="14" height="20" rx="4" fill="#1a1a22"/><circle cx="0" cy="-26" r="5.4" fill="#2a1e1a"/></g>`,
  drama: `${STAGE_BG}<path d="M14 64 L14 30 L22 30 L22 22 L30 22 L30 30 L44 30 L44 16 L52 8 L60 16 L60 30 L76 30 L76 22 L84 22 L84 30 L92 30 L92 64Z" fill="#8fb3d9" opacity=".55"/>
    <circle cx="104" cy="44" r="12" fill="#3a7a3a"/><rect x="101" y="52" width="6" height="14" fill="#6a4a2a"/>
    <path d="M50 70 L58 42 L70 42 L78 70Z" fill="#c0392b"/>${fig(64, 70, '#7a3a9a', 'wave', 1.2)}
    <path d="M57 32 L59 26 L62 30 L64 24 L66 30 L69 26 L71 32Z" fill="#f2c14e"/><ellipse cx="56" cy="27" rx="2.6" ry="7" fill="#9a9aa2" transform="rotate(-18 56 27)"/><ellipse cx="72" cy="27" rx="2.6" ry="7" fill="#9a9aa2" transform="rotate(18 72 27)"/>
    ${fig(28, 70, '#5a8a4a', 'stand', 1)}`,
};
const PHOTO_ORDER = [['band', 'い'], ['chorus', 'ま'], ['brass', 'ご'], ['drama', 'ど'], ['dance', 'か'], ['manzai', 'の']];

/* ============ 人文字の写真 ============ */
function hitomoji(o) {
  bkSeed = o.seed;
  const day = o.day;
  const ppl = `<pattern id="${o.id}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#2a1e22" opacity=".28"/>
    <circle cx="2.2" cy="2.2" r="1.9" fill="#f4f4f0"/><circle cx="6.7" cy="2.6" r="1.9" fill="#2e3d63"/><circle cx="2.6" cy="6.8" r="1.9" fill="#e8524a"/><circle cx="6.8" cy="6.6" r="1.9" fill="#f2c14e"/></pattern>`;
  const crowd = Array.from({ length: 150 }, () => { let x, y; do { x = 14 + bkRnd() * 312; y = 14 + bkRnd() * 178; } while (x > 40 && x < 300 && y > 34 && y < 176);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.7" fill="${['#f4f4f0', '#2e3d63', '#e8524a', '#f2c14e', '#3a2a2a'][Math.floor(bkRnd() * 5)]}"/>`; }).join('');
  const star = 'M0 -16 L4.7 -5 L16 -5 L7 2 L10 14 L0 7 L-10 14 L-7 2 L-16 -5 L-4.7 -5Z';
  const letters = `<text x="150" y="88" text-anchor="middle" font-size="68" font-weight="700" ${FONT} fill="url(#${o.id})" stroke="url(#${o.id})" stroke-width="4.5" stroke-linejoin="round" letter-spacing="10">ナツ</text>
    <path d="${star}" transform="translate(246 62) scale(1.5)" fill="url(#${o.id})"/>
    <text x="170" y="164" text-anchor="middle" font-size="54" font-weight="700" ${FONT} fill="url(#${o.id})" stroke="url(#${o.id})" stroke-width="4" stroke-linejoin="round" letter-spacing="4">${o.word}</text>`;
  return `<div class="hm${o.rot ? ' rot' : ''}"><svg viewBox="0 0 340 232" width="100%" style="display:block">
    <defs>${ppl}<linearGradient id="${o.id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${day ? '#d9b07e' : '#c9935e'}"/><stop offset="1" stop-color="${day ? '#e8c494' : '#b97e4c'}"/></linearGradient></defs>
    <rect width="340" height="232" fill="#fbf8f0"/>
    <rect x="10" y="10" width="320" height="186" fill="url(#${o.id}g)"/>
    <ellipse cx="170" cy="103" rx="148" ry="82" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><ellipse cx="170" cy="103" rx="134" ry="70" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>
    ${day ? '' : '<rect x="10" y="10" width="320" height="186" fill="#ff9a50" opacity=".12"/>'}
    <g clip-path="inset(0)">${crowd}</g>
    <g${o.upside ? ' transform="rotate(180 170 103)"' : ''}>${letters}</g>
    <text class="hcap" x="320" y="221" text-anchor="end" font-size="11.5" fill="#5a4a3a" ${MIN} font-weight="700">${o.cap}</text>
  </svg></div>`;
}

/* ============ パネル ============ */
const icon = {
  menu: `<path d="M-8 -6 L8 -6 L6 8 L-6 8Z" fill="#fff" stroke="#6a4a2a" stroke-width="1.4"/><path d="M8 -3 Q13 -3 12 2 Q11 5 7 4" stroke="#6a4a2a" stroke-width="1.4" fill="none"/><path d="M-3 -9 Q-1 -12 -3 -14 M2 -9 Q4 -12 2 -14" stroke="#9a7a5a" stroke-width="1.2" fill="none"/>`,
  mic: `<rect x="-4" y="-13" width="8" height="15" rx="4" fill="#3a3a44"/><path d="M-8 -2 Q-8 7 0 7 Q8 7 8 -2" stroke="#3a3a44" stroke-width="1.6" fill="none"/><path d="M0 7 L0 12 M-5 12 L5 12" stroke="#3a3a44" stroke-width="1.6"/>`,
  cam: `<rect x="-11" y="-7" width="22" height="15" rx="3" fill="#2b2b30"/><rect x="-4" y="-11" width="8" height="5" rx="1" fill="#2b2b30"/><circle cx="0" cy="1" r="5.4" fill="#5a7aa8" stroke="#ddd" stroke-width="1.4"/>`,
  map: `<path d="M-11 -9 L-4 -11 L4 -8 L11 -10 L11 9 L4 11 L-4 8 L-11 10Z" fill="#e8f0d8" stroke="#5a7a4a" stroke-width="1.4"/><path d="M-4 -11 L-4 8 M4 -8 L4 11" stroke="#5a7a4a" stroke-width="1"/><circle cx="1" cy="-1" r="2.4" fill="#c0392b"/>`,
  shirt: `<path d="M-6 -10 L-12 -6 L-9 -1 L-6 -3 L-6 10 L6 10 L6 -3 L9 -1 L12 -6 L6 -10 Q0 -6 -6 -10Z" fill="#2e3d63"/><text x="0" y="5" text-anchor="middle" font-size="6.5" fill="#fff" ${FONT} font-weight="700">3-2</text>`,
};
const PANELS = {
  album: () => `<div class="pp alb"><svg viewBox="0 0 340 214" width="100%" style="display:block">
      <rect x="2" y="4" width="336" height="206" rx="6" fill="#1f2a48"/>
      <rect x="10" y="10" width="158" height="194" fill="#fbf8f0"/><rect x="172" y="10" width="158" height="194" fill="#fbf8f0"/>
      <rect x="160" y="10" width="20" height="194" fill="#000" opacity=".08"/>
      <text x="89" y="34" text-anchor="middle" font-size="14" fill="#2a2a3a" ${MIN} font-weight="700" letter-spacing="4">も く じ</text>
      ${[['学校長のことば', '1'], ['三年一組〜六組', '4'], ['部活動', '28'], ['体育祭', '37'], ['灯坂祭 一日目', '41'], ['灯坂祭 二日目', '43'], ['修学旅行', '45'], ['卒業によせて', '52']].map(([t, n], i) => {
        const y = 56 + i * 18.5;
        return `<text x="20" y="${y}" font-size="10.5" fill="#333" ${MIN}>${t}</text><line x1="${24 + t.length * 10.5}" y1="${y - 3}" x2="140" y2="${y - 3}" stroke="#aaa" stroke-dasharray="1 3"/><text x="160" y="${y}" text-anchor="end" font-size="10.5" fill="#333" ${MIN}>${n}</text>`; }).join('')}
      <text x="251" y="30" text-anchor="middle" font-size="11" fill="#2a2a3a" ${MIN} font-weight="700">灯坂祭 一日目</text>
      ${[[184, 40, '#f2b36a'], [258, 40, '#9fd0e6'], [184, 100, '#c9b3e6'], [258, 100, '#b8e0c8']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="66" height="52" fill="${c}"/>
        ${[0, 1, 2].map(k => `<circle cx="${x + 14 + k * 19}" cy="${y + 30 + (k + i) % 2 * 4}" r="5" fill="#f2d2b2"/><rect x="${x + 8 + k * 19}" y="${y + 36 + (k + i) % 2 * 4}" width="12" height="14" rx="3" fill="${['#2e3d63', '#c0394b', '#3a7a5a'][(k + i) % 3]}"/>`).join('')}`).join('')}
      <text x="251" y="174" text-anchor="middle" font-size="9" fill="#777" ${FONT}>― 42 ―</text>
      <rect x="210" y="182" width="114" height="18" rx="3" fill="#fff3a8"/><text x="267" y="194.5" text-anchor="middle" font-size="9" fill="#6a4a1a" ${FONT} font-weight="700">めくると → p.45 修学旅行</text>
    </svg></div><div class="cap">2016年度の卒業アルバム（写真部の保存用）</div>`,
  sensei: api => `<div class="pp por"><svg viewBox="0 0 200 212" width="100%" style="display:block"><rect width="200" height="212" fill="#e8d8c0"/><rect y="150" width="200" height="62" fill="#d6c2a4"/>${sensei({ tear: api.flags.cried })}</svg></div><div class="cap">顧問の早瀬千夏先生</div>`,
  tado: () => `<div class="pp por"><svg viewBox="0 0 200 212" width="100%" style="display:block"><rect width="200" height="212" fill="#d9cdb8"/>${tadokoro()}</svg></div><div class="cap">用務員の田所さん</div>`,
  plaque: () => `<div class="plq"><div class="plh">写真部　歴代部長</div>${[['2013', '高森 葵'], ['2014', '江藤 隼'], ['2015', '日野 さやか'], ['2016', '真島 透'], ['2017', '小川 杏'], ['……', ''], ['2025', '桐生 湊'], ['2026', '白石 紬']].map(([y, n]) => `<div><span>${y}</span><b>${n}</b></div>`).join('')}</div><div class="cap">部室の壁のパネル</div>`,
  menu: () => `<div class="mn"><div class="mnt">☆ 喫茶 ほしぞら ☆</div><div class="mns">3年2組　二日目のメニュー</div>
      <ul class="mnl">${MENU.map(([n, p]) => `<li><span>${n}</span><i></i><b>${p}円</b></li>`).join('')}</ul>
      <div class="mnq"><b>きょうのナゾ</b>ちょうど500円で、いちばん たくさんの品を たのむと？<small>（同じ品は1つまで。こたえは、たのんだ品が おしえてくれる）</small></div></div>
      <div class="cap">喫茶「ほしぞら」のメニュー表（品は上からこの順）</div>`,
  map: () => `<div class="pp mapw"><svg viewBox="0 0 340 262" width="100%" style="display:block">
      <rect x="1" y="1" width="338" height="260" rx="6" fill="#fbfaf2" stroke="#c9c2a8"/>
      <text x="12" y="20" font-size="12" fill="#3a3a2a" ${FONT} font-weight="700">灯坂祭 校内マップ　本館1階</text>
      ${ROOMS.map((row, r) => row.map((n, c) => { const x = 12 + c * 46, y = 32 + r * 46, me = n === '写真部', ent = n === '昇降口';
        return `<rect x="${x}" y="${y}" width="44" height="44" rx="3" fill="${ent ? '#ffe9b0' : me ? '#e2ecf8' : '#eef2e6'}" stroke="${ent ? '#d9a020' : '#9aaa8a'}" stroke-width="${ent ? 1.8 : 1}"/>
          <text x="${x + 22}" y="${y + 26}" text-anchor="middle" font-size="${n.length > 3 ? 9 : 10}" fill="#2b3a2a" ${FONT} font-weight="700">${n}</text>`; }).join('')).join('')}
      <path d="M299 239 L299 222" stroke="#d9a020" stroke-width="3"/><path d="M293 228 L299 220 L305 228" stroke="#d9a020" stroke-width="3" fill="none"/>
      <text x="299" y="254" text-anchor="middle" font-size="11" fill="#b07a10" ${FONT} font-weight="700">正門</text>
      <g transform="translate(320 76)"><circle r="16" fill="#fff" stroke="#6a6a5a" stroke-width="1.4"/><path d="M-14 0 L3 -6 L3 6Z" fill="#c0392b"/><path d="M14 0 L3 -6 L3 6Z" fill="#9a9a8a"/>
        <text x="0" y="-22" text-anchor="middle" font-size="9.5" fill="#6a6a5a" ${FONT} font-weight="700">方位</text><text x="-5" y="31" text-anchor="middle" font-size="12" fill="#c0392b" ${FONT} font-weight="700">←北</text></g>
    </svg></div>
    <div class="fus">昇降口から、北へ三つ、東へ二つ、<br>へやを進んだところ。　——M</div>
    <div class="cap">パンフレットの地図と、はってあった付箋</div>`,
  script: () => `<div class="gs"><div class="gh"><span>二日目　13:50　校内放送</span><span class="st">放送部</span></div>
      <div class="gb">${SCRIPT.map(s => `<p>${s}</p>`).join('')}</div>
      <div class="gm">※ 頭だけ、ゆっくり読むこと！　（ミナミ）</div></div>
      <div class="cap">放送原稿（縦書き。右の行から読む）</div>`,
  timetable: () => `<div class="tb"><div class="tbh">二日目　体育館ステージ</div>
      ${STAGE.map(([t, w, p]) => `<div class="tr"><span>${t}</span><b>${w}</b><i>${p}</i></div>`).join('')}
      <div class="tr"><span>13:30</span><b>休けい</b><i></i></div>
      <div class="tr x"><span>14:00</span><b>3年2組</b><i>劇「九月のステラ」</i><em>中止</em></div></div>
      <div class="cap">舞台袖の倉庫にあった、手書きの進行表</div>`,
  photos: () => `<div class="tq">${STAGE.map(([t, w, p]) => `<span><b>${t}</b>${w}${p === '劇「王さまの耳」' ? '「王さまの耳」' : ''}</span>`).join('')}</div>
      <div class="ph">${PHOTO_ORDER.map(([k, ch], i) => `<div class="pr" style="--r:${[-3, 2, -1.5, 2.5, -2, 1.5][i]}deg"><svg viewBox="0 0 120 84" width="100%" style="display:block">${PHOTO[k]}</svg><div class="bk">うら「<b>${ch}</b>」</div></div>`).join('')}</div>
      <div class="cap">進行表（二日目）と、板の裏にあった六枚の写真</div>`,
  shirtpic: () => `<div class="pp shp"><svg viewBox="0 0 300 236" width="100%" style="display:block">
      <rect width="300" height="236" fill="#e8dcc8"/>
      <path d="M96 22 Q150 42 204 22 L262 52 L242 102 L214 90 L214 222 L86 222 L86 90 L58 102 L38 52Z" fill="#2e3d63" stroke="#1c2640" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M96 22 Q150 42 204 22 Q150 34 96 22Z" fill="#1c2640"/>
      <text x="150" y="104" text-anchor="middle" font-size="48" fill="#fff6e6" ${FONT} font-weight="700" letter-spacing="6">ナツ</text>
      <path d="M200 70 l4 9 l10 0 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 0Z" fill="#f2c14e"/>
      ${[['はやくもどれ！', 150, 128, -4, '#ffe28a'], ['まってるぞ', 118, 150, 5, '#b8e8ff'], ['ナツ ファイト', 182, 150, -6, '#ffb8c8'], ['ステラ、またやろう', 150, 172, -3, '#fff'],
        ['げんきになれ', 118, 194, 4, '#c8f0b0'], ['おだいじに', 184, 194, -4, '#ffd0a0'], ['主役はナツだけ', 160, 214, 2, '#ffe28a'], ['3-2', 104, 214, -12, '#fff']].map(([t, x, y, r, c]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="10.5" fill="${c}" ${FONT} font-weight="700" transform="rotate(${r} ${x} ${y})">${t}</text>`).join('')}
      <g transform="translate(150 30)"><path d="M0 0 L0 12" stroke="#c9a23a" stroke-width="1.4"/><rect x="-16" y="12" width="32" height="20" rx="2" fill="#fff3a8" transform="rotate(8)"/><text x="2" y="27" text-anchor="middle" font-size="11" fill="#6a4a1a" ${FONT} font-weight="700" transform="rotate(8)">M</text></g>
    </svg></div><div class="cap">紙袋に入っていた、3年2組のクラスTシャツ（背中）</div>`,
  tag: () => `<div class="tg"><div class="tgh">ナツへ。みんなからの伝言。</div>
      <div class="tgn">${TAG.map(t => `<span>${t}</span>`).join('<i>→</i>')}</div>
      <div class="tgr">クラスの出し物の名前の、組の数ばんめの字。<br>（れい：3-2 ほしぞら → し）<span>——M</span></div></div>
      <div class="ls"><div class="lsh"><span></span><b>1年</b><b>2年</b><b>3年</b></div>
      ${[1, 2, 3, 4, 5, 6].map(k => `<div class="lsr"><span>${k}組</span>${[1, 2, 3].map(g => `<b>${SHOW[g + '-' + k]}</b>`).join('')}</div>`).join('')}</div>
      <div class="cap">Tシャツのタグ（Mの字）と、パンフレットの出し物一覧</div>`,
  card: api => {
    const X = 3, done = api.flags.q6;
    const rows = CARD.map(([ic, n, k, w], r) => {
      const st = X - (k - 1), y = 40 + r * 34;
      const cells = Array.from({ length: n }, (_, j) => { const x = 46 + (st + j) * 24, hit = j === k - 1;
        return `<rect x="${x}" y="${y}" width="22" height="26" rx="3" fill="${hit ? '#ffd27a' : '#fffdf6'}" stroke="${hit ? '#d08a1a' : '#9a8a6a'}" stroke-width="${hit ? 2 : 1.2}"/>${done ? `<text x="${x + 11}" y="${y + 18.5}" text-anchor="middle" font-size="14" fill="#3a2a1a" ${FONT} font-weight="700">${[...w][j]}</text>` : ''}`; }).join('');
      return `<g transform="translate(22 ${y + 13})">${icon[ic]}</g>${cells}`; }).join('');
    return `<div class="pp cdw"><svg viewBox="0 0 340 236" width="100%" style="display:block">
      <rect x="1" y="1" width="338" height="234" rx="6" fill="#f6efdc" stroke="#c9b48a"/>
      <text x="170" y="26" text-anchor="middle" font-size="14" fill="#3a2a1a" ${MIN} font-weight="700" letter-spacing="2">二日目の しまい場所</text>
      ${rows}
      <text x="324" y="226" text-anchor="end" font-size="11" fill="#6a5a3a" ${FONT}>色のマスを、上から。　——M</text>
    </svg></div><div class="cap">Tシャツの中にはさまっていたカード</div>`;
  },
  letter: () => `<div class="lt"><p>ここまで来てくれた、だれかへ。</p><p>二日目は、なかったことにした。<br>でも、なくしてはいない。</p><p>……（つづく）</p><p class="sg">2016年　写真部　真島 透</p></div>
      <div class="cap">資料箱の底にあった手紙</div>`,
  hito: () => hitomoji({ id: 'bkP1', seed: 3, word: 'まってる', upside: true, cap: '灯坂祭 二日目 14:02 屋上より' }) + '<div class="cap">アルバムの箱の底にあった、43ページ</div>',
  hitoR: () => hitomoji({ id: 'bkP2', seed: 3, word: 'まってる', upside: true, rot: true, cap: '灯坂祭 二日目 14:02 屋上より' }) + '<div class="cap">さかさまにして見ると……</div>',
  hito2: () => hitomoji({ id: 'bkP3', seed: 9, word: 'まってた', upside: false, day: true, cap: '第50回 灯坂祭 二日目 14:00' }) + '<div class="cap">十年後の、屋上から</div>',
};

const CSS = `:root{--accent:#d0603e;--gold:#ffd79a;--line:rgba(255,215,154,.42);--panel:rgba(28,20,36,.88)}
.btn.primary{border-color:#f0a07a}
.overlay{background:radial-gradient(ellipse at 50% 40%, rgba(80,44,52,.84), rgba(12,6,16,.97))}
#panel{background:rgba(30,22,36,.94)}
#game.bk-night #bg{filter:brightness(.5) saturate(.7) hue-rotate(-14deg)}
.pp{background:#fffdf6;color:#3a2c22;border-radius:10px;padding:6px;font-family:"Zen Maru Gothic",sans-serif}
.alb{width:min(84vw,360px);padding:4px;background:#1f2a48}
.por{width:min(46vw,190px);padding:4px;background:#e8d8c0}
.plq{width:min(70vw,240px);background:linear-gradient(#9a6a44,#7a5034);border-radius:6px;padding:10px 14px;color:#fff3dc;font-size:13px;box-shadow:inset 0 0 0 3px #c99a64}
.plh{font-family:"Shippori Mincho",serif;font-weight:700;text-align:center;letter-spacing:.2em;margin-bottom:6px;color:#ffe6b0}
.plq div{display:flex;justify-content:space-between;border-bottom:1px dashed rgba(255,230,180,.3);line-height:1.75}.plq b{font-family:"Shippori Mincho",serif}
.mn{width:min(84vw,320px);background:radial-gradient(ellipse at 40% 30%,#2f5a42,#1e3a2c);border:7px solid #8a5a36;border-radius:6px;color:#f4f0e2;padding:7px 12px 8px;font-family:"Zen Maru Gothic",sans-serif;box-shadow:inset 0 0 18px rgba(0,0,0,.45)}
.mnt{text-align:center;font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(15px,4.4vw,18px);color:#ffe28a;letter-spacing:.1em}
.mns{text-align:center;font-size:11px;color:#cfe8d6;margin-bottom:3px}
.mnl{list-style:none;font-size:clamp(12px,3.5vw,14px);line-height:1.5}
.mnl li{display:flex;align-items:baseline;gap:4px}.mnl i{flex:1;border-bottom:2px dotted rgba(244,240,226,.45)}.mnl b{color:#ffd0a0;min-width:3.6em;text-align:right}
.mnq{margin-top:6px;border:1.5px dashed #ffb8c8;border-radius:6px;padding:4px 8px;font-size:clamp(11.5px,3.3vw,13px);line-height:1.5;color:#ffe9f0}
.mnq b{display:block;color:#ffb8c8;font-size:12px}.mnq small{display:block;font-size:10.5px;color:#d8c8d0}
.mapw{width:min(84vw,340px);padding:4px}
.fus{background:#fff3a0;color:#4a3a1a;width:fit-content;max-width:100%;margin:6px auto 0;padding:5px 12px;font-size:clamp(12px,3.4vw,13.5px);line-height:1.55;transform:rotate(-1.2deg);box-shadow:0 3px 8px rgba(0,0,0,.35);font-weight:700}
.gs{width:min(84vw,330px);background:#fbf7ec;color:#2b2420;border-radius:4px;padding:7px 10px 6px;box-shadow:0 4px 12px rgba(0,0,0,.35)}
.gh{display:flex;justify-content:space-between;font-size:11.5px;border-bottom:1px solid #d9cdb4;padding-bottom:3px;margin-bottom:6px;font-weight:700}
.gh .st{color:#c0392b;border:1.5px solid #c0392b;border-radius:3px;padding:0 4px;transform:rotate(-4deg)}
.gb{writing-mode:vertical-rl;font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(12.5px,3.6vw,14.5px);line-height:1.95;letter-spacing:.1em;height:calc(17 * 1.1em + 10px);margin:0 auto;
  background:repeating-linear-gradient(to left,transparent 0 calc(1.95em - 1px),#ecc2b8 calc(1.95em - 1px) 1.95em);border-top:1.5px solid #ecc2b8;border-bottom:1.5px solid #ecc2b8;padding:4px 0}
.gb p{margin:0}
.gm{color:#c0392b;font-size:12px;font-weight:700;margin-top:5px;transform:rotate(-1deg)}
.tb{width:min(84vw,330px);background:linear-gradient(#5a3a26,#46301f);border:6px solid #8a6040;border-radius:6px;padding:7px 10px;color:#fff6e6;font-family:"Zen Maru Gothic",sans-serif}
.tbh{text-align:center;font-family:"Shippori Mincho",serif;font-weight:700;color:#ffe28a;letter-spacing:.12em;margin-bottom:4px;font-size:15px}
.tr{display:grid;grid-template-columns:3.2em 4.8em 1fr;gap:4px;font-size:clamp(12px,3.4vw,13.5px);line-height:1.75;border-bottom:1px dashed rgba(255,246,230,.25);position:relative}
.tr span{color:#ffd0a0;font-weight:700}.tr i{font-style:normal;color:#f4e6d0}
.tr.x{color:#cbb9a6}.tr.x em{position:absolute;right:-2px;top:-3px;background:#fffbea;color:#c0392b;font-style:normal;font-weight:700;padding:0 10px;transform:rotate(-6deg);border:2px solid #c0392b;font-size:14px}
.tq{width:min(86vw,350px);display:grid;grid-template-columns:1fr 1fr;gap:1px 10px;background:#4a3020;color:#fff3e0;border-radius:6px;padding:5px 8px;font-size:clamp(10.5px,3vw,12px);margin:0 auto 7px}
.tq b{color:#ffd0a0;margin-right:5px}
.ph{width:min(86vw,350px);display:grid;grid-template-columns:repeat(3,1fr);gap:8px 9px;margin:0 auto}
.pr{background:#fbf8f0;padding:4px 4px 3px;transform:rotate(var(--r));box-shadow:0 3px 8px rgba(0,0,0,.45)}
.pr .bk{text-align:center;font-size:11px;color:#6a5a4a;margin-top:2px}.pr .bk b{color:#c0392b;font-size:14px;font-family:"Shippori Mincho",serif}
.shp{width:min(76vw,300px);padding:4px;background:#e8dcc8}
.tg{width:min(86vw,340px);background:#fff3a0;color:#4a3a1a;border-radius:4px;padding:6px 10px;margin:0 auto 7px;font-weight:700;box-shadow:0 3px 8px rgba(0,0,0,.35);transform:rotate(-.8deg)}
.tgh{font-size:12.5px}.tgn{display:flex;flex-wrap:wrap;align-items:center;gap:2px 3px;margin:3px 0;color:#2b2a5a}.tgn span{background:#fffbe0;border:1.5px solid #c9a23a;border-radius:4px;padding:0 5px;font-size:clamp(12.5px,3.6vw,14px);white-space:nowrap}.tgn i{font-style:normal;color:#9a7a2a;font-size:12px}
.tgr{font-size:11px;line-height:1.45;font-weight:500}.tgr span{float:right;font-weight:700}
.ls{width:min(86vw,340px);background:#fbfaf2;color:#2b3a2a;border-radius:6px;padding:4px 6px;margin:0 auto;font-size:clamp(11px,3.2vw,12.5px)}
.lsh,.lsr{display:grid;grid-template-columns:2.4em 1fr 1fr 1fr;gap:3px;line-height:1.7}
.lsh b{text-align:center;background:#3f6f5a;color:#fff;border-radius:3px}.lsr span{color:#3f6f5a;font-weight:700}.lsr b{font-weight:700;border-bottom:1px dashed #cfd8c4;white-space:nowrap;overflow:hidden;text-overflow:clip}
.cdw{width:min(86vw,340px);padding:4px;background:#f6efdc}
.lt{width:min(80vw,300px);background:repeating-linear-gradient(#fffef8 0 25px,#d6e2ee 25px 26px);color:#2b3a4a;border-radius:4px;padding:8px 14px 8px 22px;border-left:3px solid #e8a0a0;font-family:"Shippori Mincho",serif;font-weight:700;font-size:13.5px;line-height:26px}
.lt p{margin:0}.lt .sg{text-align:right;color:#4a5a6a}
.hm{width:min(86vw,350px);box-shadow:0 6px 18px rgba(0,0,0,.5);transition:transform 1.2s}
.hm.rot{transform:rotate(180deg)}.hm.rot .hcap{display:none}
.note .pv .pp,.note .pv .mn,.note .pv .gs,.note .pv .tb,.note .pv .hm,.note .pv .tg,.note .pv .ls,.note .pv .lt{max-width:100%}
@media (max-width:640px){#panel{padding:9px 9px 7px}}
@media (max-height:640px){.gb{font-size:12px}.mnl{line-height:1.38}.tr{line-height:1.55}}`;

/* ============ 場面の切り替え ============ */
const LOCS = { club: 'bkClub', hoso: 'bkHoso', gym: 'bkGym', hall: 'bkHall', roof: 'bkRoof' };
function setScene(api, loc) {
  if (loc) api.flags.loc = loc;
  const cur = api.flags.loc || 'club';
  Object.entries(LOCS).forEach(([k, id]) => { const el = api.$(id); if (el) el.style.display = k === cur ? '' : 'none'; });
  const day = !!api.flags.day;
  [['bkSkyEve', !day], ['bkSkyDay', day], ['bkFest', day]].forEach(([id, on]) => { const el = api.$(id); if (el) el.style.display = on ? '' : 'none'; });
  api.game.classList.toggle('bk-night', !!api.flags.night && cur === 'club');
}

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'bunkasai',
  title: '消えた文化祭',
  titleHTML: '消えた<br>文化祭',
  label: '謎解きノベル',
  minutes: '約20分',
  hashtag: '消えた文化祭',
  clearTitle: '十年目の、二日目。',
  cardTitle: ['消えた', '文化祭'],
  cardTop: '#5a2e3a', cardBottom: '#1a0c18',
  workPage: '../../works/bunkasai.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'bright',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: '2016年の卒業アルバム', p: '目次には「灯坂祭 二日目……43」。でも42ページの次は45ページ。\n破れたあとも切ったあともない。図書室のアルバムも同じ。', pv: 'album' },
    { if: f => f.intro, t: '早瀬先生のことば', p: '顧問の早瀬千夏先生。この学校の卒業生で、2016年は三年生だった。\n「あの年の二日目は、なかったことになってるの」\n「アルバムも、もらってから一度しか開いてない」' },
    { if: f => f.tPlaque, t: '写真部の歴代部長', p: '2016年度の部長は「真島 透」。', pv: 'plaque' },
    { if: f => f.seenMenu && !f.q1, t: 'メニュー表', p: '3年2組の喫茶「ほしぞら」の、二日目のメニュー。下に「きょうのナゾ」。', pv: 'menu' },
    { if: f => f.q1, t: 'メニュー表', p: '解けた：「はやじまい」\n500円ちょうどで一番たくさん＝安い五品。その頭の字をメニューの順に。\n裏に「つぎは、パンフレット。——M」', pv: 'menu' },
    { if: f => f.q1 && !f.q2, t: 'パンフレットの地図', p: '本館1階の地図に、Mの付箋。', pv: 'map' },
    { if: f => f.q2, t: 'パンフレットの地図', p: '解けた：「放送室」\nこの地図は北が左（東が上）。', pv: 'map' },
    { if: f => f.seenScript && !f.q3, t: '放送原稿（二日目 13:50）', p: '「三年二組の劇は、出演者の急病で中止」。赤ペンで「頭だけ、ゆっくり読むこと」。', pv: 'script' },
    { if: f => f.q3, t: '放送原稿（二日目 13:50）', p: '解けた：「2時に校庭」（縦書きの行の頭を、右から）\n裏に「体育館の、舞台袖。——M」', pv: 'script' },
    { if: f => f.seenTT, t: 'ステージの進行表', p: '14時の「3年2組 劇『九月のステラ』」に「中止」の紙。', pv: 'timetable' },
    { if: f => f.seenPhotos && !f.q4, t: '六枚の写真', p: '進行表の板の裏の封筒に入っていた。裏に一文字ずつ。', pv: 'photos' },
    { if: f => f.q4, t: '六枚の写真', p: '解けた：「5階の窓」（進行表の順に並べて、裏の字を読む）\n五階建ては、川向こうの市民病院くらい。', pv: 'photos' },
    { if: f => f.seenShirt, t: 'クラスTシャツ', p: '田所さんが十年前に「写真部の男の子」から預かったもの。背中に「ナツ」。寄せ書きがいっぱい。', pv: 'shirtpic' },
    { if: f => f.seenShirt && !f.q5, t: 'Tシャツのタグと出し物一覧', pv: 'tag' },
    { if: f => f.q5, t: 'Tシャツのタグと出し物一覧', p: '解けた：「今度は、みんなで」（組の数ばんめの字）', pv: 'tag' },
    { if: f => f.gotCard && !f.q6, t: '二日目の しまい場所', p: 'Tシャツの中にはさまっていたカード。五段のマスに、それぞれ資料の絵。', pv: 'card' },
    { if: f => f.q6, t: '二日目の しまい場所', p: '解けた：「箱の底」', pv: 'card' },
    { if: f => f.readLetter, t: '真島さんの手紙', p: '二日目の朝、ナツは盲腸で運ばれた。劇の主役で、実行委員だった。\n二時、学校じゅうが校庭に集まった。病院の窓から見えるように。\nナツは手術がのびて、それを見られなかった。', pv: 'letter' },
  ],
  setup(api) { setScene(api, 'club'); },
  onReset(api) { api.game.classList.remove('bk-night'); setScene(api, 'club'); },
  onContinue(api) { setScene(api); },
  drawCard(x) {
    // 右側に、一ページだけ空いたアルバム
    x.save();
    x.translate(950, 318); x.rotate(-.05);
    x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(-176, -150, 372, 320);
    x.fillStyle = '#1f2a48'; x.fillRect(-190, -164, 372, 320);
    x.fillStyle = '#fbf8f0'; x.fillRect(-180, -154, 172, 300); x.fillRect(-2, -154, 172, 300);
    const cols = ['#f2b36a', '#9fd0e6', '#c9b3e6', '#b8e0c8'];
    [[-166, -136], [-92, -136], [-166, -46], [-92, -46]].forEach(([a, b], i) => { x.fillStyle = cols[i]; x.fillRect(a, b, 66, 78); });
    x.fillStyle = '#777'; x.font = '500 18px "Zen Maru Gothic", sans-serif'; x.textAlign = 'center'; x.fillText('― 42 ―', -94, 120);
    x.strokeStyle = '#c9a77a'; x.lineWidth = 4; x.setLineDash([12, 9]); x.strokeRect(14, -136, 140, 230); x.setLineDash([]);
    x.fillStyle = '#c0392b'; x.font = '700 80px "Shippori Mincho", serif'; x.fillText('？', 84, -4);
    x.fillStyle = '#777'; x.font = '500 18px "Zen Maru Gothic", sans-serif'; x.fillText('― 43 ―', 84, 120);
    x.restore();
    x.fillStyle = 'rgba(255,215,154,.85)';
    [[790, 80, 5], [1110, 64, 4], [1150, 560, 5], [800, 560, 4], [1170, 300, 3]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const WRONG = ['うーん、ちがうみたい。\nもう一度、よく見てみよう。', 'それだと、意味が通らないかも。\n困ったら「ヒント」を押してね。'];
    const go = loc => fx(() => setScene(api, loc));
    const solved = k => fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags[k] = true; });
    // 表記ゆれ（漢字・数字→かな）をそろえてから norm
    const kana = a => norm(String(a).normalize('NFKC')
      .replace(/早仕舞い?|早じまい|早終い/g, 'はやじまい').replace(/仕舞い?/g, 'じまい').replace(/閉店/g, 'へいてん')
      .replace(/放送/g, 'ほうそう').replace(/室/g, 'しつ').replace(/部/g, 'ぶ')
      .replace(/(14|2)[:：]00/g, '2時').replace(/午後/g, 'ごご').replace(/(14|十四)(時|じ)/g, 'にじ').replace(/(2|二)(時|じ)/g, 'にじ').replace(/校庭/g, 'こうてい').replace(/集合/g, 'しゅうごう').replace(/集ま/g, 'あつま')
      .replace(/(5|五)(階|かい|[Ff](?![a-z]))/g, 'ごかい').replace(/病院/g, 'びょういん').replace(/窓/g, 'まど').replace(/見/g, 'み')
      .replace(/今度/g, 'こんど').replace(/皆/g, 'みんな').replace(/一緒/g, 'いっしょ')
      .replace(/資料/g, 'しりょう').replace(/[箱函]/g, 'はこ').replace(/底/g, 'そこ').replace(/アルバム/g, 'あるばむ'));
    const has = (n, ...ws) => ws.some(w => n.includes(w));

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('bright'); flags.day = false; flags.night = false; setScene(api, 'club'); api.showChara(false); }),
        N('九月。灯坂高校は、二週間後に\n文化祭「灯坂祭」をひかえていた。'),
        N('今年は、第五十回。写真部は\n歴代の灯坂祭の写真展をやる。'),
        N('一年生のわたしは、放課後の部室で\n古い卒業アルバムをめくっていた。'),
        fx(() => api.showChara()),
        S('smile', 'おつかれ、新人ちゃん。\nアルバム、何冊目？'),
        N('写真部部長、二年のツムギ先輩。\nカメラを下げていない日はない。'),
        S('normal', '2016年……十年前のやつか。\n灯坂祭のページ、あった？'),
        fx(() => showPanel('album')),
        N('目次には、ちゃんと書いてある。\n「灯坂祭 一日目……41」\n「灯坂祭 二日目……43」'),
        N('でも、42ページの次をめくると、\nいきなり45ページになる。'),
        S('surprise', '……え。二日目のページが、\nまるごと無い？', 'bounce'),
        S('think', '破れたあとも、切ったあともない。\nはじめから無いみたいに製本されてる。'),
        S('think', '図書室のアルバムも見たけど、\n同じだったんだよね。……変なの。'),
        fx(() => hidePanel()),
        N('そのとき、部室の戸が開いた。'),
        fx(() => showPanel('sensei')),
        T('早瀬先生', 'おつかれさま。\n展示の準備、どう？'),
        N('顧問の、早瀬千夏先生。\nこの春に来た国語の先生で、\nこの学校の卒業生だ。'),
        S('normal', '先生、2016年のアルバム、\n灯坂祭の二日目がないんです。'),
        T('早瀬先生', '……ああ、それね。'),
        T('早瀬先生', 'あの年の二日目は、\n「なかったこと」になってるの。'),
        S('surprise', 'なかったこと……？'),
        T('早瀬先生', 'わたしも、あの年は三年生。\nでも、二日目のことは知らないの。'),
        T('早瀬先生', 'アルバムも、もらってから\n一度しか開いてないし。……ごめんね。'),
        N('先生は少しだけ笑って、\n職員室へもどっていった。'),
        fx(() => hidePanel()),
        S('think', '……聞いた？\n「なかったこと」だって。'),
        S('think', '前に、ほかの先生にも聞いたんだ。\nみんな「覚えてない」って笑うの。'),
        S('normal', 'でも、写真部には資料箱がある。\n毎年の灯坂祭の、紙ものぜんぶ。'),
        N('ツムギ先輩は棚から、\n「2016 灯坂祭」の箱をおろした。'),
        N('パンフレット、メニュー表、\n色あせたチラシ……。'),
        S('smile', '消えた一日、取りもどしてみない？\n展示に、穴をあけたくないし。'),
        S('normal', 'わかったことは「📖 手がかり」に\nメモしていくね。'),
        fx(() => { flags.intro = true; }),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); setScene(api, 'club'); Audio.play(flags.q4 ? 'mystery' : 'bright'); save(); }),
        { t: 'choice', prompt: '部室。どうする？', options: [
          { label: '🍰 メニュー表を見る', to: 'menu', if: f => !f.q1 },
          { label: '🗺 パンフレットを見る', to: 'map', if: f => f.q1 && !f.q2 },
          { label: '📻 放送室へ行く', to: 'hoso', if: f => f.q2 && !f.q3 },
          { label: '🎭 体育館へ行く', to: 'gym', if: f => f.q3 && !f.q4 },
          { label: '🧹 用務員室へ行く', to: 'shirt', if: f => f.q4 && !f.q5 },
          { label: '🌇 屋上へ行く', to: 'roof', if: f => f.q5 && !f.q6 },
          { label: '🏆 壁のパネルを見る', to: 'plaque', if: f => f.q1 && !f.tPlaque },
          { label: '💬 ツムギ先輩と話す', to: 'talk1', if: f => !f.t1 && !f.q2 },
          { label: '💬 ツムギ先輩と話す', to: 'talk2', if: f => f.q3 && !f.t2 && !f.q5 },
          { label: '📒 アルバムをもう一度見る', to: 'albumV' },
        ]},
      ],

      /* ---- 寄り道 ---- */
      talk1: [
        S('normal', '早瀬先生ってね、自分から\n写真部の顧問になったんだって。'),
        S('think', 'なのに、展示の話をすると\nちょっとさびしそうな顔をするの。'),
        S('smile', '……気のせいかな。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        S('worry', 'もし、最後の文化祭の朝に\n自分が倒れちゃったら……'),
        S('sad', 'きっと、すごく悔しいと思う。\nみんなに、申しわけなくて。'),
        S('think', '……なんでもない。\n急病の人のこと、考えてた。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],
      plaque: [
        fx(() => { showPanel('plaque'); flags.tPlaque = true; }),
        S('normal', '部室の壁の、歴代部長のパネル。\nいちばん下が、わたし。'),
        S('surprise', '2016年の部長、「真島 透」。\nM……まじま！', 'bounce'),
        S('think', 'メニューの裏の「M」、\n十年前の写真部の部長かも。'),
        jump('hub'),
      ],
      albumV: [
        fx(() => showPanel('album')),
        S('think', '41、42、そして45。\n二日目の43と44が、ない。'),
        jump('hub'),
      ],

      /* ---- 謎1：メニュー表（500円でいちばん多く） ---- */
      menu: [when(f => f.seenMenu, 'menuAgain', 'menuFirst')],
      menuFirst: [
        fx(() => { showPanel('menu'); flags.seenMenu = true; }),
        S('normal', '3年2組の喫茶「ほしぞら」の\nメニュー表。二日目の分だって。'),
        S('think', '下のほうに、ペンで\n「きょうのナゾ」って書いてある。'),
        S('smile', '謎解き好きのクラスだったのかな。\n……解いてみよっか。'),
        jump('q1'),
      ],
      menuAgain: [fx(() => showPanel('menu')), S('think', 'ちょうど500円で、\nいちばんたくさん……。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: 'メニュー表の「きょうのナゾ」の答えは？',
          check: a => /^はやじまい(する|した)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n.includes('やまはいじ')) return ['think', '安い順に読んじゃったかも。\nメニューの、上からの順で。'];
            if (/^はやじ/.test(n)) return ['smile', 'いい感じ！\n最後の品まで読んでみて。'];
            if (has(n, 'へいてん', 'しまい')) return ['think', '意味は近いかも！ でも答えは\n品の頭の字で、五文字。'];
            if (has(n, 'はちみつ', 'まどれ', 'やきま', 'じんじゃ', 'いちごあ')) return ['smile', '品えらびは合ってそう！\nその品の、最初の字を見て。'];
            return null;
          },
          hints: [
            'たくさん頼むなら、\nなるべく安い品から選ぶよね。',
            '安い順に五つ足すと、ちょうど500円！\nその五つの、最初の字を読んでみて。',
            'メニューの上から順に、\nは・や・じ・ま・い……！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        solved('q1'),
        S('surprise', '「はやじまい」……早じまい？', 'bounce'),
        S('think', '二日目の喫茶、早く閉めたの？\n文化祭の、いちばん混む日に？'),
        N('メニュー表の裏に、小さな字。\n「つぎは、パンフレット。——M」'),
        S('think', 'M……？ だれかが、わざと\nこれを残したってこと？'),
        S('normal', 'パンフレットも、箱に入ってた。\n見てみよう。'),
        jump('hub'),
      ],

      /* ---- 謎2：パンフレットの地図（方位） ---- */
      map: [when(f => f.seenMap, 'mapAgain', 'mapFirst')],
      mapFirst: [
        fx(() => { showPanel('map'); flags.seenMap = true; }),
        S('normal', '灯坂祭のパンフレット。\n本館一階の地図に、付箋がある。'),
        S('think', '字が、メニューの裏と同じ。\nこれも「M」だ。'),
        S('think', '昇降口から、へやを進む……。\nどの部屋のことだろう。'),
        jump('q2'),
      ],
      mapAgain: [fx(() => showPanel('map')), S('think', '北へ三つ、東へ二つ……。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '付箋が指している部屋は？',
          check: a => /^ほうそうしつ(へ|に)?$/.test(kana(a)),
          near: a => {
            const n = kana(String(a).replace(/職員/g, 'しょくいん').replace(/相談/g, 'そうだん').replace(/理科/g, 'りか').replace(/購買/g, 'こうばい').replace(/生徒会/g, 'せいとかい'));
            if (has(n, 'ほうそう')) return ['smile', 'そう、そこ！\n部屋の名前で答えてみて。'];
            if (has(n, 'しょくいん')) return ['think', '北へ三つで職員室……でも、\nそこから東は、地図の外だね。'];
            if (has(n, 'そうだん')) return ['think', '出発の昇降口は数えずに、\n三つ、二つ、進んでみて。'];
            if (has(n, 'りか', 'こうばい')) return ['smile', '途中まで合ってる！\nもう一方の向きにも進んで。'];
            if (has(n, 'せいとかい')) return ['think', '進みすぎかも。\nとなりの部屋へ一つ、が一歩。'];
            return null;
          },
          hints: [
            '地図のすみの、方位の印を見て。\n北は、上じゃないみたい。',
            'この地図は、北が左。だから東は上。\n昇降口から、左へ三つ、上へ二つ。',
            '左へ三つで理科室、そこから上へ二つ。\n……「放送室」！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        solved('q2'),
        S('surprise', '放送室！'),
        S('think', 'メニューのナゾも、この付箋も、\nだれかが道案内してるみたい。'),
        S('smile', '行ってみよう。\n放送部の部屋、まだ開いてるはず。'),
        jump('hub'),
      ],

      /* ---- 謎3：放送原稿（縦書きの頭） ---- */
      hoso: [when(f => f.seenScript, 'hosoAgain', 'hosoFirst')],
      hosoFirst: [
        fx(() => { setScene(api, 'hoso'); Audio.play('mystery'); }),
        N('放送室。放送部の子たちは\nもう帰ったあとで、だれもいない。'),
        S('normal', '棚に、放送原稿のファイルが\n年ごとに並んでる。'),
        fx(() => { showPanel('script'); flags.seenScript = true; }),
        N('2016年、二日目の13時50分。\nその原稿に、Mの付箋があった。'),
        S('think', '「三年二組の劇は、急病で中止」……\n二日目、劇が中止になってたんだ。'),
        S('normal', '原稿のすみに、赤ペンのメモ。\n「頭だけ、ゆっくり読むこと」。'),
        jump('q3'),
      ],
      hosoAgain: [go('hoso'), fx(() => showPanel('script')), S('think', '頭だけ、ゆっくり読む……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '放送原稿にかくされた言葉は？',
          check: a => /^(ごご)?にじ(ちょうど)?に?こうてい(へ|に|で)?(あつまれ|あつまって|しゅうごう)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (has(n, 'いてうこにじに', 'いてうこ')) return ['think', '左から読んじゃったかも。\n縦書きは、右の行から。'];
            if (n === 'にじ') return ['smile', '「2時」……時間は合ってそう！\nどこに集まるのかも、つなげて。'];
            if (/^にじに/.test(n) && !n.includes('こうてい')) return ['smile', 'いい感じ！ 最後の行まで\n頭の字をつなげてみて。'];
            if (n.includes('こうてい')) return ['smile', '「校庭」は合ってる！\nいつ集まるのかも、つなげて。'];
            if (has(n, 'にぎやか')) return ['think', '一行めを読んだね。\n「頭だけ」って、どういうことだろ？'];
            return null;
          },
          hints: [
            '「頭だけ」読む……。各行の、\nいちばん上の字だけを見てみて。',
            '縦書きだから、右の行から順に。\n行のいちばん上の字をつなげると？',
            'に・じ・に・こ・う・て・い。\n……「2時に校庭」！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        solved('q3'),
        S('surprise', '「2時に、校庭」……！', 'bounce'),
        S('think', '劇が中止になった、その二時に、\n校庭でなにかがあったんだ。'),
        S('think', '放送で、こっそり呼びかけてる。\n喫茶の「早じまい」も、そのため？'),
        N('原稿の裏には、また付箋。\n「体育館の、舞台袖。——M」'),
        S('normal', '体育館……。\n劇をやるはずだった場所だね。'),
        jump('hub'),
      ],

      /* ---- 謎4：進行表と六枚の写真 ---- */
      gym: [when(f => f.seenPhotos, 'gymAgain', 'gymFirst')],
      gymFirst: [
        fx(() => { setScene(api, 'gym'); Audio.play('mystery'); }),
        N('体育館。ステージの上で、\n用務員の田所さんが幕を直していた。'),
        fx(() => showPanel('tado')),
        T('田所さん', 'おや、写真部さん。\n灯坂祭の準備かい。'),
        S('normal', '田所さん、2016年の灯坂祭、\n二日目って覚えてますか？'),
        T('田所さん', '二日目……さあねえ。\n年のせいか、思い出せなくて。'),
        N('田所さんは、なぜか\nにこにこしながら首をかしげた。'),
        T('田所さん', 'ああ、でも舞台袖の倉庫に、\n古い進行表がしまってあるよ。'),
        T('田所さん', '捨てないでくれって、\nだれかに頼まれた気がしてねえ。'),
        fx(() => { showPanel('timetable'); flags.seenTT = true; }),
        N('2016年、二日目のステージ進行表。\n手書きの、大きな板だった。'),
        S('think', '14時の「3年2組 劇」の上に、\n「中止」の紙がはってある。'),
        N('板の裏に、封筒がとめてあった。\n中には、六枚の写真。'),
        fx(() => { showPanel('photos'); flags.seenPhotos = true; }),
        S('normal', '二日目のステージの写真だ。\n裏に、一文字ずつ書いてある。'),
        S('think', 'でも、順番がばらばら。\nこのままじゃ、読めないね。'),
        jump('q4'),
      ],
      gymAgain: [go('gym'), fx(() => showPanel('photos')), S('think', '六枚の写真を、正しい順に……。'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '六枚の写真が伝えている言葉は？',
          check: a => /^(びょういんの)?ごかいの?まど(へ|から|を)?(みて)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n.includes('いまごどかの')) return ['think', 'それは、いま並んでる順だね。\nステージに出た順は……？'];
            if (n.includes('どまのいかご')) return ['think', '逆から読んでるかも。\n朝の演目から順に。'];
            if (/^ごかい/.test(n)) return ['smile', 'いい感じ！\n残りの写真も、時間の順に。'];
            if (/^ご/.test(n)) return ['smile', '最初は「ご」で合ってそう！\nつぎの演目は、なんだっけ。'];
            return null;
          },
          hints: [
            '写真の順番は、進行表でわかるかも。\nどの写真が、どの演目かな？',
            '吹奏楽、ダンス、バンド、漫才……\n進行表の順に、裏の字を読んでみて。',
            '吹奏楽から順に、ご・か・い……\nの・ま・ど。「5階の窓」？',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        solved('q4'),
        S('surprise', '「5階の窓」……？'),
        S('think', 'でも、うちの校舎は四階建て。\n五階なんて、ないよ。'),
        fx(() => showPanel('tado')),
        T('田所さん', '五階建てといえば、このへんじゃ\n川向こうの市民病院くらいだねえ。'),
        S('surprise', '病院……。'),
        S('think', '急病で、劇が中止。二時に校庭。\n病院の、五階の窓……。'),
        S('worry', 'だれかが、病院に運ばれて……\nその人のために、なにかしたんだ。'),
        T('田所さん', '……ああ、そうだ。\n用務員室にも、預かりものがある。'),
        T('田所さん', '十年前、写真部の男の子から。\n「二日目のことを聞きに来る子が\nいたら、渡して」ってね。'),
        fx(() => hidePanel()),
        S('smile', '行きます！', 'bounce'),
        jump('hub'),
      ],

      /* ---- 謎5：クラスTシャツ（クラス番号） ---- */
      shirt: [when(f => f.seenShirt, 'shirtAgain', 'shirtFirst')],
      shirtFirst: [
        fx(() => { setScene(api, 'hall'); Audio.play('mystery'); }),
        N('夕方の廊下を抜けて、用務員室へ。\n田所さんが、棚の奥から紙袋を出した。'),
        fx(() => { showPanel('shirtpic'); flags.seenShirt = true; }),
        N('中には、紺色のクラスTシャツ。\n胸には「3-2 ほしぞら」。'),
        S('normal', '背中に「ナツ」……。\nこのTシャツの、持ち主の名前かな。'),
        S('think', '寄せ書きがいっぱい。「はやくもどれ」\n「主役はナツだけ」……'),
        S('sad', '……ナツさんが、劇の主役。\nきっと、急病で運ばれた人だ。'),
        fx(() => showPanel('tag')),
        S('think', 'タグに、Mの字で\nクラスの番号が並んでる。'),
        S('normal', '出し物の名前……パンフレットの\n出し物一覧と合わせて読むんだ。'),
        jump('q5'),
      ],
      shirtAgain: [go('hall'), fx(() => showPanel('tag')), S('think', 'タグの番号と、出し物一覧……。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: 'Tシャツのタグが伝えている言葉は？',
          check: a => /^こんど(は|わ)みんなで(いっしょに)?(やろう)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (has(n, 'たであし')) return ['think', '学年のほうで数えちゃったかも。\n例の「3-2 → し」を見なおして。'];
            if (/^こんど/.test(n)) return ['smile', 'いい感じ！ 「今度は」……\nそのあとも、つづけて。'];
            if (/^こ/.test(n)) return ['smile', '1-2で「こ」、合ってる！\nつぎは2-3の、3文字め。'];
            return null;
          },
          hints: [
            'タグの例を見て。「3-2」は\n3年2組の「ほしぞら」で、\n答えは「し」。',
            '「し」は「ほしぞら」の2文字め。\n組の数だけ、名前を数えるんだ。',
            'たこやきの「こ」、おでんの「ん」……\nこ・ん・ど・は・み・ん・な・で！',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        solved('q5'),
        S('surprise', '「今度は、みんなで」……。'),
        S('sad', '最後の灯坂祭に出られなかった\nナツさんへの、みんなの言葉だ。'),
        N('Tシャツをたたもうとすると、\n中から、一枚のカードが落ちた。'),
        fx(() => { showPanel('card'); flags.gotCard = true; }),
        S('surprise', '「二日目の しまい場所」……！'),
        S('think', 'マスが五段。それぞれに、\nメニューやマイクの絵がある。'),
        S('think', 'これまでの五つの答えを、\nここに入れるんだ。きっと。'),
        fx(() => showPanel('tado')),
        T('田所さん', '……屋上の鍵、貸してあげよう。\nあの子も、そこで写真を撮ってたよ。'),
        S('surprise', 'え？'),
        T('田所さん', 'おっと。……年のせいかな。\nなんでもないよ。'),
        jump('hub'),
      ],

      /* ---- 謎6：屋上で、五つの答えを合わせる ---- */
      roof: [when(f => f.seenRoof, 'roofAgain', 'roofFirst')],
      roofFirst: [
        fx(() => { setScene(api, 'roof'); Audio.play('night'); flags.seenRoof = true; }),
        N('屋上。フェンスの向こうに、\n夕焼けの町が広がっていた。'),
        S('normal', '下は校庭。その先に川があって……'),
        S('surprise', 'あれ、市民病院だ。\nここから、まっすぐ見える。'),
        N('白い五階建て。\n五階の窓が、夕日を受けて光っている。'),
        S('think', 'あの窓からなら、\n校庭がまるごと見えるね。'),
        fx(() => showPanel('card')),
        S('normal', 'カードの、五段のマス。\n色のついた列を、上から読めば……。'),
        jump('q6'),
      ],
      roofAgain: [go('roof'), fx(() => showPanel('card')), S('think', '五つの答えを、マスに……。'), jump('q6')],
      q6: [
        { t: 'input', id: 'q6', prompt: '「二日目の しまい場所」は？',
          check: a => /^(しりょうの?(ば|は)こ|あるばむのはこ|はこ)のそこ$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'はこ' || n === 'はこの') return ['smile', '「はこ」……箱？\nつづきの三つも読んでみて。'];
            if (/^はこの/.test(n)) return ['think', 'おしい！ 色の列の、\n下のほうをもう一度たしかめて。'];
            if (n.includes('そこ') || /^は.{4}$/.test(n)) return ['think', 'マスの絵と答えの組み合わせを、\nもう一度たしかめて。'];
            return null;
          },
          hints: [
            'マスの絵は、答えを見つけた資料。\nメニュー、マイク、カメラ、\n地図、Tシャツ。',
            '五つの答えをマスに入れて、\n色のついた列を上から読むと……？',
            'は・こ・の・そ・こ。\n……「箱の底」！',
          ],
          wrong: WRONG, ok: 'q6ok' },
      ],
      q6ok: [
        solved('q6'),
        S('surprise', '「箱の底」……箱？'),
        S('surprise', '資料箱だ！\n部室の、あの箱！', 'bounce'),
        jump('boxOpen'),
      ],

      /* ---- 真相 ---- */
      boxOpen: [
        fx(() => { flags.night = true; setScene(api, 'club'); Audio.play('mystery'); }),
        N('部室にもどると、外はもう暗かった。\n資料箱の中身を、ぜんぶ出す。'),
        N('底の厚紙が、少しだけ浮いている。\nめくると、封筒が一通。'),
        fx(() => { showPanel('letter'); flags.readLetter = true; }),
        N('「ここまで来てくれた、だれかへ」'),
        fx(() => api.memory(true)),
        T('真島さんの手紙', '「二日目は、なかったことにした。\nでも、なくしてはいない」'),
        T('真島さんの手紙', '「あの日の朝、ナツは盲腸で運ばれた。\n劇の主役で、実行委員だった」'),
        T('真島さんの手紙', '「二時、学校じゅうが校庭に集まった。\n病院の窓から見えるように」'),
        T('真島さんの手紙', '「でもナツは手術がのびて、\nそれを見られなかった」'),
        T('真島さんの手紙', '「ナツは泣いて、二日目の話は\nもうしないで、と言った」'),
        T('真島さんの手紙', '「だから、みんなで忘れたことにした。\n先生たちも、田所さんも」'),
        T('真島さんの手紙', '「ナツは謎解きが好きだったから、\n道しるべも、ナゾにしておいた」'),
        T('真島さんの手紙', '「本物の二日目は、ナツの\n卒業アルバムの、箱の底にある」'),
        T('真島さんの手紙', '「どうか、ナツに伝えてほしい。\n——2016年 写真部 真島 透」'),
        fx(() => { api.memory(false); hidePanel(); }),
        S('sad', 'みんな、覚えてなかったんじゃない。\n覚えてないふりを、してたんだ。'),
        S('think', 'ナツさんの、アルバム……。\nナツ……。'),
        N('先生の名前を、思い出す。\n早瀬、千夏。'),
        S('surprise', '千夏の……ナツ！', 'bounce'),
        N('そのとき、部室の戸が開いた。'),
        fx(() => { showPanel('sensei'); Audio.play(null); }),
        T('早瀬先生', 'まだ残ってたの？\nもう下校時刻……'),
        N('先生は、机の上のクラスTシャツに\n気づいて、足を止めた。'),
        T('早瀬先生', '……そのTシャツ。どこで……'),
        S('worry', '先生。……先生が、ナツさん\nなんですね。'),
        N('先生は、長いあいだ黙っていた。\nそれから、小さくうなずいた。'),
        T('早瀬先生', '二日目の朝、教室で倒れて。\n気づいたら、病院のベッドだった。'),
        T('早瀬先生', 'わたしが主役で、実行委員だったのに。\n劇は中止。最後の文化祭を、こわした。'),
        T('早瀬先生', 'アルバムで二日目が消えてるのを見て、\nやっぱり、って思ったの。'),
        T('早瀬先生', 'みんな、あの日をなかったことに\nしたいくらい、いやだったんだって。'),
        S('sad', 'ちがいます、先生。'),
        S('normal', '先生のアルバム、\nいま、どこにありますか？'),
        T('早瀬先生', 'え……？ 展示に貸そうと思って、\n職員室の机に……'),
        jump('truth'),
      ],
      truth: [
        fx(() => hidePanel()),
        N('先生が持ってきた、アルバムの箱。\nその底の厚紙を、そっとめくる。'),
        N('二つ折りの、印刷されたページ。\nページ番号は、43と44。'),
        fx(() => { showPanel('hito'); Audio.play('ending'); }),
        N('「灯坂祭 二日目　14時02分\n屋上より」'),
        N('校庭いっぱいに、人が並んでいた。\n生徒も、先生も、お客さんも。'),
        S('think', '人の、文字……？\nでも、さかさま……'),
        S('surprise', 'そっか。病院の窓から読めるように、\n向こう向きに書いたんだ！'),
        fx(() => showPanel('hitoR')),
        N('写真を、さかさまにする。'),
        S('surprise', '「ナツ」……「まってる」……！', 'bounce'),
        fx(() => { flags.cried = true; showPanel('sensei'); }),
        N('先生の肩が、ふるえた。'),
        T('早瀬先生', '……こんなの、知らない。\nわたし、ぜんぜん……'),
        S('tearsmile', '先生が見られなかったから、\nみんな、とっておいたんです。'),
        S('tearsmile', '先生が、見たくなる日まで。'),
        T('早瀬先生', '卒業式の日、真島くんが言ったの。\n「アルバム、箱の底まで見ろよ」って。'),
        T('早瀬先生', '十年も、ここにあったのね。\nわたしの、すぐそばに。'),
        N('先生はページを胸に抱いて、\n声をあげて泣いた。'),
        N('なかったことにされた一日は、\n消えてなんか、いなかった。'),
        jump('epilogue'),
      ],
      epilogue: [
        fx(() => { hidePanel(); flags.night = false; flags.day = true; setScene(api, 'roof'); Audio.play('bright'); }),
        N('二週間後。第五十回 灯坂祭、二日目。'),
        N('昼の校内放送は、また\n「頭だけ」読む原稿だった。'),
        N('午後二時。わたしたちは、\n先生といっしょに屋上にいた。'),
        fx(() => { flags.cried = false; showPanel('sensei'); }),
        T('早瀬先生', 'ねえ、どうしても屋上って……\nなにがあるの？'),
        S('smile', 'いいから、いいから。\nほら、下を見てください。', 'bounce'),
        fx(() => showPanel('hito2')),
        N('校庭に、人の文字。\n今度は、こっち向きだった。'),
        N('十年前の三年二組のみんなと、\n今年の灯坂高校の生徒たち。'),
        S('smile', 'OB名簿で、真島さんを探したんです。\n「今度は、みんなで」って。'),
        N('人の文字は、こう読めた。\n「ナツ　まってた」'),
        T('早瀬先生', '……まってた、って。\nもう、みんな……ばか……。'),
        S('tearsmile', '十年、待ってたんですね。'),
        N('校庭から、手をふる人たち。\nいちばん前で、カメラを構える人。'),
        T('早瀬先生', '……二日目、やっと来られた。'),
        N('ツムギ先輩が、シャッターを切った。'),
        S('smile', '新人ちゃん。展示の2016年、\n二日目の場所、これで埋まるね。'),
        fx(() => hidePanel()),
        N('第五十回 灯坂祭の写真展。\n2016年の欄には、二枚の写真が並んだ。'),
        N('十年前の「まってる」と、\n今年の「まってた」。'),
        N('消えた文化祭の一日は、\n十年かけて、アルバムに帰ってきた。'),
        { t: 'clear' },
      ],
    };
  },
});
