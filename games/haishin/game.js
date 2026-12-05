/* 今夜の配信、謎あり。 — シナリオ */

/* ============ 小道具 ============ */
let hsSeed = 5;
const hsRnd = () => (hsSeed = (hsSeed * 9301 + 49297) % 233280) / 233280;
const FONT = `font-family="'Zen Maru Gothic',sans-serif"`;
const MIN = `font-family="'Shippori Mincho',serif"`;

/* ============ 背景（1600x900）：配信者の部屋（カメラの画角） ============ */
function makeBG() {
  hsSeed = 5;
  // 吸音パネル
  let foam = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const x = 560 + c * 80, y = 150 + r * 82;
    foam += `<rect x="${x + 2}" y="${y + 2}" width="76" height="78" fill="${(r + c) % 2 ? '#3a2f66' : '#33295c'}"/>
      <path d="M${x + 2} ${y + 2} L${x + 40} ${y + 41} L${x + 78} ${y + 2}Z" fill="#fff" opacity=".05"/><path d="M${x + 2} ${y + 80} L${x + 40} ${y + 41} L${x + 78} ${y + 80}Z" fill="#000" opacity=".12"/>`;
  }
  // 本と箱
  const bookCols = ['#e8728a', '#6fc3e0', '#f2c45a', '#9ad17a', '#b79ae8', '#f08a6a', '#f6e7c1', '#5a8ae0'];
  let books = '';
  let x = 330;
  while (x < 506) { const w = 12 + hsRnd() * 12, h = 56 + hsRnd() * 30; books += `<rect x="${x}" y="${300 - h}" width="${w}" height="${h}" rx="2" fill="${bookCols[Math.floor(hsRnd() * 8)]}"/><rect x="${x + 2}" y="${300 - h + 8}" width="${w - 4}" height="4" fill="#fff" opacity=".35"/>`; x += w + 3; }
  let games = '';
  for (let k = 0; k < 6; k++) games += `<rect x="${390 + k * 20}" y="${360}" width="16" height="60" rx="2" fill="${bookCols[(k * 3) % 8]}"/><rect x="${392 + k * 20}" y="${368}" width="12" height="14" fill="#fff" opacity=".45"/>`;
  // 窓の外
  let stars = '';
  for (let i = 0; i < 26; i++) stars += `<circle cx="${1100 + hsRnd() * 220}" cy="${170 + hsRnd() * 150}" r="${1 + hsRnd() * 1.8}" fill="#fff" opacity="${.4 + hsRnd() * .5}"/>`;
  let city = '';
  for (let cx = 1092; cx < 1330; cx += 26) { const h = 40 + hsRnd() * 70; city += `<rect x="${cx}" y="${460 - h}" width="24" height="${h}" fill="#151a3a"/>${hsRnd() > .4 ? `<rect x="${cx + 6}" y="${470 - h}" width="5" height="6" fill="#ffd98a" opacity=".8"/>` : ''}${hsRnd() > .5 ? `<rect x="${cx + 14}" y="${486 - h}" width="5" height="6" fill="#ffd98a" opacity=".7"/>` : ''}`; }

  return `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="hsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2250"/><stop offset="1" stop-color="#1a1430"/></linearGradient>
    <linearGradient id="hsLed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7bd5"/><stop offset=".5" stop-color="#a07bff"/><stop offset="1" stop-color="#6fe3ff"/></linearGradient>
    <linearGradient id="hsGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58bff" stop-opacity=".45"/><stop offset="1" stop-color="#c58bff" stop-opacity="0"/></linearGradient>
    <radialGradient id="hsRing" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4f8" stop-opacity=".22"/><stop offset="1" stop-color="#fff4f8" stop-opacity="0"/></radialGradient>
    <linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="#28306a"/></linearGradient>
    <linearGradient id="hsDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5642"/><stop offset="1" stop-color="#4a3226"/></linearGradient>
    <radialGradient id="hsVig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#08061a" stop-opacity="0"/><stop offset="1" stop-color="#08061a" stop-opacity=".6"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#hsWall)"/>
  <!-- LED テープ -->
  <rect y="56" width="1600" height="70" fill="url(#hsGlow)"/>
  <rect y="54" width="1600" height="7" fill="url(#hsLed)"/>
  <!-- リングライトのにじみ -->
  <circle cx="800" cy="330" r="420" fill="url(#hsRing)"/>
  <!-- 吸音パネル -->
  <rect x="552" y="142" width="496" height="426" rx="6" fill="#241c44"/>
  ${foam}
  <!-- ポスター -->
  <g transform="translate(300 96) rotate(-3)"><rect width="150" height="96" rx="4" fill="#f6e7c1"/><rect x="8" y="8" width="134" height="80" rx="3" fill="none" stroke="#c0394b" stroke-width="3" stroke-dasharray="7 5"/>
    <text x="75" y="72" text-anchor="middle" font-size="68" font-weight="700" fill="#c0394b" ${MIN}>？</text></g>
  <!-- 左の棚 -->
  <rect x="314" y="210" width="206" height="380" rx="4" fill="#4a3a5e"/>
  <rect x="322" y="218" width="190" height="364" fill="#2e2442"/>
  ${[300, 420, 540].map(y => `<rect x="318" y="${y}" width="198" height="10" fill="#6a5280"/>`).join('')}
  ${books}
  <!-- 観葉植物 -->
  <g transform="translate(342 420)"><path d="M-14 0 L14 0 L10 -34 L-10 -34Z" transform="translate(0 0) scale(1 -1) translate(0 -34)" fill="#d9825a"/>
    <path d="M0 -36 Q-26 -70 -30 -96 Q-6 -78 0 -40 Q4 -86 22 -104 Q20 -70 2 -38 Q30 -66 40 -70 Q26 -46 2 -36Z" fill="#5aa86a"/><path d="M0 -38 Q-10 -60 -22 -84" stroke="#3f7f4f" stroke-width="2" fill="none"/></g>
  ${games}
  <rect x="420" y="490" width="80" height="50" rx="4" fill="#c99ae8"/><text x="460" y="522" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" ${FONT}>？</text>
  <rect x="340" y="500" width="64" height="40" rx="4" fill="#6fc3e0"/>
  <!-- 窓 -->
  <rect x="1080" y="150" width="260" height="320" rx="6" fill="#8a7aa0"/>
  <rect x="1090" y="160" width="240" height="300" fill="url(#hsSky)"/>
  ${stars}
  <circle cx="1290" cy="205" r="22" fill="#fff3c0"/><circle cx="1300" cy="198" r="20" fill="url(#hsSky)" opacity=".0"/>
  ${city}
  <rect x="1206" y="160" width="8" height="300" fill="#8a7aa0"/>
  <path d="M1060 140 Q1100 300 1074 480 L1046 480 L1046 140Z" fill="#e8a0c8"/><path d="M1360 140 Q1320 300 1346 480 L1374 480 L1374 140Z" fill="#e8a0c8"/>
  <path d="M1050 150 Q1086 300 1064 470" stroke="#d07fae" stroke-width="3" fill="none"/><path d="M1370 150 Q1334 300 1356 470" stroke="#d07fae" stroke-width="3" fill="none"/>
  <rect x="1066" y="470" width="288" height="16" rx="3" fill="#a08cb8"/>
  <!-- 窓辺：サボテンとねずみの置物 -->
  <g transform="translate(1130 470)"><path d="M-16 0 L16 0 L12 -24 L-12 -24Z" fill="#d9825a"/><rect x="-8" y="-70" width="16" height="48" rx="8" fill="#5aa86a"/><rect x="-22" y="-56" width="10" height="22" rx="5" fill="#5aa86a"/><rect x="12" y="-62" width="10" height="20" rx="5" fill="#5aa86a"/></g>
  <g transform="translate(1290 470)"><ellipse cx="0" cy="-14" rx="24" ry="15" fill="#b8b8c8"/><circle cx="-18" cy="-28" r="9" fill="#b8b8c8"/><circle cx="-18" cy="-28" r="5" fill="#f2b8c8"/><circle cx="-4" cy="-30" r="9" fill="#b8b8c8"/><circle cx="-4" cy="-30" r="5" fill="#f2b8c8"/>
    <circle cx="-20" cy="-16" r="2.4" fill="#333"/><path d="M22 -10 Q40 -16 36 -30" stroke="#b8b8c8" stroke-width="3" fill="none"/></g>
  <!-- 机 -->
  <rect x="0" y="716" width="1600" height="184" fill="url(#hsDesk)"/>
  <rect x="0" y="710" width="1600" height="10" fill="#a07a60"/>
  <g transform="translate(560 760)"><rect width="480" height="60" rx="8" fill="#242636"/><rect x="6" y="54" width="468" height="5" fill="url(#hsLed)" opacity=".8"/>
    ${Array.from({ length: 36 }, (_, i) => `<rect x="${14 + (i % 12) * 38}" y="${8 + Math.floor(i / 12) * 15}" width="32" height="11" rx="2" fill="#3b3e52"/>`).join('')}</g>
  <g transform="translate(1100 770)"><ellipse cx="0" cy="18" rx="24" ry="34" fill="#2a2c3c"/><path d="M0 -14 L0 10" stroke="#6fe3ff" stroke-width="3"/></g>
  <g transform="translate(1210 700)"><rect x="-26" y="0" width="52" height="64" rx="6" fill="#f2f0e6"/><path d="M26 14 Q46 16 44 32 Q42 46 26 44" stroke="#f2f0e6" stroke-width="8" fill="none"/>
    <text x="0" y="40" text-anchor="middle" font-size="18" font-weight="700" fill="#c0394b" ${FONT}>？</text>
    <path d="M-10 -10 Q-2 -24 -10 -38 M8 -8 Q16 -22 8 -36" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/></g>
  <g transform="translate(390 742)"><rect x="-60" y="0" width="120" height="78" rx="4" fill="#fdf8ea"/>${[16, 30, 44, 58].map(y => `<line x1="-48" y1="${y}" x2="48" y2="${y}" stroke="#c9d6e8" stroke-width="2"/>`).join('')}<rect x="54" y="-8" width="8" height="70" rx="3" fill="#e8728a" transform="rotate(18 58 30)"/></g>
  <rect width="1600" height="900" fill="url(#hsVig)"/>
</svg>`;
}

/* ============ 立ち絵：配信者ヒナタ（ねこみみヘッドセットを重ねる） ============ */
const CHARA_OPT = { name: 'ヒナタ', hair: 'bob', hairColor: '#4a3550', outfit: 'hoodie', outfitColor: '#b9a4e0', accent: '#6fd3e0', accessory: 'none', eyeColor: '#6a4a8a' };
const HEADSET = `<g id="hs-set">
  <path d="M100 76 L94 36 L128 58Z" fill="#2a2c3c"/><path d="M103 68 L100 46 L119 59Z" fill="#6fd3e0"/>
  <path d="M200 76 L206 36 L172 58Z" fill="#2a2c3c"/><path d="M197 68 L200 46 L181 59Z" fill="#6fd3e0"/>
  <path d="M83 168 Q64 50 150 40 Q236 50 217 168" fill="none" stroke="#2a2c3c" stroke-width="11" stroke-linecap="round"/>
  <path d="M90 140 Q76 58 150 49 Q224 58 210 140" fill="none" stroke="#565a78" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
  <rect x="64" y="140" width="32" height="58" rx="15" fill="#2a2c3c"/><rect x="70" y="149" width="20" height="40" rx="10" fill="#6fd3e0" opacity=".92"/><rect x="74" y="153" width="5" height="18" rx="2.5" fill="#fff" opacity=".5"/>
  <rect x="204" y="140" width="32" height="58" rx="15" fill="#2a2c3c"/><rect x="210" y="149" width="20" height="40" rx="10" fill="#6fd3e0" opacity=".92"/><rect x="214" y="153" width="5" height="18" rx="2.5" fill="#fff" opacity=".5"/>
  <path d="M78 194 Q82 230 116 227" fill="none" stroke="#2a2c3c" stroke-width="5" stroke-linecap="round"/>
  <rect x="112" y="220" width="18" height="13" rx="6.5" fill="#3b3e52"/><circle cx="125" cy="226.5" r="2" fill="#ff7bd5"/>
</g>`;
const CHARA_SVG = Nazo.charaSVG(CHARA_OPT).replace(/<\/g><\/svg>\s*$/, HEADSET + '</g></svg>');

/* ============ コメント欄の人びと ============ */
const LANTERN = `<svg viewBox="0 0 20 20" width="100%" height="100%"><rect width="20" height="20" fill="#f08a3a"/><rect x="7" y="3" width="6" height="2" fill="#5a2a1a"/><ellipse cx="10" cy="10.5" rx="5.2" ry="5.6" fill="#ffe2a0"/><path d="M5 10.5 H15 M5.6 8 H14.4 M5.6 13 H14.4" stroke="#e0602a" stroke-width=".9"/><rect x="7" y="16" width="6" height="2" fill="#5a2a1a"/></svg>`;
const USERS = {
  mame: { n: 'まめ大福', c: '#d9a05a', g: '豆' },
  shio: { n: 'しお', c: '#5aa7e0', g: '塩', mod: true },
  hz: { n: 'ハズレくん', lantern: true },
  nori: { n: 'のりたま', c: '#8fc45a', g: 'の' },
  nuko: { n: 'ぬこまる', c: '#b48ae0', g: 'ぬ' },
  ponz: { n: 'ぽんず', c: '#e07a8a', g: 'ぽ' },
  sora: { n: 'そらまめ', c: '#6ac0b0', g: 'そ' },
  n1: { n: 'てくてく', c: '#e0b05a', g: 'て', newb: true },
  n2: { n: 'ゆずこ', c: '#f0c040', g: 'ゆ', newb: true },
  n3: { n: 'Kei', c: '#7a9ae0', g: 'K', newb: true },
  n4: { n: 'もぐ', c: '#a0785a', g: 'も', newb: true },
  n5: { n: 'さとみ', c: '#e090b0', g: 'さ', newb: true },
  n6: { n: 'ろっか', c: '#80c080', g: 'ろ', newb: true },
  old: { n: '通りすがり', lantern: true },
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const WAKABA = '<i class="wk" title="はじめてのコメント"></i>';
const av = k => { const u = USERS[k]; return u.lantern ? `<i class="av lnt">${LANTERN}</i>` : `<i class="av" style="background:${u.c}">${u.g}</i>`; };
const uname = k => { const u = USERS[k]; return `${u.newb ? WAKABA : ''}<b class="un${u.mod ? ' md' : ''}">${u.n}${u.mod ? '<em>モデ</em>' : ''}</b>`; };
const cmLine = (k, t, tm) => `<div class="cm">${av(k)}${tm ? `<s>${tm}</s>` : ''}${uname(k)}<span>${esc(t)}</span></div>`;

/* ============ 謎の材料 ============ */
// アーカイブ一覧：[#, タイトル, 長さ, 視聴回数・時期, 色, しるし]
const ARC = [
  [98, 'ずっと話そう深夜雑談', '2:45:10', '905回視聴・1週間前', '#8aa0e8', '☾'],
  [90, 'おそうだん雑談会', '1:12:34', '688回視聴・2か月前', '#e8a0d0', '✉'],
  [77, 'えんぴつ一本で脱出ゲーム', '1:30:00', '1,450回視聴・7か月前', '#6ad1c0', '✎'],
  [66, 'まちがい探し100問ノック', '1:00:00', '3,105回視聴・10か月前', '#f08a6a', '◎'],
  [58, 'いのこり謎解き長時間', '2:10:00', '1,977回視聴・1年前', '#b79ae8', '？'],
  [41, 'かくれた文字をさがせ', '1:40:00', '2,310回視聴・1年前', '#f2c45a', '文'],
  [23, 'ロボットとしりとり勝負', '0:45:00', '856回視聴・1年前', '#9ad17a', '◇'],
  [12, 'ぜったい解けるミニ謎', '0:15:00', '1,024回視聴・2年前', '#7fc8e8', '！'],
  [1, 'はじめまして！ヒナタです', '0:52:10', '312回視聴・2年前', '#f2a6b8', '♪'],
];
// 第三問のころのコメント欄（上が古い）
const CHATLOG = [
  ['shio', '第三問スタート！ ネタバレはひかえめにね'],
  ['nori', '初見です（2年目）'],
  ['n1', 'てきとうに開いたら謎解きしてた'],
  ['mame', '初見です（大うそ）'],
  ['n2', 'がんばれ〜！ 通りすがりです'],
  ['nuko', 'ｗｗｗ'],
  ['n3', 'みんなやさしいコメント欄だね'],
  ['mame', 'なんか初見さん多くない？'],
  ['n4', 'のんびり見てます'],
  ['ponz', '8888'],
  ['n5', 'うわ、むずかしそう'],
  ['sora', '初見です！ うそです！'],
  ['n6', 'ライブ配信、はじめて見ました'],
  ['shio', '初見さん、いらっしゃい！'],
  ['hz', 'わかった！ らうのみがて！'],
];
// 手紙のうら（5x5）
const GRID = 'こどふうまんとほたうひのあるななしかみなたせいかい';
const STAMPS = [['こんひなた', '#f2a6b8', '☀'], ['なるほど', '#7fc8e8', '！'], ['せいかい', '#f2c45a', '◎'], ['またあした', '#b79ae8', '☾']];
const REACT = [['ｗ', '#9ad17a'], ['8888', '#f08a6a'], ['？', '#6ad1c0'], ['にゃ', '#e8a0d0']];
// 封筒の中のカード
const CARD = [[1, 1], [98, 1], [41, 3], [58, 3], [90, 2]];
// 答えとハズレ
const ANS = ['きろく', 'ぜろかい', 'てがみのうら', 'ふうとうのなかみ', 'はずれこそ'];
const HZ = ['ねずみ', 'ぜろまえ', 'らうのみがて', 'どふうとほうのるなかみな', 'はずれをよろしく'];
const QN = ['第一問', '第二問', '第三問', '第四問', '第五問'];

/* ============ ミニ配信画面（ファンアートと本物） ============ */
function miniScreen(fan) {
  const kinoko = fan ? `<g><rect x="27" y="47" width="8" height="13" rx="2" fill="#f6efe0"/><path d="M19 49 Q31 30 43 49Z" fill="#e8504a"/><circle cx="27" cy="43" r="2.2" fill="#fff"/><circle cx="35" cy="44" r="1.8" fill="#fff"/><circle cx="31" cy="38" r="1.6" fill="#fff"/><ellipse cx="31" cy="50" rx="10" ry="4" fill="#ffe9a0" opacity=".35"/></g>` : '';
  const robot = fan ? `<g><line x1="109" y1="112" x2="109" y2="118" stroke="#9aa5b4" stroke-width="1.6"/><circle cx="109" cy="111" r="2" fill="#ff7b7b"/><rect x="102" y="118" width="14" height="10" rx="2" fill="#b8c2d0"/><circle cx="106" cy="123" r="1.6" fill="#2a2c3c"/><circle cx="112" cy="123" r="1.6" fill="#2a2c3c"/>
    <rect x="100" y="129" width="18" height="13" rx="2" fill="#9aa5b4"/><rect x="105" y="132" width="8" height="5" rx="1" fill="#6fe3ff"/><rect x="96" y="130" width="3" height="9" rx="1.5" fill="#9aa5b4"/><rect x="119" y="130" width="3" height="9" rx="1.5" fill="#9aa5b4"/></g>` : '';
  const kuma = fan ? `<g><circle cx="233" cy="117" r="3.6" fill="#a8703f"/><circle cx="247" cy="117" r="3.6" fill="#a8703f"/><circle cx="240" cy="124" r="8" fill="#b9814f"/><ellipse cx="240" cy="127" rx="3.6" ry="2.6" fill="#e8c9a0"/><circle cx="237" cy="122" r="1.1" fill="#2a1a10"/><circle cx="243" cy="122" r="1.1" fill="#2a1a10"/>
    <ellipse cx="240" cy="138" rx="10" ry="8" fill="#b9814f"/><ellipse cx="240" cy="139" rx="5" ry="4.5" fill="#e8c9a0"/></g>` : '';
  return `<svg viewBox="0 0 320 180" class="ms" role="img" aria-label="${fan ? 'ファンアート' : '今夜の配信画面'}">
  <rect width="320" height="180" fill="#2b2450"/>
  <rect width="160" height="4" fill="#ff7bd5"/><rect x="160" width="160" height="4" fill="#6fe3ff"/>
  <rect x="122" y="22" width="86" height="84" fill="#3a3168"/>
  ${[0, 1, 2, 3].map(i => `<line x1="${122 + i * 21.5 + 21.5}" y1="22" x2="${122 + i * 21.5 + 21.5}" y2="106" stroke="#2b2450" stroke-width="1.4"/><line x1="122" y1="${22 + i * 21 + 21}" x2="208" y2="${22 + i * 21 + 21}" stroke="#2b2450" stroke-width="1.4"/>`).join('')}
  <g transform="rotate(-3 107 39)"><rect x="98" y="26" width="19" height="26" rx="1.5" fill="#f6e7c1"/><text x="107.5" y="45" font-size="15" text-anchor="middle" fill="#c0394b" font-weight="700" ${MIN}>？</text></g>
  <rect x="12" y="30" width="80" height="92" rx="2" fill="#4a3a5e"/><rect x="15" y="33" width="74" height="86" fill="#2e2442"/>
  ${[60, 90, 119].map(y => `<rect x="13" y="${y}" width="78" height="3" fill="#6a5280"/>`).join('')}
  ${[['#e8728a', 50, 17], ['#6fc3e0', 56, 20], ['#f2c45a', 62, 15], ['#9ad17a', 68, 19], ['#b79ae8', 74, 16], ['#f08a6a', 80, 18]].map(([c, x, h]) => `<rect x="${x}" y="${60 - h}" width="5" height="${h}" fill="${c}"/>`).join('')}
  ${kinoko}
  <path d="M20 90 L32 90 L30 80 L22 80Z" fill="#d9825a"/><path d="M26 80 Q16 70 15 62 Q24 68 26 78 Q28 64 35 60 Q33 72 27 80Z" fill="#5aa86a"/>
  ${[0, 1, 2, 3, 4].map(k => `<rect x="${50 + k * 8}" y="76" width="6" height="14" fill="${['#e8728a', '#6fc3e0', '#f2c45a', '#9ad17a', '#b79ae8'][k]}"/>`).join('')}
  <rect x="44" y="105" width="26" height="14" rx="2" fill="#c99ae8"/><rect x="22" y="108" width="18" height="11" rx="2" fill="#6fc3e0"/>
  <rect x="236" y="20" width="70" height="66" rx="2" fill="#8a7aa0"/><rect x="239" y="23" width="64" height="60" fill="#16204a"/>
  <circle cx="290" cy="34" r="6" fill="#fff3c0"/>${[[248, 30], [262, 40], [276, 28], [252, 50], [296, 52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r=".9" fill="#fff"/>`).join('')}
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${240 + k * 8}" y="${83 - (12 + (k * 7) % 14)}" width="7" height="${12 + (k * 7) % 14}" fill="#151a3a"/>`).join('')}
  <path d="M232 18 Q240 50 234 90 L228 90 L228 18Z" fill="#e8a0c8"/><path d="M310 18 Q302 50 308 90 L314 90 L314 18Z" fill="#e8a0c8"/>
  <rect x="230" y="88" width="84" height="4" fill="#a08cb8"/>
  <path d="M245 88 L255 88 L254 82 L246 82Z" fill="#d9825a"/><rect x="248" y="68" width="4" height="15" rx="2" fill="#5aa86a"/><rect x="244" y="72" width="3" height="7" rx="1.5" fill="#5aa86a"/>
  <g><ellipse cx="292" cy="84" rx="8" ry="4.6" fill="#b8b8c8"/><circle cx="286" cy="79" r="2.8" fill="#b8b8c8"/><circle cx="291" cy="78.4" r="2.8" fill="#b8b8c8"/><circle cx="285.4" cy="83" r=".8" fill="#333"/><path d="M300 85 Q305 83 304 79" stroke="#b8b8c8" stroke-width="1" fill="none"/></g>
  <ellipse cx="165" cy="78" rx="23" ry="25" fill="#4a3550"/>
  <path d="M132 150 Q134 108 165 102 Q196 108 198 150Z" fill="#b9a4e0"/><path d="M158 104 L165 118 L172 104" stroke="#8f7ac0" stroke-width="1.4" fill="none"/>
  <circle cx="165" cy="78" r="17" fill="#f8e1d4"/><path d="M147 76 Q148 58 165 57 Q182 58 183 76 Q174 66 165 70 Q156 66 147 76Z" fill="#4a3550"/>
  <circle cx="159" cy="80" r="1.8" fill="#4a3550"/><circle cx="171" cy="80" r="1.8" fill="#4a3550"/><path d="M161 87 Q165 90 169 87" stroke="#c0606a" stroke-width="1.2" fill="none"/>
  <path d="M145 80 Q142 52 165 50 Q188 52 185 80" fill="none" stroke="#2a2c3c" stroke-width="3"/>
  <path d="M150 58 L148 48 L157 54Z M180 58 L182 48 L173 54Z" fill="#6fd3e0"/>
  <rect x="140" y="74" width="7" height="13" rx="3" fill="#6fd3e0"/><rect x="183" y="74" width="7" height="13" rx="3" fill="#6fd3e0"/>
  <rect y="140" width="320" height="40" fill="#5a4034"/><rect y="139" width="320" height="2.4" fill="#a07a60"/>
  ${robot}
  <rect x="140" y="146" width="52" height="8" rx="2" fill="#2a2c3c"/><rect x="141" y="153" width="50" height="1.4" fill="#ff7bd5"/>
  <rect x="207" y="134" width="11" height="13" rx="2" fill="#f2f0e6"/><path d="M218 137 Q223 138 222 142 Q221 145 218 144" stroke="#f2f0e6" stroke-width="2" fill="none"/>
  ${kuma}
  <rect x="5" y="8" width="34" height="11" rx="2.5" fill="#e0304a"/><text x="22" y="16.6" text-anchor="middle" font-size="7.4" font-weight="700" fill="#fff" ${FONT}>● LIVE</text>
  <rect y="164" width="320" height="16" fill="#000" opacity=".55"/><text x="8" y="175.5" font-size="8.6" fill="#fff" font-weight="700" ${FONT}>ヒナタの謎部屋</text>
</svg>`;
}

/* ============ パネル ============ */
const PANELS = {
  envelope: () => `<div class="pp envp"><svg viewBox="0 0 240 150" width="100%" style="display:block">
      <rect width="240" height="150" rx="8" fill="#241c44"/>
      <g transform="translate(30 22)"><rect width="180" height="110" rx="4" fill="#fbf6ea"/><path d="M0 0 L90 62 L180 0" fill="none" stroke="#d9cfb8" stroke-width="2"/>
        <circle cx="90" cy="62" r="13" fill="#f08a3a"/>${LANTERN.replace('<svg viewBox="0 0 20 20" width="100%" height="100%"><rect width="20" height="20" fill="#f08a3a"/>', '<svg x="80" y="52" width="20" height="20" viewBox="0 0 20 20">')}
        <text x="16" y="94" font-size="11" fill="#5a4a3a" ${MIN}>ヒナタさまへ</text><text x="166" y="98" text-anchor="end" font-size="9" fill="#9a8a7a" ${MIN}>差出人：なし</text></g>
    </svg></div><div class="cap">今夜とどいた おたより（封には ちょうちんのシール）</div>`,
  letter: () => `<div class="lt"><div class="lh">ヒナタへ</div>
      <p>100回目の配信、おめでとう。<br>謎を五つ、用意しました。<br>全部とけたら、わたしがだれか、わかります。</p>
      <ol>
        <li><b>第一問</b>同封の絵を見て。わたしの絵にだけある物の、頭の字を、左から。</li>
        <li><b>第二問</b>15分・45分・100分・130分。第一問の答えの中から、この長さのものをさがし、頭の字を、この順に。</li>
        <li><b>第三問</b>今夜はじめてコメントする人たちの、ことばの頭の字を、順に。</li>
        <li><b>第四問・第五問</b>答えが、案内します。</li>
      </ol>
      <p class="last">最後に――五つの答えは、ものさしになる。</p>
      <div class="sg">0番目の視聴者より</div></div><div class="cap">挑戦状（表）</div>`,
  fanart: () => `<div class="fa" data-v="0">
      <div class="fa-tg"><button type="button" class="on0" onclick="this.closest('.fa').dataset.v='0'">わたしの絵</button><button type="button" class="on1" onclick="this.closest('.fa').dataset.v='1'">今夜の配信画面</button></div>
      <div class="fa-row"><figure class="fa-f fa-fan"><figcaption>わたしの絵（ファンアート）</figcaption>${miniScreen(true)}</figure><figure class="fa-f fa-real"><figcaption>今夜の配信画面</figcaption>${miniScreen(false)}</figure></div>
    </div><div class="cap">見くらべて、絵にだけある物をさがそう<span class="tgcap">（ボタンで切りかえ）</span></div>`,
  archive: () => `<div class="arc"><div class="ah"><span>ヒナタの謎部屋</span><em>アーカイブ（新しい順）</em></div>
      ${ARC.map(([n, t, d, m, c, g]) => `<div class="ar"><div class="th" style="background:${c}"><i>${g}</i><u>#${n}</u><s>${d}</s></div><div class="ai"><b>#${n} ${esc(t)}</b><small>${m}</small></div></div>`).join('')}
    </div><div class="cap">サムネの右下は、動画の長さ（時間:分:秒）</div>`,
  chatlog: () => `<div class="cl"><div class="ch"><span>💬 コメント欄（第三問のころ）</span><em>${WAKABA}＝このチャンネルで はじめてコメントした人</em></div>
      <div class="cb">${CHATLOG.map(([k, t]) => cmLine(k, t)).join('')}</div></div><div class="cap">上が古いコメント、下が新しいコメント</div>`,
  back: () => `<div class="gb"><div class="gh">第四問</div><div class="gt">ヒナタの口ぐせスタンプを四つ、消せ。<br>のこった字を、左上から読め。</div>
      <div class="gg">${[...GRID].map(ch => `<span>${ch}</span>`).join('')}</div></div><div class="cap">手紙のうら</div>`,
  stamps: () => `<div class="stp"><div class="sh">スタンプ一覧</div>
      <div class="sg2">口ぐせスタンプ</div><div class="srow">${STAMPS.map(([t, c, g]) => `<span class="st" style="--c:${c}"><i>${g}</i>${t}</span>`).join('')}</div>
      <div class="sg2">リアクション</div><div class="srow">${REACT.map(([t, c]) => `<span class="st sm" style="--c:${c}">${t}</span>`).join('')}</div>
    </div><div class="cap">ヒナタのチャンネルのスタンプ</div>`,
  card: () => `<div class="cd"><div class="ct">第五問</div><div class="cs">わたしの好きな、五つの場面</div>
      <div class="cn">${CARD.map(([a, b]) => `<span>#${a}<i>‐</i>${b}</span>`).join('')}</div></div><div class="cap">封筒の中に はりついていたカード</div>`,
  hazure: api => {
    const f = api.flags, rows = HZ.map((h, i) => f['hz' + (i + 1)] ? `<li><b>${QN[i]}</b><span>${h}</span></li>` : '').join('');
    return `<div class="hzb"><div class="hh">ハズレ帳 <small>（今夜のハズレくん）</small></div><ul>${rows || '<li class="e">まだありません</li>'}</ul></div><div class="cap">配信の最後に発表する、名物コーナーのメモ</div>`;
  },
  final: api => {
    const f = api.flags;
    return `<div class="fin"><div class="fl1">「五つの答えは、ものさしになる」<br>第五問の答え：「ハズレこそ」</div>
      <table><tr><th></th><th>正解</th><th>ハズレくん</th></tr>
      ${ANS.map((a, i) => `<tr><td>${QN[i]}</td><td>${f['q' + (i + 1)] ? a : '？'}</td><td>${f['hz' + (i + 1)] ? HZ[i] : '？'}</td></tr>`).join('')}</table></div>
      <div class="cap">今夜の答えと、ハズレ帳</div>`;
  },
  poll: () => `<div class="poll"><div class="ph">📊 アンケート：差出人は、だれ？</div>
      ${[['まめ大福', 48], ['ハズレくん', 23], ['しお（モデ）', 17], ['初見さんのだれか', 12]].map(([n, p]) => `<div class="pr"><span>${n}</span><i style="width:${p}%"></i><b>${p}%</b></div>`).join('')}
      <div class="pn">※ゲーム内の投票です。配信中なら、リスナーさんにも聞いてみよう</div></div>`,
  studio: () => `<div class="sd"><div class="sdh">配信者ダッシュボード ▸ コンテンツ</div>
      <div class="tabs"><span>公開</span><span class="on">限定公開</span><span>下書き</span></div>
      <div class="ar"><div class="th" style="background:#3b3e52"><i>TEST</i><u>#000</u><s>0:08:12</s></div><div class="ai"><b>#000 テスト配信</b><small>限定公開・2年前・視聴者数 1</small></div></div>
    </div><div class="cap">まちがえて公開してしまい、すぐ限定公開にもどした配信</div>`,
  zero: () => `<div class="zr"><div class="zv"><svg viewBox="0 0 200 112" width="100%" style="display:block"><rect width="200" height="112" fill="#1e1a30"/><rect width="200" height="112" fill="#fff" opacity=".04"/>
        <ellipse cx="100" cy="58" rx="20" ry="22" fill="#4a3550"/><circle cx="100" cy="56" r="15" fill="#e8d2c6"/><path d="M84 56 Q86 40 100 39 Q114 40 116 56 Q108 48 100 51 Q92 48 84 56Z" fill="#4a3550"/><path d="M70 112 Q72 80 100 76 Q128 80 130 112Z" fill="#8a80a0"/>
        <text x="8" y="14" font-size="9" fill="#fff" opacity=".7" ${FONT}>#000 テスト配信</text><text x="192" y="106" text-anchor="end" font-size="8" fill="#fff" opacity=".6" ${FONT}>視聴者 1</text></svg></div>
      <div class="zc"><div class="zh">チャットのリプレイ</div>${cmLine('old', '見えてるよ', '0:03:41')}</div></div><div class="cap">二年前のテスト配信。コメントは、ひとつだけ</div>`,
  endcard: () => `<div class="ec"><div class="e1">配信は終了しました</div><div class="e2">ご視聴、ありがとうございました！</div><div class="e3">ヒナタの謎部屋 #100</div>
      <div class="e4"><span>配信タイトルに使える一言</span><b>【謎解き】今夜の配信、謎あり。</b></div>
      <div class="e4"><span>ネタバレなしの感想に</span><b>コメント欄を、信じろ。</b></div></div>`,
};

const CSS = `:root{--accent:#7a5ad8;--gold:#ffd0f0;--panel:rgba(16,12,36,.88);--line:rgba(190,160,255,.45)}
.btn.primary{background:#7a5ad8;border-color:#b9a4ff}
.overlay{background:radial-gradient(ellipse at center, rgba(40,26,80,.86), rgba(6,4,18,.97))}
#name{background:#2a1f4a}
#panel{background:rgba(20,14,42,.95);max-height:calc(100% - 330px);overflow-y:auto;top:calc(max(12px,env(safe-area-inset-top)) + 70px)}
.cm .av.lnt{background:none}.cm .av svg{display:block;width:18px;height:18px}
#hsHud{position:absolute;top:max(12px,env(safe-area-inset-top));left:12px;z-index:7;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100% - 420px);font-size:13px;pointer-events:none;transition:opacity .4s}
#hsHud.off{opacity:0}
#hsHud span{background:rgba(10,8,24,.72);border:1px solid rgba(190,160,255,.3);border-radius:6px;padding:4px 8px;white-space:nowrap}
#hsHud .lv{background:#e0304a;border-color:#ff8a9a;font-weight:700;letter-spacing:.06em}
#hsHud.ended .lv{background:#555;border-color:#888}
#hsHud b{font-weight:700;color:#fff}
#hsHud .tk{display:none;background:#5a3ad0;border-color:#c9b4ff;animation:hsPulse 1.6s infinite}
#hsHud.think .tk{display:inline-block}
@keyframes hsPulse{50%{opacity:.6}}
#hsHud .tt{flex-basis:100%;font-size:13px;color:#eae0ff;background:rgba(10,8,24,.6);border-radius:6px;padding:4px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:460px}
#hsChat{position:absolute;z-index:3;pointer-events:none;font-size:13px;line-height:1.45;transition:opacity .4s}
#hsChat.off{opacity:0}
#hsChat .hd{font-size:12px;color:#cdbdf5;padding:6px 10px;border-bottom:1px solid rgba(190,160,255,.25)}
#hsLog{display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding:4px 8px 6px}
.cm{display:flex;align-items:flex-start;gap:5px;padding:3px 0;animation:hsIn .3s}
@keyframes hsIn{from{opacity:0;transform:translateY(6px)}}
.cm .av{flex:0 0 18px;width:18px;height:18px;border-radius:50%;font-style:normal;font-size:10px;display:grid;place-items:center;color:#fff;font-weight:700;overflow:hidden;margin-top:1px}
.cm .un{flex:0 0 auto;color:#bfaef0;font-weight:700;white-space:nowrap}
.cm .un.md{color:#7fd0ff}.cm .un em{font-style:normal;font-size:9px;background:#3a7ad0;color:#fff;border-radius:3px;padding:0 3px;margin-left:3px;vertical-align:1px}
.cm span{color:#f4eeff;word-break:break-all}
.cm s{text-decoration:none;color:#9a8fc0;font-size:11px;flex:0 0 auto;margin-top:1px}
.wk{display:inline-block;width:10px;height:14px;vertical-align:-2px;margin-right:3px;background:linear-gradient(90deg,#f6d33a 50%,#3fae5a 50%);clip-path:polygon(50% 0,100% 18%,100% 100%,50% 82%,0 100%,0 18%);flex:0 0 auto}
@media (min-width:1000px){#hsChat{right:12px;top:calc(max(12px,env(safe-area-inset-top)) + 46px);bottom:250px;width:270px;background:rgba(12,9,30,.66);border:1px solid rgba(190,160,255,.3);border-radius:10px;display:flex;flex-direction:column}#hsLog{flex:1}}
@media (max-width:999px){#hsChat{left:10px;right:10px;top:calc(max(12px,env(safe-area-inset-top)) + 44px);height:70px;background:linear-gradient(rgba(12,9,30,.62),rgba(12,9,30,.25));border-radius:8px;font-size:12px}#hsChat .hd{display:none}#hsLog{height:100%;padding:2px 8px}#hsHud{max-width:none}#hsHud .tt,#hsHud .tm{display:none}#hsHud .tk{display:none!important}}
@media (max-width:999px) and (min-width:641px){#hsChat{right:auto;width:46%}}
@media (max-width:640px){#hsHud{z-index:3;top:calc(max(12px,env(safe-area-inset-top)) + 42px);left:10px;font-size:11px;gap:4px}#hsHud span{padding:2px 6px}#hsChat{top:calc(max(12px,env(safe-area-inset-top)) + 66px);height:62px}.ar{padding:2px 0}.th{flex-basis:56px;height:31px}.th i{font-size:13px}.ai b{font-size:12px}.ai small{font-size:10px}.cl{font-size:11.5px;line-height:1.3}.cb .cm{padding:1px 0}.cb .cm .av{flex-basis:15px;width:15px;height:15px;font-size:9px}.cb .cm .av svg{width:15px;height:15px}.ch{padding:4px 8px}}
#hsFlow{position:absolute;left:0;right:0;top:16%;height:34%;z-index:3;pointer-events:none;overflow:hidden}
.fl{position:absolute;left:100%;white-space:nowrap;font-weight:700;font-size:clamp(18px,3vw,30px);color:#fff;text-shadow:0 0 3px #000,0 0 3px #000,0 2px 6px rgba(0,0,0,.8);animation:hsFlow linear forwards}
@keyframes hsFlow{to{transform:translateX(calc(-100vw - 100%))}}
@media (prefers-reduced-motion:reduce){.fl{display:none}}
#titleScreen .hsNote{font-size:12px;max-width:30em;line-height:1.8;color:var(--ink-dim)}
.pp{background:#fbf6ea;color:#3a2c22;border-radius:10px;padding:6px;font-family:"Zen Maru Gothic",sans-serif}
.envp{width:min(70vw,260px);background:#241c44}
/* 挑戦状 */
.lt{width:min(84vw,400px);background:#fbf6ea;color:#2f2440;border-radius:6px;padding:14px 18px 12px;font-family:"Shippori Mincho",serif;font-size:13.5px;line-height:1.75;box-shadow:inset 0 0 30px rgba(170,140,90,.25)}
.lt .lh{font-weight:700;font-size:15px;margin-bottom:4px}
.lt p{margin:0 0 6px}.lt ol{list-style:none;margin:0 0 6px;padding:0}
.lt li{margin:0 0 5px;padding-left:4.6em;text-indent:-4.6em}
.lt li b{display:inline-block;width:4.6em;text-indent:0;color:#7a3a8a}
.lt li:last-child b{width:auto;margin-right:.6em}
.lt .last{font-weight:700;color:#7a3a8a}
.lt .sg{text-align:right;font-weight:700}
/* ファンアート */
.fa{width:min(92vw,760px)}
.fa-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.fa-f{margin:0}.fa-f figcaption{font-size:12px;color:#d9ccff;text-align:center;margin-bottom:4px}
.fa-f .ms{display:block;width:100%;height:auto;border-radius:4px}
.fa-fan .ms{border:5px solid #fbf6ea;box-shadow:0 0 0 1px #c9b98f}
.fa-real .ms{border:5px solid #121018;box-shadow:0 0 0 1px #555}
.fa-tg{display:none;gap:6px;justify-content:center;margin-bottom:6px}
.fa-tg button{font:inherit;font-size:13px;padding:6px 12px;border-radius:8px;border:1px solid rgba(190,160,255,.5);background:rgba(40,30,80,.9);color:#eee;cursor:pointer}
.fa[data-v="0"] .on0,.fa[data-v="1"] .on1{background:#7a5ad8;border-color:#c9b4ff}
.tgcap{display:none}
@media (max-width:640px){.fa{width:min(86vw,340px)}.fa-tg{display:flex}.fa-row{grid-template-columns:1fr}.fa[data-v="0"] .fa-real,.fa[data-v="1"] .fa-fan{display:none}.tgcap{display:inline}}
/* アーカイブ */
.arc,.sd{width:min(88vw,420px);background:#f6f4fb;color:#24203a;border-radius:8px;padding:6px 8px;font-family:"Zen Maru Gothic",sans-serif}
.ah{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;font-size:13px;padding:0 2px 4px;border-bottom:1px solid #ddd}
.ah em{font-style:normal;font-size:11px;color:#777;font-weight:500}
.ar{display:flex;gap:8px;align-items:center;padding:3px 0;border-bottom:1px solid #eceaf4}
.th{position:relative;flex:0 0 62px;height:35px;border-radius:4px;overflow:hidden;color:#fff}
.th i{position:absolute;left:5px;top:2px;font-style:normal;font-weight:700;font-size:16px;text-shadow:0 1px 2px rgba(0,0,0,.3)}
.th u{position:absolute;right:4px;top:2px;text-decoration:none;font-size:9px;font-weight:700;opacity:.9}
.th s{position:absolute;right:2px;bottom:2px;text-decoration:none;background:rgba(0,0,0,.82);color:#fff;font-size:10px;font-weight:700;padding:0 3px;border-radius:3px;letter-spacing:.02em}
.ai{min-width:0;display:flex;flex-direction:column}
.ai b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai small{font-size:10.5px;color:#777}
/* コメント欄スナップショット */
.cl{width:min(88vw,400px);background:#14112a;border:1px solid rgba(190,160,255,.35);border-radius:8px;font-size:12.5px;line-height:1.4}
.ch{display:flex;flex-direction:column;gap:2px;padding:6px 10px;border-bottom:1px solid rgba(190,160,255,.25);font-size:12px;color:#d9ccff}
.ch em{font-style:normal;font-size:11px;color:#bfb0e8}
.cb{padding:4px 10px 6px}.cb .cm{animation:none;padding:2px 0}
/* 手紙のうら */
.gb{width:min(80vw,300px);background:#fbf6ea;color:#2f2440;border-radius:6px;padding:10px 12px;font-family:"Shippori Mincho",serif;text-align:center;box-shadow:inset 0 0 30px rgba(170,140,90,.25)}
.gh{font-weight:700;color:#7a3a8a}.gt{font-size:12.5px;line-height:1.6;margin:2px 0 8px}
.gg{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;width:min(64vw,220px);margin:0 auto}
.gg span{aspect-ratio:1;display:grid;place-items:center;font-size:clamp(17px,5vw,22px);font-weight:700;border:1px solid #d9cfb8;border-radius:4px;background:#fffdf6}
/* スタンプ */
.stp{width:min(86vw,380px);background:#1c1838;border:1px solid rgba(190,160,255,.35);border-radius:8px;padding:8px 10px}
.stp .sh{font-size:13px;font-weight:700;color:#e8dcff;margin-bottom:4px}
.sg2{font-size:11px;color:#bfb0e8;margin:6px 0 4px}
.srow{display:flex;flex-wrap:wrap;gap:6px}
.st{display:inline-flex;align-items:center;gap:4px;background:var(--c);color:#2a2040;font-weight:700;font-size:13px;border-radius:999px;padding:4px 10px 4px 5px}
.st i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:11px}
.st.sm{padding:4px 10px}
/* カード */
.cd{width:min(78vw,300px);background:#fffaf0;color:#2f2440;border-radius:8px;padding:12px 14px;font-family:"Shippori Mincho",serif;text-align:center;border:2px dashed #c9a0d8}
.ct{font-weight:700;color:#7a3a8a}.cs{font-size:13px;margin-bottom:8px}
.cn{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px}
.cn span{font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:clamp(17px,4.6vw,21px);background:#f3ecff;border-radius:6px;padding:2px 8px}
.cn i{font-style:normal;margin:0 3px;color:#9a7ab0}
/* ハズレ帳 */
.hzb{width:min(80vw,320px);background:#fffdf4;color:#3a2c22;border-radius:6px;padding:8px 12px;background-image:repeating-linear-gradient(#fffdf4 0 25px,#e2dcf0 25px 26px)}
.hh{font-weight:700;color:#d06a2a;font-size:14px;line-height:26px}.hh small{font-weight:500;color:#8a7a6a;font-size:11px}
.hzb ul{list-style:none;margin:0;padding:0}.hzb li{display:flex;gap:10px;line-height:26px;font-size:14px}
.hzb li b{color:#7a5ad8;flex:0 0 4em}.hzb li.e{color:#999}
/* 最後の謎 */
.fin{width:min(90vw,440px);background:#f6f4fb;color:#24203a;border-radius:8px;padding:8px 10px}
.fl1{font-family:"Shippori Mincho",serif;font-weight:700;font-size:13px;line-height:1.6;text-align:center;color:#7a3a8a;margin-bottom:6px}
.fin table{width:100%;border-collapse:collapse;font-size:clamp(12px,3.4vw,14px)}
.fin th{font-size:11px;color:#777;font-weight:500;text-align:left;padding:2px 4px}
.fin td{padding:4px;border-top:1px solid #e2def0;letter-spacing:.06em}
.fin td:first-child{color:#7a5ad8;font-weight:700;white-space:nowrap;letter-spacing:0}
.fin td:nth-child(3){color:#d06a2a;font-weight:700;word-break:break-all}
/* アンケート */
.poll{width:min(84vw,360px);background:#1c1838;border:1px solid rgba(190,160,255,.35);border-radius:8px;padding:10px 12px}
.ph{font-weight:700;font-size:14px;margin-bottom:8px;color:#efe6ff}
.pr{position:relative;display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.06);border-radius:6px;padding:6px 10px;margin-bottom:5px;overflow:hidden;font-size:13px}
.pr i{position:absolute;left:0;top:0;bottom:0;background:rgba(122,90,216,.55);z-index:0}
.pr span,.pr b{position:relative;z-index:1}
.pn{font-size:11px;color:#bfb0e8;margin-top:4px;line-height:1.5}
/* ダッシュボード・#000 */
.sdh{font-weight:700;font-size:13px;margin-bottom:6px}
.tabs{display:flex;gap:4px;margin-bottom:6px}.tabs span{font-size:12px;padding:3px 10px;border-radius:999px;background:#e6e2f2;color:#666}.tabs .on{background:#7a5ad8;color:#fff}
.zr{width:min(90vw,460px);display:grid;grid-template-columns:1.2fr 1fr;gap:8px}
.zv{border-radius:6px;overflow:hidden;filter:saturate(.6)}
.zc{background:#14112a;border:1px solid rgba(190,160,255,.35);border-radius:6px;padding:6px 8px;font-size:12.5px}
.zh{font-size:11px;color:#bfb0e8;margin-bottom:6px}
@media (max-width:520px){.zr{grid-template-columns:1fr}}
/* 配信終了 */
.ec{width:min(86vw,400px);background:linear-gradient(160deg,#2a1f5a,#14102e);border:1px solid rgba(190,160,255,.5);border-radius:10px;padding:16px 14px;text-align:center}
.e1{font-size:12px;color:#bfb0e8;letter-spacing:.2em}.e2{font-family:"Shippori Mincho",serif;font-weight:700;font-size:clamp(17px,4.6vw,22px);margin:6px 0 2px;color:#fff}
.e3{font-size:12px;color:#d9ccff;margin-bottom:10px}
.e4{display:flex;flex-direction:column;gap:2px;background:rgba(255,255,255,.07);border-radius:8px;padding:6px 8px;margin-top:6px}
.e4 span{font-size:11px;color:#bfb0e8}.e4 b{font-size:14px;color:#ffe8a8;user-select:text}
.note .pv .lt,.note .pv .fa,.note .pv .arc,.note .pv .cl,.note .pv .gb,.note .pv .stp,.note .pv .cd,.note .pv .hzb,.note .pv .fin,.note .pv .zr,.note .pv .sd{max-width:100%}
@media (max-width:999px){#panel{top:calc(max(12px,env(safe-area-inset-top)) + 46px)}}
@media (max-width:640px){#panel{padding:10px 10px 8px;max-height:calc(100% - 290px)}}`;

/* ============ 配信画面の演出（HUD・コメント欄・流れるコメント） ============ */
const HS = { timers: [], t0: Date.now(), tick: null };
const TITLE99 = '【謎解き】リスナーさんの謎、ぜんぶ解く！ #99';
const TITLE100 = '【謎解き】リスナーさんの謎、ぜんぶ解く！ #100';
function hud(api) {
  const f = api.flags, h = api.$('hsHud'), c = api.$('hsChat');
  if (!h) return;
  h.classList.toggle('off', !f.live && !f.ended);
  h.classList.toggle('ended', !!f.ended);
  h.classList.toggle('think', !!f.think);
  c.classList.toggle('off', !f.live);
  api.$('hsView').textContent = f.vw || 87;
  api.$('hsTitle').textContent = f.t100 ? TITLE100 : TITLE99;
  api.$('hsLive').textContent = f.ended ? '配信終了' : '● LIVE';
}
function addChat(api, k, t) {
  const log = api.$('hsLog'); if (!log) return;
  log.insertAdjacentHTML('beforeend', cmLine(k, t));
  while (log.children.length > 30) log.firstElementChild.remove();
}
function chatNow(api, list, gap = 380) {
  list.forEach(([k, t], i) => HS.timers.push(setTimeout(() => addChat(api, k, t), i * gap)));
}
function flowNow(api, list, gap = 260) {
  const box = api.$('hsFlow'); if (!box) return;
  list.forEach((t, i) => HS.timers.push(setTimeout(() => {
    const s = document.createElement('div'); s.className = 'fl'; s.textContent = t;
    s.style.top = (Math.floor(Math.random() * 6) * 16) + '%';
    s.style.animationDuration = (5 + Math.random() * 2.5) + 's';
    s.addEventListener('animationend', () => s.remove());
    box.appendChild(s);
  }, i * gap)));
}
function clearFx(api) {
  HS.timers.forEach(clearTimeout); HS.timers = [];
  const log = api.$('hsLog'), fl = api.$('hsFlow');
  if (log) log.innerHTML = ''; if (fl) fl.innerHTML = '';
}
function fmt(s) { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function startClock(api, offsetSec) {
  HS.t0 = Date.now() - offsetSec * 1000;
  if (HS.tick) return;
  HS.tick = setInterval(() => { const el = api.$('hsTime'); if (el && !api.flags.ended) el.textContent = fmt(Math.floor((Date.now() - HS.t0) / 1000)); }, 1000);
}

/* ============ 作品の設定 ============ */
Nazo.boot({
  id: 'haishin',
  title: '今夜の配信、謎あり。',
  titleHTML: '今夜の配信、<br>謎あり。',
  label: '配信で遊べる謎解きノベル',
  minutes: '約20〜30分',
  hashtag: '今夜の配信謎あり',
  clearTitle: 'ご視聴、ありがとうございました。',
  cardTitle: ['今夜の配信、', '謎あり。'],
  cardTop: '#2a1f5a', cardBottom: '#0c0920',
  workPage: '../../works/haishin.html',
  guideline: '../../streaming.html',
  bg: makeBG(),
  chara: { ...CHARA_OPT, svg: CHARA_SVG },
  hub: 'hub', hubBgm: 'bright',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.intro, t: '今夜の配信', p: '「ヒナタの謎部屋」、配信99回目。\nリスナーさんの謎を、みんなで解く回。' },
    { if: f => f.intro, t: '常連さんたち', p: 'まめ大福：#1の1コメから見ている古参。「最初の視聴者はわたし」が口ぐせ。\nしお：モデレーター。\nハズレくん：毎回、配信のはじめに「見えてるよ」とだけ書く。謎の答えは、いつもハズレ。' },
    { if: f => f.intro, t: '挑戦状', p: '差出人は「0番目の視聴者」。今夜は99回目なのに「100回目」と書いてある。', pv: 'letter' },
    { if: f => f.seenFan && !f.q1, t: 'ファンアート（第一問）', pv: 'fanart' },
    { if: f => f.q1, t: 'ファンアート（第一問）', p: '解けた：「きろく」（絵にだけある、きのこ・ロボット・くま）', pv: 'fanart' },
    { if: f => f.seenArc && !f.q2, t: 'アーカイブ一覧（第二問）', p: '15分・45分・100分・130分の記録をさがす。', pv: 'archive' },
    { if: f => f.q2, t: 'アーカイブ一覧', p: '解けた：「ぜろかい」（100分＝1:40:00、130分＝2:10:00）', pv: 'archive' },
    { if: f => f.seenChat && !f.q3, t: 'コメント欄（第三問）', pv: 'chatlog' },
    { if: f => f.q3, t: 'コメント欄（第三問）', p: '解けた：「てがみのうら」（🔰の六人のことばの頭）', pv: 'chatlog' },
    { if: f => f.seenBack && !f.q4, t: '手紙のうら（第四問）', pv: 'back' },
    { if: f => f.seenBack, t: 'スタンプ一覧', pv: 'stamps' },
    { if: f => f.q4, t: '手紙のうら（第四問）', p: '解けた：「ふうとうのなかみ」', pv: 'back' },
    { if: f => f.seenCard && !f.q5, t: '封筒の中のカード（第五問）', p: '「#数字‐数字」の組が五つ。', pv: 'card' },
    { if: f => f.q5, t: '封筒の中のカード（第五問）', p: '解けた：「ハズレこそ」（#番号のタイトルの、何文字め）', pv: 'card' },
    { if: f => f.hz1, t: 'ハズレ帳', p: 'ハズレくんの答えをメモしておく、配信の名物コーナー。', pv: 'hazure' },
    { if: f => f.q5, t: '最後の謎', p: '挑戦状の最後の一行「五つの答えは、ものさしになる」と、第五問の答え「ハズレこそ」。', pv: 'final' },
    { if: f => f.q6, t: '最後の答え', p: '解けた：「見えてるよ」\n正解の文字数で、ハズレの何文字めかを読んだ。' },
  ],
  setup(api) {
    api.game.insertAdjacentHTML('beforeend', `<div id="hsHud" class="off" aria-hidden="true"><span class="lv" id="hsLive">● LIVE</span><span class="vw">👁 <b id="hsView">87</b></span><span class="tm">⏱ <b id="hsTime">0:00:00</b></span><span class="tk">🕒 みんなで考えるタイム</span><div class="tt" id="hsTitle"></div></div>
      <div id="hsChat" class="off" aria-hidden="true"><div class="hd">💬 コメント</div><div id="hsLog"></div></div><div id="hsFlow" aria-hidden="true"></div>`);
    const ts = api.$('titleScreen'), sb = ts && ts.querySelector('#startBtn');
    if (sb) sb.insertAdjacentHTML('beforebegin', '<div class="hsNote">ゲームの中のコメント欄は架空のものです。ひとりでも解けますが、配信ならリスナーさんといっしょに考えると、もっと楽しめます。</div>');
    hud(api); startClock(api, 0);
  },
  onReset(api) { clearFx(api); hud(api); },
  onContinue(api) {
    clearFx(api); hud(api);
    startClock(api, 600 + ['q1', 'q2', 'q3', 'q4', 'q5'].filter(k => api.flags[k]).length * 240);
    chatNow(api, [['shio', 'おかえりなさい〜'], ['mame', 'つづき、たのしみ！']]);
  },
  drawCard(x) {
    // 右側に、配信画面とコメント
    x.save();
    x.translate(950, 300); x.rotate(-.04);
    x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(-176, -150, 372, 250);
    x.fillStyle = '#2b2450'; x.fillRect(-190, -164, 372, 250);
    x.fillStyle = '#ff7bd5'; x.fillRect(-190, -164, 186, 7); x.fillStyle = '#6fe3ff'; x.fillRect(-4, -164, 186, 7);
    x.fillStyle = '#e0304a'; x.fillRect(-176, -146, 84, 28);
    x.fillStyle = '#fff'; x.font = '700 18px "Zen Maru Gothic", sans-serif'; x.fillText('● LIVE', -168, -126);
    x.fillStyle = '#ffe8a8'; x.font = '700 120px "Shippori Mincho", serif'; x.textAlign = 'center'; x.fillText('？', -4, 30);
    x.restore();
    x.font = '700 26px "Zen Maru Gothic", sans-serif'; x.textAlign = 'left';
    [['8888', 780, 470], ['わかった！', 930, 520], ['みんなで解こう', 820, 575], ['？？？', 1060, 450]].forEach(([t, a, b]) => {
      x.fillStyle = 'rgba(0,0,0,.6)'; x.fillText(t, a + 2, b + 2); x.fillStyle = '#fff'; x.fillText(t, a, b);
    });
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const WRONG = ['うーん、ちがうみたい。\nコメント欄も「？」だらけ。', 'それだと、意味が通らないかも。\n困ったら「ヒント」を押してね。'];
    const chat = (list, gap) => fx(() => chatNow(api, list, gap));
    const flow = list => fx(() => flowNow(api, list));
    const think = on => fx(() => { flags.think = on; hud(api); });
    const view = n => fx(() => { flags.vw = n; hud(api); });
    const solved = (k, vw) => fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags[k] = true; flags.think = false; if (vw) flags.vw = vw; hud(api); });
    // 表記ゆれ（漢字・数字→かな）をそろえてから norm。判定は完全一致
    const kana = a => norm(String(a).normalize('NFKC')
      .replace(/記録/g, 'きろく')
      .replace(/[0零]/g, 'ぜろ').replace(/回目/g, 'かいめ').replace(/回/g, 'かい')
      .replace(/手紙/g, 'てがみ').replace(/裏側/g, 'うらがわ').replace(/裏/g, 'うら')
      .replace(/封筒/g, 'ふうとう').replace(/中身/g, 'なかみ').replace(/中/g, 'なか')
      .replace(/外れ/g, 'はずれ')
      .replace(/見/g, 'み'));
    const sameLetters = (a, b) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('');

    return {
      /* ---- はじまり ---- */
      start: [
        fx(() => { Audio.play('bright'); Object.assign(flags, { live: false, ended: false, think: false, vw: 87, t100: false }); hud(api); api.showChara(false); }),
        N('金曜の夜、九時。\nわたしの部屋は、今夜も\n小さな配信スタジオになる。'),
        N('マイク、よし。カメラ、よし。\n配信開始のボタンを、押す。'),
        fx(() => { flags.live = true; hud(api); startClock(api, 0); api.showChara(); }),
        chat([['hz', '見えてるよ'], ['mame', 'こんひなた〜！'], ['nori', 'こんひなー'], ['shio', 'こんばんは〜。今夜もよろしく'], ['nuko', '待ってた']]),
        S('smile', 'こんひなた〜！\nヒナタの謎部屋、\nはじまるよ！', 'bounce'),
        S('normal', 'ハズレくん、1コメありがと！\n今日も「見えてるよ」だね。'),
        N('ハズレくん。配信のはじめに\nかならず「見えてるよ」とだけ\n書いてくれる人。'),
        N('そして、謎の答えは毎回ハズレ。\nそれが、うちの名物だ。'),
        chat([['mame', '最初の視聴者はわたしだからね〜'], ['nori', 'まめさん古参マウントｗ']]),
        S('smile', 'まめさんは、#1の1コメの人！\nいちばん古い視聴者さんだよ。'),
        S('normal', '今夜は、配信99回目。\nリスナーさんの謎を\nみんなで解いていくよ。'),
        S('think', 'ハズレくんの答えは、いつも通り\n「ハズレ帳」にメモして、\n最後に発表するね。'),
        chat([['hz', 'まかせて'], ['ponz', 'ハズレ帳たのしみ']]),
        S('normal', 'その前に……今日は\nおたよりが届いてるんだ。\n開けてみるね。'),
        fx(() => showPanel('envelope')),
        N('白い封筒。差出人の名前はない。\n封には、ちょうちんのシール。'),
        N('中には、手紙が一枚と、\n小さな絵が一枚。'),
        fx(() => { showPanel('letter'); flags.intro = true; Audio.play('mystery'); }),
        S('surprise', '「100回目の配信、\nおめでとう」……？'),
        S('think', 'え、今夜は99回目だよ？\n数えまちがいかな。'),
        S('normal', '「謎を五つ、用意しました。\n全部とけたら、わたしが\nだれか、わかります」'),
        S('think', '差出人は「0番目の視聴者」。\n……0番目？'),
        chat([['nori', '挑戦状きた！'], ['nuko', '0番目ってなに'], ['mame', '1番目はわたしだけど？'], ['hz', 'なんだろうね'], ['shio', '考察タイムだ']]),
        flow(['挑戦状！？', '0番目？', 'おもしろそう', 'わくわく']),
        S('smile', 'いいね、挑戦状！\nみんなで解こう！', 'bounce'),
        S('normal', '手紙や絵は「📖 手がかり」で\nいつでも見返せるよ。'),
        S('normal', 'コメント欄も見ててね。\nヒントがあるかも……\nないかも！'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); flags.think = false; hud(api); Audio.play(flags.q5 ? 'mystery' : 'bright'); save(); }),
        { t: 'choice', prompt: '配信中。どうする？', options: [
          { label: '🎨 同封の絵を見る（第一問）', to: 'fan', if: f => !f.q1 },
          { label: '🗂 アーカイブを開く（第二問）', to: 'arc', if: f => f.q1 && !f.q2 },
          { label: '💬 第三問に挑む', to: 'cmt', if: f => f.q2 && !f.q3 },
          { label: '✉ 手紙のうらを見る（第四問）', to: 'back', if: f => f.q3 && !f.q4 },
          { label: '📮 封筒の中を見る（第五問）', to: 'card', if: f => f.q4 && !f.q5 },
          { label: '🧩 最後の謎に挑む', to: 'fin', if: f => f.q5 && !f.q6 },
          { label: '📜 挑戦状を読み返す', to: 'letterV' },
          { label: '🗒 ハズレ帳を見る', to: 'hzV', if: f => f.hz1 },
          { label: '💬 コメントを読む', to: 'talk1', if: f => !f.t1 && !f.q2 },
          { label: '💬 コメントを読む', to: 'talk2', if: f => f.q2 && !f.t2 && !f.q5 },
        ]},
      ],

      /* ---- 寄り道 ---- */
      talk1: [
        chat([['mame', '#1のとき、わたしひとりだったよね'], ['nori', 'まめさん、その話好きｗ']]),
        S('smile', '#1のときは、まめさんだけ。\n視聴者1人で、ずっと\nふたりでしゃべってた。'),
        S('think', 'その前は、テストで何回か\n配信の練習もしたっけ。\nだれも見てないやつ。'),
        S('normal', 'カメラに向かって、ひとりで\n「見えてますか〜」って。\n……なつかしいな。'),
        fx(() => { flags.t1 = true; }),
        jump('hub'),
      ],
      talk2: [
        chat([['ponz', 'ハズレくんの答え、毎回ちょっと惜しいの何なんｗ'], ['nuko', 'わざとじゃね？'], ['hz', 'ちがうよ']]),
        S('smile', 'ハズレくんはね、答えを書くのが\nいつも、いちばん早いの。'),
        S('think', 'それで、いつもハズレ。\nでも、なんだか\nきれいなハズレなんだよね。'),
        fx(() => { flags.t2 = true; }),
        jump('hub'),
      ],
      letterV: [
        fx(() => showPanel('letter')),
        S('think', '「五つの答えは、\nものさしになる」……\nどういう意味だろう。'),
        jump('hub'),
      ],
      hzV: [
        fx(() => showPanel('hazure')),
        S('smile', '今夜のハズレ帳。\nハズレくん、絶好調！'),
        jump('hub'),
      ],

      /* ---- 謎1：ファンアート（観察・間違い探し） ---- */
      fan: [when(f => f.seenFan, 'fanAgain', 'fanFirst')],
      fanFirst: [
        fx(() => { showPanel('fanart'); flags.seenFan = true; }),
        S('surprise', '同封の絵、うちの配信画面だ！\nすごい、そっくり！'),
        S('think', '「わたしの絵にだけある物の、\n頭の字を、左から」……\nつまり、間違い探しだね。'),
        think(true),
        chat([['nori', '見くらべタイム！'], ['mame', '左の棚あやしい'], ['nuko', '机の上も見て'], ['hz', 'わかった！ ねずみ！']]),
        flow(['間違い探し！', 'どこだ', 'みんなで探そう']),
        fx(() => { flags.hz1 = true; }),
        S('think', 'ハズレくん、もう答えてる。\n「ねずみ」……\nどうかな？'),
        jump('q1'),
      ],
      fanAgain: [fx(() => showPanel('fanart')), think(true), S('think', 'わたしの絵にだけある物は……。'), jump('q1')],
      q1: [
        { t: 'input', id: 'q1', prompt: '第一問の答えは？',
          check: a => kana(a) === 'きろく',
          near: a => {
            const n = kana(a);
            if (n === 'ねずみ') return ['think', 'ねずみの置物は、本物の\n配信画面にもいるみたい。'];
            if (sameLetters(n, 'きろく')) return ['smile', '字は合ってそう！\n左から、順番に読んでみて。'];
            if (n.length <= 8 && /きのこ|ろぼ|くま/.test(n)) return ['smile', 'その物、見つけたね！\n頭の字をつなげてみて。'];
            if (n.length < 3 && /^きろ|^きく/.test(n)) return ['smile', 'いい感じ！\n絵にだけある物は、三つ。'];
            return null;
          },
          hints: [
            'コメント「ふたつの絵を\n見くらべて！」……本物に\nない物は、どれだろう。',
            'わたしの絵にだけあるのは三つ。\nきのこのランプ、ロボット、\nくまのぬいぐるみ。',
            '左から、きのこ・ロボット・くま。\n頭の字は……「きろく」！',
          ],
          wrong: WRONG, ok: 'q1ok' },
      ],
      q1ok: [
        solved('q1', 91),
        S('surprise', '「きろく」……記録！', 'bounce'),
        flow(['8888', 'ナイス！', 'はやい', 'きろく！']),
        chat([['hz', 'ねずみじゃなかったかー'], ['nori', 'ハズレくん今日もハズレｗ']]),
        S('smile', 'ハズレくん、今日も\nきれいにハズレ！\nハズレ帳に書いとくね。'),
        S('think', '配信の記録……アーカイブの\nことかな。第二問に\nつながってそう。'),
        jump('hub'),
      ],

      /* ---- 謎2：アーカイブの長さ（時刻表示） ---- */
      arc: [when(f => f.seenArc, 'arcAgain', 'arcFirst')],
      arcFirst: [
        fx(() => { showPanel('archive'); flags.seenArc = true; }),
        S('normal', '第二問。「15分・45分・\n100分・130分」。'),
        S('think', '「第一問の答えの中から、\nこの長さのものをさがし、\n頭の字を、この順に」。'),
        S('normal', '第一問の答えは「きろく」。\nだから、アーカイブ一覧を\n開いてみたよ。'),
        think(true),
        chat([['mame', '長さってサムネの右下のやつ？'], ['ponz', '15分はすぐある'], ['hz', 'わかった！ ぜろまえ！']]),
        fx(() => { flags.hz2 = true; }),
        S('think', '「ぜろまえ」……？\nハズレくん、\nゼロの前ってなに。'),
        jump('q2'),
      ],
      arcAgain: [fx(() => showPanel('archive')), think(true), S('think', '15分・45分・100分・130分……。'), jump('q2')],
      q2: [
        { t: 'input', id: 'q2', prompt: '第二問の答えは？',
          check: a => /^ぜろかい(め)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'ぜろまえ' || n === 'ぜろかえ' || n === 'ぜろまい') return ['think', '「1:00:00」は、100分？\n「1:30:00」は、130分？\nもう一度、計算してみて。'];
            if (n === 'れいかい') return ['think', 'うーん、読み方より、\n頭の字をそのまま読むと？'];
            if (n.length < 4 && /^ぜろ/.test(n)) return ['smile', 'いい感じ！\n100分と130分は、\n何時間何分だろう。'];
            if (sameLetters(n, 'ぜろかい')) return ['think', '字は合ってそう！\n手紙の順番で、読んでみて。'];
            return null;
          },
          hints: [
            'コメント「長さは、サムネの\n右下だよ」。15分と45分は\nすぐ見つかるね。',
            '100分って、何時間何分？\n「1:00:00」は、\n60分だよ。',
            '100分は1:40:00、\n130分は2:10:00。\nぜ・ろ・か・い……「ぜろかい」！',
          ],
          wrong: WRONG, ok: 'q2ok' },
      ],
      q2ok: [
        solved('q2', 93),
        S('surprise', '「ぜろかい」……\n0回？'),
        flow(['8888', '時間のワナｗ', 'ぜろかい？']),
        chat([['mame', '0回ってなに？'], ['nuko', '何かの暗号？'], ['shio', '考察は自由に〜']]),
        S('think', '0回めの配信なんて、ないよ。\nわたしの配信は、#1から\nはじまってるもん。'),
        S('normal', 'うーん、わかんない。\nとりあえず、先に進もう！'),
        jump('hub'),
      ],

      /* ---- 謎3：コメント欄（初見マーク） ---- */
      cmt: [when(f => f.seenChat, 'cmtAgain', 'cmtFirst')],
      cmtFirst: [
        fx(() => showPanel('letter')),
        S('normal', '第三問。「今夜はじめて\nコメントする人たちの、\nことばの頭の字を、順に」。'),
        S('surprise', 'はじめての人……？\nそんなの、わたしにも\nわからないよ。'),
        fx(() => hidePanel()),
        chat(CHATLOG.slice(0, 14), 330),
        view(99),
        N('そのとき、コメント欄が\nいきおいよく流れはじめた。'),
        S('surprise', 'わっ、初見さんがいっぱい！\nいらっしゃい！', 'bounce'),
        fx(() => { showPanel('chatlog'); flags.seenChat = true; flags.hz3 = true; addChat(api, 'hz', 'わかった！ らうのみがて！'); }),
        think(true),
        S('think', 'コメント欄を止めて、見てみよう。\n名前の横の🔰が、\n初見さんのしるし。'),
        S('think', 'ハズレくんは「らうのみがて」。\n……呪文？'),
        jump('q3'),
      ],
      cmtAgain: [fx(() => showPanel('chatlog')), think(true), S('think', 'はじめてコメントした人たちは……。'), jump('q3')],
      q3: [
        { t: 'input', id: 'q3', prompt: '第三問の答えは？',
          check: a => /^てがみの?うら(がわ)?$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'らうのみがて') return ['think', '下から読んでるかも。\nコメントは、上が古いよ。'];
            if (/しょけん|はつみ/.test(n)) return ['think', '「初見です」って書いてても、\n🔰がついてない人がいるよ？'];
            if (n.length < 6 && /^てがみ/.test(n)) return ['smile', 'いい感じ！\nつづきの三人も、読んでみて。'];
            if (sameLetters(n, 'てがみのうら')) return ['think', '字は合ってそう！\n上から、順番に。'];
            return null;
          },
          hints: [
            'コメント「🔰マークに注目」\n「初見です」って書いてるだけの\n常連さんも、まざってる。',
            '🔰がついたコメントは六つ。\nその最初の一文字を、\n上から順に。',
            'て・が・み・の・う・ら……\n「手紙のうら」！',
          ],
          wrong: WRONG, ok: 'q3ok' },
      ],
      q3ok: [
        solved('q3', 99),
        S('surprise', '「てがみのうら」……\n手紙のうら！'),
        flow(['8888', '初見さんすげえ', 'てがみのうら！']),
        chat([['mame', '初見さんたち、なにもの……'], ['nori', '仕込みかな？ｗ']]),
        N('初見さんたちは、それきり\nひとことも書かなかった。'),
        S('think', '初見さんたちが、答えを\n運んできてくれた……\nってこと？'),
        jump('hub'),
      ],

      /* ---- 謎4：手紙のうら（言葉・口ぐせスタンプ） ---- */
      back: [when(f => f.seenBack, 'backAgain', 'backFirst')],
      backFirst: [
        N('手紙を、裏返す。'),
        fx(() => { showPanel('back'); flags.seenBack = true; }),
        S('surprise', 'うらにも、何か書いてある！'),
        S('normal', '「ヒナタの口ぐせスタンプを\n四つ、消せ。のこった字を、\n左上から読め」。'),
        fx(() => showPanel('stamps')),
        S('normal', '口ぐせスタンプは、これ。\nみんながいつも\n使ってくれるやつ。'),
        S('smile', 'こんひなた、なるほど、\nせいかい、またあした！'),
        fx(() => showPanel('back')),
        think(true),
        chat([['ponz', '文字さがしだ'], ['sora', 'ななめもあるぞ'], ['hz', 'わかった！ どふうとほうのるなかみな！']]),
        fx(() => { flags.hz4 = true; }),
        S('think', 'ハズレくんは\n「どふうとほうのるなかみな」。\n……長い！'),
        jump('q4'),
      ],
      backAgain: [fx(() => showPanel('back')), think(true), S('think', '口ぐせを四つ、消すと……。'), jump('q4')],
      q4: [
        { t: 'input', id: 'q4', prompt: '第四問の答えは？',
          check: a => /^ふうとうの?なかみ$/.test(kana(a)),
          near: a => {
            const n = kana(a);
            if (n === 'どふうとほうのるなかみな') return ['think', 'なるほど……あっ、\n「なるほど」が消えずに\nのこってるかも！'];
            if (/^ふうとうの?なか$/.test(n)) return ['smile', 'おしい！ のこりは八文字。\n最後の一文字まで読んで。'];
            if (/こんひなた|なるほど|せいかい|またあした/.test(n)) return ['think', 'それは、消すほうの\nことばだよ。'];
            if (n.length < 8 && /^ふうとう/.test(n)) return ['smile', 'いい感じ！\nつづきも読んでみて。'];
            return null;
          },
          hints: [
            'コメント「ことばは、たて・\nよこ・ななめに、まっすぐ」。\n逆向きもあるかも。',
            '四つ消すと、のこりは八文字。\n「なるほど」は、右下から\n左上へ、ななめに。',
            'のこりを左上から読むと……\nふ・う・と・う・の・な・か・み！',
          ],
          wrong: WRONG, ok: 'q4ok' },
      ],
      q4ok: [
        solved('q4', 98),
        S('surprise', '「ふうとうのなかみ」……\n封筒の中身！'),
        flow(['8888', 'なるほど', 'せいかい！']),
        chat([['hz', 'なるほど消し忘れてた'], ['nori', 'それ口ぐせｗ']]),
        S('think', '封筒は、もう空っぽの\nはずだけど……。'),
        jump('hub'),
      ],

      /* ---- 謎5：封筒の中のカード（数字） ---- */
      card: [when(f => f.seenCard, 'cardAgain', 'cardFirst')],
      cardFirst: [
        N('封筒をのぞくと、底に\n小さなカードが、ぴたりと\nはりついていた。'),
        fx(() => { showPanel('card'); flags.seenCard = true; }),
        S('surprise', 'あった！\n「第五問：わたしの好きな、\n五つの場面」。'),
        S('think', '#1‐1、#98‐1、#41‐3……。\n数字の組が、\nならんでるね。'),
        think(true),
        chat([['mame', '#ってことは……'], ['sora', 'アーカイブの番号？'], ['hz', 'わかった！ はずれをよろしく！'], ['nuko', '自己紹介すなｗ']]),
        fx(() => { flags.hz5 = true; }),
        S('smile', 'ハズレくん、それ\nただの自己紹介！'),
        jump('q5'),
      ],
      cardAgain: [fx(() => showPanel('card')), think(true), S('think', 'わたしの好きな、五つの場面……。'), jump('q5')],
      q5: [
        { t: 'input', id: 'q5', prompt: '第五問の答えは？',
          check: a => kana(a) === 'はずれこそ',
          near: a => {
            const n = kana(a);
            if (n === 'はずれをよろしく') return ['think', 'それは、ハズレくんの\n答えだよ……！'];
            if (n.length < 5 && /^はずれ/.test(n)) return ['smile', 'いい感じ！\nのこりの二つも、読んでみて。'];
            if (n.length < 3 && /^は/.test(n)) return ['smile', '一つめは合ってそう！\nその調子で、つぎの番号も。'];
            return null;
          },
          hints: [
            'コメント「#の数字って、\nアーカイブの番号じゃない？」',
            '#41‐3 なら、#41のタイトルの\n3文字め。「かくれた…」の\n「れ」！',
            '#1の1文字め、#98の1文字め……\nは・ず・れ・こ・そ！',
          ],
          wrong: WRONG, ok: 'q5ok' },
      ],
      q5ok: [
        solved('q5', 99),
        S('surprise', '「ハズレこそ」……？'),
        chat([['mame', 'ハズレくん呼ばれてる？'], ['hz', 'えっ'], ['ponz', 'ハズレこそ、なに？']]),
        S('think', 'ハズレこそ……なに？\n文が、とちゅうで\n終わってる。'),
        fx(() => showPanel('letter')),
        S('normal', '手紙の最後の一行。\n「五つの答えは、\nものさしになる」。'),
        S('think', 'ハズレと、ものさし。\nこれが、最後の謎だ。'),
        jump('hub'),
      ],

      /* ---- 謎6：最後の謎（ぜんぶを組み合わせる） ---- */
      fin: [when(f => f.seenFin, 'finAgain', 'finFirst')],
      finFirst: [
        fx(() => { showPanel('final'); flags.seenFin = true; Audio.play('mystery'); }),
        S('normal', '今夜の答えと、ハズレ帳。\nならべてみるね。'),
        think(true),
        chat([['nori', 'ものさしって何'], ['sora', '長さ？'], ['mame', 'ハズレくんは今回、答えないの？'], ['hz', '……']]),
        S('think', '五つの答えが、ものさし。\n……何をはかるんだろう。'),
        jump('q6'),
      ],
      finAgain: [fx(() => showPanel('final')), think(true), S('think', 'ハズレこそ……ものさし……。'), jump('q6')],
      q6: [
        { t: 'input', id: 'q6', prompt: '最後の謎の答えは？',
          check: a => kana(a) === 'みえてるよ',
          near: a => {
            const n = kana(a);
            if (n === 'ねぜらどは' || n === 'きぜてふは') return ['think', '頭の字じゃないみたい。\n「ものさし」を使ってみて。'];
            if (n === 'ねろのとよ') return ['think', '何文字めかは、問題の番号\nじゃなくて「ものさし」で。'];
            if (n === 'みえてる') return ['smile', 'いい感じ！\n第五問のぶんも、はかって。'];
            if (n.length < 5 && /^みえ/.test(n)) return ['smile', 'その読み方で、合ってそう！\nのこりも、同じように。'];
            return null;
          },
          hints: [
            'コメント「ハズレこそ……って、\nハズレくんのハズレ答え\nのこと？」',
            'ものさし＝長さ。正解の文字数で、\nハズレの何文字めかを\nはかるのかも。',
            '「きろく」は3文字。\n「ねずみ」の3文字めは「み」。\nのこりも同じように！',
          ],
          wrong: WRONG, ok: 'q6ok' },
      ],
      q6ok: [
        fx(() => { Audio.sfx('correct'); flash(); flags.q6 = true; flags.think = false; hud(api); Audio.play(null); }),
        S('surprise', 'み・え・て・る・よ……。'),
        S('surprise', '「見えてるよ」！'),
        fx(() => hidePanel()),
        N('毎回、配信のはじめに\nかならず書かれる、\nあのひとこと。'),
        chat([['nori', 'え'], ['nuko', 'まさか'], ['ponz', '！？'], ['mame', 'えええ']], 260),
        flow(['！？', 'まさか', 'え', 'うそでしょ', '！！']),
        S('think', '差出人は……。\nみんな、投票してみて！'),
        jump('poll'),
      ],

      poll: [
        fx(() => { showPanel('poll'); Audio.play('mystery'); }),
        S('think', 'ゲーム内のアンケートは、\nこんな結果。……みんなは、\nどう思う？'),
        jump('pollAsk'),
      ],
      pollAsk: [
        fx(() => hidePanel()),
        { t: 'choice', prompt: '差出人は、だれ？（多数決）', options: [
          { label: 'まめ大福（48%）', to: 'pollMame' },
          { label: 'ハズレくん（23%）', to: 'pollHz' },
          { label: 'しお・モデ（17%）', to: 'pollShio' },
          { label: '初見さんのだれか（12%）', to: 'pollNew' },
        ]},
      ],
      pollMame: [
        S('think', 'まめさんは、#1の1コメの人。\nでも「見えてるよ」って\n書いたこと、あったかな？'),
        S('normal', '多数決が、正解とは\nかぎらないね。……もう一回！'),
        jump('pollAsk'),
      ],
      pollShio: [
        S('think', 'しおさんのあいさつは、\nいつも「こんばんは〜」。\n「見えてるよ」じゃない。'),
        jump('pollAsk'),
      ],
      pollNew: [
        S('think', '初見さんは、今夜がはじめて。\nでも差出人は、ずっと前から\nわたしを見てる人だよ。'),
        jump('pollAsk'),
      ],
      pollHz: [
        fx(() => hidePanel()),
        S('surprise', '……ハズレくん、だよね。'),
        chat([['hz', '……']]),
        S('think', '毎回の1コメ「見えてるよ」。\nそれに今夜のハズレも、\nぜんぶ、わざとだった。'),
        S('think', '正解を知ってなきゃ、\nこんなハズレは作れない。'),
        S('worry', 'でも「0番目の視聴者」って？\nいちばん古いのは、\nまめさんのはず……。'),
        S('think', '……「ぜろかい」。0回め。'),
        S('surprise', 'あっ。', 'bounce'),
        N('#1の前。だれも見ていないと\n思っていた、テスト配信。'),
        fx(() => showPanel('studio')),
        S('normal', '管理画面の「限定公開」……\nあった。#000、テスト配信。'),
        S('think', 'まちがえて公開にしちゃって、\nすぐ限定公開にもどした\nやつだ。'),
        N('視聴者数：1。'),
        S('surprise', '……1？'),
        fx(() => { showPanel('zero'); Audio.play('ending'); }),
        N('チャットのリプレイを開く。\nコメントは、ひとつだけ。'),
        T('二年前のヒナタ', 'あー、あー。これ、\nちゃんと映ってる……？\nだれか、見えてますか……？'),
        T('通りすがり', '見えてるよ'),
        S('sad', '……気づかなかった。\nあのころは、コメント欄を\n見る余裕もなくて。'),
        S('tearsmile', 'アイコン、ちょうちんだ。\nハズレくんと、同じ……。'),
        jump('confess'),
      ],
      confess: [
        fx(() => hidePanel()),
        T('ハズレくん', 'バレたか。'),
        T('ハズレくん', '二年前の夜、たまたま開いたら\nテスト中の配信だった。'),
        T('ハズレくん', '「だれか見えてますか」って\n何回もきいてたから、\nつい、書いたんだ。'),
        T('ハズレくん', 'それから毎回、1コメで\n同じことを書いてる。\n今夜で、100回目。'),
        S('surprise', '100回目……。\nそっか、#000も数えたら。'),
        T('ハズレくん', 'それと、初見さん六人も\nぜんぶ、ぼくです。\nアカウント作りすぎた。'),
        chat([['mame', 'はあああ！？'], ['nori', 'ｗｗｗｗ'], ['nuko', '自作自演の初見ｗ']]),
        T('まめ大福', 'じゃあ、わたし\n2番目だったの！？'),
        S('smile', 'まめさん、ごめん！\n2番目も、すっごく大事！'),
        T('ハズレくん', 'いつもハズレてたのは、\n「わかった！」の気持ちを\nみんなに取っておきたくて。'),
        T('ハズレくん', 'でも今夜だけは、\nハズレで当てたかったんだ。'),
        S('tearsmile', '……ひとりごとだと思ってた\nあの夜にも、ちゃんと\nだれかが、いたんだね。'),
        S('tearsmile', 'ずっと、見えてたんだね。'),
        T('ハズレくん', '見えてるよ。これからも。'),
        fx(() => { flags.t100 = true; flags.vw = 100; hud(api); Audio.seq([72, 76, 79, 84], .3, 'box'); }),
        S('smile', '今夜のハズレくんは……\n大当たり！', 'bounce'),
        flow(['8888888', '100回目おめでとう！', '大当たり！', 'ハズレくん！', 'おめでとう', '見えてるよ', '8888']),
        chat([['shio', '100回目、おめでとうございます！'], ['mame', 'おめでとう〜！'], ['n1', '（初見のふりしてたぼくです）'], ['nori', 'ｗｗｗ']]),
        S('smile', '配信タイトル、直しとくね。\n今夜は、100回目の配信！'),
        N('視聴者数のところに、\nちょうど「100」が\nならんでいた。'),
        jump('ending'),
      ],
      ending: [
        fx(() => Audio.play('bright')),
        S('normal', 'というわけで、\n今夜の謎は、ぜんぶ\n解けました！'),
        S('smile', 'いっしょに考えてくれた\nみんな、ありがとう！'),
        S('smile', 'それじゃ、いつものいくよ。\nせーの……'),
        S('smile', 'またあした〜！', 'bounce'),
        flow(['またあした〜', 'おつひな！', 'またあした〜', 'おつかれさま', 'またあした！']),
        fx(() => { flags.live = false; flags.ended = true; hud(api); showPanel('endcard'); }),
        N('配信終了のボタンを押す。\n止まったコメント欄の\nいちばん下に、ひとつ。'),
        T('ハズレくん', '見えてたよ。またあした。'),
        { t: 'clear' },
      ],
    };
  },
});
