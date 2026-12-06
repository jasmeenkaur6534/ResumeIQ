import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import AiTips from "./AiTips.jsx";
import Checklist from "./Checklist.jsx";
import Icon from "./Icons.jsx";
import ResumeBuilder from "./ResumeBuilder.jsx";
import ScoreCard from "./ScoreCard.jsx";

const STEPS = [
  { id: "score", label: "Match score", icon: "target", title: "How well does your resume match this job?" },
  { id: "skills", label: "Skills match", icon: "search", title: "Which skills from the job description do you have?" },
  { id: "health", label: "Resume check", icon: "shield", title: "Is your resume complete and easy for ATS to read?" },
  { id: "fix", label: "Improvements", icon: "sparkles", title: "What to improve, in order of importance" },
  { id: "resume", label: "New resume", icon: "file", title: "Your resume, tailored to this job" },
];

const tone = (n) => (n >= 75 ? "good" : n >= 50 ? "warn" : "bad");

function Bar({ value, className = "" }) {
  return (
    <div className={`bar ${className}`} role="img" aria-label={`${Math.round(value)} percent`}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function Stat({ value, label, kind }) {
  return (
    <div className={`stat ${kind || ""}`}>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

function StepScore({ result }) {
  const total = result.matched_keywords.length + result.missing_keywords.length;
  const sectionsFound = Object.values(result.sections).filter(Boolean).length;
  const sectionsTotal = Object.keys(result.sections).length;
  const advice =
    result.score >= 75
      ? "This is a strong match. Fix the small gaps in the next steps and you are ready to apply."
      : result.score >= 50
      ? "A decent start. A few targeted changes to your skills and bullet points can lift this a lot."
      : "Right now this resume would likely be filtered out for this job. The next steps show exactly what to change.";

  return (
    <>
      <ScoreCard result={result} />
      <div className="panel">
        <h2>In plain words</h2>
        <p>{advice}</p>
        <div className="stat-row">
          <Stat value={`${result.matched_keywords.length}/${total}`} label="job keywords found" kind="good" />
          <Stat value={result.missing_keywords.length} label="keywords missing" kind={result.missing_keywords.length ? "bad" : "good"} />
          <Stat value={`${sectionsFound}/${sectionsTotal}`} label="resume sections found" kind={sectionsFound >= 5 ? "good" : "warn"} />
        </div>
        <p className="hint">Scores are estimates. Real ATS software differs between companies, so use this as a guide.</p>
      </div>
    </>
  );
}

function StepSkills({ result }) {
  const total = result.matched_keywords.length + result.missing_keywords.length;
  const pct = total ? (result.matched_keywords.length / total) * 100 : 0;

  return (
    <>
      <div className="panel span-all">
        <div className="bar-head">
          <h2>Overall skills match</h2>
          <b className={tone(pct)}>{Math.round(pct)}%</b>
        </div>
        <Bar value={pct} className={tone(pct)} />
        <p className="hint">
          You have {result.matched_keywords.length} of the {total} keywords this job description stresses most.
        </p>
      </div>

      {result.breakdown.map((g) => {
        const gp = (g.matched.length / g.total) * 100;
        return (
          <div className="panel" key={g.label}>
            <div className="bar-head">
              <h2>{g.label}</h2>
              <b className={tone(gp)}>{g.matched.length} of {g.total}</b>
            </div>
            <Bar value={gp} className={tone(gp)} />
            {g.matched.length > 0 && (
              <div className="kw-group">
                <h3>You have</h3>
                <div className="chips">
                  {g.matched.map((k) => <span key={k} className="chip good">{"\u2713"} {k}</span>)}
                </div>
              </div>
            )}
            {g.missing.length > 0 && (
              <div className="kw-group">
                <h3>Missing from your resume</h3>
                <div className="chips">
                  {g.missing.map((k) => <span key={k} className="chip bad">{k}</span>)}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

function StepHealth({ result }) {
  return (
    <>
      <Checklist sections={result.sections} contact={result.contact} hasMetrics={result.has_metrics} />
      <div className="panel">
        <h2>Why these checks matter</h2>
        <ul className="why-list">
          <li><b>Clear sections.</b> ATS software sorts your text under headings like Skills, Education and Projects. Unusual headings can leave parts unread.</li>
          <li><b>Contact details.</b> An email and phone number in plain text at the top of page one let a recruiter reach you.</li>
          <li><b>Numbers.</b> Bullets with figures, such as users, percentages or time saved, are easier to trust than general claims.</li>
          <li><b>Simple layout.</b> Single column, standard fonts and no text inside images keep your resume readable by software.</li>
        </ul>
      </div>
    </>
  );
}

function StepFix({ result }) {
  const label = { high: "Do first", medium: "Next", low: "Nice to have" };
  return (
    <>
      <div className="panel">
        <h2>Your fix list</h2>
        {result.improvements.length === 0 && <p>Nothing major to fix. Nicely done.</p>}
        <ol className="fixes">
          {result.improvements.map((it, i) => (
            <li key={i} className={`fix ${it.priority}`}>
              <span className="fix-num" aria-hidden="true">{i + 1}</span>
              <div>
                <div className="fix-title">
                  <b>{it.title}</b>
                  <span className={`prio ${it.priority}`}>{label[it.priority]}</span>
                </div>
                <p>{it.detail}</p>
                {it.keywords && (
                  <div className="chips">
                    {it.keywords.map((k) => <span key={k} className="chip bad">{k}</span>)}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <AiTips feedback={result.ai_feedback} />
    </>
  );
}

function StepResume({ result }) {
  return (
    <>
      <div className="panel note-panel">
        <p>
          <b>Your starting draft is ready.</b> We reused what we found in your PDF (name, contact, education, projects),
          wrote a summary aimed at this job, and put the skills you already have first. Edit anything on the left and the
          preview updates. Check every line before you send it, because we cannot know your real experience.
        </p>
      </div>
      <ResumeBuilder draft={result.resume_draft} missing={result.missing_keywords} jobTitle={result.job_title} />
    </>
  );
}

export default function ResultSteps({ result }) {
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const top = useRef(null);

  function go(i) {
    setStep(i);
    setSeen((s) => new Set(s).add(i));
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const current = STEPS[step];
  const body = [
    <StepScore result={result} />,
    <StepSkills result={result} />,
    <StepHealth result={result} />,
    <StepFix result={result} />,
    <StepResume result={result} />,
  ][step];

  return (
    <div className="wizard" ref={top}>
      <ol className="stepper" aria-label="Report steps">
        {STEPS.map((s, i) => (
          <li key={s.id} className={`${i === step ? "current" : ""} ${seen.has(i) && i !== step ? "done" : ""}`}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined}>
              <span className="dot">{seen.has(i) && i !== step ? "\u2713" : i + 1}</span>
              <span className="step-label">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <header className="step-head">
        <span className="eyebrow">Step {step + 1} of {STEPS.length}</span>
        <h2>{current.title}</h2>
        {result.job_title && step === 0 && <p className="hint">Checked against: {result.job_title}</p>}
      </header>

      <div className={`step-body ${step < 4 ? "two" : ""}`} key={current.id} aria-live="polite">{body}</div>

      <div className="step-nav">
        <button type="button" className="btn ghost" onClick={() => go(step - 1)} disabled={step === 0}>
          <Icon name="back" size={16} /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" className="btn" onClick={() => go(step + 1)}>
            Next: {STEPS[step + 1].label} <Icon name="arrow" size={16} />
          </button>
        ) : (
          <Link to="/templates" className="btn ghost">More resume templates</Link>
        )}
      </div>
    </div>
  );
}
