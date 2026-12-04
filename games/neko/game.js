/* ねこの町の失くしもの — シナリオ */

/* ============ 背景：夕方の坂の町（1600x900） ============ */
function makeBG() {
  const walls = ['#f3d9b1', '#ecc9a0', '#f6e2c4', '#e6bf97', '#f0d3b8'];
  const roofs = ['#b5523b', '#4f6d8f', '#7a4a6b', '#a0603a', '#5d7a5a'];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const house = (x, y, w, h, wall, roof, lit) => {
    const r = 30 + w * .08;
    let s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h + 40}" fill="${wall}"/>`;
    s += `<polygon points="${x - 16},${y - h + 2} ${x + 14},${y - h - r} ${x + w - 14},${y - h - r} ${x + w + 16},${y - h + 2}" fill="${roof}"/>`;
    s += `<rect x="${x - 16}" y="${y - h}" width="${w + 32}" height="6" fill="rgba(0,0,0,.18)"/>`;
    const wx = x + w * .22, wy = y - h * .7;
    s += `<rect x="${wx}" y="${wy}" width="${w * .24}" height="${h * .3}" rx="3" fill="${lit ? '#ffd27a' : '#7d5a6e'}"/>`;
    s += `<rect x="${x + w * .58}" y="${wy}" width="${w * .22}" height="${h * .3}" rx="3" fill="${lit && rnd() > .4 ? '#ffe2a0' : '#8a6676'}"/>`;
    return s;
  };
  // 奥の家並み（坂の上へ、右上がり）
  let far = '';
  for (let x = -40; x < 1640; x += 70 + rnd() * 30) {
    const y = 600 - x * .16, w = 50 + rnd() * 40, h = 36 + rnd() * 30;
    far += `<rect x="${x}" y="${y - h}" width="${w}" height="${h + 200}" fill="#a86f86"/>
      <polygon points="${x - 8},${y - h} ${x + w / 2},${y - h - 22} ${x + w + 8},${y - h}" fill="#8a5574"/>
      ${rnd() > .45 ? `<rect x="${x + w * .35}" y="${y - h * .6}" width="${w * .25}" height="${h * .3}" fill="#ffd99a" opacity=".85"/>` : ''}`;
  }
  // 手前の家並み
  let mid = '';
  for (let i = 0, x = -60; x < 1660; i++) {
    const w = 120 + rnd() * 60, h = 90 + rnd() * 50, y = 790 - x * .17;
    mid += house(x, y, w, h, walls[i % walls.length], roofs[(i * 3) % roofs.length], rnd() > .25);
    x += w + 26 + rnd() * 20;
  }
  // 石段
  let steps = '';
  for (let k = 0; k < 14; k++) {
    const t = k / 14, y = 900 - t * 300, xl = 560 + t * 560, xr = 900 + t * 300;
    steps += `<line x1="${xl}" y1="${y}" x2="${xr}" y2="${y}" stroke="#b08d73" stroke-width="3"/>`;
  }
  // 塀の上の黒猫（シルエット）
  const kuro = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M30 0 Q40 -30 25 -60" stroke="#241c26" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M-30 0 Q-34 -50 0 -54 Q34 -50 30 0Z" fill="#241c26"/>
    <path d="M-24 -62 Q-26 -96 0 -96 Q26 -96 24 -62 Q20 -42 0 -42 Q-20 -42 -24 -62Z" fill="#241c26"/>
    <path d="M-22 -80 L-22 -108 L-6 -94Z M22 -80 L22 -108 L6 -94Z" fill="#241c26"/>
    <ellipse cx="-9" cy="-72" rx="4" ry="5" fill="#f5cd52"/><ellipse cx="9" cy="-72" rx="4" ry="5" fill="#f5cd52"/></g>`;
  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="nkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5a9c"/><stop offset=".38" stop-color="#d9849a"/><stop offset=".7" stop-color="#f7a96b"/><stop offset="1" stop-color="#ffd590"/></linearGradient>
    <radialGradient id="nkSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#ffe09a" stop-opacity=".9"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
    <radialGradient id="nkLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <radialGradient id="nkVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#2a0f22" stop-opacity="0"/><stop offset="1" stop-color="#2a0f22" stop-opacity=".55"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#nkSky)"/>
  <circle cx="1180" cy="330" r="230" fill="url(#nkSun)"/>
  <circle cx="1180" cy="330" r="66" fill="#fff2c8"/>
  <g fill="#ffd2c0" opacity=".55"><ellipse cx="380" cy="170" rx="150" ry="22"/><ellipse cx="480" cy="150" rx="90" ry="18"/><ellipse cx="900" cy="110" rx="130" ry="16"/><ellipse cx="1420" cy="200" rx="120" ry="18"/></g>
  <path d="M0 470 Q300 380 640 430 T1250 360 T1600 330 V900 H0Z" fill="#b77a96" opacity=".6"/>
  ${far}
  ${mid}
  <!-- 石段 -->
  <polygon points="560,900 900,900 1200,600 1120,600" fill="#d9bc9f"/>
  ${steps}
  <!-- 電柱と電線 -->
  <rect x="1322" y="300" width="16" height="560" fill="#5a4048"/>
  <rect x="1290" y="330" width="80" height="8" fill="#5a4048"/>
  <path d="M0 360 Q660 440 1330 334 M1330 334 Q1480 360 1600 340" stroke="#4a3440" stroke-width="2.5" fill="none"/>
  <path d="M0 390 Q660 470 1330 352" stroke="#4a3440" stroke-width="2" fill="none"/>
  <!-- 屋根の上の猫 -->
  ${kuro(1240, 445, .55).replace(/#241c26/g, '#6b4a5e').replace(/#f5cd52/g, '#ffe08a')}
  <!-- 看板：ゆ（銭湯）と本 -->
  <g transform="translate(1000 560)"><rect x="0" y="0" width="54" height="70" rx="6" fill="#3f6f9a"/><text x="27" y="48" text-anchor="middle" font-size="40" fill="#fff6e4" font-family="serif">ゆ</text></g>
  <g transform="translate(420 600)"><rect x="0" y="0" width="40" height="90" rx="4" fill="#fff6e4" stroke="#7a4a3a" stroke-width="4"/><text x="20" y="58" text-anchor="middle" font-size="30" fill="#7a4a3a" font-family="serif">本</text></g>
  <!-- 街灯 -->
  <circle cx="1130" cy="560" r="70" fill="url(#nkLamp)"/>
  <rect x="1126" y="560" width="8" height="300" fill="#4a3440"/><rect x="1112" y="544" width="36" height="22" rx="6" fill="#ffe7a8"/>
  <!-- 塀と黒猫 -->
  <rect x="200" y="700" width="460" height="200" fill="#c9a27e"/>
  <rect x="190" y="688" width="480" height="18" rx="4" fill="#8a6a52"/>
  <g stroke="#b08a68" stroke-width="3">${[740, 790, 840].map(y => `<line x1="200" y1="${y}" x2="660" y2="${y}"/>`).join('')}
    ${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<line x1="${230 + c * 92 + (r % 2) * 46}" y1="${706 + r * 50}" x2="${230 + c * 92 + (r % 2) * 46}" y2="${740 + r * 50}"/>`).join('')).join('')}</g>
  ${kuro(330, 690, 1)}
  <!-- 花の鉢 -->
  <g transform="translate(1260 820)"><rect x="-26" y="0" width="52" height="40" rx="6" fill="#c46f4a"/><circle cx="-12" cy="-10" r="12" fill="#f08aa0"/><circle cx="10" cy="-16" r="12" fill="#ffd36e"/><circle cx="4" cy="-2" r="10" fill="#f6a0b6"/></g>
  <rect y="870" width="1600" height="30" fill="#7a5a5e"/>
  <rect width="1600" height="900" fill="url(#nkVig)"/>
</svg>`;
}

/* ============ 猫のイラスト（オリジナル） ============ */
let catN = 0;
function cat(o = {}) {
  const c = o.c || '#f6f1e7', ln = o.ln || '#4b3a33', w = o.w || 70, uid = 'nkc' + (++catN);
  const dark = !!o.dark, eyeC = o.eyeC || (dark ? '#f5cd52' : '#3a2b25');
  const head = 'M24 46 C24 22 76 22 76 46 C76 64 64 71 50 71 C36 71 24 64 24 46Z';
  const body = 'M30 114 C26 88 34 70 50 68 C66 70 74 88 70 114Z';
  const tail = o.tail === 'short' ? 'M66 108 Q80 110 81 100' : 'M66 110 Q96 112 94 84 Q93 66 82 60';
  const earL = 'M26 40 L27 11 L46 26Z', earR = 'M74 40 L73 11 L54 26Z';
  let pat = '', earLc = c, earRc = c, tailC = c;
  if (o.pat === 'tabby') {
    pat = `<path d="M44 29 L45 37 M50 27 L50 36 M56 29 L55 37 M31 86 Q38 88 40 94 M29 99 Q36 100 39 106 M69 86 Q62 88 60 94 M71 99 Q64 100 61 106 M25 47 L32 48 M75 47 L68 48" stroke="${o.p}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  } else if (o.pat === 'calico') {
    pat = `<ellipse cx="33" cy="34" rx="15" ry="13" fill="#e8954a"/><ellipse cx="70" cy="33" rx="12" ry="12" fill="#3b312d"/><ellipse cx="65" cy="96" rx="12" ry="15" fill="#e8954a"/><ellipse cx="34" cy="106" rx="9" ry="8" fill="#3b312d"/>`;
    earLc = '#e8954a'; earRc = '#3b312d'; tailC = '#e8954a';
  } else if (o.pat === 'hachi') {
    pat = `<path d="M50 38 L33 74 L67 74Z" fill="#fbf8f2"/><ellipse cx="50" cy="94" rx="12" ry="18" fill="#fbf8f2"/>`;
  } else if (o.pat === 'spot') {
    pat = `<ellipse cx="66" cy="34" rx="11" ry="10" fill="${o.p}"/><ellipse cx="36" cy="96" rx="9" ry="11" fill="${o.p}"/><ellipse cx="62" cy="84" rx="6" ry="5" fill="${o.p}"/>`;
    earRc = o.p;
  }
  const pupil = x => (eyeC !== '#3a2b25' ? `<ellipse cx="${x}" cy="47" rx="1.6" ry="4.2" fill="#1a1416"/>` : '') + `<circle cx="${x + 1.3}" cy="45" r="1.4" fill="#fff"/>`;
  const eyes = o.eye === 'happy'
    ? `<path d="M35 48 Q40 42 45 48 M55 48 Q60 42 65 48" stroke="${dark ? '#f5cd52' : ln}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : o.eye === 'sleepy'
      ? `<path d="M35 47 Q40 50 45 47 M55 47 Q60 50 65 47" stroke="${dark ? '#f5cd52' : ln}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="40" cy="47" rx="4.2" ry="5.2" fill="${eyeC}"/><ellipse cx="60" cy="47" rx="4.2" ry="5.2" fill="${eyeC}"/>${pupil(40)}${pupil(60)}`;
  const mc = dark ? '#c9bccb' : ln;
  return `<svg viewBox="0 0 100 120" width="${w}" height="${w * 1.2}" ${o.attrs || ''} class="nkcat">
    <defs><clipPath id="${uid}"><path d="${head}"/><path d="${body}"/></clipPath></defs>
    <path d="${tail}" stroke="${ln}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="${tail}" stroke="${tailC}" stroke-width="7.5" fill="none" stroke-linecap="round"/>
    <path d="${body}" fill="${c}" stroke="${ln}" stroke-width="2.4"/>
    <path d="${earL}" fill="${earLc}" stroke="${ln}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="${earR}" fill="${earRc}" stroke="${ln}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M30 35 L30.5 18 L41 28Z M70 35 L69.5 18 L59 28Z" fill="#f2b3b0" opacity="${dark ? .45 : .8}"/>
    <path d="${head}" fill="${c}"/>
    <g clip-path="url(#${uid})">${pat}</g>
    <path d="${head}" fill="none" stroke="${ln}" stroke-width="2.4"/>
    ${o.collar ? `<path d="M34 68 Q50 76 66 68" stroke="${o.collar}" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
    ${eyes}
    ${o.boss ? `<path d="M33 38 L46 42 M67 38 L54 42" stroke="${ln}" stroke-width="3" stroke-linecap="round"/>` : ''}
    <path d="M47.5 54 L52.5 54 L50 57Z" fill="#e88a8f"/>
    <path d="M50 57 Q47 61 44 59 M50 57 Q53 61 56 59" stroke="${mc}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M38 55 L21 52 M38 58 L21 61 M62 55 L79 52 M62 58 L79 61" stroke="${dark ? '#c9bccb' : '#8a7a72'}" stroke-width="1.1"/>
    <ellipse cx="42" cy="114" rx="7" ry="4" fill="${c}" stroke="${ln}" stroke-width="2"/><ellipse cx="58" cy="114" rx="7" ry="4" fill="${c}" stroke="${ln}" stroke-width="2"/>
  </svg>`;
}
function bell(w = 60, attrs = '') {
  const id = 'nkb' + (++catN);
  return `<svg viewBox="0 0 60 64" width="${w}" height="${w * 64 / 60}" ${attrs}>
    <defs><radialGradient id="${id}" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#f2c14a"/><stop offset="1" stop-color="#b9821e"/></radialGradient></defs>
    <path d="M30 14 Q16 2 12 12 Q16 18 30 14 Q44 18 48 12 Q44 2 30 14Z" fill="#e0503f" stroke="#a8322a" stroke-width="1.5"/>
    <path d="M30 14 L24 24 M30 14 L36 24" stroke="#e0503f" stroke-width="3"/>
    <circle cx="30" cy="40" r="19" fill="url(#${id})" stroke="#9a6a14" stroke-width="1.6"/>
    <path d="M12.5 40 L47.5 40" stroke="#9a6a14" stroke-width="2"/>
    <circle cx="30" cy="49" r="3.4" fill="#6a4410"/><path d="M30 49 L30 57" stroke="#6a4410" stroke-width="2.4"/>
  </svg>`;
}

/* 猫たちの見た目 */
const CATS = {
  kuro: { c: '#2c2730', ln: '#120e15', dark: true },
  tora: { c: '#f0a64e', pat: 'tabby', p: '#c46f22' },
  mugi: { c: '#ecd3a4', pat: 'tabby', p: '#c9a36a' },
  kuri: { c: '#a87650', pat: 'tabby', p: '#6e4a30' },
  pon: { c: '#fbf8f2', pat: 'spot', p: '#8d8f96' },
  tama: { c: '#fbf8f2', eyeC: '#6aa7d8' },
  goro: { c: '#9aa0a8', tail: 'short' },
  hachi: { c: '#2f2a30', ln: '#120e15', pat: 'hachi', dark: true, collar: '#e0503f' },
  momo: { c: '#fbf8f2', pat: 'calico' },
  oya: { c: '#8d8f96', pat: 'tabby', p: '#5d6068', boss: true, eye: 'sleepy' },
  rin: { c: '#fbf8f2', pat: 'calico', eye: 'happy' },
};
const C = (k, extra = {}) => cat({ ...CATS[k], ...extra });

/* ============ パネル ============ */
const MAP = [ // 上の段が坂の上
  [['⛩', '神社'], ['📚', '本屋'], ['🥖', 'パン屋'], ['🌾', '原っぱ']],
  [['📮', 'ポスト'], ['🌳', '公園'], ['🌷', '花屋'], ['♨', '銭湯']],
  [['🥕', '八百屋'], ['🏫', '学校'], ['💈', '床屋'], ['🍬', '駄菓子屋']],
  [['🐟', '魚屋', 1], ['🏠', 'コハルの家'], ['🚉', '駅'], ['✏', '文房具屋']],
];
const PANELS = {
  bell: () => `<div class="pp center">${bell(84)}<div class="ppt">おばあちゃんにもらった、金色の鈴</div></div><div class="cap">コハルの鈴</div>`,
  sign: () => `<div class="pp sign"><div class="board">
      <svg viewBox="0 0 120 50" width="120" height="50"><path d="M10 25 Q40 0 80 25 Q40 50 10 25Z" fill="#7fb3d6" stroke="#3f6f9a" stroke-width="2.5"/><path d="M80 25 L108 8 L102 25 L108 42Z" fill="#7fb3d6" stroke="#3f6f9a" stroke-width="2.5"/><circle cx="28" cy="22" r="3.5" fill="#22323f"/></svg>
      <div class="tiles"><span style="transform:rotate(-14deg) translateY(4px)">や</span><span style="transform:rotate(9deg)">か</span><span style="transform:rotate(-5deg) translateY(-3px)">さ</span><span style="transform:rotate(15deg) translateY(5px)">な</span></div>
    </div></div><div class="cap">風で文字がばらばらになった、お店の看板</div>`,
  map: () => `<div class="pp map"><div class="mlab">↑ 坂の上</div><div class="mgrid">${MAP.map(row => row.map(([i, n, st]) =>
      `<div class="cell${st ? ' st' : ''}"><i>${i}</i>${n}${st ? '<b>★ここ</b>' : ''}</div>`).join('')).join('')}</div><div class="mlab">↓ 坂の下</div>
      <div class="says">${C('tora', { w: 30 })}<span>トラ「ここから<b>上へ2つ</b>、<b>右へ2つ</b>、<b>上へ1つ</b>にゃ」</span></div></div>
    <div class="cap">魚屋さんの壁にはってある、町の地図</div>`,
  lineup: () => `<div class="pp lineup"><div class="ppt ttl">ねこの町のなかまたち</div><div class="row">${[['tama', 'タマ'], ['goro', 'ゴロ'], ['hachi', 'ハチ'], ['momo', 'モモ']].map(([k, n]) =>
      `<div class="one">${C(k, { w: 64 })}<span>${n}</span></div>`).join('')}</div>
      <div class="says">${C('mugi', { w: 28 })}<span>ムギ「しっぽが、ぴーんと<b>長い</b>子だったよ」</span></div>
      <div class="says">${C('kuri', { w: 28 })}<span>クリ「<b>白い</b>子じゃ<b>なかった</b>なあ」</span></div>
      <div class="says">${C('pon', { w: 28 })}<span>ポン「首には<b>なにもつけてなかった</b>にゃ」</span></div></div>
    <div class="cap">パン屋さんの窓のポスターと、三匹のお話</div>`,
  oyabun: () => `<div class="pp oya">${C('oya', { w: 84 })}<div class="bubble"><span>にゃこにゃはる</span><span>にゃのいにゃえ</span></div></div><div class="cap">おやぶんが教えてくれた、モモの行き先</div>`,
  door: api => {
    const k = api.flags.kitten;
    const fence = ['kuro', 'tora', 'mugi', 'kuri', 'pon'].map((n, i) => C(n, { w: 40, eye: n === 'kuro' ? undefined : 'happy', attrs: `x="${122 + i * 44}" y="2"` })).join('');
    return `<div class="pp door"><svg viewBox="0 0 350 210" width="100%" style="display:block">
      <rect width="350" height="210" fill="#f4dcb8"/><rect x="112" y="48" width="238" height="14" fill="#a97f5c"/><rect x="112" y="62" width="238" height="6" fill="#8a6a52" opacity=".5"/>
      <rect x="18" y="34" width="84" height="160" rx="4" fill="#9a6440" stroke="#6e4428" stroke-width="3"/><rect x="28" y="46" width="64" height="56" rx="3" fill="#ffe2a0" opacity=".85"/>
      <circle cx="88" cy="128" r="4.5" fill="#f2c14a"/><text x="60" y="28" text-anchor="middle" font-size="12" fill="#6e4428">コハル</text>
      ${fence}
      <rect y="190" width="350" height="20" fill="#c9a27e"/>
      ${C('momo', { w: 66, eye: 'happy', attrs: 'x="160" y="104"' })}
      ${k ? C('rin', { w: 34, attrs: 'x="232" y="150"' }) : ''}
      ${bell(30, 'x="124" y="160"')}
      <g transform="translate(292 150)"><path d="M0 40 Q4 18 10 4" stroke="#7a9a4a" stroke-width="2" fill="none"/><ellipse cx="11" cy="4" rx="5" ry="10" fill="#c9b36a" transform="rotate(20 11 4)"/></g>
      <ellipse cx="318" cy="184" rx="7" ry="8" fill="#9a6440"/><path d="M311 180 Q318 172 325 180Z" fill="#6e4428"/>
      <circle cx="336" cy="186" r="5.5" fill="#7fc0e8" stroke="#3f6f9a"/><circle cx="334.5" cy="184.5" r="1.6" fill="#fff"/>
      <path d="M262 192 L284 192 M266 188 L266 196 M272 188 L272 196 M278 188 L278 196 M284 192 L289 188 L289 196Z" stroke="#e8e0d0" stroke-width="2" fill="#e8e0d0"/>
    </svg></div><div class="cap">コハルの家の前</div>`;
  },
};

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'neko',
  title: 'ねこの町の失くしもの',
  titleHTML: 'ねこの町の<br>失くしもの',
  label: '謎解きノベル',
  minutes: '約10分',
  hashtag: 'ねこの町の失くしもの',
  clearTitle: 'ちりん、と鳴ったら友だちのしるし。',
  cardTitle: ['ねこの町の', '失くしもの'],
  cardTop: '#6b3f5c', cardBottom: '#2a1626',
  workPage: '../../works/neko.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { name: 'コハル', hair: 'bob', hairColor: '#7a4b2e', outfit: 'hoodie', outfitColor: '#f2a65a', accent: '#e2607a', accessory: 'ribbon' },
  hub: 'hub', hubBgm: 'bright',
  css: `:root{--accent:#d9694a;--gold:#ffd08a;--panel:rgba(52,26,34,.86);--line:rgba(255,208,138,.45)}
.btn.primary{border-color:#f2a07a}
.overlay{background:radial-gradient(ellipse at center, rgba(96,48,56,.66), rgba(36,14,28,.95))}
#panel{background:rgba(60,32,36,.94)}
.pp{background:#fff6e4;color:#4a3226;border-radius:10px;padding:10px 12px;font-family:"Zen Maru Gothic",sans-serif}
.pp.center{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 26px}
.ppt{font-size:13px;color:#7a5a48;text-align:center}
.ppt.ttl{font-family:"Shippori Mincho",serif;font-weight:700;font-size:15px;color:#b5523b;letter-spacing:.1em;margin-bottom:4px}
.sign .board{background:linear-gradient(#a06a40,#7e5030);border:4px solid #5a3820;border-radius:10px;padding:8px 14px 14px;display:flex;flex-direction:column;align-items:center}
.sign .tiles{display:flex;gap:10px}
.sign .tiles span{width:52px;height:56px;background:#fff6e4;border-radius:6px;display:grid;place-items:center;font-family:"Shippori Mincho",serif;font-weight:700;font-size:34px;color:#3a2418;box-shadow:0 3px 0 rgba(0,0,0,.3)}
.map{width:min(84vw,360px)}
.mlab{font-size:12px;color:#7a5a48;text-align:center;font-weight:700}
.mgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:3px 0}
.cell{background:#f1dfbd;border-radius:7px;padding:3px 1px 4px;text-align:center;font-size:clamp(10px,2.8vw,12px);line-height:1.25;position:relative;min-height:46px}
.cell i{font-style:normal;font-size:19px;display:block;line-height:1.2}
.cell.st{background:#ffc86a;outline:3px solid #d9694a}
.cell b{position:absolute;top:-8px;right:-4px;background:#d9694a;color:#fff;font-size:10px;border-radius:6px;padding:0 4px}
.says{display:flex;align-items:center;gap:6px;font-size:13px;margin-top:5px;line-height:1.5}
.says svg{flex:none}
.says b{color:#b5523b;white-space:nowrap}
.lineup{width:min(84vw,380px)}
.lineup .row{display:flex;justify-content:space-around;margin-bottom:4px}
.lineup .one{display:flex;flex-direction:column;align-items:center;font-weight:700;font-size:14px}
.oya{display:flex;align-items:center;gap:8px;justify-content:center}
.oya svg{flex:none;width:clamp(64px,18vw,84px);height:auto}
.oya .bubble span{display:block;white-space:nowrap}
.oya .bubble{background:#fff;border:3px solid #8d8f96;border-radius:18px;padding:10px 16px;font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(17px,4.9vw,26px);color:#3a2a3a;letter-spacing:.08em;line-height:1.5}
.door{width:min(84vw,380px);padding:6px}
.note .pv{flex-direction:column;align-items:center}
.note .pv .pp{max-width:100%}
.note .pv .cap{font-size:12px;color:var(--ink-dim);margin-top:6px}
@media (max-width:640px){#panel{top:calc(max(12px,env(safe-area-inset-top)) + 46px)}}`,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: 'コハルの鈴', p: 'おばあちゃんにもらった、金色の鈴。ちりんと鳴る。\n学校の帰り道、気づいたらなくなっていた。', pv: 'bell' },
    { if: f => f.seenKuro && !f.q1, t: 'くろねこの話', p: '「ちりんちりん鳴るものが、あの看板のお店の前に落ちてたにゃ」\n看板の文字は、風でばらばらになっている。', pv: 'sign' },
    { if: f => f.q1, t: '看板のお店', p: '解けた：「さかなや」（魚屋さん）\nくろねこによると、鈴はだれかが拾っていった。' },
    { if: f => f.seenTora && !f.q2, t: 'トラの話', p: '「だれかが鈴をくわえて、坂をのぼっていったにゃ。\n上へ2つ、右へ2つ、上へ1つ。いいにおいだって、しっぽをふってたにゃ」', pv: 'map' },
    { if: f => f.q2, t: '鈴が運ばれた先', p: '解けた：「パン屋」\nいいにおいは、焼きたてパンのにおいだった。', pv: 'map' },
    { if: f => f.seenPan && !f.q3, t: 'パン屋の三匹の話', p: '鈴をくわえていた猫は――\nしっぽが長い。白い猫ではない。首になにもつけていない。', pv: 'lineup' },
    { if: f => f.q3, t: '鈴をくわえていた猫', p: '解けた：「モモ」（三毛猫）\nモモは、坂の上の原っぱの「おやぶん」に会いに行った。' },
    { if: f => f.seenOya && !f.q4, t: 'おやぶんの話', p: 'おじいちゃん猫なので「にゃ」がとても多い。\nモモの行き先を「にゃこにゃはるにゃのいにゃえ」と言った。', pv: 'oyabun' },
    { if: f => f.q4, t: 'モモの行き先', p: '解けた：「こはるのいえ」\nモモは、鈴を落とし主に届けに行っていた。' },
    { if: f => f.t1, t: 'おばあちゃんの言葉', p: '「この鈴が鳴るところには、いつも友だちがいるよ」' },
    { if: f => f.t2, t: 'コハルの朝', p: 'コハルは毎朝、町の猫たちに「おはよう」と声をかけている。' },
  ],
  drawCard(x) {
    // 三毛猫と金色の鈴（右側 x=760〜1140）
    x.save();
    x.translate(790, 150); x.scale(2.9, 2.9);
    const head = new Path2D('M24 46 C24 22 76 22 76 46 C76 64 64 71 50 71 C36 71 24 64 24 46Z');
    const body = new Path2D('M30 114 C26 88 34 70 50 68 C66 70 74 88 70 114Z');
    x.lineJoin = 'round'; x.lineCap = 'round';
    const tail = new Path2D('M66 110 Q96 112 94 84 Q93 66 82 60');
    x.strokeStyle = '#4b3a33'; x.lineWidth = 12; x.stroke(tail); x.strokeStyle = '#e8954a'; x.lineWidth = 7.5; x.stroke(tail);
    x.fillStyle = '#fbf8f2'; x.lineWidth = 2.4; x.strokeStyle = '#4b3a33'; x.fill(body); x.stroke(body);
    [['M26 40 L27 11 L46 26Z', '#e8954a'], ['M74 40 L73 11 L54 26Z', '#3b312d']].forEach(([d, col]) => { const p = new Path2D(d); x.fillStyle = col; x.fill(p); x.stroke(p); });
    x.fillStyle = '#fbf8f2'; x.fill(head);
    x.save(); const clip = new Path2D(); clip.addPath(head); clip.addPath(body); x.clip(clip);
    [[33, 34, 15, 13, '#e8954a'], [70, 33, 12, 12, '#3b312d'], [65, 96, 12, 15, '#e8954a'], [34, 106, 9, 8, '#3b312d']].forEach(([cx, cy, rx, ry, col]) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill(); });
    x.restore();
    x.strokeStyle = '#4b3a33'; x.stroke(head);
    x.lineWidth = 2.6; x.stroke(new Path2D('M35 48 Q40 42 45 48 M55 48 Q60 42 65 48'));
    x.fillStyle = '#e88a8f'; x.fill(new Path2D('M47.5 54 L52.5 54 L50 57Z'));
    x.lineWidth = 1.6; x.stroke(new Path2D('M50 57 Q47 61 44 59 M50 57 Q53 61 56 59'));
    x.fillStyle = '#f29aa0'; x.globalAlpha = .5; x.beginPath(); x.ellipse(32, 56, 5, 3, 0, 0, Math.PI * 2); x.ellipse(68, 56, 5, 3, 0, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
    [42, 58].forEach(cx => { x.fillStyle = '#fbf8f2'; x.beginPath(); x.ellipse(cx, 114, 7, 4, 0, 0, Math.PI * 2); x.fill(); x.lineWidth = 2; x.stroke(); });
    x.restore();
    // 鈴
    const bx = 1060, by = 548;
    x.fillStyle = '#e0503f'; x.beginPath(); x.ellipse(bx - 16, by - 46, 16, 8, -.3, 0, Math.PI * 2); x.ellipse(bx + 16, by - 46, 16, 8, .3, 0, Math.PI * 2); x.fill();
    const g = x.createRadialGradient(bx - 12, by - 14, 4, bx, by, 40); g.addColorStop(0, '#fff3b0'); g.addColorStop(.45, '#f2c14a'); g.addColorStop(1, '#b9821e');
    x.fillStyle = g; x.beginPath(); x.arc(bx, by, 36, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#9a6a14'; x.lineWidth = 3; x.beginPath(); x.moveTo(bx - 35, by); x.lineTo(bx + 35, by); x.stroke();
    x.fillStyle = '#6a4410'; x.beginPath(); x.arc(bx, by + 16, 6, 0, Math.PI * 2); x.fill();
    // 肉球
    x.fillStyle = 'rgba(255,208,138,.35)';
    [[800, 560, -.3], [860, 600, .2], [1150, 120, .4], [1110, 70, -.2]].forEach(([px, py, r]) => {
      x.save(); x.translate(px, py); x.rotate(r);
      x.beginPath(); x.ellipse(0, 0, 13, 11, 0, 0, Math.PI * 2); x.fill();
      [[-13, -15], [-4, -21], [5, -21], [14, -15]].forEach(([dx, dy]) => { x.beginPath(); x.ellipse(dx, dy, 4.5, 5.5, 0, 0, Math.PI * 2); x.fill(); });
      x.restore();
    });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const CHIRIN = () => Audio.seq([88, 91], .18, 'box');
    const WRONG = ['うーん、ちがうみたい。\nもう一回、考えてみよう！', 'ざんねん！ でも、だいじょうぶ。\nこまったら「ヒント」を押してね。'];
    const has = (s, list) => list.some(w => s.includes(w));

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => Audio.play('bright')),
        N('夕方の、坂の町。\n屋根も石段も、オレンジ色にそまっている。'),
        N('この町に引っ越してきて、まだ三日め。\n散歩の帰り道、石段のとちゅうで――'),
        N('「ない……ない……！」\n小さな声が聞こえた。'),
        fx(() => api.showChara()),
        S('worry', 'あっ……ごめんなさい。\nいま、さがしものをしてて……'),
        S('sad', 'おばあちゃんにもらった鈴を、なくしちゃったの。'),
        fx(() => showPanel('bell')),
        S('sad', '金色で、ちりんって鳴る、大事な鈴。\n学校の帰り道に、気づいたらなくなってて……'),
        fx(() => hidePanel()),
        S('normal', 'わたし、コハル。……あなたは、この町の人？'),
        N('引っ越してきたばかりだと話すと、\nコハルは目をまるくした。'),
        S('smile', 'じゃあ、いいこと教えてあげる！\nこの町の猫はね、ちゃんとお願いすると、お話ししてくれるの。', 'bounce'),
        S('normal', '猫たちは、町じゅうを見てるから。\nきっと、鈴のことも知ってるはず。'),
        S('smile', 'いっしょに、猫たちに聞いてまわってくれる？'),
        S('normal', '聞いたことは、右上の「📖 手がかり」にメモしておくね。\nわからなくなったら、いつでも見てね。'),
        S('think', 'まずは……あ！ あそこの塀の上。\nくろねこさんがいる！'),
        fx(() => { flags.intro = true; }),
        jump('hub'),
      ],
      hub: [
        fx(() => { hidePanel(); save(); }),
        { t: 'choice', prompt: 'どこへ行こう？', options: [
          { label: '🐈 塀の上のくろねこに話しかける', to: 'kuro', if: f => !f.q1 },
          { label: '🐟 魚屋さんへ行く', to: 'sakana', if: f => f.q1 && !f.q2 },
          { label: '🥖 パン屋さんへ行く', to: 'pan', if: f => f.q2 && !f.q3 },
          { label: '🌾 坂の上の原っぱへ行く', to: 'hara', if: f => f.q3 && !f.q4 },
          { label: '💬 コハルとおしゃべりする', to: 'talk1', if: f => !f.t1 && !f.q2 },
          { label: '💬 コハルとおしゃべりする', to: 'talk2', if: f => f.q2 && !f.t2 },
        ]},
      ],

      /* ---- おしゃべり（物語の味つけ） ---- */
      talk1: [
        S('smile', 'この鈴ね、おばあちゃんが小さいころから持ってたんだって。'),
        S('normal', 'おばあちゃん、いつも言ってたの。\n「この鈴が鳴るところには、いつも友だちがいるよ」って。'),
        S('think', 'ほんとかなあ。……でも、なくしちゃったら、\nたしかめられないよね。'),
        S('smile', 'だから、ぜったい見つけたいんだ！'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        S('smile', 'わたしね、毎朝、学校に行くとき、\n町の猫たちに「おはよう」って言ってるの。'),
        S('normal', 'ほとんどの子は、知らんぷりなんだけどね。\nしっぽだけ、ぴょこって動かしてくれるの。'),
        S('think', 'ちゃんと聞こえてるのかなあ……。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],

      /* ---- 謎1：ばらばらの看板 ---- */
      kuro: [when(f => f.seenKuro, 'kuroAgain', 'kuroFirst')],
      kuroFirst: [
        N('塀の上で、くろねこが大きなあくびをしている。'),
        S('smile', 'くろねこさん、こんばんは！\nちりんって鳴る鈴、見なかった？'),
        T('くろねこ', '……ちりん、ちりん？　ふわぁ……。\n見たにゃ。'),
        T('くろねこ', 'さっき、あの看板のお店の前に、\nころんと落ちてたにゃ。'),
        T('くろねこ', 'そのあと、だれかが拾っていったにゃ。\n……だれだったかにゃ。ねむくて忘れたにゃ。'),
        fx(() => { showPanel('sign'); flags.seenKuro = true; }),
        N('くろねこが、しっぽで坂の下を指した。\n古い看板の文字が、風でばらばらになっている。'),
        S('think', '看板の文字、ばらばらだね……。\nならべかえたら、なんのお店かわかるかな？'),
        S('normal', 'わかったら、下の四角に書いてね。\nこまったら「ヒント」を押せば、わたしが手伝うよ！'),
        jump('q1'),
      ],
      kuroAgain: [
        fx(() => showPanel('sign')),
        T('くろねこ', 'ふわぁ……。あの看板のお店にゃ。'),
        S('think', 'ばらばらの文字……なんのお店だろう？'),
        jump('q1'),
      ],
      q1: [
        { t: 'input', id: 'q1', prompt: '看板のお店は？（ひらがな・カタカナ・漢字、どれでもOK）',
          check: a => ['さかなや', 'さかなてん'].includes(n1(a)) || /鮮魚/.test(a),
          near: a => {
            const n = n1(a);
            if (n === 'やかさな') return ['think', 'それは、看板にならんでるまんまだね。\n順番を入れかえてみよう！'];
            if (n.length === 4 && [...n].sort().join('') === [...'さかなや'].sort().join('')) return ['think', 'おしい！ 4つの文字は合ってる！\nあとは、ならべる順番だけ。'];
            if (n === 'さかな') return ['smile', 'そうそう、おさかな！\n……おさかなの、なに屋さん？'];
            return null;
          },
          hints: [
            '看板の文字は「や」「か」「さ」「な」の4つ。\nならべかえると、お店の名前になるよ。',
            '看板には、おさかなの絵もかいてあるね。\nおさかなを売っているお店といえば……？',
            '「さ・か・な・や」……\nほら、「さかなや」さん！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q1 = true; }),
        S('surprise', '「さかなや」！ 魚屋さんだ！', 'bounce'),
        T('くろねこ', 'そうそう、魚屋にゃ。\n……ごほうびに、にぼしがほしいにゃ。'),
        S('smile', 'あはは、こんど持ってくるね！\n魚屋さんに行ってみよう！'),
        jump('hub'),
      ],

      /* ---- 謎2：町の地図 ---- */
      sakana: [when(f => f.seenTora, 'toraAgain', 'toraFirst')],
      toraFirst: [
        N('坂の下の魚屋さん。\n店先の台の上で、茶トラの猫が毛づくろいをしている。'),
        S('smile', '魚屋さんの看板猫、トラさんだよ。\nトラさん、ここに落ちてた鈴のこと、知らない？'),
        T('トラ', '知ってるにゃ。\nちりんと鳴ったから、よく覚えてるにゃ。'),
        T('トラ', 'だれかが鈴をくわえて、いそいで坂をのぼっていったにゃ。\n夕日がまぶしくて、顔は見えなかったにゃ。'),
        fx(() => { showPanel('map'); flags.seenTora = true; }),
        T('トラ', '道順なら教えてやるにゃ。この地図の★が、ここ魚屋にゃ。\nここから「上へ2つ」「右へ2つ」「上へ1つ」にゃ。'),
        T('トラ', 'そこで「いいにおい！」って、\nしっぽをふってたにゃ。'),
        S('think', '地図の上のほうが、坂の上だね。\nトラさんの言うとおりに進むと、どこに着くかな？'),
        jump('q2'),
      ],
      toraAgain: [
        fx(() => showPanel('map')),
        T('トラ', '★から、上へ2つ、右へ2つ、上へ1つにゃ。'),
        jump('q2'),
      ],
      q2: [
        { t: 'input', id: 'q2', prompt: '鈴を持った猫は、どこへ行った？',
          check: a => { const n = n2(a); return /^(お?ぱん(?!だ))/.test(n) || n.includes('ぱんや') || n.includes('べかり'); },
          near: a => {
            const r = a.normalize('NFKC'), n = n2(a);
            if (r.includes('花') || n.includes('はなや')) return ['think', 'おしい！ 花屋さんまでは合ってる！\nそこから、もう1つ「上へ」だよ。'];
            if (r.includes('公園') || n.includes('こうえん')) return ['think', '右へ1つで公園だね。\n右へは「2つ」進むよ。'];
            if (r.includes('ポスト') || n.includes('ぽすと')) return ['think', '「上へ2つ」までは、ばっちり！\nつぎは「右へ2つ」だよ。'];
            if (has(r, ['本', '神社', '原っぱ', '銭湯', '八百屋', '学校', '床屋', '駄菓子', '駅', '文房具', '魚', '家'])
              || has(n, ['ほんや', 'じんじゃ', 'はらっぱ', 'せんとう', 'やおや', 'がっこう', 'とこや', 'だがし', 'えき', 'ぶんぼうぐ', 'さかなや', 'いえ']))
              return ['think', '地図のどこかには着いてるね。\n★から、ゆっくり1マスずつ数えてみよう！'];
            return null;
          },
          hints: [
            'まずは地図の★（魚屋さん）に、指をおいてみて。\n地図の上のほうが、坂の上だよ。',
            'トラさんの言うとおりに、1マスずつ動かそう。\n上へ2つ → 右へ2つ → 上へ1つ。',
            '上へ2つで「ポスト」、右へ2つで「花屋」。\nもう1つ上は……いいにおいのするお店！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q2 = true; }),
        S('surprise', 'パン屋さん！\nいいにおいって、焼きたてパンのにおいだったんだ！', 'bounce'),
        T('トラ', 'そういうことにゃ。\n……パンの耳があったら、もらってきてほしいにゃ。'),
        S('smile', 'トラさんまで！\n……よし、パン屋さんに行ってみよう！'),
        jump('hub'),
      ],

      /* ---- 謎3：三匹の証言 ---- */
      pan: [when(f => f.seenPan, 'panAgain', 'panFirst')],
      panFirst: [
        N('坂の上のパン屋さん。\n窓から、あまいにおいがあふれている。'),
        N('店先のベンチで、猫が三匹、\nくっついてまるくなっていた。'),
        S('smile', 'ムギちゃん、クリちゃん、ポンちゃん！\nパン屋さんの常連さんたちだよ。'),
        S('normal', 'ねえ、鈴をくわえた猫を見なかった？'),
        T('ムギ', '見た見た。\nしっぽが、ぴーんと長い子だったよ。'),
        T('クリ', '白い子じゃなかったなあ。\n夕日の中でも、もようがはっきり見えたもん。'),
        T('ポン', '首には、なーんにもつけてなかったにゃ。\nだいじそうに、鈴だけくわえてたにゃ。'),
        fx(() => { showPanel('lineup'); flags.seenPan = true; }),
        N('窓には、パン屋さんが作ったポスター『ねこの町のなかまたち』。\n町の猫が四匹、名前つきでならんでいる。'),
        S('think', '三匹のお話に、ぜんぶ合う猫は……\nこの中の、どの子だろう？'),
        jump('q3'),
      ],
      panAgain: [
        fx(() => showPanel('lineup')),
        T('ムギ', 'しっぽが長くて、白くなくて、\n首になにもつけてない子だよ。'),
        jump('q3'),
      ],
      q3: [
        { t: 'input', id: 'q3', prompt: '鈴をくわえていた猫の名前は？',
          check: a => { const n = n3(a); return n.includes('もも') && !/たま|ごろ|はち/.test(n); },
          near: a => {
            const n = n3(a);
            if (n.includes('はち')) return ['think', 'ハチくん、首に赤い首輪をしてるよ。\nポンちゃんのお話を思い出して！'];
            if (n.includes('たま')) return ['think', 'タマちゃんは、まっしろな猫だね。\nクリちゃんは「白い子じゃなかった」って。'];
            if (n.includes('ごろ')) return ['think', 'ゴロくんのしっぽ、短くてまるいよ。\nムギちゃんは「長い」って言ってたね。'];
            if (/みけ|三毛/.test(n)) return ['smile', 'そう、三毛猫の子！\nポスターに書いてある、その子の名前は？'];
            if (has(n, ['むぎ', 'くり', 'ぽん'])) return ['smile', 'その子は、お話してくれた子だよ。\nポスターの四匹の中から選んでね。'];
            return null;
          },
          hints: [
            '三匹のお話を、ひとつずつ使おう。\nまずは「しっぽが長い」猫だけ残してみて。',
            'しっぽが長いのは、タマ・ハチ・モモ。\nそこから「白くない」猫だけ残すと……？',
            '残ったのはハチとモモ。\n首になにもつけていないのは……！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q3 = true; }),
        S('surprise', 'モモちゃんだ！\n三毛猫のモモちゃん！', 'bounce'),
        T('ポン', 'モモなら、坂のいちばん上の原っぱに行ったにゃ。\n「おやぶんに見せなきゃ」って言ってたにゃ。'),
        S('worry', 'おやぶんさん……町でいちばん年上の猫だよ。\nちょっとこわいけど……'),
        S('smile', 'いっしょなら、だいじょうぶ！\n原っぱに行ってみよう！'),
        jump('hub'),
      ],

      /* ---- 謎4：おやぶんの言葉 ---- */
      hara: [when(f => f.seenOya, 'oyaAgain', 'oyaFirst')],
      oyaFirst: [
        N('坂のいちばん上の原っぱ。\n町じゅうの屋根が、夕日にそまって見える。'),
        N('大きな石の上に、どっしりとした灰色の猫がすわっていた。'),
        S('normal', 'おやぶんさん、こんばんは。\nモモちゃん、ここに来なかった？'),
        N('おやぶんは片目をあけて、\nゆっくりと口をひらいた。'),
        T('おやぶん', 'にゃふ。……モモにゃら、\nもう行ったにゃ。'),
        fx(() => { showPanel('oyabun'); flags.seenOya = true; }),
        T('おやぶん', '行き先は――\n「にゃこにゃはるにゃのいにゃえ」にゃ。'),
        S('worry', 'えっ……？　にゃこ……にゃはる……？'),
        S('think', 'おやぶんさん、おじいちゃん猫だから「にゃ」がいっぱいで、\nいつも何言ってるか、わかんないの……。'),
        S('normal', 'ねえ、いっしょに考えて。\nモモちゃん、どこへ行ったんだと思う？'),
        jump('q4'),
      ],
      oyaAgain: [
        fx(() => showPanel('oyabun')),
        T('おやぶん', '……にゃこにゃはるにゃのいにゃえ、にゃ。'),
        jump('q4'),
      ],
      q4: [
        { t: 'input', id: 'q4', prompt: 'モモは、どこへ行った？',
          check: a => { const n = n4(a); return /こはる|きみ|あなた|おまえ|わたし/.test(n) && (n.includes('いえ') || /んち$/.test(n)) && !n.includes('にゃ'); },
          near: a => {
            const n = n4(a);
            if (n.includes('にゃ')) return ['think', 'まだ「にゃ」が残ってるみたい。\n「にゃ」を、ぜんぶとってみて！'];
            if (n.includes('こはる')) return ['surprise', '「こはる」……それ、わたしの名前！\nそのあとに、なにがつづく？'];
            if (n.includes('いえ')) return ['think', '「いえ」……おうち、だね！\nだれのおうちかな？'];
            return null;
          },
          hints: [
            'おやぶんさん、「にゃ」ばっかり言ってるね……。\n「にゃ」は、ただの口ぐせなのかも。',
            '「にゃ」を、ぜんぶ消してみたら\n読めるかもしれない！',
            'にゃ・こ・にゃ・は・る……「にゃ」を消すと「こ・は・る」。\nあれ？ それって、わたしの名前……？',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.q4 = true; }),
        S('surprise', '「こはるのいえ」……\nわたしの家！？', 'bounce'),
        T('おやぶん', 'にゃっふっふ。\nやっと通じたにゃ。'),
        T('おやぶん', 'あの鈴の音は、毎朝「おはよう」って言ってくれる子の音にゃ。\n町の猫は、みーんな知ってるにゃ。'),
        T('おやぶん', 'だからモモは、拾った鈴をわしに見せて、\nそのまま落とし主に届けに行ったにゃ。'),
        S('surprise', 'じゃあ、モモちゃんは鈴を持っていっちゃったんじゃなくて……'),
        S('tearsmile', '届けようとしてくれてたんだ……！'),
        S('smile', '早く帰らなきゃ！\nありがとう、おやぶんさん！', 'bounce'),
        jump('home'),
      ],

      /* ---- 結末 ---- */
      home: [
        fx(() => Audio.play('ending')),
        N('坂を、いっきにかけおりる。'),
        N('魚屋さんのとなり。\nコハルの家の前に着くと――'),
        fx(() => showPanel('door')),
        N('玄関の前に、三毛猫のモモが、ちょこんとすわっていた。\n足もとには、金色の鈴。'),
        fx(CHIRIN),
        N('ちりん。'),
        S('tearsmile', 'わたしの鈴……！\nモモちゃん、ありがとう……！'),
        T('モモ', 'おかえりなさい、コハルちゃん。\n待ってたのよ。'),
        N('ふと見ると、鈴のまわりには、ほかにもいろいろなものがならんでいる。'),
        N('ねこじゃらしが一本。まるいどんぐり。\nきらきらのビー玉。……小さな魚の骨。'),
        S('surprise', 'これ……なあに？'),
        N('ふりむくと、塀の上に、\n見おぼえのある顔がずらりとならんでいた。'),
        T('くろねこ', 'ふわぁ……おまけにゃ。\n毎朝の「おはよう」の、お礼にゃ。'),
        T('トラ', '魚の骨は、おれからにゃ。\nいちばんのごちそうにゃ。'),
        T('ムギ', 'ねこじゃらしは、パン屋の三匹から！'),
        S('tearsmile', 'みんな……ちゃんと聞こえてたんだね。'),
        T('モモ', 'それとね、もうひとつ。'),
        N('モモが「にゃっ」とよぶと、植木ばちのかげから――'),
        fx(() => { flags.kitten = true; showPanel('door'); }),
        N('ちいさな、ちいさな三毛の子猫が、\nよちよちと出てきた。'),
        T('モモ', 'この春に生まれた、わたしの子。\nまだ、名前がないの。'),
        T('モモ', 'コハルちゃんに、つけてほしくて。'),
        S('surprise', 'えっ……わたしが？', 'bounce'),
        fx(CHIRIN),
        N('子猫が、鈴にじゃれついた。\nちりん、ちりん。'),
        S('smile', '……じゃあ、「リン」！\n鈴みたいに、ちりんってかわいいから！'),
        T('モモ', 'リン。いい名前ね。'),
        N('子猫のリンが、「みゃあ」と小さく返事をした。'),
        S('smile', 'おばあちゃんが言ってたんだ。\n「この鈴が鳴るところには、いつも友だちがいるよ」って。'),
        S('tearsmile', 'ほんとだったね。\n……あなたも、もう友だちだよ。'),
        S('smile', 'ようこそ、ねこの町へ！', 'bounce'),
        fx(CHIRIN),
        N('猫たちがいっせいに、「にゃあ」と鳴いた。'),
        fx(() => hidePanel()),
        { t: 'clear' },
      ],
    };

    /* 表記ゆれをそろえる */
    function n1(a) { return norm(a).replace(/魚/g, 'さかな').replace(/屋/g, 'や').replace(/店/g, 'てん').replace(/さん$/, '').replace(/^お(?=さかな)/, ''); }
    function n2(a) { return norm(a).replace(/屋/g, 'や').replace(/さん$/, ''); }
    function n3(a) { return norm(a).replace(/桃/g, 'もも').replace(/八/g, 'はち').replace(/玉/g, 'たま'); }
    function n4(a) { return norm(a).replace(/小春/g, 'こはる').replace(/家|自宅|じたく/g, 'いえ').replace(/うち/g, 'いえ').replace(/君/g, 'きみ').replace(/私/g, 'わたし'); }
  },
});
