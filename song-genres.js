// 公開ページと管理画面で同一の絞り込みを使う。保存する主ジャンルは一つ。
(function () {
  'use strict';
  var labels=["J-POP","アニソン","ボカロ","アイドル曲","K-POP","VTuber","歌い手","洋楽","演歌","その他"];
  // UTAEMOの歌手別ルール。曲が未収録の場合や読み込み前も絞り込めるようにする。
  var EXTRA_GENRE_ARTISTS={
    'K-POP': new Set([
      'BIGBANG', 'D-LITE(from BIGBANG)', 'TWICE', 'BoA',
      'KyoungSeo', 'UNIS',
    ]),
    'VTuber': new Set([
      '湊あくあ', 'にじさんじ', 'にじさんじ〔ChiroNoiR(叶、葛葉)〕', '猫又おかゆ',
      '星街すいせい', '宝鐘マリン', '不破湊', 'ROF-MAO',
      '甲斐田晴', 'しぐれうい', 'いずれ菖蒲か杜若', 'HoneyWorks feat.星川サラ',
      'カグラナナ', 'ぼっちぼろまる',
    ]),
    '歌い手': new Set([
      'Ado', 'jon-YAKITORY feat. Ado', 'Eve', 'まふまふ',
      'After the Rain [そらる×まふまふ]', '天月-あまつき-', 'ウォルピスカーター', '96猫',
      'Gero', 'ぱなまん', 'めいちゃん', 'いれいす',
      'すとぷり', 'ころん', '莉犬', '浦島板田船', '浦島坂田船',
      '超学生', 'EVO+', '夏代孝明', 'まじ娘',
      'majiko', 'ナノ', 'れをる', '吉乃',
      'シユイ', '9Lana', 'Akie秋絵', 'リリぴ',
      'HoneyWorks feat.kotoha', 'yama', 'ロクデナシ', 'Royal Scandal',
      'P丸様。', 'やなぎなぎ', '佐香智久',
    ]),
  };
  // 曲の再登録でIDが変わっても照合できるよう、元の曲名と歌手の組で追加分類を引く。
  // キー表記・空白の違いだけを吸収し、同名の別歌手には適用しない。
  function key(title,artist){
    var t=String(title||'').normalize('NFKC').replace(/\(\s*(?:キー\s*)?[+−-]\s*\d+\s*\)/g,'');
    return JSON.stringify([t,String(artist||'').normalize('NFKC')]).replace(/\s/g,'').toLowerCase();
  }
  var secondary=new Map();
  [
    ["Beautiful world","宇多田ヒカル",["J-POP"]],
    ["believe","Folder5",["J-POP","アイドル曲"]],
    ["Bling‐bang-bang","Creepy Nuts",["J-POP"]],
    ["Butter-fly","和田光司",["J-POP"]],
    ["COLORS","FLOW",["J-POP"]],
    ["crossing field","LiSA",["J-POP"]],
    ["Cry Baby","Official髭男dism",["J-POP"]],
    ["Departures〜あなたにおくるアイの歌〜","EGOIST",["J-POP"]],
    ["GO!!!","FLOW",["J-POP"]],
    ["My Dearest","supercell",["J-POP"]],
    ["only my railgun","fripSide",["J-POP"]],
    ["Rising Hope","LiSA",["J-POP"]],
    ["secret base〜君がくれたもの〜","ZONE",["J-POP"]],
    ["Snow halation","μ's",["アイドル曲"]],
    ["This game","鈴木このみ",["J-POP"]],
    ["アイドル","YOASOBI",["J-POP"]],
    ["アンインストール","石川智晶(石川千亜紀)",["J-POP"]],
    ["うたかた花火","supercell",["J-POP"]],
    ["オトナブルー","新しい学校のリーダーズ",["アイドル曲"]],
    ["かわいいだけじゃだめですか？","CUTIE STREET",["J-POP"]],
    ["キューティーハニー","倖田來未",["アニソン"]],
    ["コネクト","ClariS",["J-POP"]],
    ["シル・ヴ・プレジデント","P丸様。",["J-POP"]],
    ["スイートマジック","Junky",["歌い手"]],
    ["星間飛行","ランカ・リー",["アイドル曲"]],
    ["そばかす","JUDY AND MARY",["J-POP"]],
    ["タッチ","岩崎良美",["J-POP"]],
    ["なんでもないや(movie ver.)","RADWIMPS",["J-POP"]],
    ["バラライカ","月島きらり sterling 久住小春(モーニング娘。)",["アイドル曲"]],
    ["バレンタイン・キッス","国生さゆり with おニャン子クラブ",["J-POP"]],
    ["ビビデバ","星街すいせい",["J-POP"]],
    ["ヒロイン育成計画feat.涼海ひより(CV水瀬いのり)","HoneyWorks",["J-POP"]],
    ["ファンサ","mona(CV:夏川椎菜)",["J-POP","アニソン"]],
    ["ブラック★ロックシューター","supercell",["アニソン"]],
    ["ヘビーローテーション","AKB48",["J-POP"]],
    ["もぎゅっと゛love゛で接近中！","μ's",["アイドル曲"]],
    ["ユメノトビラ","μ's",["アイドル曲"]],
    ["ロメオ","浦島坂田船",["ボカロ"]],
    ["わたしの一番かわいいところ","FRUITS ZIPPER",["J-POP"]],
    ["ワンルームシュガーライフ","ナナヲアカリ",["J-POP"]],
    ["嘘","シド",["J-POP"]],
    ["炎","LiSA",["J-POP"]],
    ["怪物","YOASOBI",["J-POP"]],
    ["革命道中-On The away-","アイナ・ジ・エンド",["J-POP"]],
    ["完璧ぐ〜のね","渡り廊下走り隊",["J-POP","アニソン"]],
    ["金曜日のおはよう","Gero",["J-POP","ボカロ"]],
    ["空色デイズ","中川翔子",["J-POP"]],
    ["君じゃなきゃダメみたい","オーイシマサヨシ",["J-POP"]],
    ["君の知らない物語","supercell",["J-POP"]],
    ["月光花",null,["J-POP"]],
    ["限界突破×サバイバー","氷川きよし",["J-POP"]],
    ["光","宇多田ヒカル",["アニソン"]],
    ["光るなら","Goose house",["J-POP"]],
    ["甲賀忍法帖","陰陽座",["J-POP"]],
    ["紅蓮華","LiSA",["J-POP"]],
    ["最上級にかわいいの！","超ときめき♡宣伝部",["J-POP"]],
    ["残酷な天使のテーゼ","高橋洋子",["J-POP"]],
    ["粛清！！ロリ神レクイエム☆","しぐれうい",["J-POP"]],
    ["世界は恋に落ちている","CHiCO with HoneyWorks",["J-POP","ボカロ"]],
    ["星間飛行","ランカ・リー＝中島愛",["アイドル曲"]],
    ["赤いスイートピー","松田聖子",["J-POP"]],
    ["絶対アイドル辞めないで","=LOVE",["J-POP"]],
    ["超最強","超ときめき♡宣伝部",["J-POP"]],
    ["桃色片想い","松浦亜弥",["J-POP"]],
    ["風になる","つじあやの",["J-POP"]],
    ["夢であるように","DEEN",["アニソン"]],
    ["勇気100%","光GENJI",["J-POP","アイドル曲"]],
    ["恋するフォーチュンクッキー","AKB48",["J-POP"]],
    ["それは僕たちの奇跡","μ's",["アイドル曲"]],
    ["とくベチュ、して","＝LOVE",["J-POP"]],
    ["美少女無罪♡パイレーツ","宝鐘マリン",["J-POP"]],
    ["グリズリーに襲われたら♡","神宿",["J-POP"]],
    ["アムリタ","牧野由依",["J-POP"]],
    ["学園天国","小泉今日子",["J-POP"]],
    ["アナタボシ","MilkyWay",["J-POP","アイドル曲"]]
  ].forEach(function(row){secondary.set(key(row[0],row[1]),row[2]);});

  window.shiiSongGenres=function(song,automatic){
    var artist=song.originalArtist==null?song.artist:song.originalArtist;
    var genres=new Set();
    if(song.tag) genres.add(song.tag);
    (automatic||[]).forEach(function(g){
      if(labels.indexOf(song.tag)<0 || Object.prototype.hasOwnProperty.call(EXTRA_GENRE_ARTISTS,g)) genres.add(g);
    });
    Object.keys(EXTRA_GENRE_ARTISTS).forEach(function(g){
      if(EXTRA_GENRE_ARTISTS[g].has(artist)) genres.add(g);
    });
    var more=secondary.get(key(song.originalTitle||song.title,artist));
    if(more) more.forEach(function(g){genres.add(g);});
    return Array.from(genres);
  };
})();
