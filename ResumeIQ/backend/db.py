import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Optional

DB_PATH = Path(__file__).parent / "resumeiq.db"
_OLD_DB = Path(__file__).parent / "resumelens.db"
if _OLD_DB.exists() and not DB_PATH.exists():
    _OLD_DB.rename(DB_PATH)

@contextmanager
def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()

def init_db():
    with connect() as c:
        c.execute(
            """CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )"""
        )
        c.execute(
            """CREATE TABLE IF NOT EXISTS analyses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                filename TEXT,
                score INTEGER,
                verdict TEXT,
                job_snippet TEXT,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id)
            )"""
        )

def create_user(name: str, email: str, password_hash: str) -> dict:
    with connect() as c:
        try:
            cur = c.execute(
                "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
                (name, email, password_hash),
            )
        except sqlite3.IntegrityError:
            raise ValueError("An account with this email already exists.")
        return {"id": cur.lastrowid, "name": name, "email": email}

def get_user_by_email(email: str) -> Optional[dict]:
    with connect() as c:
        row = c.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        return dict(row) if row else None

def get_user_by_id(user_id: int) -> Optional[dict]:
    with connect() as c:
        row = c.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return dict(row) if row else None

def save_analysis(user_id: int, filename: str, score: int, verdict: str, job_description: str):
    snippet = " ".join(job_description.split())[:90]
    with connect() as c:
        c.execute(
            "INSERT INTO analyses (user_id, filename, score, verdict, job_snippet) VALUES (?, ?, ?, ?, ?)",
            (user_id, filename, score, verdict, snippet),
        )

def list_analyses(user_id: int, limit: int = 10) -> list:
    with connect() as c:
        rows = c.execute(
            "SELECT id, filename, score, verdict, job_snippet, created_at FROM analyses "
            "WHERE user_id = ? ORDER BY id DESC LIMIT ?",
            (user_id, limit),
        ).fetchall()
        return [dict(r) for r in rows]
