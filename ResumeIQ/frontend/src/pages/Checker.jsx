import { Link } from "react-router-dom";
import Dropzone from "../components/Dropzone.jsx";
import Icon from "../components/Icons.jsx";
import ResultSteps from "../components/ResultSteps.jsx";
import History from "../components/History.jsx";
import { useAnalysis } from "../context/AnalysisContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { SAMPLE_JD } from "../data/sampleJd.js";

export default function Checker() {
  const { file, chooseFile, jd, setJd, result, loading, error, run, clearResult } = useAnalysis();
  const { user } = useAuth();
  const canSubmit = file && jd.trim().length >= 30 && !loading;

  return (
    <>
    <section className="page-banner compact">
      <div className="container">
        <span className="eyebrow">Resume Checker</span>
        <h1>Check your resume against a job</h1>
        <p className="lead">Add your resume and a job description. You get a 5-step report: your score, skills match, resume check, what to improve, and a new resume tailored to the job.</p>
      </div>
    </section>
    <div className="container page-pad">

      {result && !loading ? (
        <>
          <div className="panel analyzed-bar">
            <div>
              <b>{file?.name}</b>
              <small>{result.job_title ? `Checked against: ${result.job_title}` : "Checked against your job description"}</small>
            </div>
            <div className="result-actions">
              <button className="btn small ghost" onClick={clearResult}>Edit and check again</button>
            </div>
          </div>
          <ResultSteps result={result} />
        </>
      ) : (
      <div className="layout">
        <aside className="panel input-panel">
          <h2>1. Your resume</h2>
          <Dropzone file={file} onFile={chooseFile} />

          <div className="label-row">
            <h2>2. Job description</h2>
            <button type="button" className="link-btn" onClick={() => setJd(SAMPLE_JD)}>
              Use a sample
            </button>
          </div>
          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the full job description here"
            rows={10}
            aria-label="Job description"
          />
          <p className="hint">
            {jd.trim().length < 30 ? "Paste at least a few lines." : `${jd.length} characters`}
          </p>

          <button className="btn block" disabled={!canSubmit} onClick={run}>
            {loading ? "Analyzing..." : "Analyze resume"}
          </button>

          <div className="history-box">
            <h3>Recent checks</h3>
            {user ? (
              <History refreshKey={result} />
            ) : (
              <p className="hint">
                <Link to="/login">Log in</Link> to save your checks and compare them over time.
              </p>
            )}
          </div>
        </aside>

        <section className="results" aria-live="polite">
          {loading && (
            <div className="panel state-box">
              <div className="spinner" aria-hidden="true" />
              <h2>Reading your resume</h2>
              <p>Matching keywords and writing feedback. This takes a few seconds.</p>
            </div>
          )}

          {error && !loading && (
            <div className="panel error-box" role="alert">
              <h2>Couldn't analyze the resume</h2>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && !result && (
            <div className="panel state-box">
              <h2>Your results appear here</h2>
              <p>Add your resume and a job description, then press Analyze. You will get:</p>
              <ol className="empty-steps">
                {[
                  ["target", "1. Match score", "Your score out of 100 for this job"],
                  ["search", "2. Skills match", "Which job skills you have and which are missing"],
                  ["shield", "3. Resume check", "Sections, contact details and measurable results"],
                  ["sparkles", "4. Improvements", "What to fix, most important first"],
                  ["file", "5. New resume", "A template for this job that you can edit and download"],
                ].map(([icon, title, text]) => (
                  <li key={title}>
                    <span className="icon-box"><Icon name={icon} size={20} /></span>
                    <div>
                      <b>{title}</b>
                      <span>{text}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

        </section>
      </div>
      )}
    </div>
    </>
  );
}
