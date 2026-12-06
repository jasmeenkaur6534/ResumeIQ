import re
from collections import Counter

from sklearn.feature_extraction.text import ENGLISH_STOP_WORDS, TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

SKILLS = {
    "Python": [r"python3?"],
    "Java": [r"java"],
    "JavaScript": [r"javascript", r"js", r"ecmascript", r"es6"],
    "TypeScript": [r"typescript", r"ts"],
    "C": [r"c language"],
    "C++": [r"c\+\+", r"cpp"],
    "C#": [r"c#", r"csharp"],
    "Go": [r"golang"],
    "Rust": [r"rust"],
    "Kotlin": [r"kotlin"],
    "Swift": [r"swift"],
    "PHP": [r"php"],
    "Ruby": [r"ruby"],
    "SQL": [r"sql"],
    "HTML": [r"html5?"],
    "CSS": [r"css3?"],
    "Bash": [r"bash", r"shell scripting"],
    "React": [r"react", r"react\.js", r"reactjs"],
    "Next.js": [r"next\.js", r"nextjs"],
    "Vue": [r"vue", r"vue\.js"],
    "Angular": [r"angular"],
    "Redux": [r"redux"],
    "Tailwind CSS": [r"tailwind", r"tailwindcss"],
    "Bootstrap": [r"bootstrap"],
    "jQuery": [r"jquery"],
    "Node.js": [r"node\.js", r"nodejs", r"node"],
    "Express": [r"express", r"express\.js"],
    "Django": [r"django"],
    "Flask": [r"flask"],
    "FastAPI": [r"fastapi"],
    "Spring Boot": [r"spring boot", r"springboot", r"spring"],
    "REST API": [r"rest", r"restful", r"rest apis?", r"restful apis?"],
    "GraphQL": [r"graphql"],
    "Microservices": [r"microservices?"],
    "JWT": [r"jwt"],
    "MySQL": [r"mysql"],
    "PostgreSQL": [r"postgresql", r"postgres"],
    "MongoDB": [r"mongodb", r"mongo"],
    "SQLite": [r"sqlite"],
    "Redis": [r"redis"],
    "Firebase": [r"firebase"],
    "AWS": [r"aws", r"amazon web services"],
    "Azure": [r"azure"],
    "GCP": [r"gcp", r"google cloud"],
    "Docker": [r"docker"],
    "Kubernetes": [r"kubernetes", r"k8s"],
    "CI/CD": [r"ci/cd", r"cicd", r"continuous integration"],
    "Git": [r"git"],
    "GitHub": [r"github"],
    "Linux": [r"linux"],
    "Jenkins": [r"jenkins"],
    "Machine Learning": [r"machine learning", r"ml"],
    "Deep Learning": [r"deep learning"],
    "NLP": [r"nlp", r"natural language processing"],
    "Artificial Intelligence": [r"artificial intelligence", r"ai"],
    "LLM": [r"llms?", r"large language models?"],
    "TensorFlow": [r"tensorflow"],
    "PyTorch": [r"pytorch"],
    "scikit-learn": [r"scikit-learn", r"sklearn"],
    "Pandas": [r"pandas"],
    "NumPy": [r"numpy"],
    "Data Analysis": [r"data analysis", r"data analytics"],
    "Data Visualization": [r"data visualization", r"tableau", r"power bi"],
    "OpenCV": [r"opencv"],
    "Data Structures": [r"data structures?", r"dsa"],
    "Algorithms": [r"algorithms?"],
    "OOP": [r"oop", r"oops", r"object[- ]oriented"],
    "Operating Systems": [r"operating systems?"],
    "DBMS": [r"dbms", r"database management"],
    "Computer Networks": [r"computer networks?", r"networking"],
    "Agile": [r"agile"],
    "Scrum": [r"scrum"],
    "Unit Testing": [r"unit testing", r"unit tests?", r"pytest", r"junit", r"jest"],
    "Debugging": [r"debugging"],
    "Problem Solving": [r"problem[- ]solving"],
    "Communication": [r"communication"],
    "Teamwork": [r"teamwork", r"collaboration", r"collaborative"],
    "Responsive Design": [r"responsive design", r"responsive"],
    "API Integration": [r"api integration", r"apis?"],
    "Postman": [r"postman"],
    "Figma": [r"figma"],
}

GENERIC_WORDS = {
    "experience", "work", "working", "team", "teams", "ability", "strong", "good", "knowledge",
    "skills", "skill", "required", "requirements", "preferred", "responsibilities", "role",
    "job", "company", "candidate", "candidates", "years", "year", "must", "will", "using",
    "use", "including", "etc", "such", "well", "new", "like", "looking", "join", "help",
    "support", "ensure", "across", "within", "based", "related", "plus", "excellent",
    "understanding", "proficiency", "proficient", "familiarity", "hands", "environment",
    "opportunity", "position", "employees", "business", "technical", "technology",
    "technologies", "tools", "tool", "software", "developer", "development", "engineer",
    "engineering", "build", "building", "develop", "developing", "design", "designing",
    "implement", "implementing", "maintain", "maintaining", "create", "creating", "write",
    "writing", "high", "quality", "solutions", "solution", "applications", "application",
    "systems", "system", "projects", "project", "degree", "bachelor", "master", "science",
    "computer", "field", "equivalent", "least", "minimum", "responsible", "perform",
    "provide", "participate", "contribute", "collaborate", "closely", "deliver", "fast",
    "paced", "day", "time", "part", "full", "intern", "internship", "fresher", "freshers",
}

STOP_WORDS = set(ENGLISH_STOP_WORDS)

SECTION_PATTERNS = {
    "summary": r"(summary|objective|profile|about me)",
    "skills": r"(skills|technical skills|technologies|tech stack|core competencies)",
    "projects": r"(projects?|academic projects|personal projects)",
    "education": r"(education|academic background|qualifications?)",
    "experience": r"(experience|internships?|work history|employment)",
    "certifications": r"(certifications?|certificates|achievements|courses)",
}

def clean_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[ \t]+", " ", text)
    return text

def _alias_regex(alias: str) -> re.Pattern:
    return re.compile(rf"(?<![a-z0-9+#]){alias}(?![a-z0-9+#])")

_COMPILED = {name: [_alias_regex(a) for a in aliases] for name, aliases in SKILLS.items()}

def _skill_count(name: str, text: str) -> int:
    return sum(len(p.findall(text)) for p in _COMPILED[name])

def _stem(word: str) -> str:
    for suffix in ("ing", "ed", "es", "s"):
        if word.endswith(suffix) and len(word) - len(suffix) >= 4:
            return word[: -len(suffix)]
    return word

def _words(text: str) -> list[str]:
    return re.findall(r"[a-z][a-z\-]{2,}", text)

def calculate_similarity(resume_text: str, jd_text: str) -> float:
    vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
    try:
        matrix = vectorizer.fit_transform([clean_text(resume_text), clean_text(jd_text)])
    except ValueError:
        return 0.0
    return float(cosine_similarity(matrix[0:1], matrix[1:2])[0][0])

def extract_keywords(jd_text: str, limit: int = 20) -> list[str]:
    text = clean_text(jd_text)

    found = [(name, _skill_count(name, text)) for name in SKILLS]
    found = [(n, c) for n, c in found if c > 0]
    found.sort(key=lambda x: -x[1])
    keywords = [n for n, _ in found][:limit]

    if len(keywords) < limit:
        skill_words = {w for n in keywords for w in n.lower().split()}
        counts = Counter(
            w for w in _words(text)
            if w not in STOP_WORDS and w not in GENERIC_WORDS and w not in skill_words
        )
        for word, count in counts.most_common():
            if count >= 2 and len(keywords) < limit:
                keywords.append(word)

    return keywords

def find_keyword_gap(resume_text: str, keywords: list[str]) -> tuple[list[str], list[str]]:
    text = clean_text(resume_text)
    resume_stems = {_stem(w) for w in _words(text)}

    matched, missing = [], []
    for kw in keywords:
        if kw in SKILLS:
            present = _skill_count(kw, text) > 0
        else:
            present = _stem(kw) in resume_stems
        (matched if present else missing).append(kw)
    return matched, missing

def calculate_final_score(keyword_score: float, similarity: float) -> int:
    similarity_score = min(similarity / 0.45, 1.0) * 100
    final = 0.6 * keyword_score + 0.4 * similarity_score
    return int(round(max(0, min(final, 100))))

def verdict_for(score: int) -> str:
    if score >= 75:
        return "Strong match"
    if score >= 50:
        return "Decent match, needs tuning"
    return "Weak match"

def detect_sections(resume_text: str) -> dict[str, bool]:
    found = {name: False for name in SECTION_PATTERNS}
    for line in resume_text.splitlines():
        cleaned = re.sub(r"[^a-z& ]", "", line.lower()).strip()
        if not cleaned or len(cleaned) > 40:
            continue
        for name, pattern in SECTION_PATTERNS.items():
            if re.match(pattern, cleaned):
                found[name] = True
    return found

def check_contact_info(resume_text: str) -> dict[str, bool]:
    text = resume_text.lower()
    return {
        "email": bool(re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", text)),
        "phone": bool(re.search(r"(\+?\d[\d\s\-()]{8,}\d)", text)),
        "linkedin": "linkedin.com" in text or "linkedin" in text,
        "github": "github.com" in text or "github" in text,
    }

def has_measurable_results(resume_text: str) -> bool:
    return len(re.findall(r"\d+\s?%|\d+\+|\b\d{2,}\b", resume_text)) >= 3

SOFT_SKILLS = {"Communication", "Teamwork", "Problem Solving", "Agile", "Scrum", "Debugging"}

def skill_breakdown(matched: list[str], missing: list[str]) -> list[dict]:
    groups = [
        ("Technical skills and tools", lambda k: k in SKILLS and k not in SOFT_SKILLS),
        ("Soft skills and ways of working", lambda k: k in SOFT_SKILLS),
        ("Other words from the job description", lambda k: k not in SKILLS),
    ]
    out = []
    for label, test in groups:
        m = [k for k in matched if test(k)]
        x = [k for k in missing if test(k)]
        if m or x:
            out.append({"label": label, "matched": m, "missing": x, "total": len(m) + len(x)})
    return out

_HEADING_WORDS = {name: re.compile(rf"\b{p}\b") for name, p in SECTION_PATTERNS.items()}

def split_sections(resume_text: str) -> dict[str, list[str]]:
    out = {name: [] for name in SECTION_PATTERNS}
    current = None
    for line in resume_text.splitlines():
        raw = line.strip()
        if not raw:
            continue
        cleaned = re.sub(r"[^a-z& ]", "", raw.lower()).strip()
        is_heading = (
            cleaned
            and len(raw) <= 40
            and len(cleaned.split()) <= 4
            and not re.match(r"^[\u2022\-*\u25aa\u25cf]", raw)
            and (raw.isupper() or raw.istitle() or raw.endswith(":"))
        )
        if is_heading:
            hit = next((n for n, rx in _HEADING_WORDS.items() if rx.search(cleaned)), None)
            if hit:
                current = hit
                continue
        if current:
            out[current].append(raw)
    return out

def build_improvements(matched, missing, sections, contact, has_metrics, score) -> list[dict]:
    items = []
    tech_missing = [k for k in missing if k in SKILLS and k not in SOFT_SKILLS]
    soft_missing = [k for k in missing if k in SOFT_SKILLS]
    other_missing = [k for k in missing if k not in SKILLS]

    if tech_missing:
        items.append({
            "priority": "high",
            "title": f"Add the {len(tech_missing)} technical skill{'s' if len(tech_missing) > 1 else ''} the job asks for",
            "detail": "Only add what you honestly know. Put each one in your Skills section AND show it in a project "
                      "or job bullet, because ATS software and recruiters both look for proof of use.",
            "keywords": tech_missing[:10],
        })
    if soft_missing:
        items.append({
            "priority": "medium",
            "title": "Show the soft skills they mention",
            "detail": "Do not just list them. Use a bullet that proves it, for example a team project for teamwork "
                      "or a presentation for communication.",
            "keywords": soft_missing[:6],
        })
    if other_missing:
        items.append({
            "priority": "medium",
            "title": "Mirror the job's own wording",
            "detail": "These words appear repeatedly in the job description. Use them where they truthfully describe your work.",
            "keywords": other_missing[:8],
        })

    section_tips = {
        "summary": ("medium", "Add a short summary at the top", "Two or three lines saying who you are, your main skills and the role you want."),
        "skills": ("high", "Add a dedicated Skills section", "ATS software scans this section first. List tools and languages as plain words, separated by commas."),
        "projects": ("high", "Add a Projects section", "Projects are the strongest proof for freshers. Include the tech used and one result per project."),
        "education": ("medium", "Add an Education section", "Degree, college and years. Put it near the top if you are a fresher."),
        "experience": ("high", "Add Experience or Internships", "Even freelance work, college club work or volunteering counts if you describe what you did."),
    }
    for key, (prio, title, detail) in section_tips.items():
        if not sections.get(key):
            items.append({"priority": prio, "title": title, "detail": detail})

    if not contact.get("email") or not contact.get("phone"):
        items.append({"priority": "high", "title": "Add your email and phone number",
                      "detail": "Recruiters cannot contact you without them. Put both at the top of the first page."})
    if not contact.get("linkedin") or not contact.get("github"):
        items.append({"priority": "low", "title": "Add LinkedIn and GitHub links",
                      "detail": "Tech recruiters often click these before calling. Use short links, like github.com/yourname."})

    if not has_metrics:
        items.append({"priority": "high", "title": "Add numbers to your bullet points",
                      "detail": "Compare 'Worked on website' with 'Built 5 pages used by 500+ students'. Numbers make results believable."})

    if score < 50:
        items.append({"priority": "high", "title": "Tailor the whole resume to this job",
                      "detail": "Your match is low, so change your summary, skills order and top bullets to fit this role. "
                                "Step 5 builds a starting draft for you."})

    order = {"high": 0, "medium": 1, "low": 2}
    items.sort(key=lambda i: order[i["priority"]])
    return items[:9]
