import re

from scorer import split_sections

BULLET = re.compile(r"^[\u2022\u25cf\u25aa\u2023\-*\u2013\u2014\s]+")
MONTH = r"(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?"
YEARS = re.compile(
    rf"{MONTH}(?:19|20)\d{{2}}\s*(?:-|\u2013|\u2014|to)\s*(?:{MONTH}(?:19|20)\d{{2}}|present|current|ongoing)", re.I
)
ONE_YEAR = re.compile(r"\b(?:19|20)\d{2}\b")
DEGREE = re.compile(
    r"(b\.?\s?tech|m\.?\s?tech|b\.?\s?e\b|b\.?\s?sc|m\.?\s?sc|b\.?\s?com|m\.?\s?com|b\.?\s?a\b|m\.?\s?a\b|bca|mca|mba|bba|"
    r"bachelor|master|diploma|phd|class\s?(?:10|12|x|xii)|(?:10|12)th|higher secondary|senior secondary|secondary school|ssc|hsc|intermediate)",
    re.I,
)

def _clean(line: str) -> str:
    return BULLET.sub("", line).strip()

def guess_job_title(jd: str) -> str:
    for line in jd.splitlines():
        line = line.strip()
        if line:
            return line[:60] if 3 <= len(line) <= 60 and not line.endswith((".", ":")) else ""
    return ""

def _guess_name(text: str) -> str:
    for line in text.splitlines()[:6]:
        line = line.strip()
        if 2 <= len(line.split()) <= 4 and re.fullmatch(r"[A-Za-z][A-Za-z.\-' ]{3,40}", line):
            return line.title() if line.isupper() else line
    return ""

def _education(lines: list[str]) -> list[dict]:
    entries, cur = [], None
    for raw in lines:
        line = _clean(raw)
        if not line:
            continue
        years = YEARS.search(line)
        if DEGREE.search(line):
            if cur:
                entries.append(cur)
            degree = YEARS.sub("", line).strip(" ,|-\u2013")
            cur = {"degree": degree, "school": "", "years": (years.group(0) if years else (ONE_YEAR.findall(line) or [""])[-1])}
        elif cur is not None:
            if not cur["years"] and (years or ONE_YEAR.search(line)):
                cur["years"] = years.group(0) if years else ONE_YEAR.search(line).group(0)
                line = YEARS.sub("", line).strip(" ,|-\u2013")
            if line and not cur["school"] and not re.fullmatch(r"[\d\W]+", line):
                cur["school"] = line
    if cur:
        entries.append(cur)
    return entries[:3]

def _skills_from_section(lines: list[str]) -> list[str]:
    out = []
    for raw in lines:
        line = _clean(raw)
        if ":" in line:
            line = line.split(":", 1)[1]
        for tok in re.split(r"[,;|\u2022\u25cf/]", line):
            tok = tok.strip(" .")
            if 1 <= len(tok) <= 28 and len(tok.split()) <= 3:
                out.append(tok)
    return out

def _bullets(lines: list[str], limit: int) -> list[str]:
    pts = [_clean(l) for l in lines]
    return [p for p in pts if len(p) > 12][:limit]

SPLIT = re.compile(r"\s+[-\u2013\u2014|@]\s+|\s+at\s+|,\s+")

def _grouped(lines: list[str], kind: str) -> list[dict]:
    entries, cur = [], None
    for raw in lines:
        stripped = raw.strip()
        is_bullet = bool(re.match(r"^[\u2022\u25cf\u25aa\u2023\-*\u2013\u2014]\s*", stripped))
        text = _clean(stripped)
        if len(text) < 3:
            continue
        is_header = not is_bullet and len(text) <= 80 and not text.endswith(".")
        if is_header:
            years = YEARS.search(text)
            head = YEARS.sub("", text).strip(" ,|-\u2013\u2014()")
            parts = [p.strip() for p in SPLIT.split(head, maxsplit=1)]
            if kind == "projects":
                cur = {"name": parts[0], "stack": parts[1] if len(parts) > 1 else "", "points": []}
            else:
                cur = {"role": parts[0], "company": parts[1] if len(parts) > 1 else "",
                       "years": years.group(0) if years else "", "points": []}
            entries.append(cur)
        else:
            if cur is None:
                cur = ({"name": "", "stack": "", "points": []} if kind == "projects"
                       else {"role": "", "company": "", "years": "", "points": []})
                entries.append(cur)
            if len(text) > 12:
                cur["points"].append(text)
    return [e for e in entries if (e.get("name") or e.get("role") or e["points"])][:4]

def fallback_summary(title: str, matched: list[str]) -> str:
    skills = [m for m in matched if m not in ("Communication", "Teamwork", "Problem Solving")][:4]
    role = title or "motivated candidate"
    if skills:
        listed = ", ".join(skills[:-1]) + (" and " if len(skills) > 1 else "") + skills[-1]
        return (f"{role} with hands-on experience in {listed}. Keen to apply these skills to build reliable, "
                f"user-focused work and keep learning on the job.")
    return f"{role} who learns quickly and enjoys turning requirements into working results. Add your strongest skills here."

def build_draft(resume_text: str, jd: str, matched: list[str], ai: dict) -> dict:
    sec = split_sections(resume_text)
    title = (ai.get("job_title") or guess_job_title(jd) or "").strip()

    email = re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", resume_text)
    phone = re.search(r"(\+?\d[\d\s\-()]{8,}\d)", resume_text)
    linkedin = re.search(r"linkedin\.com/in/[\w\-%]+", resume_text, re.I)
    github = re.search(r"github\.com/[\w\-]+", resume_text, re.I)

    own = _skills_from_section(sec["skills"])
    seen, skills = set(), []
    for s in matched + own:
        if s.lower() not in seen:
            seen.add(s.lower())
            skills.append(s)

    experience = _grouped(sec["experience"], "experience")
    projects = _grouped(sec["projects"], "projects")

    return {
        "name": _guess_name(resume_text),
        "title": title,
        "email": email.group(0) if email else "",
        "phone": phone.group(0).strip() if phone else "",
        "location": "",
        "linkedin": linkedin.group(0) if linkedin else "",
        "github": github.group(0) if github else "",
        "summary": (ai.get("summary") or "").strip() or fallback_summary(title, matched),
        "skills": skills[:24],
        "education": _education(sec["education"]),
        "experience": experience,
        "projects": projects,
        "certifications": _bullets(sec["certifications"], 5),
    }
