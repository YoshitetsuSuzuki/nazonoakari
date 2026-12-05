/* 404号室の住人 — シナリオ */

/* ============ 小道具 ============ */
let rmSeed = 7;
const rmRnd = () => (rmSeed = (rmSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;
let rmU = 0;
const UID = () => 'rmg' + (++rmU); // パネル内のグラデーションIDの衝突よけ

/* あいうえお表（部屋番号の暗号）：階＝行、部屋の末尾＝段 */
const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や・ゆ・よ', 'らりるれろ', 'わ・・・を'];

/* ============ 背景（1600x900）：四階の廊下／一階ロビー／405号室／ベランダ ============ */
function makeBG() {
  rmSeed = 7;
  /* ---- 四階の外廊下（一点透視） ---- */
  const VX = 800, VY = 432, F = 1500;
  const P = (X, Y, Z) => `${(VX + X * F / Z).toFixed(1)},${(VY + Y * F / Z).toFixed(1)}`;
  const px = (X, Z) => VX + X * F / Z, py = (Y, Z) => VY + Y * F / Z;
  const Q = (pts, a) => `<polygon points="${pts.join(' ')}" ${a}/>`;
  const ZN = 1100, ZF = 31000, YC = -1050, YF = 1450, XL = -900, XR = 900;

  let city = '';
  for (let x = 820; x < 1640; x += 34 + rmRnd() * 40) {
    const h = 60 + rmRnd() * 200, w = 30 + rmRnd() * 50, top = 640 - h;
    city += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${rmRnd() > .5 ? '#121828' : '#0e1320'}"/>`;
    for (let wy = top + 10; wy < 630; wy += 16) for (let wx = x + 6; wx < x + w - 8; wx += 12) if (rmRnd() > .78) city += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="5" height="7" fill="#f3d58c" opacity="${(.35 + rmRnd() * .5).toFixed(2)}"/>`;
  }
  let stars = '';
  for (let i = 0; i < 60; i++) stars += `<circle cx="${(820 + rmRnd() * 780).toFixed(0)}" cy="${(rmRnd() * 420).toFixed(0)}" r="${(.8 + rmRnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.3 + rmRnd() * .6).toFixed(2)}"/>`;

  let floorLines = '';
  [-600, -300, 0, 300, 600].forEach(X => { floorLines += `<line x1="${px(X, ZN).toFixed(1)}" y1="${py(YF, ZN).toFixed(1)}" x2="${px(X, ZF).toFixed(1)}" y2="${py(YF, ZF).toFixed(1)}" stroke="#151820" stroke-width="2"/>`; });
  for (let z = 2000; z < ZF; z += 1000) floorLines += `<line x1="${px(XL, z).toFixed(1)}" y1="${py(YF, z).toFixed(1)}" x2="${px(XR, z).toFixed(1)}" y2="${py(YF, z).toFixed(1)}" stroke="#151820" stroke-width="${Math.max(.6, 3000 / z).toFixed(2)}"/>`;
  let ceilLines = '';
  for (let z = 2500; z < ZF; z += 1500) ceilLines += `<line x1="${px(XL, z).toFixed(1)}" y1="${py(YC, z).toFixed(1)}" x2="${px(XR, z).toFixed(1)}" y2="${py(YC, z).toFixed(1)}" stroke="#20242c" stroke-width="${Math.max(.6, 3000 / z).toFixed(2)}"/>`;

  // 天井の蛍光灯：[奥行き, 状態]
  const lights = [[4600, 'on'], [10600, 'on'], [16600, 'flk'], [22600, 'off'], [28600, 'dim']];
  let lightG = '';
  lights.forEach(([z, st]) => {
    const fix = Q([P(-140, YC, z - 380), P(140, YC, z - 380), P(140, YC, z + 380), P(-140, YC, z + 380)], `fill="${st === 'off' ? '#3a3e46' : '#f4f8ff'}"`);
    if (st === 'off') { lightG += fix; return; }
    const op = st === 'dim' ? .45 : 1;
    const y1 = py(YF, z - 1500), y2 = py(YF, z + 1700);
    const pool = `<ellipse cx="${VX}" cy="${((y1 + y2) / 2).toFixed(1)}" rx="${(1150 * F / z).toFixed(1)}" ry="${((y1 - y2) / 2).toFixed(1)}" fill="url(#rmPool)" opacity="${op}"/>`;
    const glow = `<ellipse cx="${VX}" cy="${py(YC, z).toFixed(1)}" rx="${(700 * F / z).toFixed(1)}" ry="${(260 * F / z).toFixed(1)}" fill="url(#rmGlow)" opacity="${op}"/>`;
    const wall = Q([P(XL, YC, z - 1600), P(XL, YC, z + 1900), P(XL, YF, z + 1900), P(XL, YF, z - 1600)], `fill="url(#rmWallLit)" opacity="${(op * .8).toFixed(2)}"`);
    lightG += `<g${st === 'flk' ? ' class="rm-flk"' : ''}>${wall}${pool}${glow}${fix}</g>`;
  });

  // 部屋のドア（左の壁）
  const rooms = [['401', 3000], ['402', 9000], ['403', 15000], ['405', 21000], ['406', 27000]];
  let doors = '';
  rooms.forEach(([no, z], i) => {
    const z2 = z + 950, zc = z + 475, dark = Math.min(.72, z / 34000);
    doors += Q([P(XL, -690, z - 70), P(XL, -690, z2 + 70), P(XL, YF, z2 + 70), P(XL, YF, z - 70)], 'fill="#23272f"');
    doors += Q([P(XL, -610, z), P(XL, -610, z2), P(XL, YF, z2), P(XL, YF, z)], 'fill="url(#rmDoor)"');
    doors += Q([P(XL, -470, z + 120), P(XL, -470, z2 - 120), P(XL, -300, z2 - 120), P(XL, -300, z + 120)], 'fill="#000" opacity=".12"');
    doors += Q([P(XL, -610, z), P(XL, -610, z2), P(XL, YF, z2), P(XL, YF, z)], `fill="#05070c" opacity="${dark.toFixed(2)}"`);
    const [kx, ky] = P(XL, 480, z2 - 140).split(',').map(Number);
    doors += `<ellipse cx="${kx}" cy="${ky}" rx="${(22 * F / z2).toFixed(1)}" ry="${(30 * F / z2).toFixed(1)}" fill="#a7adb5" opacity="${(1 - dark).toFixed(2)}"/>`;
    const [hx, hy] = P(XL, -120, zc).split(',').map(Number);
    doors += `<circle cx="${hx}" cy="${hy}" r="${(14 * F / zc).toFixed(1)}" fill="#0c0e12"/>`;
    // 表札（ドアの上）
    doors += Q([P(XL, -860, z + 250), P(XL, -860, z2 - 250), P(XL, -730, z2 - 250), P(XL, -730, z + 250)], `fill="#d9d2bf" opacity="${(1 - dark * .8).toFixed(2)}"`);
    const [tx, ty] = P(XL, -762, zc).split(',').map(Number);
    doors += `<text transform="translate(${tx} ${ty}) scale(.5 1)" text-anchor="middle" font-size="${(118 * F / zc).toFixed(1)}" font-weight="700" fill="#2a2a2a" opacity="${(1 - dark * .8).toFixed(2)}" ${FONT}>${no}</text>`;
    // メーターボックスの扉（ドアとドアのあいだ）
    if (i < rooms.length) doors += Q([P(XL, -300, z2 + 900), P(XL, -300, z2 + 1900), P(XL, 1200, z2 + 1900), P(XL, 1200, z2 + 900)], `fill="#2f343d" opacity="${(1 - dark).toFixed(2)}"`);
  });
  // 406の前の鉢植えと、402の前の傘立て
  const pot = (z, w) => { const [bx, by] = P(XL + 180, YF, z).split(',').map(Number), s = F / z; return `<path d="M${bx - 70 * s} ${by - 200 * s} L${bx + 70 * s} ${by - 200 * s} L${bx + 50 * s} ${by} L${bx - 50 * s} ${by}Z" fill="#5a3e2e"/>${w}<ellipse cx="${bx}" cy="${by - 260 * s}" rx="${110 * s}" ry="${90 * s}" fill="#1f3326"/><ellipse cx="${bx - 40 * s}" cy="${by - 330 * s}" rx="${60 * s}" ry="${70 * s}" fill="#24402d"/>`; };
  const potG = pot(28400, '');
  const [ux, uy] = P(XL + 160, YF, 10300).split(',').map(Number), us = F / 10300;
  const umb = `<rect x="${ux - 50 * us}" y="${uy - 420 * us}" width="${100 * us}" height="${420 * us}" fill="#3b3f47"/><line x1="${ux - 20 * us}" y1="${uy - 420 * us}" x2="${ux - 40 * us}" y2="${uy - 900 * us}" stroke="#7a2e35" stroke-width="${18 * us}"/><line x1="${ux + 20 * us}" y1="${uy - 420 * us}" x2="${ux + 30 * us}" y2="${uy - 820 * us}" stroke="#2f4f6f" stroke-width="${16 * us}"/>`;

  // 手すりの上端と奥の壁
  const rail = `<polyline points="${P(XR - 40, 300, ZN)} ${P(XR - 40, 300, ZF)}" stroke="#4a5262" stroke-width="5" fill="none"/>`;
  const [ex1, ey1] = P(XL, YC, ZF).split(',').map(Number), [ex2, ey2] = P(XR, YF, ZF).split(',').map(Number);
  const endWall = `<rect x="${ex1}" y="${ey1}" width="${ex2 - ex1}" height="${ey2 - ey1}" fill="#14171d"/>
    <rect x="${ex1 + 22}" y="${ey1 + 8}" width="${ex2 - ex1 - 44}" height="14" rx="2" fill="#2fbf6a"/><rect x="${ex1 + 24}" y="${ey1 + 10}" width="10" height="10" fill="#e8fff0"/>
    <circle cx="${(ex1 + ex2) / 2}" cy="${ey1 + 15}" r="34" fill="#2fbf6a" opacity=".16"/>
    <rect x="${ex1 + 30}" y="${ey1 + 40}" width="${ex2 - ex1 - 60}" height="44" fill="#1d2534"/><line x1="${(ex1 + ex2) / 2}" y1="${ey1 + 40}" x2="${(ex1 + ex2) / 2}" y2="${ey1 + 84}" stroke="#14171d" stroke-width="2"/>`;

  const hall = `<g id="rmHall">
    <rect width="1600" height="900" fill="url(#rmSky)"/>
    ${stars}
    <circle cx="1350" cy="160" r="120" fill="url(#rmMoonGlow)"/><circle cx="1350" cy="160" r="40" fill="#f1e8cf"/><circle cx="1362" cy="152" r="34" fill="#0b1020" opacity=".12"/>
    ${city}
    ${Q([P(XR, 300, ZN), P(XR, 300, ZF), P(XR, YF, ZF), P(XR, YF, ZN)], 'fill="url(#rmPara)"')}
    ${Q([P(XR, YC, ZN), P(XR, YC, ZF), P(XR, -700, ZF), P(XR, -700, ZN)], 'fill="#1b2029"')}
    ${[2600, 8600, 14600, 20600, 26600].map(z => Q([P(XR, -700, z), P(XR, -700, z + 500), P(XR, 300, z + 500), P(XR, 300, z)], 'fill="#232935"')).join('')}
    ${rail}
    ${Q([P(XL, YC, ZN), P(XR, YC, ZN), P(XR, YC, ZF), P(XL, YC, ZF)], 'fill="url(#rmCeil)"')}
    ${ceilLines}
    ${Q([P(XL, YF, ZN), P(XR, YF, ZN), P(XR, YF, ZF), P(XL, YF, ZF)], 'fill="url(#rmFloorH)"')}
    ${floorLines}
    ${Q([P(XL, YC, ZN), P(XL, YC, ZF), P(XL, YF, ZF), P(XL, YF, ZN)], 'fill="url(#rmWallL)"')}
    ${Q([P(XL, 1250, ZN), P(XL, 1250, ZF), P(XL, YF, ZF), P(XL, YF, ZN)], 'fill="#1c1f26"')}
    ${doors}${umb}${potG}
    ${endWall}
    ${lightG}
    <ellipse cx="${VX}" cy="${VY + 20}" rx="230" ry="160" fill="url(#rmDeep)"/>
    <rect width="1600" height="900" fill="url(#rmVig)"/>
  </g>`;

  /* ---- 一階ロビー ---- */
  let mbox = '';
  const mbX = 286, mbY = 214, cw = 70, ch = 38;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 5; c++) {
    const x = mbX + c * cw, y = mbY + r * ch, fl = 10 - r;
    mbox += `<rect x="${x + 2}" y="${y + 2}" width="${cw - 4}" height="${ch - 4}" rx="2" fill="url(#rmSteel)" stroke="#2b2e33" stroke-width="1.2"/>
      <rect x="${x + 8}" y="${y + 7}" width="26" height="9" rx="1" fill="#e8e3d4" opacity=".85"/><text x="${x + 21}" y="${y + 14.5}" text-anchor="middle" font-size="7" font-weight="700" fill="#333" ${FONT}>${fl}0${[1, 2, 3, 5, 6][c]}</text>
      <rect x="${x + 10}" y="${y + 22}" width="${cw - 20}" height="4" rx="2" fill="#1e2024"/><circle cx="${x + cw - 12}" cy="${y + 12}" r="3.4" fill="#8d939b"/>`;
  }
  // 4階の行（405 に封筒）
  const r4y = mbY + 6 * ch;
  mbox += `<rect x="${mbX + 3 * cw + 16}" y="${r4y + 14}" width="34" height="13" fill="#f6f1e2" transform="rotate(-6 ${mbX + 3 * cw + 33} ${r4y + 20})"/>`;
  mbox += `<path d="M${mbX + cw + 14} ${r4y + 24} l14 -12 l10 12Z M${mbX + cw + 30} ${r4y + 24} l12 -10 l12 10Z" fill="#e3a63c" opacity=".9"/>`;

  const lamps = Array.from({ length: 10 }, (_, i) => `<g id="rmL${i + 1}"><circle cx="${662 + i * 30}" cy="262" r="11" fill="#2a1d14"/><text x="${662 + i * 30}" y="266.5" text-anchor="middle" font-size="${i === 9 ? 10 : 13}" font-weight="700" fill="#5b4632" ${FONT}>${i + 1}</text></g>`).join('');

  const lobby = `<g id="rmLobby" style="display:none">
    <rect width="1600" height="900" fill="url(#rmLWall)"/>
    <rect width="1600" height="86" fill="#24252a"/><rect y="84" width="1600" height="6" fill="#16171b"/>
    <g class="rm-flk"><rect x="330" y="30" width="260" height="20" rx="6" fill="#f2f6ff"/><ellipse cx="460" cy="60" rx="300" ry="60" fill="url(#rmGlow)"/></g>
    <rect x="1050" y="30" width="260" height="20" rx="6" fill="#f2f6ff"/><ellipse cx="1180" cy="60" rx="300" ry="60" fill="url(#rmGlow)"/>
    <!-- 玄関のガラス扉 -->
    <rect x="0" y="150" width="250" height="560" fill="#191b20"/>
    <rect x="16" y="166" width="104" height="540" fill="url(#rmNightGlass)"/><rect x="130" y="166" width="104" height="540" fill="url(#rmNightGlass)"/>
    <path d="M40 180 L80 180 L30 690 L22 690Z M150 180 L180 180 L140 690 L134 690Z" fill="#fff" opacity=".05"/>
    <rect x="180" y="420" width="40" height="60" rx="4" fill="#2a2d33"/><rect x="186" y="428" width="28" height="18" fill="#4fd1a0" opacity=".7"/>
    <!-- 郵便受け -->
    <rect x="272" y="196" width="378" height="406" rx="4" fill="#1f2226"/>
    <text x="461" y="188" text-anchor="middle" font-size="16" fill="#b9b2a0" ${FONT} font-weight="700" letter-spacing="4">MAIL BOX</text>
    ${mbox}
    <rect x="272" y="602" width="378" height="16" fill="#2b2f35"/>
    <rect x="300" y="618" width="320" height="34" fill="#3a3530"/><path d="M310 618 l40 -10 l30 10Z M420 618 l26 -8 l44 8Z M540 618 l30 -9 l36 9Z" fill="#e9e1cc" opacity=".55"/>
    <!-- エレベーター -->
    <rect x="636" y="240" width="324" height="44" rx="6" fill="#141110"/>
    ${lamps}
    <path d="M948 252 l-7 10 l14 0Z" fill="#3a2a1e" id="rmUp"/><path d="M948 274 l-7 -10 l14 0Z" fill="#3a2a1e" id="rmDn" transform="translate(0 0)"/>
    <rect x="668" y="300" width="264" height="404" fill="#4a4d52"/>
    <rect x="686" y="316" width="228" height="388" fill="url(#rmElev)"/>
    <line x1="800" y1="316" x2="800" y2="704" stroke="#3b3e43" stroke-width="3"/>
    <path d="M700 330 L740 330 L712 690 L700 690Z M812 330 L840 330 L818 690 L812 690Z" fill="#fff" opacity=".1"/>
    <rect x="950" y="460" width="34" height="70" rx="5" fill="#3a3d42"/><circle cx="967" cy="482" r="8" fill="#c9ccd1"/><circle cx="967" cy="508" r="8" fill="#c9ccd1"/>
    <!-- 管理人室 -->
    <rect x="1018" y="270" width="330" height="310" fill="#2d2a27"/>
    <rect x="1034" y="302" width="298" height="200" fill="url(#rmOffice)"/>
    <rect x="1050" y="330" width="120" height="8" fill="#5b4632"/><rect x="1056" y="306" width="14" height="24" fill="#c0513f"/><rect x="1072" y="312" width="12" height="18" fill="#4f7aa0"/><rect x="1086" y="308" width="16" height="22" fill="#d9b55a"/><rect x="1104" y="314" width="10" height="16" fill="#6b8f5a"/>
    <rect x="1220" y="318" width="70" height="86" fill="#f1ead6"/><rect x="1220" y="318" width="70" height="16" fill="#c0513f"/><text x="1255" y="331" text-anchor="middle" font-size="11" fill="#fff" ${FONT} font-weight="700">12</text>
    ${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => `<rect x="${1224 + c * 9}" y="${340 + r * 12}" width="6" height="8" fill="#c9bfa6"/>`).join('')).join('')}
    <path d="M1150 420 l-30 -50 l60 0Z" fill="#e9b55a"/><rect x="1146" y="420" width="8" height="40" fill="#5b4632"/><ellipse cx="1150" cy="460" rx="70" ry="22" fill="#ffd98a" opacity=".22"/>
    <line x1="1183" y1="302" x2="1183" y2="502" stroke="#2d2a27" stroke-width="5"/>
    <path d="M1040 310 L1080 310 L1052 496 L1040 496Z M1190 310 L1220 310 L1196 496 L1190 496Z" fill="#fff" opacity=".08"/>
    <rect x="1018" y="502" width="330" height="22" fill="#5a4a3c"/><rect x="1018" y="502" width="330" height="4" fill="#7a6650"/>
    <path d="M1290 498 a10 8 0 0 1 20 0Z" fill="#d6b04a"/><rect x="1298" y="488" width="4" height="6" fill="#d6b04a"/>
    <rect x="1112" y="234" width="142" height="30" rx="4" fill="#e6dcc4"/><text x="1183" y="255" text-anchor="middle" font-size="18" fill="#3a2e24" ${MIN} font-weight="700" letter-spacing="6">管理人室</text>
    <!-- 掲示板 -->
    <rect x="1376" y="250" width="190" height="230" rx="4" fill="#6b4f37"/><rect x="1386" y="260" width="170" height="210" fill="#c4a578"/>
    <rect x="1396" y="272" width="70" height="90" fill="#f4efe2" transform="rotate(-3 1430 316)"/><rect x="1474" y="276" width="72" height="62" fill="#fffbe8"/><rect x="1406" y="374" width="80" height="80" fill="#eef3f6" transform="rotate(2 1446 414)"/><rect x="1494" y="350" width="54" height="74" fill="#f8e7e2"/>
    ${[[1430, 270], [1510, 274], [1446, 372], [1520, 348]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#c0392b"/>`).join('')}
    ${[290, 302, 314, 326, 338].map(y => `<rect x="1404" y="${y}" width="${44 + (y % 3) * 6}" height="3" fill="#b8b2a2" transform="rotate(-3 1430 316)"/>`).join('')}
    <!-- 床 -->
    <rect y="704" width="1600" height="196" fill="url(#rmLFloor)"/>
    ${[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(k => `<line x1="${800 + k * 130}" y1="704" x2="${800 + k * 260}" y2="900" stroke="#2a2a28" stroke-width="2"/>`).join('')}
    <line x1="0" y1="742" x2="1600" y2="742" stroke="#2a2a28" stroke-width="2"/><line x1="0" y1="800" x2="1600" y2="800" stroke="#2a2a28" stroke-width="2"/>
    <ellipse cx="800" cy="760" rx="160" ry="30" fill="#e8ecf2" opacity=".06"/>
    <ellipse cx="1180" cy="780" rx="320" ry="70" fill="#ffe6b0" opacity=".08"/>
    <rect width="1600" height="900" fill="url(#rmVig)"/>
  </g>`;

  /* ---- 405号室（夜） ---- */
  let roomCity = '';
  for (let x = 1100; x < 1450; x += 22 + rmRnd() * 26) { const h = 30 + rmRnd() * 90; roomCity += `<rect x="${x.toFixed(0)}" y="${(520 - h).toFixed(0)}" width="${(18 + rmRnd() * 20).toFixed(0)}" height="${h.toFixed(0)}" fill="#111726"/>`; if (rmRnd() > .4) roomCity += `<rect x="${(x + 6).toFixed(0)}" y="${(530 - h).toFixed(0)}" width="4" height="5" fill="#f3d58c" opacity=".7"/>`; }
  const room = `<g id="rmRoom" style="display:none">
    <rect width="1600" height="900" fill="url(#rmRWall)"/>
    <rect width="1600" height="60" fill="#161a26"/><rect y="58" width="1600" height="8" fill="#1f2433"/>
    <circle cx="820" cy="96" r="30" fill="#2c3242"/><rect x="816" y="60" width="8" height="10" fill="#1a1e2a"/>
    <!-- 左の壁（406側） -->
    <path d="M0 0 L250 66 L250 690 L0 900Z" fill="url(#rmSideWall)"/>
    <path d="M60 300 Q80 340 70 400 Q100 380 110 420" stroke="#1a1f2c" stroke-width="3" fill="none" opacity=".5"/>
    <!-- ベッド -->
    <path d="M0 650 L500 610 L540 690 L540 770 L0 850Z" fill="#232a3b"/>
    <path d="M0 622 L486 588 L534 676 L0 728Z" fill="#46526e"/>
    <path d="M20 618 Q120 600 236 592 Q252 612 246 640 Q130 650 36 660 Q14 640 20 618Z" fill="#9aa4bb"/>
    <path d="M44 622 Q130 608 222 600" stroke="#c4cbdb" stroke-width="3" fill="none" opacity=".6"/>
    <path d="M250 604 Q370 590 486 588 L534 676 Q400 664 262 694 Q240 650 250 604Z" fill="#3a4560"/>
    <path d="M300 620 Q400 606 490 606 M290 652 Q400 636 510 640" stroke="#2c3550" stroke-width="3" fill="none"/>
    <path d="M0 728 L534 676 L540 690 L0 744Z" fill="#1b2130"/>
    <!-- 押し入れ -->
    <rect x="600" y="132" width="420" height="530" fill="#3a3528"/>
    <rect x="612" y="144" width="396" height="120" fill="#262217"/>
    <g id="rmTenOpen" style="display:none"><rect x="618" y="150" width="384" height="108" fill="#07080a"/><rect x="760" y="198" width="96" height="52" rx="4" fill="#8a7a52"/><rect x="760" y="198" width="96" height="10" fill="#a8956a"/><ellipse cx="808" cy="230" rx="80" ry="30" fill="#ffe6a6" opacity=".12"/></g>
    <g id="rmPlank">
      ${[150, 186, 222].map((y, i) => `<rect x="616" y="${y}" width="388" height="32" fill="${['#6b5a3e', '#5e4f36', '#665538'][i]}" stroke="#2d2618" stroke-width="2"/>
        <path d="M640 ${y + 10} q80 -4 160 2 M820 ${y + 20} q90 4 170 -2" stroke="#4d412c" stroke-width="2" fill="none" opacity=".6"/>
        <circle cx="632" cy="${y + 16}" r="4" fill="#9aa0a8"/><circle cx="988" cy="${y + 16}" r="4" fill="#9aa0a8"/>`).join('')}
    </g>
    <rect x="612" y="276" width="198" height="374" fill="url(#rmFusuma)"/><rect x="810" y="276" width="198" height="374" fill="url(#rmFusuma)"/>
    <rect x="612" y="276" width="396" height="374" fill="none" stroke="#2a2519" stroke-width="6"/><line x1="810" y1="276" x2="810" y2="650" stroke="#2a2519" stroke-width="5"/>
    <ellipse cx="786" cy="470" rx="7" ry="14" fill="#1e1a12"/><ellipse cx="834" cy="470" rx="7" ry="14" fill="#1e1a12"/>
    <path d="M660 360 q30 -20 60 0 q30 20 60 0 M860 420 q30 -20 60 0 q30 20 60 0" stroke="#cfc4a4" stroke-width="2" fill="none" opacity=".35"/>
    <!-- 窓 -->
    <rect x="1080" y="140" width="400" height="470" fill="#1a1e2a"/>
    <rect x="1094" y="154" width="372" height="442" fill="url(#rmRSky)"/>
    <circle cx="1380" cy="240" r="90" fill="url(#rmMoonGlow)"/><circle cx="1380" cy="240" r="30" fill="#f1e8cf"/>
    ${roomCity}
    <rect x="1094" y="470" width="372" height="10" fill="#2f3646"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => `<rect x="${1100 + k * 31}" y="480" width="5" height="116" fill="#2f3646"/>`).join('')}
    <rect x="1276" y="154" width="8" height="442" fill="#1a1e2a"/>
    <path d="M1060 120 Q1100 360 1070 640 L1130 640 Q1150 360 1120 120Z" fill="#4b3f5e"/><path d="M1500 120 Q1460 360 1490 640 L1430 640 Q1410 360 1440 120Z" fill="#4b3f5e"/>
    <rect x="1040" y="112" width="480" height="12" rx="4" fill="#2a2433"/>
    <!-- 月明かり -->
    <path d="M1094 596 L1466 596 L1200 900 L600 900Z" fill="#cfdcff" opacity=".07"/>
    <!-- 床と段ボール -->
    <rect y="690" width="1600" height="210" fill="url(#rmWood)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(k => `<line x1="${k * 140}" y1="690" x2="${(k * 140 - 800) * 1.5 + 800}" y2="900" stroke="#1d1712" stroke-width="2"/>`).join('')}
    <path d="M1080 690 L1260 690 L1260 820 L1080 820Z" fill="#8a6a44"/><path d="M1080 690 L1260 690 L1240 670 L1100 670Z" fill="#a8845a"/><rect x="1120" y="730" width="70" height="26" fill="#efe6cf" opacity=".85"/><text x="1155" y="749" text-anchor="middle" font-size="15" fill="#3a2a1a" ${FONT} font-weight="700">ほん</text>
    <path d="M1290 720 L1440 720 L1440 830 L1290 830Z" fill="#7d6040"/><rect x="1320" y="756" width="80" height="24" fill="#efe6cf" opacity=".85"/><text x="1360" y="774" text-anchor="middle" font-size="14" fill="#3a2a1a" ${FONT} font-weight="700">しょっき</text>
    <rect x="1130" y="636" width="74" height="34" rx="6" fill="#1b1d22"/><text id="rmClock" x="1167" y="660" text-anchor="middle" font-size="20" fill="#7ff0c0" ${FONT} font-weight="700">21:58</text>
    <ellipse cx="1167" cy="652" rx="70" ry="28" fill="#7ff0c0" opacity=".08"/>
    <rect width="1600" height="900" fill="url(#rmVig)"/>
  </g>`;

  /* ---- ベランダ ---- */
  let bStars = '';
  for (let i = 0; i < 90; i++) bStars += `<circle cx="${(rmRnd() * 1600).toFixed(0)}" cy="${(rmRnd() * 460).toFixed(0)}" r="${(.8 + rmRnd() * 1.8).toFixed(1)}" fill="#fff" opacity="${(.3 + rmRnd() * .6).toFixed(2)}"/>`;
  let town = '';
  for (let x = 0; x < 1640; x += 26 + rmRnd() * 40) {
    const h = 40 + rmRnd() * 150, w = 24 + rmRnd() * 46, top = 600 - h;
    town += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${rmRnd() > .5 ? '#10162a' : '#0c1222'}"/>`;
    for (let wy = top + 8; wy < 592; wy += 14) for (let wx = x + 5; wx < x + w - 6; wx += 10) if (rmRnd() > .8) town += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="4" height="6" fill="#f3d58c" opacity="${(.3 + rmRnd() * .55).toFixed(2)}"/>`;
  }
  const balc = `<g id="rmBalc" style="display:none">
    <rect width="1600" height="900" fill="url(#rmBSky)"/>
    ${bStars}
    <circle cx="620" cy="190" r="170" fill="url(#rmMoonGlow)"/><circle cx="620" cy="190" r="62" fill="#f3ebd3"/>
    <circle cx="600" cy="176" r="10" fill="#d9cfb2" opacity=".6"/><circle cx="640" cy="210" r="14" fill="#d9cfb2" opacity=".5"/><circle cx="628" cy="160" r="6" fill="#d9cfb2" opacity=".5"/>
    <path d="M200 260 Q320 236 440 258 Q520 250 560 268 L200 276Z M940 140 Q1060 120 1160 140 Q1220 134 1260 150 L940 156Z" fill="#1d2747" opacity=".7"/>
    <rect x="1180" y="330" width="16" height="200" fill="#0c1222"/><ellipse cx="1188" cy="324" rx="50" ry="26" fill="#0c1222"/><circle cx="1188" cy="312" r="3" fill="#e8504a"/>
    ${town}
    <rect y="600" width="1600" height="40" fill="#0a0f1c"/>
    <!-- 天井（上の階のベランダの底） -->
    <path d="M0 0 L1600 0 L1600 70 L0 70Z" fill="#1a1d26"/><path d="M0 70 L1600 70 L1600 86 L0 86Z" fill="#242833"/>
    <!-- 手すり壁 -->
    <rect y="560" width="1600" height="12" fill="#5a6070"/><rect y="572" width="1600" height="8" fill="#3a3f4c"/>
    ${Array.from({ length: 40 }, (_, k) => `<rect x="${k * 42 + 10}" y="580" width="8" height="150" fill="#3e4452"/>`).join('')}
    <rect y="730" width="1600" height="170" fill="url(#rmBFloor)"/>
    <rect y="726" width="1600" height="8" fill="#4a505e"/>
    <!-- 左の仕切り板（403側） -->
    <path d="M0 90 L250 140 L250 720 L0 820Z" fill="#c9cdd4"/><path d="M0 90 L250 140 L250 720 L0 820Z" fill="#0a0f1c" opacity=".55"/>
    <path d="M14 100 L236 146 L236 712 L14 806Z" fill="none" stroke="#7a808c" stroke-width="5"/>
    <!-- 右の仕切り板（406側） -->
    <path d="M1600 60 L1330 128 L1330 724 L1600 840Z" fill="url(#rmPart)"/>
    <path d="M1586 72 L1344 134 L1344 716 L1586 826Z" fill="none" stroke="#8a909c" stroke-width="6"/>
    <path d="M1360 200 L1520 170 L1520 232 L1360 254Z" fill="#e8d84a"/><path d="M1370 214 L1510 188 M1370 226 L1500 202 M1370 238 L1470 220" stroke="#3a3420" stroke-width="3"/>
    <path d="M1360 640 l60 -10 l0 40 l-60 8Z" fill="none" stroke="#5a5f6a" stroke-width="2" opacity=".8"/>
    <!-- 室外機と鉢 -->
    <rect x="300" y="610" width="220" height="140" rx="6" fill="#bfc3c9"/><rect x="300" y="610" width="220" height="140" rx="6" fill="#0a0f1c" opacity=".45"/>
    <circle cx="380" cy="680" r="50" fill="#5d636e"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${380 + Math.cos(i) * 46}" y1="${680 + Math.sin(i) * 46}" x2="${380 - Math.cos(i) * 46}" y2="${680 - Math.sin(i) * 46}" stroke="#454b55" stroke-width="3"/>`).join('')}
    <rect x="460" y="630" width="44" height="100" fill="#7a7f88" opacity=".6"/>
    <path d="M1180 760 L1260 760 L1250 830 L1190 830Z" fill="#6a4a36"/><path d="M1220 760 Q1190 700 1200 660 M1220 760 Q1250 690 1240 650 M1220 760 Q1220 700 1222 640" stroke="#2f4a33" stroke-width="7" fill="none"/>
    <rect width="1600" height="900" fill="url(#rmVig)"/>
  </g>`;

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="rmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081a"/><stop offset=".7" stop-color="#141d3a"/><stop offset="1" stop-color="#262c48"/></linearGradient>
    <radialGradient id="rmMoonGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6eccd" stop-opacity=".55"/><stop offset="1" stop-color="#f6eccd" stop-opacity="0"/></radialGradient>
    <linearGradient id="rmCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e36"/><stop offset="1" stop-color="#14161b"/></linearGradient>
    <linearGradient id="rmFloorH" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3b3f47"/><stop offset="1" stop-color="#16181d"/></linearGradient>
    <linearGradient id="rmWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4d5260"/><stop offset=".6" stop-color="#2a2e38"/><stop offset="1" stop-color="#15171d"/></linearGradient>
    <linearGradient id="rmPara" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#3a4150"/><stop offset="1" stop-color="#161a22"/></linearGradient>
    <linearGradient id="rmWallLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f0ff" stop-opacity=".22"/><stop offset=".6" stop-color="#e9f0ff" stop-opacity=".08"/><stop offset="1" stop-color="#e9f0ff" stop-opacity="0"/></linearGradient>
    <radialGradient id="rmPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8f0ff" stop-opacity=".16"/><stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="rmGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4f8ff" stop-opacity=".5"/><stop offset="1" stop-color="#f4f8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="rmDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6878"/><stop offset="1" stop-color="#3a4552"/></linearGradient>
    <radialGradient id="rmDeep" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#020306" stop-opacity=".85"/><stop offset="1" stop-color="#020306" stop-opacity="0"/></radialGradient>
    <radialGradient id="rmVig" cx=".5" cy=".46" r=".78"><stop offset=".55" stop-color="#03040a" stop-opacity="0"/><stop offset="1" stop-color="#03040a" stop-opacity=".78"/></radialGradient>
    <linearGradient id="rmLWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3d3c"/><stop offset="1" stop-color="#4b4a45"/></linearGradient>
    <linearGradient id="rmLFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f2f2c"/><stop offset="1" stop-color="#46443f"/></linearGradient>
    <linearGradient id="rmSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa0a8"/><stop offset=".5" stop-color="#7c828a"/><stop offset="1" stop-color="#5d636b"/></linearGradient>
    <linearGradient id="rmElev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9299"/><stop offset=".5" stop-color="#b8bcc2"/><stop offset="1" stop-color="#7b8087"/></linearGradient>
    <linearGradient id="rmNightGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1024"/><stop offset="1" stop-color="#1c2236"/></linearGradient>
    <linearGradient id="rmOffice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5a40"/><stop offset="1" stop-color="#8a7350"/></linearGradient>
    <linearGradient id="rmRWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a3c"/><stop offset="1" stop-color="#303850"/></linearGradient>
    <linearGradient id="rmSideWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1f2e"/><stop offset="1" stop-color="#28304a"/></linearGradient>
    <linearGradient id="rmFusuma" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f8670"/><stop offset="1" stop-color="#6b6450"/></linearGradient>
    <linearGradient id="rmRSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="1" stop-color="#26305a"/></linearGradient>
    <linearGradient id="rmWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c241c"/><stop offset="1" stop-color="#4a3a2a"/></linearGradient>
    <linearGradient id="rmBSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1e"/><stop offset=".6" stop-color="#16214a"/><stop offset="1" stop-color="#2a3260"/></linearGradient>
    <linearGradient id="rmBFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4b"/><stop offset="1" stop-color="#5a606c"/></linearGradient>
    <linearGradient id="rmPart" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d9dde3"/><stop offset="1" stop-color="#9ea4ae"/></linearGradient>
  </defs>
  ${hall}${lobby}${room}${balc}
  <rect id="rmDayTint" width="1600" height="900" fill="#ffe9c4" opacity="0" style="mix-blend-mode:soft-light;pointer-events:none"/>
</svg>`;
}

/* ============ 立ち絵：管理人のサヤ（作業ジャケットを重ねる） ============ */
const JACKET = `<g id="rm-jk">
  <path d="M70 520 L84 304 Q90 272 124 263 Q132 288 140 302 L142 520Z" fill="#2e3a55" stroke="#1b2336" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M230 520 L216 304 Q210 272 176 263 Q168 288 160 302 L158 520Z" fill="#283350" stroke="#1b2336" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M124 263 L112 300 L134 312 L140 302 Q132 288 124 263Z M176 263 L188 300 L166 312 L160 302 Q168 288 176 263Z" fill="#3a4868" stroke="#1b2336" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M140 304 L142 520 M160 304 L158 520" stroke="#c9ccd4" stroke-width="2" stroke-dasharray="3 2" opacity=".7"/>
  <path d="M98 312 Q106 400 102 520 M202 312 Q194 400 198 520" stroke="#1b2336" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M100 430 L132 432 L132 470 L100 468Z M168 432 L200 430 L200 468 L168 470Z" fill="#253049" stroke="#1b2336" stroke-width="1.4"/>
  <path d="M74 334 L104 338 L102 366 L72 362Z" fill="#e8c34a" stroke="#8a6e1e" stroke-width="1.4"/>
  <text x="88" y="355" text-anchor="middle" font-size="11" font-weight="700" fill="#3a2c10" transform="rotate(4 88 352)" font-family="'Zen Maru Gothic',sans-serif">管理</text>
  <g transform="translate(108 346) rotate(-3)"><rect width="30" height="17" rx="2.5" fill="#fff" stroke="#9aa3b4"/><rect width="30" height="5" rx="2" fill="#5a7aa8"/>
    <text x="15" y="14.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#2b2b2b" font-family="'Zen Maru Gothic',sans-serif">霧島</text></g>
  <g transform="translate(186 470)"><path d="M0 -14 L0 -2" stroke="#9aa0a8" stroke-width="2"/><circle cx="0" cy="4" r="7" fill="none" stroke="#c9ccd1" stroke-width="2.4"/>
    <path d="M-3 9 L-8 26 L-4 26 L-3 22 L-6 22" stroke="#d6b04a" stroke-width="2.6" fill="none"/><path d="M3 9 L7 24 L10 24" stroke="#b9bec6" stroke-width="2.6" fill="none"/><rect x="-2" y="10" width="5" height="14" rx="2" fill="#c0392b" transform="rotate(8)"/></g>
</g>`;
const CHARA_OPT = { name: 'サヤ', hair: 'bob', hairColor: '#2b2430', outfit: 'hoodie', outfitColor: '#c9a54e', accent: '#e8c34a', accessory: 'clip', eyeColor: '#4a3a46' };
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT).replace('<ellipse cx="150" cy="168"', JACKET + '<ellipse cx="150" cy="168"');

/* ============ 人物：406の柊さん ============ */
function oldman(o = {}) {
  const sil = !!o.sil, hat = o.hat !== false;
  if (sil) return `<g fill="#05060a">
    <path d="M40 240 Q46 156 80 140 L120 140 Q154 156 160 240Z"/><rect x="88" y="118" width="24" height="28"/>
    <ellipse cx="100" cy="96" rx="30" ry="36"/><ellipse cx="100" cy="66" rx="50" ry="9"/><path d="M70 66 Q70 32 100 30 Q130 32 130 66Z"/></g>`;
  return `<g>
    <path d="M30 240 Q36 152 76 138 L124 138 Q164 152 170 240Z" fill="#5e4c3c"/>
    <path d="M30 240 Q36 152 76 138 L100 200 L100 240Z" fill="#6c5846"/>
    ${[50, 62, 74, 126, 138, 150].map(x => `<path d="M${x} 160 L${x - 4} 240" stroke="#4e3e30" stroke-width="1.5" opacity=".6"/>`).join('')}
    <path d="M78 138 L100 196 L122 138 Q100 146 78 138Z" fill="#ece7dc"/><path d="M92 150 L100 196 L108 150Z" fill="#7a5a48"/>
    <path d="M76 138 L92 176 L100 150 Z M124 138 L108 176 L100 150Z" fill="#4e3e30"/>
    <circle cx="100" cy="212" r="3" fill="#3a2e24"/><circle cx="100" cy="228" r="3" fill="#3a2e24"/>
    <rect x="88" y="118" width="24" height="26" fill="#dcb592"/>
    <path d="M66 86 Q64 136 100 138 Q136 136 134 86 Q134 50 100 48 Q66 50 66 86Z" fill="#e8c7a6"/>
    <ellipse cx="66" cy="96" rx="6" ry="10" fill="#dcb592"/><ellipse cx="134" cy="96" rx="6" ry="10" fill="#dcb592"/>
    <path d="M66 84 Q64 102 70 112 L72 92Z M134 84 Q136 102 130 112 L128 92Z" fill="#ece9e2"/>
    <path d="M78 84 Q86 78 94 84 M106 84 Q114 78 122 84" stroke="#e9e5dc" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="none" stroke="#3a3330" stroke-width="2"><circle cx="86" cy="96" r="10"/><circle cx="114" cy="96" r="10"/><path d="M96 96 L104 96"/></g>
    ${o.wet ? `<path d="M80 97 Q86 101 92 97 M108 97 Q114 101 120 97" stroke="#3b2f2a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M90 104 q2 8 0 12" stroke="#9fd0ff" stroke-width="2" fill="none"/>`
      : `<path d="M81 96 Q86 99 91 96 M109 96 Q114 99 119 96" stroke="#3b2f2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
    <path d="M100 100 Q96 112 101 114" stroke="#b58d6c" stroke-width="1.6" fill="none"/>
    <path d="M90 124 Q100 ${o.smile ? 130 : 126} 110 124" stroke="#8d5e4a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M76 112 Q80 118 78 124 M124 112 Q120 118 122 124 M88 72 Q100 68 112 72" stroke="#c9a283" stroke-width="1.2" fill="none"/>
    ${hat ? `<ellipse cx="100" cy="62" rx="54" ry="10" fill="#3d3b3a"/><path d="M68 62 Q66 26 100 24 Q134 26 132 62Z" fill="#4a4846"/><path d="M70 54 Q100 60 130 54 L131 62 Q100 68 69 62Z" fill="#2a2928"/><path d="M84 30 Q100 38 116 30" stroke="#3a3836" stroke-width="2" fill="none"/>`
      : `<path d="M66 82 Q62 46 100 44 Q138 46 134 82 Q120 62 100 62 Q80 62 66 82Z" fill="#ece9e2"/>`}
    ${o.letter ? `<g transform="translate(120 196) rotate(-12)"><rect width="56" height="34" rx="2" fill="#f6f1e2" stroke="#c9bf9f"/><text x="28" y="22" text-anchor="middle" font-size="9" fill="#2a2a2a" ${MIN} font-weight="700">404号室</text></g><ellipse cx="128" cy="222" rx="12" ry="9" fill="#e8c7a6"/>` : ''}
  </g>`;
}

/* ============ パネル ============ */
const KNOCK1 = [2, 4, 5, 2];
const POEM = ['かべのむこうに', 'ほしぞらひろがる', 'きみもおんなじ', 'まだおきてるかい'];
const KNOCK2 = [[6, 1], [9, 3], [2, 5], [1, 5], [8, 1], [3, 3], [7, 2]];
const dots = n => '●'.repeat(n);

const PANELS = {
  envelope: () => `<div class="rm-env"><svg viewBox="0 0 300 170" width="100%" style="display:block">
      <rect x="6" y="6" width="288" height="158" rx="4" fill="#f4eedc" stroke="#cbbf9c"/>
      <path d="M6 6 L150 92 L294 6" fill="none" stroke="#ddd2b2" stroke-width="2"/>
      <rect x="236" y="18" width="44" height="52" fill="none" stroke="#d6caa8" stroke-dasharray="4 3"/><text x="258" y="49" text-anchor="middle" font-size="9" fill="#c4b892" ${FONT}>切手なし</text>
      <text x="150" y="122" text-anchor="middle" font-size="30" fill="#25221e" ${MIN} font-weight="700" letter-spacing="3">404号室 さま</text>
      <path d="M70 136 L230 136" stroke="#d6caa8"/>
    </svg></div><div class="cap">毎朝、405号室の郵便受けに入っている封筒</div>`,
  mailbox: () => {
    let s = '';
    const x0 = 44, y0 = 30, w = 56, h = 26;
    for (let r = 0; r < 10; r++) {
      const fl = 10 - r, y = y0 + r * h, is4 = fl === 4;
      s += `<text x="${x0 - 8}" y="${y + 17}" text-anchor="end" font-size="10" font-weight="700" fill="${is4 ? '#ffd98a' : '#9aa0a8'}" ${FONT}>${fl}F</text>`;
      [1, 2, 3, 5, 6].forEach((n, c) => {
        const x = x0 + c * w, no = `${fl}0${n}`;
        s += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="2" fill="${is4 ? '#8b9098' : '#6f747c'}" stroke="#2b2e33"/>
          <rect x="${x + 6}" y="${y + 5}" width="${no.length > 3 ? 27 : 22}" height="10" rx="1" fill="#efe9da"/><text x="${x + 6 + (no.length > 3 ? 13.5 : 11)}" y="${y + 13}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#2a2a2a" ${FONT}>${no}</text>
          <rect x="${x + 8}" y="${y + 17}" width="${w - 16}" height="3" rx="1.5" fill="#25272b"/>`;
        if (is4 && (n === 1 || n === 3)) s += `<path d="M${x + 4} ${y + 20} L${x + w - 6} ${y + 6}" stroke="#e8c34a" stroke-width="5" opacity=".85"/><text x="${x + w / 2 + 6}" y="${y + 15}" text-anchor="middle" font-size="6.5" font-weight="700" fill="#3a2c10" transform="rotate(-14 ${x + w / 2} ${y + 13})" ${FONT}>空室</text>`;
        if (is4 && n === 2) s += `<path d="M${x + 30} ${y + 18} l6 -12 l6 12Z M${x + 38} ${y + 18} l7 -10 l6 10Z" fill="#e3a63c"/><path d="M${x + 34} ${y + 18} l8 -7 l5 7Z" fill="#7fb3d9"/>`;
        if (is4 && n === 5) s += `<rect x="${x + 30}" y="${y + 6}" width="20" height="12" fill="#fbf7ea" stroke="#c9bf9f" transform="rotate(-10 ${x + 40} ${y + 12})"/>`;
        if (is4 && n === 6) s += `<text x="${x + 41}" y="${y + 12.5}" text-anchor="middle" font-size="5.6" font-weight="700" fill="#efe9da" ${FONT}>ヒイラギ</text>`;
      });
    }
    return `<div class="pp rm-mb"><svg viewBox="0 0 340 300" width="100%" style="display:block">
      <rect x="0" y="0" width="340" height="300" rx="8" fill="#26292e"/>
      <text x="170" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#cfc8b4" letter-spacing="3" ${FONT}>コーポ月見坂　郵便受け</text>
      <rect x="${x0 - 2 + 0}" y="${y0 + 6 * 26}" width="${5 * 56 + 4}" height="26" fill="none" stroke="#ffd98a" stroke-width="1.6" rx="3"/>
      ${s}
    </svg></div><div class="cap">一階の郵便受け。十階建てで、どの階も「4」が抜けている</div>`;
  },
  card1: () => `<div class="rm-card"><div class="rm-cardin">
      <div class="k1"><b>101</b>は　<span>あ</span></div>
      <div class="rm-rule"></div>
      <div class="k2">202　205　104　401</div>
    </div></div><div class="cap">一通めのカード（数字のカード）</div>`,
  poem: () => `<div class="rm-poem"><div class="pt">四月の夜に</div>
      ${POEM.map(l => `<div class="gl">${[...l].map(c => `<i>${c}</i>`).join('')}</div>`).join('')}
    </div><div class="cap">二通めの便せん（詩の便せん）</div>`,
  knock1: () => `<div class="rm-memo"><div class="mh">22:00　ノック（406側の壁）</div>
      ${KNOCK1.map((n, i) => `<div class="kr"><span class="kn">${i + 1}</span><span class="kd">${dots(n)}</span></div>`).join('')}
      <div class="mf">四回に分かれていた。毎晩、同じ回数。</div></div><div class="cap">サヤさんのメモ（●＝ノック1回）</div>`,
  knock2: () => `<div class="rm-memo"><div class="mh">2:55　ノック（二つずつ組）</div>
      ${KNOCK2.map(([a, b], i) => `${i === 3 ? '<div class="kgap">……長い間……</div>' : ''}<div class="kr"><span class="kd">${dots(a)}</span><span class="kp">・</span><span class="kd">${dots(b)}</span></div>`).join('')}
      </div><div class="cap">サヤさんのメモ（●＝ノック1回。「・」は短い間）</div>`,
  partition: () => { const g = UID(); return `<div class="pp rm-part"><svg viewBox="0 0 300 220" width="100%" style="display:block">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e5ea"/><stop offset="1" stop-color="#b9bec7"/></linearGradient></defs>
      <rect width="300" height="220" fill="#101626"/>
      <rect x="20" y="10" width="260" height="210" fill="url(#${g})" stroke="#7a808c" stroke-width="6"/>
      <rect x="40" y="26" width="220" height="40" fill="#e8d84a"/>
      <text x="150" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#2a2614" ${FONT}>非常の際は、ここを破って</text>
      <text x="150" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#2a2614" ${FONT}>隣戸へ避難できます</text>
      <g stroke="#6d6a62" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9">
        <path d="M150 104 L150 190"/><path d="M104 136 Q150 84 196 136"/><path d="M104 136 Q116 128 127 136 Q138 128 150 136 Q162 128 173 136 Q184 128 196 136"/>
        <path d="M150 190 q0 8 -8 8"/>
      </g>
      <g stroke="#6d6a62" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M128 154 Q118 150 118 158 Q118 164 126 166 Q134 168 132 175 Q130 182 120 178" transform="translate(-6 0)"/>
        <path d="M168 150 L168 182 M184 150 L184 182 M168 166 L184 166"/></g>
      <text x="150" y="212" text-anchor="middle" font-size="12" fill="#5d5a52" font-weight="700" ${FONT}>49.6</text>
      ${[[60, 120], [230, 110], [70, 190], [240, 196], [210, 150]].map(([x, y]) => `<path d="M${x} ${y} l14 4 M${x + 4} ${y + 8} l10 -3" stroke="#8a8a84" stroke-width="1" opacity=".6"/>`).join('')}
    </svg></div><div class="cap">405と406のあいだの、仕切り板のすみ</div>`; },
  diary: () => `<div class="rm-nb">
      <div class="nbh">管理人日誌　昭和49年　（霧島 源一）</div>
      <p><b>4/1</b> 晴。四階に山田さんご夫婦が入居。エレベーターを降りてすぐの部屋。</p>
      <p><b>4/3</b> 雨。四階の真ん中の部屋の学生さん（木村くん）、また家賃が遅れる。</p>
      <p><b>4/5</b> 晴。看護婦の佐伯さんの部屋の前の電球を替える。山田さんのおとなり。</p>
      <p><b>4/7</b> 晴。看護学校の娘さんが入居。405の正吾くんのおとなりだ。</p>
      <p><b>4/9</b> くもり。佐伯さんと野々宮さんは同じ病院。佐伯さんいわく、野々宮さんは看護学校の一年生、まじめな子だそうだ。</p>
    </div><div class="cap">昭和49年の四階は、401から405の五部屋</div>`,
  diary2: () => `<div class="rm-nb">
      <div class="nbh">管理人日誌　昭和49年</div>
      <p><b>6/4</b> 毎晩十時ごろ、四階で壁をたたく音がすると、三階の人から苦情。</p>
      <p>どうも、405の正吾くんと404の野々宮さんの合図らしい。手紙も、こっそり郵便受けに入れあっている。若いねえ。</p>
      <p><b>6/5</b> 屋上で、ふたりが並んで月を見ていた。見なかったことにする。</p>
    </div><div class="cap">同じ日誌の、六月のページ</div>`,
  plans: () => {
    const room = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c || '#f7f3e6'}" stroke="#5a5446" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#3a3428" ${FONT}>${t}</text>`;
    const north = (x, y, up) => `<g transform="translate(${x} ${y}) rotate(${up ? 0 : 180})"><circle r="11" fill="none" stroke="#7a3a2a" stroke-width="1.4"/><path d="M0 -10 L5 6 L0 2 L-5 6Z" fill="#7a3a2a"/></g><text x="${x}" y="${y + (up ? -15 : 24)}" text-anchor="middle" font-size="10" font-weight="700" fill="#7a3a2a" ${FONT}>N</text>`;
    const oldRooms = ['405', '404', '403', '402', '401'].map((t, i) => room(16 + i * 52, 46, 52, 54, t)).join('');
    const newRooms = ['401', '402', '403', '405', '406'].map((t, i) => room(70 + i * 52, 196, 52, 54, t)).join('');
    return `<div class="pp rm-plan"><svg viewBox="0 0 340 300" width="100%" style="display:block">
      <rect width="340" height="300" fill="#efe8d4"/>
      ${[...Array(18)].map((_, i) => `<line x1="${i * 20}" y1="0" x2="${i * 20}" y2="300" stroke="#b9c8d6" stroke-width=".5" opacity=".5"/>`).join('')}
      <text x="12" y="16" font-size="11" font-weight="700" fill="#3a3428" ${MIN}>昭和47年 竣工図（四階）</text>
      <rect x="16" y="28" width="260" height="18" fill="#dfe6ea" stroke="#5a5446" stroke-width="1"/><text x="146" y="41" text-anchor="middle" font-size="9.5" fill="#5a5446" ${FONT}>ベランダ</text>
      ${oldRooms}
      <rect x="16" y="100" width="260" height="18" fill="#e9e2cc" stroke="#5a5446" stroke-width="1"/><text x="146" y="113" text-anchor="middle" font-size="9.5" fill="#5a5446" ${FONT}>廊下</text>
      <rect x="276" y="46" width="44" height="72" fill="#d5d0c0" stroke="#5a5446" stroke-width="1.4"/><text x="298" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3428" ${FONT}>階段</text><text x="298" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3428" ${FONT}>EV</text>
      ${north(304, 18, false)}
      <line x1="10" y1="142" x2="330" y2="142" stroke="#a89f86" stroke-dasharray="4 3"/>
      <text x="12" y="164" font-size="11" font-weight="700" fill="#3a3428" ${MIN}>昭和60年 改装後（四階）</text>
      <rect x="70" y="178" width="260" height="18" fill="#e9e2cc" stroke="#5a5446" stroke-width="1"/><text x="200" y="191" text-anchor="middle" font-size="9.5" fill="#5a5446" ${FONT}>廊下</text>
      ${newRooms}
      <rect x="70" y="250" width="260" height="18" fill="#dfe6ea" stroke="#5a5446" stroke-width="1"/><text x="200" y="263" text-anchor="middle" font-size="9.5" fill="#5a5446" ${FONT}>ベランダ</text>
      <rect x="26" y="178" width="44" height="72" fill="#d5d0c0" stroke="#5a5446" stroke-width="1.4"/><text x="48" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3428" ${FONT}>階段</text><text x="48" y="228" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3428" ${FONT}>EV</text>
      ${north(30, 284, true)}
    </svg></div><div class="cap">改装の書類にはさまっていた、四階の図面（上：むかし／下：今）</div>`;
  },
  elelog: () => `<div class="rm-log">
      <div class="lh">エレベーター 運行記録<br><small>ゆうべ 23:00 〜 けさ 6:00</small></div>
      <div class="lr th"><span>時刻</span><span>乗った</span><span></span><span>降りた</span></div>
      ${[['23:41', 1, 8], ['00:52', 6, 1], ['01:04', 1, 6], ['01:47', 9, 3], ['02:15', 3, 9], ['02:48', 4, 1], ['02:53', 1, 4], ['04:52', 10, 1], ['05:20', 1, 10]]
        .map(([t, a, b]) => `<div class="lr"><span>${t}</span><span>${a}F</span><span>→</span><span>${b}F</span></div>`).join('')}
      <div class="lsep"></div>
      <div class="lh2">玄関（自動ドア）の記録</div>
      <div class="lr2"><span>01:30〜04:30</span><span>開閉なし</span></div>
      <div class="lr2"><span>04:31</span><span>開（新聞配達）</span></div>
    </div><div class="cap">保守会社の記録（管理人のタブレットで見られる）</div>`,
  figure: () => { const g = UID(); return `<div class="pp rm-fig"><svg viewBox="0 0 320 200" width="100%" style="display:block">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6dc" stop-opacity="0"/><stop offset=".5" stop-color="#fff6dc" stop-opacity=".55"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></linearGradient></defs>
      <rect width="320" height="200" fill="#0b0c10"/>
      <rect x="196" y="40" width="96" height="140" fill="#2a2b2f"/><rect x="206" y="50" width="76" height="130" fill="#e9e1c6" opacity=".85"/>
      <path d="M206 180 L282 180 L320 200 L170 200Z" fill="url(#${g})"/>
      <rect x="206" y="24" width="76" height="12" rx="2" fill="#141110"/><circle cx="240" cy="30" r="4" fill="#ffb85a"/>
      <rect x="18" y="40" width="110" height="120" fill="#24272c"/>
      ${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(c => `<rect x="${22 + c * 27}" y="${44 + r * 23}" width="24" height="20" fill="#3a3e45"/>`).join('')).join('')}
      <g transform="translate(76 34) scale(.66)">${oldman({ sil: true })}</g>
      <rect x="112" y="98" width="16" height="10" fill="#f6f1e2" transform="rotate(-10 120 103)"/>
      <path d="M0 0 L320 0 L320 14 L0 14Z" fill="#14151a"/><rect x="60" y="4" width="70" height="5" rx="2" fill="#cfd8ff" class="rm-flk"/>
      <rect y="186" width="320" height="14" fill="#16171b"/>
    </svg></div><div class="cap">午前二時四十八分。ロビーに降りてきた人影</div>`; },
  tin: () => `<div class="pp rm-tin"><svg viewBox="0 0 320 170" width="100%" style="display:block">
      <rect width="320" height="170" fill="#151820"/>
      <path d="M20 70 L170 70 L162 160 L28 160Z" fill="#8a7a52"/><path d="M20 70 L170 70 L166 82 L24 82Z" fill="#a8956a"/>
      <path d="M30 40 L180 30 L184 44 L34 54Z" fill="#9c8a5e"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${36 + i * 4}" y="${88 - i * 3}" width="112" height="56" fill="#f2ead4" stroke="#c8bb93" transform="rotate(${-4 + i * 1.6} 92 116)"/>`).join('')}
      <path d="M40 112 L156 112 M92 80 L92 150" stroke="#b5482f" stroke-width="2.4"/>
      <text x="96" y="132" text-anchor="middle" font-size="8.5" fill="#2a2a2a" ${MIN} font-weight="700">404号室 野々宮春子さま</text>
      <g transform="translate(192 30) rotate(4)"><rect width="114" height="122" rx="3" fill="#fbf7ea" stroke="#c9bf9f"/>
        <text x="57" y="22" text-anchor="middle" font-size="10" fill="#4a4030" ${MIN} font-weight="700">405号室 正吾さま</text>
        <line x1="12" y1="30" x2="102" y2="30" stroke="#d6caa8"/>
        <text x="57" y="56" text-anchor="middle" font-size="15" fill="#25221e" ${MIN} font-weight="700">202　205</text>
        <text x="57" y="80" text-anchor="middle" font-size="15" fill="#25221e" ${MIN} font-weight="700">104　401</text>
        <text x="57" y="104" text-anchor="middle" font-size="15" fill="#25221e" ${MIN} font-weight="700">805</text>
        <text x="100" y="116" text-anchor="end" font-size="9" fill="#7a6a4a" ${MIN}>春子</text></g>
    </svg></div><div class="cap">天袋の奥にあった、古い缶の箱</div>`,
  oldman: api => `<div class="pp rm-old"><svg viewBox="0 0 200 240" width="100%" style="display:block">
      <rect width="200" height="240" fill="#1a1d25"/><rect x="0" y="0" width="200" height="40" fill="#22262f"/><ellipse cx="100" cy="20" rx="80" ry="24" fill="#f4f8ff" opacity=".08"/>
      ${oldman({ hat: !api.flags.hatOff, letter: !api.flags.gotCard, wet: !!api.flags.gotCard, smile: !!api.flags.gotCard })}
    </svg></div><div class="cap">406号室の大家、柊さん</div>`,
};

const CSS = `:root{--accent:#5a6f9a;--gold:#e9d3a0;--panel:rgba(10,12,20,.88);--line:rgba(200,210,235,.32)}
.btn.primary{border-color:#9fb2d8}
.overlay{background:radial-gradient(ellipse at center, rgba(22,26,40,.86), rgba(3,4,8,.97))}
#panel{background:rgba(14,16,24,.95)}
#name{background:#1c2130}
.rm-flk{animation:rmFlk 7s infinite}
@keyframes rmFlk{0%,100%{opacity:1}41%{opacity:1}42%{opacity:.15}43%{opacity:.9}44%{opacity:.1}46%{opacity:1}78%{opacity:1}79%{opacity:.3}80%{opacity:1}}
#game.rm-dark #bg{filter:brightness(.42) saturate(.6)}
#game.rm-blink #bg{animation:rmBlink 1.2s}
@keyframes rmBlink{0%,100%{filter:none}10%{filter:brightness(.15)}22%{filter:brightness(.8)}30%{filter:brightness(.1)}60%{filter:brightness(.25)}}
#game.rm-day #rmDayTint{opacity:.55}
#game.rm-day #bg{filter:brightness(1.35) saturate(.95)}
.pp{background:#fffdf6;color:#3a2c22;border-radius:10px;padding:6px;font-family:"Zen Maru Gothic",sans-serif}
.rm-env{width:min(76vw,300px);margin:0 auto}
.rm-mb{width:min(86vw,360px);padding:4px;background:#26292e}
.rm-card{width:min(74vw,290px);margin:0 auto;background:#f6f1e2;border-radius:3px;padding:14px 14px 16px;box-shadow:0 6px 16px rgba(0,0,0,.45);transform:rotate(-1.5deg)}
.rm-cardin{border:1px solid #d9cfb2;padding:12px 8px 14px;text-align:center;color:#25221e;font-family:"Shippori Mincho",serif;font-weight:700}
.rm-card .k1{font-size:clamp(17px,4.6vw,21px);letter-spacing:.06em}.rm-card .k1 span{font-size:1.2em;color:#7a2e25}
.rm-rule{border-top:1px dashed #c9bf9f;margin:10px 16px}
.rm-card .k2{font-size:clamp(20px,5.8vw,26px);letter-spacing:.06em;white-space:nowrap}
.rm-poem{width:min(82vw,330px);margin:0 auto;background:#fbf8ee;border-radius:3px;padding:10px 12px 12px;box-shadow:0 6px 16px rgba(0,0,0,.45);font-family:"Shippori Mincho",serif;color:#2b2722}
.rm-poem .pt{text-align:center;font-weight:700;font-size:14px;letter-spacing:.3em;margin-bottom:6px;color:#5a4a3a}
.rm-poem .gl{display:flex;gap:0;margin:0 0 4px}
.rm-poem i{font-style:normal;display:grid;place-items:center;width:clamp(30px,9vw,36px);height:clamp(30px,9vw,36px);border:1px solid #d9b9a8;margin-left:-1px;font-weight:700;font-size:clamp(17px,4.8vw,20px)}
.rm-memo{width:min(78vw,300px);margin:0 auto;background:#fff6b8;color:#3a3420;border-radius:2px;padding:10px 14px 10px;box-shadow:0 6px 14px rgba(0,0,0,.45);transform:rotate(1deg);font-family:"Zen Maru Gothic",sans-serif}
.rm-memo .mh{font-weight:700;font-size:13.5px;border-bottom:1px solid #d8cb7a;padding-bottom:4px;margin-bottom:6px}
.rm-memo .kr{display:flex;align-items:center;gap:8px;font-size:clamp(14px,4vw,17px);line-height:1.55;letter-spacing:.08em;color:#4a3a1a}
.rm-memo .kn{font-size:11px;background:#e0cf6a;border-radius:50%;width:18px;height:18px;display:grid;place-items:center;font-weight:700;letter-spacing:0}
.rm-memo .kp{color:#b0902a;font-weight:700}
.rm-memo .kgap{font-size:11px;color:#9a8a4a;text-align:center;margin:2px 0}
.rm-memo .mf{font-size:11.5px;color:#7a6a3a;margin-top:4px}
.rm-part{width:min(76vw,300px);padding:4px;background:#101626}
.rm-nb{width:min(86vw,380px);background:repeating-linear-gradient(#fbf8ee 0 23px,#d6dfe8 23px 24px);color:#2b3240;border-radius:4px;padding:6px 12px 8px 24px;font-size:12.5px;line-height:24px;border-left:3px solid #c98a7a;font-family:"Shippori Mincho",serif}
.rm-nb .nbh{font-weight:700;color:#4a3a2a;letter-spacing:.08em}
.rm-nb p{margin:0}.rm-nb b{color:#8a3a2a;margin-right:4px;font-family:"Zen Maru Gothic",sans-serif}
.rm-plan{width:min(86vw,360px);padding:4px;background:#efe8d4}
.rm-log{width:min(76vw,280px);margin:0 auto;background:#fdfcf7;color:#2b2b2b;padding:10px 14px;font:500 12.5px/1.55 "Zen Maru Gothic",sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.rm-log .lh{text-align:center;font-weight:700;font-size:13.5px;letter-spacing:.06em;border-bottom:1px dashed #999;padding-bottom:4px;margin-bottom:4px}
.rm-log .lh small{font-weight:500;font-size:11px;color:#666}
.rm-log .lr{display:grid;grid-template-columns:3.6em 3.4em 1.4em 3.4em;justify-content:center;text-align:center;font-variant-numeric:tabular-nums}
.rm-log .lr.th{font-size:10.5px;color:#777}
.rm-log .lsep{border-top:1px dashed #999;margin:5px 0}
.rm-log .lh2{font-weight:700;font-size:12px;text-align:center}
.rm-log .lr2{display:flex;justify-content:space-between;font-size:12px;padding:0 6px}
.rm-fig{width:min(80vw,330px);padding:4px;background:#0b0c10}
.rm-tin{width:min(82vw,330px);padding:4px;background:#151820}
.rm-old{width:min(48vw,190px);padding:4px;background:#1a1d25}
.note .pv .pp,.note .pv .rm-nb,.note .pv .rm-poem,.note .pv .rm-memo,.note .pv .rm-card,.note .pv .rm-log{max-width:100%}
.note .pv .rm-card,.note .pv .rm-memo{transform:none}
@media (max-width:640px){#panel{padding:10px 10px 8px}.rm-nb{font-size:11.5px;line-height:22px;background:repeating-linear-gradient(#fbf8ee 0 21px,#d6dfe8 21px 22px)}}
@media (max-width:640px) and (max-height:700px){.rm-log{line-height:1.36;padding:8px 12px}.rm-log .lsep{margin:3px 0}.rm-plan,.rm-mb{width:min(80vw,330px)}.rm-nb{line-height:20px;background:repeating-linear-gradient(#fbf8ee 0 19px,#d6dfe8 19px 20px)}}
@media (max-height:600px){.rm-mb{width:min(70vw,300px)}.rm-plan{width:min(70vw,300px)}.rm-nb{font-size:11px;line-height:20px;background:repeating-linear-gradient(#fbf8ee 0 19px,#d6dfe8 19px 20px)}}`;

/* ============ 効果音（ノック・蛍光灯）。エンジンの音量ボタンが OFF なら鳴らさない ============ */
let rmAC = null;
function rmCtx() {
  const b = document.getElementById('soundBtn');
  if (b && b.textContent.includes('OFF')) return null;
  try {
    rmAC = rmAC || new (window.AudioContext || window.webkitAudioContext)();
    if (rmAC.state === 'suspended') rmAC.resume();
  } catch (e) { return null; }
  return rmAC;
}
function rmThud(c, t, vol = .55) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(58, t + .13);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + .2);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .22);
  const len = Math.floor(c.sampleRate * .05), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g2 = c.createGain();
  s.buffer = buf; f.type = 'lowpass'; f.frequency.value = 700; g2.gain.value = vol * .7;
  s.connect(f); f.connect(g2); g2.connect(c.destination); s.start(t);
}
// groups: 回数の配列。pair=true なら [a,b] の組（組の中は短い間）
function rmKnock(groups, o = {}) {
  const c = rmCtx(); if (!c) return;
  const gap = o.gap || .26, gg = o.groupGap || .85;
  let t = c.currentTime + .08;
  groups.forEach(g => {
    const parts = Array.isArray(g) ? g : [g];
    parts.forEach((n, k) => { for (let i = 0; i < n; i++) { rmThud(c, t, o.vol); t += gap; } t += k < parts.length - 1 ? .32 : 0; });
    t += gg;
  });
}
function rmBuzz(dur = .9) {
  const c = rmCtx(); if (!c) return;
  const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.value = 100; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2;
  g.gain.setValueAtTime(0, t);
  for (let k = 0; k < 9; k++) g.gain.setValueAtTime(k % 2 ? 0 : .05 * Math.random() + .02, t + k * dur / 9);
  g.gain.setValueAtTime(0, t + dur);
  o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
}

/* ============ 場面の切り替え ============ */
const LOCS = { hall: 'rmHall', lobby: 'rmLobby', room: 'rmRoom', balc: 'rmBalc' };
function setScene(api, loc) {
  if (loc) api.flags.loc = loc;
  const cur = api.flags.loc || 'lobby';
  Object.entries(LOCS).forEach(([k, id]) => { const el = api.$(id); if (el) el.style.display = k === cur ? '' : 'none'; });
  api.game.classList.toggle('rm-day', !!api.flags.day);
  api.game.classList.toggle('rm-dark', !!api.flags.dark);
  const ck = api.$('rmClock'); if (ck) ck.textContent = api.flags.clock || '21:58';
  const pl = api.$('rmPlank'), op = api.$('rmTenOpen');
  if (pl) pl.style.display = api.flags.tenOpen ? 'none' : '';
  if (op) op.style.display = api.flags.tenOpen ? '' : 'none';
  setLamp(api, api.flags.lamp || 1);
}
function setLamp(api, n, dir) {
  for (let i = 1; i <= 10; i++) {
    const g = api.$('rmL' + i); if (!g) continue;
    const on = i === n;
    g.children[0].setAttribute('fill', on ? '#ffb85a' : '#2a1d14');
    g.children[1].setAttribute('fill', on ? '#3a1d08' : '#5b4632');
  }
  const up = api.$('rmUp'), dn = api.$('rmDn');
  if (up) up.setAttribute('fill', dir === 'up' ? '#ffb85a' : '#3a2a1e');
  if (dn) dn.setAttribute('fill', dir === 'down' ? '#ffb85a' : '#3a2a1e');
}
// エレベーターの表示を順に動かす（見た目だけ）
let rmLampTimer = null;
function rideLamps(api, seq, dir, ms = 650) {
  clearInterval(rmLampTimer);
  let i = 0;
  setLamp(api, seq[0], dir);
  rmLampTimer = setInterval(() => {
    i++;
    if (i >= seq.length) { clearInterval(rmLampTimer); setLamp(api, seq[seq.length - 1]); api.flags.lamp = seq[seq.length - 1]; return; }
    setLamp(api, seq[i], dir);
  }, ms);
}
function blink(api) { api.game.classList.remove('rm-blink'); void api.game.offsetWidth; api.game.classList.add('rm-blink'); rmBuzz(); }

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'room404',
  title: '404号室の住人',
  titleHTML: '404号室の<br>住人',
  label: '謎解きノベル',
  minutes: '約20分',
  hashtag: '404号室の住人',
  clearTitle: '今夜も、聞こえている。',
  cardTitle: ['404号室の', '住人'],
  cardTop: '#1a2033', cardBottom: '#05060b',
  workPage: '../../works/room404.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'night',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: '404号室あての封筒', p: '毎朝、405号室（わたしの部屋）の郵便受けに入っている。切手も消印もない。\nこのマンションでは、末尾が「4」の部屋番号は使われていない。', pv: 'envelope' },
    { if: f => f.intro, t: '一階の郵便受け', p: '十階建て。どの階も、部屋番号は 01・02・03・05・06。', pv: 'mailbox' },
    { if: f => f.intro && !f.q1, t: '一通めのカード', p: '封筒は二種類。数字のカードと、詩の便せんが、交互に届く。', pv: 'card1' },
    { if: f => f.q1, t: '一通めのカード', p: '解けた：「きこえた」\n部屋番号の「階」があいうえお表の行、「末尾」が段。', pv: 'card1' },
    { if: f => f.intro && !f.q2, t: '二通めの便せん', p: 'ひらがなの詩が四行。', pv: 'poem' },
    { if: f => f.knock1 && !f.q2, t: '夜十時のノック', p: 'ベッドの側の壁（となりは406号室）から。毎晩、同じ回数。', pv: 'knock1' },
    { if: f => f.q2, t: '二通めの便せん', p: '解けた：「ベランダ」\n夜十時のノックの回数で、各行の何文字めかを読む。', pv: 'poem' },
    { if: f => f.q2, t: 'ベランダの仕切り板', p: '405と406のあいだの仕切り板。すみに相合傘のひっかき傷。左に「S」、右に「H」、下に「49.6」。', pv: 'partition' },
    { if: f => f.seen3 && !f.q3, t: '管理人日誌（昭和49年）', p: 'サヤさんのおじいさん（前の管理人）の日誌。', pv: 'diary' },
    { if: f => f.q3, t: '管理人日誌（昭和49年）', p: '解けた：むかしの404号室には、看護学校の野々宮さんが住んでいた。\nとなりの405は、正吾くん。', pv: 'diary2' },
    { if: f => f.seenPlans && !f.q4, t: '四階の図面', p: '改装（昭和60年）のときに、部屋番号がつけかえられた。', pv: 'plans' },
    { if: f => f.q4, t: '四階の図面', p: '解けた：むかしの404号室は、今の405号室。わたしの部屋。\nむかしの405は、今の406。', pv: 'plans' },
    { if: f => f.q4, t: '改装のメモ', p: '「旧404　天袋：板でふさぐ。中に私物あり。持ち主の希望により残す」' },
    { if: f => f.seenLog && !f.q5, t: 'エレベーターの運行記録', p: 'サヤさんは毎晩1時半に郵便受けを見回る。ゆうべ、そのとき405は空っぽだった。\n手紙は朝、4時半に配られた新聞の下にあった。', pv: 'elelog' },
    { if: f => f.q5, t: 'エレベーターの運行記録', p: '解けた：手紙の人は2時48分に4階から降り、2時53分に4階へ戻った。', pv: 'elelog' },
    { if: f => f.heard2 && !f.q6, t: '真夜中のノック', p: '人影がエレベーターで4階へ戻った直後。406側の壁から。', pv: 'knock2' },
    { if: f => f.q6, t: '真夜中のノック', p: '解けた：「はるこ　おやすみ」', pv: 'knock2' },
  ],
  setup(api) { setScene(api, 'hall'); },
  onReset(api) { clearInterval(rmLampTimer); api.game.classList.remove('rm-day', 'rm-dark', 'rm-blink'); setScene(api, 'lobby'); },
  onContinue(api) { setScene(api); },
  drawCard(x) {
    // 右側に、404号室あての封筒
    x.save();
    x.translate(955, 300); x.rotate(-.07);
    x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(-170, -96, 350, 214);
    x.fillStyle = '#f4eedc'; x.fillRect(-180, -108, 350, 214);
    x.strokeStyle = '#d9cdaa'; x.lineWidth = 3; x.beginPath(); x.moveTo(-180, -108); x.lineTo(-5, 10); x.lineTo(170, -108); x.stroke();
    x.setLineDash([7, 5]); x.strokeRect(96, -92, 56, 66); x.setLineDash([]);
    x.fillStyle = '#25221e'; x.font = '700 40px "Shippori Mincho", serif'; x.textAlign = 'center'; x.fillText('404号室 さま', -5, 66);
    x.restore();
    // ノックの跡
    x.fillStyle = 'rgba(233,211,160,.85)'; x.font = '700 46px "Shippori Mincho", serif'; x.textAlign = 'center';
    ['コン', 'コン', 'コン'].forEach((t, i) => x.fillText(t, 820 + i * 130, 540 + (i % 2) * 30));
    x.textAlign = 'left';
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    const WRONG = ['……ちがうみたいです。\nもう一度、よく見てみましょう。', 'うーん、意味が通らないかも……。\n困ったら「ヒント」を押してくださいね。'];
    const go = loc => fx(() => setScene(api, loc));
    const set = o => fx(() => { Object.assign(flags, o); setScene(api); });
    const solved = k => fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags[k] = true; });
    const CHIME = () => Audio.seq([88, 81], .5, 'box');
    // 表記ゆれ（漢字→かな）
    const kana = a => norm(String(a)
      .replace(/[聞聴]/g, 'き')
      .replace(/[野の][々野ノの]宮/g, 'ののみや').replace(/佐伯/g, 'さえき').replace(/山田/g, 'やまだ').replace(/木村/g, 'きむら').replace(/正吾/g, 'しょうご').replace(/柊/g, 'ひいらぎ')
      .replace(/春子/g, 'はるこ').replace(/お?休み/g, 'おやすみ')
      .replace(/(自分|じぶん)の(部屋|へや)/g, 'じぶんのへや').replace(/うちの部屋/g, 'うちのへや').replace(/(私|わたし|僕|ぼく|俺|おれ|あなた)の(部屋|へや)/g, 'わたしのへや'));
    // 打ち消し（「〜じゃない」）は正解にしない
    const neg = a => /(じゃない|じゃなく|ではない|でない|ちがう|違う|ちがい|違い)/.test(String(a)) || /(じゃない|じゃなく|ではない|ちがう|ちがい)/.test(norm(String(a)));
    const KD = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
    const num = a => digits(String(a)
      .replace(/([一二三四五六七八九]?)百(?:([一二三四五六七八九]?)十)?([一二三四五六七八九]?)/g, (m, h, t, o) => String((h ? KD[h] : 1) * 100 + (m.includes('十') ? (t ? KD[t] : 1) * 10 : 0) + (o ? KD[o] : 0)))
      .replace(/([一二三四五六七八九]?)十([一二三四五六七八九]?)/g, (m, p, q) => String((p ? KD[p] : 1) * 10 + (q ? KD[q] : 0)))
      .replace(/[〇零一二三四五六七八九]/g, ch => KD[ch]));

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('night'); flags.day = false; flags.dark = false; flags.clock = '21:58'; setScene(api, 'hall'); api.showChara(false); }),
        N('築五十年あまりの「コーポ月見坂」。\n先週、わたしは405号室に越してきた。'),
        N('駅から遠いぶん、家賃は相場の半分。\n不動産屋さんは「前の方が、すぐ出ていかれて」と笑った。'),
        N('越してきた夜から、毎晩、決まったことが起きる。'),
        fx(() => { blink(api); }),
        N('ひとつ。夜の十時ちょうど、\n壁の向こうから、ノックの音がする。'),
        fx(() => rmKnock([2, 4], { vol: .35 })),
        N('ふたつ。朝になると、郵便受けに\n封筒が一通、入っている。'),
        fx(() => showPanel('envelope')),
        N('切手も、消印もない。\n宛名は、いつも同じ。'),
        N('――「404号室さま」。'),
        fx(() => hidePanel()),
        N('このマンションに、404号室はない。'),
        fx(() => { flags.day = true; setScene(api, 'lobby'); Audio.play('mystery'); }),
        N('七通めが届いた朝。わたしは封筒の束を持って、\n一階の管理人室をたずねた。'),
        fx(() => api.showChara()),
        S('surprise', 'あ、405さん！　おはようございます。\n……顔色、悪いですよ？'),
        N('管理人の霧島サヤさん。大学に通いながら、\n住み込みで管理人をしている。'),
        S('think', '404号室あての、手紙……？'),
        S('normal', 'うちは、末尾が「4」の部屋番号を\n使ってないんです。104も、404も。'),
        S('normal', '「4」は「死」に通じるからって、\nむかしの大家さんが、番号をつけかえたんだとか。'),
        S('worry', '……それに、405さんの前の人も、\n二か月で出ていっちゃったんですよね。'),
        S('eerie', '「夜になると、存在しない部屋から\nノックが聞こえる」って、言い残して。'),
        S('surprise', 'あっ、ご、ごめんなさい！\n怖がらせるつもりじゃ……！', 'shake'),
        S('think', 'でも、こういうの放っておけないんです。\n……怖いのは、すっごく苦手だけど。'),
        S('smile', 'いっしょに調べましょう。\n手紙、見せてもらってもいいですか？'),
        fx(() => { flags.intro = true; }),
        S('normal', 'わかったことは「📖 手がかり」にメモします。\n手紙も、いつでも見返せますよ。'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Audio.play(flags.q4 ? 'tense' : flags.q2 ? 'mystery' : flags.knock1 ? 'night' : 'mystery'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '✉ 数字のカードを読む', to: 'c1', if: f => !f.q1 },
          { label: '💬 サヤさんと話す', to: 'talk1', if: f => !f.t1 && !f.q1 },
          { label: '🌙 夜の十時を待つ', to: 'night1', if: f => f.q1 && !f.knock1 },
          { label: '📜 詩の便せんを読む', to: 'c2', if: f => f.knock1 && !f.q2 },
          { label: '📓 管理人日誌（昭和49年）を読む', to: 'd3', if: f => f.q2 && !f.q3 },
          { label: '💬 サヤさんと話す', to: 'talk2', if: f => f.q2 && !f.t2 && !f.q4 },
          { label: '📐 改装の書類を見る', to: 'p4', if: f => f.q3 && !f.q4 },
          { label: '🛗 エレベーターの記録を見る', to: 'e5', if: f => f.q4 && !f.q5 },
          { label: '🔨 真夜中のノックを考える', to: 'k6', if: f => f.heard2 && !f.q6 },
          { label: '📮 郵便受けを見る', to: 'mbV', if: f => f.intro && !f.heard2 },
        ]},
      ],

      /* ---- 寄り道 ---- */
      mbV: [
        fx(() => showPanel('mailbox')),
        S('normal', '一階の郵便受け。十階ぶん、五十個。\n4階の列は、401と403が空き部屋です。'),
        S('think', '402の学生さんは、先月から帰省中。\nチラシがたまっちゃってますね。'),
        jump('hub'),
      ],
      talk1: [
        S('normal', 'ネットだと「404」って、\n「ページが見つかりません」の意味なんですって。'),
        S('eerie', '見つからない部屋の、見つからない住人……。\n……自分で言って、怖くなってきた。'),
        S('normal', 'ここ、五十年前に建ったんです。\n管理人は、ずっとうちのおじいちゃんでした。'),
        S('smile', '今年の春に引退して、わたしが引きついだの。\n日誌が、管理人室に山ほどあります。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        S('normal', '406の柊さん？　このマンションの大家さんです。\nもう八十近いおじいさん。'),
        S('sad', '去年の冬に、奥さんを亡くされて……。\nそれから、すっかり元気がなくて。'),
        S('think', '昼間は、よくベランダで空を見てます。\n杖がないと歩けないし、夜は八時には寝ちゃう人。'),
        S('worry', 'だから、夜十時に壁を叩くなんて、\nそんなこと、するはずないんですけど……。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],

      /* ---- 謎1：数字のカード（郵便受けの番号） ---- */
      c1: [when(f => f.seen1, 'c1Again', 'c1First')],
      c1First: [
        fx(() => { showPanel('mailbox'); flags.seen1 = true; }),
        S('normal', 'まず、一階の郵便受けを見てください。\n十階ぶん、ぜんぶで五十個あります。'),
        S('think', '一階なら101、102、103、105、106。\nどの階も「4」が抜けてるでしょう？'),
        S('normal', '封筒が入ってたのは、405さんの郵便受け。\n……宛名は、404なのに。'),
        fx(() => showPanel('card1')),
        S('think', 'これが数字のカード。\n「101は あ」……それと、数字が四つ。'),
        jump('q1'),
      ],
      c1Again: [fx(() => showPanel('card1')), S('think', '「101は あ」。そして、202、205、104、401。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: '数字のカードが伝えていることは？',
          check: a => kana(a).includes('きこえた') && !neg(a),
          near: a => {
            const n = kana(a);
            if (/^きけ.?た/.test(n) || n.startsWith('きけ')) return ['think', '今の郵便受けの札の並びで読んだのかな。\nカードには104もある。数字そのものを使ってみて。'];
            if (n.includes('たえこき')) return ['think', '逆から読んでるかも。\n左から順番に、ですね。'];
            if (/^きこえ/.test(n)) return ['smile', 'いい感じ！\n最後の401も、同じように。'];
            if (/^(き|きこ)$/.test(n)) return ['smile', 'その調子！\n残りの数字も、同じやり方で。'];
            return null;
          },
          hints: [
            '「101は あ」。101は、一階のいちばん最初の部屋。\n102、103……と進むと、どうなるかな？',
            '「階」が行、部屋番号の「末尾」が段。\n一階は あ行、二階は か行……あいうえお表みたい！',
            '202は か行の2番め「き」、205は「こ」、\n104は「え」、401は「た」……！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        solved('q1'),
        S('surprise', '「き・こ・え・た」……聞こえた？', 'bounce'),
        S('worry', '……ねえ、405さん。104なんて部屋、\nこのマンションには、ないんですよ。'),
        S('eerie', 'この手紙を書いた人は、\n「4」のつく部屋がある建物を、知ってる……。'),
        S('think', '「聞こえた？」って、なにが……。\n……もしかして、夜十時の、ノック？'),
        S('normal', 'もう一通の、詩の便せんも気になります。\n今夜十時、ノックを聞かせてください。'),
        jump('hub'),
      ],

      /* ---- 謎2：ノックの回数と詩 ---- */
      night1: [
        fx(() => { flags.day = false; flags.clock = '21:58'; setScene(api, 'room'); Audio.play('tense'); }),
        N('その夜。405号室。\n時計の数字が、十時に近づいていく。'),
        S('worry', '……古い部屋ですね。あの押し入れの上、\n天袋が、板で打ちつけてある。'),
        N('越してきたときから、そうだった。\n開けようとしても、びくともしない。'),
        S('normal', 'ノックは、どっちの壁から聞こえるんですか？'),
        N('ベッドの側の壁。\nとなりは、406号室だ。'),
        S('think', '406は、大家の柊さんのお部屋です。\nでも、柊さんは夜八時には寝ちゃう人で……'),
        fx(() => { flags.clock = '22:00'; setScene(api); Audio.play(null); }),
        N('22:00。'),
        fx(() => { blink(api); rmKnock([2]); }),
        N('コン、コン。'),
        fx(() => rmKnock([4])),
        N('……コン、コン、コン、コン。'),
        fx(() => rmKnock([5, 2])),
        N('……コン、コン、コン、コン、コン。\n……コン、コン。'),
        S('surprise', '……っ！', 'shake'),
        N('それきり、音はやんだ。'),
        fx(() => { flags.knock1 = true; showPanel('knock1'); Audio.play('tense'); }),
        S('worry', '……メモ、とりました。\n二回、四回、五回、二回。四回に分かれてた。'),
        S('think', 'そうだ、詩の便せん！\nあれも、ちょうど四行でした。'),
        jump('c2'),
      ],
      c2: [
        fx(() => showPanel('poem')),
        S('normal', '二通めの、詩の便せん。\nひらがなで、四行。'),
        jump('q2'),
      ],
      q2: [
        { t: 'input', id: 'q2', prompt: '詩とノックが伝えていることは？',
          check: a => kana(a).includes('べらんだ') && !neg(a),
          near: a => {
            const n = kana(a);
            if (n.includes('かほきま')) return ['think', 'それは各行の最初の文字ですね。\nノックの回数を、どこかで使うのかも。'];
            if (/^べら/.test(n) || n === 'べ') return ['smile', 'いい感じ！\n残りの行も、同じように数えて。'];
            if (n.includes('うひもか')) return ['think', '後ろから数えてるかも。\n行のはじめから、数えてみて。'];
            if (/^[0-9]+$/.test(digits(a)) && digits(a).length >= 3) return ['think', '数字を答えるんじゃなくて、\nその数で、詩の中の文字を選ぶのかも。'];
            return null;
          },
          hints: [
            'ノックは四回に分かれてた。詩も四行。\nひとつの行に、ひとつのノック……？',
            '一行めには2回、二行めには4回……。\nその行の、何文字めかを数えてみて。',
            'かべ…の2文字め「べ」、ほしぞら…の4文字め「ら」、\nきみもおん…の5文字め「ん」、まだ…の2文字め「だ」！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        solved('q2'),
        S('surprise', '「ベランダ」……！', 'bounce'),
        fx(() => { setScene(api, 'balc'); Audio.play('night'); }),
        N('窓を開けると、冷たい夜風が吹きこんだ。\nベランダには、だれもいない。'),
        S('worry', '……となりとの仕切り板。\n「非常の際は、ここを破って隣戸へ避難できます」'),
        fx(() => showPanel('partition')),
        N('406側の仕切り板のすみに、なにか刻まれていた。\n古い、ひっかき傷のような線。'),
        S('think', '相合傘……？　左に「S」、右に「H」。\nその下に「49.6」。'),
        S('surprise', '49……昭和49年？\nそれって、五十年以上も前ですよ。'),
        S('eerie', '五十年前に、ここで、だれかが……。'),
        fx(() => hidePanel()),
        N('仕切り板の向こう。406号室の窓は、真っ暗だった。'),
        S('normal', '……管理人室に、戻りましょう。\nおじいちゃんの日誌に、昭和49年のがあったはず。'),
        fx(() => { flags.day = false; setScene(api, 'lobby'); }),
        jump('hub'),
      ],

      /* ---- 謎3：管理人日誌 ---- */
      d3: [when(f => f.seen3, 'd3Again', 'd3First')],
      d3First: [
        fx(() => { showPanel('diary'); flags.seen3 = true; }),
        S('normal', 'あった、昭和49年の日誌。\nこの年の四階のことが、書いてあります。'),
        S('think', 'この頃の四階は、401から405の五部屋。\n番号が書いてない人も多いけど……'),
        jump('q3'),
      ],
      d3Again: [fx(() => showPanel('diary')), S('think', '昭和49年の四階は、401から405の五部屋……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '昭和49年、404号室に住んでいたのは？（名字で）',
          // 名前を全部並べる答えは通さない
          check: a => { const n = kana(a); return n.includes('ののみや') && !/やまだ|さえき|きむら|しょうご|ひいらぎ/.test(n) && !neg(a); },
          near: a => {
            const n = kana(a);
            if (n.includes('さえき')) return ['think', '佐伯さんは「山田さんのおとなり」。\n山田さんはエレベーターのすぐ前……401ですね。'];
            if (n.includes('やまだ')) return ['think', '山田さんは、エレベーターを降りてすぐの部屋。\nいちばん手前の、401です。'];
            if (n.includes('きむら')) return ['think', '木村くんは「真ん中の部屋」。\n五部屋の真ん中は……？'];
            if (n.includes('しょうご')) return ['think', '正吾くんは405、って書いてありますね。\nその、おとなりは……？'];
            return null;
          },
          hints: [
            'エレベーターの前が401で、奥へ行くほど番号が大きい。\n日誌から、ひとりずつ部屋を決めていこう。',
            '山田さんは401、佐伯さんは402、木村くんは真ん中の403。\n正吾くんは405。残る404は……？',
            '404は「正吾くんのおとなり」＝看護学校の娘さん。\n9日の日誌だと、その名字は……野々宮さん！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        solved('q3'),
        S('surprise', '野々宮さん……。看護学校の、一年生。'),
        S('think', 'まだ続きがあります。六月のページ……'),
        fx(() => showPanel('diary2')),
        N('「毎晩十時ごろ、四階で壁をたたく音がすると、\n三階の人から苦情」'),
        N('「どうも、405の正吾くんと404の野々宮さんの\n合図らしい」'),
        fx(() => blink(api)),
        S('eerie', '……毎晩十時の、壁のノック。\n五十年前と、まったく同じ……。', 'shake'),
        S('worry', '手紙の人は、五十年前の404に、\n手紙を書いてるんですよ。……今も、毎晩。'),
        S('think', 'でも、そもそもの話……\nむかしの404号室って、今のどの部屋なんだろう。'),
        S('normal', '番号をつけかえたのは、昭和60年の改装のとき。\nその年の書類も、探してみます。'),
        jump('hub'),
      ],

      /* ---- 謎4：間取り図と部屋番号 ---- */
      p4: [
        fx(() => { showPanel('plans'); flags.seenPlans = true; }),
        S('normal', '昭和60年の日誌に、改装の書類が。\n四階の、むかしの図面と、今の図面です。'),
        S('think', 'むかしは401から405。\n今は401、402、403、405、406。'),
        jump('q4'),
      ],
      q4: [
        { t: 'input', id: 'q4', prompt: 'むかしの404号室は、今の何号室？',
          check: a => !neg(a) && (num(a) === '405' || /わたしのへや|じぶんのへや|うちのへや/.test(kana(a))),
          near: a => {
            const d = num(a);
            if (d === '402') return ['think', '図面の向き、同じですか？\n方位の記号と、階段の位置を見くらべて。'];
            if (d === '404') return ['think', 'それは、むかしの番号のまま。\n今の図面だと、どの部屋になるかな？'];
            if (d === '403' || d === '406' || d === '401') return ['think', 'おしい、かも。\n階段から数えて、何番めの部屋か考えてみて。'];
            return null;
          },
          hints: [
            'ふたつの図面、向きがちがうみたい。\n方位記号の「N（北）」は、それぞれどっちを向いてる？',
            'むかしの図面は、上下さかさま。\n階段とエレベーターの位置をそろえて、部屋を重ねてみて。',
            'むかしの404は、階段から数えて4番めの部屋。\n今の図面で4番めは……405。',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        solved('q4'),
        fx(() => Audio.play(null)),
        S('surprise', '……405。', 'shake'),
        S('eerie', 'むかしの404号室は……\n今の、405号室。'),
        N('わたしの部屋だ。'),
        S('worry', '郵便受けも、4階の「4番め」。\nむかしは、そこが404の郵便受けだったんだ。'),
        S('worry', '手紙は、まちがいじゃなかった。\nちゃんと、404号室に届いてたんです。'),
        fx(() => Audio.play('tense')),
        S('think', '書類に、メモがあります。\n「旧404　天袋：板でふさぐ」……'),
        S('think', '「中に私物あり。\n持ち主の希望により残す」'),
        S('worry', '405さんの部屋の、あの打ちつけられた天袋……。\n中に、五十年前の、なにかが……？'),
        S('normal', '……もう、夜中の二時すぎ。でも、手紙がいつ\n届くのか、わかるかもしれません。'),
        jump('hub'),
      ],

      /* ---- 謎5：エレベーターの記録 ---- */
      e5: [when(f => f.seenLog, 'e5Again', 'e5First')],
      e5First: [
        fx(() => { setScene(api, 'lobby'); showPanel('elelog'); flags.seenLog = true; }),
        S('normal', 'エレベーターの保守会社の記録です。\n管理人のタブレットで、ゆうべの動きが見られるの。'),
        S('think', 'わたし、毎晩一時半に郵便受けを見回るの。\nゆうべ、405は空っぽでした。'),
        S('normal', '手紙は朝、新聞の下にあったんですよね？\n新聞が配られたのは、四時半。'),
        S('think', '一時半から四時半まで、玄関は閉まったまま。\n手紙の人は、マンションの中にいる。'),
        jump('q5'),
      ],
      e5Again: [fx(() => showPanel('elelog')), S('think', '一時半には空っぽ。新聞は四時半。玄関は閉まったまま……。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: '手紙の人が一階へ降りてきた便は、何時何分？',
          check: a => ['248', '0248'].includes(num(a)) && !neg(a),
          near: a => {
            const d = num(a).replace(/^0/, '');
            if (d === '253') return ['think', 'それは、上の階へ戻った時刻かも。\n一階へ降りてきたのは？'];
            if (['052', '52', '104', '2341'].includes(d)) return ['think', 'その時刻だと、一時半の見回りより前。\nそのあと見たとき、郵便受けは空っぽでした。'];
            if (['452', '520'].includes(d)) return ['think', 'それだと、新聞が配られたあと。\n手紙は、新聞の下にあったんです。'];
            if (['147', '215'].includes(d)) return ['think', 'その便は、一階に止まってないですね。'];
            return null;
          },
          hints: [
            '一時半より前なら、見回りで見つかってる。\n四時半より後なら、手紙は新聞の上にあるはず。',
            '外から来た人はいない。だから手紙の人は、\n一階まで降りて、また自分の階へ戻ったはず。',
            '一時半から四時半のあいだに、一階へ降りて\nすぐ戻ったのは……4階から、2時48分の便！',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        solved('q5'),
        S('surprise', '2時48分。4階から1階へ降りて、\n5分後に、また4階へ戻ってる。'),
        S('worry', '今の4階に住んでるのは、405さんと、406の柊さんだけ。\n402の学生さんは、帰省中だし……'),
        S('think', 'でも、柊さんは杖がないと歩けないし、\n夜は八時に寝ちゃう人で……。'),
        S('normal', '……今、二時半すぎ。\n今夜も来るなら、もうすぐです。'),
        S('worry', 'ロビーで、待ってみませんか。\n……ひとりだと、ぜったい無理ですけど。'),
        jump('stake'),
      ],

      /* ---- 張りこみ ---- */
      stake: [
        fx(() => { hidePanel(); flags.dark = true; flags.lamp = 4; setScene(api, 'lobby'); Audio.play('tense'); }),
        N('午前二時四十分。明かりを落としたロビー。\n管理人室の窓のかげに、身をひそめる。'),
        fx(() => blink(api)),
        N('蛍光灯が、ジジ、と鳴って、ちらつく。'),
        N('二時四十八分。\nエレベーターの表示は、「4」に灯ったまま。'),
        fx(() => rideLamps(api, [4, 3, 2, 1], 'down')),
        N('4……3……2……1。'),
        fx(() => CHIME()),
        N('チン、と音がして、扉が開いた。'),
        fx(() => showPanel('figure')),
        N('降りてきたのは、背の高い人影だった。\n古い型の上着に、帽子。杖は、持っていない。'),
        S('surprise', '……っ', 'shake'),
        N('人影は、まっすぐ郵便受けへ向かうと、\n405の口に、封筒を差しこんだ。'),
        N('そして、来たときと同じように、\nしずかにエレベーターへ消えた。'),
        fx(() => { hidePanel(); rideLamps(api, [1, 2, 3, 4], 'up'); }),
        S('worry', '……顔が、見えなかった。\n柊さんにしては、背すじがまっすぐすぎる……。'),
        N('表示は「4」で止まった。\nわたしたちは、階段をかけあがった。'),
        fx(() => { flags.dark = false; setScene(api, 'hall'); }),
        N('四階の廊下には、だれもいなかった。\n406のドアも、しんと閉まっている。'),
        fx(() => { flags.clock = '2:55'; setScene(api, 'room'); Audio.play(null); }),
        N('405号室にとびこんだ、そのとき。'),
        fx(() => { blink(api); rmKnock(KNOCK2.slice(0, 3), { gap: .2, groupGap: .7 }); }),
        N('壁の向こうから、ノックが始まった。'),
        fx(() => rmKnock(KNOCK2.slice(3), { gap: .2, groupGap: .7 })),
        N('長い、長いノックだった。\nこんな時間のノックを、わたしは初めて聞いた。'),
        fx(() => { flags.heard2 = true; showPanel('knock2'); Audio.play('tense'); }),
        S('worry', '……メモ、とりました。\n今度は、二つずつ組になってる……。'),
        jump('q6'),
      ],
      k6: [fx(() => showPanel('knock2')), S('think', '二つずつ組になった、長いノック……。'), jump('q6')],

      /* ---- 謎6：真夜中のノック（ぜんぶを合わせる） ---- */
      q6: [
        { t: 'input', id: 'q6', prompt: '真夜中のノックが伝えていることは？',
          check: a => kana(a).includes('はるこ') && !neg(a),
          near: a => {
            const n = kana(a);
            if (n.includes('おやすみ')) return ['smile', '後半は「おやすみ」……！\nその前の、三つの組は？'];
            if (/^はる/.test(n) || n === 'は') return ['smile', 'いい感じ！\nその読み方で、続きも。'];
            if (/^[0-9]+$/.test(num(a)) && num(a).length >= 4) return ['think', 'その数字を、文字にするんです。\n一通めのカードと、同じやり方で。'];
            return null;
          },
          hints: [
            'ノックは、二つの数で一組。\n一通めの、数字のカードを思い出してみて。',
            '二つの数は「階」と「部屋」。6回と1回なら601号室。\n六階は、あいうえお表の「は行」……',
            '601は「は」、903は「る」、205は「こ」。\nそのあとは、お・や・す・み……！',
          ],
          wrong: WRONG, ok: 'q6ok' },
      ],
      q6ok: [
        solved('q6'),
        fx(() => Audio.play(null)),
        S('surprise', '「はるこ……おやすみ」。'),
        S('think', 'はるこ……春子？　S と H。\n相合傘の、H……。'),
        N('サヤさんの顔から、すっと血の気が引いた。'),
        S('worry', '……春子さん。\n柊さんの、奥さんの名前です。'),
        S('sad', '去年の冬に、亡くなりました。\n406で、柊さんとふたりで暮らしてて……'),
        S('think', '柊さんの下の名前……たしか、契約書に……\n柊、正吾。'),
        S('surprise', '正吾……「405の正吾くん」！', 'bounce'),
        N('むかしの405は、今の406。\nむかしの404は、今の405。'),
        S('sad', '柊さんは五十年前、となりの404の\n野々宮春子さんに、手紙を書いてたんだ……。'),
        S('sad', 'そして、今も。\n亡くなった奥さんに、毎晩。'),
        N('そのとき。ドアの外で、だれかが立ちどまる気配がした。'),
        jump('door'),
      ],

      /* ---- 結末 ---- */
      door: [
        fx(() => { setScene(api, 'hall'); Audio.play('night'); }),
        N('そっとドアを開けると、\n廊下に、おじいさんが立っていた。'),
        fx(() => showPanel('oldman')),
        N('古い上着に、帽子。\n背すじをのばして、まっすぐに、このドアを見ている。'),
        S('worry', '……柊さん。'),
        T('柊さん', '……ああ、夜分にすみません。\n404の、野々宮さんのお知りあいですか。'),
        T('柊さん', '手紙の返事が、ないものでね。\nノックが、聞こえないのかと思ってね。'),
        N('その目は、ここではない、\nずっと遠くの春を見ていた。'),
        S('sad', '（夜になると、むかしに戻ってしまうんだ……。\n奥さんがいなくなってから、ずっと）'),
        N('わたしは、部屋の押し入れを思い出していた。\n板でふさがれた、天袋。'),
        N('「中に私物あり。持ち主の希望により残す」'),
        S('think', '……405さん。工具なら、ありますよ。\n管理人なので。'),
        jump('tenbukuro'),
      ],
      tenbukuro: [
        fx(() => { hidePanel(); setScene(api, 'room'); }),
        N('サヤさんがキーホルダーのドライバーでねじを外すと、\n天袋の板が、五十年ぶりに外れた。'),
        fx(() => { flags.tenOpen = true; setScene(api); Audio.sfx('unlock'); }),
        N('奥に、古い缶の箱がひとつ。'),
        fx(() => showPanel('tin')),
        N('中には、封筒の束が、きれいにひもで結ばれていた。'),
        S('surprise', 'ぜんぶ「404号室 野々宮春子さま」……\n五十年前に、柊さんが書いた手紙だ。'),
        N('束のいちばん上に、出されなかった封筒が一通。\n宛名は「405号室 正吾さま」。'),
        S('think', '中のカード、数字が五つ。\n202、205、104、401……805。'),
        N('二階の「き」。二階の「こ」。一階の「え」。\n四階の「た」。そして、八階の「よ」。'),
        fx(() => Audio.play('ending')),
        S('tearsmile', '「き・こ・え・た・よ」。'),
        S('tearsmile', '最初の手紙への、お返事……。\n春子さん、ちゃんと聞こえてたんだ。'),
        S('sad', 'あの夜、ノックで返事をしたから、\nこのカードは、渡さないままだったのかも。'),
        jump('give'),
      ],
      give: [
        fx(() => { setScene(api, 'hall'); showPanel('oldman'); }),
        N('わたしは廊下に戻り、\nそのカードを、柊さんの手にのせた。'),
        N('柊さんは、長いこと数字を見つめていた。\nやがて、指が文字をたどった。'),
        T('柊さん', '……き、こ、え、た、よ。'),
        fx(() => { flags.gotCard = true; showPanel('oldman'); }),
        T('柊さん', '……そうか。\n聞こえて、いたか。'),
        N('しわだらけの手が、ふるえた。\n帽子のつばの下で、目が、今に戻ってきた。'),
        T('柊さん', '……ああ、そうだった。\n春子は、とっくに返事をくれていたんだった。'),
        T('柊さん', '五十年も、となりで。\n……なのに、わたしときたら、忘れてしまって。'),
        S('tearsmile', '春子さん、改装のときも、\nこの箱を、わざと天袋に残したんですね。'),
        S('tearsmile', '404号室が、なくなっても……\nここに、ふたりの始まりが、残るように。'),
        fx(() => { flags.hatOff = true; showPanel('oldman'); }),
        N('柊さんは帽子をとって、\nわたしたちに、深く頭を下げた。'),
        T('柊さん', '……ありがとう。\nおやすみなさい、404号室の方。'),
        fx(() => hidePanel()),
        N('406のドアが、しずかに閉まった。'),
        jump('epilogue'),
      ],
      epilogue: [
        fx(() => { flags.day = true; setScene(api, 'lobby'); Audio.play('ending'); }),
        N('それから、404号室あての手紙は、届かなくなった。'),
        N('柊さんは昼間、管理人室でお茶を飲む。\n春子さんの話になると、少し若い顔になる。'),
        S('smile', '柊さんね、毎晩寝る前に、\nあの「きこえたよ」を読んでから眠るんですって。'),
        fx(() => { flags.day = false; flags.clock = '22:00'; setScene(api, 'room'); }),
        N('そして、夜の十時。'),
        fx(() => rmKnock([3], { vol: .4 })),
        N('壁の向こうから、ノックが三回。\nもう暗号じゃない。ただの「おやすみ」だ。'),
        fx(() => rmKnock([2], { vol: .25 })),
        N('わたしは、こつん、こつん、と二回、返す。'),
        S('smile', '……すっかり、404号室の住人ですね。'),
        N('存在しないはずの部屋で、\n今夜も、ちゃんと聞こえている。'),
        { t: 'clear' },
      ],
    };
  },
});
