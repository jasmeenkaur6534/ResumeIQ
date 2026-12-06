export default function ScoreCard({ result }) {
  const { score, verdict, keyword_score, similarity } = result;
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const tone = score >= 75 ? "good" : score >= 50 ? "warn" : "bad";

  return (
    <div className="panel score-card">
      <div className={`ring ${tone}`}>
        <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label={`Score ${score} out of 100`}>
          <circle className="ring-bg" cx="80" cy="80" r={radius} />
          <circle
            className="ring-fg"
            cx="80"
            cy="80"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 80 80)"
          />
        </svg>
        <div className="ring-number">
          <span>{score}</span>
          <small>out of 100</small>
        </div>
      </div>

      <div className="score-info">
        <h2 className={tone}>{verdict}</h2>
        <dl className="metrics">
          <div>
            <dt>Keyword match</dt>
            <dd>{keyword_score}%</dd>
          </div>
          <div>
            <dt>Text similarity</dt>
            <dd>{similarity}%</dd>
          </div>
        </dl>
        <p className="hint">Final score = 60% keyword match + 40% text similarity.</p>
      </div>
    </div>
  );
}
