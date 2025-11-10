# AlgoVault — DSA Problem Tracker & Learning Platform

This repository contains a full-stack application for tracking, solving, and collaboratively learning Data Structures & Algorithms problems.

## Features

### Current Features
- 📝 Problem Management
  - Add, edit, and organize DSA problems
  - Track problem status (solved/unsolved)
  - Add notes and solutions with Markdown support
- 📊 Analytics Dashboard
  - Solved vs Unsolved visualization
  - Topic distribution charts
  - Weekly progress tracking
- 💻 Code Editor Integration
  - Monaco Editor with multi-language support
  - Supports JavaScript with VM2 sandbox
  - Run code directly in browser
- 📤 Export & Sharing
  - Export problems to CSV
  - Share problem collections

### Upcoming Features
1. **Enhanced Code Execution**
   - Judge0 integration for multi-language support
   - Custom test cases
   - Performance metrics
   - Code history & versioning

2. **Real-time Collaboration**
   - Collaborative code editing
   - Chat & presence indicators
   - Video calls for pair programming
   - Share workspace & sessions

3. **AI Integration**
   - Gemini AI for hints & explanations
   - Test case generation
   - Code review suggestions
   - Solution optimization tips

4. **Learning Tools**
   - Step-by-step code execution
   - Variable watch & visualization
   - Interactive debugging
   - Progress tracking

## Tech Stack
- Frontend: React + Vite + TypeScript + Tailwind CSS + Monaco Editor
- Backend: Node.js + Express + Mongoose + VM2
- Auth: JWT
- DB: MongoDB Atlas
- Charts: Chart.js via react-chartjs-2
- Code Execution: VM2 (JavaScript)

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

## Future Scaling Plans

### 1. Infrastructure
- Docker containerization for consistent deployment
- Kubernetes for orchestration
- Redis caching for API responses
- CDN for static assets

### 2. Performance
- Server-side rendering for initial load
- Implement proper code splitting
- Asset optimization pipeline
- Service Worker for offline support

### 3. Database
- MongoDB sharding for horizontal scaling
- Implement read replicas
- Caching layer with Redis
- Regular backups and monitoring

### 4. Security
- Rate limiting for API endpoints
- DDOS protection
- Input sanitization
- Regular security audits

### 5. Monitoring
- Prometheus metrics
- Grafana dashboards
- Error tracking with Sentry
- User analytics with Mixpanel

## Notes & Tips
- The backend `GET /api/stats` returns `topicDistribution`, `difficultyDistribution`, and `weeklyStreak` (array of {date, count}). These map cleanly to Chart.js datasets.
- For automated workflows, you can integrate n8n to schedule daily tasks like email summaries using the `/api/stats` endpoint.

## Troubleshooting
- If charts don't render, ensure `chart.js` and `react-chartjs-2` are installed and restart the dev server
- For auth errors, verify `JWT_SECRET` matches between backend and stored tokens
- If code execution fails, check VM2 sandbox configuration in backend

## Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License
This project is licensed under the MIT License - see the LICENSE file for details.