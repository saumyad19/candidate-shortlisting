# TalentAI — Candidate Shortlisting System with AI

A full-stack web application that uses smart algorithms and AI (via OpenRouter) to match and shortlist candidates for job roles.

---

## 📁 Project Structure

```
candidate-shortlisting/
├── backend/
│   ├── models/
│   │   └── Candidate.js          # MongoDB schema
│   ├── routes/
│   │   ├── candidates.js         # GET/POST/DELETE /api/candidates
│   │   ├── match.js              # POST /api/match
│   │   └── ai.js                 # POST /api/ai/shortlist
│   ├── .env                      # ← PUT YOUR API KEYS HERE
│   ├── package.json
│   └── server.js                 # Express app entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddCandidateForm.jsx
│   │   │   ├── AIResultsPanel.jsx
│   │   │   ├── CandidateCard.jsx
│   │   │   ├── JobRequirementsForm.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Spinner.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   └── Toast.jsx
│   │   ├── hooks/
│   │   │   └── useToast.js
│   │   ├── utils/
│   │   │   └── api.js            # Axios API calls
│   │   ├── App.js                # Main React app
│   │   ├── index.css             # Tailwind + custom styles
│   │   └── index.js
│   ├── .env                      # Frontend env variables
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
│
└── README.md
```

---

## 🔑 Where to Put Your API Keys

### OpenRouter API Key (Backend)

Open `backend/.env` and replace the placeholder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/candidate-shortlisting
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx   ← Your key here
OPENROUTER_MODEL=openai/gpt-3.5-turbo
```

**Get your OpenRouter API key:**
1. Go to https://openrouter.ai
2. Sign up / Log in
3. Go to "Keys" section
4. Create a new key and copy it

**Alternative models you can use:**
- `openai/gpt-4o` (better quality, costs more)
- `anthropic/claude-3-haiku` (fast, affordable)
- `mistralai/mistral-7b-instruct` (free tier)
- `meta-llama/llama-3-8b-instruct` (free tier)

---

## ⚙️ Prerequisites

Make sure you have installed:
- **Node.js** v16 or higher → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community
  OR use **MongoDB Atlas** (free cloud) → https://www.mongodb.com/atlas

---

## 🚀 Step-by-Step Setup

### Step 1: Clone / Download the project

```bash
cd candidate-shortlisting
```

### Step 2: Setup the Backend

```bash
# Go to backend folder
cd backend

# Install dependencies
npm install

# Edit .env file and add your API keys
# (Use Notepad, VS Code, or any text editor)

# Start the backend server
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

> If MongoDB connection fails, make sure MongoDB is running:
> - Windows: Search "Services" → Start "MongoDB"
> - Mac: `brew services start mongodb-community`
> - Linux: `sudo systemctl start mongod`

### Step 3: Setup the Frontend

Open a **new terminal** and run:

```bash
# Go to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

The app will open at **http://localhost:3000**

### Step 4: Start Using the App

1. **Add Candidates** — Click "Add Candidate" button → fill in name, email, skills, experience
2. **Smart Match** — Fill in "Job Requirements" → click "Smart Match" for algorithmic matching
3. **AI Shortlist** — Click "AI Shortlist" to get AI-powered analysis (requires OpenRouter key)

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/candidates` | Get all candidates |
| GET | `/api/candidates?search=john` | Search candidates |
| GET | `/api/candidates?skill=react` | Filter by skill |
| POST | `/api/candidates` | Add new candidate |
| DELETE | `/api/candidates/:id` | Delete candidate |
| POST | `/api/match` | Match candidates to job |
| POST | `/api/ai/shortlist` | AI-powered shortlisting |
| GET | `/api/health` | Server health check |

### POST /api/candidates (body)
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "skills": "React, Node.js, MongoDB",
  "experience": 4,
  "summary": "Full-stack developer"
}
```

### POST /api/match (body)
```json
{
  "requiredSkills": "React, Node.js",
  "minExperience": 3
}
```

### POST /api/ai/shortlist (body)
```json
{
  "jobTitle": "Senior Frontend Engineer",
  "requiredSkills": "React, TypeScript, CSS",
  "minExperience": 3,
  "jobDescription": "Looking for an experienced frontend developer..."
}
```

---

## 🔧 Troubleshooting

**"Cannot connect to MongoDB"**
→ Make sure MongoDB is running locally or update `MONGODB_URI` in `backend/.env` to your Atlas connection string

**"OpenRouter API key not configured"**
→ Open `backend/.env` and replace `your_openrouter_api_key_here` with your actual key

**"A candidate with this email already exists"**
→ Each candidate must have a unique email

**Frontend shows "Network Error"**
→ Make sure the backend is running on port 5000. Check `frontend/.env` has `REACT_APP_API_URL=http://localhost:5000/api`

**Port 5000 already in use**
→ Change `PORT=5001` in `backend/.env` and update `REACT_APP_API_URL=http://localhost:5001/api` in frontend

---

## 🎨 Features

- ✅ Add/Delete candidates with form validation
- ✅ MongoDB storage with Mongoose
- ✅ Smart matching algorithm (skill overlap + experience scoring)
- ✅ AI-powered analysis via OpenRouter
- ✅ Match percentage with progress bars
- ✅ Best candidate highlighting
- ✅ AI explanation panel with ranked results
- ✅ Real-time search and skill filtering
- ✅ Stats dashboard (total, avg exp, unique skills)
- ✅ Toast notifications
- ✅ Loading spinners
- ✅ Error handling
- ✅ Fully responsive design
- ✅ Dark theme with glassmorphism UI

---

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Tailwind CSS, Lucide Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| HTTP Client | Axios |
| AI | OpenRouter API |
| Config | dotenv |

---

Built with ❤️ — TalentAI Candidate Shortlisting System
