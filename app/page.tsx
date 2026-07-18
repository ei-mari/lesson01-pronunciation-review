"use client";

import { useState } from "react";

type Quiz = {
  question: string;
  answer: string;
};

type Lesson = {
  number: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  points: string[];
  videoId: string;
  quizzes: Quiz[];
};

const lessons: Lesson[] = [
  {
    number: "01",
    title: "短母音の基本と Short A",
    duration: "08:47",
    category: "SHORT VOWELS",
    description:
      "5つの短母音の全体像をつかみ、Short A /æ/ の口・あご・舌のフォームを確認します。",
    points: ["5つの短母音", "Short A /æ/", "気音"],
    videoId: "1210939187",
    quizzes: [
      {
        question: "アルファベット読みの A と Short A /æ/ は同じ音？",
        answer:
          "同じではありません。アルファベット読みの A は長母音 /eɪ/、Short A は /æ/ です。つづりではなく、音の種類を分けて覚えましょう。",
      },
      {
        question: "Short A /æ/ を出すとき、口とあごはどう動かす？",
        answer:
          "口唇を横に引っ張り、緊張を保ったまま顎を前方へ落とします。舌がよく見えるフォームが目安です。",
      },
      {
        question: "pass /pæs/を読むときに意識すべきことは？",
        answer:
          "『気音』を意識しましょう。無声破裂音（p, t, k）の後に、強勢が乗る強い母音が来る時は、「気音」が挟まります。\n\n子音の直後に小さな H が入る感覚で、母音が少し遅れて聞こえるような感覚で発音しましょう。\n\npass /pæs/の場合、 /pʰæs/のように読まれるイメージです。",
      },
    ],
  },
  {
    number: "02",
    title: "Short E・I・O・U",
    duration: "10:03",
    category: "SHORT VOWELS",
    description:
      "残り4つの短母音を、口の開き・唇の緊張・日本語との違いに注目して整理します。",
    points: ["/ɛ/ と /ɪ/", "/ɑ/ と /ʌ/", "口のリラックス"],
    videoId: "1210939234",
    quizzes: [
      {
        question: "Short E /ɛ/ を出すとき、口とあごはどう動かす？",
        answer:
          "口唇を横に引っ張り、緊張を保ったまま顎を前方へ落とします。ただし先ほどの/æ/ほどは顎を落としましょう。\n\nチェックポイント：日本語の「え」よりも広い音です。",
      },
      {
        question: "stress/strɛs/を発音するときに気をつけたい2つのポイントは？",
        answer:
          "❶ ɛ以外の母音を挿入しないこと（stのところは声を出さず、息だけで発音するようにしましょう）\n❷ rで舌先が当たらないようにしましょう",
      },
      {
        question: "Short I /ɪ/ を出すとき、口はどう動かす？",
        answer:
          "Long E（/i/ keepの母音）から口唇の横への緊張を弱めましょう。\n\nチェックポイント：/i/と/ɛ/の間の音にこの音はありません。口唇の横への緊張を弱めるんだ！",
      },
      {
        question: "visit/ˈvɪz.ɪt/を発音するときに気をつけたい３つのポイントは？",
        answer:
          "❶ 口唇の横の緊張を弱めて「i」にならないようにしましょう。\n❷ vがb（バビブべ...）にならないように注意しましょう。\n❸ アクセントが乗らない2つ目の/ɪ/は、1つ目の/ɪ/よりもだらしなく発音しましょう。",
      },
      {
        question: "Short O /ɑ/ を出すとき、口とあごはどう動かす？",
        answer:
          "顎を一番下まで落とし、少し円唇。\n\nチェックポイント：oのローマ字読みに引っ張られないこと。広い音です。しっかり顎を落とす。",
      },
      {
        question: "Short U /ʌ/ を出すとき、口とあごはどう動かす？",
        answer:
          "口唇は緊張させず顎も下げないように。ぼーっと考え事をしている時の口の構え。\n\nチェックポイント：顎を下げないこと！日本語の「あ」とは明らかに違う音です。",
      },
    ],
  },
  {
    number: "03",
    title: "T・W・F / V",
    duration: "10:37",
    category: "CONSONANTS",
    description:
      "日本人学習者が特に注意したい T・W・F・V を、舌と唇の位置から作り直します。",
    points: ["T の破裂", "W の唇", "F / V の摩擦"],
    videoId: "1210939235",
    quizzes: [
      {
        question: "英語の T は、舌のどこをどこに当ててどのように出す音？",
        answer:
          "舌先と歯茎で破裂音を作ります。\n\n舌の位置が上の歯の裏側まで下がるとまずいです。舌先が歯を感じないところまで舌を上に上げてください。\n\n粘膜同士で鋭い破裂を作る意識がポイントです。",
      },
      {
        question: "tears /tɪrz/を読むときに意識すべきことは？",
        answer:
          "こちらも『気音』を意識しましょう。無声破裂音（p, t, k）の後に、強勢が乗る強い母音が来る時は、「気音」が挟まります。\n\n子音の直後に小さな H が入る感覚で、母音が少し遅れて聞こえるような感覚で発音しましょう。\n\ntears /tɪrz/ の場合、/tʰɪrz/のように読まれるイメージです。",
      },
      {
        question: "W を出すときに注意する2つのポイントは？",
        answer:
          "❶ 唇を一番前までしっかり突き出しましょう。空気の通り道はなくなってもOK。\n❷ そこから唇を開放しながら、声を出しましょう。",
      },
      {
        question: "wouldを読む時のポイントは？",
        answer:
          "❶ 発音記号だと/wʊd/なので、綴りのlは読まず最後のdは軽く添えて終わりましょう。\n❷ wʊに注意をし、「うd」のようにならないように注意。",
      },
      {
        question: "英語の F は、「どこ」と「どこ」を当ててどのように出す音？",
        answer:
          "上の歯と下唇の内側で摩擦音を作りましょう。\n\n下唇を中に巻き込まないように注意しましょう。",
      },
    ],
  },
  {
    number: "04",
    title: "TH・Y・Z・SH",
    duration: "11:36",
    category: "CONSONANTS",
    description:
      "TH・Y・Z・SH の摩擦音を、舌先の位置と空気の通り道で区別します。",
    points: ["TH の舌", "Z の摩擦", "SH の位置"],
    videoId: "1210939237",
    quizzes: [
      {
        question: "TH（θ/ð）は、どこをどこで覆って出す音？",
        answer:
          "上の歯を舌でかなり広く覆います。犬歯〜犬歯を覆いましょう。\n\n舌先でなく舌で広く犬歯を覆う形になります。\n\n鈍い柔らかな音になります。",
      },
      {
        question: "Theme /θim/のように、母音が続く時はTH（θ）をどんなふうに出せる？",
        answer:
          "舌が歯についているところから、Tのつもりで発音することができます。",
      },
      {
        question: "U-turn /ˈju.tɝn/を発音するときに注意すべき2つのポイントは？",
        answer:
          "❶ Uを日本語の「ゆ」で読むと優しい音になります。英語のU（/ju/）は、ザラザラした音で始まることが多いです。\n❷ /tɝn/を発音する時も「気音」に注意しましょう。/tʰɝn/のイメージです。",
      },
      {
        question: "Z を発音するときは、どこがどこに触れてはいけない？",
        answer:
          "「舌先」が「歯ぐき」に触れないようにしましょう。触れてしまうと/z/とは別の音になってしまいます。",
      },
      {
        question: "SH/ʃ/の音を出す時の3つのポイントは？",
        answer:
          "❶ アヒル口のフォームを作りましょう。\n❷ 舌が上にいかないよう、舌先は垂れ下がります。\n❸ 舌先でなく、そのちょっと後ろ（前舌）で柔らかい摩擦音を作りましょう。",
      },
    ],
  },
  {
    number: "05",
    title: "フレーズ練習とフィードバック",
    duration: "07:21",
    category: "PHRASE WORK",
    description:
      "単語で作った音をフレーズへ移し、リンキング・弱形・英語らしいリズムを確認します。",
    points: ["リンキング", "弱形", "リズム"],
    videoId: "1210939238",
    quizzes: [
      {
        question: "子音で終わる語の次に母音で始まる語が来たら？",
        answer:
          "語と語を切らず、前の子音を次の母音へつなげます。単語を一つずつ読むより、ひとかたまりで発音します。",
      },
      {
        question: "for や a など、アクセントのない機能語はどうなる？",
        answer:
          "母音が弱く短くなり、しばしば /ə/ に近づきます。すべての単語を同じ強さで読まないことが大切です。",
      },
      {
        question: "英語らしいリズムを作る基本は？",
        answer:
          "大切な内容語を強く、間の語を弱く短くします。強弱の差をつけ、強い音から次の強い音までを滑らかにつなぎます。",
      },
    ],
  },
  {
    number: "06",
    title: "母音聞き分けと EPT 前半",
    duration: "08:36",
    category: "MINIMAL PAIRS",
    description:
      "口を開かない母音と大きく開く母音を比較し、EPT形式のミニマルペアに挑戦します。",
    points: ["音色の変化", "聞き分け", "EPT 前半"],
    videoId: "1210939333",
    quizzes: [
      {
        question: "口を大きく開く母音は、次の子音へ移る途中であごを戻してよい？",
        answer:
          "母音が終わる前に戻さないようにします。まず母音を最後まで保ち、そのあとで L や N など次の子音へ移ります。",
      },
      {
        question: "ミニマルペア練習の目的は、単語の意味を覚えること？",
        answer:
          "主目的は、1音だけ違う語を聞き分け・発音し分けることです。口のフォームと聞こえ方をセットで確認します。",
      },
      {
        question: "/iː/ と /ɪ/ の大きな違いは長さだけ？",
        answer:
          "長さだけではありません。/iː/ は口角の緊張が強く、/ɪ/ はよりリラックスして中央寄りの音色になります。",
      },
    ],
  },
  {
    number: "07",
    title: "EPT ミニマルペア後半",
    duration: "10:43",
    category: "MINIMAL PAIRS",
    description:
      "R / L、TH / S、F / V など、混同しやすい子音と母音を連続して確認します。",
    points: ["R / L", "TH / S", "鼻音の影響"],
    videoId: "1210939381",
    quizzes: [
      {
        question: "R と L の違いを、舌の接触で説明すると？",
        answer:
          "R は舌先を上あごに触れさせず、L は舌先を歯ぐき付近につけます。接触の有無を明確に分けます。",
      },
      {
        question: "TH と S は、どこで摩擦を作るかが同じ？",
        answer:
          "異なります。TH は舌と上の歯、S は舌と歯ぐき付近で摩擦を作ります。舌の位置を先に決めましょう。",
      },
      {
        question: "Short A の後ろに N・M が来ると、音色は変化しやすい？",
        answer:
          "はい。鼻へ抜ける音の影響で、Short A がやや /eə/ に近い響きへ変化することがあります。",
      },
    ],
  },
  {
    number: "08",
    title: "実用フレーズとまとめ",
    duration: "09:31",
    category: "REAL PHRASES",
    description:
      "レッスンの音を実用フレーズへ統合し、次回までの復習ポイントを整理します。",
    points: ["at the airport", "appointment", "open your heart"],
    videoId: "1210939389",
    quizzes: [
      {
        question: "at the airport は、単語ごとに区切って読む？",
        answer:
          "区切らず、子音と母音をリンクして一続きにします。弱い語を短くし、airport の強い母音を中心にリズムを作ります。",
      },
      {
        question: "personal computer で、つづりの母音をすべて明瞭に読む？",
        answer:
          "読みません。アクセントのない母音は弱くなり、computer の強勢部分をはっきりさせます。",
      },
      {
        question: "open your heart の your は、前後とどうつながる？",
        answer:
          "open と your、your と heart を切らずにつなげます。your は弱く滑らかにし、heart の母音と R を明確にします。",
      },
    ],
  },
];

function LessonAccordion({ lesson, index }: { lesson: Lesson; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <article className={`lesson-card ${open ? "is-open" : ""}`} id={`part-${lesson.number}`}>
      <button
        className="lesson-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={`lesson-panel-${lesson.number}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="part-number">{lesson.number}</span>
        <span className="lesson-heading">
          <span className="eyebrow">{lesson.category}</span>
          <span className="lesson-title">{lesson.title}</span>
          <span className="lesson-description">{lesson.description}</span>
        </span>
        <span className="lesson-meta">
          <span>{lesson.duration}</span>
          <span className="toggle-icon" aria-hidden="true">+</span>
        </span>
      </button>

      {open && (
        <div className="lesson-panel" id={`lesson-panel-${lesson.number}`}>
          <div className="focus-row" aria-label="このパートのポイント">
            {lesson.points.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>

          <div className="video-shell">
            <iframe
              src={`https://player.vimeo.com/video/${lesson.videoId}?dnt=1&title=0&byline=0&portrait=0`}
              title={`Part ${lesson.number} ${lesson.title}`}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="password-note">
            <span className="lock-mark" aria-hidden="true">●</span>
            視聴パスワード <code>toku26f</code>
          </div>

          <section className="quiz-section" aria-labelledby={`quiz-title-${lesson.number}`}>
            <div className="quiz-heading-row">
              <div>
                <span className="eyebrow">QUICK REVIEW</span>
                <h3 id={`quiz-title-${lesson.number}`}>{lesson.quizzes.length}問でチェック</h3>
                <p className="quiz-intro">動画の範囲からクイズを用意しています。これらを見てすぐに答えが思い浮かばない箇所がある場合、動画を見て再度復習をしましょう。</p>
              </div>
              <span className="quiz-count">{lesson.quizzes.length} QUESTIONS</span>
            </div>

            <div className="quiz-list">
              {lesson.quizzes.map((quiz, quizIndex) => (
                <details className="quiz-item" key={quiz.question}>
                  <summary>
                    <span className="question-number">Q{quizIndex + 1}</span>
                    <span>{quiz.question}</span>
                    <span className="answer-label">答えを見る</span>
                  </summary>
                  <div className="answer">
                    <span className="answer-mark">A</span>
                    <p>{quiz.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>
      )}
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <nav className="topbar" aria-label="ページ内ナビゲーション">
          <a className="brand" href="#top" aria-label="ページ上部へ">
            <span className="brand-mark" aria-hidden="true">O</span>
            <span>特練</span>
          </a>
          <a className="nav-cta" href="#lessons">復習をはじめる</a>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <span className="hero-kicker">PRONUNCIATION REVIEW · LESSON 01</span>
            <h1>
              クイズとアーカイブで
              <br />
              <em>知識を定着。</em>
            </h1>
            <p>
              第一回のレッスンを、復習しやすい8つのパートに整理しました。
              動画の直後にクイズで確認して、発音のフォームを自分のものにしましょう。
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#part-01">Part 1から再生</a>
              <span className="password-pill">PASSWORD · toku26f</span>
            </div>
          </div>

          <aside className="lesson-stats" aria-label="レッスン概要">
            <div className="waveform" aria-hidden="true">
              {[28, 52, 72, 42, 88, 62, 36, 78, 56, 92, 48, 68, 32, 58, 82, 44].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="stat-grid">
              <div><strong>8</strong><span>PARTS</span></div>
              <div><strong>77</strong><span>MINUTES</span></div>
              <div><strong>24</strong><span>QUESTIONS</span></div>
            </div>
            <div className="route-line">
              <span>VOWELS</span><i />
              <span>CONSONANTS</span><i />
              <span>PHRASES</span>
            </div>
          </aside>
        </div>
      </header>

      <section className="course-section" id="lessons">
        <div className="section-intro">
          <div>
            <span className="eyebrow">YOUR REVIEW ROUTE</span>
            <h2>復習したいパートを選ぶ</h2>
          </div>
          <p>
            パートを開くと動画と確認問題が表示されます。
            苦手な音だけを選んで、何度でも戻ってきてください。
          </p>
        </div>

        <div className="lesson-list">
          {lessons.map((lesson, index) => (
            <LessonAccordion lesson={lesson} index={index} key={lesson.number} />
          ))}
        </div>
      </section>

      <section className="study-loop" aria-labelledby="study-loop-title">
        <span className="eyebrow">THE 3-STEP LOOP</span>
        <h2 id="study-loop-title">1パート、3ステップで。</h2>
        <div className="loop-grid">
          <div><span>01</span><h3>見る</h3><p>口・舌・あごのフォームに注目して動画を再生。</p></div>
          <div><span>02</span><h3>まねる</h3><p>モデル音声の直後に、少し大げさなくらい再現。</p></div>
          <div><span>03</span><h3>答える</h3><p>3問のクイズでポイントを言葉にして定着。</p></div>
        </div>
      </section>

      <footer>
        <span className="brand"><span className="brand-mark" aria-hidden="true">O</span>特練</span>
        <p>LESSON 01 · REVIEW HUB</p>
        <a href="#top">ページ上部へ ↑</a>
      </footer>
    </main>
  );
}
