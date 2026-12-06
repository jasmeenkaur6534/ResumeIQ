import { useEffect, useState } from "react";
import { fetchHistory } from "../api";
import { formatDate } from "../utils";

export default function History({ refreshKey }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchHistory()
      .then((data) => setItems(data.items))
      .catch(() => setItems([]));
  }, [refreshKey]);

  if (!items.length) {
    return <p className="hint">Your checks will be saved here after you analyze a resume.</p>;
  }

  return (
    <ul className="history">
      {items.map((it) => (
        <li key={it.id}>
          <span className={`history-score ${it.score >= 75 ? "good" : it.score >= 50 ? "warn" : "bad"}`}>
            {it.score}
          </span>
          <span className="history-text">
            <strong>{it.filename}</strong>
            <small>{it.job_snippet}</small>
          </span>
          <time>{formatDate(it.created_at)}</time>
        </li>
      ))}
    </ul>
  );
}
