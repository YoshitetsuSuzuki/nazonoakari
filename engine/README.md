# ナゾノ灯 ゲームエンジン 作者ガイド

ナゾノ灯の謎解きノベルは、すべてこの共通エンジンで動く。作品ごとに書くのは `game.js`（シナリオと絵）だけ。
見本は `games/shiori/game.js`（完成済みの作品）。迷ったらこれを真似ること。

## ファイル構成

```
engine/nazo-engine.js   共通エンジン（触らない。直したい点は報告する）
engine/nazo.css         共通スタイル（触らない。作品固有の CSS は game.js の css に書く）
games/<id>/index.html   下の雛形をコピーして title / description だけ変える
games/<id>/game.js      シナリオ・背景・パネル・手がかり帳
```

### index.html 雛形

```html
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>作品名｜ナゾノ灯</title>
<meta name="description" content="ネタバレなしの紹介文（1〜2文）">
<meta property="og:title" content="作品名">
<meta property="og:description" content="ネタバレなしの紹介文">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&family=Zen+Maru+Gothic:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../engine/nazo.css">
</head>
<body>
<script src="../../engine/nazo-engine.js"></script>
<script src="../../js/store.js"></script>   <!-- 有料章がある作品だけ -->
<script src="game.js"></script>
</body>
</html>
```

## game.js の形

```js
Nazo.boot({
  id: 'neko',                         // 作品ID（URL・セーブに使う。英小文字）
  title: 'ねこの町の失くしもの',
  titleHTML: 'ねこの町の<br>失くしもの', // タイトル画面用（改行位置）
  label: '謎解きノベル',
  minutes: '約10分',
  hashtag: 'ねこの町の失くしもの',      // シェア用ハッシュタグ（#なし）
  clearTitle: 'クリア画面の見出し（ネタバレなし）',
  cardTitle: ['ねこの町の', '失くしもの'], // シェア画像のタイトル（1行最大9文字程度）
  workPage: '../../works/neko.html',
  guideline: '../../streaming.html',
  bg: `<svg viewBox="0 0 1600 900">…背景…</svg>`, // 1600x900。画面比で左右が切れるので重要物は x=250〜1350 に
  chara: { name: 'ミオ', hair: 'bob', hairColor: '#6b4a3a', outfit: 'hoodie', outfitColor: '#d98c5f', accent: '#3f6f78', accessory: 'ribbon' },
  hub: 'hub', hubBgm: 'bright',
  css: `/* 作品固有の CSS（パネル用など） */`,
  panels: { map: api => `<div>…</div><div class="cap">キャプション</div>` },
  notes: [ { if: f => f.sawMap, t: '町の地図', p: '説明文', pv: 'map' } ],
  setup(api) {},        // 起動時に1回（背景の動的描画など）
  onReset(api) {},      // 「はじめから」のとき
  onContinue(api) {},   // 「つづきから」のとき（演出状態の復元）
  drawCard(x, time, hints, api) {}, // 任意: シェア画像（1200x630 canvas）に作品固有の絵を足す。右側 x=760〜1140 が空き
  scenes(api) {
    const { N, S, T, fx, jump, when, flags, Audio, showPanel, hidePanel, flash, save, norm, digits } = api;
    return {
      start: [ fx(() => Audio.play('bright')), N('ナレーション'), fx(() => api.showChara()), S('smile', 'セリフ'), jump('hub') ],
      hub: [ fx(() => { hidePanel(); save(); }), { t: 'choice', prompt: 'どうする？', options: [
        { label: '🗺 地図を見る', to: 'map', if: f => !f.solved1 },
      ]} ],
      // …
    };
  },
});
```

## シーンの部品

| 書き方 | 意味 |
|---|---|
| `N('文')` | ナレーション（名前なし） |
| `S('face', '文', 'bounce'|'shake')` | メインキャラのセリフ。face は下の表情名 |
| `T('名前', '文')` | ほかの人物のセリフ（立ち絵の表情は変わらない） |
| `fx(f => { … })` | 処理だけ実行（flags 更新・BGM・演出） |
| `jump('scene')` / `jump(f => f.x ? 'a' : 'b')` | シーン移動 |
| `when(f => 条件, 'thenScene', 'elseScene')` | 分岐 |
| `{ t: 'choice', prompt, options: [{ label, to, if }] }` | 選択肢。`if` で出し分け |
| `{ t: 'input', id, prompt, check, near, hints, wrong, ok, back?, noBack?, inputmode? }` | 答えの入力（下記） |
| `{ t: 'paywall', product, chapter, next, title, text }` | 有料章の扉（製品版の作品だけ） |
| `{ t: 'clear' }` | クリア画面へ |

シェア画像の背景色は `cardTop` / `cardBottom`（色コード）で変えられる。

テキスト中の `\n` は改行。1回の表示は2行・1行30字程度まで。

### 入力（謎）ノード

```js
{ t: 'input', id: 'q1', prompt: '答えは？（ひらがなで）',
  check: a => norm(a) === 'ひきだし',                     // 正解判定。表記ゆれを広く許す
  near: a => norm(a) === 'しきだひ' ? ['think', '惜しい時の一言'] : null, // 任意: [表情, セリフ]
  hints: ['ヒント1（方向）', 'ヒント2（手順）', 'ヒント3（ほぼ答え）'],     // 必ず3段階
  wrong: ['ちがうみたい……。', '別の答え'],
  ok: 'q1ok',          // 正解後のシーン
  back: 'hub',         // 「戻る」の行き先（省略時は hub）
}
```

- `norm(s)`: 全角半角・カタカナ→ひらがな・空白や記号を除去して小文字化。漢字は変換しないので、漢字の答えは `check` で別途許す
- `digits(s)`: 数字だけ取り出す
- ヒントと間違い時のセリフはメインキャラが話す（キャラなしの作品は名前なし）

## 使える表情（face）

`normal` `smile` `surprise` `worry` `think` `sad` `eerie`（不穏・光のない目） `tearsmile`（涙の笑顔）

## キャラ立ち絵（chara）

`charaSVG` のパーツ組み合わせ。

| 項目 | 値 |
|---|---|
| hair | `long` `bob` `short`（男の子にも） `pony`（ポニーテール） |
| hairColor / outfitColor / accent / skin | 色コード |
| outfit | `sailor` `blazer`（ネクタイ） `coat` `hoodie` |
| accessory | `clip` `ribbon` `glasses` `none` |

立ち絵の CSS クラス（`api.chara.classList`）: `show`（表示） `ghost`（半透明） `vanish`（消える）。
画面全体: `api.memory(true)` でセピアの回想、`false` で戻す。`flash()` で白く光る演出。

## 音（すべて自動生成・素材不要）

- BGM: `Audio.play('mystery' | 'tense' | 'ending' | 'bright' | 'night')`、`Audio.play(null)` で止める
- 効果音: `Audio.sfx('correct' | 'wrong' | 'unlock' | 'select' | 'tick')`
- 旋律: `Audio.seq([72, 76, 79], 0.6, 'box' | 'harm')`（MIDI番号, 間隔秒, オルゴール/ハーモニカ）

## パネル（手がかりの絵）

`panels: { key: api => 'HTML' }` を定義し、`showPanel('key')` で画面上部に出す（`hub` に戻ると `hidePanel()`）。背の低い画面では、パネルが入力欄（入力中でなければテキスト欄）に重ならないよう、エンジンが高さを自動で抑えてパネル内をスクロールにする。解くのに必要な情報はパネルの上のほうに置くとよい。
手がかり帳（`notes`）でも `pv: 'key'` で同じ絵を再表示できる。謎の材料は必ず手がかり帳で見返せるようにすること。
共通クラス: `.shelf .book .tt`（本棚）、`.lock .dial`（ダイヤル錠）、`.cap`（キャプション）。

## 有料章（製品版の作品だけ）

無料の章の最後に置く:

```js
{ t: 'paywall', product: 'yuki', chapter: 2, next: 'ch2_start', title: '第2章 ○○', text: '続きは製品版で遊べます。' }
```

- 購入済みなら `NazoStore.loadChapter('yuki', 2, 'yuki')` が有料サーバーから第2章のファイルを読み込み、`next` に進む
- 未購入なら購入画面を出す（進み具合は保存される）
- 有料章のファイルは公開サイトに置かない。`server/content/<id>/ch<N>.js` に置き、中身はこう書く:

```js
Nazo.extend({
  scenes: api => { const { N, S, fx, jump } = api; return { ch2_start: [ … ] }; },
  notes: [ … ],
  panels: { … },
  css: `/* この章だけで使う CSS（任意） */`,
});
```

章ファイルが読み込み済みかは `api.hasScene('ch3_start')` で調べられる。

## 動作確認のしかた（画面なしの Chrome で自動プレイ）

`file://` の確認用 HTML をスクラッチ領域に作り、エンジンと game.js を絶対パスで読み込み、`Nazo.debug` で進める。

```html
<script src="file:///Users/yoshitetsu/謎解き/engine/nazo-engine.js"></script>
<script src="file:///Users/yoshitetsu/謎解き/games/<id>/game.js"></script>
<script>
(async () => {
  const D = Nazo.debug, $ = id => document.getElementById(id), sleep = ms => new Promise(r => setTimeout(r, ms)), log = [];
  window.onerror = m => log.push('ERR ' + m);
  const until = async () => { for (let k = 0; k < 80; k++) { if ($('choices').classList.contains('on') || $('inputUI').classList.contains('on') || D.mode === 'idle') return; D.finishType(); D.advance(); await sleep(5); } log.push('STUCK ' + D.pos.scene + ':' + D.pos.i); };
  const pick = async t => { const b = [...$('choices').querySelectorAll('button')].find(b => b.textContent.includes(t)); if (!b) return log.push('NOOPT ' + t); b.click(); await until(); };
  const ans = async v => { $('answer').value = v; $('inputUI').requestSubmit(); await sleep(10); if (!$('inputUI').classList.contains('on')) await until(); else log.push('rejected ' + v); };
  $('startBtn').click(); await until();
  // await pick('…'); await ans('…'); …
  document.body.setAttribute('data-log', log.join(' || '));
})();
</script>
```

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --allow-file-access-from-files \
  --user-data-dir=<scratch>/prof --virtual-time-budget=60000 --dump-dom "file://<scratch>/test.html" | grep -o 'data-log="[^"]*"'
```

スクリーンショットは `--window-size=1280,720 --screenshot=<scratch>/x.png`。スマホ幅は headless の window-size が効かないことがあるため、375px 幅の iframe に入れて撮る。iframe の中ではエンジンが表示を止める（他サイトへの埋め込み対策）ので、確認用ページでは読み込み前に `window.NAZO_ALLOW_EMBED = true` を設定する。選択肢の形でヒントを出すときは `api.useHint()` でヒント回数に数える。撮った画像は必ず目で確認する。
`node --check games/<id>/game.js` で構文チェックも行う。同じ Chrome プロフィールで何度も撮ると古い game.js が使われることがあるので、確認用ページでは `game.js?v=<時刻>` のように読み込むか、プロフィールを変える。

## 作品づくりのルール

- 日本語。ネタバレ（結末・答え）をタイトル・紹介文・最初の画面に出さない
- 謎は「材料が全部画面か手がかり帳にあり、ひらめけば解ける」フェアなものにする。運や外部知識に頼らない
- 謎ごとにヒント3段階、表記ゆれを広く正解に、惜しい答えには `near` で反応
- 1作品に謎3〜5問。前半はやさしく、後半で物語と結びつく謎を置く
- 物語は「1行で説明できる仕掛け」と「人に話したくなる結末」を持つ（実況・SNSで広がるように）
- 実在の作品・人物・企業の名前や絵柄を使わない


## 答え判定の注意（点検で多かった穴）

- `check` を「正解の語を含めば正解」（`includes`）にしない。候補を全部並べた入力や「〜じゃない」が通ってしまう。
- 表記をそろえた（`norm` など）うえで完全一致にし、「です」「答えは〜」など自然な言い足しだけを許す。
- 漢字の別候補（例：菊・薔薇）は、かなに直してから判定する。
- 確認はスマホ幅 375×667（背の低い画面）でも行う。
