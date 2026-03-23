# Muskan Chauhan — Portfolio Backend

A clean Node.js + Express REST API that powers the portfolio frontend.

## 📁 Project Structure

```
portfolio-backend/
├── server.js          ← Express API server
├── package.json
└── public/
    └── index.html     ← Portfolio frontend (served by Express)
```

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
# Production
npm start

# Development (auto-restart on changes)
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/profile` | Profile info |
| GET | `/api/education` | Education records |
| GET | `/api/skills` | Skills & proficiency bars |
| GET | `/api/projects` | All projects |
| GET | `/api/projects/:id` | Single project by ID |
| GET | `/api/certifications` | Certifications list |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/messages` | View all received messages |
| GET | `/api/portfolio` | Full data in one response |

### Example: Submit contact message
```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Recruiter","email":"hr@company.com","message":"We would love to connect!"}'
```

### Example: Get all projects
```bash
curl http://localhost:3000/api/projects
```

---

## 🌐 Deploy (Free Options)

### Render.com (recommended)
1. Push this folder to GitHub
2. Go to render.com → New Web Service
3. Connect your repo, set build command `npm install`, start command `npm start`
4. Done — free HTTPS URL in minutes!

### Railway.app
1. `railway login` → `railway init` → `railway up`

### Vercel (serverless)
Add a `vercel.json`:
```json
{ "builds": [{"src": "server.js", "use": "@vercel/node"}], "routes": [{"src": "/(.*)", "dest": "server.js"}] }
```
Then `vercel deploy`

---

Built by Muskan Chauhan · mc6968504@gmail.com
