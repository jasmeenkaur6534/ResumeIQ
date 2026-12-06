import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";
import ResumeTemplate from "../components/ResumeTemplate.jsx";
import TemplateThumb from "../components/TemplateThumb.jsx";
import { FILTERS, TEMPLATES } from "../data/templates.js";

export default function Templates() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const shown = filter === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.tags.includes(filter));

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Resume templates</span>
          <h1>Find a layout that fits your career</h1>
          <p className="lead">
            {TEMPLATES.length} professional templates for freshers, experienced professionals, creatives,
            healthcare, education and more. Preview one, edit the text, and save it as a PDF. Templates marked
            ATS-friendly use a simple structure that hiring software can read.
          </p>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter templates">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter ${filter === f ? "active" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
            <span className="filter-count">{shown.length} {shown.length === 1 ? "template" : "templates"}</span>
          </div>

          <div className="template-grid">
            {shown.map((t, i) => (
              <Reveal key={t.id} delay={(i % 4) * 70} as="article" className="template-card">
                <button className="thumb" onClick={() => setActive(t)} aria-label={`Preview ${t.name} template`}>
                  <TemplateThumb template={t} />
                  <span className="thumb-hover"><Icon name="eye" size={18} /> Preview</span>
                </button>
                <div className="template-info">
                  <h2>{t.name}</h2>
                  <p className="role">{t.role}</p>
                  <div className="chips">
                    {t.tags.map((tag) => (
                      <span key={tag} className={`chip ${tag === "ATS-friendly" ? "good" : "neutral"}`}>{tag}</span>
                    ))}
                  </div>
                  <p>{t.description}</p>
                  <button className="btn small outline" onClick={() => setActive(t)}>Preview and edit</button>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="tip-line">
            After you pick a layout, <Link to="/checker">run your resume through the checker</Link> to see how it scores against a job.
          </p>
        </div>
      </section>

      {active && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`${active.name} template preview`} onClick={() => setActive(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-bar">
              <div>
                <h2>{active.name}</h2>
                <p>{active.role}. {active.description}</p>
              </div>
              <div className="modal-actions">
                <button className="btn small" onClick={() => window.print()}>
                  <Icon name="download" size={16} /> Print or save as PDF
                </button>
                <button className="btn small ghost" onClick={() => setActive(null)}>Close</button>
              </div>
            </div>
            <div className="modal-scroll">
              <p className="edit-hint">Click any text on the page to edit it, then press Print or save as PDF.</p>
              <div className="print-area" contentEditable suppressContentEditableWarning spellCheck={false}>
                <ResumeTemplate template={active} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
