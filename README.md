# SpecX - PC Builder

A full-stack PC building web application that allows users to explore
computer components, create custom PC builds, manage saved builds,
and check component compatibility.

## Tech Stack

### Frontend
- SvelteKit
- Svelte 5
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- SQLModel
- SQLite

## Project Structure

specX-PC-Builder/
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md

## Getting Started

### 1. Backend

Open a terminal:

    cd backend
    python3 -m venv .venv
    source .venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload

The API will run at:

    http://127.0.0.1:8000

API documentation:

    http://127.0.0.1:8000/docs

### 2. Frontend

Open another terminal:

    cd frontend
    npm ci
    npm run dev

The frontend will run at the local Vite development URL.

### Configuration

The frontend uses API_BASE_URL to configure the backend address.
Copy .env.example to .env if a custom backend URL is needed.

The SQLite database is initialized by the backend when it starts.
A fresh local database will be created if one does not exist.

Authentication data and session secrets are generated locally
and should never be committed to the repository.

## Notes

This repository is a personal portfolio copy of the project.
It is maintained separately from the original academic group repository.
