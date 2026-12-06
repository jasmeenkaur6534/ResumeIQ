import os
import re
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ai_service import get_ai_feedback
from auth import create_token, hash_password, public_user, user_from_header, verify_password
from db import create_user, get_user_by_email, init_db, list_analyses, save_analysis
from parser import ParseError, extract_text_from_pdf
from draft import build_draft, guess_job_title
from scorer import (
    build_improvements,
    calculate_final_score,
    calculate_similarity,
    check_contact_info,
    detect_sections,
    extract_keywords,
    find_keyword_gap,
    has_measurable_results,
    skill_breakdown,
    verdict_for,
)

load_dotenv()
init_db()

MAX_FILE_SIZE = 5 * 1024 * 1024

app = FastAPI(title="ResumeIQ")

# origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")

# origins = os.getenv(
#     "ALLOWED_ORIGINS",
#     "http://localhost:5173,"
#     "http://127.0.0.1:5173,"
#     "http://localhost:5174,"
#     "http://127.0.0.1:5174,"
#     "http://localhost:5175,"
#     "http://127.0.0.1:5175"
# ).split(",")

origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,"
    "http://127.0.0.1:5173,"
    "http://localhost:5174,"
    "http://localhost:5175,"
    "https://resume-iq-eight-kappa.vercel.app"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

class SignupIn(BaseModel):
    name: str
    email: str
    password: str

class LoginIn(BaseModel):
    email: str
    password: str

@app.post("/auth/signup")
def signup(data: SignupIn):
    name = data.name.strip()
    email = data.email.strip().lower()
    if len(name) < 2:
        raise HTTPException(status_code=400, detail="Enter your name.")
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Enter a valid email address.")
    if len(data.password) < 8:
        raise HTTPException(status_code=400, detail="Password must be at least 8 characters.")
    try:
        user = create_user(name, email, hash_password(data.password))
    except ValueError as exc:
        raise HTTPException(status_code=409, detail=str(exc))
    return {"token": create_token(user["id"]), "user": public_user(user)}

@app.post("/auth/login")
def login(data: LoginIn):
    user = get_user_by_email(data.email.strip().lower())
    if not user or not verify_password(data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Incorrect email or password.")
    return {"token": create_token(user["id"]), "user": public_user(user)}

@app.get("/auth/me")
def me(authorization: Optional[str] = Header(default=None)):
    user = user_from_header(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Please sign in again.")
    return {"user": public_user(user)}

@app.get("/history")
def history(authorization: Optional[str] = Header(default=None)):
    user = user_from_header(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Sign in to see your history.")
    return {"items": list_analyses(user["id"])}

@app.post("/analyze")
def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    authorization: Optional[str] = Header(default=None),
):
    if not resume.filename or not resume.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Please upload a PDF file.")

    jd = job_description.strip()
    if len(jd) < 30:
        raise HTTPException(status_code=400, detail="Job description is too short. Paste the full description.")

    file_bytes = resume.file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File is larger than 5 MB.")
    if not file_bytes.startswith(b"%PDF"):
        raise HTTPException(status_code=400, detail="This file is not a valid PDF.")

    try:
        resume_text = extract_text_from_pdf(file_bytes)
    except ParseError as exc:
        raise HTTPException(status_code=422, detail=str(exc))

    similarity = calculate_similarity(resume_text, jd)
    keywords = extract_keywords(jd)
    matched, missing = find_keyword_gap(resume_text, keywords)

    if keywords:
        keyword_score = len(matched) / len(keywords) * 100
    else:
        keyword_score = similarity * 100

    score = calculate_final_score(keyword_score, similarity)

    sections = detect_sections(resume_text)
    contact = check_contact_info(resume_text)
    metrics = has_measurable_results(resume_text)

    ai_feedback = get_ai_feedback(resume_text, jd, missing, score, sections, metrics)

    breakdown = skill_breakdown(matched, missing)
    improvements = build_improvements(matched, missing, sections, contact, metrics, score)
    resume_draft = build_draft(resume_text, jd, matched, ai_feedback)

    user = user_from_header(authorization)
    if user:
        save_analysis(user["id"], resume.filename, score, verdict_for(score), jd)

    return {
        "score": score,
        "verdict": verdict_for(score),
        "similarity": round(similarity * 100, 1),
        "keyword_score": round(keyword_score, 1),
        "matched_keywords": matched,
        "missing_keywords": missing,
        "sections": sections,
        "contact": contact,
        "has_metrics": metrics,
        "ai_feedback": ai_feedback,
        "job_title": ai_feedback.get("job_title") or guess_job_title(jd),
        "breakdown": breakdown,
        "improvements": improvements,
        "resume_draft": resume_draft,
    }
