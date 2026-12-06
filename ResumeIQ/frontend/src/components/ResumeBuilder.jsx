import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icons.jsx";
import ResumeTemplate from "./ResumeTemplate.jsx";
import ScaledPage from "./ScaledPage.jsx";
import { TEMPLATES } from "../data/templates.js";

const FORMATS = [
  { id: "classic-business", label: "Classic", ats: true },
  { id: "minimal-marketing", label: "Minimal", ats: true },
  { id: "student-tech", label: "Fresher", ats: true },
  { id: "tech-developer", label: "Tech", ats: true },
  { id: "sidebar-design", label: "Sidebar", ats: false },
  { id: "creative-fresher", label: "Creative", ats: false },
];

const lines = (text) => text.split("\n").map((l) => l.replace(/^[\s\u2022\-*]+/, "").trim()).filter(Boolean);
const list = (text) => text.split(",").map((t) => t.trim()).filter(Boolean);

function toForm(d = {}) {
  return {
    name: d.name || "",
    title: d.title || "",
    email: d.email || "",
    phone: d.phone || "",
    location: d.location || "",
    linkedin: d.linkedin || "",
    github: d.github || "",
    summary: d.summary || "",
    skills: (d.skills || []).join(", "),
    education: d.education?.length ? d.education.map((e) => ({ ...e })) : [{ degree: "", school: "", years: "" }],
    experience: (d.experience || []).map((j) => ({ role: j.role, company: j.company, years: j.years, bullets: j.points.join("\n") })),
    projects: (d.projects || []).map((p) => ({ name: p.name, stack: p.stack, bullets: p.points.join("\n") })),
    certifications: (d.certifications || []).join("\n"),
  };
}

function toResume(f) {
  const exp = f.experience.filter((j) => j.role || j.company || j.bullets.trim());
  const proj = f.projects.filter((p) => p.name || p.stack || p.bullets.trim());
  const edu = f.education.filter((e) => e.degree || e.school);
  const certs = lines(f.certifications);
  const skills = list(f.skills);
  return {
    name: f.name.trim() || "Your Name",
    title: f.title.trim(),
    contact: [f.email, f.phone, f.location, f.linkedin, f.github].map((c) => c.trim()).filter(Boolean),
    summary: f.summary,
    skills: skills.length ? [["Skills", skills.join(", ")]] : [],
    education: edu.map((e) => [e.degree, e.school, e.years]),
    experience: exp.map((j) => ({ role: j.role, company: j.company, years: j.years, points: lines(j.bullets) })),
    projects: proj.map((p) => ({ name: p.name, stack: p.stack, points: lines(p.bullets) })),
    extras: certs.length ? { title: "Certifications", items: certs } : undefined,
  };
}

function Field({ label, value, onChange, placeholder, wide }) {
  return (
    <label className={`field ${wide ? "wide" : ""}`}>
      <span>{label}</span>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

function Area({ label, value, onChange, placeholder, rows = 4, hint }) {
  return (
    <label className="field wide">
      <span>{label}</span>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {hint && <small className="hint">{hint}</small>}
    </label>
  );
}

function Block({ title, children, onRemove }) {
  return (
    <div className="entry">
      <div className="entry-head">
        <b>{title}</b>
        <button type="button" className="icon-btn" onClick={onRemove} aria-label={`Remove ${title}`} title="Remove">
          <Icon name="trash" size={16} />
        </button>
      </div>
      <div className="field-grid">{children}</div>
    </div>
  );
}

export default function ResumeBuilder({ draft, missing = [], jobTitle }) {
  const [form, setForm] = useState(() => toForm(draft));
  const [formatId, setFormatId] = useState("classic-business");

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const setItem = (key, i, field) => (value) =>
    setForm((f) => ({ ...f, [key]: f[key].map((it, idx) => (idx === i ? { ...it, [field]: value } : it)) }));
  const addItem = (key, blank) => setForm((f) => ({ ...f, [key]: [...f[key], blank] }));
  const removeItem = (key, i) => setForm((f) => ({ ...f, [key]: f[key].filter((_, idx) => idx !== i) }));

  const format = TEMPLATES.find((t) => t.id === formatId);
  const template = useMemo(() => ({ ...format, resume: toResume(form) }), [format, form]);

  const skillSet = new Set(list(form.skills).map((s) => s.toLowerCase()));
  const addable = missing.filter((k) => !skillSet.has(k.toLowerCase()));

  useEffect(() => {
    document.body.classList.add("print-portal");
    return () => document.body.classList.remove("print-portal");
  }, []);

  return (
    <div className="builder">
      <div className="builder-form">
        <div className="panel">
          <h2>Pick a format</h2>
          <div className="format-row" role="group" aria-label="Resume format">
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter ${formatId === f.id ? "active" : ""}`}
                aria-pressed={formatId === f.id}
                onClick={() => setFormatId(f.id)}
              >
                {f.label}
                {f.ats && <small> ATS</small>}
              </button>
            ))}
          </div>
          <p className="hint">ATS formats use one simple flow that hiring software reads reliably. Sidebar and Creative look more designed but are harder for ATS to parse.</p>
        </div>

        <div className="panel">
          <h2>Your details</h2>
          <div className="field-grid">
            <Field label="Full name" value={form.name} onChange={set("name")} placeholder="Your full name" />
            <Field label={`Target role${jobTitle ? " (from the job)" : ""}`} value={form.title} onChange={set("title")} placeholder="e.g. Software Developer Intern" />
            <Field label="Email" value={form.email} onChange={set("email")} placeholder="you@email.com" />
            <Field label="Phone" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
            <Field label="City, country" value={form.location} onChange={set("location")} placeholder="Delhi, India" />
            <Field label="LinkedIn" value={form.linkedin} onChange={set("linkedin")} placeholder="linkedin.com/in/yourname" />
            <Field label="GitHub / portfolio" value={form.github} onChange={set("github")} placeholder="github.com/yourname" />
          </div>
        </div>

        <div className="panel">
          <h2>About you</h2>
          <Area
            label="Professional summary"
            rows={4}
            value={form.summary}
            onChange={set("summary")}
            placeholder="2 to 3 lines: who you are, your strongest skills, the role you want."
            hint={`${form.summary.length} characters. Aim for 200 to 400. We wrote a first version for this job, so make it sound like you.`}
          />
        </div>

        <div className="panel">
          <h2>Skills</h2>
          <Area
            label="Skills (separate with commas)"
            rows={3}
            value={form.skills}
            onChange={set("skills")}
            placeholder="Python, React, SQL, Git"
          />
          {addable.length > 0 && (
            <>
              <h3>Asked for in the job, not yet on your resume</h3>
              <div className="chips">
                {addable.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="chip-btn off"
                    onClick={() => set("skills")(form.skills.trim() ? `${form.skills.trim().replace(/,$/, "")}, ${k}` : k)}
                  >
                    <Icon name="plus" size={14} /> {k}
                  </button>
                ))}
              </div>
              <p className="hint">Tap to add, but only for skills you really have. You will be asked about them in the interview.</p>
            </>
          )}
        </div>

        <div className="panel">
          <h2>Education</h2>
          {form.education.map((e, i) => (
            <Block key={i} title={`Education ${i + 1}`} onRemove={() => removeItem("education", i)}>
              <Field wide label="Degree or course" value={e.degree} onChange={setItem("education", i, "degree")} placeholder="B.Tech, Computer Science" />
              <Field label="College or school" value={e.school} onChange={setItem("education", i, "school")} placeholder="Your college name" />
              <Field label="Years" value={e.years} onChange={setItem("education", i, "years")} placeholder="2022 - 2026" />
            </Block>
          ))}
          <button type="button" className="btn small ghost" onClick={() => addItem("education", { degree: "", school: "", years: "" })}>
            <Icon name="plus" size={16} /> Add education
          </button>
        </div>

        <div className="panel">
          <h2>Experience and internships</h2>
          {form.experience.map((j, i) => (
            <Block key={i} title={`Experience ${i + 1}`} onRemove={() => removeItem("experience", i)}>
              <Field label="Role" value={j.role} onChange={setItem("experience", i, "role")} placeholder="Software Intern" />
              <Field label="Company" value={j.company} onChange={setItem("experience", i, "company")} placeholder="Company, City" />
              <Field wide label="Years" value={j.years} onChange={setItem("experience", i, "years")} placeholder="Jun 2025 - Aug 2025" />
              <Area label="What you did (one bullet per line)" value={j.bullets} onChange={setItem("experience", i, "bullets")} rows={4} placeholder="Built X using Y, which improved Z by 30%." />
            </Block>
          ))}
          <button type="button" className="btn small ghost" onClick={() => addItem("experience", { role: "", company: "", years: "", bullets: "" })}>
            <Icon name="plus" size={16} /> Add experience
          </button>
        </div>

        <div className="panel">
          <h2>Projects</h2>
          {form.projects.map((p, i) => (
            <Block key={i} title={`Project ${i + 1}`} onRemove={() => removeItem("projects", i)}>
              <Field label="Project name" value={p.name} onChange={setItem("projects", i, "name")} placeholder="AI Resume Analyzer" />
              <Field label="Tech used" value={p.stack} onChange={setItem("projects", i, "stack")} placeholder="React, FastAPI" />
              <Area label="What you built (one bullet per line)" value={p.bullets} onChange={setItem("projects", i, "bullets")} rows={4} placeholder="Built a web app that ... for 500+ users." />
            </Block>
          ))}
          <button type="button" className="btn small ghost" onClick={() => addItem("projects", { name: "", stack: "", bullets: "" })}>
            <Icon name="plus" size={16} /> Add project
          </button>
        </div>

        <div className="panel">
          <h2>Certifications and achievements</h2>
          <Area label="One per line" rows={3} value={form.certifications} onChange={set("certifications")} placeholder="Python for Everybody, Coursera" />
        </div>

        <button type="button" className="btn ghost" onClick={() => setForm(toForm(draft))}>
          Reset to the draft we made
        </button>
      </div>

      <div className="builder-preview">
        <div className="preview-sticky">
          <div className="preview-bar">
            <h2>Live preview</h2>
            <button type="button" className="btn small" onClick={() => window.print()}>
              <Icon name="download" size={16} /> Download PDF
            </button>
          </div>
          <p className="hint preview-hint">In the print window, choose "Save as PDF" and turn off "Headers and footers".</p>
          <div className="preview-paper">
            <ScaledPage>
              <ResumeTemplate template={template} />
            </ScaledPage>
          </div>
        </div>
      </div>

      {createPortal(
        <div className="print-only">
          <ResumeTemplate template={template} />
        </div>,
        document.body
      )}
    </div>
  );
}
