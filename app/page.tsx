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
          "口角を横に引いたまま、あご全体を下へ落とします。口の奥を内側に巻き込まず、舌がよく見えるフォームが目安です。",
      },
      {
        question: "強い母音の前にある P・T・K で意識するものは？",
        answer:
          "息が強く出る『気音』です。子音の直後に小さな H が入る感覚で、母音が少し遅れて始まるように練習します。",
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
        question: "Short I /ɪ/ を日本語の『イ』にしないためのコツは？",
        answer:
          "口角を強く横へ引かず、少しだらしないくらいにリラックスします。緊張した /iː/ より短く、中央寄りの音です。",
      },
      {
        question: "Short O /ɑ/ で避けたいローマ字読みは？",
        answer:
          "『オー』と唇を丸める読み方です。あごをしっかり下げ、縦に口を開けた『ア』に近いフォームを作ります。",
      },
      {
        question: "Short U /ʌ/ の口は、大きく開く？",
        answer:
          "大きく開きません。唇も口角も力を抜き、口をあまり動かさずに短く中央から出す音です。",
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
        question: "英語の T は、舌のどこをどこに当てる？",
        answer:
          "舌先を上の歯の裏まで下げず、歯ぐき付近に当てます。粘膜同士で鋭い破裂を作る意識がポイントです。",
      },
      {
        question: "W を『ウ』にしないための最初のフォームは？",
        answer:
          "唇を一番前までしっかり突き出します。そこから唇を開放しながら、次の母音へ素早く移動します。",
      },
      {
        question: "F と V のフォームの共通点と違いは？",
        answer:
          "どちらも上の歯と下唇で摩擦を作ります。F は声を使わない無声音、V は声帯を鳴らす有声音です。",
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
        question: "TH の舌は、歯から完全に離して発音する？",
        answer:
          "離しません。舌を上の歯に広く軽く触れさせる、または歯の間に少し出し、空気の摩擦を作ります。",
      },
      {
        question: "Z を発音するとき、舌先が歯ぐきに触れるとどうなる？",
        answer:
          "摩擦が止まり、別の音に近づきます。舌先を触れさせず、細い空気の通り道でザラザラした有声音を作ります。",
      },
      {
        question: "SH で日本語の『シ』との差を作るポイントは？",
        answer:
          "舌先を持ち上げすぎず下げたまま、その少し後ろで柔らかい摩擦音を作ります。唇も軽く前へまとめます。",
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
                <h3 id={`quiz-title-${lesson.number}`}>3問でチェック</h3>
              </div>
              <span className="quiz-count">3 QUESTIONS</span>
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
            <span>音バカ 発音ラボ</span>
          </a>
          <a className="nav-cta" href="#lessons">復習をはじめる</a>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <span className="hero-kicker">PRONUNCIATION REVIEW · LESSON 01</span>
            <h1>
              聞いて、まねて、
              <br />
              <em>3問で定着。</em>
            </h1>
            <p>
              77分のレッスンを、復習しやすい8つのパートに整理しました。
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
        <span className="brand"><span className="brand-mark" aria-hidden="true">O</span>音バカ 発音ラボ</span>
        <p>LESSON 01 · REVIEW HUB</p>
        <a href="#top">ページ上部へ ↑</a>
      </footer>
    </main>
  );
}
