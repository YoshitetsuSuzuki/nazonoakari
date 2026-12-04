/* ナゾノ灯 共通ゲームエンジン（謎解きノベル用） */
(() => {
/* ============ 音（Web Audioで生成。素材ファイル不要） ============ */
const Audio = (() => {
  let ctx, master, bgm, sfx, cur = null, step = 0, nextT = 0, muted = false;
  const mtof = m => 440 * 2 ** ((m - 69) / 12);
  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = .8; master.connect(ctx.destination);
    bgm = ctx.createGain(); bgm.gain.value = .5; bgm.connect(master);
    sfx = ctx.createGain(); sfx.gain.value = .7; sfx.connect(master);
    const d = ctx.createDelay(); d.delayTime.value = .32;
    const fb = ctx.createGain(); fb.gain.value = .32;
    const wet = ctx.createGain(); wet.gain.value = .35;
    bgm.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(master);
    setInterval(tick, 25);
  }
  function tone(m, t, dur, { type = 'sine', vol = .1, atk = .005, dest = bgm, freq } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq || mtof(m);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + atk);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .05);
  }
  const box = (m, t, v = .1, d = 1.4) => { tone(m, t, d, { vol: v }); tone(m + 12, t, d * .5, { vol: v * .25 }); };
  const pad = (m, t, d, v = .04) => tone(m, t, d, { type: 'triangle', vol: v, atk: d * .3 });
  function harm(m, t, d, v = .09) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = mtof(m); f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = 2;
    l.frequency.value = 5.5; lg.gain.value = mtof(m) * .006; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .07); g.gain.setValueAtTime(v, t + d * .75); g.gain.linearRampToValueAtTime(0, t + d);
    o.connect(f); f.connect(g); g.connect(sfx); o.start(t); l.start(t); o.stop(t + d + .05); l.stop(t + d + .05);
  }
  function seq(notes, gap, kind) {
    const t0 = ctx.currentTime + .1;
    notes.forEach((m, i) => kind === 'harm' ? harm(m, t0 + i * gap, gap * (i === notes.length - 1 ? 2.4 : 1.05)) : box(m, t0 + i * gap, .16, 2));
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  const tracks = {
    mystery: { dur: 60 / 84 / 2, play(s, t) {
      const prog = [[57,60,64,69],[53,57,60,65],[50,57,62,65],[52,56,59,64]];
      const c = prog[Math.floor(s / 8) % 4], pat = [0,2,1,3,2,1,3,1];
      box(c[pat[s % 8]] + 12, t, .085);
      if (s % 8 === 0) tone(c[0] - 12, t, 2.6, { type: 'triangle', vol: .16, atk: .02 });
    }},
    tense: { dur: 60 / 66 / 2, play(s, t) {
      if (s % 8 === 0 || s % 8 === 1) { tone(0, t, .28, { freq: 58, vol: .32 }); }
      if (s % 16 === 0) { pad(38, t, this.dur * 16, .07); pad(45, t, this.dur * 16, .05); }
      if (s % 16 === 6 || s % 32 === 13) box(pick([74,77,81,80,76]), t, .05, 2);
    }},
    bright: { dur: 60 / 104 / 2, play(s, t) {
      const prog = [[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]];
      const c = prog[Math.floor(s / 8) % 4], pat = [0,1,2,3,2,1,2,3];
      box(c[pat[s % 8]] + 12, t, .075, 1);
      if (s % 4 === 0) tone(c[0] - 12, t, 1.2, { type: 'triangle', vol: .14, atk: .02 });
    }},
    night: { dur: 60 / 58, play(s, t) {
      const prog = [[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]];
      const c = prog[Math.floor(s / 4) % 4];
      if (s % 4 === 0) { c.slice(0, 3).forEach(n => pad(n, t, this.dur * 4.4, .03)); }
      if (s % 2 === 1) box(pick([c[3] + 12, c[2] + 12, c[3] + 24]), t, .045, 2.6);
    }},
    ending: { dur: 60 / 70, play(s, t) {
      const prog = [[60,64,67,72],[59,62,67,71],[57,60,64,69],[57,60,65,69]];
      const c = prog[Math.floor(s / 4) % 4];
      if (s % 4 === 0) { c.slice(0, 3).forEach(n => pad(n, t, this.dur * 4.2, .035)); tone(c[0] - 12, t, this.dur * 4, { type: 'triangle', vol: .14 }); }
      const mel = [72,76,79,81, 79,76,74,72, 76,79,81,84, 81,77,76,0][s % 16];
      if (mel) box(mel, t, .07, 2.2); else box(c[1] + 12, t, .04, 2);
    }}
  };
  function tick() {
    if (!cur || !ctx) return;
    while (nextT < ctx.currentTime + .15) { cur.play(step, nextT); nextT += cur.dur; step++; }
  }
  function play(name) {
    if (!ctx) return;
    if (cur === tracks[name]) return;
    const now = ctx.currentTime;
    bgm.gain.cancelScheduledValues(now); bgm.gain.setValueAtTime(bgm.gain.value, now);
    bgm.gain.linearRampToValueAtTime(0, now + .45);
    cur = null;
    setTimeout(() => {
      if (!name) return;
      cur = tracks[name]; step = 0; nextT = ctx.currentTime + .05;
      bgm.gain.cancelScheduledValues(ctx.currentTime);
      bgm.gain.setValueAtTime(0, ctx.currentTime); bgm.gain.linearRampToValueAtTime(.5, ctx.currentTime + 1);
    }, 480);
  }
  const fx = {
    blip() { tone(0, ctx.currentTime, .04, { freq: 900, vol: .025, dest: sfx }); },
    select() { tone(76, ctx.currentTime, .15, { vol: .12, dest: sfx }); },
    correct() { const t = ctx.currentTime; [72,76,79,84].forEach((m,i) => box(m, t + i * .09, .16)); },
    wrong() { const t = ctx.currentTime; tone(0, t, .18, { type: 'square', freq: 140, vol: .07, dest: sfx }); tone(0, t + .16, .25, { type: 'square', freq: 110, vol: .07, dest: sfx }); },
    unlock() { const t = ctx.currentTime; [0, .12, .24].forEach(d => tone(0, t + d, .05, { type: 'square', freq: 1800, vol: .05, dest: sfx })); box(67, t + .4, .15); },
    tick(n = 4) { const t = ctx.currentTime; for (let i = 0; i < n; i++) tone(0, t + i * .6, .05, { type: 'square', freq: i % 2 ? 1500 : 1900, vol: .06, dest: sfx }); }
  };
  return {
    init, play, seq: (n, g, k) => ctx && !muted && seq(n, g, k),
    sfx: n => ctx && !muted && fx[n](),
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .8; return !muted; }
  };
})();

/* ============ キャラクター表情 ============ */
const SKIN = '#f8e1d4', LASH = '#1c1030';
function eyes({ ry = 13, dx = 0, dull = false, dy = 0 } = {}) {
  return [125, 175].map(x => {
    const y = 182 + dy;
    return `<ellipse cx="${x}" cy="${y}" rx="10" ry="${ry}" fill="${dull ? '#4b4559' : '#3b2752'}"/>
      <ellipse cx="${x + dx}" cy="${y + 2}" rx="5.5" ry="${ry * .55}" fill="${dull ? '#2a2633' : LASH}"/>
      ${dull ? '' : `<circle cx="${x - 3 + dx}" cy="${y - ry * .4}" r="3.2" fill="#fff"/><circle cx="${x + 3 + dx}" cy="${y + ry * .35}" r="1.5" fill="#fff" opacity=".8"/>`}
      <path d="M${x - 12} ${y - ry + 3} Q${x} ${y - ry - 4} ${x + 12} ${y - ry + 3}" stroke="${LASH}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  }).join('');
}
const brows = (lo, li, ri = li, ro = lo) =>
  `<path d="M112 ${lo} L136 ${li}" stroke="#2b2440" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M164 ${ri} L188 ${ro}" stroke="#2b2440" stroke-width="3.5" stroke-linecap="round"/>`;
const blush = (o = .45) => `<ellipse cx="116" cy="206" rx="12" ry="6" fill="#f29aa0" opacity="${o}"/><ellipse cx="184" cy="206" rx="12" ry="6" fill="#f29aa0" opacity="${o}"/>`;
const mouth = d => `<path d="${d}" stroke="#a9504f" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const FACES = {
  normal: () => brows(153, 151) + eyes() + blush(.3) + mouth('M140 214 Q150 219 160 214'),
  smile: () => brows(151, 149) + [125, 175].map(x => `<path d="M${x - 11} 185 Q${x} 171 ${x + 11} 185" stroke="${LASH}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`).join('')
      + blush(.6) + `<path d="M136 210 Q150 227 164 210 Q150 217 136 210Z" fill="#c0605e"/>`,
  surprise: () => brows(144, 141) + eyes({ ry: 15 }) + blush(.4) + `<ellipse cx="150" cy="216" rx="6" ry="8" fill="#a0484a"/>`,
  worry: () => brows(155, 145) + eyes({ ry: 12 }) + blush(.25) + mouth('M140 217 Q145 213 150 216 Q155 219 160 215'),
  think: () => brows(153, 151, 146, 149) + eyes({ ry: 12, dx: 3 }) + blush(.25) + mouth('M142 216 L158 213'),
  sad: () => brows(156, 146) + eyes({ ry: 10, dy: 2 }) + `<path d="M178 196 q5 9 0 13 q-5 -4 0 -13" fill="#9fd3ff" opacity=".9"/>` + mouth('M140 218 Q150 211 160 218'),
  eerie: () => brows(152, 152) + eyes({ ry: 12, dull: true }) + mouth('M138 212 Q150 219 162 212') + `<rect x="84" y="96" width="132" height="112" fill="url(#shade)"/>`,
  tearsmile: () => brows(154, 147) + [125, 175].map(x => `<path d="M${x - 11} 185 Q${x} 173 ${x + 11} 185" stroke="${LASH}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`).join('')
      + `<path d="M120 192 q5 9 0 13 q-5 -4 0 -13" fill="#9fd3ff" opacity=".9"/>` + blush(.5) + mouth('M139 212 Q150 221 161 212'),
};



/* ============ キャラクター立ち絵（パーツの組み合わせで作る） ============ */
// opts: hair: long|bob|short|pony, hairColor, outfit: sailor|blazer|coat|hoodie, outfitColor, accent, skin, accessory: clip|glasses|ribbon|none
function charaSVG(o = {}) {
  const hc = o.hairColor || '#2b2440', oc = o.outfitColor || '#33406b', ac = o.accent || '#c0394b', sk = o.skin || '#f8e1d4';
  const hair = o.hair || 'long', outfit = o.outfit || 'sailor', acc = o.accessory || 'clip';
  const back = {
    long: `<path d="M82 150 Q68 58 150 52 Q232 58 218 150 L238 340 Q150 362 62 340 Z" fill="${hc}"/>`,
    bob: `<path d="M80 150 Q68 58 150 52 Q232 58 220 150 L228 245 Q150 262 72 245 Z" fill="${hc}"/>`,
    short: `<path d="M86 160 Q74 62 150 56 Q226 62 214 160 L210 190 Q150 170 90 190 Z" fill="${hc}"/>`,
    pony: `<path d="M86 160 Q74 62 150 56 Q226 62 214 160 L210 200 Q150 180 90 200 Z" fill="${hc}"/><path d="M196 70 Q262 60 250 170 Q246 240 222 290 Q232 200 210 120 Z" fill="${hc}"/>`,
  }[hair];
  const body = {
    sailor: `<path d="M68 520 L84 300 Q96 262 150 255 Q204 262 216 300 L232 520 Z" fill="${oc}"/>
      <path d="M102 266 L150 322 L198 266 L218 300 L150 348 L82 300 Z" fill="#f4f1ea"/>
      <path d="M108 280 L150 328 L192 280" fill="none" stroke="${oc}" stroke-width="3"/>
      <path d="M134 320 L150 332 L166 320 L172 350 L150 338 L128 350 Z" fill="${ac}"/>`,
    blazer: `<path d="M68 520 L84 300 Q96 262 150 255 Q204 262 216 300 L232 520 Z" fill="${oc}"/>
      <path d="M126 258 L150 330 L174 258 Z" fill="#f4f1ea"/><path d="M144 290 L150 284 L156 290 L152 340 L150 346 L148 340 Z" fill="${ac}"/>
      <path d="M112 262 L150 360 L132 520" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/><path d="M188 262 L150 360 L168 520" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`,
    coat: `<path d="M64 520 L80 300 Q94 262 150 255 Q206 262 220 300 L236 520 Z" fill="${oc}"/>
      <path d="M118 256 Q150 290 182 256 L176 286 Q150 300 124 286 Z" fill="${ac}"/>
      <line x1="150" y1="300" x2="150" y2="520" stroke="rgba(0,0,0,.25)" stroke-width="3"/>
      ${[330, 380, 430].map(y => `<circle cx="164" cy="${y}" r="5" fill="rgba(0,0,0,.3)"/>`).join('')}`,
    hoodie: `<path d="M66 520 L82 300 Q96 262 150 255 Q204 262 218 300 L234 520 Z" fill="${oc}"/>
      <path d="M96 290 Q150 250 204 290 Q190 316 150 318 Q110 316 96 290 Z" fill="rgba(0,0,0,.18)"/>
      <line x1="138" y1="310" x2="134" y2="372" stroke="#f4f1ea" stroke-width="3"/><line x1="162" y1="310" x2="166" y2="372" stroke="#f4f1ea" stroke-width="3"/>
      <rect x="108" y="420" width="84" height="44" rx="10" fill="rgba(0,0,0,.15)"/>`,
  }[outfit];
  const bangs = hair === 'short'
    ? `<path d="M88 150 Q84 86 150 88 Q216 86 212 150 Q200 118 178 112 Q170 132 156 136 Q150 112 138 108 Q128 128 112 134 Q104 116 96 122 Z" fill="${hc}"/>`
    : `<path d="M86 152 Q82 88 150 90 Q218 88 214 152 Q206 122 186 114 Q180 140 165 146 Q160 116 150 110 Q140 132 124 142 Q121 118 112 114 Q95 124 86 152 Z" fill="${hc}"/>`;
  const sides = (hair === 'long' || hair === 'bob')
    ? `<path d="M88 140 Q78 ${hair === 'long' ? 205 : 190} 94 ${hair === 'long' ? 268 : 236} Q104 205 104 150Z" fill="${hc}"/><path d="M212 140 Q222 ${hair === 'long' ? 205 : 190} 206 ${hair === 'long' ? 268 : 236} Q196 205 196 150Z" fill="${hc}"/>` : '';
  const accs = {
    clip: `<path d="M192 104 l14 -6 l4 12 l-14 6z" fill="${ac}"/>`,
    ribbon: `<path d="M178 84 l22 -14 l2 24 z M206 70 l22 6 l-18 16 z" fill="${ac}"/><circle cx="203" cy="80" r="5" fill="${ac}"/>`,
    glasses: `<g fill="none" stroke="#3a3040" stroke-width="2.6"><circle cx="125" cy="183" r="17"/><circle cx="175" cy="183" r="17"/><path d="M142 182 Q150 177 158 182"/></g>`,
    none: '',
  }[acc] || '';
  return `<svg id="chara" viewBox="0 0 300 520" aria-label="${o.name || ''}">
    <defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1030" stop-opacity=".6"/><stop offset="1" stop-color="#1a1030" stop-opacity="0"/></linearGradient></defs>
    ${back}<rect x="135" y="222" width="30" height="40" fill="${o.neck || '#efcdbb'}"/>${body}
    <ellipse cx="150" cy="168" rx="62" ry="70" fill="${sk}"/><g id="face"></g>${bangs}${sides}${acc === 'glasses' ? '' : accs}
    <g id="faceTop">${acc === 'glasses' ? accs : ''}</g></svg>`;
}

/* ============ エンジン本体 ============ */
const SITE = 'https://yoshitetsusuzuki.github.io/nazonoakari/';
let G = null, scenes = {}, notes = [], panels = {};
const flags = {};
let pos = null, mode = 'idle', typing = null, fullText = '', hintsUsed = 0, startAt = 0, curInput = null, hintIdx = 0, wrongIdx = 0;
const LOG = [];
const SPEEDS = [['はやい', 14], ['ふつう', 34], ['ゆっくり', 55]];
let speedIdx = 1;
try { const v = localStorage.getItem('nazo-speed'); if (v !== null && +v >= 0 && +v < 3) speedIdx = +v; } catch (e) {}
const $ = id => document.getElementById(id);
let game, bg, chara, faceG, box, nameEl, textEl, nextEl, choicesEl, inputUI, answerEl, hintBtn, panel;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const br = s => esc(s).replace(/\n/g, '<br>');

function buildDOM() {
  const g = G;
  document.body.insertAdjacentHTML('afterbegin', `
<div id="game">
  ${g.bg.replace('<svg', '<svg id="bg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"')}
  ${g.chara ? (g.chara.svg || charaSVG(g.chara)) : ''}
  <div id="panel"></div>
  <div id="choices"></div>
  <form id="inputUI" autocomplete="off">
    <input id="answer" placeholder="答えを入力" aria-label="答え">
    <button class="btn primary small" type="submit">決定</button>
    <button class="btn small" type="button" id="hintBtn">ヒント</button>
    <button class="btn small" type="button" id="backBtn">↩ 戻る</button>
  </form>
  <div id="box" role="button" tabindex="0" aria-live="polite"><div id="name"></div><div id="text"></div><div id="next">▼</div></div>
  <div id="topbar"><button class="btn small" id="noteBtn" type="button">📖 手がかり</button><button class="btn small" id="logBtn" type="button">📜 ログ</button><button class="btn small" id="speedBtn" type="button">文字 ふつう</button><button class="btn small" id="soundBtn" type="button">♪ ON</button></div>
  <div id="flash"></div>
  <div class="overlay" id="titleScreen">
    <div class="sub">${esc(g.label || '謎解きノベル')}</div>
    <h1 class="title">${g.titleHTML || esc(g.title)}</h1>
    <div class="sub">${esc(g.minutes || '')}${g.minutes ? ' ／ ' : ''}選択肢と文字入力で進めます</div>
    <button class="btn primary" id="startBtn" type="button">はじめから</button>
    <button class="btn" id="contBtn" type="button" hidden>つづきから</button>
    <div class="sub" style="display:flex;gap:18px;flex-wrap:wrap;justify-content:center">
      <a href="${g.guideline || SITE + 'streaming.html'}" style="color:var(--ink-dim)">配信・実況について</a>
      <a href="${g.workPage || SITE}" style="color:var(--ink-dim)">作品ページへ</a></div>
    <div class="sub" style="font-size:12px">🔊 BGMが流れます</div>
  </div>
  <div class="overlay hide" id="noteScreen" style="justify-content:flex-start">
    <h2 class="title" style="font-size:22px;margin-top:12px">手がかり帳</h2>
    <div id="noteList" style="width:min(640px,100%);display:flex;flex-direction:column;gap:14px;text-align:left"></div>
    <button class="btn primary" id="noteClose" type="button">閉じる</button>
  </div>
  <div class="overlay hide" id="logScreen" style="justify-content:flex-start">
    <h2 class="title" style="font-size:22px;margin-top:12px">これまでの会話</h2>
    <div id="logList" style="width:min(680px,100%);text-align:left;font-size:15px;line-height:1.9"></div>
    <button class="btn primary" id="logClose" type="button">閉じる</button>
  </div>
  <div class="overlay hide" id="payScreen">
    <div class="sub">― ここから先は製品版 ―</div>
    <h2 class="title" style="font-size:clamp(22px,4.4vw,34px)" id="payTitle"></h2>
    <p class="sub" id="payText" style="max-width:32em;line-height:1.9"></p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
      <a class="btn primary" id="payBuy" style="text-decoration:none">製品版を購入する</a>
      <button class="btn" id="payRestore" type="button">購入済みの方</button>
    </div>
    <p class="sub" style="font-size:12px">ここまでの進み具合は保存されています。購入後、「つづきから」で続きを遊べます。</p>
    <button class="btn small" id="payBack" type="button">タイトルへ戻る</button>
  </div>
  <div class="overlay hide" id="clearScreen">
    <div class="sub">― CLEAR ―</div>
    <h2 class="title" style="font-size:clamp(22px,4.4vw,36px)">${esc(g.clearTitle || 'クリアおめでとうございます')}</h2>
    <dl class="stats"><dt>クリアタイム</dt><dd id="stTime"></dd><dt>ヒント使用</dt><dd id="stHint"></dd></dl>
    <canvas id="card" width="1200" height="630" style="width:min(420px,86vw);border-radius:10px;border:1px solid var(--line)"></canvas>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
      <button class="btn primary small" id="shareBtn" type="button">結果をXでシェア</button>
      <button class="btn small" id="saveImg" type="button">画像を保存</button>
    </div>
    <p class="sub" style="max-width:30em;line-height:1.8">物語の結末と謎の答えは、まだ遊んでいない人のために<br>伏せていただけるとうれしいです。</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
      <button class="btn" id="retryBtn" type="button">もう一度遊ぶ</button>
      <a class="btn" href="${SITE}#works" style="text-decoration:none">ほかの謎を探す</a>
    </div>
  </div>
</div>`);
  game = $('game'); bg = $('bg'); chara = $('chara'); faceG = $('face'); box = $('box'); nameEl = $('name'); textEl = $('text'); nextEl = $('next');
  choicesEl = $('choices'); inputUI = $('inputUI'); answerEl = $('answer'); hintBtn = $('hintBtn'); panel = $('panel');
  if (!chara) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); c.id = 'chara'; c.style.display = 'none'; game.appendChild(c); chara = c; }
}

const charName = () => (G && G.chara && G.chara.name) || '';
function setFace(f) { if (faceG) faceG.innerHTML = (FACES[f] || FACES.normal)(); }
function anim(a) { if (!a) return; chara.classList.remove('bounce', 'shake'); void chara.offsetWidth; chara.classList.add(a); }

function say(who, text, face, a) {
  if (LOG[LOG.length - 1]?.text !== text) { LOG.push({ who, text }); if (LOG.length > 150) LOG.shift(); }
  nameEl.textContent = who || '';
  textEl.className = who ? '' : 'narr';
  if (who && face) setFace(face);
  if (who) anim(a);
  fullText = text; textEl.textContent = ''; nextEl.classList.remove('on');
  clearInterval(typing);
  let i = 0;
  typing = setInterval(() => {
    i++; textEl.textContent = fullText.slice(0, i);
    if (who && i % 3 === 0) Audio.sfx('blip');
    if (i >= fullText.length) finishType();
  }, SPEEDS[speedIdx][1]);
}
function finishType() { clearInterval(typing); typing = null; textEl.textContent = fullText; if (mode === 'say') nextEl.classList.add('on'); }

function go(to) {
  const scene = typeof to === 'function' ? to(flags) : to;
  if (!scenes[scene]) { console.error('[Nazo] シーンが見つかりません:', scene); return; }
  pos = { scene, i: 0 }; step();
}
function step() {
  const node = scenes[pos.scene][pos.i++];
  if (!node) return;
  switch (node.t) {
    case 'say': mode = 'say'; say(node.who, node.text, node.face, node.anim); break;
    case 'fx': node.fn(flags); step(); break;
    case 'jump': go(node.to); break;
    case 'if': go(node.cond(flags) ? node.then : node.else); break;
    case 'choice': showChoices(node); break;
    case 'input': showInput(node); break;
    case 'paywall': paywall(node); break;
    case 'clear': mode = 'idle'; clearSave(); setTimeout(showClear, node.delay ?? 2200); break;
  }
}
function advance() { if (mode !== 'say') return; if (typing) { finishType(); return; } step(); }

function showChoices(node) {
  mode = 'choice';
  if (node.prompt) say(null, node.prompt);
  choicesEl.innerHTML = '';
  node.options.filter(o => !o.if || o.if(flags)).forEach(o => {
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = o.label; b.type = 'button';
    b.onclick = e => { e.stopPropagation(); Audio.sfx('select'); choicesEl.classList.remove('on'); go(o.to); };
    choicesEl.appendChild(b);
  });
  choicesEl.classList.add('on');
}

function showInput(node) {
  mode = 'input'; curInput = node; hintIdx = flags['h_' + node.id] || 0; wrongIdx = 0;
  say(null, node.prompt);
  answerEl.value = ''; answerEl.inputMode = node.inputmode || 'text';
  $('backBtn').style.display = node.noBack ? 'none' : '';
  updateHintBtn();
  inputUI.classList.add('on');
  setTimeout(() => answerEl.focus(), 50);
}
function updateHintBtn() { const left = curInput.hints.length - hintIdx; hintBtn.textContent = `ヒント（残り${left}）`; hintBtn.disabled = left <= 0; hintBtn.style.opacity = left > 0 ? 1 : .45; }
function speaker(node) { return node.who || charName() || null; }

/* ---- 有料章の扉 ---- */
async function paywall(node) {
  mode = 'idle'; save();
  const store = window.NazoStore;
  if (store && store.hasAccess && store.hasAccess(node.product)) {
    try {
      if (!scenes[node.next]) await store.loadChapter(node.product, node.chapter, G.id);
      if (scenes[node.next]) { go(node.next); return; }
    } catch (e) {
      console.error(e);
      if (e && e.status === 404) { say(null, 'ご購入ありがとうございます。この章は近日配信予定です。\n配信まで、いましばらくお待ちください。'); return; }
      if (e && e.message) { say(null, e.message); return; }
    }
    say(null, '製品版のデータを読み込めませんでした。通信環境を確認して、もう一度お試しください。');
    return;
  }
  $('payTitle').innerHTML = esc(node.title || G.title);
  $('payText').innerHTML = br(node.text || 'この続きは製品版で遊べます。');
  const buy = $('payBuy'); buy.href = node.buyUrl || G.workPage || SITE;
  $('payRestore').onclick = () => { location.href = (node.restoreUrl || SITE + 'purchase/restore.html') + '?return=' + encodeURIComponent(location.href); };
  $('payBack').onclick = () => { $('payScreen').classList.add('hide'); $('titleScreen').classList.remove('hide'); refreshContinue(); };
  $('payScreen').classList.remove('hide');
}

function panelHTML(kind) { const f = panels[kind]; return f ? f(api) : ''; }
function showPanel(kind) { panel.innerHTML = panelHTML(kind); panel.classList.add('on'); }
function hidePanel() { panel.classList.remove('on'); }
function flash() { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = .6; requestAnimationFrame(() => { f.style.transition = 'opacity .6s'; f.style.opacity = 0; }); }

function fmtTime(ms) { const s = Math.round(ms / 1000); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? `${h}時間` : '') + `${m}分${String(s % 60).padStart(2, '0')}秒`; }
function defaultCard(x, time) {
  const W = 1200, H = 630;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, G.cardTop || '#2b1d2e'); g.addColorStop(1, G.cardBottom || '#120c16');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#e8c88f'; x.font = '600 30px "Shippori Mincho", serif'; x.fillText('― CLEAR ―', 80, 120);
  x.fillStyle = '#f4e6cc'; x.font = '700 58px "Shippori Mincho", serif';
  (G.cardTitle || [G.title]).forEach((l, i) => x.fillText(l, 80, 215 + i * 75));
  x.fillStyle = '#c9bba6'; x.font = '500 30px "Zen Maru Gothic", sans-serif';
  x.fillText('クリアタイム', 80, 420); x.fillText('ヒント使用', 80, 480);
  x.fillStyle = '#e8c88f'; x.font = '700 40px "Zen Maru Gothic", sans-serif';
  x.fillText(time, 290, 422); x.fillText(hintsUsed + '回', 290, 482);
  x.fillStyle = '#8f8396'; x.font = '500 24px "Zen Maru Gothic", sans-serif'; x.fillText(`ナゾノ灯　#${G.hashtag || '謎解き'}`, 80, 580);
}
function showClear() {
  const t = fmtTime(Date.now() - startAt);
  $('stTime').textContent = t; $('stHint').textContent = `${hintsUsed}回`;
  $('clearScreen').classList.remove('hide');
  const x = $('card').getContext('2d');
  defaultCard(x, t); if (G.drawCard) G.drawCard(x, t, hintsUsed, api);
  $('saveImg').onclick = () => { const a = document.createElement('a'); a.download = `${G.id}-clear.png`; a.href = $('card').toDataURL('image/png'); a.click(); };
  $('shareBtn').onclick = () => {
    const txt = `謎解き『${G.title}』をクリア。\n⏱ ${t} ／ ヒント${hintsUsed}回\n#${G.hashtag || '謎解き'} #ナゾノ灯\n${G.shareUrl || G.workPage || SITE}`;
    window.open('https://x.com/intent/post?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  };
  try { const k = 'nazo-cleared'; const s = JSON.parse(localStorage.getItem(k) || '{}'); s[G.id] = Date.now(); localStorage.setItem(k, JSON.stringify(s)); } catch (e) {}
}

const saveKey = () => `nazo-${G.id}-v${G.saveVersion || 1}`;
function save() { try { localStorage.setItem(saveKey(), JSON.stringify({ flags, hintsUsed, elapsed: Date.now() - startAt, scene: G.hub })); } catch (e) {} }
function clearSave() { try { localStorage.removeItem(saveKey()); } catch (e) {} }
function loadSave() { try { return JSON.parse(localStorage.getItem(saveKey())); } catch (e) { return null; } }
function refreshContinue() { $('contBtn').hidden = !loadSave(); }

function openNotes() {
  const list = notes.filter(n => !n.if || n.if(flags));
  $('noteList').innerHTML = list.length ? list.map(n =>
    `<div class="note"><h3>${esc(n.t)}</h3>${n.p ? `<p>${esc(n.p)}</p>` : ''}${n.pv ? `<div class="pv">${panelHTML(n.pv)}</div>` : ''}</div>`).join('')
    : '<div class="empty">まだ手がかりはありません。まわりを調べてみましょう。</div>';
  $('noteScreen').classList.remove('hide');
}

function reset() {
  Object.keys(flags).forEach(k => delete flags[k]);
  hintsUsed = 0; startAt = Date.now(); LOG.length = 0;
  chara.setAttribute('class', ''); game.classList.remove('memory');
  choicesEl.classList.remove('on'); inputUI.classList.remove('on'); hidePanel();
  ['clearScreen', 'payScreen', 'noteScreen', 'logScreen'].forEach(id => $(id).classList.add('hide'));
  setFace('normal');
  if (G.onReset) G.onReset(api);
}

function bindUI() {
  inputUI.addEventListener('submit', e => {
    e.preventDefault();
    const v = answerEl.value.trim(); if (!v || !curInput) return;
    if (curInput.check(v, flags)) {
      inputUI.classList.remove('on'); answerEl.blur();
      const ok = curInput.ok; curInput = null; go(ok); return;
    }
    const near = curInput.near && curInput.near(v, flags);
    if (near) { Audio.sfx('select'); say(speaker(curInput), near[1], near[0]); }
    else { Audio.sfx('wrong'); say(speaker(curInput), curInput.wrong[wrongIdx++ % curInput.wrong.length], 'worry', 'shake'); }
    answerEl.select();
  });
  $('backBtn').addEventListener('click', e => {
    e.stopPropagation(); if (!curInput) return;
    Audio.sfx('select'); inputUI.classList.remove('on'); answerEl.blur();
    const back = curInput.back || G.hub; curInput = null;
    Audio.play(G.hubBgm || 'mystery'); go(back);
  });
  hintBtn.addEventListener('click', e => {
    e.stopPropagation(); if (!curInput || hintIdx >= curInput.hints.length) return;
    Audio.sfx('select'); hintsUsed++;
    say(speaker(curInput), curInput.hints[hintIdx++], 'think'); flags['h_' + curInput.id] = hintIdx; save();
    updateHintBtn();
  });
  $('noteBtn').onclick = e => { e.stopPropagation(); Audio.sfx('select'); openNotes(); };
  $('noteClose').onclick = e => { e.stopPropagation(); $('noteScreen').classList.add('hide'); };
  $('logBtn').onclick = e => {
    e.stopPropagation(); Audio.sfx('select');
    $('logList').innerHTML = LOG.length ? LOG.map(l => `<p style="margin-bottom:12px">${l.who ? `<b style="color:var(--gold)">${esc(l.who)}</b><br>` : ''}${br(l.text)}</p>`).join('') : '<p class="sub">まだ会話はありません。</p>';
    $('logScreen').classList.remove('hide'); $('logScreen').scrollTop = $('logScreen').scrollHeight;
  };
  $('logClose').onclick = e => { e.stopPropagation(); $('logScreen').classList.add('hide'); };
  const updSpeed = () => $('speedBtn').textContent = '文字 ' + SPEEDS[speedIdx][0];
  $('speedBtn').onclick = e => { e.stopPropagation(); speedIdx = (speedIdx + 1) % 3; updSpeed(); try { localStorage.setItem('nazo-speed', speedIdx); } catch (err) {} };
  updSpeed();
  box.addEventListener('click', advance);
  game.addEventListener('click', e => { if (e.target.closest('#bg')) advance(); });
  document.addEventListener('keydown', e => {
    if (document.activeElement === answerEl) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
  });
  $('startBtn').onclick = () => { Audio.init(); $('titleScreen').classList.add('hide'); reset(); go(G.start || 'start'); };
  $('retryBtn').onclick = () => { $('clearScreen').classList.add('hide'); reset(); go(G.start || 'start'); };
  $('soundBtn').onclick = e => { e.stopPropagation(); Audio.init(); e.target.textContent = Audio.toggle() ? '♪ ON' : '♪ OFF'; };
  $('contBtn').onclick = () => {
    const d = loadSave(); if (!d) return;
    Audio.init(); $('titleScreen').classList.add('hide'); reset();
    Object.assign(flags, d.flags || {}); hintsUsed = d.hintsUsed || 0; startAt = Date.now() - (d.elapsed || 0);
    if (G.chara) chara.classList.add('show');
    if (G.onContinue) G.onContinue(api);
    Audio.play(G.hubBgm || 'mystery'); go(d.scene || G.hub);
  };
}

/* ---- シナリオを書くための道具 ---- */
const helpers = {
  N: text => ({ t: 'say', text }),
  S: (face, text, anim) => ({ t: 'say', who: charName(), face, text, anim }),
  T: (who, text) => ({ t: 'say', who, text }),
  fx: fn => ({ t: 'fx', fn }),
  jump: to => ({ t: 'jump', to }),
  when: (cond, then, els) => ({ t: 'if', cond, then, else: els }),
  norm: s => s.normalize('NFKC').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s「」『』。、・!！?？ー〜~]/g, '').toLowerCase(),
  digits: s => s.normalize('NFKC').replace(/\D/g, ''),
};
const api = {
  ...helpers, flags, $, Audio, FACES,
  get game() { return game; }, get chara() { return chara; }, get bg() { return bg; },
  showPanel, hidePanel, flash, setFace, go, save,
  memory: on => game.classList.toggle('memory', !!on),
  showChara: on => chara.classList.toggle('show', on !== false),
  setHub: s => { G.hub = s; },
  hasScene: s => !!scenes[s],
};

function addContent(c) {
  if (c.scenes) Object.assign(scenes, typeof c.scenes === 'function' ? c.scenes(api) : c.scenes);
  if (c.notes) notes.push(...(typeof c.notes === 'function' ? c.notes(api) : c.notes));
  if (c.panels) Object.assign(panels, c.panels);
}

function boot(config) {
  G = config; G.hub = G.hub || 'hub';
  if (G.css) { const st = document.createElement('style'); st.textContent = G.css; document.head.appendChild(st); }
  document.title = document.title || G.title;
  buildDOM(); addContent(G); bindUI(); setFace('normal'); refreshContinue();
  if (G.setup) G.setup(api);
  window.Nazo.debug = { go, flags, scenes, get pos() { return pos; }, get mode() { return mode; }, advance, finishType, reset, showClear };
}

window.Nazo = { boot, extend: addContent, charaSVG, helpers, api, FACES, Audio };

})();
