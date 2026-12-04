/* 止まった時計と、シオリの宝物 — シナリオ */
const BG = `<svg viewBox="0 0 1600 900">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2b28"/><stop offset="1" stop-color="#221715"/></linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3c78"/><stop offset=".55" stop-color="#e08a63"/><stop offset="1" stop-color="#f8c27a"/></linearGradient>
      <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb070" stop-opacity=".22"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></linearGradient>
      <pattern id="stripe" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="none"/><rect width="2" height="40" fill="#ffffff" opacity=".035"/></pattern>
    </defs>
    <rect width="1600" height="900" fill="url(#wall)"/>
    <rect width="1600" height="790" fill="url(#stripe)"/>
    <!-- window -->
    <g transform="translate(-150 0)">
      <rect x="1030" y="110" width="320" height="420" rx="150" ry="150" fill="#2a1a14"/>
      <rect x="1046" y="126" width="288" height="388" rx="136" ry="136" fill="url(#sky)"/>
      <circle cx="1190" cy="420" r="46" fill="#ffd9a0" opacity=".85"/>
      <path d="M1046 470 Q1120 430 1190 455 T1334 440 L1334 514 L1046 514Z" fill="#3b2440" opacity=".8"/>
      <rect x="1184" y="126" width="12" height="388" fill="#2a1a14"/>
      <rect x="1046" y="318" width="288" height="12" fill="#2a1a14"/>
      <rect x="1018" y="526" width="344" height="18" rx="4" fill="#4a2f20"/>
    </g>
    <polygon points="896,140 1184,140 950,900 150,900" fill="url(#beam)"/>
    <!-- bookshelf -->
    <g id="shelf" transform="translate(150 0)">
      <rect x="70" y="100" width="420" height="700" fill="#3a2418"/>
      <rect x="86" y="116" width="388" height="668" fill="#24150e"/>
    </g>
    <!-- desk -->
    <g transform="translate(90 0)">
      <rect x="520" y="650" width="300" height="22" rx="4" fill="#5b3a24"/>
      <rect x="540" y="672" width="20" height="130" fill="#3e2718"/><rect x="780" y="672" width="20" height="130" fill="#3e2718"/>
      <rect x="600" y="636" width="90" height="16" fill="#efe1c4" transform="rotate(-6 645 644)"/>
      <rect x="720" y="600" width="18" height="50" fill="#d9cfc0"/><path d="M729 586 q8 8 0 14 q-8 -6 0 -14" fill="#ffcc70"/>
    </g>
    <!-- clock -->
    <g id="clock" transform="translate(-200 0)">
      <rect x="1420" y="160" width="140" height="640" rx="10" fill="#3a2418"/>
      <path d="M1410 170 Q1490 100 1570 170Z" fill="#3a2418"/>
      <circle cx="1490" cy="250" r="56" fill="#2a1a12"/>
      <circle cx="1490" cy="250" r="48" fill="#f1e4c8"/>
      <g fill="#3a2418" font-family="serif" font-size="13" text-anchor="middle">
        <text x="1490" y="216">XII</text><text x="1528" y="255">III</text><text x="1490" y="294">VI</text><text x="1452" y="255">IX</text>
      </g>
      <g id="hands">
        <line x1="1490" y1="250" x2="1490" y2="222" stroke="#1d120c" stroke-width="5" stroke-linecap="round" transform="rotate(217.5 1490 250)"/>
        <line x1="1490" y1="250" x2="1490" y2="212" stroke="#1d120c" stroke-width="3" stroke-linecap="round" transform="rotate(90 1490 250)" id="minHand"/>
        <circle cx="1490" cy="250" r="4" fill="#1d120c"/>
      </g>
      <rect x="1440" y="330" width="100" height="400" rx="8" fill="#1d120c"/>
      <g id="pendulum">
        <line x1="1490" y1="335" x2="1490" y2="640" stroke="#b08a4a" stroke-width="4"/>
        <circle cx="1490" cy="650" r="24" fill="#c9a35e"/>
      </g>
    </g>
    <rect y="790" width="1600" height="110" fill="#1a100d"/>
    <rect width="1600" height="900" fill="url(#vig)"/>
</svg>`;

function panelHTML(kind) {
  let html = '';
  if (kind === 'books') {
    const books = [
      ['ねこの手帖', '#5a5048', 185], ['しもばしら', '#3f5f7d', 205], ['まほうのかぎ', '#6b3d5e', 215], ['きもだめし', '#3d5a3a', 195],
      ['ちいさなくつ', '#8a5a3a', 200], ['ひなまつり', '#a8434a', 190], ['あおいインク', '#2f4d6b', 210], ['だんごと月夜', '#7a6a32', 220],
    ];
    html = `<div class="shelf">${books.map(([t, c, h]) =>
      `<div class="book" style="background:${c};height:${h}px"><div class="tt">${t}</div></div>`).join('')}</div>
      <div class="cap">古い本が八冊</div>`;
  } else if (kind === 'staff') {
    const notes = [[95, 80, true], [150, 70], [205, 60], [260, 55]];
    html = `<svg viewBox="0 0 300 110" width="min(78vw,320px)" style="display:block;background:#f3e9d2;border-radius:8px">
      ${[30, 40, 50, 60, 70].map(y => `<line x1="12" x2="288" y1="${y}" y2="${y}" stroke="#4a3626" stroke-width="1.4"/>`).join('')}
      <text x="16" y="76" font-size="62" fill="#4a3626" font-family="serif">𝄞</text>
      ${notes.map(([x, y, led]) => `${led ? `<line x1="${x - 11}" x2="${x + 11}" y1="${y}" y2="${y}" stroke="#4a3626" stroke-width="1.4"/>` : ''}
        <ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#2a1d14" transform="rotate(-20 ${x} ${y})"/>
        <line x1="${x + 6.3}" x2="${x + 6.3}" y1="${y - 2}" y2="${y - 34}" stroke="#2a1d14" stroke-width="1.6"/>`).join('')}
      <text x="150" y="102" text-anchor="middle" font-size="11" fill="#6b5440" font-family="serif">音は、数を覚えている</text></svg>
      <div class="cap">引き出しのカード</div>`;
  } else if (kind === 'lock') {
    html = `<div class="lock">${'<div class="dial">?</div>'.repeat(4)}</div><div class="cap">振り子時計の扉の錠</div>`;
  }
  return html;
}

Nazo.boot({
  id: 'shiori',
  title: '止まった時計と、シオリの宝物',
  titleHTML: '止まった時計と、<br>シオリの宝物',
  label: '謎解きノベル',
  minutes: '約15分',
  hashtag: 'シオリの宝物',
  clearTitle: '約束は、五十年越しに。',
  cardTitle: ['止まった時計と、', 'シオリの宝物'],
  workPage: '../../works/shiori.html',
  guideline: '../../streaming.html',
  saveVersion: 2,
  bg: BG,
  chara: { name: 'シオリ', hair: 'long', outfit: 'sailor', accessory: 'clip' },
  hub: 'hub', hubBgm: 'mystery',
  css: `#pendulum{transform-box:fill-box;transform-origin:50% 0}
#pendulum.run{animation:swing 1.2s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(7deg)}to{transform:rotate(-7deg)}}`,
  panels: { books: () => panelHTML('books'), staff: () => panelHTML('staff'), lock: () => panelHTML('lock') },
  notes: [
  { if: f => f.talked >= 1, t: 'シオリの話', p: '待っているのは幼なじみの「カズくん」。ハーモニカが上手だった。\n夏祭りの夜「時計が7時15分を指したら迎えに行く」と約束したが、来なかった。' },
  { if: f => f.talked >= 2, t: 'シオリの話（2）', p: '体が弱く、外にほとんど出られなかった。夏祭りは、はじめてのお出かけだった。' },
  { if: f => f.desk, t: '机の上の便箋', p: '『宝物への道は、季節をめぐる本たちが知っている。\n　春から冬へ。はじめの一文字をたどって。』' },
  { if: f => f.shelfSeen && !f.books, t: '本棚の八冊', pv: 'books' },
  { if: f => f.books, t: '本棚の謎', p: '解けた：「ひきだし」' },
  { if: f => f.drawer, t: '引き出しのカード', p: 'オルゴールと一緒に入っていた。', pv: 'staff' },
  { if: f => f.clockSeen, t: '振り子時計', p: '針は7時15分で止まっている。下の扉には4桁のダイヤル錠。' + '' },
  { if: f => f.mbox, t: '時計の錠', p: '解けた：「1356」' },
  { if: f => f.pocket, t: 'ポケットのハーモニカ', p: '古びた銀色のハーモニカ。裏に「K.H」と彫られている。' },
  { if: f => f.heard, t: 'オルゴールの曲', p: 'カズくんがいつも吹いていた曲の、はじまりの四つの音。' },
  { if: f => f.mbox, t: '木箱の手紙', p: '『＿＿くんへ　お祭りの日、約束を守れなくてごめんね。急に熱が出て、病院に運ばれてしまいました。\n　元気になったら、またあの曲を聴かせてね。　シオリ』\n宛名だけ、にじんで読めない。' },
],
  setup(api) {
    // 本棚の本を描く
(() => {
  const g = api.$('shelf'), cols = ['#6b2f2f','#2f4d6b','#4d6b2f','#6b5a2f','#4a2f6b','#2f6b62','#7a4a2a'];
  let html = '';
  for (let r = 0; r < 4; r++) {
    const y = 116 + r * 167; html += `<rect x="86" y="${y + 150}" width="388" height="17" fill="#3a2418"/>`;
    let x = 92;
    while (x < 460) {
      const w = 14 + Math.random() * 16, h = 90 + Math.random() * 55;
      if (x + w > 468) break;
      html += `<rect x="${x}" y="${y + 150 - h}" width="${w}" height="${h}" fill="${cols[Math.floor(Math.random() * cols.length)]}" opacity=".9"/>`;
      x += w + 2;
    }
  }
  g.insertAdjacentHTML('beforeend', html);
})();

  },
  onReset(api) {
    api.$('pendulum').classList.remove('run');
    api.$('minHand').setAttribute('transform', 'rotate(90 1490 250)');
  },
  onContinue(api) { if (api.flags.mbox) api.chara.classList.add('ghost'); },
  drawCard(x, time, hints) {
    // 時計（7時16分）を右側に描く
  // 時計（7時16分）
  const cx = 930, cy = 315;
  x.fillStyle = '#3a2418'; x.beginPath(); x.arc(cx, cy, 150, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#f1e4c8'; x.beginPath(); x.arc(cx, cy, 130, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#3a2418'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.beginPath(); x.arc(cx + Math.sin(a) * 112, cy - Math.cos(a) * 112, i % 3 ? 3 : 6, 0, Math.PI * 2); x.fill(); }
  const hand = (deg, len, w) => { const a = deg * Math.PI / 180; x.strokeStyle = '#1d120c'; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); x.stroke(); };
  hand(218, 70, 11); hand(96, 100, 6);
  x.fillStyle = '#1d120c'; x.beginPath(); x.arc(cx, cy, 9, 0, Math.PI * 2); x.fill();
  },
  scenes(api) {
    const { N, S, fx, jump, flags, Audio, showPanel, hidePanel, flash, save } = api;
    const normS = s => api.norm(s).replace(/引き?出し?|抽き?出し?|抽斗|ひき出し?/g, 'ひきだし').replace(/hikidashi/g, 'ひきだし')
      .replace(/和/g, 'かず').replace(/^一(?=くん|君|$)/, 'かず').replace(/kazu/g, 'かず');
    const digits = api.digits;
    const MOTIF = [72, 76, 79, 81]; // ド・ミ・ソ・ラ
const SONG = [72,76,79,81, 79,76,74,72, 76,79,81,84, 83,79,81,81];

return {
  start: [
    fx(() => Audio.play('mystery')),
    N('――気がつくと、見知らぬ書斎にいた。'),
    N('ここへ来た理由が、どうしても思い出せない。\n窓の外は夕焼け。扉には、外から鍵がかかっている。'),
    fx(() => api.chara.classList.add('show')),
    S('surprise', 'あっ……！ ほんとに、人だ……！', 'bounce'),
    S('smile', 'ごめんね、びっくりさせて。わたし、シオリ。\nこの部屋で、ずっと――ある人を待ってるの。'),
    S('normal', '待ってるのは、カズくんっていう幼なじみの男の子。'),
    S('smile', 'ハーモニカがとっても上手でね。\n夕方になると、いつもこの窓の下で吹いてくれたの。'),
    S('think', '夏祭りの夜に、迎えに来てくれるって約束したんだ。\n「あの時計が7時15分を指したら、迎えに行く」って。'),
    S('worry', '……でも、来なかった。'),
    S('normal', 'それに、扉も開かなくて……。\nねえ、一緒にここから出る方法を探してくれない？'),
    fx(() => flags.talked = 1),
    jump('hub'),
  ],
  hub: [
    fx(() => { hidePanel(); save(); }),
    { t: 'choice', prompt: 'どうする？', options: [
      { label: '💬 シオリと話す', to: 'talk2', if: f => f.books && (f.talked || 0) < 2 },
      { label: '📜 机を調べる', to: 'desk', if: f => !f.books },
      { label: '📚 本棚を調べる', to: 'shelf', if: f => !f.books },
      { label: '🗄 机の引き出しを開ける', to: 'drawer', if: f => f.books && !f.drawer },
      { label: '🎵 オルゴールを鳴らす', to: 'mbox', if: f => f.drawer },
      { label: '🕰 振り子時計を調べる', to: 'clock', if: f => !f.mbox },
      { label: '✉ 木箱の手紙の宛名を考える', to: 'letterQ', if: f => f.mbox },
      { label: '👜 ポケットを探る', to: 'pocket', if: f => !f.pocket },
      { label: '🎶 ハーモニカで、あの音を吹いてみる', to: 'blowEarly', if: f => f.pocket && f.heard && !f.blew },
    ]},
  ],

  /* ---- シオリとの会話（進行に応じて内容が変わる） ---- */
  talk: [jump(f => f.books ? 'talk2' : 'talk1')],
  talk1: [
    S('normal', '待ってる人？ ……うん。カズくんっていう、幼なじみの男の子。'),
    S('smile', 'ハーモニカがとっても上手でね。\n夕方になると、いつもこの窓の下で吹いてくれたの。'),
    S('think', '夏祭りの夜に、迎えに来てくれるって約束したんだ。\n「あの時計が7時15分を指したら、迎えに行く」って。'),
    S('worry', '……でも、来なかった。'),
    S('smile', 'きっと、何か理由があったんだよね。\nだから、わたしはここで待ってるの。'),
    fx(() => flags.talked = 1),
    jump('hub'),
  ],
  talk2: [
    fx(() => api.game.classList.add('memory')),
    N('――シオリの声を聞いていると、知らないはずの景色が浮かんだ。'),
    N('夕焼けの坂道。二階の窓から手を振る、色白の女の子。'),
    fx(() => api.game.classList.remove('memory')),
    S('sad', 'わたしね、体が弱くて、ほとんど外に出られなかったの。'),
    S('smile', 'だから、カズくんのハーモニカが毎日のいちばんの楽しみだった。\n夏祭りは、お医者さんがやっと許してくれた、はじめてのお出かけで……。'),
    S('think', '……どうしてだろう。\nあなたと話してると、すごく懐かしい気持ちになる。'),
    fx(() => flags.talked = 2),
    jump('hub'),
  ],

  /* ---- 謎1：季節の本 ---- */
  desk: [
    N('机の上に、色あせた便箋が置かれている。丸い、子どもの字だ。'),
    N('『宝物への道は、季節をめぐる本たちが知っている。\n　春から冬へ。はじめの一文字をたどって。』'),
    S('think', '季節をめぐる本……。本棚のことかな。'),
    fx(() => flags.desk = true),
    jump('hub'),
  ],
  shelf: [
    fx(() => { Audio.play('tense'); showPanel('books'); flags.shelfSeen = true; }),
    N('本棚の一段に、背表紙の古い本が八冊並んでいる。'),
    { t: 'if', cond: f => f.desk, then: 'shelfQ', else: 'shelfNo' },
  ],
  shelfNo: [
    S('think', 'いろんな本があるけど……何を探せばいいんだろう。\n机の上も見てみる？'),
    fx(() => Audio.play('mystery')),
    jump('hub'),
  ],
  shelfQ: [
    S('think', '「春から冬へ、はじめの一文字」……。'),
    { t: 'input', id: 'books', prompt: '本たちが示す言葉は？（ひらがなで）',
      check: a => normS(a).includes('ひきだし'),
      near: a => {
        const n = normS(a);
        if (n.length === 4 && [...n].sort().join('') === [...'ひきだし'].sort().join('')) return ['think', 'その4文字は合ってる気がする！ でも、順番が……。季節の順、だよね？'];
        if (/[ねまちあ]/.test(n[0]) && n.length === 4) return ['worry', '季節と関係ない本が混ざってるかも……？'];
        return null;
      },
      hints: [
        '手紙には「春から冬へ」。八冊のうち、季節に関係ある本はどれだろう？',
        '季節の言葉が書いてなくても、季節を感じる本があるね。たとえば「ひなまつり」は春……。',
        '春「ひなまつり」、夏「きもだめし」、秋「だんごと月夜」、冬「しもばしら」。はじめの文字をつなげると？',
      ],
      wrong: ['うーん、ちがうみたい……。', 'それじゃない気がする。'],
      ok: 'shelfOK' },
  ],
  shelfOK: [
    fx(() => { hidePanel(); Audio.sfx('correct'); flash(); flags.books = true; }),
    S('surprise', '「ひ・き・だ・し」……机の引き出しだ！', 'bounce'),
    fx(() => Audio.play('mystery')),
    S('smile', 'すごい……よく気づいたね！'),
    jump('hub'),
  ],

  /* ---- 謎2：楽譜と時計の錠 ---- */
  drawer: [
    N('引き出しを開けると、小さなオルゴールと、一枚のカードが入っていた。'),
    fx(() => showPanel('staff')),
    N('カードには五本の線と、四つの音符。\nその下に、こう書かれている。『音は、数を覚えている』'),
    S('think', '音が、数を……？ どういう意味だろう。'),
    fx(() => flags.drawer = true),
    jump('hub'),
  ],
  mbox: [
    fx(() => showPanel('staff')),
    N('ネジを巻くと、オルゴールがゆっくりと鳴りはじめた。'),
    fx(() => Audio.seq(MOTIF, .7, 'box')),
    { t: 'if', cond: f => f.heard, then: 'mbox2', else: 'mbox1' },
  ],
  mbox1: [
    N('ポロン、ポロン……どこか懐かしい、四つの音。'),
    S('surprise', 'この曲……！ カズくんがいつも吹いてくれた曲の、はじまりの音だ。'),
    S('sad', '……どうして、ここにあるんだろう。'),
    fx(() => flags.heard = true),
    jump('hub'),
  ],
  mbox2: [N('四つの音が、静かに部屋に響いた。'), jump('hub')],
  clock: [
    fx(() => flags.clockSeen = true),
    N('大きな振り子時計。針は7時15分を指したまま、止まっている。'),
    N('下の扉には、4桁のダイヤル錠がかかっている。'),
    S('worry', 'この時計……見てると、胸がぎゅっとなるの。'),
    { t: 'choice', prompt: 'どうする？', options: [
      { label: '🔢 番号を入れてみる', to: 'clockQ' },
      { label: '↩ やめておく', to: 'hub' },
    ]},
  ],
  clockQ: [
    fx(() => { Audio.play('tense'); showPanel('lock'); }),
    { t: 'input', id: 'lock', prompt: '4桁の番号は？', inputmode: 'numeric',
      check: a => digits(a) === '1356',
      near: a => ['715', '0715', '1915', '1975', '0745'].includes(digits(a))
        ? ['think', 'それは、時計が止まった時間……。でも開かない。\nこの錠の番号は、きっと別のところにある。'] : null,
      hints: [
        '引き出しのカード……五本の線に音符。これ、楽譜だよね？',
        '「音は、数を覚えている」……ドは1、レは2、ミは3。音の高さを数字にしてみて。',
        'いちばん左は、線の下にはみ出した「ド」だから1。次は、いちばん下の線の「ミ」で3……。',
      ],
      wrong: ['……開かない。', 'ちがうみたい。'],
      ok: 'clockOK' },
  ],
  clockOK: [
    fx(() => { hidePanel(); Audio.sfx('unlock'); flags.mbox = true; Audio.play(null); }),
    N('カチリ。錠が外れた。'),
    S('surprise', '開いた……！'),
    S('worry', '……待って。開ける前に、少しだけ話を聞いてくれる？'),
    S('worry', 'わたし、ずっと考えないようにしてたことがあるの。'),
    S('sad', 'この時計、どうして止まってると思う？\n……わたしがここで待ち始めてから、一度も動いてないんだ。'),
    S('eerie', '窓の外の季節も、もう何回めぐったのか、わからない。'),
    S('worry', '……ううん。開けよう。'),
    jump('finale'),
  ],

  /* ---- ポケットとハーモニカ ---- */
  pocket: [
    N('ポケットを探ると、古びたハーモニカが出てきた。'),
    N('銀色のふちは錆びていて、裏に小さく「K.H」と彫られている。\nなぜこんな物を持っているのか――思い出せない。'),
    S('surprise', '……！'),
    S('normal', '……ううん、なんでもない。'),
    fx(() => flags.pocket = true),
    jump('hub'),
  ],
  blowEarly: [
    N('ハーモニカに、そっと息を吹きこんでみる。'),
    fx(() => Audio.seq(MOTIF, .6, 'harm')),
    N('指が勝手に動いた。オルゴールと同じ、四つの音。'),
    S('surprise', 'その曲……どうして、あなたが知ってるの……？', 'shake'),
    S('worry', '……ねえ。あなた、いったい誰なの？'),
    fx(() => flags.blew = true),
    jump('hub'),
  ],

  /* ---- 謎3：宛名（＝自分は誰か） ---- */
  finale: [
    N('時計の扉の奥には、古い木箱がしまわれていた。'),
    N('中には、一枚の白黒写真と、封をしたままの手紙。'),
    N('写真には、浴衣姿の女の子と、ハーモニカを持った男の子が写っている。'),
    S('sad', 'これ……わたし。お祭りの前の日に、二人で撮った写真……。'),
    N('そっと封を切る。手紙は、シオリの字だった。'),
    N('『＿＿くんへ　お祭りの日、約束を守れなくてごめんね。\n　急に熱が出て、病院に運ばれてしまいました。'),
    N('　来てくれなかったのは、わたしが窓にいなかったからかな。\n　元気になったら、またあの曲を聴かせてね。'),
    N('　それが、わたしのいちばんの宝物です。　シオリ』'),
    S('sad', '……そっか。わたし、あの日、病院に……。\nそれで、そのまま……。'),
    fx(() => api.chara.classList.add('ghost')),
    S('eerie', '……ずっと、ここで待ってたんだね。わたし。'),
    S('worry', '宛名のところ、にじんで読めないの。\nこの手紙を届けたかった人の名前……。'),
    S('normal', 'あなたなら、わかる気がする。'),
    jump('letterQ'),
  ],
  letterQ: [
    { t: 'input', id: 'letter', prompt: '手紙の宛名は？（＿＿くんへ）',
      check: a => normS(a).includes('かず'),
      near: a => {
        const n = normS(a);
        if (n.includes('しおり')) return ['smile', 'それは、わたしの名前だよ。'];
        if (/^k\.?h?$/.test(n)) return ['think', '「K.H」……それは、名前の頭文字だよね。\nKから始まる、ほんとうの名前は？'];
        if (/^(わたし|わたくし|ぼく|おれ|じぶん|あなた|きみ|私|僕|俺|自分)/.test(n)) return ['tearsmile', 'うん……。でも、ちゃんと名前で呼びたいな。'];
        return null;
      },
      hints: [
        'あなたのポケットに入っていたもの……覚えてる？',
        '裏に彫られた「K.H」。わたしが待っていた人も、ハーモニカを吹いてた。',
        'わたしが待っていた人の名前……最初に話したよね。',
      ],
      wrong: ['……ちがう、と思う。', 'その名前じゃない気がする……。'],
      ok: 'reveal' },
  ],
  reveal: [
    fx(flash),
    S('surprise', '……カズ、くん……？', 'bounce'),
    N('その名前を聞いた瞬間、すべてを思い出した。'),
    fx(() => api.game.classList.add('memory')),
    N('五十年前の、夏祭りの夜。7時15分。\n僕は約束どおり、この窓の下に来ていた。'),
    N('ハーモニカを吹いた。何度も、何度も。\nけれど窓は、いつまでも開かなかった。'),
    N('次の週、僕の家は遠い町へ引っ越した。\nシオリが夏の終わりに亡くなったと知ったのは、ずっと後のことだった。'),
    fx(() => api.game.classList.remove('memory')),
    N('窓ガラスに映る自分を見る。\nそこにいたのは、白髪まじりの、年老いた男だった。'),
    N('この屋敷が取り壊されると聞いて――僕は最後に、ここへ来たのだ。'),
    S('sad', '……来てくれてたんだ。あの日も。'),
    S('tearsmile', 'わたし、ずっと勘違いしてた。……ばかだなあ。\n五十年も、すれちがってたんだね。'),
    S('smile', 'ねえ、カズくん。……あの曲、吹いてくれる？'),
    { t: 'choice', prompt: '', options: [{ label: '🎶 ハーモニカを吹く', to: 'play' }] },
  ],
  play: [
    fx(() => Audio.seq(SONG, .52, 'harm')),
    N('震える息で、あの夏の曲を吹いた。'),
    N('シオリは目を閉じて、静かに聴いていた。'),
    fx(() => Audio.play('ending')),
    S('tearsmile', '……やっぱり、カズくんの音だ。'),
    S('smile', '約束、守ってくれたね。\nわたしの宝物、届けてくれて――ありがとう。'),
    S('tearsmile', 'もう、待たなくていいんだ。……またね、カズくん。'),
    fx(() => api.chara.classList.add('vanish')),
    N('光の粒になって、シオリは夕焼けの中へ消えていった。'),
    fx(() => { api.$('pendulum').classList.add('run'); Audio.sfx('tick'); setTimeout(() => api.$('minHand').setAttribute('transform', 'rotate(96 1490 250)'), 1200); }),
    N('カチリ。\n五十年止まっていた時計の針が、7時16分を指した。'),
    N('扉の鍵は、いつの間にか開いていた。'),
    { t: 'clear' },
  ],
}
  },
});
