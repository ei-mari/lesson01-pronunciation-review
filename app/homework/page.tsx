const homeworkVideoId = "1210975870";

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
        <span className="is-pending" aria-disabled="true"><strong>HW2</strong><span>準備中</span></span>
      </nav>

      <section className="homework-content" id="hw1" aria-labelledby="homework-video-title">
        <div className="homework-section-heading">
          <span className="eyebrow">HW1 · WATCH & PRACTICE</span>
          <h2 id="homework-video-title">HW1｜宿題動画</h2>
          <p>口・舌・あごのフォームと、フレーズのつながりを確認します。</p>
        </div>
        <div className="homework-video-shell">
          <iframe src={`https://player.vimeo.com/video/${homeworkVideoId}?dnt=1&title=0&byline=0&portrait=0`} title="LESSON 01 Homework" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </section>

      <section className="homework-sheet" aria-labelledby="homework-sheet-title">
        <div className="homework-section-heading">
          <span className="eyebrow">HW1 · HOMEWORK SHEET</span>
          <h2 id="homework-sheet-title">練習フレーズ</h2>
          <p>画像を見ながら、6つのフレーズを順番に練習してください。</p>
        </div>
        <figure className="homework-image-card">
          <img src="/assets/homework.png" alt="Homework：æ、ər、θ・ðを含む6つの練習フレーズ一覧" />
          <figcaption><span>LESSON 01 Homework</span><a href="/assets/homework.png" download>画像を保存</a></figcaption>
        </figure>
      </section>

      <section className="homework-steps" aria-labelledby="homework-steps-title">
        <span className="eyebrow">3-STEP PRACTICE</span>
        <h2 id="homework-steps-title">この順番で練習しましょう</h2>
        <div className="homework-step-grid">
          <article><span>01</span><h3>見る</h3><p>宿題動画で、ターゲット音とフレーズの読み方を確認。</p></article>
          <article><span>02</span><h3>まねる</h3><p>画像を見ながら、モデルのフォームとリズムを再現。</p></article>
          <article><span>03</span><h3>繰り返す</h3><p>6つのフレーズを順番に声に出して定着。</p></article>
        </div>
      </section>

      <footer className="homework-footer"><span className="brand"><span className="brand-mark" aria-hidden="true">O</span>特練</span><a href="/#part-05">LESSON 01へ戻る</a></footer>
    </main>
  );
}
