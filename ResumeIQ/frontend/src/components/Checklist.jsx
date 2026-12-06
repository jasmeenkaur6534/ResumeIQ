const SECTION_LABELS = {
  summary: "Summary or objective",
  skills: "Skills",
  projects: "Projects",
  education: "Education",
  experience: "Experience or internships",
  certifications: "Certifications",
};

const CONTACT_LABELS = {
  email: "Email address",
  phone: "Phone number",
  linkedin: "LinkedIn link",
  github: "GitHub link",
};

function Row({ ok, label }) {
  return (
    <li className={ok ? "ok" : "no"}>
      <span className="mark" aria-hidden="true">{ok ? "\u2713" : "\u2715"}</span>
      <span>{label}</span>
      <span className="sr-only">{ok ? "found" : "missing"}</span>
    </li>
  );
}

export default function Checklist({ sections, contact, hasMetrics }) {
  return (
    <div className="panel">
      <h2>Resume checklist</h2>
      <div className="two-col">
        <div>
          <h3>Sections</h3>
          <ul className="checks">
            {Object.entries(SECTION_LABELS).map(([key, label]) => (
              <Row key={key} ok={sections[key]} label={label} />
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact and impact</h3>
          <ul className="checks">
            {Object.entries(CONTACT_LABELS).map(([key, label]) => (
              <Row key={key} ok={contact[key]} label={label} />
            ))}
            <Row ok={hasMetrics} label="Numbers and measurable results" />
          </ul>
        </div>
      </div>
    </div>
  );
}
