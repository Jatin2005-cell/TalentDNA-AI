# 🧬 TalentDNA AI – Intelligent AI-Powered Candidate Ranking Platform

> **TalentDNA AI** is an AI-powered recruitment platform that helps recruiters evaluate, rank, and shortlist candidates intelligently instead of relying on traditional keyword-based ATS systems. The platform analyzes job descriptions, compares them against candidate profiles using AI, and generates a ranked list of applicants with actionable insights for faster hiring decisions.

---

# 🚀 Live Demo

**Frontend:** https://talent-dna-ai.vercel.app

**Backend API:** https://talentdna-ai-backend.onrender.com

---

# ✨ Features

### 🔐 Secure Authentication

* Recruiter Signup & Login
* JWT Authentication
* Protected Routes
* Persistent Login

---

### 📄 Job Description Analysis

Recruiters can upload:

* PDF Job Description
* DOCX Job Description

The AI automatically extracts:

* Job Title
* Required Skills
* Experience Requirements
* Important Keywords

---

### 👥 Candidate Dataset Upload

Upload a CSV containing candidate information.

Supported fields include:

* Name
* Email
* Skills
* Experience
* Projects
* Education

---

### 🤖 AI Candidate Ranking

TalentDNA AI evaluates every applicant based on:

* Skill Match
* Experience
* Semantic Similarity
* Overall AI Score

Candidates are automatically ranked from best to least suitable.

---

### 📊 Recruiter Dashboard

Interactive dashboard showing:

* Total Candidates
* Highest Score
* Average Score
* Hidden Gem Candidates
* AI Hiring Summary

---

### 🔍 Smart Candidate Search

Recruiters can quickly search candidates by name.

---

### 👤 Candidate Profile View

Detailed candidate modal including:

* Personal Information
* Skills
* Experience
* AI Score

---

### ⭐ Decision Workspace

Recruiters can instantly assign hiring decisions:

* Shortlist
* Hold
* Reject

This helps HR teams organize candidate review before final interviews.

---

### ⚙ Recruiter Settings

Manage recruiter profile including:

* Name
* Email
* Company
* Designation

---

# 🛠 Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router
* Axios
* Context API
* Lucide React Icons

---

## Backend

* FastAPI
* Python
* JWT Authentication
* Passlib (Password Hashing)
* python-dotenv
* pdfplumber
* python-docx
* Pandas

---

## AI & NLP

* Google Gemini API
* Embedding-based Candidate Analysis
* Semantic Matching

---

## Deployment

### Frontend

* Vercel

### Backend

* Render

---

# 📁 Project Structure

```
TalentDNA-AI
│
├── frontend
│   ├── components
│   ├── pages
│   ├── layouts
│   ├── context
│   ├── services
│   └── assets
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── services
│   │   ├── schemas
│   │   ├── utils
│   │   └── data
│   │
│   └── requirements.txt
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/<your-username>/TalentDNA-AI.git

cd TalentDNA-AI
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

## Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Runs on

```
http://127.0.0.1:8000
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend.

```
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

SECRET_KEY=YOUR_SECRET_KEY

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
```

---

# 📖 Workflow

### Step 1

Recruiter logs into TalentDNA AI.

↓

### Step 2

Upload a Job Description (PDF/DOCX).

↓

### Step 3

AI extracts job requirements.

↓

### Step 4

Upload candidate dataset (CSV).

↓

### Step 5

AI compares every candidate with the job description.

↓

### Step 6

Candidates receive AI scores and are ranked automatically.

↓

### Step 7

Recruiter reviews detailed candidate profiles.

↓

### Step 8

Recruiter assigns a hiring decision:

* ✅ Shortlist
* ⏳ Hold
* ❌ Reject

---

# 📸 Application Modules

* Authentication
* Dashboard
* Job Upload
* Dataset Upload
* AI Analysis
* Candidate Ranking
* Candidate Profile
* Decision Workspace
* Recruiter Settings

---

# 🎯 Future Improvements

* Resume Parsing
* Interview Scheduling
* AI Interview Question Generator
* Email Notifications
* Candidate Comparison
* Team Collaboration
* Export Reports (PDF/Excel)
* Recruiter Analytics
* Multi-company Support

---

# 👨‍💻 Author

**Jatin Sharma**

B.Tech Computer Science Engineering

IIIT Bhopal

GitHub: https://github.com/Jatin2005-cell

---

# 📄 License

This project is developed for educational, research, and portfolio purposes.
