/* ナゾノ灯 ストア（ブラウザ側）— window.NazoStore
 *
 *   NazoStore.hasAccess(product)                 この端末に購入済みライセンスがあるか（同期）
 *   NazoStore.buy(product, {returnUrl, alert})   Stripe の決済ページへ移動（失敗時は日本語 message 付きで reject）
 *   NazoStore.loadChapter(product, chapter, id)  有料章を読み込んで実行（Promise）
 *   NazoStore.claim(sessionId)                   購入完了ページ用：ライセンスを受け取って保存
 *   NazoStore.restoreByCode(code)                購入コードで復元
 *   NazoStore.requestRestoreEmail(email)         復元リンクをメールで受け取る
 *   NazoStore.licenses()                         この端末のライセンス一覧
 *   NazoStore.config()                           サーバーの公開設定（メール復元が使えるか など）
 *
 * 決済サーバーのURLは data/works.js の NAZO_SITE.storeApi が正。
 * ゲーム画面のように works.js を読み込んでいないページでは、このファイルの場所から ../data/works.js を自動で読みに行く。
 * それでも見つからないときだけ、下の DEFAULT_STORE_API を使う。
 */
(function () {
  'use strict';

  // 予備の決済サーバーURL（通常は空のままでよい。data/works.js の storeApi を設定すること）
  var DEFAULT_STORE_API = '';

  var LS_KEY = 'nazo-licenses';
  var RETURN_KEY = 'nazo-buy-return';
  var TIMEOUT = 20000;
  var scriptSrc = document.currentScript && document.currentScript.src;
  var loaded = {};      // 読み込み済みの章（product/chapter）
  var configPromise = null;

  function StoreError(code, message, status) {
    var e = new Error(message);
    e.name = 'NazoStoreError'; e.code = code; e.status = status || 0;
    return e;
  }

  /* ---------- ライセンスの保存 ---------- */
  function readAll() {
    try { var v = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
  }
  function writeAll(v) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  function decodePayload(token) {
    try {
      var p = String(token).split('.');
      if (p.length !== 3 || p[0] !== 'v1') return null;
      var s = p[1].replace(/-/g, '+').replace(/_/g, '/');
      var bin = atob(s + '==='.slice((s.length + 3) % 4));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return null; }
  }
  function saveLicense(data) {
    var payload = data && typeof data.token === 'string' && /^[a-z0-9][a-z0-9_-]{0,31}$/.test(String(data.product)) ? decodePayload(data.token) : null;
    if (!payload || payload.p !== data.product) throw StoreError('bad_response', 'サーバーから受け取った購入情報が正しくありません。もう一度お試しください。');
    var all = readAll();
    all[data.product] = { token: data.token, code: data.code || (all[data.product] && all[data.product].code) || null, savedAt: Date.now() };
    // 保存できなくても購入コードは画面に出せるよう、例外にせず saved:false で返す
    var saved = writeAll(all);
    return { product: data.product, code: all[data.product].code, token: data.token, saved: saved };
  }
  function getLicense(product) {
    var l = readAll()[product];
    if (!l || typeof l.token !== 'string') return null;
    var p = decodePayload(l.token);
    return p && p.p === product ? l : null;
  }

  /* ---------- 決済サーバーのURL ---------- */
  function currentApi() {
    var s = window.NAZO_SITE && window.NAZO_SITE.storeApi;
    return String(s || window.NAZO_STORE_API || DEFAULT_STORE_API || '').replace(/\/+$/, '');
  }
  var siteLoading = null;
  function ensureSite() {
    if (window.NAZO_SITE || !scriptSrc) return Promise.resolve();
    if (!siteLoading) {
      siteLoading = new Promise(function (resolve) {
        var s = document.createElement('script');
        s.src = new URL('../data/works.js', scriptSrc).href;
        s.onload = s.onerror = function () { resolve(); };
        document.head.appendChild(s);
      });
    }
    return siteLoading;
  }
  function api() {
    return ensureSite().then(function () {
      var base = currentApi();
      if (!base) throw StoreError('not_configured', 'サイト内決済はただいま準備中です。お手数ですが、BOOTH 版をご利用いただくか、準備完了までお待ちください。');
      return base;
    });
  }

  /* ---------- 通信 ---------- */
  function request(path, opts) {
    opts = opts || {};
    return api().then(function (base) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT) : null;
      var init = { method: opts.method || 'GET', headers: {}, signal: ctrl ? ctrl.signal : undefined, cache: 'no-store' };
      if (opts.body !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(opts.body); }
      if (opts.token) init.headers.Authorization = 'Bearer ' + opts.token;
      return fetch(base + path, init).then(function (res) {
        if (timer) clearTimeout(timer);
        return (opts.raw ? res.text() : res.json()).catch(function () { return null; }).then(function (data) {
          if (res.ok && data !== null) return data;
          if (opts.raw && !res.ok) { try { data = JSON.parse(data); } catch (e) { data = null; } }
          var msg = data && data.message ? data.message : 'サーバーでエラーが起きました（' + res.status + '）。時間をおいて、もう一度お試しください。';
          throw StoreError(data && data.error || 'http_' + res.status, msg, res.status);
        });
      }, function (err) {
        if (timer) clearTimeout(timer);
        if (err && err.name === 'AbortError') throw StoreError('timeout', '通信に時間がかかりすぎています。電波の良いところで、もう一度お試しください。');
        throw StoreError('network', '決済サーバーに接続できませんでした。インターネット接続を確認して、もう一度お試しください。');
      });
    });
  }

  /* ---------- 公開API ---------- */
  function hasAccess(product) { return !!getLicense(product); }

  function licenses() {
    var all = readAll(), out = [];
    Object.keys(all).forEach(function (k) {
      var l = getLicense(k); if (!l) return;
      var p = decodePayload(l.token);
      out.push({ product: k, code: l.code || null, issuedAt: p && p.iat ? p.iat * 1000 : null, savedAt: l.savedAt || null });
    });
    return out;
  }

  function buy(product, opts) {
    opts = opts || {};
    var ret = safeReturnUrl(opts.returnUrl);
    try { if (ret) sessionStorage.setItem(RETURN_KEY, ret); } catch (e) {}
    try { if (ret) localStorage.setItem(RETURN_KEY, ret); } catch (e) {}
    return request('/api/checkout', { method: 'POST', body: { product: product } }).then(function (data) {
      if (!data.url || !/^https:\/\/checkout\.stripe\.com\//.test(data.url)) throw StoreError('bad_response', '決済ページを開けませんでした。時間をおいて、もう一度お試しください。');
      location.href = data.url;
      return data;
    }).catch(function (e) {
      if (opts.alert) alert(e.message); // 既定では呼び出し側が e.message を表示する
      throw e;
    });
  }

  function claim(sessionId) {
    return request('/api/claim?session_id=' + encodeURIComponent(sessionId)).then(saveLicense);
  }
  function restoreByCode(code) {
    return request('/api/restore', { method: 'POST', body: { code: String(code || '') } }).then(saveLicense);
  }
  function requestRestoreEmail(email) {
    return request('/api/restore-email', { method: 'POST', body: { email: String(email || '') } });
  }
  function config() {
    if (!configPromise) configPromise = request('/api/config').catch(function (e) { configPromise = null; throw e; });
    return configPromise;
  }

  function runScript(code) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
      var s = document.createElement('script');
      var failed = null;
      var onErr = function (ev) { if (ev.filename === url) failed = ev.error || new Error(ev.message); };
      window.addEventListener('error', onErr);
      s.src = url;
      s.onload = function () {
        window.removeEventListener('error', onErr); URL.revokeObjectURL(url); s.remove();
        if (failed) { console.error(failed); reject(StoreError('script_error', '製品版のデータを実行できませんでした。ページを再読み込みしてお試しください。')); }
        else resolve();
      };
      s.onerror = function () {
        window.removeEventListener('error', onErr); URL.revokeObjectURL(url); s.remove();
        reject(StoreError('script_error', '製品版のデータを読み込めませんでした。ページを再読み込みしてお試しください。'));
      };
      document.head.appendChild(s);
    });
  }

  // 指定の章までを順に読み込む（途中の章から再開したとき、前の有料章も必要になるため）
  function loadChapter(product, chapter, gameId) {
    var n = Number(chapter), chain = Promise.resolve();
    for (var c = 2; c <= n; c++) (function (c) { chain = chain.then(function () { return loadOne(product, c, gameId); }); })(c);
    return chain;
  }
  function fetchChapter(product, chapter, token) {
    return request('/api/content/' + encodeURIComponent(product) + '/' + encodeURIComponent(chapter), { token: token, raw: true });
  }
  function loadOne(product, chapter, gameId) {
    var key = product + '/' + chapter;
    if (loaded[key]) return loaded[key];
    var lic = getLicense(product);
    if (!lic) return Promise.reject(StoreError('no_license', 'この作品の購入情報がこの端末にありません。購入済みの方は「購入コードで復元」をお試しください。'));
    var p = fetchChapter(product, chapter, lic.token)
      .catch(function (e) {
        // ライセンスの有効期限切れ：保存してある購入コードで取り直して（サーバーが返金の有無を確認し直す）、1回だけやり直す
        if (e.code !== 'expired') throw e;
        if (!lic.code) { forget(product); throw e; }
        return restoreByCode(lic.code).then(function (fresh) {
          if (fresh.product !== product) throw StoreError('bad_response', 'サーバーから受け取った購入情報が正しくありません。購入コードで復元してください。');
          return fetchChapter(product, chapter, fresh.token);
        });
      })
      .then(runScript)
      .catch(function (e) {
        delete loaded[key];
        // 署名が通らない・失効した・期限切れで更新できないライセンスは消して、復元をうながす
        if (e.code === 'invalid_token' || e.code === 'refunded' || e.code === 'wrong_product' || e.code === 'expired') forget(product);
        throw e;
      });
    loaded[key] = p;
    return p;
  }

  function forget(product) { var all = readAll(); delete all[product]; writeAll(all); }

  // 戻り先は「このサイトの中（store.js と同じ場所の1つ上のフォルダ以下）」の http(s)/file の URL だけ。
  // 同じ github.io オリジンの別リポジトリ・よそのサイト・javascript: などは捨てる
  function siteBase() {
    try { return new URL('../', scriptSrc || location.href).href; } catch (e) { return null; }
  }
  function safeReturnUrl(u) {
    if (!u) return null;
    try {
      var x = new URL(String(u), location.href), base = siteBase();
      if (!/^(https?|file):$/.test(x.protocol) || x.protocol !== location.protocol) return null;
      if (!base || x.href.indexOf(base) !== 0) return null;
      return x.href;
    } catch (e) { return null; }
  }
  function takeReturnUrl() {
    var v = null;
    try { v = sessionStorage.getItem(RETURN_KEY) || localStorage.getItem(RETURN_KEY); sessionStorage.removeItem(RETURN_KEY); localStorage.removeItem(RETURN_KEY); } catch (e) {}
    return safeReturnUrl(v);
  }

  window.NazoStore = {
    version: 1,
    hasAccess: hasAccess,
    buy: buy,
    loadChapter: loadChapter,
    claim: claim,
    restoreByCode: restoreByCode,
    requestRestoreEmail: requestRestoreEmail,
    licenses: licenses,
    config: config,
    isConfigured: function () { return ensureSite().then(function () { return !!currentApi(); }); },
    takeReturnUrl: takeReturnUrl,
    safeReturnUrl: safeReturnUrl,
    forget: forget,
  };
})();
