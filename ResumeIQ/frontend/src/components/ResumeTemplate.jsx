function Skills({ list }) {
  return (
    <ul className="rt-skills">
      {list.map(([label, items], i) => (
        <li key={i}>
          <b>{label}:</b> {items}
        </li>
      ))}
    </ul>
  );
}

function Jobs({ list }) {
  return list.map((j, i) => (
    <div key={i} className="rt-item">
      <div className="rt-item-head">
        <b>{j.role}</b>
        <span>{j.years}</span>
      </div>
      <div className="rt-school">{j.company}</div>
      <ul>
        {j.points.map((pt, k) => (
          <li key={k}>{pt}</li>
        ))}
      </ul>
    </div>
  ));
}

function Projects({ list }) {
  return list.map((p, i) => (
    <div key={i} className="rt-item">
      <div className="rt-item-head">
        <b>{p.name}</b>
        <span>{p.stack}</span>
      </div>
      <ul>
        {p.points.map((pt, k) => (
          <li key={k}>{pt}</li>
        ))}
      </ul>
    </div>
  ));
}

function Education({ list }) {
  return list.map(([degree, school, years], i) => (
    <div key={i} className="rt-item">
      <div className="rt-item-head">
        <b>{degree}</b>
        <span>{years}</span>
      </div>
      <div className="rt-school">{school}</div>
    </div>
  ));
}

function Extras({ extras }) {
  if (!extras) return null;
  return (
    <ul>
      {extras.items.map((e, k) => (
        <li key={k}>{e}</li>
      ))}
    </ul>
  );
}

function Section({ title, children }) {
  return (
    <section className="rt-section">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

function Header({ r }) {
  return (
    <header className="rt-header">
      <h3>{r.name}</h3>
      <p className="rt-title">{r.title}</p>
      <p className="rt-contact">{r.contact.join("  |  ")}</p>
    </header>
  );
}

export default function ResumeTemplate({ template }) {
  const { layout, resume: r, accent, dark, variant } = template;
  const style = { "--rt-accent": accent, "--rt-dark": dark || accent };
  const cls = `rt rt-${layout}${variant ? ` rt-v-${variant}` : ""}`;

  if (layout === "split") {
    return (
      <div className={cls} style={style}>
        <Header r={r} />
        <div className="rt-split-body">
          <div className="rt-split-main">
            {r.summary?.trim() && (
              <Section title="Profile">
                <p>{r.summary}</p>
              </Section>
            )}
            {r.experience?.length > 0 && (
              <Section title="Experience">
                <Jobs list={r.experience} />
              </Section>
            )}
            {r.projects?.length > 0 && (
              <Section title="Projects">
                <Projects list={r.projects} />
              </Section>
            )}
          </div>
          <div className="rt-split-side">
            {r.skills?.length > 0 && (
              <Section title="Skills">
                <Skills list={r.skills} />
              </Section>
            )}
            {r.education?.length > 0 && (
              <Section title="Education">
                <Education list={r.education} />
              </Section>
            )}
            {r.extras?.items?.length > 0 && (
              <Section title={r.extras.title}>
                <Extras extras={r.extras} />
              </Section>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (layout === "sidebar") {
    return (
      <div className={cls} style={style}>
        <aside>
          <h3>{r.name}</h3>
          <p className="rt-title">{r.title}</p>
          <h4>Contact</h4>
          <ul className="rt-contact-list">
            {r.contact.map((c, k) => (
              <li key={k}>{c}</li>
            ))}
          </ul>
          <h4>Skills</h4>
          <Skills list={r.skills} />
          <h4>Education</h4>
          {r.education.map(([d, s, y], k) => (
            <div key={k} className="rt-side-edu">
              <b>{d}</b>
              <span>{s}</span>
              <span>{y}</span>
            </div>
          ))}
          {r.extras?.items?.length > 0 && (
            <>
              <h4>{r.extras.title}</h4>
              <ul className="rt-contact-list">
                {r.extras.items.map((e, k) => (
                  <li key={k}>{e}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
        <div className="rt-main">
          {r.summary?.trim() && (
            <Section title="Profile">
              <p>{r.summary}</p>
            </Section>
          )}
          {r.experience?.length > 0 && (
            <Section title="Experience">
              <Jobs list={r.experience} />
            </Section>
          )}
          {r.projects?.length > 0 && (
            <Section title="Projects">
              <Projects list={r.projects} />
            </Section>
          )}
        </div>
      </div>
    );
  }

  if (layout === "creative") {
    return (
      <div className={cls} style={style}>
        <header className="rt-band">
          <h3>{r.name}</h3>
          <p>{r.title}</p>
          <span>{r.contact.join("   |   ")}</span>
        </header>
        <div className="rt-cbody">
          <div>
            {r.summary?.trim() && (
              <Section title="About me">
                <p>{r.summary}</p>
              </Section>
            )}
            {r.projects?.length > 0 && (
              <Section title="Selected projects">
                <Projects list={r.projects} />
              </Section>
            )}
            {r.experience?.length > 0 && (
              <Section title="Experience">
                <Jobs list={r.experience} />
              </Section>
            )}
          </div>
          <div className="rt-cside">
            <Section title="Skills">
              <div className="rt-pills">
                {r.skills.flatMap(([, items]) => items.split(", ")).map((s, k) => (
                  <span key={k}>{s}</span>
                ))}
              </div>
            </Section>
            {r.education?.length > 0 && (
              <Section title="Education">
                <Education list={r.education} />
              </Section>
            )}
            {r.extras?.items?.length > 0 && (
              <Section title={r.extras.title}>
                <Extras extras={r.extras} />
              </Section>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (layout === "executive") {
    return (
      <div className={cls} style={style}>
        <header className="rt-header">
          <h3>{r.name}</h3>
          <p className="rt-title">{r.title}</p>
          <p className="rt-contact">{r.contact.join("  |  ")}</p>
        </header>
        <Section title="Executive summary">
          <p>{r.summary}</p>
        </Section>
        <Section title="Core competencies">
          <div className="rt-comp">
            {r.skills.map(([label, items]) => (
              <div key={label}>
                <b>{label}</b>
                <span>{items}</span>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Professional experience">
          <Jobs list={r.experience} />
        </Section>
        {r.education?.length > 0 && (
          <Section title="Education">
            <Education list={r.education} />
          </Section>
        )}
        {r.extras?.items?.length > 0 && (
          <Section title={r.extras.title}>
            <Extras extras={r.extras} />
          </Section>
        )}
      </div>
    );
  }

  if (layout === "student") {
    return (
      <div className={cls} style={style}>
        <Header r={r} />
        {r.education?.length > 0 && (
          <Section title="Education">
            <Education list={r.education} />
          </Section>
        )}
        {r.experience?.length > 0 && (
          <Section title="Internships and experience">
            <Jobs list={r.experience} />
          </Section>
        )}
        {r.projects?.length > 0 && (
          <Section title="Projects">
            <Projects list={r.projects} />
          </Section>
        )}
        {r.skills?.length > 0 && (
          <Section title="Skills">
            <Skills list={r.skills} />
          </Section>
        )}
        {r.extras?.items?.length > 0 && (
          <Section title={r.extras.title}>
            <Extras extras={r.extras} />
          </Section>
        )}
      </div>
    );
  }

  if (layout === "tech") {
    return (
      <div className={cls} style={style}>
        <Header r={r} />
        {r.summary?.trim() && (
          <Section title="Summary">
            <p>{r.summary}</p>
          </Section>
        )}
        {r.skills?.length > 0 && (
          <Section title="Technical skills">
            <Skills list={r.skills} />
          </Section>
        )}
        {r.experience?.length > 0 && (
          <Section title="Experience">
            <Jobs list={r.experience} />
          </Section>
        )}
        {r.projects?.length > 0 && (
          <Section title="Projects">
            <Projects list={r.projects} />
          </Section>
        )}
        {r.education?.length > 0 && (
          <Section title="Education">
            <Education list={r.education} />
          </Section>
        )}
        {r.extras?.items?.length > 0 && (
          <Section title={r.extras.title}>
            <Extras extras={r.extras} />
          </Section>
        )}
      </div>
    );
  }

  return (
    <div className={cls} style={style}>
      <Header r={r} />
      {r.summary?.trim() && (
        <Section title="Summary">
          <p>{r.summary}</p>
        </Section>
      )}
      {r.skills?.length > 0 && (
        <Section title="Skills">
          <Skills list={r.skills} />
        </Section>
      )}
      {r.experience?.length > 0 && (
        <Section title="Experience">
          <Jobs list={r.experience} />
        </Section>
      )}
      {r.projects?.length > 0 && (
        <Section title="Projects">
          <Projects list={r.projects} />
        </Section>
      )}
      {r.education?.length > 0 && (
        <Section title="Education">
          <Education list={r.education} />
        </Section>
      )}
      {r.extras?.items?.length > 0 && (
        <Section title={r.extras.title}>
          <Extras extras={r.extras} />
        </Section>
      )}
    </div>
  );
}
