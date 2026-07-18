"use client";

import { useState } from "react";

type Quiz = {
  question: string;
  answer: string;
  image?: string;
};

type Lesson = {
  number: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  points: string[];
  videoId: string;
  quizIntro?: string;
  quizzes: Quiz[];
};

const lessons: Lesson[] = [
  {
    number: "01",
    title: "短母音の基本と Short A",
    duration: "08:47",
    category: "SHORT VOWELS",
    description:
      "5つの短母音の全体像をつかんだあと、Short A /æ/ の練習をしましょう。",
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
      "Short A以外の4つの短母音を確認し、練習しましょう。",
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
    title: "T・W・F",
    duration: "10:37",
    category: "CONSONANTS",
    description:
      "子音の練習パート１です。 T・W・Fを練習しましょう。",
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
    duration: "07:22",
    category: "CONSONANTS",
    description:
      "子音の練習パート２です。 TH・Y・Z・SHを練習しましょう。",
    points: ["TH の舌", "Z の摩擦", "SH の位置"],
    videoId: "1210969837",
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
    title: "単語からフレーズへ・練習とフィードバック",
    duration: "11:26",
    category: "PHRASE WORK",
    description:
      "æ、ər（ɚ）, θ/ðという3つのターゲットで、フレーズ練習をしましょう",
    points: ["単語からフレーズへ", "実践練習", "フィードバック"],
    videoId: "1210969835",
    quizzes: [
      {
        question: "mammals /ˈmæm.əlz/を読むときのポイントを2つ教えてください。",
        answer:
          "❶ Short A（/æ/）を正しく発音すること\n❷ Dark L（/əl/）を縮小して読むこと",
      },
      {
        question: "for quite some timeというフレーズでforを読むときのポイントを教えてください。",
        answer:
          "/fɔr/と読むのでなく、縮小して/fɚ/と読むこと。\n\n※こちらのメカニズムはリズム・リンキングラボの本編でも詳しく解説します！",
      },
      {
        question: "whalesを発音するときのポイントを２つ教えてください。",
        answer:
          "❶ hは発音しないのが自然です。例えばCambridge Dictionaryを調べると/weɪlz/のように表記されています。\n❷ /eɪl/は「イ系の母音（eɪ）＋ Dark L」の並びになっているので、わたり音のY（j）が間に挟まります。つまり/weɪjlz/のように読まれるということです。\n\n※わたり音については、Lesson 4のDark Lの回に説明しています。ぜひラボのアーカイブもご確認くださいね👀",
      },
    ],
  },
  {
    number: "06",
    title: "oʊ vs. ɒ：ミニマルペア",
    duration: "05:11",
    category: "VOWEL CONTRASTS",
    description:
      "口を開かない母音と大きく開く母音を比較し、練習しましょう。",
    points: ["音色の変化", "口の開き", "聞き分け"],
    videoId: "1210969836",
    quizzes: [
      {
        question: "/oʊ/を出す時に注意すべき2つのポイントは？",
        answer:
          "❶ /o/は口を開けずにリラックスした状態から少し丸くしましょう（突き出す必要はないです！）\n❷ その後に/ʊ/に変化しましょう",
      },
      {
        question: "/ɒ/を出す時に注意すべき3つのポイントは？",
        answer:
          "❶ 一番下まで顎を下げましょう。\n❷ そこから唇を前に突き出しましょう。\n❸ 音色の変化はないので、最初から最後まで同じ音になります。\n\nEIGHT補足：特練では/ɒ/が登場しましたが、今までのラボでは/ɔ/として表記しておりました。新しい情報となりますが、ぜひこの機会に/ɒ/もインストールしてくださいね☺️",
      },
      {
        question: "/oʊ/の後にLやNが続く時に注意すべきポイントは？",
        answer:
          "oの後、一番前まで唇を突き出してOK！（音バカ米語発音イメージのuで着地してもOK）",
      },
    ],
  },
  {
    number: "07",
    title: "EPT ミニマルペア",
    duration: "14:08",
    category: "MINIMAL PAIRS",
    description:
      "EPTの練習パート１です。ミニマルペアを練習しましょう。",
    points: ["EPT 前半・後半", "R / L", "TH / S"],
    videoId: "1210969838",
    quizIntro:
      "それぞれ発音記号を頭で思い浮かべて発音した後、チェックをしましょう。発音の自信がなかった部分は動画で確認ください。",
    quizzes: [
      { question: "ship – sheep", answer: "ship /ʃɪp/ – sheep /ʃip/", image: "/assets/ship-sheep-answer.webp" },
      { question: "very – berry", answer: "very /ˈvɛri/ – berry /ˈbɛri/", image: "/assets/very-berry-answer.webp" },
      { question: "sea – see", answer: "sea /si/ – see /si/", image: "/assets/sea-see-answer.webp" },
      { question: "bought – boat", answer: "bought /bɒt/ – boat /boʊt/", image: "/assets/bought-boat-answer.webp" },
      { question: "pain – pen", answer: "pain /peɪn/ – pen /pɛn/", image: "/assets/pain-pen-answer.webp" },
      { question: "rock – lock", answer: "rock /rɒk/ – lock /lɒk/", image: "/assets/rock-lock-answer.webp" },
      { question: "heard – hard", answer: "heard /hɝd/ – hard /hɑrd/", image: "/assets/heard-hard-answer.webp" },
      { question: "path – pass", answer: "path /pæθ/ – pass /pæs/", image: "/assets/path-pass-answer.webp" },
      { question: "D – B", answer: "D /di/ – B /bi/", image: "/assets/d-b-answer.webp" },
      { question: "work – walk", answer: "work /wɝk/ – walk /wɒk/", image: "/assets/work-walk-answer.webp" },
      { question: "not – nut", answer: "not /nɒt/ – nut /nʌt/", image: "/assets/not-nut-answer.webp" },
      { question: "off – of", answer: "off /ɒf/ – of /ʌv/", image: "/assets/off-of-answer.webp" },
      { question: "pull – pool", answer: "pull /pʊl/ – pool /pul/", image: "/assets/pull-pool-answer.webp" },
      { question: "fun – fan", answer: "fun /fʌn/ – fan /fæn/", image: "/assets/fun-fan-answer.webp" },
      { question: "bowl – ball", answer: "bowl /boʊl/ – ball /bɒl/", image: "/assets/bowl-ball-answer.webp" },
    ],
  },
  {
    number: "08",
    title: "EPT フレーズの確認",
    duration: "09:31",
    category: "EPT PHRASES",
    description:
      "最後にEPT basicのフレーズ対策をしましょう。",
    points: [],
    videoId: "1210939389",
    quizIntro:
      "それぞれ発音記号を頭で思い浮かべて発音した後、チェックをしましょう。発音の自信がなかった部分は動画で確認ください。",
    quizzes: [
      { question: "at the airport", answer: "at the airport", image: "/assets/ept-phrase-1-answer.webp" },
      { question: "make an appointment", answer: "make an appointment", image: "/assets/ept-phrase-2-answer.webp" },
      { question: "by the way", answer: "by the way", image: "/assets/ept-phrase-3-answer.webp" },
      { question: "personal computer", answer: "personal computer", image: "/assets/ept-phrase-4-answer.webp" },
      { question: "boys and girls", answer: "boys and girls", image: "/assets/ept-phrase-5-answer.webp" },
      { question: "open your heart", answer: "open your heart", image: "/assets/ept-phrase-6-answer.webp" },
      { question: "beautiful flowers", answer: "beautiful flowers", image: "/assets/ept-phrase-7-answer.webp" },
      { question: "New year holidays", answer: "New year holidays", image: "/assets/ept-phrase-8-answer.webp" },
      { question: "a phone call", answer: "a phone call", image: "/assets/ept-phrase-9-answer.webp" },
      { question: "the broken window", answer: "the broken window", image: "/assets/ept-phrase-10-answer.webp" },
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
            視聴パスワード : slackのメッセージをご確認ください
          </div>

          {(lesson.number === "05" || lesson.number === "06") && (
            <aside className="supplement-note" aria-label="補足（by Eight）">
              <span>補足（by Eight）</span>
              <p>音バカ米語発音イメージは、音バカ先生がまとめた「それぞれの母音を出すときの舌の位置や口の開き」などを示すイメージです。</p>
            </aside>
          )}

          <section className="quiz-section" aria-labelledby={`quiz-title-${lesson.number}`}>
            <div className="quiz-heading-row">
              <div>
                <span className="eyebrow">QUICK REVIEW</span>
                <h3 id={`quiz-title-${lesson.number}`}>{lesson.quizzes.length}問でチェック</h3>
                <p className="quiz-intro">{lesson.quizIntro ?? "動画の範囲からクイズを用意しています。これらを見てすぐに答えが思い浮かばない箇所がある場合、動画を見て再度復習をしましょう。"}</p>
              </div>
            </div>

            <div className="quiz-list">
              {lesson.quizzes.map((quiz, quizIndex) => (
                <details className="quiz-item" key={quiz.question}>
                  <summary>
                    <span className="question-number">Q{quizIndex + 1}</span>
                    <span>{quiz.question}</span>
                    <span className="answer-label">{["07", "08"].includes(lesson.number) ? "発音記号を見る" : "答えを見る"}</span>
                  </summary>
                  <div className="answer">
                    <span className="answer-mark">A</span>
                    {quiz.image ? <img className="quiz-answer-image" src={quiz.image} alt={`${quiz.question}の答え`} /> : <p>{quiz.answer}</p>}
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
              <a className="secondary-button" href="/homework">Homework</a>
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
              <div><strong>50</strong><span>QUESTIONS</span></div>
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
        <a className="homework-callout" href="/homework">
          <div>
            <span className="eyebrow">YOUR HOMEWORK</span>
            <h2>今週の課題を確認する</h2>
          </div>
          <span className="homework-arrow" aria-hidden="true">→</span>
        </a>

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

      <footer>
        <span className="brand"><span className="brand-mark" aria-hidden="true">O</span>特練</span>
        <p>LESSON 01 · REVIEW HUB</p>
        <a href="./homework.html">Homework</a>
        <a href="#top">ページ上部へ ↑</a>
      </footer>
    </main>
  );
}
