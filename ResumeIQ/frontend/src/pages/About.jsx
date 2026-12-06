import { useState } from "react";
import { Link } from "react-router-dom";
import AboutArt from "../components/AboutArt.jsx";
import Icon from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";

const HIGHLIGHTS = [
  { icon: "bolt", title: "Free to use", text: "No payment and no account needed to check a resume." },
  { icon: "clock", title: "Results in seconds", text: "Upload, paste a job, and read your report right away." },
  { icon: "lock", title: "PDF never stored", text: "Your file is read for the report and then discarded." },
  { icon: "users", title: "Built for everyone", text: "Freshers, professionals, creatives, nurses, teachers and more." },
];

const BENEFITS = [
  { icon: "target", title: "Know your real match", text: "A clear score shows how well your resume fits a specific job, not just resumes in general." },
  { icon: "search", title: "Find missing keywords", text: "See which skills and tools the job asks for that your resume never mentions." },
  { icon: "shield", title: "Fix structure problems", text: "Catch missing sections, missing contact links and bullets without any numbers." },
  { icon: "sparkles", title: "Write stronger bullets", text: "Get AI tips and example bullet points you can adapt using your own real work." },
  { icon: "layout", title: "Start from proven layouts", text: "Pick a template that suits your career stage and your field." },
  { icon: "history", title: "Track your progress", text: "Log in to save each check and see your score improve over time." },
];

const JOURNEY = [
  { icon: "search", title: "Check", text: "Run your resume against the job you want and read the report." },
  { icon: "file", title: "Fix", text: "Add the real skills you are missing and rewrite weak bullets." },
  { icon: "layout", title: "Format", text: "Move your content into a clean, readable template." },
  { icon: "repeat", title: "Re-check", text: "Upload the new version and watch your score go up." },
];

const AUDIENCE = [
  { icon: "graduation", title: "Students and freshers", text: "Show projects, skills and education clearly when you have no job history yet." },
  { icon: "briefcase", title: "Working professionals", text: "Tailor your resume for each role and highlight measurable results." },
  { icon: "repeat", title: "Career changers", text: "Find which of your skills match a new field and which gaps to fill." },
  { icon: "palette", title: "Creatives", text: "Keep a design-forward resume that is still easy for software to read." },
  { icon: "heartbeat", title: "Healthcare workers", text: "Make licenses, certifications and clinical skills easy to find." },
  { icon: "book", title: "Teachers and trainers", text: "Present experience, certifications and impact in a formal layout." },
];

const PIPELINE = [
  { title: "Read the PDF", text: "We extract the text from your PDF. If the file is a scan or a photo with no real text, we tell you, because hiring software cannot read it either." },
  { title: "Find the keywords in the job", text: "We pull out the skills and tools the job description asks for, such as languages, frameworks, databases and core subjects, ordered by how often they appear." },
  { title: "Compare with your resume", text: "Each keyword is checked against your resume. Found ones are marked as matched, the rest as missing. Common spellings are understood, for example JS and JavaScript." },
  { title: "Measure overall similarity", text: "We turn both documents into number vectors using TF-IDF and compare them with cosine similarity. It shows how close the overall wording of your resume is to the job." },
  { title: "Check structure and contact details", text: "We look for key sections, contact links, and numbers that show results. These are the things recruiters and ATS parsers look for first." },
  { title: "Write advice for you", text: "An AI model reads your resume and the job and suggests specific changes and example bullet points. If AI is not available, you get rule-based tips instead." },
];

const FAQ = [
  { q: "How do I check my resume?", a: "Open the Resume Checker, upload your resume as a PDF, paste the job description and press Analyze. You get a 5-step report in a few seconds." },
  { q: "Which file types can I upload?", a: "PDF files up to 5 MB. If your resume is a Word file, save or export it as a PDF first. Scanned photos of a resume cannot be read." },
  { q: "Is ResumeIQ free? Do I need an account?", a: "It is free, and you can use the checker without an account. Create an account only if you want your past checks saved so you can compare scores over time." },
  { q: "Do you keep a copy of my resume?", a: "No. Your PDF is read to make the report and is not stored. If you are logged in, we save only the file name, the score and the start of the job description." },
  { q: "What does the match score mean?", a: "It shows how closely your resume matches the job description, out of 100. It combines how many of the job's keywords you have with how similar the wording is. It is a guide, not a promise of an interview." },
  { q: "Why is my score low?", a: "The checker compares words. If the job lists a skill and your resume does not name it, it counts as missing. Add the exact names of tools you have really used, and show them in a project or a job bullet." },
  { q: "Should I add every missing keyword?", a: "No. Add only skills you actually have. For the rest, treat the list as things to learn next." },
  { q: "Can I get a new resume made for the job?", a: "Yes. Step 5 of the report gives you a resume draft based on your PDF. You can change your name, about, skills, education, experience and projects, choose a format and download it as a PDF." },
  { q: "How do I change to dark theme?", a: "Click the sun or moon button at the top right of any page. Your choice is remembered the next time you visit." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true" />
      </button>
      {open && <p>{a}</p>}
    </div>
  );
}

export default function About() {
  return (
    <>

      <section className="hero about-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">About ResumeIQ</span>
            <h1>Helping every job seeker send a stronger resume.</h1>
            <p className="lead">
              ResumeIQ is a free resume checker. It compares your resume with a specific job, shows the
              keywords and sections you are missing, and gives clear advice on what to change before you apply.
            </p>
            <div className="hero-actions">
              <Link to="/checker" className="btn large">Check My Resume <Icon name="arrow" size={18} /></Link>
              <Link to="/templates" className="btn large outline">Browse Templates</Link>
            </div>
          </div>
          <div className="hero-visual">
            <AboutArt />
          </div>
        </div>
      </section>

      <section className="highlight-band">
        <div className="container highlight-grid">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 60} className="highlight">
              <span className="icon-box"><Icon name={h.icon} size={22} /></span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Why we exist</span>
            <h2 className="section-title">Good candidates should not be rejected by a bad resume</h2>
            <p className="lead">
              Many employers use software to sort resumes before a person reads them. A strong candidate can
              be missed just because the resume does not mention the right skills in the right way. ResumeIQ
              exists to make that process visible, so you can fix it.
            </p>
          </Reveal>
          <div className="vm-grid">
            <Reveal className="vm-card">
              <span className="icon-box lg"><Icon name="eye" size={28} /></span>
              <h3>Our vision</h3>
              <p>
                A hiring process where a good candidate is never turned away only because their resume was
                not written the way software expects. We want every job seeker to see their resume clearly
                and improve it with confidence.
              </p>
            </Reveal>
            <Reveal delay={100} className="vm-card">
              <span className="icon-box lg"><Icon name="flag" size={28} /></span>
              <h3>Our mission</h3>
              <p>
                To give every job seeker clear, honest and free feedback: which skills are missing, what is
                weak, and how to fix it, explained in plain language instead of jargon.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Benefits</span>
            <h2 className="section-title">How ResumeIQ helps you build a better resume</h2>
          </Reveal>
          <div className="feature-grid">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 70} className="feature-card">
                <span className="icon-box"><Icon name={b.icon} size={24} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-even">
          <Reveal>
            <span className="eyebrow">The improvement loop</span>
            <h2 className="section-title">Check, fix, format, repeat</h2>
            <ol className="journey">
              {JOURNEY.map((j, i) => (
                <li key={j.title}>
                  <span className="icon-box"><Icon name={j.icon} size={22} /></span>
                  <div>
                    <h3>{i + 1}. {j.title}</h3>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={100} className="ba-wrap">
            <div className="ba-card before">
              <span className="ba-tag">Before</span>
              <b className="ba-score">42</b>
              <div className="chips">
                <span className="chip good">Python</span>
                <span className="chip bad">SQL</span>
                <span className="chip bad">Docker</span>
                <span className="chip bad">REST API</span>
              </div>
              <p>Few matching keywords and no numbers in the bullet points.</p>
            </div>
            <div className="ba-arrow" aria-hidden="true"><Icon name="arrow" size={26} /></div>
            <div className="ba-card after">
              <span className="ba-tag">After</span>
              <b className="ba-score">86</b>
              <div className="chips">
                <span className="chip good">Python</span>
                <span className="chip good">SQL</span>
                <span className="chip good">Docker</span>
                <span className="chip good">REST API</span>
              </div>
              <p>Real skills added and every project bullet shows a result.</p>
            </div>
            <p className="hint ba-note">Example only. Results vary by resume and job.</p>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Who it is for</span>
            <h2 className="section-title">Made for every stage of your career</h2>
          </Reveal>
          <div className="feature-grid">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a.title} delay={i * 70} className="feature-card">
                <span className="icon-box"><Icon name={a.icon} size={24} /></span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="container split-even top">
          <Reveal>
            <span className="eyebrow">Under the hood</span>
            <h2 className="section-title">How we analyze your resume</h2>
            <ol className="pipeline">
              {PIPELINE.map((p, i) => (
                <li key={p.title}>
                  <span className="step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="score-info-col">
            <Reveal className="panel">
              <h3>How the score is calculated</h3>
              <p className="formula">Score = 60% keyword match + 40% text similarity</p>
              <p>
                Keyword match is the share of the job's keywords found in your resume. Text similarity is how
                close the overall wording is. Keywords count more because they are what recruiters search for.
              </p>
            </Reveal>
            <Reveal delay={100} className="panel">
              <h3>What the score means</h3>
              <ul className="scale">
                <li><span className="chip good">75 to 100</span> Strong match. Polish and apply.</li>
                <li><span className="chip warn">50 to 74</span> Decent match. Add missing keywords you really have.</li>
                <li><span className="chip bad">0 to 49</span> Weak match. Rework the resume for this job.</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="faq" className="section alt">
        <div className="container narrow">
          <Reveal className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Questions people ask</h2>
          </Reveal>
          <div className="faq">
            {FAQ.map((f) => (
              <FaqItem key={f.q} {...f} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-full">
        <div className="container cta-inner">
          <div>
            <h2>Ready to check your resume?</h2>
            <p>It takes less than a minute and needs no account.</p>
          </div>
          <Link to="/checker" className="btn large light">Open the Resume Checker <Icon name="arrow" size={18} /></Link>
        </div>
      </section>
    </>
  );
}
