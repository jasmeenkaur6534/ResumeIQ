import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Dropzone from "../components/Dropzone.jsx";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";
import ScoreDemo from "../components/ScoreDemo.jsx";
import TemplateThumb from "../components/TemplateThumb.jsx";
import { useAnalysis } from "../context/AnalysisContext.jsx";
import { TEMPLATES } from "../data/templates.js";

const WORDS = ["hired.", "noticed.", "shortlisted."];

const ROLES = [
  "Students", "Freshers", "Software developers", "Designers", "Marketers", "Nurses", "Teachers",
  "Business analysts", "Managers", "Career changers", "Engineers", "Accountants",
];

const FEATURES = [
  { icon: "target", title: "Match score out of 100", text: "See how closely your resume fits a job, with keyword match and text similarity shown separately." },
  { icon: "search", title: "Keyword gap finder", text: "Spot the skills a job asks for that your resume never mentions, so you know what to add or learn." },
  { icon: "shield", title: "Section and contact checks", text: "Check for Skills, Projects, Education, Experience and links like GitHub and LinkedIn." },
  { icon: "sparkles", title: "AI suggestions", text: "Get tips written for your resume and example bullet points you can adapt to your own work." },
  { icon: "layout", title: "Professional templates", text: "Start from layouts built for freshers, experienced professionals, creatives, nurses, teachers and more." },
  { icon: "history", title: "Score history", text: "Log in to save each check and see your score improve as you update your resume." },
];

const STEPS = [
  { icon: "upload", title: "Upload your resume", text: "Drop a PDF on this page. It carries over to the Resume Checker automatically." },
  { icon: "file", title: "Paste the job description", text: "Copy the full posting for the job you want to apply for." },
  { icon: "chart", title: "Read your report", text: "See your score, the keywords you are missing, and what to change first." },
];

export default function Home() {
  const navigate = useNavigate();
  const { file, chooseFile } = useAnalysis();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);

  function handleFile(f) {
    chooseFile(f);
    navigate("/checker");
  }

  return (
    <>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">AI-powered resume checker</span>
            <h1>
              Make a resume
              <br />
              that gets you
              <br />
              <span className="rotator" key={wordIndex}>{WORDS[wordIndex]}</span>
            </h1>
            <p className="lead">
              Upload your resume and a job description. ResumeIQ shows your match score, the keywords you
              are missing, and exactly what to fix before you apply.
            </p>
            <div className="hero-actions">
              <Link to="/checker" className="btn large">
                Check My Resume <Icon name="arrow" size={18} />
              </Link>
              <Link to="/#how-it-works" className="btn large outline">How it Works</Link>
            </div>
            <ul className="trust-row">
              <li><Icon name="check" size={16} /> Free to use</li>
              <li><Icon name="lock" size={16} /> PDF never stored</li>
              <li><Icon name="clock" size={16} /> Results in seconds</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hv-frame">
              <div className="panel upload-card">
                <h2>Start with your resume</h2>
                <Dropzone file={file} onFile={handleFile} large />
                <p className="hint">
                  After you choose a file, we take you to the Resume Checker to add the job description.
                </p>
              </div>
            </div>

            <div className="float-card ai" aria-hidden="true">
              <strong>AI Suggestion</strong>
              <em>"Add numbers to your project bullets, like 'cut load time by 30%'."</em>
              <span className="float-note">Example</span>
            </div>
            <div className="float-badge" aria-hidden="true">
              <b>82</b>
              <span>Sample match score</span>
            </div>
          </div>
        </div>
      </section>

      <section className="marquee-band" aria-label="ResumeIQ is built for every job seeker">
        <p className="marquee-title">Built for every job seeker</p>
        <div className="marquee">
          <ul className="marquee-track">
            {[...ROLES, ...ROLES].map((r, i) => (
              <li key={r + i} aria-hidden={i >= ROLES.length}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Features</span>
            <h2 className="section-title">Everything you need to improve your resume</h2>
            <p className="lead">From a quick score to specific fixes, ResumeIQ shows you where your resume stands.</p>
          </Reveal>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 70} className="feature-card">
                <span className="icon-box"><Icon name={f.icon} size={24} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Try it</span>
            <h2 className="section-title">See how keywords change your score</h2>
            <p className="lead">
              Add the missing keywords to this sample resume and watch the match score move. The real
              checker does this for your own resume.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ScoreDemo />
          </Reveal>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title">Three steps to a stronger resume</h2>
          </Reveal>
          <ol className="steps-grid">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="step-card">
                <span className="step-index">0{i + 1}</span>
                <span className="icon-box"><Icon name={s.icon} size={24} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="section-head row">
            <div>
              <span className="eyebrow">Templates</span>
              <h2 className="section-title">Start from a professional layout</h2>
              <p className="lead">Templates for freshers, experienced professionals, creatives, healthcare and more.</p>
            </div>
            <Link to="/templates" className="btn outline">
              View all {TEMPLATES.length} templates <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
          <div className="home-templates">
            {TEMPLATES.slice(0, 8).map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <Link to="/templates" className="home-template" aria-label={`${t.name} template`}>
                  <TemplateThumb template={t} />
                  <span className="ht-label">
                    <b>{t.name}</b>
                    <small>{t.role}</small>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-full">
        <div className="container cta-inner">
          <Reveal>
            <h2>Ready to see how your resume scores?</h2>
            <p>It takes less than a minute and needs no account.</p>
          </Reveal>
          <Reveal delay={100}>
            <Link to="/checker" className="btn large light">
              Open the Resume Checker <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
