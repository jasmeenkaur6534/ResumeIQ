# ResumeIQ

Upload a resume, paste a job description and get a 5-step report:

1. **Match score**: an ATS-style score out of 100
2. **Skills match**: which job skills you have and which are missing
3. **Resume check**: sections, contact details and measurable results
4. **Improvements**: a fix list ordered by importance, plus AI tips and bullet points
5. **New resume**: a resume tailored to the job. Edit your name, about, skills, education, experience and projects, pick a format and download it as PDF.

The site also has 35 resume templates, a light and dark theme, and email login with saved history.

Stack: React (Vite, React Router), FastAPI, SQLite, pdfplumber, scikit-learn, JWT and the Gemini API (optional).

## Run in VS Code (Windows)

You need Python 3.10 or newer and Node.js 18 or newer.

1. In VS Code choose File, Open Folder and select the `ResumeIQ` folder.
2. Open two terminals with Terminal, New Terminal and the + button.

Terminal 1, backend:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload
```

If PowerShell blocks `activate`, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.
On Mac or Linux use `source venv/bin/activate` and `cp .env.example .env`.

Terminal 2, frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The API docs are at http://localhost:8000/docs.

## Environment variables (backend/.env)

- `GEMINI_API_KEY` (optional): AI tips and a job-specific summary. Without it, rule-based text is used. Free key at https://aistudio.google.com
- `JWT_SECRET`: long random text used to sign login tokens. Change it before deploying.
- `GEMINI_MODEL` (optional): override the model name.

Never share or commit `backend/.env`.

## Scoring

Final score = 60% keyword match + 40% TF-IDF cosine similarity.

## Deploy

- Backend on Render with start command `uvicorn main:app --host 0.0.0.0 --port $PORT`. Set `GEMINI_API_KEY`, `JWT_SECRET` and `ALLOWED_ORIGINS` (your frontend URL). SQLite resets on free Render plans, so use Postgres if accounts must persist.
- Frontend on Vercel. Set `VITE_API_URL` to your backend URL. `vercel.json` handles page refresh on routes.
