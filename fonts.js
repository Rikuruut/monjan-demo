// 字体は 字の組ごとの小さなファイルに 分かれていて、初めて出た字の分だけ あとから読まれる。
// 出たとたんに 一瞬だけ ちがう字体で見えないように、これから出る字の分を 先に読む。
//   monjanFonts("site" | "phone" | "battle", 待つ長さ) … 読めた・待つ長さが過ぎた の早いほうで 終わる。読めなくても 進む
(() => {
  const TITLE = '400 40px "Dela Gothic One"';
  const BODY = ["500", "800"].map((weight) => weight + ' 40px "M PLUS Rounded 1c"');
  const LETTERS = {site: "()-./01234568:<=>?ABEKLMOPRSUX[]_abcdefghijklmnopqrstuvwxyz|×…、。あいうかがきぎくぐけげこごさしじすせそぞただっつてでとどなにねのはばひびへべほまみめもゃやよらりるれわをんァアイウオカガキクゲコザシスゾタチットドバパヒビピフブプベホボマムモャュラルワン・ー一世中会体何作信僕光入全切初前力動勝印右合同回固場大好始守定密少展崩左度当待意戦戻手打押挑振撃撮放明最次歯毛気水決注浸版物現生用界相矢破示秘空突絵翼背色草虹見覚解誕説読負起超身迫逃通連遊選醒金閉開限風飛験黄鼻！？", phone: "#$%(),-./0123456789:;<=>?ABEFILMNPRSUXY[]_abcdefghijklmnoprstuvwxyz{|}×…、。「」あいうかがきぎくけげこごさしじすせそぞただちっつてでとなにねのはばひびふへまみめもゃやよらりるれをんァアイウオカガキクゲコザシスゾタチットドバパピフブプベホマムモャュラリルワン・ー一上世中会体何作僕切力動勝合回固場大始守密展崩当後必意戦手打技押挑振撃撮攻最次歯殺毛気水決注浸版物生用画界相示秘絵背草覚誕負起身迫逃連選醒長閉面音風験鼻！？", battle: "!#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~×…←→▶◀★⚠、。「」あいうえおかがきぎくけこごさしじすずせそぞただちっつてでとどなにぬねのはばぱひびふぶへほぼぽまみむめもゃやよらりるれろわをんァアイウェエオカキクグゲコゴサザシジスソタダチットドナバパヒビピフブプペホボマミムメモャヤュユョラリルロン・ー一上世中了互人今付伏伝体何作使保倒備充入全再写処出分利前割動勝半号合同名品回場増士声多大失始完定対封少展山工度引張強待後復必応成戦戻房手打技押持挑捨接撃撮操攻敗数方明時替最本札材来枚果棒楽次止残殺気水決浮済減満準火版物王現理生用画界留番痛発目直相真着示称種粘素終組結絵続緒練習自行表補見試説読負起車転込近返逆連進遊選部鎖閉開間闘面音頑類験高鳴！（）＋：？"};   // プログラムの中に書いてある字(demo/build.py が 集めて入れる)

  // ページに もう書いてある字(まだ隠れている画面も)を、その場所の字体ごとに
  function written() {
    const words = new Map();
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const text = walk.currentNode.data.trim();
      const parent = walk.currentNode.parentElement;
      if (!text || parent.closest("script,style")) continue;
      const { fontFamily, fontWeight } = getComputedStyle(parent);
      const font = `${fontWeight} 40px ${fontFamily.split(",")[0]}`;
      words.set(font, (words.get(font) || "") + text);
    }
    return words;
  }

  window.monjanFonts = (page, limit = 4000) => {
    if (!document.fonts?.load) return Promise.resolve();
    const words = written();
    for (const font of page === "phone" ? [TITLE] : [TITLE, ...BODY]) words.set(font, (words.get(font) || "") + LETTERS[page]);
    const all = Promise.allSettled([...words].map(([font, text]) => document.fonts.load(font, text)));
    return Promise.race([all, new Promise((done) => setTimeout(done, limit))]);
  };
})();
