/* ナゾノ灯 サイト共通スクリプト
   - [data-site-header] / [data-site-footer] にヘッダーとフッターを差し込む（ページの階層に合わせてリンクを解決）
   - トップ（body[data-page="home"]）と作品ページ（body[data-page="work"]）を data/works.js から描画する
   - [data-contact-email] に NAZO_SITE.contactEmail を表示する
   外部スクリプトには依存しない。 */
(function () {
  'use strict';

  /* 他サイトへの埋め込み（クリックジャッキング）を防ぐ */
  if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { top.location.replace(location.href); } catch (e) {} }

  /* 作品の絵が読めなかったときの代わりの絵（インラインの onerror を使わない） */
  document.addEventListener('error', function (ev) {
    var img = ev.target;
    if (img && img.tagName === 'IMG' && img.dataset && img.dataset.fallback && img.src.indexOf(img.dataset.fallback) < 0) img.src = img.dataset.fallback;
  }, true);

  /* ---------- サイトのルート（assets/ の1つ上）を求める ---------- */
  var me = document.currentScript || document.querySelector('script[src*="assets/site.js"]');
  var ROOT = me ? new URL('../', me.src).href : new URL('./', location.href).href;
  function u(path) { return new URL(path, ROOT).href; }

  var SITE = window.NAZO_SITE || {};
  var WORKS = window.NAZO_WORKS || [];
  var LV = ['', 'やさしい', 'ふつう', 'むずかしい'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function yen(n) { return '¥' + Number(n).toLocaleString('ja-JP'); }
  function isPlaceholder(v) { return !v || /^［要記入/.test(String(v)); }

  /* ---------- 作品データの補助 ---------- */
  function minutesOf(w) {
    if (typeof w.playMin === 'number') return w.playMin;
    var m = String(w.minutes || '');
    var h = m.match(/(\d+)(?:〜(\d+))?時間/);
    if (h) return (+(h[2] || h[1])) * 60;
    var mm = m.match(/(\d+)分/);
    return mm ? +mm[1] : 999;
  }
  function minutesShort(w) {
    if (w.minutesShort) return w.minutesShort;
    return String(w.minutes || '').split('（')[0].replace(/^全編\s*/, '');
  }
  function cleared() {
    try { return JSON.parse(localStorage.getItem('nazo-cleared') || '{}') || {}; } catch (e) { return {}; }
  }
  function art(id) { return u('assets/art/' + id + '.svg'); }
  function artImg(w, alt) {
    return '<img src="' + art(w.id) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" data-fallback="' + u('assets/art/default.svg') + '">';
  }
  function lvHTML(lv, bare) {
    var pips = '';
    for (var i = 1; i <= 3; i++) pips += '<i' + (i <= lv ? ' class="on"' : '') + '></i>';
    return '<span class="lv"><span class="pips" aria-hidden="true">' + pips + '</span>' + (bare ? '' : '難しさ ') + (LV[lv] || '') + '</span>';
  }

  /* ---------- アイコン ---------- */
  var ICON = {
    lamp: '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1.5c3.2 4.2 5.4 6.9 5.4 10.6a5.4 5.4 0 0 1-10.8 0C6.6 8.4 8.8 5.7 12 1.5z" fill="#efc966"/><path d="M12 8c1.3 1.9 2.2 3.1 2.2 4.6a2.2 2.2 0 0 1-4.4 0c0-1.5.9-2.7 2.2-4.6z" fill="#fff3cf"/><rect x="7.5" y="20" width="9" height="6" rx="1.6" fill="#b3b6cc"/></svg>',
    menu: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5L3.5 9.5 8 14M4 9.5h8a4.5 4.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    device: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4" width="12" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="8" width="5" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 16h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    person: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 17.5c1-3.4 3.5-5 6.5-5s5.5 1.6 6.5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  /* ---------- ヘッダー・フッター ---------- */
  var here = location.pathname.replace(/\/index\.html$/, '/');
  function cur(path) {
    var target = new URL(path, ROOT).pathname.replace(/\/index\.html$/, '/');
    return target === here ? ' aria-current="page"' : '';
  }
  function header() {
    return '<a class="skip" href="#main">本文へ移動</a>' +
      '<div class="site-header"><div class="wrap">' +
      '<a class="logo" href="' + u('index.html') + '">' + ICON.lamp + 'ナゾノ灯</a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' + ICON.menu + 'メニュー</button>' +
      '<nav class="nav" id="site-nav" aria-label="サイト内">' +
      '<a href="' + u('index.html#works') + '">作品一覧</a>' +
      '<a href="' + u('index.html#how') + '">遊び方</a>' +
      '<a href="' + u('nazo/index.html') + '"' + cur('nazo/index.html') + '>小謎</a>' +
      '<a href="' + u('streaming.html') + '"' + cur('streaming.html') + '>配信・実況</a>' +
      '<a href="' + u('help.html') + '"' + cur('help.html') + '>よくある質問</a>' +
      '</nav></div></div>';
  }
  function footer() {
    function li(path, label) { return '<li><a href="' + u(path) + '"' + cur(path) + '>' + label + '</a></li>'; }
    return '<div class="site-footer"><div class="wrap">' +
      '<div class="cols">' +
      '<div class="about"><a class="logo" href="' + u('index.html') + '">' + ICON.lamp + 'ナゾノ灯</a>' +
      '<p>物語つきの謎解きノベルを、ブラウザで。個人で制作・運営しています。</p></div>' +
      '<div><h2>作品</h2><ul>' + li('index.html#works', '作品一覧') + li('index.html#how', '遊び方') + li('index.html#riddle', '今日の一問') + '</ul></div>' +
      '<div><h2>サポート</h2><ul>' + li('help.html', 'よくある質問') + li('contact.html', 'お問い合わせ') + li('streaming.html', '配信・実況ガイドライン') + li('purchase/restore.html', '購入済みの方（別の端末で遊ぶ）') + '</ul></div>' +
      '<div><h2>規約と表記</h2><ul>' + li('legal/tokushoho.html', '特定商取引法に基づく表記') + li('legal/terms.html', '利用規約') + li('legal/privacy.html', 'プライバシーポリシー') + '</ul></div>' +
      '</div><p class="copy">© ' + new Date().getFullYear() + ' ナゾノ灯</p></div></div>';
  }
  function mountChrome() {
    document.querySelectorAll('[data-site-header]').forEach(function (el) {
      el.innerHTML = header();
      var t = el.querySelector('.nav-toggle'), n = el.querySelector('.nav');
      t.addEventListener('click', function () {
        var open = n.classList.toggle('open');
        t.setAttribute('aria-expanded', open);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && n.classList.contains('open')) { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); t.focus(); }
      });
      n.addEventListener('click', function (e) { if (e.target.closest('a')) { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
    });
    document.querySelectorAll('[data-site-footer]').forEach(function (el) { el.innerHTML = footer(); });
    var main = document.querySelector('main');
    if (main) {
      if (!main.id) main.id = 'main';
      main.setAttribute('tabindex', '-1');
      document.querySelectorAll('.skip').forEach(function (a) { a.setAttribute('href', '#' + main.id); });
    }
  }

  /* ---------- お問い合わせ先 ---------- */
  function mountContact() {
    var email = SITE.contactEmail || '［要記入：お問い合わせ用メールアドレス］';
    document.querySelectorAll('[data-contact-email]').forEach(function (el) {
      el.innerHTML = isPlaceholder(email)
        ? '<span class="placeholder">' + esc(email) + '</span>'
        : '<a href="mailto:' + esc(email) + '">' + esc(email) + '</a>';
    });
  }

  /* ---------- 作品カード ---------- */
  function card(w, done) {
    var soon = w.status === 'soon';
    var price = w.status === 'paid' ? yen(w.price) + '（第1章無料）' : soon ? '近日公開' : '無料';
    var badges = '';
    if (w.status === 'paid') badges += '<span class="badge paid">製品版</span>';
    if (soon) badges += '<span class="badge">近日公開</span>';
    if (done[w.id]) badges += '<span class="badge done">クリア済み</span>';
    return '<article class="card' + (soon ? ' soon' : '') + '" style="--paper-c:' + esc(w.paper || '#e8dcc6') + '">' +
      '<div class="thumb">' + artImg(w, '') +
      '<div class="seal' + (soon ? ' muted-seal' : '') + '" aria-hidden="true">' + esc(w.seal) + '</div></div>' +
      '<div class="badges">' + badges + '</div>' +
      '<div class="cbody"><h3><a href="' + u(w.page || ('works/' + w.id + '.html')) + '">' + esc(w.title) + '</a></h3>' +
      '<p class="catch">' + esc(w.catch) + '</p>' +
      '<div class="meta"><span>' + esc(minutesShort(w)) + '</span>' + lvHTML(w.level) + '<span class="p">' + price + '</span></div>' +
      '</div></article>';
  }

  /* ---------- トップ ---------- */
  var RIDDLES = [
    {
      q: '三つの<span class="box" aria-label="空欄"></span>に、同じひらがな一文字が入ります。<br><span class="box" aria-label="空欄"></span>め　<span class="box" aria-label="空欄"></span>し　<span class="box" aria-label="空欄"></span>い',
      label: 'ひらがな一文字', hint: '答えはひとつとは限りません。',
      check: function (v) {
        var map = { 'あ': '雨・足・愛', 'か': '亀・菓子・貝', 'さ': '鮫・刺し・犀', 'た': '為・足し・鯛', 'こ': '米・腰・鯉', 'ま': '豆・増し・舞' };
        return map[v] ? '正解です。「' + v + 'め・' + v + 'し・' + v + 'い」（' + map[v] + '）。ほかの答えも探してみてください。' : null;
      }
    },
    {
      q: '数字の並びの決まりを見つけて、<span class="box" aria-label="空欄"></span>に入る数を答えてください。<br>1　1　2　3　5　8　<span class="box" aria-label="空欄"></span>',
      label: '数字', hint: '前のふたつの数に注目してみましょう。',
      check: function (v) { return v === '13' ? '正解です。前のふたつを足すと次の数になります（5＋8＝13）。' : null; }
    },
    {
      q: '漢字「一」「二」「三」「四」「五」。<br>五つの画数をすべて足すと、いくつになるでしょう。',
      label: '数字', hint: '「四」と「五」の画数に気をつけて。',
      check: function (v) { return v === '15' ? '正解です。1＋2＋3＋5＋4＝15。「四」は5画、「五」は4画です。' : null; }
    },
    {
      q: 'ひとつ、ふたつ、みっつ……ここのつ。<br>数え方の終わりに「つ」がつかなくなるのは、いくつから？',
      label: '数（ひらがなか数字）', hint: 'ここのつの次を、声に出して数えてみましょう。',
      check: function (v) { return (v === '10' || v === 'とお' || v === '十' || v === 'とう') ? '正解です。「とお（十）」から「つ」がつかなくなります。' : null; }
    }
  ];
  function norm(s) {
    return String(s || '').trim().normalize('NFKC').replace(/\s+/g, '')
      .replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
  }
  function mountRiddle() {
    var box = document.getElementById('riddle');
    if (!box) return;
    var now = new Date();
    var day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
    var r = RIDDLES[day % RIDDLES.length];
    box.querySelector('.date').textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日の問題';
    box.querySelector('.q').innerHTML = r.q;
    box.querySelector('label').textContent = '答え（' + r.label + '）';
    var res = box.querySelector('.res');
    res.textContent = r.hint;
    box.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = norm(box.querySelector('input').value);
      if (!v) { res.className = 'res'; res.textContent = '答えを入力してから「答える」を押してください。'; return; }
      var ok = r.check(v);
      if (ok) { res.className = 'res ok'; res.textContent = ok; }
      else { res.className = 'res'; res.textContent = '「' + v + '」ではないようです。' + r.hint; }
    });
  }

  function mountHome() {
    var done = cleared();
    var free = WORKS.filter(function (w) { return w.status === 'free'; });
    var paid = WORKS.filter(function (w) { return w.status === 'paid'; })[0];

    var fc = document.querySelector('[data-free-count]');
    if (fc) fc.textContent = free.length;

    // 注目の製品版
    var feat = document.getElementById('feature');
    if (feat && paid) {
      feat.innerHTML =
        '<div class="art">' + artImg(paid, '「' + paid.title + '」のイメージ：吹雪の夜の山荘と、雪の上の封筒') + '</div>' +
        '<div class="body">' +
        '<span class="kind">製品版・長編</span>' +
        '<h3>' + esc(paid.title) + '</h3>' +
        '<p class="catch">' + esc(paid.catch) + '</p>' +
        '<p class="desc">' + esc(paid.desc) + '</p>' +
        '<ul class="specs"><li>' + esc(paid.minutes) + '</li><li>' + lvHTML(paid.level) + '</li></ul>' +
        '<p class="price">' + yen(paid.price) + '<small>税込・買い切り</small></p>' +
        '<div class="btn-row">' +
        '<a class="btn btn-lamp" href="' + u(paid.playUrl) + '">第1章を無料で遊ぶ</a>' +
        '<a class="btn btn-secondary" href="' + u(paid.page) + '">作品の詳細と購入</a>' +
        '</div></div>';
    }

    // 作品一覧
    var grid = document.getElementById('grid');
    var F = {
      all: function (l) { return l; },
      free: function (l) { return l.filter(function (w) { return w.status === 'free'; }); },
      paid: function (l) { return l.filter(function (w) { return w.status === 'paid'; }); },
      short: function (l) { return l.filter(function (w) { return w.status !== 'soon'; }).sort(function (a, b) { return minutesOf(a) - minutesOf(b); }); },
      easy: function (l) { return l.filter(function (w) { return w.level === 1; }); }
    };
    var order = function (l) { // 遊べる作品を先に、近日公開は最後に
      var rank = { free: 0, paid: 1, soon: 2 };
      return l.slice().sort(function (a, b) { return (rank[a.status] || 0) - (rank[b.status] || 0); });
    };
    function render(f) {
      var list = f === 'short' ? F.short(WORKS.slice()) : order(F[f](WORKS.slice()));
      grid.innerHTML = list.length ? list.map(function (w) { return card(w, done); }).join('')
        : '<p class="empty">この条件の作品はまだありません。「すべて」に戻して探してみてください。</p>';
      var c = document.getElementById('works-count');
      if (c) c.textContent = list.length + '作品を表示中';
    }
    if (grid) {
      document.querySelectorAll('.chip').forEach(function (c) {
        c.addEventListener('click', function () {
          document.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
          render(c.dataset.f);
        });
      });
      render('all');
    }
    mountRiddle();
  }

  /* ---------- 作品ページ ---------- */
  function workId() {
    var id = document.body.getAttribute('data-work');
    if (id) return id;
    var m = location.pathname.match(/([^\/]+)\.html$/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function storeReady() { return !!(window.NazoStore && typeof window.NazoStore.buy === 'function' && SITE.storeApi); }

  function buyBlock(w) {
    var site = storeReady();
    var booth = !isPlaceholder(w.boothUrl) && /^https:\/\//.test(String(w.boothUrl || ''));
    var notice = (!site && !booth)
      ? '<p class="notice" role="status">販売の準備中です。第1章はいますぐ無料で遊べます。販売を始めたら、このページから購入できるようになります。</p>' : '';
    return '<section class="buy" aria-labelledby="buy-h">' +
      '<h2 id="buy-h" class="label">製品版（全編）の価格</h2>' +
      '<p class="amount">' + yen(w.price) + '<small>税込・買い切り</small></p>' +
      '<p class="muted" style="font-size:14px">' + esc(w.minutes) + '</p>' +
      notice +
      '<div class="stack">' +
      '<button class="btn btn-primary" type="button" id="buy-site"' + (site ? '' : ' disabled') + '>' +
      'サイトで購入（クレジットカードなど）<span class="price">' + yen(w.price) + '</span></button>' +
      (site ? '' : '<p class="why">サイト内決済は準備中です</p>') +
      (booth
        ? '<a class="btn btn-secondary" href="' + esc(w.boothUrl) + '" target="_blank" rel="noopener">BOOTHで購入（ダウンロード版）<small>BOOTHのページが新しいタブで開きます</small></a>'
        : '<button class="btn btn-secondary" type="button" disabled>BOOTHで購入（ダウンロード版）<small>準備中</small></button>') +
      '<a class="btn btn-lamp" href="' + u(w.playUrl) + '">まずは第1章を無料で遊ぶ</a>' +
      '</div>' +
      '<p id="buy-msg" aria-live="polite"></p>' +
      '<a class="restore" href="' + u('purchase/restore.html') + '">購入済みの方（別の端末で遊ぶ）</a>' +
      '<ul class="safe">' +
      '<li>' + ICON.lock + '<span>お支払いは Stripe の安全な決済ページで行います。</span></li>' +
      '<li>' + ICON.check + '<span>カード情報はナゾノ灯には保存されません。</span></li>' +
      '<li>' + ICON.check + '<span>決済が終わると、すぐに続きを遊べます。</span></li>' +
      '<li>' + ICON.check + '<span><a href="' + u('help.html#refund') + '">返金について</a>／<a href="' + u('legal/tokushoho.html') + '">特定商取引法に基づく表記</a></span></li>' +
      '</ul></section>';
  }
  function playBlock(w) {
    if (w.status === 'soon') {
      return '<section class="play-box" aria-label="公開予定"><button class="btn btn-secondary" type="button" disabled>近日公開</button>' +
        '<p>公開したら、このページから無料で遊べるようになります。</p></section>';
    }
    return '<section class="play-box" aria-label="遊ぶ"><a class="btn btn-lamp" href="' + u(w.playUrl) + '">無料で遊ぶ</a>' +
      '<p>登録やダウンロードは不要です。ボタンを押すと、このままブラウザで始まります。途中でやめても、次は続きから遊べます。</p></section>';
  }
  function mountWork() {
    var id = workId();
    var w = WORKS.filter(function (x) { return x.id === id; })[0];
    var host = document.getElementById('work');
    if (!host) return;
    if (!w) {
      host.innerHTML = '<div class="lost"><h1>作品が見つかりません</h1><p>URLが変わったか、公開を終えた可能性があります。</p>' +
        '<div class="btn-row"><a class="btn btn-lamp" href="' + u('index.html#works') + '">作品一覧を見る</a></div></div>';
      return;
    }
    var done = cleared();
    var soon = w.status === 'soon', paid = w.status === 'paid';
    var env = paid
      ? 'パソコン・スマートフォンのブラウザ（Chrome、Safari、Edge、Firefox の最新版）。インストール不要。'
      : 'パソコン・スマートフォンのブラウザ（Chrome、Safari、Edge、Firefox の最新版）。登録・インストール不要。';
    var stream = paid
      ? '<p>無料の第1章は、いつでも自由に配信・実況していただけます。有料の章は、発売から1か月後から配信できます。タイトルか概要欄に「ネタバレ注意」の表記をお願いします。</p>'
      : '<p>配信・実況・動画化は自由です。事前の連絡はいりません。公開から2週間は、最後の謎の手前までの配信をお願いしています。</p>';
    var others = WORKS.filter(function (x) { return x.id !== w.id; })
      .sort(function (a, b) { return ({ free: 0, paid: 1, soon: 2 }[a.status]) - ({ free: 0, paid: 1, soon: 2 }[b.status]); }).slice(0, 3);

    host.innerHTML =
      '<p class="crumbs"><a href="' + u('index.html') + '">ナゾノ灯</a>　／　<a href="' + u('index.html#works') + '">作品一覧</a></p>' +
      '<div class="work-hero"><img src="' + art(w.id) + '" alt="「' + esc(w.title) + '」のイメージイラスト" data-fallback="' + u('assets/art/default.svg') + '">' +
      '<div class="seal' + (soon ? ' muted-seal' : '') + '" aria-hidden="true">' + esc(w.seal) + '</div></div>' +
      '<div class="work-layout"><div class="work-main work-intro">' +
      (paid ? '<span class="kind">製品版・長編</span>' : soon ? '<span class="kind">近日公開</span>' : done[w.id] ? '<span class="kind">クリア済み</span>' : '') +
      '<h1 style="margin-top:12px">' + esc(w.title) + '</h1>' +
      '<p class="catch">' + esc(w.catch) + '</p>' +
      '<p class="desc">' + esc(w.desc) + '</p></div>' +
      '<aside class="aside">' + (paid ? buyBlock(w) : playBlock(w)) + '</aside>' +
      '<div class="work-main work-details"><dl class="dl">' +
      '<dt>プレイ時間</dt><dd>' + esc(w.minutes) + '</dd>' +
      '<dt>難しさ</dt><dd>' + lvHTML(w.level, true) + '</dd>' +
      '<dt>価格</dt><dd>' + (paid ? yen(w.price) + '（税込）／第' + (w.trialChapter || 1) + '章は無料' : soon ? '公開時にお知らせします' : '無料') + '</dd>' +
      '<dt>対応環境</dt><dd>' + env + '</dd>' +
      (soon ? '' : '<dt>セーブ</dt><dd>自動で保存されます（同じ端末・同じブラウザで続きから遊べます）。</dd>') +
      '<dt>タグ</dt><dd><ul class="tags">' + (w.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></dd>' +
      '</dl>' +
      (soon ? '' : '<div class="panel note"><h2 style="font-size:17px;font-weight:700">配信・実況について</h2>' + stream +
      '<p><a href="' + u('streaming.html') + '">配信・実況ガイドラインを読む</a></p></div>') +
      '</div></div>' +
      '<section class="others" aria-labelledby="others-h"><div class="sec-head"><h2 id="others-h">ほかの作品</h2>' +
      '<a class="btn btn-secondary" href="' + u('index.html#works') + '">作品一覧を見る</a></div>' +
      '<div class="grid">' + others.map(function (x) { return card(x, done); }).join('') + '</div></section>';

    var b = document.getElementById('buy-site');
    if (b && storeReady()) {
      b.addEventListener('click', function () {
        var msg = document.getElementById('buy-msg');
        var label = b.innerHTML;
        b.disabled = true;
        b.innerHTML = '<span><span class="spinner" aria-hidden="true"></span>　決済ページを準備しています</span>';
        msg.className = ''; msg.textContent = '';
        Promise.resolve().then(function () { return window.NazoStore.buy(w.product || w.id); })
          .catch(function () {
            msg.className = 'notice notice-error';
            msg.textContent = '決済ページを開けませんでした。通信状況を確かめて、もう一度「サイトで購入」を押してください。続く場合はお問い合わせください。';
          })
          .then(function () { b.disabled = false; b.innerHTML = label; });
      });
    }
  }

  /* ---------- 起動 ---------- */
  function boot() {
    mountChrome();
    mountContact();
    var page = document.body.getAttribute('data-page');
    if (page === 'home') mountHome();
    if (page === 'work') mountWork();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.NazoSite = { root: ROOT, url: u };
})();
