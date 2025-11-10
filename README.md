# AlgoVault — DSA Problem Tracker & Visualizer

This repository contains a full-stack application to track DSA problems, mark progress, visualize stats, and export your problem set.

## Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + Mongoose
- Auth: JWT
- DB: MongoDB Atlas
- Charts: Chart.js via react-chartjs-2

## Requirements
- Node 16+
- npm
- MongoDB Atlas connection string

## Setup

### Backend
1. cd backend
2. Copy `.env.example` to `.env` (if provided) or create `.env` with:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
```

3. Install and run:

```powershell
cd backend; npm install; npm run dev
```

Available API endpoints (protected routes require `Authorization: Bearer <token>`):
- POST /api/auth/register — register user
- POST /api/auth/login — login and get JWT
- GET /api/problems — list user's problems
- GET /api/problems/search?query=&topic=&difficulty=&status=&page=&limit= — search/filter problems
- POST /api/problems — create problem
- GET /api/problems/:id — get a single problem
- PUT /api/problems/:id — update problem
- DELETE /api/problems/:id — delete problem
- GET /api/stats — get user stats (total/problems by topic/difficulty/weekly trend)
- GET /api/export — download CSV of your problems

### Frontend
1. cd frontend
2. Install and run:

```powershell
cd frontend; npm install; npm run dev
```

The frontend expects the backend API at `http://localhost:5000/api` by default. To change, set `REACT_APP_API_URL` in your environment.

## Notes & Next steps
- The backend `GET /api/stats` returns `topicDistribution`, `difficultyDistribution`, and `weeklyStreak` (array of {date, count}). These maps cleanly to Chart.js datasets.
- You can integrate n8n to run daily jobs (e.g., send an email summary of solved problems). Suggested: schedule a daily workflow using the backend `/api/stats` per-user and send email via SMTP.

## Troubleshooting
- If charts don't render, ensure `chart.js` and `react-chartjs-2` are installed in the frontend and restart the dev server.
- If you see auth errors, confirm `JWT_SECRET` matches between backend and any tokens stored in the browser.

***
If you want, I can run quick local checks (start servers) or add automated tests for core endpoints.
