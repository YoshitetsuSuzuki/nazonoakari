/* ナゾノ灯 小謎（こなぞ）エンジン
   - 答え合わせ：入力を正規化 → SHA-256 のハッシュを data/riddles.js の answers と照らし合わせる
   - 解説：正解の答えから鍵を取り出して復号する（答えを知らないと読めない）
   - ヒント・惜しい答えへの一言：問題ごとの鍵で軽く暗号化（ソースを見ただけでは読めない程度）
   - 小謎コーナー（body[data-page="nazo"]）と、トップの「今日の一問」（#riddle）を描画する
   外部スクリプトには依存しない。問題の足し方は tools/riddles/source.mjs の先頭を参照。 */
(function () {
  'use strict';

  var W = window;
  var SALT = 'nazonoakari/konazo/v1';
  var STORE_KEY = 'nazo-konazo';
  var KINDS = ['言葉', '図形', '数字', 'ひらめき'];
  var LV = ['', 'やさしい', 'ふつう', 'むずかしい'];

  /* ---------- サイトのルート（nazo/ の1つ上） ---------- */
  var me = W.document && (document.currentScript || document.querySelector('script[src*="nazo/nazo.js"]'));
  var ROOT = me && me.src ? new URL('../', me.src).href : '';
  function u(path) { return ROOT ? new URL(path, ROOT).href : path; }
  function publicUrl() {
    var s = (W.NAZO_SITE && W.NAZO_SITE.url) || 'https://yoshitetsusuzuki.github.io/nazonoakari/';
    return /\/$/.test(s) ? s : s + '/';
  }

  /* ---------- 文字列・バイト列 ---------- */
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    var b = unescape(encodeURIComponent(s)), a = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return a;
  }
  function fromUtf8(a) {
    if (typeof TextDecoder !== 'undefined') return new TextDecoder().decode(a);
    var s = '';
    for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
    return decodeURIComponent(escape(s));
  }
  function b64dec(s) {
    var bin = atob(s), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }
  function hex(a) {
    var s = '';
    for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16);
    return s;
  }
  function concat(a, b) { var c = new Uint8Array(a.length + b.length); c.set(a); c.set(b, a.length); return c; }

  /* ---------- SHA-256（Web Crypto。使えない環境では同じ結果を出す小さな実装） ---------- */
  var K256 = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function sha256Sync(msg) {
    var l = msg.length, n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n);
    m.set(msg); m[l] = 0x80;
    var bits = l * 8;
    m[n - 4] = (bits >>> 24) & 255; m[n - 3] = (bits >>> 16) & 255; m[n - 2] = (bits >>> 8) & 255; m[n - 1] = bits & 255;
    m[n - 5] = Math.floor(l / 0x20000000) & 255;
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Array(64);
    function r(x, k) { return (x >>> k) | (x << (32 - k)); }
    for (var o = 0; o < n; o += 64) {
      for (var i = 0; i < 16; i++) w[i] = (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3];
      for (i = 16; i < 64; i++) {
        var s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var t1 = (hh + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K256[i] + w[i]) | 0;
        var t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    var out = new Uint8Array(32);
    for (i = 0; i < 8; i++) { out[i * 4] = h[i] >>> 24; out[i * 4 + 1] = (h[i] >>> 16) & 255; out[i * 4 + 2] = (h[i] >>> 8) & 255; out[i * 4 + 3] = h[i] & 255; }
    return out;
  }
  var subtle = W.crypto && W.crypto.subtle;
  function sha256(bytes) {
    if (subtle) {
      return subtle.digest('SHA-256', bytes).then(function (b) { return new Uint8Array(b); }, function () { return sha256Sync(bytes); });
    }
    return Promise.resolve(sha256Sync(bytes));
  }
  function sha(s) { return sha256(utf8(s)); }

  /* 鍵から作る流れ（SHA-256(鍵 + 番号) を並べる）で XOR する。暗号化と復号は同じ処理 */
  function xorStream(key, data) {
    var blocks = [];
    for (var i = 0; i * 32 < data.length; i++) {
      var ctr = new Uint8Array([i >>> 24, (i >>> 16) & 255, (i >>> 8) & 255, i & 255]);
      blocks.push(sha256(concat(key, ctr)));
    }
    return Promise.all(blocks).then(function (bs) {
      var out = new Uint8Array(data.length);
      for (var j = 0; j < data.length; j++) out[j] = data[j] ^ bs[j >> 5][j & 31];
      return out;
    });
  }
  function openText(key, b64) {
    return xorStream(key, b64dec(b64)).then(function (a) { return fromUtf8(a); });
  }

  /* ---------- 表記ゆれの吸収 ---------- */
  function norm(s, strip) {
    s = String(s == null ? '' : s).normalize('NFKC').toLowerCase();
    s = s.replace(/[\s　]+/g, '');
    s = s.replace(/[「」『』（）()［］\[\]【】〈〉《》"'“”‘’。、，,・!?！？〜~…]/g, '');
    s = s.replace(/^(こたえは|答えは)/, '').replace(/(です|でした)$/, '');
    s = s.replace(/\.+$/, '');
    s = s.replace(/[‐‑‒–—―−]/g, '-').replace(/(\d)[ーｰ](\d)/g, '$1-$2');
    s = s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    (strip || []).forEach(function (t) {
      t = norm(t);
      if (t && s.length > t.length && s.slice(-t.length) === t) s = s.slice(0, -t.length);
    });
    return s;
  }
  function stripOf(r) { return (r.normalize && r.normalize.strip) || []; }

  /* ---------- 答え合わせ・ヒント ---------- */
  function hintKey(r) { return sha('H|' + r.id); }
  function check(r, input) {
    var n = norm(input, stripOf(r));
    if (!n) return Promise.resolve({ ok: false, empty: true, value: n });
    return sha(SALT + '|' + r.id + '|' + n).then(function (h) {
      var hx = hex(h);
      var hit = (r.answers || []).filter(function (a) { return a[0] === hx; })[0];
      if (hit) return unlock(r, n, hit[1]).then(function (p) { return { ok: true, value: n, answer: p.answer, explain: p.explain }; });
      var near = (r.near || []).filter(function (a) { return a[0] === hx; })[0];
      if (!near) return { ok: false, value: n };
      return hintKey(r).then(function (k) { return openText(k, near[1]); }).then(function (msg) { return { ok: false, value: n, near: msg }; });
    });
  }
  /* 正解した答え（正規化済み）から解説を開く。保存済みの答えで再表示するときにも使う */
  function unlock(r, n, wrap) {
    var find = wrap ? Promise.resolve(wrap) : sha(SALT + '|' + r.id + '|' + n).then(function (h) {
      var hx = hex(h), hit = (r.answers || []).filter(function (a) { return a[0] === hx; })[0];
      if (!hit) throw new Error('not an answer');
      return hit[1];
    });
    return find.then(function (w) {
      return sha('W|' + r.id + '|' + n).then(function (m) {
        var wk = b64dec(w), key = new Uint8Array(32);
        for (var i = 0; i < 32; i++) key[i] = wk[i] ^ m[i];
        return openText(key, r.explain);
      });
    }).then(function (t) { var o = JSON.parse(t); return { answer: o.a, explain: o.e }; });
  }
  function hints(r) {
    return hintKey(r).then(function (k) { return openText(k, r.hints); }).then(function (t) { return JSON.parse(t); });
  }

  /* ---------- 今日の一問 ---------- */
  function ymd(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function today(list, d) {
    d = d || new Date();
    var key = ymd(d);
    var fixed = list.filter(function (r) { return r.date === key; })[0];
    if (fixed) return fixed;
    var day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    var sorted = list.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    return sorted[((day * 7) % sorted.length + sorted.length) % sorted.length];
  }

  W.NazoKit = { norm: norm, check: check, unlock: unlock, hints: hints, today: today, ymd: ymd, sha256Sync: sha256Sync, xorStream: xorStream, SALT: SALT };

  if (!W.document) return; // Node での検査用に読み込まれたときは、ここまで

  /* ====================================================================
     ここから画面
     ==================================================================== */
  var RIDDLES = (W.NAZO_RIDDLES || []).slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; });
  var BY_ID = {};
  RIDDLES.forEach(function (r) { BY_ID[r.id] = r; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function multiline(s) { return esc(s).replace(/\n/g, '<br>'); }
  function pips(lv, compact) {
    var p = '';
    for (var i = 1; i <= 3; i++) p += '<i' + (i <= lv ? ' class="on"' : '') + '></i>';
    var label = compact ? '<span class="sr-only">難しさ ' + (LV[lv] || '') + '</span>' : (LV[lv] || '');
    return '<span class="lv"><span class="pips" aria-hidden="true">' + p + '</span>' + label + '</span>';
  }

  /* 端末に保存する記録：{ solved: { id: { t: 解いた時刻, a: 正規化した答え, h: 使ったヒント数 } }, hints: { id: 数 } } */
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
      if (typeof d.solved !== 'object' || !d.solved) d.solved = {};
      if (typeof d.hints !== 'object' || !d.hints) d.hints = {};
      return d;
    } catch (e) { return { solved: {}, hints: {} }; }
  }
  function save(d) { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) { /* 保存できない環境でも遊べる */ } }
  var STATE = load();
  function solvedCount() { return RIDDLES.filter(function (r) { return STATE.solved[r.id]; }).length; }

  function artHTML(r, cls) {
    if (!r.art) return '';
    var src = /^\s*<svg/i.test(r.art) ? null : r.art;
    var body = src
      ? '<img src="' + esc(u(src)) + '" alt="' + esc(r.alt || '問題の図') + '" decoding="async">'
      : '<div role="img" aria-label="' + esc(r.alt || '問題の図') + '">' + r.art + '</div>';
    return '<figure class="' + (cls || 'kz-art') + '">' + body + '</figure>';
  }

  function shareText(r, solved, hintsUsed) {
    var head = 'ナゾノ灯の小謎 No.' + r.id + '「' + r.title + '」';
    return solved
      ? head + 'を解きました' + (hintsUsed ? '（ヒント' + hintsUsed + '回）' : '（ヒントなし）') + '。あなたは解けますか？'
      : head + '。1〜3分で解ける短い謎です。';
  }
  function shareUrl(r) { return publicUrl() + 'nazo/index.html#q=' + r.id; }

  /* ---------- 小謎コーナー ---------- */
  function mountCorner() {
    var listView = document.getElementById('kz-list');
    var qView = document.getElementById('kz-q');
    var grid = document.getElementById('kz-grid');
    if (!listView || !qView || !grid) return;
    var filter = { kind: 'all', lv: 'all', open: false };
    var lastId = null;

    function renderProgress() {
      var n = solvedCount();
      document.querySelectorAll('[data-kz-solved]').forEach(function (el) { el.textContent = n; });
      document.querySelectorAll('[data-kz-total]').forEach(function (el) { el.textContent = RIDDLES.length; });
      var lamps = document.getElementById('kz-lamps');
      if (lamps) {
        lamps.innerHTML = RIDDLES.map(function (r) { return '<i' + (STATE.solved[r.id] ? ' class="on"' : '') + '></i>'; }).join('');
      }
      var bar = document.getElementById('kz-progress');
      if (bar) bar.setAttribute('aria-label', RIDDLES.length + '問中 ' + n + '問クリア');
    }

    function renderList() {
      var list = RIDDLES.filter(function (r) {
        return (filter.kind === 'all' || r.kind === filter.kind) &&
          (filter.lv === 'all' || String(r.level) === filter.lv) &&
          (!filter.open || !STATE.solved[r.id]);
      });
      grid.innerHTML = list.length ? list.map(function (r) {
        var done = !!STATE.solved[r.id];
        var tilt = ((parseInt(r.id, 10) * 37) % 7 - 3) * 0.18;
        return '<li><a class="kz-tile' + (done ? ' is-done' : '') + '" href="#q=' + esc(r.id) + '" style="--tilt:' + tilt.toFixed(2) + 'deg" data-id="' + esc(r.id) + '">' +
          '<span class="kz-tile-no">No.' + esc(r.id) + '</span>' +
          '<span class="kz-tile-title">' + esc(r.title) + '</span>' +
          '<span class="kz-tile-meta"><span class="kz-kind">' + esc(r.kind) + '</span>' + pips(r.level, true) + '</span>' +
          (done ? '<span class="kz-stamp" aria-hidden="true">解</span><span class="sr-only">（クリア済み）</span>' : '') +
          '</a></li>';
      }).join('') : '<li class="kz-empty">この条件の問題はありません。絞り込みを「すべて」に戻してください。</li>';
      var c = document.getElementById('kz-count');
      if (c) c.textContent = list.length + '問を表示しています';
    }

    function setupFilters() {
      document.querySelectorAll('[data-kz-filter]').forEach(function (group) {
        var key = group.getAttribute('data-kz-filter');
        group.addEventListener('click', function (e) {
          var b = e.target.closest('button');
          if (!b || !group.contains(b)) return;
          if (key === 'open') {
            filter.open = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', String(filter.open));
          } else {
            filter[key] = b.getAttribute('data-v');
            group.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          }
          renderList();
        });
      });
    }

    /* URL のハッシュは外部入力。#q=三桁の数字 で、実在する問題だけを受け付ける */
    function route() {
      var m = /^#q=(\d{3})$/.exec(location.hash || '');
      var r = m && BY_ID[m[1]];
      if (r) { showQuestion(r); return; }
      qView.hidden = true;
      qView.innerHTML = '';
      listView.hidden = false;
      document.title = '小謎｜ナゾノ灯';
      renderProgress();
      renderList();
      if (lastId) {
        var t = grid.querySelector('[data-id="' + lastId + '"]');
        if (t) { t.focus(); }
        lastId = null;
      }
    }

    function showQuestion(r) {
      lastId = r.id;
      var idx = RIDDLES.indexOf(r);
      var prev = RIDDLES[(idx - 1 + RIDDLES.length) % RIDDLES.length];
      var next = RIDDLES[(idx + 1) % RIDDLES.length];
      var rec = STATE.solved[r.id];
      document.title = 'No.' + r.id + '「' + r.title + '」｜小謎｜ナゾノ灯';
      listView.hidden = true;
      qView.hidden = false;
      qView.innerHTML =
        '<p class="kz-back"><a href="#">小謎の一覧にもどる</a><span class="kz-back-count"><b data-kz-solved></b>／<span data-kz-total></span>問クリア</span></p>' +
        '<article class="page-narrow wide kz-sheet" aria-labelledby="kz-title">' +
        '<div class="kz-sheet-meta"><span class="kz-no">No.' + esc(r.id) + '</span><span class="kz-kind">' + esc(r.kind) + '</span>' + pips(r.level) + '</div>' +
        '<h1 id="kz-title" tabindex="-1">' + esc(r.title) + '</h1>' +
        '<p class="kz-question">' + multiline(r.question) + '</p>' +
        artHTML(r) +
        '<form class="kz-form" autocomplete="off" novalidate>' +
        '<div class="field"><label for="kz-in">答え</label>' +
        '<input id="kz-in" name="answer" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-describedby="kz-res"></div>' +
        '<button class="btn btn-primary" type="submit">答える</button></form>' +
        '<p class="kz-res" id="kz-res" aria-live="polite"></p>' +
        '<div class="kz-hints"><ol class="kz-hint-list" id="kz-hint-list"></ol>' +
        '<button class="btn btn-secondary kz-hint-btn" type="button" id="kz-hint-btn">ヒントを見る（1／3）</button></div>' +
        '<section class="kz-solved" id="kz-solved" hidden aria-labelledby="kz-solved-h">' +
        '<div class="kz-seal" aria-hidden="true">解</div>' +
        '<h2 id="kz-solved-h" tabindex="-1">正解です</h2>' +
        '<p class="kz-answer" id="kz-answer"></p>' +
        '<p class="kz-explain" id="kz-explain"></p>' +
        '</section>' +
        '</article>' +
        '<div class="kz-after">' +
        '<div class="kz-share" id="kz-share"></div>' +
        '<nav class="kz-pager" aria-label="ほかの問題">' +
        '<a class="btn btn-secondary" href="#q=' + esc(prev.id) + '">前の問題（No.' + esc(prev.id) + '）</a>' +
        '<a class="btn btn-lamp" id="kz-next" href="#q=' + esc(next.id) + '">次の問題（No.' + esc(next.id) + '）</a>' +
        '</nav></div>';
      renderProgress();

      var form = qView.querySelector('.kz-form');
      var input = document.getElementById('kz-in');
      var res = document.getElementById('kz-res');
      var hintBtn = document.getElementById('kz-hint-btn');
      var hintList = document.getElementById('kz-hint-list');
      var used = Math.min(3, (rec && rec.h) || STATE.hints[r.id] || 0);
      var hintTexts = null;
      var busy = false;

      function renderShare(solved) {
        var text = shareText(r, solved, (STATE.solved[r.id] && STATE.solved[r.id].h) || 0);
        var url = shareUrl(r);
        var x = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text + '\n#ナゾノ灯 #謎解き') + '&url=' + encodeURIComponent(url);
        var box = document.getElementById('kz-share');
        box.innerHTML = '<p class="kz-share-label">' + (solved ? '答えは伏せたまま、解いたことを知らせる' : 'この問題をだれかに出す') + '</p>' +
          '<div class="btn-row">' +
          '<a class="btn btn-secondary" href="' + esc(x) + '" target="_blank" rel="noopener">X（旧Twitter）でシェア<small>新しいタブで開きます</small></a>' +
          '<button class="btn btn-secondary" type="button" data-copy>リンクをコピー</button>' +
          (navigator.share ? '<button class="btn btn-secondary" type="button" data-native>ほかのアプリで送る</button>' : '') +
          '</div><p class="kz-copied" aria-live="polite"></p>';
        var copied = box.querySelector('.kz-copied');
        box.querySelector('[data-copy]').addEventListener('click', function () {
          var done = function () { copied.textContent = 'リンクをコピーしました。'; };
          var fail = function () { copied.textContent = 'コピーできませんでした。' + url; };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail);
            else fail();
          } catch (e) { fail(); }
        });
        var nb = box.querySelector('[data-native]');
        if (nb) nb.addEventListener('click', function () {
          try { navigator.share({ title: 'ナゾノ灯の小謎', text: text, url: url }).catch(function () {}); } catch (e) { /* 共有をやめた場合など */ }
        });
      }

      function showHints(n, announce) {
        var go = hintTexts ? Promise.resolve(hintTexts) : hints(r).then(function (h) { hintTexts = h; return h; });
        return go.then(function (h) {
          hintList.innerHTML = h.slice(0, n).map(function (t, i) {
            return '<li><span class="kz-hint-no">ヒント' + (i + 1) + '</span>' + esc(t) + '</li>';
          }).join('');
          if (n >= 3) { hintBtn.hidden = true; }
          else hintBtn.textContent = 'ヒントを見る（' + (n + 1) + '／3）';
          if (announce) {
            var last = hintList.lastElementChild;
            if (last) { last.setAttribute('tabindex', '-1'); last.focus(); }
          }
        });
      }
      if (used) showHints(used);
      hintBtn.addEventListener('click', function () {
        used = Math.min(3, used + 1);
        if (!STATE.solved[r.id]) { STATE.hints[r.id] = Math.max(STATE.hints[r.id] || 0, used); save(STATE); }
        showHints(used, true);
      });

      function showSolved(p, fresh) {
        var box = document.getElementById('kz-solved');
        document.getElementById('kz-answer').innerHTML = '答え：<b>' + esc(p.answer) + '</b>';
        document.getElementById('kz-explain').innerHTML = multiline(p.explain);
        box.hidden = false;
        qView.querySelector('.kz-sheet').classList.add('is-solved');
        if (fresh) box.classList.add('is-fresh');
        form.hidden = true;
        hintBtn.hidden = true;
        res.textContent = '';
        renderShare(true);
        var nx = RIDDLES.filter(function (x, i) { return i > idx && !STATE.solved[x.id]; })[0] || RIDDLES.filter(function (x) { return !STATE.solved[x.id]; })[0];
        var nl = document.getElementById('kz-next');
        if (nx && nx !== next) { nl.href = '#q=' + nx.id; nl.textContent = 'まだ解いていない問題へ（No.' + nx.id + '）'; }
        if (fresh) document.getElementById('kz-solved-h').focus();
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (busy) return;
        busy = true;
        var raw = input.value;
        check(r, raw).then(function (out) {
          if (out.empty) { res.className = 'kz-res'; res.textContent = '答えを入力してから「答える」を押してください。'; input.focus(); return; }
          if (out.ok) {
            STATE.solved[r.id] = { t: Date.now(), a: out.value, h: used };
            delete STATE.hints[r.id];
            save(STATE);
            renderProgress();
            showSolved(out, true);
            return;
          }
          res.className = 'kz-res is-wrong';
          var shown = raw.trim().slice(0, 20);
          res.textContent = out.near ? '惜しい！ ' + out.near : '「' + shown + '」ではないようです。' + (used < 3 ? '詰まったらヒントをどうぞ。' : '');
          input.select();
        }).catch(function () {
          res.className = 'kz-res is-wrong';
          res.textContent = '答え合わせができませんでした。ページを読み込み直して、もう一度お試しください。';
        }).then(function () { busy = false; });
      });

      if (rec && rec.a) {
        unlock(r, rec.a).then(function (p) { showSolved(p, false); }, function () { renderShare(false); });
      } else {
        renderShare(false);
      }
      var h1 = document.getElementById('kz-title');
      window.scrollTo(0, 0);
      h1.focus({ preventScroll: true });
    }

    setupFilters();
    window.addEventListener('hashchange', route);
    qView.addEventListener('click', function (e) {
      var a = e.target.closest('.kz-back a');
      if (a) { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(); }
    });
    window.addEventListener('popstate', route);
    route();
  }

  /* ---------- トップの「今日の一問」 ---------- */
  function mountToday() {
    var box = document.getElementById('riddle');
    if (!box || !RIDDLES.length || document.body.getAttribute('data-page') !== 'home') return;
    var now = new Date();
    var r = today(RIDDLES, now);
    var rec = STATE.solved[r.id];
    var link = u('nazo/index.html#q=' + r.id);
    box.classList.add('today');
    box.innerHTML =
      '<div class="today-q">' +
      '<p class="date">' + (now.getMonth() + 1) + '月' + now.getDate() + '日の問題<span class="today-no">No.' + esc(r.id) + '</span><span class="today-kind">' + esc(r.kind) + '</span>' + pips(r.level) + '</p>' +
      '<h2 id="riddle-h">今日の一問「' + esc(r.title) + '」</h2>' +
      '<p class="q">' + multiline(r.question) + '</p>' +
      artHTML(r, 'today-art') +
      '</div>' +
      '<div class="today-a">' +
      '<form autocomplete="off" novalidate><div class="field"><label for="riddle-in">答え</label>' +
      '<input id="riddle-in" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
      '<button class="btn btn-lamp" type="submit">答える</button></form>' +
      '<p class="res" aria-live="polite"></p>' +
      '<div class="today-hint"><button class="btn btn-secondary" type="button">ヒントを見る</button><p class="today-hint-text" aria-live="polite"></p></div>' +
      '<div class="today-explain" hidden></div>' +
      '<div class="btn-row"><a class="btn btn-secondary" href="' + esc(link) + '">小謎コーナーでこの問題を開く</a>' +
      '<a class="today-more" href="' + esc(u('nazo/index.html')) + '">小謎コーナーへ（全' + RIDDLES.length + '問）</a></div>' +
      '<p class="more">毎日ちがう一問が出ます。解いた記録は小謎コーナーと共通です。</p>' +
      '</div>';
    var form = box.querySelector('form'), input = box.querySelector('input'), res = box.querySelector('.res');
    var hb = box.querySelector('.today-hint button'), ht = box.querySelector('.today-hint-text');
    var ex = box.querySelector('.today-explain');
    var n = 0, texts = null;
    hb.addEventListener('click', function () {
      (texts ? Promise.resolve(texts) : hints(r).then(function (h) { texts = h; return h; })).then(function (h) {
        n = Math.min(3, n + 1);
        ht.textContent = 'ヒント' + n + '：' + h[n - 1];
        if (n >= 3) hb.hidden = true; else hb.textContent = 'つぎのヒント（' + (n + 1) + '／3）';
      });
    });
    function solved(p) {
      res.className = 'res ok';
      res.textContent = '正解です。答えは「' + p.answer + '」。';
      ex.innerHTML = '<p>' + multiline(p.explain) + '</p>';
      ex.hidden = false;
      form.hidden = true;
      box.querySelector('.today-hint').hidden = true;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      check(r, input.value).then(function (out) {
        if (out.empty) { res.className = 'res'; res.textContent = '答えを入力してから「答える」を押してください。'; return; }
        if (out.ok) {
          STATE.solved[r.id] = { t: Date.now(), a: out.value, h: n };
          save(STATE);
          solved(out);
          return;
        }
        res.className = 'res';
        res.textContent = out.near ? '惜しい！ ' + out.near : '「' + input.value.trim().slice(0, 20) + '」ではないようです。';
      });
    });
    if (rec && rec.a) unlock(r, rec.a).then(solved, function () {});
  }

  function boot() {
    if (document.body.getAttribute('data-page') === 'nazo') mountCorner();
    mountToday();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
