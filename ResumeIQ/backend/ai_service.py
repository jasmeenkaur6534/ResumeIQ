import json
import os
import re

from dotenv import load_dotenv

load_dotenv()

MODEL = os.getenv("GEMINI_MODEL", "gemini-flash-latest")

def _fallback_feedback(missing_keywords, sections, has_metrics, note=None):
    tips = []

    for kw in missing_keywords[:3]:
        tips.append(
            f"The job description mentions '{kw}'. If you have used it, add it to your Skills "
            f"section or mention it in a project. If not, consider learning the basics."
        )

    section_tips = {
        "skills": "Add a dedicated Skills section so ATS software can pick up your tools quickly.",
        "projects": "Add a Projects section. For a student resume, projects are your strongest proof.",
        "education": "Add an Education section with your degree, college, and year.",
        "experience": "Add an Experience or Internships section. Even small freelance or college work counts.",
    }
    for name, tip in section_tips.items():
        if not sections.get(name) and len(tips) < 5:
            tips.append(tip)

    if not has_metrics and len(tips) < 5:
        tips.append("Add numbers to your bullet points, like '30% faster' or '500+ users'. Results stand out more than duties.")

    generic = [
        "Start every bullet with a strong action verb: Built, Designed, Reduced, Automated.",
        "Keep the resume to one page and use a simple single-column layout. ATS parsers handle it best.",
        "Use the same keywords as the job description wherever they honestly apply to you.",
    ]
    for tip in generic:
        if len(tips) < 5:
            tips.append(tip)

    skill = missing_keywords[0] if missing_keywords else "React"
    bullets = [
        f"Built [project name] using {skill} and [other tech], serving [number] users.",
        "Reduced [metric, e.g. page load time] by [X]% by [what you did].",
        "Implemented [feature] with [tech], which improved [result] for [who].",
    ]

    return {"tips": tips[:5], "rewritten_bullets": bullets, "source": "rule-based", "note": note}

def get_ai_feedback(resume_text, jd_text, missing_keywords, score, sections, has_metrics):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_feedback(
            missing_keywords, sections, has_metrics,
            note="No GEMINI_API_KEY found, showing rule-based tips instead.",
        )

    prompt = f"""You are an expert resume reviewer helping a college student.

ATS match score: {score}/100
Keywords missing from the resume: {", ".join(missing_keywords) or "none"}

JOB DESCRIPTION:
{jd_text[:4000]}

RESUME:
{resume_text[:6000]}

Return ONLY valid JSON (no markdown, no extra text) in exactly this shape:
{{
  "tips": ["5 specific, actionable improvement tips for THIS resume and THIS job"],
  "rewritten_bullets": ["3 improved resume bullet points based on the resume's real content"],
  "job_title": "the job title from the job description, max 6 words",
  "summary": "a 2-3 sentence professional summary for the top of the resume, written for THIS job, using only facts found in the resume"
}}
Rules: never invent experience the student does not have. If a number is unknown, use a placeholder like [X]%.
Keep each tip under 30 words."""

    try:
        from google import genai

        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model=MODEL,
            contents=prompt,
            config={"response_mime_type": "application/json"},
        )
        raw = (response.text or "").strip()
        raw = re.sub(r"^```(?:json)?|```$", "", raw, flags=re.MULTILINE).strip()
        data = json.loads(raw)

        tips = [str(t) for t in data.get("tips", [])][:5]
        bullets = [str(b) for b in data.get("rewritten_bullets", [])][:3]
        if not tips:
            raise ValueError("Empty AI response")
        return {
            "tips": tips,
            "rewritten_bullets": bullets,
            "source": "gemini",
            "note": None,
            "job_title": str(data.get("job_title") or "")[:60],
            "summary": str(data.get("summary") or "")[:600],
        }

    except Exception as exc:
        print(f"[ai_service] Gemini call failed: {exc}")
        return _fallback_feedback(
            missing_keywords, sections, has_metrics,
            note="AI service was unavailable, showing rule-based tips instead.",
        )
