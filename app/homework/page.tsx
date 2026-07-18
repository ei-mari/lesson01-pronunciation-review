const homeworkVideoId = "1210975870";
const homeworkVideoId2 = "1211014991";

export default function HomeworkPage() {
  return (
    <main className="homework-page">
      <header className="homework-hero">
        <nav className="homework-nav" aria-label="Homeworkナビゲーション">
          <a className="brand" href="/#top"><span className="brand-mark" aria-hidden="true">O</span><span>特練</span></a>
          <a className="homework-back" href="/#part-05">LESSON 01へ戻る</a>
        </nav>
        <div className="homework-hero-copy">
          <span className="hero-kicker">LESSON 01 · HOMEWORK</span>
          <h1>2つの課題を、<br /><em>順番に確認。</em></h1>
          <p>Homeworkページは2つの課題を用意しております。<br />それぞれHW1とHW2をタップしてご確認ください。</p>
        </div>
      </header>

      <nav className="homework-switcher" aria-label="Homeworkを選択">
        <a className="is-active" href="#hw1" aria-current="page"><strong>HW1</strong><span>公開中</span></a>
        <a className="is-ready" href="#hw2"><strong>HW2</strong><span>公開中</span></a>
      </nav>

      <section className="homework-sheet homework-task" id="hw1" aria-label="HW1">
        <div className="homework-section-heading">
          <span className="eyebrow">HW1 · HOMEWORK SHEET</span>
          <p>レッスンでも練習した、画像にある6つのフレーズを順番に練習してください。</p>
        </div>
        <figure className="homework-image-card">
          <img src="/assets/homework.png" alt="Homework：æ、ər、θ・ðを含む6つの練習フレーズ一覧" />
          <figcaption><span>LESSON 01 Homework</span><a href="/assets/homework.png" download>画像を保存</a></figcaption>
        </figure>
        <div className="homework-next" aria-hidden="true"><span>NEXT</span><strong>↓</strong></div>
        <div className="homework-video-block" aria-labelledby="homework-video-title-1">
          <div className="homework-video-heading">
            <span className="eyebrow">HW1 · SUPPORT VIDEO</span>
            <h3 id="homework-video-title-1">解説動画を見る</h3>
          </div>
          <div className="homework-video-shell">
            <iframe src={`https://player.vimeo.com/video/${homeworkVideoId}?dnt=1&title=0&byline=0&portrait=0`} title="LESSON 01 Homework HW1" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <div className="password-note">
            <span className="lock-mark" aria-hidden="true">●</span>
            視聴パスワード : slackのメッセージをご確認ください
          </div>
        </div>
      </section>

      <section className="homework-sheet homework-task homework-task-start" id="hw2" aria-label="HW2">
        <div className="homework-section-heading">
          <span className="eyebrow">HW2 · HOMEWORK SHEET</span>
          <p>レッスンでも練習した、/oʊ/と/ɒ/の3組を順番に発音してください。</p>
        </div>
        <figure className="homework-image-card homework-image-card-small">
          <img src="/assets/homework-hw2.png" alt="Homework：/oʊ/と/ɒ/を聞き分けるcoalとcall、showとShaw、droneとdrawnの練習一覧" />
          <figcaption><span>LESSON 01 · HW2</span><a href="/assets/homework-hw2.png" download>画像を保存</a></figcaption>
        </figure>
        <div className="homework-next" aria-hidden="true"><span>NEXT</span><strong>↓</strong></div>
        <div className="homework-video-block" aria-labelledby="homework-video-title-2">
          <div className="homework-video-heading">
            <span className="eyebrow">HW2 · SUPPORT VIDEO</span>
            <h3 id="homework-video-title-2">解説動画を見る</h3>
          </div>
          <div className="homework-video-shell">
            <iframe src={`https://player.vimeo.com/video/${homeworkVideoId2}?dnt=1&title=0&byline=0&portrait=0`} title="LESSON 01 Homework HW2" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <div className="password-note">
            <span className="lock-mark" aria-hidden="true">●</span>
            視聴パスワード : slackのメッセージをご確認ください
          </div>
        </div>
      </section>

      <footer className="homework-footer"><span className="brand"><span className="brand-mark" aria-hidden="true">O</span>特練</span><a href="/#part-05">LESSON 01へ戻る</a></footer>
    </main>
  );
}
