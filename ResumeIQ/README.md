# ResumeIQ

> **Analyze • Optimize • Improve**

An AI-powered resume analysis and optimization platform designed to help job seekers evaluate their resumes and improve their professional profiles. ResumeIQ provides a simple interface for uploading resumes, analyzing their content, and accessing previous analysis results.

Built using **React.js, FastAPI, and SQLite**, with a separate frontend and backend architecture.

[**▶ View Live Application**](https://resume-iq-eight-kappa.vercel.app/)

[**⚙ Backend API**](https://resume-iq-onni.vercel.app/) · [**📂 GitHub Repository**](https://github.com/jasmeenkaur6534/ResumeIQ)

## Features

- **User Authentication**: Signup and login functionality with token-based authentication.
- **Resume Analysis**: Upload and analyze resumes through the backend API.
- **Resume Optimization**: Helps users evaluate their resume and identify areas for improvement.
- **Analysis History**: Access previously saved resume analysis records.
- **User Profile**: Retrieve authenticated user information.
- **REST API Integration**: Connects the React frontend with the FastAPI backend.
- **CORS Configuration**: Configured cross-origin communication between frontend and backend deployments.
- **Database Integration**: SQLite database for storing application data.
- **Responsive Interface**: User-friendly frontend for interacting with the application.

## Pages & Modules

| Module           | Description                                              |
| ---------------- | -------------------------------------------------------- |
| Authentication   | User signup and login                                    |
| Resume Analysis  | Upload and analyze resumes                               |
| User Profile     | Retrieve authenticated user details                      |
| Analysis History | View previous resume analyses                            |
| Backend API      | Handles requests, authentication and database operations |

## Tech Stack

- **Frontend:** React.js, Vite
- **Backend:** Python, FastAPI
- **Database:** SQLite
- **API:** REST API
- **Authentication:** Token-Based Authentication
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## Project Architecture

ResumeIQ follows a separate frontend and backend architecture.

```text
                 ResumeIQ
                    |
          ┌─────────┴─────────┐
          |                   |
       Frontend            Backend
      React + Vite          FastAPI
          |                   |
          |    REST API       |
          └─────────┬─────────┘
                    |
                SQLite
                 Database
```

- **Frontend:** Manages the user interface, authentication, API requests and resume analysis experience.
- **Backend:** Handles authentication, resume analysis requests, API processing and database operations.
- **Database:** SQLite stores application data and analysis history.

## API Endpoints

| Method | Endpoint       | Description                        |
| ------ | -------------- | ---------------------------------- |
| POST   | `/auth/signup` | Register a new user                |
| POST   | `/auth/login`  | Authenticate a user                |
| GET    | `/auth/me`     | Retrieve current user details      |
| POST   | `/analyze`     | Analyze an uploaded resume         |
| GET    | `/history`     | Retrieve previous analysis history |
| GET    | `/health`      | Check backend health status        |

Interactive API documentation is available through FastAPI Swagger UI:

`http://localhost:8000/docs`

## Running Locally

No complicated setup is required. Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/jasmeenkaur6534/ResumeIQ.git
cd ResumeIQ
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file and configure the frontend origin:

```env
ALLOWED_ORIGINS=http://localhost:5173
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Environment Variables

### Frontend

| Variable       | Description          |
| -------------- | -------------------- |
| `VITE_API_URL` | Backend API base URL |

### Backend

| Variable          | Description                                       |
| ----------------- | ------------------------------------------------- |
| `ALLOWED_ORIGINS` | Specifies the permitted frontend origins for CORS |

**Note:** Never upload `.env` files, API keys, or sensitive credentials to GitHub.

## Deployment

The application is deployed using Vercel with separate frontend and backend deployments.

| Component   | Deployment                                            |
| ----------- | ----------------------------------------------------- |
| Frontend    | [Vercel](https://resume-iq-eight-kappa.vercel.app/)   |
| Backend     | [Vercel](https://resume-iq-onni.vercel.app/)          |
| Source Code | [GitHub](https://github.com/jasmeenkaur6534/ResumeIQ) |

## Future Enhancements

- Job description-based resume matching.
- Advanced ATS compatibility analysis.
- Skill gap identification.
- Personalized resume improvement recommendations.
- Enhanced resume optimization features.

## What I Learned

- Building and connecting a React frontend with a FastAPI backend.
- Developing REST APIs and handling HTTP requests.
- Implementing user authentication and protected API requests.
- Working with SQLite for data storage.
- Configuring CORS for frontend-backend communication.
- Deploying separate application services using Vercel.
- Managing project versions using Git and GitHub.

## Author

**Jasmeen Kaur**

Computer Science Engineering Student

- **GitHub:** [jasmeenkaur6534](https://github.com/jasmeenkaur6534)
- **Project Repository:** [ResumeIQ](https://github.com/jasmeenkaur6534/ResumeIQ)
- **Live Application:** [ResumeIQ](https://resume-iq-eight-kappa.vercel.app/)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built by Jasmeen Kaur**
