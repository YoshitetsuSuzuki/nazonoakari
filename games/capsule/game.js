/* 放課後タイムカプセル — シナリオ */

/* ============ 背景（夕焼けの教室＋場所ごとの重ね絵） ============ */
const BG = `<svg viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b48a"/><stop offset="1" stop-color="#b9765a"/></linearGradient>
    <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4f8c"/><stop offset=".5" stop-color="#ef9563"/><stop offset="1" stop-color="#ffd58c"/></linearGradient>
    <linearGradient id="cFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6844"/><stop offset="1" stop-color="#5b3923"/></linearGradient>
    <linearGradient id="cBeam" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#ffd89a" stop-opacity=".38"/><stop offset="1" stop-color="#ffd89a" stop-opacity="0"/></linearGradient>
    <linearGradient id="cBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#355745"/><stop offset="1" stop-color="#284437"/></linearGradient>
    <radialGradient id="cVig" cx=".5" cy=".45" r=".78"><stop offset=".55" stop-color="#1a0c10" stop-opacity="0"/><stop offset="1" stop-color="#1a0c10" stop-opacity=".7"/></radialGradient>
    <linearGradient id="ySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f4a8a"/><stop offset=".55" stop-color="#f0925e"/><stop offset="1" stop-color="#ffd890"/></linearGradient>
    <linearGradient id="yGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a5c"/><stop offset="1" stop-color="#7d5236"/></linearGradient>
    <linearGradient id="bWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9f78"/><stop offset="1" stop-color="#8f6248"/></linearGradient>
    <pattern id="bHoles" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.2" fill="#7a5038" opacity=".35"/></pattern>
    <linearGradient id="sGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a66a"/><stop offset="1" stop-color="#ffe1a0"/></linearGradient>
  </defs>

  <!-- ===== 教室 ===== -->
  <rect width="1600" height="900" fill="url(#cWall)"/>
  <rect y="560" width="1600" height="150" fill="#a46a46"/><rect y="556" width="1600" height="8" fill="#7d4c30"/>
  <!-- 窓（左） -->
  <g>
    <rect x="20" y="100" width="380" height="440" fill="#6e4a34"/>
    <rect x="34" y="114" width="352" height="412" fill="url(#cSky)"/>
    <circle cx="210" cy="430" r="44" fill="#fff0c0" opacity=".9"/>
    <path d="M34 470 L70 452 L70 430 L110 430 L110 455 L160 448 L200 462 L250 440 L250 420 L290 420 L290 450 L340 446 L386 460 L386 526 L34 526Z" fill="#5b3a52" opacity=".75"/>
    <rect x="203" y="114" width="14" height="412" fill="#6e4a34"/><rect x="34" y="312" width="352" height="12" fill="#6e4a34"/>
    <rect x="10" y="536" width="400" height="16" rx="3" fill="#7d4c30"/>
  </g>
  <!-- 黒板 -->
  <rect x="430" y="150" width="740" height="334" rx="6" fill="#7a5236"/>
  <rect x="446" y="166" width="708" height="302" fill="url(#cBoard)"/>
  <text x="800" y="262" text-anchor="middle" font-family="Zen Maru Gothic, sans-serif" font-size="46" fill="#f3efe2" opacity=".72" letter-spacing="6">ありがとう ひだまり小学校</text>
  <text x="800" y="320" text-anchor="middle" font-family="Zen Maru Gothic, sans-serif" font-size="26" fill="#f3efe2" opacity=".55">143年間、おつかれさまでした</text>
  <!-- すみっこの落書き（しりとり） -->
  <g fill="none" stroke="#f3efe2" stroke-width="3" stroke-linecap="round" opacity=".6">
    <path d="M472 446 L488 400 M474 430 l-8 20 h26 l-6 -20"/>
    <path d="M512 420 l6 -14 l10 10 l10 -10 l6 14 q-10 22 -16 22 q-6 0 -16 -22z"/>
    <circle cx="572" cy="428" r="14"/><path d="M560 418 l2 -12 l8 8 M584 418 l-2 -12 l-8 8"/>
    <text x="602" y="438" font-size="20" fill="#ffe36e" stroke="none" font-family="Zen Maru Gothic, sans-serif">…</text>
  </g>
  <rect x="1070" y="180" width="70" height="120" fill="none" stroke="#f3efe2" stroke-width="2" opacity=".5"/>
  <text x="1105" y="202" text-anchor="middle" font-size="16" fill="#f3efe2" opacity=".6" font-family="Zen Maru Gothic, sans-serif">にっちょく</text>
  <rect x="440" y="482" width="720" height="14" fill="#6a4630"/>
  <rect x="600" y="474" width="34" height="8" rx="3" fill="#fff"/><rect x="660" y="474" width="26" height="8" rx="3" fill="#f2c94c"/><rect x="980" y="472" width="60" height="12" rx="3" fill="#3b3b44"/>
  <!-- 時計 -->
  <g>
    <circle cx="800" cy="92" r="48" fill="#6a4630"/><circle cx="800" cy="92" r="41" fill="#fbf5e6"/>
    <g fill="#3a2a20">${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(800 + Math.sin(a) * 34).toFixed(1)}" cy="${(92 - Math.cos(a) * 34).toFixed(1)}" r="${i % 3 ? 1.8 : 3.2}"/>`; }).join('')}</g>
    <line id="clockH" x1="800" y1="92" x2="800" y2="70" stroke="#2a1d14" stroke-width="5" stroke-linecap="round"/>
    <line id="clockM" x1="800" y1="92" x2="800" y2="60" stroke="#2a1d14" stroke-width="3" stroke-linecap="round"/>
    <circle cx="800" cy="92" r="4" fill="#2a1d14"/>
  </g>
  <!-- 掲示物（右） -->
  <g>
    <rect x="1200" y="160" width="210" height="300" fill="#b98a5a"/><rect x="1208" y="168" width="194" height="284" fill="#c99d6c"/>
    <rect x="1222" y="182" width="166" height="70" fill="#fffaf0" transform="rotate(-2 1305 217)"/>
    <text x="1305" y="208" text-anchor="middle" font-size="15" fill="#3a2e26" font-family="Zen Maru Gothic, sans-serif">がっきゅうもくひょう</text>
    <text x="1305" y="236" text-anchor="middle" font-size="19" fill="#c0394b" font-family="Zen Maru Gothic, sans-serif">なかよく げんきに</text>
    <rect x="1222" y="270" width="76" height="90" fill="#fff6de" transform="rotate(3 1260 315)"/><circle cx="1260" cy="306" r="18" fill="#f4a45f"/><path d="M1240 344 q20 -16 40 0" stroke="#5a8f5a" stroke-width="5" fill="none"/>
    <rect x="1310" y="270" width="78" height="90" fill="#e9f2fb" transform="rotate(-3 1349 315)"/><path d="M1322 340 l14 -30 l14 20 l12 -14 l14 24z" fill="#7aa0c8"/>
    <rect x="1230" y="374" width="150" height="62" fill="#fffaf0"/>
    <text x="1305" y="398" text-anchor="middle" font-size="13" fill="#3a2e26" font-family="Zen Maru Gothic, sans-serif">きゅうしょくこんだて</text>
    <path d="M1244 412 h122 M1244 424 h96" stroke="#b9a58e" stroke-width="3"/>
    <circle cx="1220" cy="174" r="5" fill="#c0394b"/><circle cx="1390" cy="174" r="5" fill="#3f6f78"/>
  </g>
  <!-- 戸（右端） -->
  <rect x="1440" y="140" width="150" height="570" fill="#8a5a3a"/><rect x="1458" y="170" width="114" height="160" fill="#f2d3a8" opacity=".6"/>
  <!-- 床 -->
  <rect y="710" width="1600" height="190" fill="url(#cFloor)"/>
  ${[740, 780, 830, 890].map(y => `<line x1="0" x2="1600" y1="${y}" y2="${y}" stroke="#4a2e1c" stroke-opacity=".35" stroke-width="2"/>`).join('')}
  <!-- 教卓 -->
  <path d="M660 560 L940 560 L925 712 L675 712Z" fill="#87583a"/><rect x="650" y="548" width="300" height="18" rx="3" fill="#9c6a46"/>
  <!-- 光 -->
  <polygon points="386,114 386,526 1400,900 700,900" fill="url(#cBeam)"/>
  <!-- 机（手前） -->
  ${[[150, 770], [400, 770], [1050, 770], [1300, 770], [40, 860], [300, 860], [1150, 860], [1420, 860]].map(([x, y]) =>
    `<g><rect x="${x}" y="${y}" width="170" height="16" rx="3" fill="#c79a6a"/><rect x="${x + 10}" y="${y + 16}" width="150" height="38" fill="#7d5236"/><rect x="${x + 16}" y="${y + 54}" width="8" height="60" fill="#5a5a62"/><rect x="${x + 146}" y="${y + 54}" width="8" height="60" fill="#5a5a62"/></g>`).join('')}

  <!-- ===== 校庭 ===== -->
  <g id="lyYard" style="display:none">
    <rect width="1600" height="900" fill="url(#ySky)"/>
    <circle cx="1210" cy="500" r="70" fill="#fff0c4" opacity=".9"/>
    <rect x="260" y="300" width="1100" height="270" fill="#d8b49a"/>
    <rect x="740" y="215" width="120" height="100" fill="#d8b49a"/><path d="M730 218 L800 170 L870 218Z" fill="#a8665a"/>
    <circle cx="800" cy="262" r="30" fill="#fbf5e6"/><line x1="800" y1="262" x2="800" y2="242" stroke="#2a1d14" stroke-width="4"/><line x1="800" y1="262" x2="815" y2="270" stroke="#2a1d14" stroke-width="4"/>
    ${[0, 1, 2].map(r => [...Array(10)].map((_, c) => `<rect x="${290 + c * 108}" y="${330 + r * 76}" width="70" height="46" fill="${(r + c) % 4 ? '#7a6a8e' : '#ffcf8a'}" opacity=".85"/>`).join('')).join('')}
    <rect x="260" y="560" width="1100" height="10" fill="#a07a60"/>
    <rect y="570" width="1600" height="330" fill="url(#yGround)"/>
    <path d="M0 600 Q400 590 800 610 T1600 600" stroke="#fff" stroke-width="4" fill="none" opacity=".35"/>
    <g stroke="#4a3226" stroke-linecap="round" fill="none">
      <path d="M330 880 L340 560" stroke-width="34"/>
      <path d="M338 640 Q280 560 220 520 M336 600 Q400 520 470 480 M340 560 Q330 470 300 400 M300 400 Q260 360 230 350 M300 400 Q330 350 360 330 M220 520 Q180 500 160 470 M470 480 Q520 470 560 430" stroke-width="12"/>
      <path d="M560 430 Q590 410 600 380 M160 470 Q150 440 160 420 M360 330 Q380 300 410 290" stroke-width="6"/>
    </g>
    <ellipse cx="520" cy="770" rx="110" ry="34" fill="#4a2e1c"/><path d="M630 770 q40 -40 110 -10 q-20 30 -110 10z" fill="#8a5c3a"/>
    <g transform="rotate(18 700 700)"><rect x="694" y="560" width="10" height="170" fill="#8a6a4a"/><path d="M684 730 h30 l-4 50 q-11 10 -22 0z" fill="#9aa4ad"/></g>
    <g><rect x="560" y="712" width="92" height="56" rx="6" fill="#6f8fb3"/><ellipse cx="606" cy="712" rx="46" ry="10" fill="#c9d6e2"/><path d="M572 735 h68" stroke="#f2c94c" stroke-width="5"/></g>
  </g>

  <!-- ===== 放送室 ===== -->
  <g id="lyBroad" style="display:none">
    <rect width="1600" height="900" fill="url(#bWall)"/><rect width="1600" height="540" fill="url(#bHoles)"/>
    <rect x="1170" y="140" width="220" height="250" fill="#6e4a34"/><rect x="1182" y="152" width="196" height="226" fill="url(#cSky)"/><rect x="1274" y="152" width="12" height="226" fill="#6e4a34"/>
    <rect x="300" y="120" width="150" height="110" rx="8" fill="#3b3440"/><circle cx="375" cy="175" r="38" fill="#26222b"/><circle cx="375" cy="175" r="14" fill="#4a4452"/>
    <rect x="270" y="270" width="160" height="200" fill="#fffaf0" transform="rotate(-2 350 370)"/>
    <text x="350" y="310" text-anchor="middle" font-size="20" fill="#c0394b" font-family="Zen Maru Gothic, sans-serif">ほうそういいん</text>
    <text x="350" y="350" text-anchor="middle" font-size="15" fill="#3a2e26" font-family="Zen Maru Gothic, sans-serif">はっきり</text>
    <text x="350" y="376" text-anchor="middle" font-size="15" fill="#3a2e26" font-family="Zen Maru Gothic, sans-serif">ゆっくり</text>
    <text x="350" y="402" text-anchor="middle" font-size="15" fill="#3a2e26" font-family="Zen Maru Gothic, sans-serif">えがおで</text>
    <rect x="740" y="110" width="120" height="44" rx="8" fill="#5a2a2a"/><text x="800" y="140" text-anchor="middle" font-size="22" fill="#d9a0a0" font-family="sans-serif" font-weight="700">ON AIR</text>
    <rect y="700" width="1600" height="200" fill="#6b4a36"/>
    <rect x="440" y="580" width="720" height="130" fill="#8a6044"/><rect x="430" y="566" width="740" height="20" rx="3" fill="#a3754f"/>
    <rect x="500" y="488" width="600" height="80" rx="6" fill="#33333b"/>
    ${[...Array(10)].map((_, i) => `<rect x="${530 + i * 56}" y="500" width="6" height="56" fill="#16161a"/><rect x="${523 + i * 56}" y="${515 + (i * 13) % 30}" width="20" height="10" rx="2" fill="#d8d8de"/>`).join('')}
    <path d="M820 488 Q820 420 760 380" stroke="#26262c" stroke-width="7" fill="none"/><rect x="738" y="352" width="34" height="46" rx="16" fill="#3e3e48" transform="rotate(-35 755 375)"/>
    <rect x="1010" y="440" width="70" height="48" rx="6" fill="#e4dccb"/><circle cx="1045" cy="464" r="12" fill="#c0394b"/>
  </g>

  <!-- ===== げたばこ ===== -->
  <g id="lyShoe" style="display:none">
    <rect width="1600" height="900" fill="#c9966c"/>
    <rect x="1180" y="120" width="380" height="620" fill="#6e4a34"/><rect x="1196" y="136" width="170" height="590" fill="url(#sGlass)"/><rect x="1376" y="136" width="170" height="590" fill="url(#sGlass)"/>
    <polygon points="1196,136 1546,136 1100,900 400,900" fill="url(#cBeam)"/>
    <rect x="280" y="170" width="860" height="500" fill="#8a5a3a"/>
    ${[0, 1, 2, 3, 4].map(r => [...Array(8)].map((_, c) => `<rect x="${292 + c * 106}" y="${182 + r * 97}" width="96" height="86" fill="#4a2e1e"/><rect x="${316 + c * 106}" y="${186 + r * 97}" width="48" height="12" fill="#efe6d4" opacity=".75"/>`).join('')).join('')}
    <rect y="670" width="1600" height="230" fill="#7d5236"/>
    ${[...Array(9)].map((_, i) => `<rect x="${200 + i * 140}" y="${720 + (i % 2) * 6}" width="126" height="18" rx="3" fill="#b88a5c"/>`).join('')}
  </g>

  <rect width="1600" height="900" fill="url(#cVig)"/>
</svg>`;

/* ============ パネル（手がかりの絵） ============ */
const TANUKI = `<svg viewBox="0 0 110 110" width="92" height="92" aria-label="たぬきの絵">
  <path d="M84 78 q22 -6 18 -28 q-14 6 -20 22z" fill="#8a5e3c" stroke="#5a3a24" stroke-width="2"/>
  <path d="M90 68 l10 -6 M86 60 l12 -4" stroke="#5a3a24" stroke-width="3"/>
  <ellipse cx="55" cy="78" rx="28" ry="25" fill="#a5764f" stroke="#5a3a24" stroke-width="2"/>
  <ellipse cx="55" cy="82" rx="16" ry="15" fill="#efd8b4"/>
  <circle cx="55" cy="44" r="24" fill="#a5764f" stroke="#5a3a24" stroke-width="2"/>
  <circle cx="35" cy="24" r="8" fill="#7a5236"/><circle cx="75" cy="24" r="8" fill="#7a5236"/>
  <ellipse cx="45" cy="46" rx="9" ry="7" fill="#4a3226"/><ellipse cx="65" cy="46" rx="9" ry="7" fill="#4a3226"/>
  <circle cx="46" cy="45" r="2.6" fill="#fff"/><circle cx="66" cy="45" r="2.6" fill="#fff"/>
  <ellipse cx="55" cy="55" rx="4" ry="3" fill="#2a1d14"/>
  <path d="M50 60 q5 4 10 0" stroke="#2a1d14" stroke-width="2" fill="none"/>
  <path d="M55 22 q-16 -16 -2 -20 q16 4 2 20z" fill="#6fae5a" stroke="#3f7a3a" stroke-width="2"/><path d="M55 21 l-1 -16" stroke="#3f7a3a" stroke-width="1.6"/>
</svg>`;

// しりとり（チョークの絵）。o: ○のついたマス（0始まり）
const CHAIN = [
  { n: 3, o: [0, 1], svg: '<path d="M58 6 L36 46"/><path d="M28 42 L46 50 L38 74 L12 64 Z"/><path d="M22 52 L16 66 M30 55 L24 70 M38 58 L32 72"/>' },
  { n: 3, o: [], svg: '<path d="M14 14 L30 32 L50 32 L66 14 L62 44 L40 68 L18 44 Z"/><circle cx="30" cy="42" r="2.5"/><circle cx="50" cy="42" r="2.5"/><path d="M37 56 h6 l-3 4z"/>' },
  { n: 2, o: [], svg: '<circle cx="40" cy="44" r="22"/><path d="M22 32 L22 12 L36 24 M58 32 L58 12 L44 24"/><circle cx="32" cy="42" r="2.5"/><circle cx="48" cy="42" r="2.5"/><path d="M36 52 q4 4 8 0 M14 46 h14 M14 52 l14 -2 M52 46 h14 M52 50 l14 2"/>' },
  { n: 3, o: [], svg: '<circle cx="40" cy="44" r="23"/><path d="M22 30 l-4 -14 l14 6 M58 30 l4 -14 l-14 6"/><ellipse cx="40" cy="52" rx="10" ry="7"/><circle cx="36" cy="52" r="1.8"/><circle cx="44" cy="52" r="1.8"/><circle cx="31" cy="38" r="2.5"/><circle cx="49" cy="38" r="2.5"/>' },
  { n: 4, o: [2, 3], svg: '<circle cx="40" cy="16" r="9"/><path d="M40 25 L40 50 M40 30 L20 8 M40 30 L60 8 M40 50 L22 74 M40 50 L58 74"/><path d="M10 20 q-4 8 0 16 M70 20 q4 8 0 16" opacity=".7"/>' },
  { n: 3, o: [], svg: '<ellipse cx="40" cy="56" rx="20" ry="17"/><path d="M32 42 Q24 4 32 4 Q38 6 37 40 M48 42 Q56 4 48 4 Q42 6 43 40"/><circle cx="33" cy="54" r="2.5"/><circle cx="47" cy="54" r="2.5"/><path d="M37 62 q3 3 6 0"/>' },
];

const TT = {
  days: ['げつ', 'か', 'すい', 'もく', 'きん'],
  rows: [
    ['1', ['ドッジ<wbr>ボール', 'ひるね', 'バスケ', 'まんが', 'すいえい']],
    ['2', ['ゲーム', 'おえかき', 'ドッジ<wbr>ボール', 'ひみつ<wbr>きち', 'えんそく']],
    ['3', ['おやつ', 'ドッジ<wbr>ボール', 'カラオケ', 'こたつ', 'ゲーム']],
    ['4', ['ひるね', 'うんどう<wbr>かい', 'たこやき', 'ドッジ<wbr>ボール', 'おまつり']],
    ['きゅう<br>しょく', ['カレー', 'カレー', 'カレー', 'カレー', 'カレー<br><small>おかわり<br>じゆう</small>']],
    ['5', ['しゅく<wbr>だい<br>なし', 'たんけん', 'ひるね', 'はなび', 'さんすう<br><small>(ハルの<br>ために)</small>']],
  ],
};

const SEATS = [
  ['けんた', 'ひなた', 'まさき', 'りこ', 'たいち'],
  ['さくら', 'しょう', 'みゆ', 'だいき', 'なつみ'],
  ['こうへい', 'いちか', 'はる', 'ゆう', 'そら'],
  ['かいと', 'えみ', 'りょう', 'ももか', 'あおい'],
  ['ちひろ', 'るい', 'わたる', 'ようた', 'ほのか'],
];
const ARROWS = '↑↑ ・ →→ ・ ↓↓↓ ・ ←←← ・ ↓ ・ →→ ・';

function seatsHTML(withArrows) {
  return `<div class="cp-seats">
    <div class="cp-kb">こくばん</div><div class="cp-kt">きょうたく</div>
    <div class="cp-grid">${SEATS.flat().map(n => `<div>${n}</div>`).join('')}</div>
    ${withArrows ? `<div class="cp-rule">ハルの せきから スタート！<br>やじるしの ぶんだけ すすんで、「・」で とまる。<br>とまった せきの なまえの、あたまの もじを よんでね。</div><div class="cp-arrows">${ARROWS.split(' ・ ').map(g => `<span>${g.replace(' ・', '')} ・</span>`).join(' ')}</div>` : ''}
  </div>`;
}

const PANELS = {
  tanuki: () => `<div class="cp-paper">
      <div class="cp-ttl">10ねんごの ユウと ハルへ</div>
      <div>なぞときの はじまり はじまり〜！</div>
      <div class="cp-row">${TANUKI}<div class="cp-bub">ぼくが<br>ヒントだよ</div></div>
      <div>つぎの なぞは、6年2くみの</div>
      <div class="cp-big">たこたくたばたん</div>
      <div>に かくしたよ！</div>
      <div class="cp-sig">タイムカプセルがかり　ユウ・ハル</div>
    </div><div class="cap">クッキー缶の中の、なぞの手紙</div>`,
  board: () => `<div class="cp-board">
      <div class="cp-chalk">しりとりだよ。<span class="cp-y">○</span>の もじを よんでね！</div>
      <div class="cp-chain">${CHAIN.map((c, i) => `<div class="cp-it"><div class="cp-no">${i + 1}${i < CHAIN.length - 1 ? ' →' : ''}</div>
        <svg viewBox="0 0 80 80" fill="none" stroke="#f4f2e8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${c.svg}</svg>
        <div class="cp-sq">${[...Array(c.n)].map((_, k) => `<i class="${c.o.includes(k) ? 'on' : ''}"></i>`).join('')}</div></div>`).join('')}</div>
    </div><div class="cap">黒板のすみっこの、チョークの落書き</div>`,
  jikan: () => `<div class="cp-ttp">
      <div class="cp-ttl">ぼくらの さいきょうの じかんわり</div>
      <table class="cp-tt"><colgroup><col class="h"><col><col><col><col><col></colgroup>
        <tr><th></th>${TT.days.map(d => `<th>${d}</th>`).join('')}</tr>
        ${TT.rows.map(([h, cells]) => `<tr class="${h.startsWith('きゅう') ? 'kyu' : ''}"><th>${h}</th>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <div class="cp-code">あんごう：げつ2 → か5 → すい1 → もく3<br><small>あたまの もじを つなげてね</small></div>
    </div><div class="cap">放送卓の裏に貼ってあった紙</div>`,
  seats: () => `${seatsHTML(false)}<div class="cap">六年二組のざせきひょう</div>`,
  seats4: () => `${seatsHTML(true)}<div class="cap">ざせきひょう ＋ げたばこの手紙</div>`,
};

/* ============ 作品固有の CSS ============ */
const CSS = `
#panel{top:max(58px,calc(env(safe-area-inset-top) + 50px))}
.cp-paper{background:#fbf6ea;color:#3a2e26;border-radius:6px;padding:12px 18px 10px;width:min(80vw,340px);line-height:1.65;
  font-size:clamp(13px,3.6vw,15px);background-image:repeating-linear-gradient(transparent 0 25px,#d3e2ef 25px 26px);transform:rotate(-1deg);text-align:center}
.cp-ttl{font-weight:700;color:#3f6f78;margin-bottom:2px}
.cp-row{display:flex;align-items:center;justify-content:center;gap:6px;margin:2px 0}
.cp-bub{background:#fff;border:2px solid #5a3a24;border-radius:14px;padding:4px 10px;font-size:13px;line-height:1.4}
.cp-big{font-size:clamp(22px,6vw,28px);letter-spacing:.14em;color:#c0394b;font-weight:700;margin:2px 0}
.cp-sig{font-size:12px;color:#7a6a5a;text-align:right;margin-top:4px}
.cp-board{background:#2e4b3c;border:8px solid #7a5236;border-radius:6px;padding:10px 12px 12px;color:#f4f2e8;width:min(84vw,600px)}
.cp-chalk{font-size:clamp(13px,3.4vw,16px);text-align:center;margin-bottom:8px;letter-spacing:.05em}
.cp-y{color:#ffe36e}
.cp-chain{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 6px;justify-items:center}
@media (max-width:640px){.cp-chain{grid-template-columns:repeat(3,1fr)}}
.cp-it{display:flex;flex-direction:column;align-items:center;gap:3px}
.cp-it svg{width:clamp(54px,15vw,76px);height:auto}
.cp-no{font-size:13px;color:#ffe36e;align-self:flex-start}
.cp-sq{display:flex;gap:3px}
.cp-sq i{width:15px;height:15px;border:1.6px solid #f4f2e8;border-radius:2px;display:grid;place-items:center}
.cp-sq i.on::after{content:"";width:7px;height:7px;border-radius:50%;border:2px solid #ffe36e}
.cp-ttp{background:#fffaf0;color:#3a2e26;border-radius:6px;padding:10px 10px 8px;width:min(86vw,520px);text-align:center}
.cp-tt{border-collapse:collapse;width:100%;table-layout:fixed;font-size:clamp(10px,2.7vw,13px);margin-top:6px}
.cp-tt col.h{width:3.2em}
.cp-tt th,.cp-tt td{border:1.5px solid #9a7a5e;padding:3px 1px;line-height:1.25;word-break:keep-all;overflow-wrap:anywhere;text-align:center}
.cp-tt th{background:#ffe2ac;font-weight:700}
.cp-tt tr.kyu td,.cp-tt tr.kyu th{background:#fdeed6;font-size:.9em}
.cp-tt small{font-size:.78em;color:#c0394b}
.cp-code{margin-top:8px;font-size:clamp(13px,3.6vw,16px);color:#c0394b;font-weight:700;line-height:1.5}
.cp-code small{color:#6a5a4a;font-weight:500}
.cp-seats{background:#fbf6ea;color:#3a2e26;padding:8px 10px 10px;border-radius:6px;width:min(84vw,440px)}
.cp-kb{background:#2e4b3c;color:#f4f2e8;text-align:center;font-size:12px;border-radius:3px;padding:2px;border:3px solid #7a5236}
.cp-kt{margin:5px auto 7px;width:34%;border:1.5px solid #9a7a5e;background:#e9d4b4;font-size:11px;text-align:center;border-radius:3px}
.cp-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.cp-grid div{border:1.5px solid #9a7a5e;border-radius:3px;background:#fff;font-size:clamp(11px,3.1vw,14px);text-align:center;padding:5px 0;white-space:nowrap}
.cp-rule{margin-top:8px;font-size:clamp(11px,3vw,13px);line-height:1.5;text-align:center}
.cp-arrows span{white-space:nowrap}
.cp-arrows{margin-top:4px;font-size:clamp(15px,4.4vw,19px);letter-spacing:0;text-align:center;color:#c0394b;font-weight:700}
#game.memory #panel{filter:sepia(.6)}
.cp-paper,.cp-board,.cp-ttp,.cp-seats{max-width:100%}
.note .pv{flex-direction:column;align-items:center}
.note .pv .cap{font-size:12px;color:var(--ink-dim);margin-top:6px}
/* スマホ：座席表＋矢印が入力欄に隠れないよう詰める */
@media (max-width:640px){
  .cp-seats{padding:6px 8px 8px}
  .cp-kt{margin:3px auto 4px}
  .cp-grid{gap:3px}
  .cp-grid div{padding:2px 0;font-size:12px}
  .cp-rule{margin-top:5px;font-size:11px;line-height:1.4}
  .cp-arrows{font-size:14px;margin-top:2px}
  #panel .cp-seats + .cap,#panel .cp-ttp + .cap{display:none}
  .cp-ttp{padding:6px 6px 6px}
  .cp-tt th,.cp-tt td{padding:2px 1px}
  .cp-code{margin-top:4px}
}
`;

/* ============ 道具 ============ */
function setLayer(api, name) {
  ['lyYard', 'lyBroad', 'lyShoe'].forEach(id => { const g = api.$(id); if (g) g.style.display = 'none'; });
  const id = { yard: 'lyYard', broad: 'lyBroad', shoe: 'lyShoe' }[name];
  if (id && api.$(id)) api.$(id).style.display = '';
}
function setClock(api, h, m) {
  const H = api.$('clockH'), M = api.$('clockM');
  if (!H || !M) return;
  H.setAttribute('transform', `rotate(${(h % 12) * 30 + m * .5} 800 92)`);
  M.setAttribute('transform', `rotate(${m * 6} 800 92)`);
}
const STAGE = [['yard', 15, 40], [null, 16, 5], ['broad', 16, 20], ['shoe', 16, 35], ['shoe', 16, 50]];
function applyStage(api) {
  const s = STAGE[api.flags.stage] || STAGE[0]; // セーブが壊れていても止まらないように
  setLayer(api, s[0]); setClock(api, s[1], s[2]);
}

Nazo.boot({
  id: 'capsule',
  title: '放課後タイムカプセル',
  titleHTML: '放課後<br>タイムカプセル',
  label: '謎解きノベル',
  minutes: '約15分',
  hashtag: '放課後タイムカプセル',
  clearTitle: '十年越しの、放課後。',
  cardTitle: ['放課後', 'タイムカプセル'],
  cardTop: '#46305a',
  cardBottom: '#1c1426',
  workPage: '../../works/capsule.html',
  guideline: '../../streaming.html',
  bg: BG,
  chara: { name: 'ハル', hair: 'pony', hairColor: '#3b2722', outfit: 'blazer', outfitColor: '#2f3a5a', accent: '#c0394b', accessory: 'none' },
  hub: 'hub', hubBgm: 'bright',
  css: CSS,
  panels: PANELS,
  notes: [
    { if: f => f.can, t: 'クッキー缶の中身', p: 'クラス全員の「10年後の自分への手紙」、六年二組のざせきひょう、なぞの手紙。\nハルは一通だけ「これは、あとで！」とポケットにしまった。' },
    { if: f => f.can, t: '六年二組のざせきひょう', p: 'カプセルに入っていた。前が黒板。ぼく（ゆう）とハルは、となりの席だった。', pv: 'seats' },
    { if: f => f.seen1 && !f.s1, t: 'なぞの手紙', pv: 'tanuki' },
    { if: f => f.s1, t: 'なぞの手紙', p: '解けた：「こくばん」――六年二組の教室へ。' },
    { if: f => f.seen2 && !f.s2, t: '黒板の落書き', pv: 'board' },
    { if: f => f.s2, t: '黒板の落書き', p: '解けた：「ほうそう」――放送室へ。' },
    { if: f => f.seen3 && !f.s3, t: 'さいきょうの じかんわり', p: '十年前のぼくが、一人で作ったらしい。', pv: 'jikan' },
    { if: f => f.s3, t: 'さいきょうの じかんわり', p: '解けた：「げたばこ」――昇降口へ。' },
    { if: f => f.seen4 && !f.s4, t: 'げたばこの手紙', p: '『ハルへ　さいごの なぞは、ぼくが ひとりで つくった。』\n' + ARROWS, pv: 'seats4' },
  ],
  setup(api) { applyStage(api); },
  onReset(api) { setLayer(api, 'yard'); setClock(api, 15, 40); },
  onContinue(api) { applyStage(api); },
  drawCard(x) {
    // 右側に、ふたの開いたクッキー缶と手紙
    const cx = 950, cy = 360;
    x.save();
    x.fillStyle = 'rgba(255,214,150,.10)'; x.beginPath(); x.arc(cx, cy - 20, 210, 0, Math.PI * 2); x.fill();
    // 手紙
    const letter = (dx, dy, rot, col) => { x.save(); x.translate(cx + dx, cy + dy); x.rotate(rot); x.fillStyle = col; x.fillRect(-70, -95, 140, 110); x.strokeStyle = 'rgba(90,60,40,.35)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-52, -70 + i * 20); x.lineTo(52, -70 + i * 20); x.stroke(); } x.restore(); };
    letter(-40, -40, -0.25, '#fbf6ea'); letter(45, -55, 0.18, '#f3e3c4');
    // 缶の胴
    x.fillStyle = '#6f8fb3'; x.fillRect(cx - 140, cy - 20, 280, 150);
    x.beginPath(); x.ellipse(cx, cy + 130, 140, 30, 0, 0, Math.PI); x.fill();
    x.fillStyle = '#5a7aa0'; x.fillRect(cx - 140, cy + 40, 280, 18);
    x.fillStyle = '#f2c94c'; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(cx - 105 + i * 35, cy + 90, 8, 0, Math.PI * 2); x.fill(); }
    // 缶の口
    x.fillStyle = '#c9d6e2'; x.beginPath(); x.ellipse(cx, cy - 20, 140, 30, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#2b3550'; x.beginPath(); x.ellipse(cx, cy - 20, 124, 22, 0, 0, Math.PI * 2); x.fill();
    letter(-10, 0, 0.05, '#fffaf0');
    // ふた
    x.save(); x.translate(cx + 70, cy + 175); x.rotate(-0.12);
    x.fillStyle = '#7f9fc2'; x.beginPath(); x.ellipse(0, 0, 120, 30, 0, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#c9d6e2'; x.lineWidth = 6; x.stroke(); x.restore();
    // 星
    x.fillStyle = '#ffe9b0';
    [[790, 150, 5], [1110, 120, 4], [1130, 300, 3], [800, 470, 3]].forEach(([sx, sy, r]) => { x.beginPath(); x.arc(sx, sy, r, 0, Math.PI * 2); x.fill(); });
    x.restore();
  },
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm } = api;
    const stage = n => fx(() => { flags.stage = n; applyStage(api); });
    const memOn = () => fx(() => { hidePanel(); api.showChara(false); api.memory(true); });
    const memOff = () => fx(() => { api.memory(false); api.showChara(true); });
    const kanji = s => norm(s).replace(/黒板/g, 'こくばん').replace(/放送/g, 'ほうそう').replace(/室/g, 'しつ')
      .replace(/下駄/g, 'げた').replace(/下足/g, 'げそく').replace(/靴/g, 'くつ').replace(/^又/, 'また').replace(/箱/g, 'ばこ').replace(/昇降口/g, 'しょうこうぐち').replace(/会/g, 'あ').replace(/逢/g, 'あ');
    const CHIME = [76, 72, 74, 67, 67, 74, 76, 72];

    return {
      start: [
        fx(() => { Audio.play('bright'); flags.stage = 0; applyStage(api); }),
        N('十二月の、晴れた土曜日。\n十年ぶりに、母校のひだまり小学校へ来た。'),
        N('春には、この校舎は取り壊される。\nその前に、六年二組で埋めたタイムカプセルを掘り出すのだ。'),
        N('……といっても、集まったのは、ぼくと――'),
        fx(() => api.showChara()),
        S('smile', 'ユウ！ おそーい！', 'bounce'),
        S('normal', 'ひさしぶり。……って、十年ぶりか。\nわたしのこと、ちゃんと覚えてる？'),
        N('ハル。家がとなりの、幼なじみ。\n卒業と同時に遠くの町へ引っ越して、それきりになっていた。'),
        S('think', 'みんな仕事とか遠くとかで、来られたのはわたしたちだけ。\nまあ、「タイムカプセルがかり」だったしね。'),
        T('田所さん', 'おーい、出てきたぞう！'),
        N('桜の木の下で、用務員の田所さんがスコップを置いた。\nぼくらが子どもの頃から、ずっとこの学校にいる人だ。'),
        N('土の中から出てきたのは、さびたクッキーの缶。'),
        S('surprise', 'うわ、なつかしい！\nこれ、ユウの家にあったクッキーの缶だよね？'),
        jump('hub'),
      ],

      hub: [
        fx(() => { hidePanel(); Audio.play('bright'); save(); }),
        { t: 'choice', prompt: 'どうする？', options: [
          // 校庭
          { label: '🥫 缶を開ける', to: 'can', if: f => !f.stage && !f.can },
          { label: '✉ なぞの手紙を読む', to: 'q1', if: f => !f.stage && f.can },
          { label: '💬 ハルと話す', to: 'talkYard', if: f => !f.stage && !f.tY },
          { label: '🧹 田所さんと話す', to: 'tadoY', if: f => !f.stage && !f.taY },
          // 教室
          { label: '🖍 黒板のすみっこを見る', to: 'q2', if: f => f.stage === 1 },
          { label: '👀 教室を見回す', to: 'room', if: f => f.stage === 1 && !f.room },
          { label: '💬 ハルと話す', to: 'talkRoom', if: f => f.stage === 1 && !f.tR },
          // 放送室
          { label: '🎙 放送卓を調べる', to: 'q3', if: f => f.stage === 2 },
          { label: '🔔 チャイムのボタンを見る', to: 'chimeBtn', if: f => f.stage === 2 && !f.cb },
          { label: '💬 ハルと話す', to: 'talkBroad', if: f => f.stage === 2 && !f.tB },
          // げたばこ
          { label: '👟 げたばこを調べる', to: 'q4', if: f => f.stage === 3 },
          { label: '💬 ハルと話す', to: 'talkShoe', if: f => f.stage === 3 && !f.tS },
        ]},
      ],

      /* ---------- 校庭 ---------- */
      talkYard: [
        S('normal', 'ユウは、いま何してるの？'),
        N('ぼくは、おもちゃの会社で働いている。\nパズルの箱の、中身を考える仕事だ。'),
        S('surprise', 'えっ、ぴったりじゃん！', 'bounce'),
        S('smile', 'ユウ、昔からなぞなぞ作るの大好きだったもんね。\nお昼の放送で「なぞなぞコーナー」までやってたし。'),
        S('normal', 'わたし？ わたしはね、春から小学校の先生。\n今日も研修の帰りに、そのまま来ちゃった。'),
        S('think', '……ふふ。この学校がなくなる年に先生になるなんて、\nちょっと不思議な感じ。'),
        fx(() => flags.tY = true),
        jump('hub'),
      ],
      tadoY: [
        T('田所さん', 'いやあ、十年か。早いもんだなあ。'),
        T('田所さん', '六年二組はな、きみらの年でおしまいだったんだ。\n次の年から子どもが減って、教室がひとつ余ってな。'),
        T('田所さん', 'あの教室は、それからずっと物置さ。\n……鍵なら持ってる。あとで要るだろ？'),
        S('think', '「あとで要る」……？ 田所さん、なにか知ってるのかな。'),
        fx(() => flags.taY = true),
        jump('hub'),
      ],
      can: [
        fx(() => { Audio.sfx('unlock'); flags.can = true; }),
        N('ふたをこじ開けると、ぎっしりの封筒が出てきた。\n「10年後の自分へ」――クラス全員ぶんの手紙だ。'),
        N('それから、六年二組のざせきひょう。\n一枚の封筒の表には、ぼくとハルの名前。'),
        S('surprise', 'あ、これ……！'),
        N('ハルが、缶の底からもう一通の封筒をさっと抜き取った。'),
        S('worry', 'こ、これは、あとで！ ……あとでね！'),
        S('smile', 'それより、こっち。\n「タイムカプセルがかり」から、十年後のわたしたちへ、だって。'),
        jump('q1'),
      ],

      /* ---------- 謎1：たぬき ---------- */
      q1: [
        fx(() => { Audio.play('mystery'); showPanel('tanuki'); flags.seen1 = true; }),
        when(f => f.q1intro, 'q1in', 'q1first'),
      ],
      q1first: [
        N('ノートをちぎった便せんに、えんぴつの大きな字。\nすみっこに、葉っぱを頭に乗せた動物の絵。'),
        S('smile', 'うわあ……思い出した。\nこれ、ユウと図書室で作ったんだ。'),
        memOn(),
        N('――十年前。冬の図書室。\nストーブの音と、えんぴつの音。'),
        N('「十年後のぼくらが、ぜったい解けないやつにしよう」\n「えー、解けなかったら意味ないじゃん」'),
        N('ハルが笑って、便せんのすみっこに\nへんな顔のたぬきを描き足した。'),
        memOff(),
        fx(() => { showPanel('tanuki'); flags.q1intro = true; }),
        S('think', '……で、答え、なんだっけ？\nぜんっぜん覚えてない。'),
        jump('q1in'),
      ],
      q1in: [
        { t: 'input', id: 'q1', prompt: '次のなぞは、どこにある？（ひらがなで）',
          check: a => kanji(a).includes('こくばん'),
          near: a => {
            const n = kanji(a);
            if (n.startsWith('たこ') && n.length <= 3) return ['smile', 'たこ……？ ちがうちがう、絵はたぬきだってば！'];
            if (n.includes('た') && /[こくばん]/.test(n)) return ['think', '惜しい！ まだ「た」が残ってない？\nたぬき……「た」を「ぬく」んだよね。'];
            if (n.includes('たぬき')) return ['think', 'うん、絵はたぬき。でも、それ自体が答えじゃなくて……。'];
            return null;
          },
          hints: [
            'この絵、たぬきだよね。頭に葉っぱ乗ってるし。\nわざわざ描いたのには、意味がありそう。',
            '「たぬき」は「た・ぬき」……「た」を抜くってことかも！\n子どもの頃、こういうのはやったよね。',
            '「たこたくたばたん」から「た」を全部消すと……\n「こ・く・ば・ん」。',
          ],
          wrong: ['うーん、ちがうみたい。', 'そんな場所、あったっけ……？'],
          ok: 'q1ok' },
      ],
      q1ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s1 = true; }),
        S('surprise', '「こくばん」！ 六年二組の、黒板だ！', 'bounce'),
        S('smile', 'たぬきって……十二歳のわたしたち、かわいすぎない？'),
        T('田所さん', 'ほらな、要っただろ。……ついておいで。'),
        fx(() => Audio.play('bright')),
        N('田所さんの鍵で、三階のいちばん奥の教室に入る。'),
        stage(1),
        N('夕日が、机の列を斜めに照らしていた。\n黒板には「ありがとう ひだまり小学校」の文字。'),
        S('normal', 'わあ……あの頃のまんまだ。'),
        jump('hub'),
      ],

      /* ---------- 教室 ---------- */
      room: [
        N('後ろの棚に、古い地球儀と、色あせた学級文庫。\n掲示板には「がっきゅうもくひょう　なかよく げんきに」。'),
        T('田所さん', 'その黒板な。すみっこの落書きだけは、どうしても消せなくてなあ。'),
        T('田所さん', '毎年、そうじのたびに、そこだけ避けてたんだ。\n……きみらのだろ？'),
        S('tearsmile', '……田所さん。十年も、守ってくれてたんですか。'),
        T('田所さん', 'なあに。消したら、怒られそうな顔の絵だったからな。'),
        fx(() => flags.room = true),
        jump('hub'),
      ],
      talkRoom: [
        S('normal', 'ユウの席、あそこだったよね。窓から四列目の、まんなかへん。'),
        S('smile', 'で、わたしがそのとなり。\n授業中、ずーっとなぞなぞの紙を回してきて、大変だったんだから。'),
        S('think', '……わたしが引っ越した日のこと、覚えてる？'),
        N('覚えている。\nけれど、うまく答えられなかった。'),
        S('normal', '……ううん、なんでもない。あとにしよ。'),
        fx(() => flags.tR = true),
        jump('hub'),
      ],

      /* ---------- 謎2：しりとり ---------- */
      q2: [
        fx(() => { Audio.play('mystery'); showPanel('board'); flags.seen2 = true; }),
        when(f => f.q2intro, 'q2in', 'q2first'),
      ],
      q2first: [
        N('黒板の右下。白いチョークで描かれた、六つの絵。\n絵の下には、マス目がならんでいる。'),
        S('smile', 'これ、放課後に二人で描いたんだ。\n先生に見つかって、めちゃくちゃ怒られて……。'),
        memOn(),
        N('――十年前の放課後。\n「森先生が来る！ はやく、はやく！」'),
        N('チョークの粉だらけの手で、ぼくらは最後のマスに○をつけた。\n笑いすぎて、おなかが痛かった。'),
        memOff(),
        fx(() => { showPanel('board'); flags.q2intro = true; }),
        S('think', '絵がしりとりになってて、○の文字を読むんだって。\nマスの数が、文字の数だよね。'),
        jump('q2in'),
      ],
      q2in: [
        { t: 'input', id: 'q2', prompt: '○の文字を読むと？（ひらがなで）',
          check: a => ['ほうそう', 'ほうそうしつ'].includes(kanji(a)),
          near: a => {
            const n = kanji(a);
            if (n === 'ほういく') return ['think', '5番目、「たいいく」だと……次の「うさぎ」につながらないよ？'];
            if (n === 'ほうき') return ['smile', 'それは1番目の絵の名前！ ○のついた文字だけ、ぜんぶ読んでみて。'];
            if (n.startsWith('ほう')) return ['think', '「ほう」まではいい感じ！ 後ろの○は、5番目の絵だね。'];
            if (n.includes('きつね') || n.includes('ねこ') || n.includes('こぶた')) return ['think', '絵の名前は合ってそう。でも、読むのは○の文字だけだよ。'];
            return null;
          },
          hints: [
            '絵は、しりとりでつながってるんだって。\nまずは1番目から、名前を当てていこう。',
            '1番目は「ほうき」、それから「きつね」「ねこ」「こぶた」……。\n5番目は「た」で始まる4文字、6番目は3文字だね。',
            '5番目は「たいそう」、6番目は「うさぎ」。\n○の文字を順に読むと、「ほ・う・そ・う」。',
          ],
          wrong: ['ちがうみたい……。', 'うーん、どこかの絵を読みまちがえてるかも。'],
          ok: 'q2ok' },
      ],
      q2ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s2 = true; }),
        S('surprise', '「ほうそう」……放送室だ！', 'bounce'),
        S('smile', 'ユウ、放送委員だったもんね。'),
        S('think', 'でも、この先のなぞ……わたし、知らないんだ。\n「ここから先は、ハルは見ちゃダメ」って、ユウが一人で作ったの。'),
        N('……そうだった気がする。\n何を作ったのかは、まるで思い出せないけれど。'),
        fx(() => Audio.play('bright')),
        N('一階の放送室。田所さんが、また鍵を開けてくれた。'),
        stage(2),
        S('smile', 'なつかしー！ マイク、ちっちゃく見える！'),
        jump('hub'),
      ],

      /* ---------- 放送室 ---------- */
      chimeBtn: [
        N('放送卓のはしに、赤いボタン。「チャイム」と書いてある。'),
        T('田所さん', 'おっと、それは押さないでくれよ。\n今日の下校のチャイムが、この校舎で鳴らす最後のチャイムなんだ。'),
        S('sad', '……最後、かあ。'),
        fx(() => flags.cb = true),
        jump('hub'),
      ],
      talkBroad: [
        S('smile', 'お昼の「なぞなぞコーナー」、毎週聞いてたよ。'),
        S('think', 'みんな給食に夢中で、まじめに考えてたの、わたしくらいだったけどね。'),
        S('normal', '……ほんとはね、ユウのなぞなぞ、ほとんど解けてたんだ。\n正解するとユウがくやしがるから、わざと外してたの。'),
        S('smile', 'ふふ、十年越しのネタばらし。'),
        fx(() => flags.tB = true),
        jump('hub'),
      ],

      /* ---------- 謎3：時間割の暗号 ---------- */
      q3: [
        fx(() => { Audio.play('mystery'); showPanel('jikan'); flags.seen3 = true; }),
        when(f => f.q3intro, 'q3in', 'q3first'),
      ],
      q3first: [
        N('放送卓の裏をのぞくと、セロハンテープで紙が貼ってあった。\n黄ばんだテープが、ぱりぱりと音を立てる。'),
        S('surprise', '「ぼくらの さいきょうの じかんわり」……？'),
        S('smile', 'あははは！ ドッジボールばっかり！\n給食、毎日カレーだし！'),
        S('worry', 'ちょっと待って。金曜の5時間目、「さんすう（ハルのために）」って……。\nわたしが算数きらいなの、知ってたくせに！'),
        fx(() => flags.q3intro = true),
        S('think', '下に「あんごう」がある。\n「げつ2」って、月曜日の2時間目ってことかな？'),
        jump('q3in'),
      ],
      q3in: [
        { t: 'input', id: 'q3', prompt: 'あんごうの答えは？（ひらがなで）',
          check: a => ['げたばこ', 'くつばこ', 'げそくばこ', 'しょうこうぐち'].includes(kanji(a)),
          near: a => {
            const n = kanji(a);
            if (n === 'げかばこ') return ['think', '「か」……それ、給食のカレーじゃない？\n給食は何時間目にも入らないよ。'];
            if (n.length === 4 && [...n].sort().join('') === [...'げたばこ'].sort().join('')) return ['think', '文字はそろってる気がする！ 並べる順番が……あんごうの順だよ。'];
            if (n[0] === 'げ') return ['think', '最初の「げ」は合ってる！ 次は、火曜日の5時間目。'];
            if (n[0] === 'ど' || n[0] === 'お') return ['think', '「げつ2」は、月曜日の2時間目だよ。行、ずれてない？'];
            return null;
          },
          hints: [
            '「げつ2」は、月曜日の2時間目ってことだと思う。\nそこには何が書いてある？',
            '月曜の2時間目は「ゲーム」で、頭の文字は「げ」。\n同じように、火曜の5、水曜の1、木曜の3……。',
            '「ゲーム」「たんけん」「バスケ」「こたつ」。\n頭の文字をつなげると……？',
          ],
          wrong: ['うーん、ちがうっぽい。', 'それ、学校のどこかにある……？'],
          ok: 'q3ok' },
      ],
      q3ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s3 = true; }),
        S('surprise', '「げたばこ」！ 昇降口だ！', 'bounce'),
        S('think', 'ユウのげたばこって、たしか……'),
        N('いちばん上の段の、右から二番目。\n不思議と、それだけははっきり覚えていた。'),
        fx(() => Audio.play('bright')),
        stage(3),
        N('昇降口には、西日がまっすぐ差しこんでいた。\n空っぽのげたばこが、静かに並んでいる。'),
        jump('hub'),
      ],

      /* ---------- げたばこ ---------- */
      talkShoe: [
        S('normal', '毎朝ここで、「おはよう」って言ってたよね。'),
        S('think', '……引っ越しの日、駅のホームで、ずっと待ってたんだよ。\nユウ、来なかったけど。'),
        S('smile', 'なーんてね。もう怒ってないよ。……たぶん。'),
        fx(() => flags.tS = true),
        jump('hub'),
      ],

      /* ---------- 謎4：ざせきひょう ---------- */
      q4: [
        fx(() => { Audio.play('mystery'); flags.seen4 = true; }),
        when(f => f.q4intro, 'q4re', 'q4first'),
      ],
      q4re: [fx(() => showPanel('seats4')), jump('q4in')],
      q4first: [
        N('げたばこの天井に、四つ折りの紙がテープで貼りつけてあった。\nそうじのときでも、きっと誰も気づかない場所だ。'),
        S('surprise', '表に……「ハルへ」？ わたし宛て？'),
        N('『ハルへ　さいごの なぞは、ぼくが ひとりで つくった。\n　ざせきひょうを つかってね。』'),
        fx(() => { showPanel('seats4'); flags.q4intro = true; }),
        S('think', 'カプセルに入ってた、ざせきひょうだ。\nわたしの席から、やじるしのとおりに進むんだね。'),
        S('normal', '……いっしょに解こう、ユウ。'),
        jump('q4in'),
      ],
      q4in: [
        { t: 'input', id: 'q4', prompt: '十年前のぼくからの、さいごの答えは？（ひらがなで）',
          check: a => ['またあえるよ', 'またあえる'].includes(kanji(a)),
          near: a => {
            const n = kanji(a);
            if (n.startsWith('またあ')) return ['think', 'もうちょっと！ 後ろのほう、もう一回たどってみよう。'];
            if (n[0] === 'ま') return ['think', '一つ目の「ま」は合ってると思う！\n次の「・」まで、もう一回数えてみて。'];
            if (n.includes('はる') || n.includes('ゆう')) return ['think', 'わたしたちの名前じゃなくて、\n止まった席の人の、頭の文字だよ。'];
            if (n.startsWith('りこ')) return ['think', 'スタートは、わたしの席だよ。\nユウの席じゃなくて、ね。'];
            return null;
          },
          hints: [
            'スタートは、わたしの席。ざせきひょうで「はる」を探して。\n↑は黒板のほうだよ。',
            '「・」のところで止まるの。↑↑なら前に二つ進んで、\n最初に止まるのは「まさき」くんの席。',
            'まさき、たいち、あおい、えみ、るい、ようた……。\n頭の文字をつなげると？',
          ],
          wrong: ['……ちがう、と思う。', 'どこかで、進む数を数えまちがえたかも。'],
          ok: 'q4ok' },
      ],
      q4ok: [
        fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.s4 = true; Audio.play(null); }),
        S('surprise', '……「また、あえるよ」。'),
        N('その一言で、十年ぶんの記憶が、いっぺんにほどけた。'),
        memOn(),
        N('――十年前の三月。ハルが引っ越す朝。\nぼくは、駅に行かなかった。'),
        N('行ったら、きっと泣いてしまう。\n「さよなら」なんて、どうしても言いたくなかった。'),
        N('だから前の日の放課後、一人でげたばこに手紙を隠した。\n十年後のハルが、きっと見つけてくれると信じて。'),
        memOff(),
        S('sad', '……ばか。\nホームで、発車のベルが鳴るまで待ってたんだよ。'),
        S('tearsmile', '……でも。十年かかったけど、ちゃんと届いた。'),
        S('tearsmile', 'ほんとに、また会えたね。ユウ。'),
        S('normal', '……じゃあ、次はわたしの番。'),
        N('ハルが、缶から抜き取っていた封筒を差し出した。\n『ユウへ　なぞを ぜんぶ といてから あけること』'),
        fx(() => Audio.play('ending')),
        N('『ユウへ。みおくりには こなくて いいよ。\n　ユウは ぜったい なくから。』'),
        N('『そのかわり、10ねんご、また いっしょに なぞとき しよう。\n　やくそくだよ。　ハル』'),
        S('smile', '……ね。わたしたち、おんなじこと考えてた。'),
        N('思わず笑った。笑ったら、少しだけ景色がにじんだ。'),
        jump('ending'),
      ],
      ending: [
        stage(4),
        T('田所さん（放送）', '……あー、あー。下校の時間です。\nこの校舎で鳴らす、最後のチャイムだ。よく聞いとけよ。'),
        fx(() => { Audio.play(null); setTimeout(() => Audio.seq(CHIME, .9, 'box'), 500); }),
        N('キーン、コーン、カーン、コーン――。\n夕焼けの校舎に、なつかしい音がひびいた。'),
        fx(() => Audio.play('ending')),
        S('smile', 'ねえユウ。次のなぞは、わたしが作ってもいい？\n……今度は、十年も待たせないから。'),
        N('夕日の廊下を、二人で並んで歩いた。\n十年前と、同じ歩幅で。'),
        { t: 'clear' },
      ],
    };
  },
});
