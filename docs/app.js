const lessons = [
  {
    number: "01", title: "短母音の基本と Short A", duration: "08:47", category: "SHORT VOWELS",
    description: "5つの短母音の全体像をつかみ、Short A /æ/ の口・あご・舌のフォームを確認します。",
    points: ["5つの短母音", "Short A /æ/", "気音"], videoId: "1210939187",
    quizzes: [
      ["アルファベット読みの A と Short A /æ/ は同じ音？", "同じではありません。アルファベット読みの A は長母音 /eɪ/、Short A は /æ/ です。つづりではなく、音の種類を分けて覚えましょう。"],
      ["Short A /æ/ を出すとき、口とあごはどう動かす？", "口角を横に引いたまま、あご全体を下へ落とします。口の奥を内側に巻き込まず、舌がよく見えるフォームが目安です。"],
      ["強い母音の前にある P・T・K で意識するものは？", "息が強く出る『気音』です。子音の直後に小さな H が入る感覚で、母音が少し遅れて始まるように練習します。"]
    ]
  },
  {
    number: "02", title: "Short E・I・O・U", duration: "10:03", category: "SHORT VOWELS",
    description: "残り4つの短母音を、口の開き・唇の緊張・日本語との違いに注目して整理します。",
    points: ["/ɛ/ と /ɪ/", "/ɑ/ と /ʌ/", "口のリラックス"], videoId: "1210939234",
    quizzes: [
      ["Short I /ɪ/ を日本語の『イ』にしないためのコツは？", "口角を強く横へ引かず、少しだらしないくらいにリラックスします。緊張した /iː/ より短く、中央寄りの音です。"],
      ["Short O /ɑ/ で避けたいローマ字読みは？", "『オー』と唇を丸める読み方です。あごをしっかり下げ、縦に口を開けた『ア』に近いフォームを作ります。"],
      ["Short U /ʌ/ の口は、大きく開く？", "大きく開きません。唇も口角も力を抜き、口をあまり動かさずに短く中央から出す音です。"]
    ]
  },
  {
    number: "03", title: "T・W・F / V", duration: "10:37", category: "CONSONANTS",
    description: "日本人学習者が特に注意したい T・W・F・V を、舌と唇の位置から作り直します。",
    points: ["T の破裂", "W の唇", "F / V の摩擦"], videoId: "1210939235",
    quizzes: [
      ["英語の T は、舌のどこをどこに当てる？", "舌先を上の歯の裏まで下げず、歯ぐき付近に当てます。粘膜同士で鋭い破裂を作る意識がポイントです。"],
      ["W を『ウ』にしないための最初のフォームは？", "唇を一番前までしっかり突き出します。そこから唇を開放しながら、次の母音へ素早く移動します。"],
      ["F と V のフォームの共通点と違いは？", "どちらも上の歯と下唇で摩擦を作ります。F は声を使わない無声音、V は声帯を鳴らす有声音です。"]
    ]
  },
  {
    number: "04", title: "TH・Y・Z・SH", duration: "11:36", category: "CONSONANTS",
    description: "TH・Y・Z・SH の摩擦音を、舌先の位置と空気の通り道で区別します。",
    points: ["TH の舌", "Z の摩擦", "SH の位置"], videoId: "1210939237",
    quizzes: [
      ["TH の舌は、歯から完全に離して発音する？", "離しません。舌を上の歯に広く軽く触れさせる、または歯の間に少し出し、空気の摩擦を作ります。"],
      ["Z を発音するとき、舌先が歯ぐきに触れるとどうなる？", "摩擦が止まり、別の音に近づきます。舌先を触れさせず、細い空気の通り道でザラザラした有声音を作ります。"],
      ["SH で日本語の『シ』との差を作るポイントは？", "舌先を持ち上げすぎず下げたまま、その少し後ろで柔らかい摩擦音を作ります。唇も軽く前へまとめます。"]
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
        <div class="quiz-heading-row"><div><span class="eyebrow">QUICK REVIEW</span><h3 id="quiz-title-${lesson.number}">3問でチェック</h3></div><span class="quiz-count">3 QUESTIONS</span></div>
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
