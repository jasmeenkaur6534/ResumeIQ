import { useState } from "react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button className="copy" onClick={copy}>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function AiTips({ feedback }) {
  const { tips = [], rewritten_bullets = [], source, note } = feedback;

  return (
    <div className="panel">
      <div className="tips-head">
        <h2>How to improve</h2>
        <span className={`badge ${source === "gemini" ? "ai" : ""}`}>
          {source === "gemini" ? "Written by AI" : "Rule-based tips"}
        </span>
      </div>
      {note && <p className="hint">{note}</p>}

      <ol className="tips">
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ol>

      {rewritten_bullets.length > 0 && (
        <>
          <h3>Bullet points to adapt</h3>
          <div className="bullets">
            {rewritten_bullets.map((b, i) => (
              <div key={i} className="bullet">
                <p>{b}</p>
                <CopyButton text={b} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
