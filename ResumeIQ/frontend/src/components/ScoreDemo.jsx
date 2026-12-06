import { useState } from "react";
import ScoreCard from "./ScoreCard.jsx";
import Icon from "./Icons.jsx";

const KEYWORDS = ["Python", "React", "REST API", "SQL", "Git", "Docker", "FastAPI", "Communication"];
const START = new Set(["Python", "React", "Git"]);

function compute(found) {
  const keywordScore = (found / KEYWORDS.length) * 100;
  const similarity = 22 + (found - START.size) * 2.5;
  const score = Math.round(0.6 * keywordScore + 0.4 * Math.min(similarity / 45, 1) * 100);
  const verdict = score >= 75 ? "Strong match" : score >= 50 ? "Decent match, needs tuning" : "Weak match";
  return {
    score,
    verdict,
    keyword_score: Math.round(keywordScore * 10) / 10,
    similarity: Math.round(similarity * 10) / 10,
  };
}

export default function ScoreDemo() {
  const [added, setAdded] = useState(() => new Set(START));

  function toggle(k) {
    setAdded((prev) => {
      const next = new Set(prev);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });
  }

  const result = compute(added.size);

  return (
    <div className="demo">
      <div className="demo-keys">
        <h3>Job keywords</h3>
        <p className="hint">Click a keyword to add it to, or remove it from, the sample resume.</p>
        <div className="chips">
          {KEYWORDS.map((k) => {
            const on = added.has(k);
            return (
              <button
                key={k}
                type="button"
                className={`chip-btn ${on ? "on" : "off"}`}
                aria-pressed={on}
                onClick={() => toggle(k)}
              >
                <Icon name={on ? "check" : "plus"} size={14} />
                {k}
              </button>
            );
          })}
        </div>
        <button type="button" className="link-btn" onClick={() => setAdded(new Set(START))}>
          Reset demo
        </button>
      </div>
      <div className="demo-score" aria-live="polite">
        <ScoreCard result={result} />
        <p className="hint">Demo with sample data. Your real score comes from the Resume Checker.</p>
      </div>
    </div>
  );
}
