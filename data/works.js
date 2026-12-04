/* ナゾノ灯 作品カタログ（サイト全体の唯一のデータ源）
   作品を増やすときは、この配列に1件足すだけでトップ・一覧・作品ページに反映される。 */
window.NAZO_SITE = {
  name: 'ナゾノ灯',
  url: 'https://yoshitetsusuzuki.github.io/nazonoakari/',
  contactEmail: '［要記入：お問い合わせ用メールアドレス］',
  // 決済サーバー（Cloudflare Worker）のURL。未設定のあいだはサイト内決済ボタンを「準備中」にして BOOTH へ案内する
  storeApi: '',
};

window.NAZO_WORKS = [
  {
    id: 'yuki', status: 'paid', seal: '雪', paper: '#d8cdb2',
    title: '雪の山荘、最後の招待状',
    catch: '招待客は六人。届いた招待状は、七通。',
    desc: '吹雪で閉ざされた山荘に集められた六人の招待客。ひとり分多い招待状は、誰のためのものなのか。証言と手がかりをつなぎ合わせて真相に迫る、本格推理の謎解きノベル。',
    minutes: '全編 約2〜3時間（第1章 約30分は無料）', level: 3,
    tags: ['推理', '本格', 'クローズドサークル', '製品版'],
    price: 1800, product: 'yuki', trialChapter: 1,
    boothUrl: '［要記入：BOOTHの商品ページURL］',
    playUrl: 'games/yuki/index.html', page: 'works/yuki.html',
  },
  {
    id: 'shiori', status: 'free', seal: '時', paper: '#cfae7a',
    title: '止まった時計と、シオリの宝物',
    catch: '少女は、ずっと誰かを待っていた。',
    desc: '夕暮れの書斎で目を覚ますと、そこには「ある人」を待ち続ける少女・シオリがいた。部屋に残された手がかりから謎を解き、止まった時計の秘密を解き明かす、泣ける謎解きノベル。',
    minutes: '約15分', level: 2,
    tags: ['泣ける', '短編', '洋館'],
    price: 0, playUrl: 'games/shiori/index.html', page: 'works/shiori.html',
  },
  {
    id: 'shuden', status: 'free', seal: '駅', paper: '#c9b8d4',
    title: '終電と七つの駅',
    catch: '真夜中の終電は、存在しない駅に止まりはじめた。',
    desc: '深夜、うたた寝から目覚めると、終電は見知らぬ駅ばかりに停車していた。車内に残された手がかりから、この電車の行き先を突き止める、少し不思議な謎解きノベル。',
    minutes: '約20分', level: 2,
    tags: ['不思議', '夜', '電車'],
    price: 0, playUrl: 'games/shuden/index.html', page: 'works/shuden.html',
  },
  {
    id: 'neko', status: 'free', seal: '猫', paper: '#b8c4a8',
    title: 'ねこの町の失くしもの',
    catch: '町じゅうの猫に聞いて、なくした鈴を探そう。',
    desc: '大切な鈴をなくした少女と一緒に、猫たちの話を聞きながら町を歩く。はじめての人でも楽しめる、やさしい謎解きノベル。',
    minutes: '約10分', level: 1,
    tags: ['やさしい', 'はじめての人に', '猫'],
    price: 0, playUrl: 'games/neko/index.html', page: 'works/neko.html',
  },
  {
    id: 'capsule', status: 'free', seal: '校', paper: '#d9b3ad',
    title: '放課後タイムカプセル',
    catch: '十年前の自分から届いた、なぞなぞだらけの手紙。',
    desc: '母校の取り壊しを前に掘り出したタイムカプセル。中に入っていたのは、十年前の自分たちが仕掛けた謎だった。幼なじみと一緒に解き進める、青春の謎解きノベル。',
    minutes: '約15分', level: 1,
    tags: ['青春', '学校', 'やさしい'],
    price: 0, playUrl: 'games/capsule/index.html', page: 'works/capsule.html',
  },
  {
    id: 'shinkai', status: 'free', seal: '海', paper: '#b9c7d6',
    title: '深海図書館の暗号',
    catch: '沈んだ図書館に残された、最後の司書の伝言。',
    desc: '海の底に眠る、三十年前に閉じられた図書館。そこでは案内係の人工知能が、ひとりきりで本を守り続けていた。祖母が遺した一枚の貸出カードを手に、最後の司書が仕掛けた暗号を読み解く、上級者向けの謎解きノベル。',
    minutes: '約30分', level: 3,
    tags: ['暗号', '上級者向け', '深海', '図書館'],
    price: 0, playUrl: 'games/shinkai/index.html', page: 'works/shinkai.html',
  },
];
