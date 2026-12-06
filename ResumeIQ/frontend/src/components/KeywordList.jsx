export default function KeywordList({ matched, missing }) {
  return (
    <div className="panel">
      <h2>Keywords</h2>
      <div className="kw-group">
        <h3>Found in your resume ({matched.length})</h3>
        {matched.length ? (
          <div className="chips">
            {matched.map((k) => (
              <span key={k} className="chip good">{k}</span>
            ))}
          </div>
        ) : (
          <p className="hint">None of the job's keywords were found.</p>
        )}
      </div>
      <div className="kw-group">
        <h3>Missing from your resume ({missing.length})</h3>
        {missing.length ? (
          <div className="chips">
            {missing.map((k) => (
              <span key={k} className="chip bad">{k}</span>
            ))}
          </div>
        ) : (
          <p className="hint">Nothing missing. Every keyword is covered.</p>
        )}
      </div>
    </div>
  );
}
