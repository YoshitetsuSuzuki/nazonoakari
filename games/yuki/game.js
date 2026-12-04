/* 雪の山荘、最後の招待状 — 第1章（無料体験版）
   第2章以降は有料。server/content/yuki/ch<N>.js から Nazo.extend で読み込まれる。
   ※ このファイルは公開されるので、第2章以降のネタバレを書かないこと。 */

/* ============ 背景：吹雪の山荘の広間 ============ */
const YK_BG = `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="ykWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a22"/><stop offset="1" stop-color="#1f1511"/></linearGradient>
    <linearGradient id="ykSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6f8c"/><stop offset="1" stop-color="#b9c6d8"/></linearGradient>
    <linearGradient id="ykSkyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a2c"/><stop offset="1" stop-color="#34445e"/></linearGradient>
    <radialGradient id="ykFire" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#ff8a3a" stop-opacity=".85"/><stop offset="1" stop-color="#7a2a10" stop-opacity="0"/></radialGradient>
    <radialGradient id="ykGlow" cx=".44" cy=".72" r=".5"><stop offset="0" stop-color="#ff9a4a" stop-opacity=".28"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></radialGradient>
    <radialGradient id="ykVig" cx=".5" cy=".45" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
    <linearGradient id="ykStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4440"/><stop offset=".5" stop-color="#5e5650"/><stop offset="1" stop-color="#433d39"/></linearGradient>
    <clipPath id="ykWinClip"><rect x="1096" y="186" width="218" height="398" rx="6"/></clipPath>
    <pattern id="ykPlank" width="80" height="900" patternUnits="userSpaceOnUse"><rect width="80" height="900" fill="none"/><rect width="3" height="900" fill="#000" opacity=".18"/><rect x="3" width="2" height="900" fill="#fff" opacity=".03"/></pattern>
  </defs>
  <rect width="1600" height="900" fill="url(#ykWall)"/>
  <rect width="1600" height="620" fill="url(#ykPlank)"/>
  <rect y="0" width="1600" height="60" fill="#1a110d"/>
  ${[120, 520, 920, 1320].map(x => `<rect x="${x}" y="0" width="46" height="70" fill="#2a1a12"/>`).join('')}
  <rect y="600" width="1600" height="200" fill="#2c1d16"/>
  <rect y="600" width="1600" height="10" fill="#4a3022"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 200 + 18}" y="626" width="164" height="150" rx="4" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`).join('')}
  <rect y="790" width="1600" height="110" fill="#1b120e"/>
  <!-- 階段（左） -->
  <g>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${230 + i * 30}" y="${770 - i * 44}" width="${270 - i * 30}" height="44" fill="${i % 2 ? '#3a2519' : '#432b1d'}"/>`).join('')}
    <path d="M226 800 L500 400" stroke="#5b3a26" stroke-width="12"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${252 + i * 32}" y1="${770 - i * 46}" x2="${252 + i * 32}" y2="${700 - i * 46}" stroke="#5b3a26" stroke-width="6"/>`).join('')}
    <path d="M240 700 L500 330" stroke="#6b4630" stroke-width="10" stroke-linecap="round"/>
  </g>
  <!-- 暖炉 -->
  <rect x="540" y="470" width="320" height="320" fill="url(#ykStone)"/>
  ${[500, 540, 580, 620, 660, 700, 740].map((y, r) => [0, 1, 2, 3, 4].map(c => `<rect x="${545 + c * 64 + (r % 2) * 30}" y="${y - 25}" width="58" height="36" fill="none" stroke="#2c2724" stroke-width="2" opacity=".5"/>`).join('')).join('')}
  <rect x="620" y="600" width="160" height="190" rx="80" ry="40" fill="#120b08"/>
  <g id="ykFlame">
    <ellipse cx="700" cy="760" rx="70" ry="60" fill="url(#ykFire)"/>
    <path d="M660 782 Q670 720 695 700 Q690 740 712 748 Q718 712 738 700 Q752 745 740 782Z" fill="#ffb24a" opacity=".9"/>
    <path d="M684 782 Q690 748 704 734 Q708 760 722 762 Q728 772 720 782Z" fill="#fff0b0" opacity=".85"/>
  </g>
  <rect x="640" y="776" width="120" height="12" rx="4" fill="#3a2414"/>
  <rect x="520" y="456" width="360" height="22" rx="3" fill="#5a3a24"/>
  <rect x="530" y="476" width="340" height="8" fill="#2a1a10"/>
  <!-- 肖像画（雪乃） -->
  <rect x="622" y="214" width="156" height="210" rx="4" fill="#6b4a22"/>
  <rect x="634" y="226" width="132" height="186" fill="#2f3547"/>
  <circle cx="700" cy="300" r="34" fill="#e9d2c2"/>
  <path d="M664 300 Q660 252 700 250 Q742 252 736 300 L742 360 Q700 372 658 360Z" fill="#20181a"/>
  <circle cx="700" cy="302" r="30" fill="#ecd6c6"/>
  <path d="M668 296 Q676 262 700 262 Q726 262 732 296 Q716 278 700 282 Q684 278 668 296Z" fill="#20181a"/>
  <path d="M648 412 Q652 350 700 342 Q748 350 752 412Z" fill="#d8dfe8"/>
  <text x="700" y="440" text-anchor="middle" font-size="13" fill="#d9c49a" font-family="serif" opacity=".8">YUKINO</text>
  <!-- 燭台と七通目の封筒 -->
  <rect x="566" y="404" width="10" height="52" fill="#d8cfbd"/><rect x="556" y="448" width="30" height="8" rx="2" fill="#b08a4a"/>
  <path d="M571 390 q7 8 0 14 q-7 -6 0 -14" fill="#ffcc70" opacity=".9"/>
  <g id="ykEnv">
    <rect x="792" y="426" width="58" height="34" fill="#f4efe4" transform="rotate(-8 821 443)"/>
    <path d="M792 426 L821 446 L850 426" fill="none" stroke="#c9bfa8" stroke-width="2" transform="rotate(-8 821 443)"/>
    <circle cx="822" cy="445" r="6" fill="#a81f2e"/>
  </g>
  <!-- 大時計 -->
  <g>
    <path d="M898 262 Q945 200 992 262Z" fill="#3a2418"/>
    <rect x="904" y="256" width="82" height="540" rx="6" fill="#3a2418"/>
    <circle cx="945" cy="320" r="34" fill="#22140d"/>
    <circle cx="945" cy="320" r="28" fill="#efe3c6"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return `<circle cx="${(945 + Math.sin(a) * 23).toFixed(1)}" cy="${(320 - Math.cos(a) * 23).toFixed(1)}" r="${i % 3 ? 1.3 : 2.4}" fill="#3a2418"/>`; }).join('')}
    <line id="ykHour" x1="945" y1="320" x2="945" y2="304" stroke="#1d120c" stroke-width="4" stroke-linecap="round" transform="rotate(90 945 320)"/>
    <line id="ykMin" x1="945" y1="320" x2="945" y2="298" stroke="#1d120c" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="945" cy="320" r="3" fill="#1d120c"/>
    <rect x="920" y="380" width="50" height="330" rx="6" fill="#1d120c"/>
    <g id="ykPend"><line x1="945" y1="384" x2="945" y2="640" stroke="#b08a4a" stroke-width="3"/><circle cx="945" cy="650" r="17" fill="#c9a35e"/></g>
  </g>
  <!-- 窓と吹雪 -->
  <rect x="1080" y="170" width="250" height="430" rx="10" fill="#2a1a12"/>
  <rect id="ykSkyD" x="1096" y="186" width="218" height="398" rx="6" fill="url(#ykSky)"/>
  <rect id="ykSkyNight" x="1096" y="186" width="218" height="398" rx="6" fill="url(#ykSkyN)" opacity="0"/>
  <g clip-path="url(#ykWinClip)">
    <path d="M1096 520 Q1160 470 1220 500 T1314 470 L1314 584 L1096 584Z" fill="#e8eef5" opacity=".85"/>
    <g id="ykSnow1" fill="#fff" opacity=".9">${Array.from({ length: 46 }, (_, i) => `<circle cx="${1060 + (i * 53) % 300}" cy="${(i * 97) % 700 - 300}" r="${1.6 + (i % 3)}"/>`).join('')}</g>
    <g id="ykSnow2" fill="#fff" opacity=".6">${Array.from({ length: 40 }, (_, i) => `<circle cx="${1050 + (i * 71) % 320}" cy="${(i * 113) % 700 - 300}" r="${1 + (i % 2)}"/>`).join('')}</g>
  </g>
  <rect x="1201" y="186" width="9" height="398" fill="#2a1a12"/><rect x="1096" y="380" width="218" height="9" fill="#2a1a12"/>
  <rect x="1066" y="596" width="278" height="16" rx="4" fill="#4a2f20"/>
  <path d="M1060 160 Q1050 400 1072 620 L1100 620 Q1086 400 1096 160Z" fill="#5a1f26"/>
  <path d="M1350 160 Q1360 400 1338 620 L1310 620 Q1324 400 1314 160Z" fill="#5a1f26"/>
  <!-- シャンデリア -->
  <line x1="800" y1="60" x2="800" y2="110" stroke="#2a1a10" stroke-width="3"/>
  <path d="M720 120 Q800 150 880 120" fill="none" stroke="#8a6a3a" stroke-width="5"/>
  ${[730, 765, 800, 835, 870].map(x => `<rect x="${x - 3}" y="104" width="6" height="16" fill="#e8dcc0"/><circle class="ykLamp" cx="${x}" cy="98" r="7" fill="#ffd890"/>`).join('')}
  <!-- 敷物とソファ -->
  <ellipse cx="760" cy="850" rx="420" ry="40" fill="#5a2430" opacity=".7"/>
  <path d="M1150 720 Q1150 680 1190 680 L1420 680 Q1460 680 1460 720 L1460 800 L1150 800Z" fill="#4a2a2e"/>
  <rect x="1140" y="740" width="330" height="60" rx="12" fill="#5c3438"/>
  <rect width="1600" height="900" fill="url(#ykGlow)"/>
  <rect id="ykNight" width="1600" height="900" fill="#0a1020" opacity="0"/>
  <rect id="ykDark" width="1600" height="900" fill="#020204" opacity="0"/>
  <rect width="1600" height="900" fill="url(#ykVig)"/>
</svg>`;

/* ============ 登場人物 ============ */
const YK_PEOPLE = {
  takamiya: { name: '鷹宮 玄一郎', role: '山荘の主', man: true, old: true, o: { hair: 'short', hairColor: '#c9c3bb', outfit: 'coat', outfitColor: '#3b2f2a', accent: '#7a1f2b', skin: '#efd3c0', accessory: 'glasses' } },
  akari: { name: '白石 灯', role: '秘書', o: { hair: 'bob', hairColor: '#2e2230', outfit: 'blazer', outfitColor: '#2f3550', accent: '#b8963e', accessory: 'clip' } },
  kurokawa: { name: '黒川 蒼介', role: '推理作家', man: true, o: { hair: 'short', hairColor: '#15131a', outfit: 'coat', outfitColor: '#1f1f27', accent: '#8a1c2c', accessory: 'none' } },
  makabe: { name: '真壁 修一', role: '外科医', man: true, o: { hair: 'short', hairColor: '#4a3426', outfit: 'coat', outfitColor: '#26355c', accent: '#3d5288', accessory: 'none' } },
  hayase: { name: '早瀬 美咲', role: '雑誌記者', o: { hair: 'pony', hairColor: '#7a4a2a', outfit: 'blazer', outfitColor: '#a8742a', accent: '#7a2a3a', accessory: 'none' } },
  kiryu: { name: '桐生 譲', role: '弁護士', man: true, o: { hair: 'short', hairColor: '#2a2a30', outfit: 'blazer', outfitColor: '#4a4d55', accent: '#2a3f6a', accessory: 'glasses' } },
  hinata: { name: '日向 しずく', role: '絵本作家', o: { hair: 'long', hairColor: '#9a7458', outfit: 'coat', outfitColor: '#c9a3b4', accent: '#f2e6d8', accessory: 'ribbon' } },
  morishita: { name: '森下 啓太', role: '山岳ガイド', man: true, o: { hair: 'short', hairColor: '#2b2118', outfit: 'hoodie', outfitColor: '#3f5a3a', accent: '#c9772a', skin: '#e2b99a', accessory: 'none' } },
};
const YK_ORDER = ['takamiya', 'akari', 'kurokawa', 'makabe', 'hayase', 'kiryu', 'hinata', 'morishita'];
const YK_ALIAS = {
  takamiya: ['鷹宮', 'たかみや', '玄一郎', 'げんいちろう', '旦那様', 'だんなさま', '主人'],
  akari: ['白石', 'しらいし', '灯', 'あかり'],
  kurokawa: ['黒川', 'くろかわ', '蒼介', 'そうすけ'],
  makabe: ['真壁', 'まかべ', '修一', 'しゅういち'],
  hayase: ['早瀬', 'はやせ', '美咲', 'みさき'],
  kiryu: ['桐生', 'きりゅう', 'きりう', '譲', 'ゆずる'],
  hinata: ['日向', 'ひなた', 'ひゅうが', 'しずく', '雫'],
  morishita: ['森下', 'もりした', '啓太', 'けいた'],
  me: ['わたし', '私', '管理人', 'かんりにん', '自分', 'じぶん', 'ぼく', '僕', 'おれ', '俺'],
};

function ykManFace(old) {
  const eye = x => `<ellipse cx="${x}" cy="183" rx="6.5" ry="7.5" fill="#2a1e26"/><circle cx="${x - 2}" cy="180" r="2" fill="#fff"/>`;
  return `<path d="M108 ${old ? 160 : 156} L138 ${old ? 156 : 152}" stroke="${old ? '#bdb6ad' : '#2b2420'}" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M162 ${old ? 156 : 152} L192 ${old ? 160 : 156}" stroke="${old ? '#bdb6ad' : '#2b2420'}" stroke-width="5.5" stroke-linecap="round"/>
    ${eye(125)}${eye(175)}
    <path d="M150 190 L145 205 L152 206" stroke="#c49a86" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${old ? `<path d="M108 168 q8 4 16 0 M176 168 q8 4 16 0" stroke="#c9a896" stroke-width="1.6" fill="none"/>
    <path d="M132 213 Q150 203 168 213 Q150 216 132 213Z" fill="#d8d2ca"/>` : ''}
    <path d="M138 ${old ? 221 : 218} L162 ${old ? 221 : 218}" stroke="#8a4a44" stroke-width="2.6" stroke-linecap="round"/>`;
}
function ykPortrait(id, face) {
  const p = YK_PEOPLE[id];
  const f = p.man ? ykManFace(p.old) : (Nazo.FACES[face || 'normal'] || Nazo.FACES.normal)();
  return Nazo.charaSVG(p.o)
    .replace(' id="chara"', ' class="ykPt"')
    .replace('<g id="face"></g>', `<g>${f}</g>`)
    .replace('<g id="faceTop">', '<g>')
    .replace('viewBox="0 0 300 520"', 'viewBox="45 40 210 250"')
    .replace('id="shade"', `id="shade-${id}"`).replace(/url\(#shade\)/g, `url(#shade-${id})`);
}

/* 人物メモ。第2章以降は YUKI.memoAdd / YUKI.deadIf に追記する（ネタバレをこのファイルに書かないため） */
const YK_MEMO = {
  takamiya: [() => '雪乃の父。元推理作家。', f => f.dinner && '「明日の晩、雪乃自身の言葉で語ってもらう」', f => f.found && '零時三十分、書斎で死んでいるのが見つかった。'],
  akari: [() => '秘書。三年前から山荘に勤める。雪乃とは面識がない。', () => '手作りのゆずジャム（皮入り）が自慢。'],
  kurokawa: [() => '推理作家。デビュー作『白鷺館の殺人』はこの山荘が舞台。', f => f.roomsDone && '205号室。', f => f.blackout && '停電のときは窓際で真壁とチェス。', f => f.found && '事件の夜は、書庫でひとり飲んでいた。'],
  makabe: [() => '外科医。十年前、雪乃の恋人だった。紺のセーター。', f => f.roomsDone && '204号室。', f => f.blackout && '停電のときは窓際で黒川とチェス。', f => f.found && '発見時はグレーのカーディガン姿。「死亡は午後十時前後」と診断した。'],
  hayase: [() => '雑誌記者。甘いバニラの香水をつけている。雪乃の同期。', f => f.roomsDone && '202号室。', f => f.hayaseOK && '停電中、七通目の封筒を持ち去って二階に隠した（封は開けていない）。', f => f.tea && '十一時十分〜零時、台所で灯と一緒にいた。'],
  kiryu: [() => '弁護士。冷静で理屈っぽい。雪乃の同期。', f => f.roomsDone && '206号室。', f => f.blackout && '停電のときは暖炉の前。', f => f.found && '十一時〜零時半、広間で森下とカードをしていた。'],
  hinata: [() => '絵本作家。雪乃の大親友だった。', () => '勝手口を見つめて震えていた。', f => f.roomsDone && '207号室。', f => f.blackout && '停電のときは階段の下。'],
  morishita: [() => '山岳ガイド。雪乃の同期。十年前、雪乃を見つけた。', () => '積雪計を毎時記録している。', f => f.roomsDone && '201号室。', f => f.blackout && '停電の直前、発電機小屋へ向かった。', f => f.found && '十一時〜零時半、広間で桐生とカードをしていた。'],
};
const YUKI = window.YUKI = {
  PEOPLE: YK_PEOPLE, ORDER: YK_ORDER, ALIAS: YK_ALIAS, portrait: ykPortrait,
  memoAdd: {}, deadIf: { takamiya: f => f.found },
  /* 入力文字列に含まれる人物を返す（表記ゆれ：漢字・ひらがな・カタカナ・姓のみ・名のみ） */
  whoIn(a) {
    const norm = Nazo.helpers.norm, n = norm(a), raw = a.normalize('NFKC');
    return Object.keys(YK_ALIAS).filter(k => YK_ALIAS[k].some(w => n.includes(norm(w)) || raw.includes(w)));
  },
  sameSet(a, ids) { const w = YUKI.whoIn(a); return w.length === ids.length && ids.every(i => w.includes(i)); },
  memo(id, f) {
    return [...YK_MEMO[id], ...(YUKI.memoAdd[id] || [])].map(fn => fn(f)).filter(Boolean).map(t => '・' + t).join('\n');
  },
  setClock(api, h, m) {
    const hh = api.$('ykHour'), mm = api.$('ykMin');
    if (!hh) return;
    hh.setAttribute('transform', `rotate(${(h % 12) * 30 + m * .5} 945 320)`);
    mm.setAttribute('transform', `rotate(${m * 6} 945 320)`);
  },
  /* 進行に合わせて背景を整える */
  paint(api) {
    const f = api.flags, $ = api.$;
    $('ykEnv').style.opacity = f.blackout ? 0 : 1;
    const night = (f.ph || 1) >= 2;
    $('ykNight').setAttribute('opacity', night ? ((f.ph || 1) >= 5 ? .38 : .22) : 0);
    $('ykSkyNight').setAttribute('opacity', night ? 1 : 0);
    if (f.clock) YUKI.setClock(api, f.clock[0], f.clock[1]);
  },
  dark(api, on) { api.$('ykDark').setAttribute('opacity', on ? .9 : 0); api.$('ykFlame').style.opacity = on ? .35 : 1; },
};

/* ============ パネル（手がかりの絵） ============ */
const ykPaper = (inner, cls = '') => `<div class="ykPaper ${cls}">${inner}</div>`;

function ykPeoplePanel(api) {
  const f = api.flags;
  return `<div class="ykPpl">${YK_ORDER.map(id => {
    const p = YK_PEOPLE[id], dead = YUKI.deadIf[id] && YUKI.deadIf[id](f);
    return `<div class="ykP${dead ? ' dead' : ''}">${ykPortrait(id)}<b>${p.name}</b><span>${p.role}${dead ? '・故人' : ''}</span></div>`;
  }).join('')}</div><div class="cap">人物メモ（くわしくは手がかり帳）</div>`;
}

function ykFloor2(f, compact) {
  const N = [[201, 50], [202, 117], [203, 184], [204, 251]], S = [[205, 50], [206, 117], [207, 184]];
  const who = { 201: '森下', 202: '早瀬', 203: '雪乃', 204: '真壁', 205: '黒川', 206: '桐生', 207: '日向' };
  const room = (no, x, y) => `<rect x="${x}" y="${y}" width="67" height="50" class="ykRm${f.roomsDone && no === 203 ? ' hl' : ''}"/>
    <text x="${x + 33.5}" y="${y + (f.roomsDone ? 22 : 30)}" class="ykNo">${no}</text>
    ${f.roomsDone ? `<text x="${x + 33.5}" y="${y + 40}" class="ykWho">${who[no]}</text>` : ''}`;
  return `<svg viewBox="0 0 380 152" class="ykPlan">
    <text x="190" y="9" class="ykTiny">▲ 北（谷側）</text>
    <rect x="10" y="38" width="40" height="76" class="ykSt"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="12" x2="48" y1="${46 + i * 11}" y2="${46 + i * 11}" class="ykStl"/>`).join('')}
    <text x="30" y="128" class="ykTiny">表階段</text>
    <rect x="50" y="62" width="268" height="28" class="ykCor"/><text x="184" y="80" class="ykTiny">廊下</text>
    ${N.map(([no, x]) => room(no, x, 12)).join('')}
    ${S.map(([no, x]) => room(no, x, 90)).join('')}
    <rect x="251" y="90" width="67" height="50" class="ykRm dim"/><text x="284.5" y="120" class="ykTiny">物置</text>
    <rect x="318" y="38" width="52" height="76" class="ykSt"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="320" x2="368" y1="${46 + i * 11}" y2="${46 + i * 11}" class="ykStl"/>`).join('')}
    <text x="344" y="128" class="ykTiny">裏階段</text>
    ${compact ? '' : `<text x="344" y="140" class="ykTiny">（書斎へ）</text>`}
  </svg>`;
}
function ykFloor1() {
  return `<svg viewBox="0 0 380 200" class="ykPlan">
    <rect x="10" y="10" width="120" height="55" class="ykRm"/><text x="70" y="42" class="ykLb">書庫</text>
    <rect x="10" y="65" width="190" height="125" class="ykRm"/><text x="118" y="140" class="ykLb">広間</text>
    <rect x="60" y="62" width="26" height="6" class="ykDoor"/>
    <rect x="95" y="67" width="44" height="9" fill="#8a7a6a"/><text x="117" y="88" class="ykTiny">暖炉</text>
    <rect x="18" y="140" width="44" height="44" class="ykSt"/>${[0, 1, 2, 3].map(i => `<line x1="20" x2="60" y1="${148 + i * 10}" y2="${148 + i * 10}" class="ykStl"/>`).join('')}
    <text x="40" y="136" class="ykTiny">表階段</text>
    <rect x="200" y="100" width="100" height="30" class="ykCor"/><text x="250" y="119" class="ykTiny">東の廊下</text>
    <rect x="196" y="104" width="6" height="22" class="ykDoor"/>
    <rect x="200" y="130" width="100" height="60" class="ykRm"/><text x="250" y="166" class="ykLb">台所</text>
    <rect x="236" y="127" width="28" height="6" class="ykDoor"/>
    <rect x="238" y="187" width="24" height="6" class="ykDoor"/><text x="250" y="199" class="ykTiny">勝手口</text>
    <rect x="300" y="60" width="70" height="130" class="ykRm"/><text x="335" y="130" class="ykLb">書斎</text>
    <rect x="296" y="104" width="6" height="22" class="ykDoor"/>
    <rect x="366" y="80" width="8" height="70" fill="#9fc3e6"/><text x="335" y="160" class="ykTiny">東の窓→外</text>
    <rect x="300" y="10" width="70" height="50" class="ykSt"/>${[0, 1, 2, 3].map(i => `<line x1="302" x2="368" y1="${18 + i * 10}" y2="${18 + i * 10}" class="ykStl"/>`).join('')}
    <text x="335" y="8" class="ykTiny"> </text><text x="250" y="30" class="ykTiny">裏階段→</text><text x="250" y="44" class="ykTiny">（2F東端へ）</text>
    <rect x="322" y="57" width="26" height="6" class="ykDoor"/>
  </svg>`;
}

const YK_PANELS = {
  people: ykPeoplePanel,
  envelope: () => `<svg viewBox="0 0 320 190" width="min(78vw,320px)" style="display:block">
      <rect x="10" y="10" width="300" height="170" rx="4" fill="#f4efe4"/>
      <path d="M10 10 L160 100 L310 10" fill="none" stroke="#d6ccb6" stroke-width="2"/>
      <circle cx="262" cy="46" r="24" fill="none" stroke="#7a6a8a" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="262" y="43" text-anchor="middle" font-size="9" fill="#7a6a8a">冬霧</text><text x="262" y="56" text-anchor="middle" font-size="9" fill="#7a6a8a">12.21</text>
      <text x="160" y="136" text-anchor="middle" font-size="26" fill="#2a1d18" font-family="Shippori Mincho,serif" letter-spacing="2">83・22・55 様</text>
      <text x="160" y="164" text-anchor="middle" font-size="11" fill="#7a6a5a" font-family="Shippori Mincho,serif">白鷺荘　御中</text>
      <circle cx="160" cy="100" r="15" fill="#a81f2e"/><text x="160" y="105" text-anchor="middle" font-size="14" fill="#f4d9c0" font-family="serif">鷺</text>
    </svg><div class="cap">七通目の封筒（差出人なし）</div>`,
  kaishi: () => ykPaper(`<h4>白鷺式暗号</h4>
      <p>例）<b>しらさぎ</b> ＝ <b>32・91・31・22</b></p>
      <p class="ykSm">※ 濁点・半濁点は省く　※ わ行は「10」と記す<br>※ <b>逆さ鷺</b>……二つの数字を入れ替えて記すこと</p>
      <table class="ykKana">${['あかさたなはまやらわ', 'いきしちにひみ　り　', 'うくすつぬふむゆる　', 'えけせてねへめ　れ　', 'おこそとのほもよろを'].map(r => `<tr>${[...r].map(c => `<td>${c.trim()}</td>`).join('')}</tr>`).join('')}</table>
      <p class="ykSm" style="text-align:right">― 会誌 第七号より（文・雪乃）</p>`),
  rooms: api => `${ykFloor2(api.flags, true)}
      ${api.flags.roomsDone ? '' : `<ul class="ykList ykSm">
        <li>灯「雪乃さんの部屋は、谷の見える北側」</li>
        <li>日向「雪乃ちゃんの部屋の、真向かい」</li>
        <li>早瀬「北側。雪乃の部屋の隣よ」</li>
        <li>真壁「裏階段のすぐ横を頼みました」</li>
        <li>森下「表の階段のすぐ横だ」</li>
        <li>黒川「南側だ」</li>
        <li>桐生「南側で、両隣が客室の部屋」</li></ul>`}
      <div class="cap">二階の見取り図（客室は七つ）</div>`,
  blackout: () => `<ul class="ykList">
        <li><b>黒川</b>「窓際から一歩も動いてない。真壁とチェスの途中だった」</li>
        <li><b>真壁</b>「駒を倒さないよう、二人で盤を押さえていました」</li>
        <li><b>桐生</b>「暖炉の前だ。火が弱くて手元しか見えなかったが、階段の下で日向さんがずっと小声で何か言っていた」</li>
        <li><b>日向</b>「階段の下に。暖炉の前に桐生さんの影がずっと見えていた。誰かが横を通って二階へ上がり、少しして下りてきた。甘い、バニラみたいな匂いがした」</li>
        <li><b>早瀬</b>「ソファから一歩も動いてないわよ。真っ暗で、自分の手も見えなかった」</li>
        <li><b>森下</b>「（停電の前に）外の発電機小屋へ行っていた」</li>
      </ul><div class="cap">停電（午後9時55分〜10時）の証言　／　灯とわたしは台所にいた</div>`,
  card: () => ykPaper(`<p>雪乃へ</p><p class="ykSm">逆さ鷺にて記す</p>
      <p class="ykCode">25・34・22・16</p><p class="ykCode">54・42・21・55・15・12</p>
      <p style="text-align:right">――父より</p>`, 'card') + `<div class="cap">七通目の封筒に入っていたカード</div>`,
  house: api => `<div class="ykHouse"><div><div class="ykFl">1階</div>${ykFloor1()}</div><div><div class="ykFl">2階</div>${ykFloor2(api.flags)}</div></div>
      <div class="cap">裏階段は、二階の東端と書斎の裏扉だけをつなぐ　／　東の廊下は台所の前を通る</div>`,
};

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'yuki',
  title: '雪の山荘、最後の招待状',
  titleHTML: '雪の山荘、<br>最後の招待状',
  label: '本格推理 謎解きノベル',
  minutes: '第1章 約30分（無料）',
  hashtag: '雪の山荘最後の招待状',
  clearTitle: '最後の招待状は、届けられた。',
  cardTitle: ['雪の山荘、', '最後の招待状'],
  cardTop: '#1c2232', cardBottom: '#0a0c14',
  workPage: '../../works/yuki.html',
  guideline: '../../streaming.html',
  saveVersion: 1,
  bg: YK_BG,
  chara: { name: '灯', ...YK_PEOPLE.akari.o },
  hub: 'hub', hubBgm: 'mystery',
  css: `
#ykSnow1{animation:ykFall1 7s linear infinite}#ykSnow2{animation:ykFall2 11s linear infinite}
@keyframes ykFall1{from{transform:translate(0,0)}to{transform:translate(-120px,700px)}}
@keyframes ykFall2{from{transform:translate(0,0)}to{transform:translate(-200px,700px)}}
#ykFlame{animation:ykFlick 1.6s ease-in-out infinite alternate;transition:opacity .4s}
@keyframes ykFlick{from{opacity:1}to{opacity:.78}}
#ykDark,#ykNight{transition:opacity .5s}
#panel{top:calc(max(12px,env(safe-area-inset-top)) + 46px);max-height:calc(100% - 300px);overflow-y:auto}
.ykPaper{background:#efe6d2;color:#2a1d18;border-radius:8px;padding:12px 16px;font-family:"Shippori Mincho",serif;width:min(80vw,380px);line-height:1.7;font-size:15px}
.ykPaper h4{font-size:16px;text-align:center;margin-bottom:6px;letter-spacing:.15em}
.ykPaper.card{background:#f6f1e6;text-align:center}
.ykCode{font-size:clamp(15px,4.4vw,20px);letter-spacing:.08em;font-weight:700;color:#3a2418}
.ykSm{font-size:12px;line-height:1.6}
.ykTbl{margin:4px auto 8px;border-collapse:collapse;font-size:14px}.ykTbl td,.ykTbl th{border:1px solid #cdbf9f;padding:2px 14px;text-align:center}
.ykDiary hr{border:none;border-top:1px dashed #b8a888;margin:8px 0}
.ykKana{margin:6px auto 0;border-collapse:collapse;font-size:12px}
.ykKana td{border:1px solid #cdbf9f;width:22px;height:19px;text-align:center}
.ykList{list-style:none;font-size:13px;line-height:1.6;width:min(84vw,460px);text-align:left}
.ykList li{padding:3px 0;border-bottom:1px dashed rgba(232,200,143,.25)}
.ykList b{color:var(--gold)}
.ykPlan{display:block;width:min(84vw,380px);background:#efe6d2;border-radius:6px;margin:0 auto}
.ykPlan text{font-family:"Zen Maru Gothic",sans-serif;text-anchor:middle;fill:#3a2a20}
.ykRm{fill:#f8f2e4;stroke:#6b5440;stroke-width:1.5}.ykRm.hl{fill:#f3d7d7}.ykRm.dim{fill:#ddd3c0}
.ykCor{fill:#e2d6bc;stroke:#6b5440;stroke-width:1}.ykSt{fill:#d9c9a8;stroke:#6b5440;stroke-width:1.2}.ykStl{stroke:#8a7458;stroke-width:1}
.ykDoor{fill:#c99a3a}
.ykNo{font-size:13px;font-weight:700}.ykWho{font-size:12px;fill:#8a2a2a !important}.ykLb{font-size:14px;font-weight:700}.ykTiny{font-size:10px}
.ykHouse{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:min(86vw,780px)}.ykHouse>div{flex:1 1 300px;max-width:380px}.ykHouse .ykPlan{width:100%}
.ykFl{font-size:12px;color:var(--gold);margin:2px 0}
.ykPpl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:min(86vw,460px)}
.ykP{display:flex;flex-direction:column;align-items:center;font-size:12px;line-height:1.3;text-align:center}
.ykP svg{width:100%;height:auto;background:radial-gradient(circle at 50% 40%,#4a3a48,#1c1420);border-radius:8px;border:1px solid var(--line)}
.ykP b{margin-top:3px;color:var(--gold);font-weight:700;white-space:nowrap;font-size:11.5px}.ykP span{font-size:10.5px;color:var(--ink-dim)}
.ykP.dead svg{filter:grayscale(1) brightness(.55)}
@media (max-width:640px){#panel{padding:10px 10px 8px}.ykList{font-size:12px}}
`,
  panels: YK_PANELS,
  notes: [
    { t: '人物メモ', pv: 'people', get p() { const f = Nazo.api.flags; return YK_ORDER.map(id => `【${YK_PEOPLE[id].name}】\n${YUKI.memo(id, f)}`).join('\n\n'); } },
    { if: f => f.envSeen, t: '七通目の封筒', pv: 'envelope', get p() { return '今朝、この山荘に届いた。差出人の名はない。\n消印は麓の冬霧郵便局。旦那様の指示で暖炉の上に置かれた。' + (Nazo.api.flags.addrDone ? '\n解けた：宛名は「ゆきの」――十年前に亡くなった雪乃。' : ''); } },
    { if: f => f.bookSeen, t: '会誌「白鷺式暗号」', pv: 'kaishi', p: '研究会の会誌第七号。雪乃が考えた暗号。\n最後のページには、部員たちを動物にたとえた落書き（名前の部分は破れて読めない）。' },
    { if: f => f.roomsHeard, t: '二階の部屋割り', pv: 'rooms', get p() { return Nazo.api.flags.roomsDone ? '解けた：201森下・202早瀬・203雪乃（空き部屋）・204真壁・205黒川・206桐生・207日向。' : '客室は七つ。204の向かいは物置。'; } },
    { if: f => f.dinner, t: '夕食での主人の言葉', p: '「この秋、私はあの子の言葉を見つけた」\n「明日の晩、雪乃自身の言葉で、あの夜のことを語ってもらう」\n「そのために、七通目の招待状を出した。雪乃に」\n午後8時、書斎へ。「用があれば呼び鈴を鳴らす。誰も来るな」' },
    { if: f => f.bHeard, t: '停電の夜', pv: 'blackout', get p() { return '午後9時50分、森下が外の発電機小屋へ。灯とわたしは台所へ。\n9時55分〜10時、停電。台所の前の廊下は誰も通らなかった。\n10時に灯りが戻ると、暖炉の上の封筒が消えていた。森下は10時10分に戻った。' + (Nazo.api.flags.hayaseOK ? '\n解けた：持ち去ったのは早瀬。202号室に隠していた（封蝋は割れていない）。' : ''); } },
    { if: f => f.cardSeen, t: '封筒の中のカード', pv: 'card', get p() { return Nazo.api.flags.cardOK ? '解けた：「にっきは　とけいのなか」（日記は時計の中）。\n中身を知っているのは、灯とわたしだけ。' : '旦那様から雪乃への、暗号のカード。'; } },
    { if: f => f.tea, t: '午後11時20分、扉越しの会話', p: '11時15分、書斎から呼び鈴。灯が手作りのゆずジャムでゆず茶を淹れた。\n11時20分、書斎の扉越しに旦那様と話した。\n「扉の前に置いておいてくれ」「……そうか。読めたか」\n「ならば明日の晩まで、広間の時計には誰も近づけないでくれ」\nトレイを扉の前に置き、11時22分に台所へ戻った。早瀬は11時10分〜0時、台所にいた。' },
    { if: f => f.found, t: '書斎の様子（午前0時30分）', p: '窓が開け放たれ、凍った夜気が流れ込んでいた。\n床に割れたカップとゆずの香り。旦那様の右の袖口が濡れていた。トレイは机の上。引き出しはすべて荒らされていた。\n窓枠の内側の雪は4センチ（森下が測定）。窓の外の雪に足跡はなかった。\n真壁の診断：「死後2時間半。亡くなったのは午後10時前後」' },
    { if: f => f.found, t: '山荘の見取り図', pv: 'house' },
    { if: f => f.aliOK, t: '午後10時前後に書斎へ行けた人', p: '早瀬（停電中に二階へ。裏階段から書斎へ行ける）と、森下（外にいた。窓から書斎へ行ける）。\nほかの人は、停電の間も広間にいたことを互いに証言している。' },
  ],
  setup(api) { YUKI.paint(api); YUKI.setClock(api, 15, 0); },
  onReset(api) { YUKI.dark(api, false); YUKI.paint(api); YUKI.setClock(api, 15, 0); },
  onContinue(api) { YUKI.dark(api, false); YUKI.paint(api); },
  drawCard(x) {
    // 封筒と雪
    x.save(); x.translate(930, 320); x.rotate(-.08);
    x.fillStyle = '#f4efe4'; x.fillRect(-170, -105, 340, 210);
    x.strokeStyle = '#cfc4ad'; x.lineWidth = 3; x.beginPath(); x.moveTo(-170, -105); x.lineTo(0, 10); x.lineTo(170, -105); x.stroke();
    x.fillStyle = '#a81f2e'; x.beginPath(); x.arc(0, 10, 26, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#f4d9c0'; x.font = '700 28px "Shippori Mincho", serif'; x.textAlign = 'center'; x.fillText('七', 0, 20);
    x.restore(); x.textAlign = 'left';
    x.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = 0; i < 60; i++) { x.beginPath(); x.arc(760 + (i * 67) % 400, (i * 131) % 630, 1.5 + i % 3, 0, Math.PI * 2); x.fill(); }
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    const clock = (h, m) => fx(() => { flags.clock = [h, m]; YUKI.setClock(api, h, m); });
    const ok = () => { Audio.sfx('correct'); flash(); };
    const has = s => !!(window.Nazo.api.hasScene ? window.Nazo.api.hasScene(s) : (window.Nazo.debug && window.Nazo.debug.scenes && window.Nazo.debug.scenes[s]));
    const raw = a => a.normalize('NFKC');

    /* 有料章の再開（つづきから）：購入済みなら章ファイルを読み込んで、その章のハブへ */
    const resume = {};
    [2, 3, 4, 5, 6].forEach(c => {
      resume['resume' + c] = [{ t: 'paywall', product: 'yuki', chapter: c, next: `ch${c}_hub`, title: `第${c}章`,
        text: `ここから先は製品版です。\n購入済みの方は「購入済みの方」から、続き（第${c}章）を遊べます。` }];
    });

    return {
      ...resume,
      /* ---- ハブ（進行に応じて行き先を切り替える） ---- */
      hub: [
        fx(() => { hidePanel(); save(); }),
        jump(f => {
          if (f.paidCh) { const s = `ch${f.paidCh}_hub`; return has(s) ? s : 'resume' + f.paidCh; }
          if (f.ch1done) return 'toCh2';
          return 'hub' + (f.ph || 1);
        }),
      ],

      /* ================= 到着 ================= */
      start: [
        fx(() => { Audio.play('night'); flags.ph = 1; flags.clock = [15, 0]; YUKI.paint(api); }),
        N('十二月二十三日、午後三時。\n冬霧岳の中腹に建つ山荘「白鷺荘」。'),
        N('わたしは管理人の代理として、\n三日間だけ、ここで働くことになっていた。'),
        N('窓の外は、白い闇。\n吹雪は昼過ぎから、強くなる一方だった。'),
        fx(() => api.showChara()),
        S('smile', 'はじめまして。秘書の白石灯です。\n吹雪の中、よく来てくださいました。'),
        S('normal', 'この山荘の主は、鷹宮玄一郎。\nむかし推理小説を書いていた方です。'),
        S('worry', '明日は、旦那様のひとり娘・雪乃さんの\n十回目の命日なんです。'),
        S('normal', '十年前の十二月二十四日の夜。雪乃さんは\nこの山荘を出て、崖の下で見つかりました。'),
        S('think', 'それで今夜、あの夜ここにいた方々を\n旦那様がお招きになったんです。'),
        S('normal', '招待客は六人。……でも、ひとつ\n気になることがあって。'),
        S('think', 'わたしがお出しした招待状は六通。\nなのに今朝、七通目が届いたんです。'),
        S('worry', '宛先は、この山荘。\n宛名は――数字だけ。'),
        fx(() => { showPanel('envelope'); flags.envSeen = true; }),
        N('灯さんが見せてくれた封筒には、\n「83・22・55 様」とだけ書かれていた。'),
        S('normal', '旦那様にお見せしたら、「暖炉の上に置いておけ」と。\nなぜか、怖いお顔をなさっていました。'),
        fx(() => hidePanel()),
        N('そのとき、玄関の扉が激しく鳴った。'),
        jump('arrive'),
      ],
      arrive: [
        fx(() => { Audio.play('mystery'); showPanel('people'); }),
        T('森下', 'ふう……ぎりぎりだったな。\n吊り橋の手前で、雪崩が道をふさいだ。'),
        T('森下', '雪上車でも、もう戻れない。\n少なくとも明後日まで、ここから出られないぞ。'),
        S('surprise', '電話も、さっきから通じないんです……。'),
        N('こうして白鷺荘は、雪の中の孤島になった。'),
        T('黒川', '黒川だ。小説を書いている。\n……管理人か。部屋に案内してくれ。'),
        T('真壁', '真壁です。外科医をしています。\n寒い中、ご苦労さまです。'),
        N('紺のセーターの医師は、雪に濡れた荷物を\n軽々と持ち上げた。'),
        T('早瀬', '早瀬美咲、雑誌の記者よ。\nへえ、ここが「あの」山荘なのね。'),
        N('彼女が横を通りすぎると、\n甘いバニラの香水が香った。'),
        T('桐生', '弁護士の桐生です。\n挨拶はけっこう。早く暖まりたい。'),
        T('日向', '……日向しずく、です。\n絵本を、描いています。'),
        N('彼女は廊下の奥の勝手口を見つめて、\n小さく震えていた。'),
        T('森下', '俺は森下。麓で山岳ガイドをやってる。\n……十年ぶりだな、この山荘も。'),
        S('normal', 'みなさん、十年前は大学のミステリ研究会の\n仲間だったそうです。雪乃さんも。'),
        S('worry', 'それが……旦那様の「お部屋割りのメモ」を\nわたし、なくしてしまって。'),
        S('think', 'みなさんの覚えている話から、\nどの部屋か割り出せないでしょうか。'),
        fx(() => { flags.met = true; }),
        jump('hub'),
      ],
      hub1: [
        { t: 'choice', prompt: 'どうする？', options: [
          { label: '🗝 部屋割りを推理する', to: 'rooms', if: f => !f.roomsDone },
          { label: '✉ 七通目の封筒を調べる', to: 'env', if: f => !f.addrDone },
          { label: '📚 書庫を調べる', to: 'library', if: f => !f.bookSeen },
          { label: '💬 灯と話す', to: 'talkA1' },
          { label: '👥 人物メモを見る', to: 'people' },
          { label: '🍽 夕食の支度をする', to: 'dinner', if: f => f.roomsDone && f.addrDone },
        ]},
      ],
      people: [
        fx(() => showPanel('people')),
        N('招待客は六人。それに旦那様と灯さん。\nこの人物メモは、手がかり帳でも見返せる。'),
        jump('hub'),
      ],
      talkA1: [
        S('normal', 'わたしは三年前から、ここで働いています。\n雪乃さんには、お会いしたことがないんです。'),
        S('smile', 'でも旦那様は毎朝、暖炉の上の肖像画に\n「おはよう」っておっしゃるんですよ。'),
        S('smile', 'わたしの趣味はジャム作りで……\n今年のゆずジャムは、皮たっぷりの自信作です。'),
        S('think', '……それにしても、七通目の封筒。\n誰が、何のために出したんでしょう。'),
        jump('hub'),
      ],

      /* ---- 謎1：部屋割り ---- */
      rooms: [
        fx(() => { Audio.play('tense'); showPanel('rooms'); }),
        when(f => f.roomsHeard, 'roomsQ', 'roomsTalk'),
      ],
      roomsTalk: [
        S('normal', '二階の客室は七つ。\nみなさんに、覚えていることを聞きました。'),
        T('森下', '俺は表の階段のすぐ横だ。\n夜中に見回りに出るからな。'),
        T('真壁', '私は裏階段のすぐ横をお願いしました。\n朝が早いもので。'),
        T('早瀬', '北側よ。雪乃の部屋の隣。\n……夜中に物音がしたら、いやだなあ。'),
        T('日向', 'わたしは……雪乃ちゃんの部屋の、\nちょうど真向かいです。'),
        T('黒川', '南側だ。それ以上は覚えてない。'),
        T('桐生', '南側で、両隣が客室の部屋だったはずです。'),
        S('normal', '雪乃さんの部屋は、谷の見える北側。\nそれだけは、旦那様から聞いています。'),
        S('think', '十年前のまま残してある、\n「七番目の部屋」です。'),
        fx(() => { flags.roomsHeard = true; }),
        jump('roomsQ'),
      ],
      roomsQ: [
        { t: 'input', id: 'rooms', prompt: '雪乃さんの部屋は何号室？', inputmode: 'numeric',
          check: a => digits(a) === '203' || /二[〇○零]三|二百三/.test(raw(a)),
          near: a => ({
            201: ['think', '201号室だと……森下さんの「表階段のすぐ横」が\nどちらも埋まってしまいます。'],
            202: ['think', '202号室だと、日向さんは真向かいの206。\nでも、桐生さんの条件に合う部屋も206だけ……。'],
            204: ['think', '204号室の真向かいは物置です。\n日向さんの「真向かい」に合いません。'],
            205: ['worry', '雪乃さんの部屋は北側のはずです。'], 206: ['worry', '雪乃さんの部屋は北側のはずです。'], 207: ['worry', '雪乃さんの部屋は北側のはずです。'],
          })[digits(a)] || null,
          hints: [
            '日向さんは「真向かい」。北側で、向かいに\n客室があるのは201・202・203だけです。',
            '201なら森下さんの入る部屋がなくなる。\n202なら、桐生さんと日向さんが206で重なる。',
            '残るのは一つ。日向さんは207、桐生さんは206、\n真壁さんは裏階段横の204になります。',
          ],
          wrong: ['うーん、条件に合わないみたいです。', 'もう一度、見取り図と照らし合わせてみましょう。'],
          ok: 'roomsOK' },
      ],
      roomsOK: [
        fx(() => { ok(); flags.roomsDone = true; showPanel('rooms'); }),
        S('surprise', '203号室……！ これで全部、埋まりました。', 'bounce'),
        S('normal', '201森下さん、202早瀬さん、204真壁さん。\n205黒川さん、206桐生さん、207日向さん。'),
        S('think', '雪乃さんの部屋は、早瀬さんと真壁先生の\nあいだ。……少し、落ち着かないですね。'),
        fx(() => Audio.play('mystery')),
        jump('hub'),
      ],

      /* ---- 謎2：七通目の宛名 ---- */
      env: [
        fx(() => showPanel('envelope')),
        N('暖炉の上の、白い封筒。\n赤い封蝋には、翼を広げた鷺の紋。'),
        N('宛名は「83・22・55 様」。\n消印は、麓の冬霧郵便局。'),
        when(f => f.bookSeen, 'envQ', 'envNo'),
      ],
      envNo: [
        S('think', '二つずつの数字……暗号でしょうか。\n書庫に、研究会の古い会誌があったはずです。'),
        jump('hub'),
      ],
      envQ: [
        S('think', '会誌の「白鷺式暗号」で読めるかもしれません。'),
        { t: 'input', id: 'addr', prompt: '宛名の「83・22・55」が示す名前は？',
          check: a => norm(a).includes('ゆきの') || raw(a).includes('雪乃'),
          near: a => {
            const n = norm(a);
            if (n.startsWith('ゆき') || n.startsWith('ゆ')) return ['think', 'いい線です！ 残りの数字も、\n同じように読んでみて。'];
            if (n.length === 3) return ['think', '三文字なのは合っています。\n十の位と一の位が、何を表すか……。'];
            return null;
          },
          hints: [
            '会誌の例「しらさぎ＝32・91・31・22」。\n十の位と一の位は、それぞれ何？',
            '「し」は、さ行（3番目）の、い段（2番目）。\n十の位が「行」、一の位が「段」です。',
            '83は「や行のう段」、22は「か行のい段」、\n55は「な行のお段」。',
          ],
          wrong: ['人の名前には、ならないみたいです。', 'もう一度、会誌の例と比べてみましょう。'],
          ok: 'envOK' },
      ],
      envOK: [
        fx(() => { ok(); flags.addrDone = true; }),
        S('surprise', 'ゆ・き・の……雪乃さん！？', 'shake'),
        S('worry', '十年前に亡くなった人に、\n招待状が届いたっていうんですか……？'),
        fx(() => { hidePanel(); Audio.play('night'); }),
        N('招待客は六人。届いた招待状は、七通。\n七通目の客は――十年前に、死んでいた。'),
        jump('hub'),
      ],
      library: [
        fx(() => showPanel('kaishi')),
        N('書庫の棚に、色あせた冊子が並んでいる。\n『ミステリ研究会　会誌　第七号』'),
        N('「白鷺式暗号」と題されたページに、\n丸い文字で説明が書かれていた。'),
        S('smile', 'この丸い字、雪乃さんの字です。\n研究会の会長だったそうですよ。'),
        N('最後のページには、部員たちを動物にたとえた\n落書き。名前の部分は、破れて読めない。'),
        S('think', 'この暗号……封筒の数字と、\n同じ書き方かもしれません。'),
        fx(() => { flags.bookSeen = true; }),
        jump('hub'),
      ],
      kaishi2: [
        fx(() => showPanel('kaishi')),
        N('会誌の「白鷺式暗号」のページ。'),
        jump('hub'),
      ],

      /* ================= 夕食 ================= */
      dinner: [
        fx(() => { hidePanel(); flags.ph = 2; flags.dinner = true; flags.clock = [18, 30]; YUKI.paint(api); Audio.play('night'); }),
        N('午後六時半。広間の長いテーブルに、\n八つの席が用意された。'),
        N('上座に主人。左右に招待客が三人ずつ。\nそして末席に、誰も座らない席がひとつ。'),
        T('鷹宮', '……よく来てくれた。十年ぶりだな。'),
        N('鷹宮玄一郎。白髪の痩せた老人だが、\n眼鏡の奥の目だけが、異様に鋭い。'),
        fx(() => Audio.play('ending')),
        T('鷹宮', '十年前の明日の夜、雪乃はこの山荘を出て、\n二度と戻らなかった。'),
        T('鷹宮', '事故だと言われた。吹雪で道に迷い、\n崖から落ちたのだと。私も、そう信じようとした。'),
        T('鷹宮', 'だがこの秋、私はあの子の言葉を見つけた。'),
        N('暖炉の薪が、ぱちんと爆ぜた。'),
        T('鷹宮', '明日の晩。雪乃自身の言葉で、\nあの夜のことを語ってもらう。'),
        T('鷹宮', 'そのために、七通目の招待状を出した。\n――雪乃に、な。'),
        fx(() => Audio.play('tense')),
        N('カチャン、と誰かのグラスが鳴った。'),
        T('桐生', '……脅迫のおつもりですか、鷹宮さん。'),
        T('早瀬', '面白いじゃない。\n十年目の告発ってわけ？'),
        T('真壁', '先生、どうかお体に障りますから。'),
        N('真壁は穏やかに言い、\n紺のセーターの袖口を、そっと直した。'),
        T('日向', '……ゆきの、ちゃん……。'),
        N('黒川は黙ってワインをあおり、\n森下は腕を組んで、目を閉じていた。'),
        T('鷹宮', '私は書斎にいる。用があれば呼び鈴を鳴らす。\n……誰も、来るな。'),
        clock(20, 0),
        N('主人は東の廊下の奥、書斎へと消えた。\n午後八時のことだった。'),
        S('worry', '旦那様……。\nあんなお顔、はじめて見ました。'),
        jump('hub'),
      ],
      hub2: [
        { t: 'choice', prompt: '夜は長い。どうする？', options: [
          { label: '💬 早瀬と話す', to: 'talkH', if: f => !f.tH },
          { label: '💬 黒川と話す', to: 'talkK', if: f => !f.tK },
          { label: '💬 森下と話す', to: 'talkM', if: f => !f.tM },
          { label: '💬 日向と話す', to: 'talkS', if: f => !f.tS },
          { label: '👥 人物メモを見る', to: 'people' },
          { label: '⏳ 夜が更けるのを待つ', to: 'blackout' },
        ]},
      ],
      talkH: [
        T('早瀬', 'ねえ管理人さん、知ってる？\n黒川さんのデビュー作、この山荘が舞台なのよ。'),
        T('早瀬', '『白鷺館の殺人』。雪乃が死んだ翌年に出た本。\n……出来すぎだと思わない？'),
        T('早瀬', 'ついでに教えてあげる。真壁さんは雪乃の恋人、\nしずくは雪乃の大親友。いつも三人一緒だった。'),
        N('バニラの香水が、ふわりと香った。'),
        fx(() => { flags.tH = true; }), jump('hub'),
      ],
      talkK: [
        T('黒川', '管理人、ウイスキーはあるか。\n……書庫に？ そうか。'),
        T('黒川', 'あのじいさん、何を見つけたっていうんだ。\n雪乃の言葉だと？ くだらない。'),
        N('グラスを持つ黒川の手は、\nかすかに震えていた。'),
        fx(() => { flags.tK = true; }), jump('hub'),
      ],
      talkM: [
        T('森下', '雪が強いな。\n一時間に六センチってところだ。'),
        T('森下', '積雪計の記録は、毎時ちょうどにつけてる。\n山の人間の癖でな。'),
        T('森下', '……十年前、雪乃を見つけたのは俺だ。\n崖の下で、雪に埋もれてた。'),
        fx(() => { flags.tM = true; }), jump('hub'),
      ],
      talkS: [
        T('日向', '……管理人さん。勝手口は、\n夜、鍵をかけていますか？'),
        T('日向', '……いえ。なんでもないんです。\n十年前も、こんな吹雪でした。'),
        N('彼女の指先は、白くなるほど\n固く握りしめられていた。'),
        fx(() => { flags.tS = true; }), jump('hub'),
      ],

      /* ================= 停電 ================= */
      blackout: [
        fx(() => { flags.ph = 3; YUKI.paint(api); Audio.play('night'); }),
        clock(21, 30),
        N('午後九時半。暖炉の火の音と、\nチェスの駒を置く音だけが響いていた。'),
        N('窓際では黒川と真壁がチェス。桐生は暖炉の前。\n早瀬はソファ、日向は階段の下に座っていた。'),
        T('森下', '……灯りがちらつくな。\n発電機を見てくる。'),
        clock(21, 50),
        N('午後九時五十分。森下は懐中電灯を手に、\n外の発電機小屋へ向かった。'),
        S('normal', 'わたしたちは台所で、\nろうそくを用意しておきましょう。'),
        N('灯さんと台所へ。東の廊下は、\n台所の前を通って書斎まで続いている。'),
        clock(21, 55),
        fx(() => { Audio.play('tense'); YUKI.dark(api, true); }),
        N('午後九時五十五分――\nふっと、すべての灯りが消えた。'),
        S('surprise', 'きゃっ……！ 停電！？', 'shake'),
        N('手探りでろうそくに火をつけ、\n台所の扉の前から廊下を照らした。'),
        S('worry', '……誰も通りませんね。\n灯りが戻るまで、ここで待ちましょう。'),
        clock(22, 0),
        fx(() => { YUKI.dark(api, false); flags.blackout = true; YUKI.paint(api); }),
        N('五分後。午後十時ちょうど。\n唐突に、灯りが戻った。'),
        N('広間へ戻ると、森下をのぞく全員が\nもとの場所にいた。――でも。'),
        S('surprise', '……ない。暖炉の上の封筒が、\nなくなってます！', 'shake'),
        T('桐生', '全員、動かないでいただきたい。\n停電の間、どこにいたか話してもらおう。'),
        jump('bTesti'),
      ],
      bTesti: [
        fx(() => showPanel('blackout')),
        T('黒川', '俺は窓際から一歩も動いてない。\n真壁とチェスの途中だったんだ。'),
        T('真壁', 'ええ。駒を倒さないよう、\n二人で盤を押さえていました。'),
        T('桐生', '暖炉の前だ。だが火が弱くて、\n自分の手元しか見えなかった。'),
        T('桐生', '……階段の下で、日向さんが\nずっと小声で何か言っていたな。'),
        T('日向', 'わたしは階段の下に……。暖炉の前に、\n桐生さんの影がずっと見えていました。'),
        T('日向', 'そのとき、誰かがわたしの横を通って\n二階へ上がっていったんです。'),
        T('日向', '少しして、また下りてきました。\n甘い……バニラみたいな匂いがしました。'),
        T('早瀬', 'あたしはソファから一歩も動いてないわよ。\n真っ暗で、自分の手も見えなかったもの。'),
        clock(22, 10),
        N('午後十時十分。\n森下が雪まみれで戻ってきた。'),
        T('森下', '発電機の燃料管が凍ってた。\n……なんだ、この空気は。'),
        fx(() => { flags.bHeard = true; }),
        jump('hub'),
      ],
      hub3: [
        { t: 'choice', prompt: '封筒を持ち去ったのは……？', options: [
          { label: '🧩 封筒を持ち去った人物を指摘する', to: 'bQ' },
          { label: '🗣 停電の証言を聞き直す', to: 'bTesti' },
          { label: '👥 人物メモを見る', to: 'people' },
        ]},
      ],
      bQ: [
        fx(() => { Audio.play('tense'); showPanel('blackout'); }),
        { t: 'input', id: 'black', prompt: '封筒を持ち去ったのは誰？',
          check: a => YUKI.sameSet(a, ['hayase']) || YUKI.sameSet(raw(a).replace(/^(わたし|私|僕|ぼく|俺|おれ|自分|じぶん)(は|が)/, ''), ['hayase']),
          near: a => {
            const w = YUKI.whoIn(a);
            if (w.includes('hayase')) return ['think', '名前は、ひとりだけ答えてください。'];
            if (w.includes('hinata')) return ['think', '日向さんは、横を通った人の「匂い」を\n覚えていました。その匂い、どこかで……。'];
            if (w.includes('kiryu')) return ['think', '桐生さんは暖炉の前。でも、手がかりは\n日向さんの証言のほうにありそうです。'];
            if (w.includes('kurokawa') || w.includes('makabe')) return ['think', 'お二人は盤を押さえていたと、\nお互いに証言しています。'];
            if (w.includes('morishita')) return ['think', '森下さんは、そのとき外にいました。'];
            if (w.includes('akari') || w.includes('me')) return ['worry', 'わたしたちは、台所にいましたよ！'];
            return null;
          },
          hints: [
            '日向さんの証言。横を通った人には、\nある「特徴」がありました。',
            '甘いバニラの香り。人物メモを見て。\n香水をつけていたのは……？',
            '香水の人は、ソファから「動いていない」と\n言った人。その証言が嘘なんです。',
          ],
          wrong: ['その人だという根拠が、見つかりません。', '証言をもう一度、読み比べてみましょう。'],
          ok: 'bOK' },
      ],
      bOK: [
        fx(() => { ok(); flags.hayaseOK = true; hidePanel(); }),
        S('think', '日向さんの横を通った人は、バニラの香り。\nその香水をつけているのは――早瀬さんです。'),
        T('早瀬', '……はいはい、降参。\nこの香水、気に入ってたのになあ。'),
        T('早瀬', '記者の性ってやつよ。十年目の告発なんて、\n指をくわえて見てられないでしょ。'),
        T('早瀬', '停電と同時に封筒をつかんで、二階の部屋へ。\n隠して、すぐ下りてきたわ。'),
        T('早瀬', 'でも、開けてないわよ。\n封蝋を見ればわかるでしょ。'),
        N('早瀬が202号室から持ってきた封筒の封蝋は、\n割れずにきれいに残っていた。'),
        S('normal', 'この封筒は、わたしが預かります。\n旦那様には、明日の朝ご報告しますね。'),
        clock(22, 40),
        N('午後十一時前。招待客たちは部屋へ引き上げ、\n桐生と森下だけが、広間でカードを始めた。'),
        T('黒川', '俺は書庫で飲む。誰も来るなよ。'),
        jump('kitchen'),
      ],

      /* ================= 台所：カードの暗号 ================= */
      kitchen: [
        fx(() => { flags.ph = 4; YUKI.paint(api); Audio.play('night'); }),
        clock(22, 45),
        N('午後十時四十五分。台所。'),
        S('think', '……旦那様は、昼間こうおっしゃいました。\n「あの封筒に何かあったら、中を確かめてくれ」'),
        S('worry', '開けてみましょう。\nなんだか、胸騒ぎがするんです。'),
        N('封蝋を割ると、一枚のカードが出てきた。'),
        fx(() => { showPanel('card'); flags.cardSeen = true; }),
        N('『雪乃へ　逆さ鷺にて記す』\n並んでいるのは、またしても数字だった。'),
        S('think', '「逆さ鷺」……会誌に、\n何か書いてありましたね。'),
        jump('cardQ'),
      ],
      hub4: [
        { t: 'choice', prompt: 'カードの暗号を解こう。', options: [
          { label: '🔐 カードの暗号を解く', to: 'cardQ' },
          { label: '📚 会誌のページを見る', to: 'kaishi2' },
          { label: '👥 人物メモを見る', to: 'people' },
        ]},
      ],
      cardQ: [
        fx(() => { Audio.play('tense'); showPanel('card'); }),
        { t: 'input', id: 'card', prompt: 'カードには何と書かれている？（ひらがなで）',
          check: a => norm(a).includes('とけい') || raw(a).includes('時計'),
          near: a => {
            const n = norm(a);
            if (n.includes('にっき') || n.includes('につき') || raw(a).includes('日記')) return ['think', '「日記は」……その先は？\n最後まで読んでみて。'];
            if (n.startsWith('こせ') || n.startsWith('こ')) return ['think', 'その読み方だと、意味が通りません。\n「逆さ」の意味を、会誌で確かめて。'];
            return null;
          },
          hints: [
            '会誌の注意書き。「逆さ鷺」は、\n二つの数字を入れ替えて記すこと。',
            'だから「25」は「52」として読みます。\nな行の、い段で「に」。',
            '前半は「に・っ（つ）・き・は」。\n後半は「と・け・い・の・な・か」。',
          ],
          wrong: ['意味のある文に、なっていないみたいです。', '数字を一つずつ、確かめてみましょう。'],
          ok: 'cardOK' },
      ],
      cardOK: [
        fx(() => { ok(); flags.cardOK = true; hidePanel(); }),
        S('surprise', '「日記は、時計の中」……！', 'bounce'),
        S('think', '「明日の晩、雪乃自身の言葉で」って……\n雪乃さんの、日記のことだったんですね。'),
        S('worry', 'このことは、まだ誰にも言わないでおきましょう。\nわたしたち二人だけの秘密です。'),
        clock(23, 10),
        N('午後十一時十分。台所の扉が開いた。'),
        T('早瀬', '……さっきはごめんなさい。\nお詫びに、皿洗いくらい手伝わせて。'),
        N('早瀬はそのまま、灯さんと話しこんだ。'),
        clock(23, 15),
        fx(() => Audio.sfx('tick')),
        N('午後十一時十五分。呼び鈴盤の\n「書斎」の札が、ことりと落ちた。'),
        S('surprise', '旦那様がお呼びです。\n……ゆず茶を、ですって。'),
        S('normal', '夜はいつも珈琲なのに。ゆず茶は、\n雪乃さんの大好物だったそうです。'),
        S('smile', 'わたしの手作りジャムで淹れますね。\n皮がたっぷり入った、自慢のゆず茶です。'),
        N('湯気の立つカップをトレイに載せ、\nわたしは東の廊下を書斎へ向かった。'),
        clock(23, 20),
        fx(() => Audio.play('night')),
        N('午後十一時二十分。\n書斎の扉を、ノックする。'),
        T('鷹宮', '……誰だ。'),
        N('「管理人です。ゆず茶をお持ちしました」'),
        T('鷹宮', 'ああ……扉の前に置いておいてくれ。'),
        N('「七通目の封筒は、無事に戻りました。\n　中のカードも、灯さんと読みました」'),
        T('鷹宮', '……そうか。読めたか。'),
        T('鷹宮', 'ならば明日の晩まで、広間の時計には\n誰も近づけないでくれ。頼んだぞ。'),
        N('トレイを扉の前に置いて、台所へ戻った。\n午後十一時二十二分。早瀬は、まだそこにいた。'),
        fx(() => { flags.tea = true; }),
        clock(0, 0),
        N('零時。早瀬は「おやすみ」と\n二階へ戻っていった。'),
        S('normal', '零時半になったら、見回りに行きましょう。\n管理人さんの、最初のお仕事です。'),
        jump('found'),
      ],

      /* ================= 発見 ================= */
      found: [
        clock(0, 30),
        fx(() => { flags.ph = 5; YUKI.paint(api); Audio.play('tense'); }),
        N('午前零時三十分。広間では、\n桐生と森下がまだカードを続けていた。'),
        N('東の廊下の奥。書斎の扉の下から、\n凍るような冷気が漏れている。'),
        N('……扉の前に置いたはずのトレイが、ない。'),
        S('worry', '旦那様……？ 失礼します！'),
        fx(() => flash()),
        N('書斎は、凍えるほど寒かった。\n窓が開け放たれ、凍った夜気が流れ込んでいる。'),
        N('机のそばに、鷹宮玄一郎が\nうつ伏せに倒れていた。'),
        S('surprise', '旦那様っ！！', 'shake'),
        N('床には割れたカップ。ゆずの甘い香り。\n旦那様の右の袖口が、ぐっしょり濡れている。'),
        N('トレイは机の上。引き出しはすべて開けられ、\n書類が床に散らばっていた。'),
        N('窓枠の内側に、雪が白く積もっている。\n窓の外の雪は、なめらかなまま。足跡はない。'),
        T('森下', 'どうした！ ……っ、こいつは。'),
        T('森下', '窓枠の雪、四センチ。……閉めるぞ。\n記録は取った。山の人間の癖だ。'),
        N('悲鳴を聞きつけ、二階から招待客たちが\n表の階段を駆け下りてきた。'),
        N('真壁は、グレーのカーディガンを\n羽織っていた。'),
        N('黒川は書庫から、\nウイスキーの匂いをさせて現れた。'),
        T('真壁', 'どいてください。医者です。'),
        N('真壁は旦那様の首筋に指を当て、\n腕や顎を確かめると、静かに首を振った。'),
        T('真壁', '……亡くなっています。\n後頭部を、何か重いもので殴られている。'),
        T('真壁', '体の冷え方と、硬直の具合から見て……\n死後二時間半といったところでしょう。'),
        T('真壁', '亡くなったのは、午後十時前後です。'),
        fx(() => { flags.found = true; }),
        T('桐生', '午後十時……停電の時刻か。'),
        T('桐生', 'その時刻に、書斎へ行けたのは誰か。\n見取り図で確かめようじゃないか。'),
        S('think', '書斎への道は三つ。東の廊下か、\n二階からの裏階段か……外の窓。'),
        jump('aliQ'),
      ],
      hub5: [
        { t: 'choice', prompt: '午後十時前後に、書斎へ行けたのは……？', options: [
          { label: '🧩 書斎へ行けた人物を考える', to: 'aliQ' },
          { label: '🔎 書斎の様子を思い出す', to: 'study' },
          { label: '🗣 停電の証言を見返す', to: 'bTesti2' },
          { label: '👥 人物メモを見る', to: 'people' },
        ]},
      ],
      study: [
        N('割れたカップ、ゆずの香り、濡れた袖口。\n机の上のトレイ。荒らされた引き出し。'),
        N('開け放たれた窓。窓枠の雪は四センチ。\n窓の外に、足跡はなかった。'),
        jump('hub'),
      ],
      bTesti2: [
        fx(() => showPanel('blackout')),
        N('停電の間、広間の人々は互いの姿や声を\n確かめあっていた。――ひとりを除いて。'),
        N('わたしたちは台所の前で、\n東の廊下を見ていた。誰も通らなかった。'),
        jump('hub'),
      ],
      aliQ: [
        fx(() => { Audio.play('tense'); showPanel('house'); }),
        { t: 'input', id: 'ali', prompt: '午後十時前後に、書斎へ行けた可能性があるのは誰？（ふたり）',
          check: a => YUKI.sameSet(a, ['hayase', 'morishita']) || YUKI.sameSet(raw(a).replace(/^(わたし|私|僕|ぼく|俺|おれ|自分|じぶん)(は|が)/, ''), ['hayase', 'morishita']),
          near: a => {
            const w = YUKI.whoIn(a);
            if (w.includes('akari') || w.includes('me')) return ['worry', 'わたしたちは、台所で一緒でしたよ！'];
            const bad = w.filter(x => !['hayase', 'morishita'].includes(x));
            if (bad.length) return ['think', `${YK_PEOPLE[bad[0]].name.split(' ')[0]}さんは停電の間、広間にいたと\n別の人が証言しています。`];
            if (w.length === 1) return ['think', 'ひとりは合っています。\nもうひとり、いるはずです。'];
            return null;
          },
          hints: [
            '停電の間、広間の人たちは互いに証言しあっています。\n広間に「いなかった」のは？',
            '東の廊下は、わたしたちが台所から見ていました。\n残る道は、二階の裏階段か、外の窓。',
            '停電の間に二階へ上がった人と、\nそのとき外にいた人。ふたりです。',
          ],
          wrong: ['その組み合わせだと、道がつながりません。', '見取り図で、道をたどってみましょう。'],
          ok: 'aliOK' },
      ],
      aliOK: [
        fx(() => { ok(); flags.aliOK = true; hidePanel(); }),
        S('think', '早瀬さんは停電の間に、二階へ。\n二階の東端には、書斎へ下りる裏階段があります。'),
        S('think', '森下さんは外の発電機小屋へ。\n外からなら、書斎の窓に行けます。'),
        T('早瀬', 'ちょっと待ってよ！ 二階には行ったけど、\n封筒を隠して、すぐ戻ったわ！'),
        T('森下', '俺は発電機を直してた。\n窓の外の雪に、足跡はなかったろう。'),
        T('桐生', '二時間半も降れば、足跡など雪が消す。\n……疑わしいのは、この二人だ。'),
        N('広間の空気が、きしむように張りつめた。'),
        fx(() => Audio.play(null)),
        N('――でも。何かが、おかしい。'),
        N('午後十一時二十分。わたしは確かに、\nあの扉越しに、旦那様と話している。'),
        { t: 'choice', prompt: '', options: [{ label: '💬 そのことを、皆に話す', to: 'hook' }] },
      ],
      hook: [
        N('「十一時二十分に、わたしは書斎の前で、\n　旦那様の声を聞いています」'),
        fx(() => Audio.play('tense')),
        N('広間が、しんと静まりかえった。'),
        T('桐生', '……ならば、答えは一つだ。'),
        T('桐生', 'その声は、旦那様ではない。\n死体のそばで、主人になりすました誰かだ。'),
        T('真壁', '午後十時に亡くなっていたのは間違いない。\n……医者として、断言します。'),
        T('日向', '雪乃ちゃんが……呼んだのよ。\nあの子が、七通目の招待状で……。'),
        S('worry', '（……でも、あの声は。たしかに――）'),
        N('招待客は六人。届いた招待状は、七通。'),
        N('そして、死んだはずの男が――\n扉の向こうで、答えた。'),
        fx(() => { flags.ch1done = true; save(); }),
        jump('toCh2'),
      ],
      toCh2: [
        { t: 'paywall', product: 'yuki', chapter: 2, next: 'ch2_start', title: '第2章　扉の向こうの声',
          text: '死亡推定時刻は、午後十時。\nけれど午後十一時二十分、扉の向こうで主人は確かに答えた。\n\n死者の声の正体は。荒らされた書斎で、犯人は何を探していたのか。\n凍える書斎に残された手がかりから、あの夜の「本当の時刻」に迫る――。\n\n第2章からは製品版（全6章・約2〜3時間）でお楽しみいただけます。' },
      ],
    };
  },
});

