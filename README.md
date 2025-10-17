# NotesApp

A modern, full-stack **Notes Application** built with **React**, **FastAPI**, and **SQLAlchemy**.  
This project allows users to **register**, **login**, **create, view, search, and delete notes**, with a clean and responsive UI.

frontend/          # React frontend
  ├─ src/
      ├─ components/
      ├─ hooks/
      ├─ pages/
      ├─ services/
      └─ types/
backend/           # FastAPI backend
  ├─ main.py
  ├─ models.py
  ├─ schemas.py
  ├─ crud.py
  ├─ auth.py
  ├─ database.py
  └─ ...


## Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Installation](#installation)  
- [Usage](#usage)  
- [Project Structure](#project-structure)  
- [Environment Variables](#environment-variables)  
- [Contributing](#contributing)  
- [License](#license)  

## Features

- User authentication with **JWT**  
- Create, read, and delete personal notes  
- Search notes by title or content  
- Markdown support for note content  
- Responsive design with a clean green-themed palette  
- Logout functionality  

## Tech Stack

**Frontend:** React, TypeScript, TailwindCSS, Framer Motion  
**Backend:** FastAPI, SQLAlchemy, PostgreSQL / SQLite (development)  
**Authentication:** JWT (JSON Web Tokens)  
**API Requests:** Axios  

## Installation

### 1. Clone the repository


cd backend
python -m venv venv
source venv/bin/activate  # Linux/macOS
venv\Scripts\activate     # Windows
pip install -r requirements.txt

cd ../frontend
npm install
npm run dev


cd ../backend
uvicorn main:app --reload --host 127.0.0.1 --port 9000


SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///./notes.db  # Or PostgreSQL URL



---

You just need to:  

1. Create a file called `README.md` in your project root.  
2. Copy-paste the above content.  
3. Replace `YOUR_USERNAME/YOUR_REPO` with your actual GitHub username and repository name.  

If you want, I can **also create a visually polished version with badges** for React, FastAPI, and GitHub Actions. It makes your GitHub repo look much more professional.  

Do you want me to do that next?



