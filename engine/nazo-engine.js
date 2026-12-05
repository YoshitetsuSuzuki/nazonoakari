/* ナゾノ灯 共通ゲームエンジン（謎解きノベル用） */
(() => {
if (window.top !== window.self && location.hostname === 'yoshitetsusuzuki.github.io') {
  // ナゾノ灯の公開サイト上でだけ、他サイトへの埋め込み（クリックジャッキング）を防ぐ。
  // 投稿サイト（itch.io など）は自分の iframe でゲームを動かすので、そこでは止めない
  if (!window.NAZO_ALLOW_EMBED) { document.documentElement.style.display = 'none'; try { top.location.replace(location.href); } catch (e) {} }
}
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
// 色の計算：指定色から影色・つや色を自動で作る（#rgb / #rrggbb。読めない色は灰色扱い）
const nzRGB = c => { let s = String(c || '').trim().replace('#', ''); if (s.length === 3) s = s.replace(/./g, ch => ch + ch); return /^[0-9a-f]{6}$/i.test(s) ? [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)) : [128, 128, 128]; };
const nzMix = (a, b, t) => { const A = nzRGB(a), B = nzRGB(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const nzDark = (c, t) => nzMix(c, '#1d1230', t), nzLight = (c, t) => nzMix(c, '#fff9f2', t);
// id の衝突よけ：内容から決まるハッシュ＋通し番号（同じページに立ち絵や肖像が何枚並んでもぶつからない）
let nzSeq = 0;
const nzUid = (s = '') => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 'nz' + h.toString(36) + '_' + (++nzSeq).toString(36); };
const f1 = n => +n.toFixed(1);
const LASH = '#1f1428', MOUTH = '#8b3542', MOUTH_LINE = '#6a2432', TONGUE = '#e8838a', LIP = '#a24d55';
// 色は立ち絵側の CSS 変数（--nzb 眉 / --nzs 肌の影 / --nzl 肌の線）と currentColor（瞳の色）を使う。単体で使っても既定色で描ける
const BROW = 'var(--nzb,#3a2840)', SKS = 'var(--nzs,#e2a9a4)';

// 目。x=125/175 中心 y=182。h=上まぶたの開き lo=下まぶた tilt=目尻の上がり(負で下がり目) iris=瞳の大きさ pupil=瞳孔
function nzEye(k, x, { h = 13.6, lo = 12.4, dx = 0, dy = 0, tilt = 0, iris = 1, pupil = 1, dull = false, wet = false, glint = true } = {}) {
  const y = 182 + dy, d = x < 150 ? -1 : 1;
  const P = (u, v) => `${f1(x + d * u)} ${f1(y + v)}`;
  const cub = (a, b, c, e, t) => { const m = 1 - t; return [0, 1].map(i => m * m * m * a[i] + 3 * m * m * t * b[i] + 3 * m * t * t * c[i] + t * t * t * e[i]); };
  const I = [-12.5, 1.5], O = [14, -1 - tilt], U1 = [-9.5, -h * 1.33], U2 = [8.5, -h * 1.33 - 1 - tilt], L1 = [10.5, lo * 1.12], L2 = [-7.5, lo * 1.15];
  const upper = `M${P(...I)} C${P(...U1)} ${P(...U2)} ${P(...O)}`;
  const open = `${upper} C${P(...L1)} ${P(...L2)} ${P(...I)}Z`;
  const seg = (a, b, c, e, t0, t1, dv = 0) => { let s = ''; for (let i = 0; i <= 8; i++) { const p = cub(a, b, c, e, t0 + (t1 - t0) * i / 8); s += (i ? 'L' : 'M') + P(p[0], p[1] + dv); } return s; };
  const cx = f1(x + dx), cy = f1(y + 1.5), rx = 10 * iris, ry = 12.8 * iris, id = `${k}e${x}`;
  const irisFill = dull ? '#4a4356' : 'currentColor';
  return `<clipPath id="${id}"><path d="${open}"/></clipPath>
  <path d="${open}" fill="#fdfbff"/>
  <g clip-path="url(#${id})">
    <ellipse cx="${x}" cy="${f1(y - h * .75)}" rx="17" ry="${f1(h * .62)}" fill="#a897c4" opacity=".42"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${irisFill}"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${f1(rx)}" ry="${f1(ry)}" fill="url(#${k}i)"/>
    ${dull ? '' : `<ellipse cx="${cx}" cy="${f1(+cy + ry * .5)}" rx="${f1(rx * .62)}" ry="${f1(ry * .3)}" fill="#fff" opacity=".2"/>`}
    <ellipse cx="${cx}" cy="${f1(+cy + .6)}" rx="${f1(4.4 * iris * pupil)}" ry="${f1(6.2 * iris * pupil)}" fill="#120a1a" opacity="${dull ? .55 : .88}"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${f1(rx - .5)}" ry="${f1(ry - .5)}" fill="none" stroke="#120a1a" stroke-width="1.3" opacity="${dull ? .35 : .6}"/>
    ${dull || !glint ? '' : `<ellipse cx="${f1(+cx - 3.8 * iris)}" cy="${f1(+cy - 5.4 * iris)}" rx="${f1(3.4 * iris)}" ry="${f1(4 * iris)}" fill="#fff"/>
    <circle cx="${f1(+cx + 4.3 * iris)}" cy="${f1(+cy + 5 * iris)}" r="${f1(1.7 * iris)}" fill="#fff" opacity=".92"/>
    <circle cx="${f1(+cx + 3.6 * iris)}" cy="${f1(+cy - 6.4 * iris)}" r="1" fill="#fff" opacity=".8"/>`}
    ${wet ? `<path d="${seg(O, L1, L2, I, .15, .85, -2.2)}" stroke="#fff" stroke-width="2" fill="none" opacity=".75" stroke-linecap="round"/>
    <circle cx="${f1(+cx - 4)}" cy="${f1(+cy + 4)}" r="1.6" fill="#fff" opacity=".85"/>` : ''}
    <path d="${upper}" stroke="#2a1838" stroke-width="7" fill="none" opacity=".2"/>
  </g>
  <path d="${seg(I, U1, U2, O, .3, .8, -3.2)}" stroke="${LASH}" stroke-width=".9" fill="none" opacity=".18" stroke-linecap="round"/>
  <path d="${upper}" stroke="${LASH}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="${seg(I, U1, U2, O, .42, 1)}" stroke="${LASH}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${P(O[0] - 1, O[1])} L${P(O[0] + 3.6, O[1] - 2.8)}" stroke="${LASH}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="${seg(O, L1, L2, I, 0, .55)}" stroke="${LASH}" stroke-width="1.3" fill="none" opacity=".6" stroke-linecap="round"/>`;
}
// 閉じた目。smile=∩（にっこり） それ以外=∪（伏し目）
function nzClosed(x, { smile = true, dy = 0, tear = false } = {}) {
  const y = 182 + dy, d = x < 150 ? -1 : 1, P = (u, v) => `${f1(x + d * u)} ${f1(y + v)}`;
  const arc = smile ? `M${P(-11.5, 4)} Q${P(0, -11)} ${P(13, 3.5)}` : `M${P(-11.5, -1)} Q${P(0, 8)} ${P(13, -2)}`;
  return `<path d="${arc}" stroke="${LASH}" stroke-width="3.3" fill="none" stroke-linecap="round"/>
    <path d="M${P(12, smile ? 2.5 : -1.5)} L${P(17, smile ? 0 : -4.5)}" stroke="${LASH}" stroke-width="2" stroke-linecap="round"/>
    ${smile ? `<path d="M${P(-6, 9)} Q${P(1, 11)} ${P(8, 8.5)}" stroke="${LASH}" stroke-width="1" fill="none" opacity=".3" stroke-linecap="round"/>` : ''}
    ${tear ? `<path d="M${P(13.5, 6)} q${f1(d * 4)} 5 ${f1(d * 1)} 9 q${f1(d * -4)} -2 ${f1(d * -1)} -9z" fill="#cdeeff" stroke="#7ab6e2" stroke-width=".8"/>
      <circle cx="${f1(x + d * 15)}" cy="${f1(y + 11)}" r="1" fill="#fff"/>` : ''}`;
}
// 眉。左眉は外(112,lo)→内(136,li)、右眉は内(164,ri)→外(188,ro)。arch=山の高さ
function nzBrow(ox, oy, ix, iy, arch = 2.6) {
  const vx = ix - ox, vy = iy - oy, L = Math.hypot(vx, vy) || 1;
  let nx = vy / L, ny = -vx / L; if (ny > 0) { nx = -nx; ny = -ny; }
  const mx = (ox + ix) / 2 + nx * arch, my = (oy + iy) / 2 + ny * arch, p = (a, b, s) => `${f1(a + nx * s)} ${f1(b + ny * s)}`;
  return `<path d="M${f1(ox)} ${f1(oy)} Q${p(mx, my, 1.5)} ${p(ix, iy, 2.1)} L${p(ix, iy, -2)} Q${p(mx, my, -1.4)} ${f1(ox)} ${f1(oy)}Z" style="fill:${BROW};stroke:${BROW}" stroke-width=".8" stroke-linejoin="round"/>`;
}
const brows = (lo, li, ri = li, ro = lo, arch) => nzBrow(112, lo, 136, li, arch) + nzBrow(188, ro, 164, ri, arch);
const nose = () => `<path d="M151.5 196.5 Q153 200.5 149.6 202.4" style="stroke:${SKS}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="148.2" cy="198" r="1" fill="#fff" opacity=".55"/>`;
const blush = (k, o = .45, lines = false) => [116, 184].map(x => `<ellipse cx="${x}" cy="205" rx="16" ry="8.5" fill="url(#${k}b)" opacity="${o}"/>`
  + (lines ? `<path d="M${x - 8} 208 l3.5 -5.5 M${x - 2} 208 l3.5 -5.5 M${x + 4} 208 l3.5 -5.5" stroke="#e56d7c" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>` : '')).join('');
const line = (dd, w = 2) => `<path d="${dd}" stroke="${LIP}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const sweat = (x, y, s = 1) => `<path d="M${x} ${y} q${4 * s} ${7 * s} ${2.5 * s} ${11 * s} q${-3 * s} ${3.5 * s} ${-6 * s} 0 q${-1.5 * s} ${-4 * s} ${3.5 * s} ${-11 * s}z" fill="#d6f1ff" stroke="#6fb0dc" stroke-width="1"/><ellipse cx="${f1(x + .3 * s)}" cy="${f1(y + 7 * s)}" rx="${f1(1 * s)}" ry="${f1(2 * s)}" fill="#fff"/>`;
const tearStreak = (x, y) => `<path d="M${x - 2} ${y} Q${x - 3} ${y + 12} ${x + 1} ${y + 22} Q${x + 3} ${y + 12} ${x + 2} ${y}Z" fill="#bfe6ff" opacity=".75"/>
  <path d="M${x + 1} ${y + 18} q4.5 6.5 0 11 q-4.5 -4.5 0 -11z" fill="#cdeeff" stroke="#6fb0dc" stroke-width=".9"/><circle cx="${x}" cy="${y + 25}" r="1" fill="#fff"/>`;
// 表情ごとの id（瞳のグラデーション・頬・目の形の切り抜き）は呼ぶたびに新しくするので、何度呼んでも衝突しない
const faceDefs = k => `<defs><linearGradient id="${k}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05020a" stop-opacity=".62"/><stop offset=".42" stop-color="#05020a" stop-opacity=".05"/><stop offset=".78" stop-color="#ffffff" stop-opacity=".12"/><stop offset="1" stop-color="#ffffff" stop-opacity=".38"/></linearGradient>
  <radialGradient id="${k}b"><stop offset="0" stop-color="#ff7d8e" stop-opacity=".9"/><stop offset="1" stop-color="#ff7d8e" stop-opacity="0"/></radialGradient>
  <clipPath id="${k}f"><ellipse rx="58" ry="62" cx="150" cy="168"/><path d="M90 150 Q88 188 102 210 Q122 236 150 241 Q178 236 198 210 Q212 188 210 150Z"/></clipPath></defs>`;
const nzFace = fn => () => { const k = nzUid('face'); return faceDefs(k) + fn(k); };
const FACES = {
  // ふつう：やわらかく目を開け、口元に小さな笑み
  normal: nzFace(k => brows(150, 149) + nzEye(k, 125) + nzEye(k, 175) + nose() + blush(k, .32)
    + line('M143 214.5 Q150 218.5 157 214.5', 2.1) + `<path d="M147.5 219.6 Q150 220.4 152.5 219.6" stroke="#e7a3a0" stroke-width="1.2" fill="none" stroke-linecap="round"/>`),
  // 笑顔：にっこり閉じた目＋開いた口＋頬の照れ線
  smile: nzFace(k => brows(147, 146, 146, 147, 3.4) + nzClosed(125) + nzClosed(175) + nose() + blush(k, .75, true)
    + `<path d="M136.5 209.5 Q150 212 163.5 209.5 Q161 226.5 150 227.5 Q139 226.5 136.5 209.5Z" fill="${MOUTH}" stroke="${MOUTH_LINE}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M139 210.6 Q150 212.8 161 210.6 L160.4 213.4 Q150 215.6 139.6 213.4Z" fill="#fff" opacity=".92"/>
      <path d="M141.5 221.5 Q150 216.5 158.5 221.5 Q156 226.8 150 227.2 Q144 226.8 141.5 221.5Z" fill="${TONGUE}"/>`),
  // 驚き：眉が大きく上がり、白目が見えるほど目を見開く（瞳は小さく）。口は小さな「お」
  surprise: nzFace(k => brows(141, 139, 139, 141, 3.6) + nzEye(k, 125, { h: 15.5, lo: 13.5, iris: .84, pupil: .7 }) + nzEye(k, 175, { h: 15.5, lo: 13.5, iris: .84, pupil: .7 }) + nose() + blush(k, .3)
    + `<ellipse cx="150" cy="217.5" rx="5.6" ry="7.2" fill="${MOUTH}" stroke="${MOUTH_LINE}" stroke-width="1.2"/><ellipse cx="150" cy="221.6" rx="3.4" ry="2.4" fill="${TONGUE}"/>`),
  // 困り：眉尻が下がり眉頭が上がる。下がり目、波打つ口、こめかみに汗
  worry: nzFace(k => brows(156, 144, 144, 156, 1.2) + nzEye(k, 125, { h: 12, lo: 12, tilt: -1.8, pupil: .85 }) + nzEye(k, 175, { h: 12, lo: 12, tilt: -1.8, pupil: .85 }) + nose() + blush(k, .3)
    + line('M141 217.5 Q144.5 213.5 148.5 216 Q152.5 218.8 159 214.8', 2) + sweat(190, 190, 1)),
  // 考える：片眉を上げ、視線を斜め上へ。口をきゅっと横に寄せる
  think: nzFace(k => nzBrow(112, 153, 136, 152, 1.4) + nzBrow(188, 145, 164, 147, 3.2) + nzEye(k, 125, { h: 11, lo: 12, dx: 3.5, dy: 0 }) + nzEye(k, 175, { h: 12.5, lo: 12, dx: 3.5 }) + nose() + blush(k, .25)
    + line('M143 216.5 Q150 215.5 156 212.8', 2) + `<path d="M156 212.8 q2.6 .2 3.2 2.6" stroke="${LIP}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
  // 悲しみ：まぶたが重く下がり、瞳がうるむ。片目から涙が伝い、口はへの字
  sad: nzFace(k => brows(158, 145, 145, 158, .8) + nzEye(k, 125, { h: 8.5, lo: 11, tilt: -2.6, dy: 1.5, wet: true, pupil: .9 }) + nzEye(k, 175, { h: 8.5, lo: 11, tilt: -2.6, dy: 1.5, wet: true, pupil: .9 }) + nose() + blush(k, .38)
    + tearStreak(181, 195) + line('M141.5 219.5 Q150 212.5 158.5 219.5', 2.2)),
  // 不穏：光のない半眼、平らな眉、顔の上半分に影と縦線。口元だけが薄く笑う
  eerie: nzFace(k => brows(151, 151, 151, 151, .6) + nzEye(k, 125, { h: 9.5, lo: 12, dull: true, iris: 1.05, pupil: .45 }) + nzEye(k, 175, { h: 9.5, lo: 12, dull: true, iris: 1.05, pupil: .45 }) + nose()
    + line('M136 211.5 Q150 220 164 211.5', 1.8) + `<path d="M136 211.5 q-2.6 -.6 -3.4 -3" stroke="${LIP}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    + `<g clip-path="url(#${k}f)"><rect x="84" y="96" width="132" height="112" fill="url(#shade)"/>
      <path d="${[106, 114, 122, 130, 170, 178, 186, 194].map((x, i) => `M${x} ${112 + (i % 2) * 6} L${x} ${146 + (i % 3) * 5}`).join(' ')}" stroke="#1a1030" stroke-width="1.4" opacity=".45"/></g>`),
  // 涙の笑顔：困り眉のまま目を細めて笑う。目尻に涙、赤らんだ頬
  tearsmile: nzFace(k => brows(155, 145, 145, 155, 1.4) + nzClosed(125, { tear: true }) + nzClosed(175, { tear: true }) + nose() + blush(k, .65, true)
    + tearStreak(187, 193)
    + `<path d="M139.5 211 Q150 213.5 160.5 211 Q157.5 221.5 150 222.2 Q142.5 221.5 139.5 211Z" fill="${MOUTH}" stroke="${MOUTH_LINE}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M143.5 218.4 Q150 215.6 156.5 218.4 Q154 221.8 150 222 Q146 221.8 143.5 218.4Z" fill="${TONGUE}"/>`),
};


/* ============ キャラクター立ち絵（パーツの組み合わせで作る） ============ */
// opts: hair: long|bob|short|pony, hairColor, outfit: sailor|blazer|coat|hoodie, outfitColor, accent, skin, accessory: clip|glasses|ribbon|none
// 追加（任意）: eyeColor 瞳の色, neck 首の色, glassesColor 眼鏡の縁の色。影・つや・縁取りは各指定色から自動計算
// 作品側の互換点: id="chara" / viewBox 0 0 300 520 / <g id="face"></g> / <g id="faceTop"> / <linearGradient id="shade">
//   顔の肌は '<ellipse cx="150" cy="168"' で始まる（shuden はこの直前に服を差し込む）。服は肩幅 x84–216・首元 y≥257 の内側に収める
function charaSVG(o = {}) {
  const hc = o.hairColor || '#2b2440', oc = o.outfitColor || '#33406b', ac = o.accent || '#c0394b', sk = o.skin || '#f8e1d4';
  const hair = o.hair || 'long', outfit = o.outfit || 'sailor', acc = o.accessory || 'clip';
  const u = nzUid([hc, oc, ac, sk, hair, outfit, acc].join('|')), R = n => `url(#${u}${n})`;
  const H = { lt: nzLight(hc, .2), sh: nzDark(hc, .3), dk: nzDark(hc, .52), line: nzDark(hc, .6), shine: nzLight(hc, .62) };
  const C = { lt: nzLight(oc, .16), sh: nzDark(oc, .26), dk: nzDark(oc, .45), line: nzDark(oc, .62) };
  const A = { lt: nzLight(ac, .38), sh: nzDark(ac, .3), line: nzDark(ac, .58) };
  const S = { sh: nzMix(sk, '#d0707e', .26), sh2: nzMix(sk, '#b25a6c', .4), line: nzMix(sk, '#87394d', .55) };
  const neck = o.neck || nzMix(sk, '#d0707e', .12), eye = o.eyeColor || nzMix(nzDark(hc, .1), '#5b3b8c', .5), brow = nzDark(hc, .38);
  const WHITE = '#f7f4ee', WSH = '#d9d3cf';
  const HS = `stroke="${H.line}" stroke-width="1.6" stroke-linejoin="round"`;
  const strands = (arr, c = H.sh, w = 1.2, op = .55) => `<path d="${arr.join(' ')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${op}"/>`;

  /* ---- 後ろ髪 ---- */
  const backD = {
    long: 'M84 150 Q68 58 150 52 Q232 58 216 150 Q220 246 238 318 Q243 334 236 348 L227 334 L222 352 L211 336 Q150 350 89 336 L78 352 L73 334 L64 348 Q57 334 62 318 Q80 246 84 150Z',
    bob: 'M82 150 Q68 58 150 52 Q232 58 218 150 Q221 202 229 238 L219 233 L221 252 L207 240 L203 256 L192 244 Q150 252 108 244 L97 256 L93 240 L79 252 L81 233 L71 238 Q79 202 82 150Z',
    short: 'M86 160 Q74 62 150 56 Q226 62 214 160 L213 198 L205 188 L200 197 Q150 176 100 197 L95 188 L87 198Z',
    pony: 'M86 160 Q74 62 150 56 Q226 62 214 160 L211 202 L203 192 Q150 178 97 192 L89 202Z',
  }[hair] || '';
  const tail = hair === 'pony' ? `<path d="M194 72 Q262 56 252 168 Q248 238 226 298 L224 272 L214 288 L216 258 Q226 198 208 122Z" fill="${R('h')}" ${HS}/>
    ${strands(['M206 80 Q246 92 238 180 Q234 236 224 280', 'M214 92 Q236 130 228 210', 'M222 80 Q252 110 244 196'], H.dk, 1.2, .5)}
    <path d="M232 88 Q246 104 246 136" stroke="${H.shine}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>` : '';
  const back = `<path d="${backD}" fill="${R('hb')}" ${HS}/>
    <g clip-path="${R('bk')}"><ellipse cx="150" cy="232" rx="66" ry="46" fill="${H.dk}" opacity=".55"/>
    ${hair === 'long' ? strands(['M72 220 Q70 280 70 336', 'M80 250 Q82 300 80 344', 'M228 220 Q230 280 230 336', 'M220 250 Q218 300 220 344'], H.dk, 1.3, .6) : ''}</g>${tail}`;

  /* ---- 首と影 ---- */
  const neckSVG = `<path d="M136 210 L164 210 L165.5 262 Q150 268 134.5 262Z" fill="${neck}"/>
    <path d="M134 222 Q150 252 166 222 L166 246 Q150 258 134 246Z" fill="${S.sh2}" opacity=".7"/>
    <path d="M136 228 L135 262 M164 228 L165.5 262" stroke="${S.line}" stroke-width="1.2" opacity=".45"/>`;

  /* ---- 服 ---- */
  const SIL = outfit === 'coat'
    ? 'M66 520 L82 304 Q88 272 124 263 Q138 259 150 259 Q162 259 176 263 Q212 272 218 304 L234 520Z'
    : 'M70 520 L84 304 Q90 272 124 263 Q138 259 150 259 Q162 259 176 263 Q210 272 216 304 L230 520Z';
  // 腕と胴の境目（脇から下へ）。右腕は影側、左腕は光側
  const arms = `<path d="M202 312 Q194 400 198 520 L240 520 L222 300Z" fill="${C.dk}" opacity=".34"/>
    <path d="M98 312 Q106 400 102 520 L60 520 L78 300Z" fill="#fff" opacity=".07"/>
    <path d="M98 312 Q106 400 102 520 L112 520 Q116 400 104 314Z M202 312 Q194 400 198 520 L188 520 Q184 400 196 314Z" fill="${C.dk}" opacity=".28"/>
    ${strands(['M96 300 Q106 400 102 520', 'M204 300 Q194 400 198 520'], C.line, 2, .75)}
    ${strands(['M80 430 q7 5 13 2', 'M82 446 q6 3 11 1', 'M220 432 q-7 5 -13 2', 'M218 448 q-6 3 -11 1', 'M118 478 q8 -16 6 -36', 'M184 482 q-6 -14 -4 -34'], C.dk, 1.4, .5)}`;
  const tieStripes = (x0, x1, y0, y1) => { let s = ''; for (let y = y0; y < y1; y += 11) s += `M${x0} ${y + 6} L${x1} ${y - 4} `; return s; };
  const detail = {
    sailor: `<path d="M98 268 L150 326 L202 268 L218 302 L150 352 L82 302Z" fill="${C.dk}" opacity=".35" transform="translate(0 5)"/>
      <path d="M98 266 L150 324 L202 266 L218 300 L150 350 L82 300Z" fill="${WHITE}" stroke="${WSH}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M176 296 L202 266 L218 300 L150 350Z" fill="${WSH}" opacity=".55"/>
      <path d="M210 293 L150 339 L90 293 M206 286 L150 331 L94 286" stroke="${oc}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
      <path d="M144 324 C128 314 116 322 120 334 C124 344 138 338 145 330Z M156 324 C172 314 184 322 180 334 C176 344 162 338 155 330Z" fill="${ac}" stroke="${A.line}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M145 333 L133 376 L141 371 L145 380 L152 335Z M155 333 L167 376 L159 371 L155 380 L148 335Z" fill="${ac}" stroke="${A.line}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M159 336 L165 372 L159 371 L155 380 L150 336Z M156 326 C170 318 180 324 178 332 C170 334 162 332 156 330Z" fill="${A.sh}" opacity=".55"/>
      <path d="M142 322 L158 322 L156 335 L144 335Z" fill="${ac}" stroke="${A.line}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M126 322 Q130 318 138 322 M145 324 L147 332" stroke="${A.lt}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>`,
    blazer: `<path d="M126 259 L150 342 L174 259 Q150 266 126 259Z" fill="${WHITE}"/>
      <path d="M150 300 L174 259 L168 262 L150 324Z" fill="${WSH}" opacity=".7"/>
      <path d="M126 259 L139 286 L150 270 Q137 266 126 259Z M174 259 L161 286 L150 270 Q163 266 174 259Z" fill="#fff" stroke="${WSH}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M144.5 271 L155.5 271 L153.8 284 L146.2 284Z" fill="${ac}" stroke="${A.line}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M146.2 284 L153.8 284 L160 342 L150 354 L140 342Z" fill="${ac}" stroke="${A.line}" stroke-width="1.1" stroke-linejoin="round"/>
      <g clip-path="${R('tie')}"><path d="${tieStripes(136, 164, 288, 356)}" stroke="${A.lt}" stroke-width="2.4" opacity=".55"/><path d="M150 284 L154 284 L161 342 L150 354Z" fill="${A.sh}" opacity=".45"/></g>
      <path d="M127 260 L150 342 L150 370 L114 320 L107 305 L120 300 L105 293 L113 266Z" fill="${C.lt}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M173 260 L150 342 L150 370 L186 320 L193 305 L180 300 L195 293 L187 266Z" fill="${oc}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M180 300 L195 293 L193 305 L186 320 L176 318Z" fill="${C.dk}" opacity=".35"/>
      <path d="M150 370 L141 520" stroke="${C.line}" stroke-width="1.8"/><path d="M150 370 L141 520 L152 520Z" fill="${C.dk}" opacity=".25"/>
      ${[402, 452].map((y, i) => `<circle cx="${147 - i * 3}" cy="${y}" r="3.8" fill="${C.dk}" stroke="${C.line}" stroke-width="1"/><circle cx="${146 - i * 3}" cy="${y - 1.2}" r="1.1" fill="#fff" opacity=".5"/>`).join('')}
      <path d="M96 452 L128 455 L128 463 L96 460Z M204 452 L172 455 L172 463 L204 460Z" fill="${C.sh}" stroke="${C.line}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M176 334 L202 331" stroke="${C.line}" stroke-width="1.4" stroke-linecap="round"/>`,
    coat: `<path d="M150 292 L150 520" stroke="${C.line}" stroke-width="2"/><path d="M150 292 L172 300 L172 520 L150 520Z" fill="${C.dk}" opacity=".16"/>
      ${[330, 382, 434].map(y => [136, 164].map(x => `<circle cx="${x}" cy="${y}" r="4.4" fill="${C.dk}" stroke="${C.line}" stroke-width="1"/><circle cx="${x - 1.2}" cy="${y - 1.4}" r="1.3" fill="#fff" opacity=".45"/>`).join('')).join('')}
      <path d="M96 440 L112 472 M204 440 L188 472" stroke="${C.line}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M118 262 L96 302 L118 314 L134 282Z" fill="${C.lt}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M182 262 L204 302 L182 314 L166 282Z" fill="${oc}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>`,
    hoodie: `<path d="M96 302 Q94 272 126 261 Q132 280 142 292 Q118 296 96 302Z" fill="${C.lt}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M204 302 Q206 272 174 261 Q168 280 158 292 Q182 296 204 302Z" fill="${oc}" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M126 261 Q150 284 174 261" stroke="${C.sh}" stroke-width="5" fill="none"/><path d="M126 261 Q150 284 174 261" stroke="${C.line}" stroke-width="1.2" fill="none"/>
      <circle cx="141" cy="287" r="2.2" fill="${C.dk}"/><circle cx="159" cy="287" r="2.2" fill="${C.dk}"/>
      <path d="M141 288 Q139 322 136 362 M159 288 Q162 322 164 362" stroke="#f1ede6" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M134.5 360 l3 0 l-.5 12 l-3 0Z M162.5 360 l3 0 l.5 12 l-3 0Z" fill="${ac}" stroke="${A.line}" stroke-width=".8"/>
      <path d="M108 424 Q150 418 192 424 L206 476 L94 476Z" fill="${C.sh}" opacity=".45" stroke="${C.line}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M108 424 L94 476 M192 424 L206 476" stroke="${C.dk}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M112 429 Q150 423 188 429" stroke="${C.dk}" stroke-width="1" stroke-dasharray="3 3" fill="none" opacity=".6"/>`,
  }[outfit] || '';
  const scarf = outfit === 'coat' ? `<path d="M113 258 Q150 247 187 258 Q193 271 185 284 Q150 298 115 284 Q107 271 113 258Z" fill="${ac}" stroke="${A.line}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M118 270 Q150 284 182 270 M116 262 Q150 274 184 262" stroke="${A.sh}" stroke-width="1.8" fill="none" opacity=".7"/>
    <path d="M158 284 L181 287 L185 356 L178 352 L174 360 L168 353 L162 360Z" fill="${ac}" stroke="${A.line}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M166 292 L168 350 M174 291 L177 350" stroke="${A.sh}" stroke-width="1.6" opacity=".6"/>
    <path d="M122 263 Q140 258 156 262" stroke="${A.lt}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>` : '';
  const body = `<path d="${SIL}" fill="${R('c')}"/>
    <g clip-path="${R('bd')}">${arms}${detail}<ellipse cx="150" cy="262" rx="40" ry="13" fill="${C.dk}" opacity=".3"/>
    <path d="${SIL}" fill="none" stroke="${C.line}" stroke-width="4"/></g>${scarf}`;

  /* ---- 耳・顔 ---- */
  const ears = [[-1, 91], [1, 209]].map(([d, x]) => `<path d="M${x - d * 2} 168 Q${x + d * 10} 164 ${x + d * 9} 182 Q${x + d * 8} 198 ${x - d * 2} 200Z" fill="${sk}" stroke="${S.line}" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M${x + d * 1} 174 Q${x + d * 6} 174 ${x + d * 5} 184 Q${x + d * 4} 192 ${x + d * 1} 192" stroke="${S.sh2}" stroke-width="1.6" fill="none" opacity=".7"/>`).join('');
  const JAW = 'M90 150 Q88 188 102 210 Q122 236 150 241 Q178 236 198 210 Q212 188 210 150Z';

  /* ---- 前髪・横髪 ---- */
  // 前髪は「つむじ側の土台」＋重なり合う毛束（先が細い葉の形）で作る。sh=短髪は毛先を短く
  const sh = hair === 'short' ? -6 : 0;
  const clumps = [ // [毛先x, 毛先y, 根元x, 太さ, 曲がり]
    [89, 164 + sh, 106, 22, -7], [212, 164 + sh, 194, 22, 7],
    [105, 150 + sh, 118, 26, -5], [196, 150 + sh, 182, 26, 5],
    [125, 139 + sh, 130, 26, -3], [176, 138 + sh, 170, 26, 3],
    [158, 146 + sh, 155, 22, 2], [141, 149 + sh, 143, 24, -1],
  ];
  const rootY = rx => f1(62 + ((rx - 150) / 64) ** 2 * 34);
  const leafSides = ([tx, ty, rx, w, b]) => { const ry = rootY(rx), my = ry + (ty - ry) * .58, lx = rx - w / 2, rx2 = rx + w / 2;
    return `M${lx} ${ry} Q${f1(lx + (tx - lx) * .62 - w * .3 + b)} ${f1(my)} ${tx} ${ty} Q${f1(rx2 + (tx - rx2) * .62 + w * .3 + b)} ${f1(my)} ${rx2} ${ry}`; };
  const leaf = c => leafSides(c) + 'Z';
  const cap = `M86 ${150 + sh} Q74 60 150 54 Q226 60 214 ${150 + sh} Q150 ${116 + sh} 86 ${150 + sh}Z`;
  const bangParts = [cap, ...clumps.map(leaf)];
  const bd = cap; // 互換用（顔の影の基準）
  const bangLines = clumps.map(([tx, ty, rx, w, b]) => `M${rx} ${rootY(rx) + 10} Q${f1(rx + (tx - rx) * .6 + b * .8)} ${f1(80 + (ty - 80) * .55)} ${f1(tx + (rx - tx) * .08)} ${ty - 9}`);
  const bangLight = clumps.map(([tx, ty, rx, w, b]) => `M${f1(rx - w * .22 + (tx - rx) * .35 + b * .5)} ${f1(104 + (ty - 104) * .1)} Q${f1(rx - w * .16 + (tx - rx) * .66 + b * .6)} ${f1(ty - 22)} ${f1(tx - (tx - rx) * .12)} ${ty - 12}`);
  const shine = `<path d="M100 101 Q150 76 200 101" stroke="${H.shine}" stroke-width="4" fill="none" opacity=".26" stroke-linecap="round"/>
    <path d="${[106, 116, 127, 139, 150, 161, 173, 184, 194].map((x, i) => { const y = 100 - 18 * (1 - ((x - 150) / 50) ** 2) + 3; const l = 9 + (i % 3) * 3; return `M${x - 2} ${f1(y - 3)} Q${x} ${f1(y + l * .6)} ${x + .6} ${f1(y + l)} Q${x + 1.6} ${f1(y + l * .4)} ${x + 2} ${f1(y - 3)}Z`; }).join(' ')}" fill="${H.shine}" opacity=".42"/>
    <path d="M114 93 Q150 76 186 93" stroke="#fff" stroke-width="1.2" fill="none" opacity=".22" stroke-linecap="round"/>`;
  const bangs = `<path d="${cap}" fill="${R('h')}" ${HS}/>` + clumps.map(c => `<path d="${leaf(c)}" fill="${R('h')}"/><path d="${leafSides(c)}" fill="none" stroke="${R('hl')}" stroke-width="1.6" stroke-linejoin="round"/>`).join('')
    + `<g clip-path="${R('bc')}">${strands(bangLines, H.dk, 1.2, .45)}${strands(bangLight, H.lt, 1.6, .4)}${shine}</g>`;
  const sideD = {
    long: ['M90 136 Q77 200 90 264 L95 250 L101 268 Q107 210 105 146Z', 'M210 136 Q223 200 210 264 L205 250 L199 268 Q193 210 195 146Z'],
    bob: ['M89 136 Q79 190 92 236 L96 226 L102 240 Q106 196 104 146Z', 'M211 136 Q221 190 208 236 L204 226 L198 240 Q194 196 196 146Z'],
    pony: ['M89 140 Q83 186 95 222 L99 212 L103 224 Q105 186 103 148Z', 'M211 140 Q217 186 205 222 L201 212 L197 224 Q195 186 197 148Z'],
    short: ['M88 148 Q87 174 94 194 Q99 172 101 152Z', 'M212 148 Q213 174 206 194 Q201 172 199 152Z'],
  }[hair] || [];
  const sides = sideD.map(d => `<path d="${d}" fill="${R('h')}" ${HS}/>`).join('')
    + (hair === 'long' || hair === 'bob' ? strands(hair === 'long' ? ['M96 160 Q90 210 95 248', 'M204 160 Q210 210 205 248'] : ['M96 160 Q92 196 97 224', 'M204 160 Q208 196 203 224'], H.dk, 1.2, .5) : '');
  const ponyTie = hair === 'pony' ? `<path d="M196 66 Q206 62 214 70 L210 84 Q202 78 194 80Z" fill="${ac}" stroke="${A.line}" stroke-width="1.1" stroke-linejoin="round"/><path d="M199 69 Q205 67 210 71" stroke="${A.lt}" stroke-width="1.4" fill="none" opacity=".8"/>` : '';

  /* ---- アクセサリ ---- */
  const gc = o.glassesColor || '#3a3040';
  const accs = {
    clip: `<g transform="rotate(-24 200 106)"><rect x="187" y="101" width="27" height="9" rx="4.5" fill="${ac}" stroke="${A.line}" stroke-width="1.1"/><rect x="190" y="102.6" width="18" height="2.4" rx="1.2" fill="${A.lt}" opacity=".85"/>
      <path d="M186 115 L212 115" stroke="#cfcad6" stroke-width="2.2" stroke-linecap="round"/><path d="M186 115 L212 115" stroke="#6d6578" stroke-width=".8" stroke-linecap="round" opacity=".6"/></g>`,
    ribbon: `<path d="M203 80 C192 62 172 66 178 84 C182 94 196 90 203 80Z M203 80 C212 60 234 64 229 80 C226 92 210 90 203 80Z" fill="${ac}" stroke="${A.line}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M199 84 L191 106 L197 102 L199 109 L205 86Z M207 84 L219 104 L212 102 L212 109 L203 86Z" fill="${ac}" stroke="${A.line}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M203 80 C196 76 186 76 184 82 M203 80 C210 74 220 72 224 78" stroke="${A.sh}" stroke-width="1.6" fill="none" opacity=".7"/>
      <path d="M182 74 Q186 68 192 69 M214 68 Q220 66 224 70" stroke="${A.lt}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="203" cy="81" rx="5" ry="5.6" fill="${ac}" stroke="${A.line}" stroke-width="1.2"/><ellipse cx="201.5" cy="79" rx="1.6" ry="1.4" fill="${A.lt}" opacity=".8"/>`,
    glasses: `<g fill="none" stroke="${gc}" stroke-width="2.4" stroke-linejoin="round">
      <rect x="106.5" y="169" width="37" height="28" rx="11" fill="#dfe8ff" fill-opacity=".1"/><rect x="156.5" y="169" width="37" height="28" rx="11" fill="#dfe8ff" fill-opacity=".1"/>
      <path d="M143.5 181 Q150 176.5 156.5 181 M106.5 178 L90 175 M193.5 178 L210 175"/></g>
      <path d="M112 190 L122 172 M118 192 L124 181 M162 190 L172 172 M168 192 L174 181" stroke="#fff" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>`,
    none: '',
  }[acc] || '';

  return `<svg id="chara" viewBox="0 0 300 520" aria-label="${o.name || ''}">
    <defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1030" stop-opacity=".6"/><stop offset="1" stop-color="#1a1030" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}h" gradientUnits="userSpaceOnUse" x1="0" y1="54" x2="0" y2="300"><stop offset="0" stop-color="${H.lt}"/><stop offset=".22" stop-color="${hc}"/><stop offset=".7" stop-color="${H.sh}"/><stop offset="1" stop-color="${H.dk}"/></linearGradient>
      <linearGradient id="${u}hl" gradientUnits="userSpaceOnUse" x1="0" y1="78" x2="0" y2="122"><stop offset="0" stop-color="${H.line}" stop-opacity="0"/><stop offset="1" stop-color="${H.line}"/></linearGradient>
      <linearGradient id="${u}hb" gradientUnits="userSpaceOnUse" x1="0" y1="54" x2="0" y2="350"><stop offset="0" stop-color="${hc}"/><stop offset=".45" stop-color="${H.sh}"/><stop offset="1" stop-color="${H.dk}"/></linearGradient>
      <linearGradient id="${u}c" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="232" y2="0"><stop offset="0" stop-color="${C.lt}"/><stop offset=".5" stop-color="${oc}"/><stop offset="1" stop-color="${C.sh}"/></linearGradient>
      <clipPath id="${u}bk"><path d="${backD}"/></clipPath><clipPath id="${u}bd"><path d="${SIL}"/></clipPath><clipPath id="${u}bc">${bangParts.map(d => `<path d="${d}"/>`).join('')}</clipPath>
      <clipPath id="${u}fc"><ellipse rx="58" ry="62" cx="150" cy="168"/><path d="${JAW}"/></clipPath>
      <clipPath id="${u}tie"><path d="M146.2 284 L153.8 284 L160 342 L150 354 L140 342Z"/></clipPath></defs>
    <g style="color:${eye};--nzb:${brow};--nzs:${S.sh2};--nzl:${S.line}">${back}${neckSVG}${body}${ears}
    <ellipse cx="150" cy="168" rx="58" ry="62" fill="${sk}"/><path d="${JAW}" fill="${sk}"/>
    <g clip-path="${R('fc')}"><path d="M198 150 Q210 196 182 230 Q206 222 214 160Z" fill="${S.sh}" opacity=".5"/><g fill="${S.sh}" opacity=".75" transform="translate(-2 7)">${bangParts.map(d => `<path d="${d}"/>`).join('')}</g>
      <ellipse cx="128" cy="214" rx="20" ry="9" fill="#fff" opacity=".12"/></g>
    <path d="M91 172 Q93 196 104 212 Q124 237 150 241 Q176 237 196 212 Q207 196 209 172" fill="none" stroke="${S.line}" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
    <g id="face"></g>${bangs}${sides}${ponyTie}${acc === 'glasses' ? '' : accs}
    <g id="faceTop">${acc === 'glasses' ? accs : ''}</g></g></svg>`;
}

/* ============ エンジン本体 ============ */
const SITE = 'https://yoshitetsusuzuki.github.io/nazonoakari/';
let G = null, scenes = {}, notes = [], panels = {};
const flags = {};
let pos = null, mode = 'idle', typing = null, fullText = '', hintsUsed = 0, startAt = 0, curInput = null, hintIdx = 0, wrongIdx = 0;
const LOG = [];
const SPEEDS = [['はやい', 14], ['ふつう', 34], ['ゆっくり', 55]];
let speedIdx = 1;
try { const v = Number(localStorage.getItem('nazo-speed')); if (Number.isInteger(v) && v >= 0 && v < 3 && localStorage.getItem('nazo-speed') !== null) speedIdx = v; } catch (e) {}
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
  const first = choicesEl.querySelector('button'); if (first) setTimeout(() => first.focus({ preventScroll: true }), 30);
}

function showInput(node) {
  mode = 'input'; curInput = node; hintIdx = flags['h_' + node.id] || 0; wrongIdx = 0;
  say(null, node.prompt);
  answerEl.value = ''; answerEl.inputMode = node.inputmode || 'text';
  $('backBtn').style.display = node.noBack ? 'none' : '';
  updateHintBtn();
  inputUI.classList.add('on'); fitPanel();
  setTimeout(() => answerEl.focus(), 50);
}
function updateHintBtn() { const left = curInput.hints.length - hintIdx; hintBtn.textContent = `ヒント（残り${left}）`; hintBtn.disabled = left <= 0; hintBtn.style.opacity = left > 0 ? 1 : .45; }
function speaker(node) { return node.who || charName() || null; }

/* ---- 有料章の扉 ---- */
// 読み込めなかったときは案内を出し、次に進むとタイトル画面へ戻す（進み具合は保存済み）
function payFail(msg) {
  scenes.__toTitle = [{ t: 'fx', fn: () => { $('titleScreen').classList.remove('hide'); refreshContinue(); } }];
  pos = { scene: '__toTitle', i: 0 }; mode = 'say'; say(null, msg);
}
async function paywall(node) {
  mode = 'idle'; save();
  const store = window.NazoStore;
  if (store && store.hasAccess && store.hasAccess(node.product)) {
    try {
      if (!scenes[node.next]) await store.loadChapter(node.product, node.chapter, G.id);
      if (scenes[node.next]) { go(node.next); return; }
    } catch (e) {
      console.error(e);
      if (e && e.status === 404) return payFail('ご購入ありがとうございます。この章は近日配信予定です。\n配信まで、いましばらくお待ちください。');
      if (e && e.message) return payFail(e.message);
    }
    return payFail('製品版のデータを読み込めませんでした。\n通信環境を確認して、もう一度お試しください。');
  }
  $('payTitle').innerHTML = esc(node.title || G.title);
  $('payText').innerHTML = br(node.text || 'この続きは製品版で遊べます。');
  const buy = $('payBuy'); buy.href = node.buyUrl || G.workPage || SITE;
  $('payRestore').onclick = () => { location.href = (node.restoreUrl || SITE + 'purchase/restore.html') + '?return=' + encodeURIComponent(location.href); };
  $('payBack').onclick = () => { $('payScreen').classList.add('hide'); $('titleScreen').classList.remove('hide'); refreshContinue(); };
  $('payScreen').classList.remove('hide');
}

function panelHTML(kind) { const f = panels[kind]; return f ? f(api) : ''; }
function showPanel(kind) { panel.innerHTML = panelHTML(kind); panel.classList.add('on'); fitPanel(); }
// 背の低い画面で、パネルが入力欄（なければテキスト欄）の下に潜らないよう高さを抑える。あふれた分はパネル内でスクロール
function fitPanel() {
  if (!panel || !panel.classList.contains('on')) return;
  panel.style.maxHeight = ''; panel.style.overflowY = '';
  const limitEl = inputUI && inputUI.classList.contains('on') ? inputUI : box;
  const room = limitEl.getBoundingClientRect().top - panel.getBoundingClientRect().top - 8;
  if (room > 80 && panel.scrollHeight > room) { panel.style.maxHeight = room + 'px'; panel.style.overflowY = 'auto'; }
}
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
  if (window.ResizeObserver) {
    const place = () => { inputUI.style.bottom = (window.innerHeight - box.getBoundingClientRect().top + 12) + 'px'; fitPanel(); };
    new ResizeObserver(place).observe(box); window.addEventListener('resize', place); place();
  }
  box.addEventListener('click', advance);
  game.addEventListener('click', e => { if (e.target.closest('#bg')) advance(); });
  document.addEventListener('keydown', e => {
    const openOverlay = document.querySelector('.overlay:not(.hide)');
    if (e.key === 'Escape') { ['noteScreen', 'logScreen'].forEach(id => $(id).classList.add('hide')); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target;
    // ボタン・リンク・入力欄にフォーカスがあるときは、ブラウザ本来の動作（押す・入力する）に任せる
    if (t !== box && t.closest && t.closest('button, a, input, textarea, select')) return;
    if (openOverlay) return;
    e.preventDefault(); advance();
  });
  $('startBtn').onclick = () => { Audio.init(); $('titleScreen').classList.add('hide'); reset(); go(G.start || 'start'); };
  $('retryBtn').onclick = () => { $('clearScreen').classList.add('hide'); reset(); go(G.start || 'start'); };
  $('soundBtn').onclick = e => { e.stopPropagation(); Audio.init(); e.target.textContent = Audio.toggle() ? '♪ ON' : '♪ OFF'; };
  $('contBtn').onclick = () => {
    const d = loadSave(); if (!d || typeof d !== 'object') return;
    Audio.init(); $('titleScreen').classList.add('hide'); reset();
    if (d.flags && typeof d.flags === 'object' && !Array.isArray(d.flags)) Object.assign(flags, d.flags);
    hintsUsed = Number.isFinite(d.hintsUsed) ? d.hintsUsed : 0;
    startAt = Date.now() - (Number.isFinite(d.elapsed) ? d.elapsed : 0);
    if (G.chara) chara.classList.add('show');
    try { if (G.onContinue) G.onContinue(api); } catch (err) { console.error(err); }
    Audio.play(G.hubBgm || 'mystery'); go(typeof d.scene === 'string' && scenes[d.scene] ? d.scene : G.hub);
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
  useHint: () => { hintsUsed++; save(); },
};

function addContent(c) {
  if (c.css) { const st = document.createElement('style'); st.textContent = c.css; document.head.appendChild(st); }
  if (c.scenes) Object.assign(scenes, typeof c.scenes === 'function' ? c.scenes(api) : c.scenes);
  if (c.notes) notes.push(...(typeof c.notes === 'function' ? c.notes(api) : c.notes));
  if (c.panels) Object.assign(panels, c.panels);
}

function boot(config) {
  G = config; G.hub = G.hub || 'hub';
  document.title = document.title || G.title;
  buildDOM(); addContent(G); bindUI(); setFace('normal'); refreshContinue();
  if (G.setup) G.setup(api);
  const devMode = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]debug\b/.test(location.search);
  if (devMode) window.Nazo.debug = { go, flags, scenes, get pos() { return pos; }, get mode() { return mode; }, advance, finishType, reset, showClear };
}

window.Nazo = { boot, extend: addContent, charaSVG, helpers, api, FACES, Audio };

})();
