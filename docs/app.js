const lessons = [
  {
    number: "01", title: "短母音の基本と Short A", duration: "08:47", category: "SHORT VOWELS",
    description: "5つの短母音の全体像をつかみ、Short A /æ/ の口・あご・舌のフォームを確認します。",
    points: ["5つの短母音", "Short A /æ/", "気音"], videoId: "1210939187",
    quizzes: [
      ["アルファベット読みの A と Short A /æ/ は同じ音？", "同じではありません。アルファベット読みの A は長母音 /eɪ/、Short A は /æ/ です。つづりではなく、音の種類を分けて覚えましょう。"],
      ["Short A /æ/ を出すとき、口とあごはどう動かす？", "口唇を横に引っ張り、緊張を保ったまま顎を前方へ落とします。舌がよく見えるフォームが目安です。"],
      ["pass /pæs/を読むときに意識すべきことは？", "『気音』を意識しましょう。無声破裂音（p, t, k）の後に、強勢が乗る強い母音が来る時は、「気音」が挟まります。\n\n子音の直後に小さな H が入る感覚で、母音が少し遅れて聞こえるような感覚で発音しましょう。\n\npass /pæs/の場合、 /pʰæs/のように読まれるイメージです。"]
    ]
  },
  {
    number: "02", title: "Short E・I・O・U", duration: "10:03", category: "SHORT VOWELS",
    description: "残り4つの短母音を、口の開き・唇の緊張・日本語との違いに注目して整理します。",
    points: ["/ɛ/ と /ɪ/", "/ɑ/ と /ʌ/", "口のリラックス"], videoId: "1210939234",
    quizzes: [
      ["Short E /ɛ/ を出すとき、口とあごはどう動かす？", "口唇を横に引っ張り、緊張を保ったまま顎を前方へ落とします。ただし先ほどの/æ/ほどは顎を落としましょう。\n\nチェックポイント：日本語の「え」よりも広い音です。"],
      ["stress/strɛs/を発音するときに気をつけたい2つのポイントは？", "❶ ɛ以外の母音を挿入しないこと（stのところは声を出さず、息だけで発音するようにしましょう）\n❷ rで舌先が当たらないようにしましょう"],
      ["Short I /ɪ/ を出すとき、口はどう動かす？", "Long E（/i/ keepの母音）から口唇の横への緊張を弱めましょう。\n\nチェックポイント：/i/と/ɛ/の間の音にこの音はありません。口唇の横への緊張を弱めるんだ！"],
      ["visit/ˈvɪz.ɪt/を発音するときに気をつけたい３つのポイントは？", "❶ 口唇の横の緊張を弱めて「i」にならないようにしましょう。\n❷ vがb（バビブべ...）にならないように注意しましょう。\n❸ アクセントが乗らない2つ目の/ɪ/は、1つ目の/ɪ/よりもだらしなく発音しましょう。"],
      ["Short O /ɑ/ を出すとき、口とあごはどう動かす？", "顎を一番下まで落とし、少し円唇。\n\nチェックポイント：oのローマ字読みに引っ張られないこと。広い音です。しっかり顎を落とす。"],
      ["Short U /ʌ/ を出すとき、口とあごはどう動かす？", "口唇は緊張させず顎も下げないように。ぼーっと考え事をしている時の口の構え。\n\nチェックポイント：顎を下げないこと！日本語の「あ」とは明らかに違う音です。"]
    ]
  },
  {
    number: "03", title: "T・W・F / V", duration: "10:37", category: "CONSONANTS",
    description: "日本人学習者が特に注意したい T・W・F・V を、舌と唇の位置から作り直します。",
    points: ["T の破裂", "W の唇", "F / V の摩擦"], videoId: "1210939235",
    quizzes: [
      ["英語の T は、舌のどこをどこに当ててどのように出す音？", "舌先と歯茎で破裂音を作ります。\n\n舌の位置が上の歯の裏側まで下がるとまずいです。舌先が歯を感じないところまで舌を上に上げてください。\n\n粘膜同士で鋭い破裂を作る意識がポイントです。"],
      ["tears /tɪrz/を読むときに意識すべきことは？", "こちらも『気音』を意識しましょう。無声破裂音（p, t, k）の後に、強勢が乗る強い母音が来る時は、「気音」が挟まります。\n\n子音の直後に小さな H が入る感覚で、母音が少し遅れて聞こえるような感覚で発音しましょう。\n\ntears /tɪrz/ の場合、/tʰɪrz/のように読まれるイメージです。"],
      ["W を出すときに注意する2つのポイントは？", "❶ 唇を一番前までしっかり突き出しましょう。空気の通り道はなくなってもOK。\n❷ そこから唇を開放しながら、声を出しましょう。"],
      ["wouldを読む時のポイントは？", "❶ 発音記号だと/wʊd/なので、綴りのlは読まず最後のdは軽く添えて終わりましょう。\n❷ wʊに注意をし、「うd」のようにならないように注意。"],
      ["英語の F は、「どこ」と「どこ」を当ててどのように出す音？", "上の歯と下唇の内側で摩擦音を作りましょう。\n\n下唇を中に巻き込まないように注意しましょう。"]
    ]
  },
  {
    number: "04", title: "TH・Y・Z・SH", duration: "11:36", category: "CONSONANTS",
    description: "TH・Y・Z・SH の摩擦音を、舌先の位置と空気の通り道で区別します。",
    points: ["TH の舌", "Z の摩擦", "SH の位置"], videoId: "1210939237",
    quizzes: [
      ["TH（θ/ð）は、どこをどこで覆って出す音？", "上の歯を舌でかなり広く覆います。犬歯〜犬歯を覆いましょう。\n\n舌先でなく舌で広く犬歯を覆う形になります。\n\n鈍い柔らかな音になります。"],
      ["Theme /θim/のように、母音が続く時はTH（θ）をどんなふうに出せる？", "舌が歯についているところから、Tのつもりで発音することができます。"],
      ["U-turn /ˈju.tɝn/を発音するときに注意すべき2つのポイントは？", "❶ Uを日本語の「ゆ」で読むと優しい音になります。英語のU（/ju/）は、ザラザラした音で始まることが多いです。\n❷ /tɝn/を発音する時も「気音」に注意しましょう。/tʰɝn/のイメージです。"],
      ["Z を発音するときは、どこがどこに触れてはいけない？", "「舌先」が「歯ぐき」に触れないようにしましょう。触れてしまうと/z/とは別の音になってしまいます。"],
      ["SH/ʃ/の音を出す時の3つのポイントは？", "❶ アヒル口のフォームを作りましょう。\n❷ 舌が上にいかないよう、舌先は垂れ下がります。\n❸ 舌先でなく、そのちょっと後ろ（前舌）で柔らかい摩擦音を作りましょう。"]
    ]
  },
  {
    number: "05", title: "フレーズ練習とフィードバック", duration: "07:21", category: "PHRASE WORK",
    description: "単語で作った音をフレーズへ移し、リンキング・弱形・英語らしいリズムを確認します。",
    points: ["リンキング", "弱形", "リズム"], videoId: "1210939238",
    quizzes: [
      ["子音で終わる語の次に母音で始まる語が来たら？", "語と語を切らず、前の子音を次の母音へつなげます。単語を一つずつ読むより、ひとかたまりで発音します。"],
      ["for や a など、アクセントのない機能語はどうなる？", "母音が弱く短くなり、しばしば /ə/ に近づきます。すべての単語を同じ強さで読まないことが大切です。"],
      ["英語らしいリズムを作る基本は？", "大切な内容語を強く、間の語を弱く短くします。強弱の差をつけ、強い音から次の強い音までを滑らかにつなぎます。"]
    ]
  },
  {
    number: "06", title: "母音聞き分けと EPT 前半", duration: "08:36", category: "MINIMAL PAIRS",
    description: "口を開かない母音と大きく開く母音を比較し、EPT形式のミニマルペアに挑戦します。",
    points: ["音色の変化", "聞き分け", "EPT 前半"], videoId: "1210939333",
    quizzes: [
      ["口を大きく開く母音は、次の子音へ移る途中であごを戻してよい？", "母音が終わる前に戻さないようにします。まず母音を最後まで保ち、そのあとで L や N など次の子音へ移ります。"],
      ["ミニマルペア練習の目的は、単語の意味を覚えること？", "主目的は、1音だけ違う語を聞き分け・発音し分けることです。口のフォームと聞こえ方をセットで確認します。"],
      ["/iː/ と /ɪ/ の大きな違いは長さだけ？", "長さだけではありません。/iː/ は口角の緊張が強く、/ɪ/ はよりリラックスして中央寄りの音色になります。"]
    ]
  },
  {
    number: "07", title: "EPT ミニマルペア後半", duration: "10:43", category: "MINIMAL PAIRS",
    description: "R / L、TH / S、F / V など、混同しやすい子音と母音を連続して確認します。",
    points: ["R / L", "TH / S", "鼻音の影響"], videoId: "1210939381",
    quizzes: [
      ["R と L の違いを、舌の接触で説明すると？", "R は舌先を上あごに触れさせず、L は舌先を歯ぐき付近につけます。接触の有無を明確に分けます。"],
      ["TH と S は、どこで摩擦を作るかが同じ？", "異なります。TH は舌と上の歯、S は舌と歯ぐき付近で摩擦を作ります。舌の位置を先に決めましょう。"],
      ["Short A の後ろに N・M が来ると、音色は変化しやすい？", "はい。鼻へ抜ける音の影響で、Short A がやや /eə/ に近い響きへ変化することがあります。"]
    ]
  },
  {
    number: "08", title: "実用フレーズとまとめ", duration: "09:31", category: "REAL PHRASES",
    description: "レッスンの音を実用フレーズへ統合し、次回までの復習ポイントを整理します。",
    points: ["at the airport", "appointment", "open your heart"], videoId: "1210939389",
    quizzes: [
      ["at the airport は、単語ごとに区切って読む？", "区切らず、子音と母音をリンクして一続きにします。弱い語を短くし、airport の強い母音を中心にリズムを作ります。"],
      ["personal computer で、つづりの母音をすべて明瞭に読む？", "読みません。アクセントのない母音は弱くなり、computer の強勢部分をはっきりさせます。"],
      ["open your heart の your は、前後とどうつながる？", "open と your、your と heart を切らずにつなげます。your は弱く滑らかにし、heart の母音と R を明確にします。"]
    ]
  }
];

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[char]));

const list = document.querySelector("#lesson-list");
list.innerHTML = lessons.map((lesson, index) => `
  <article class="lesson-card${index === 0 ? " is-open" : ""}" id="part-${lesson.number}">
    <button class="lesson-trigger" type="button" aria-expanded="${index === 0}" aria-controls="lesson-panel-${lesson.number}">
      <span class="part-number">${lesson.number}</span>
      <span class="lesson-heading"><span class="eyebrow">${lesson.category}</span><span class="lesson-title">${escapeHtml(lesson.title)}</span><span class="lesson-description">${escapeHtml(lesson.description)}</span></span>
      <span class="lesson-meta"><span>${lesson.duration}</span><span class="toggle-icon" aria-hidden="true">+</span></span>
    </button>
    <div class="lesson-panel" id="lesson-panel-${lesson.number}"${index === 0 ? "" : " hidden"}>
      <div class="focus-row" aria-label="このパートのポイント">${lesson.points.map((point) => `<span>${escapeHtml(point)}</span>`).join("")}</div>
      <div class="video-shell" data-video-id="${lesson.videoId}" data-title="Part ${lesson.number} ${escapeHtml(lesson.title)}"></div>
      <div class="password-note"><span class="lock-mark" aria-hidden="true">●</span>視聴パスワード <code>toku26f</code></div>
      <section class="quiz-section" aria-labelledby="quiz-title-${lesson.number}">
        <div class="quiz-heading-row"><div><span class="eyebrow">QUICK REVIEW</span><h3 id="quiz-title-${lesson.number}">${lesson.quizzes.length}問でチェック</h3><p class="quiz-intro">動画の範囲からクイズを用意しています。これらを見てすぐに答えが思い浮かばない箇所がある場合、動画を見て再度復習をしましょう。</p></div><span class="quiz-count">${lesson.quizzes.length} QUESTIONS</span></div>
        <div class="quiz-list">${lesson.quizzes.map((quiz, quizIndex) => `
          <details class="quiz-item"><summary><span class="question-number">Q${quizIndex + 1}</span><span>${escapeHtml(quiz[0])}</span><span class="answer-label">答えを見る</span></summary><div class="answer"><span class="answer-mark">A</span><p>${escapeHtml(quiz[1])}</p></div></details>
        `).join("")}</div>
      </section>
    </div>
  </article>
`).join("");

function mountVideo(panel) {
  const shell = panel.querySelector(".video-shell");
  if (!shell || shell.querySelector("iframe")) return;
  const frame = document.createElement("iframe");
  frame.src = `https://player.vimeo.com/video/${shell.dataset.videoId}?dnt=1&title=0&byline=0&portrait=0`;
  frame.title = shell.dataset.title;
  frame.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allowFullscreen = true;
  frame.loading = "lazy";
  shell.append(frame);
}

document.querySelectorAll(".lesson-trigger").forEach((trigger) => {
  const panel = document.getElementById(trigger.getAttribute("aria-controls"));
  if (!panel.hidden) mountVideo(panel);
  trigger.addEventListener("click", () => {
    const nextOpen = trigger.getAttribute("aria-expanded") !== "true";
    trigger.setAttribute("aria-expanded", String(nextOpen));
    trigger.closest(".lesson-card").classList.toggle("is-open", nextOpen);
    panel.hidden = !nextOpen;
    if (nextOpen) mountVideo(panel);
  });
});
