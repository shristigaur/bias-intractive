# Interactive Cognitive Bias Explorer

A full-stack web application for exploring, understanding, and reflecting on cognitive biases through interactive demos, quizzes, and AI-guided insights.

## 🏗️ Project Structure

```
interactive-congnitive/
├── backend/              # Express.js + MongoDB backend
│   ├── models/          # Mongoose schemas (User, Bias, QuizResult)
│   ├── routes/          # API routes
│   ├── app.js           # Express server entry point
│   ├── .env             # Environment variables (not in git)
│   └── package.json     # Backend dependencies
│
├── src/                 # React frontend
│   ├── components/      # Reusable React components
│   ├── pages/          # Page components
│   ├── services/       # API client (axios)
│   └── assets/         # Images, icons
│
├── public/             # Static assets
└── package.json        # Frontend dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
node app.js
```

Backend runs on: `http://localhost:5001`

### 2. Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🔧 Tech Stack

**Frontend:**
- React.js + Vite
- Axios for API calls
- React Router for navigation
- Framer Motion (animations)

**Backend:**
- Express.js
- Mongoose (MongoDB ODM)
- JWT authentication
- bcrypt for password hashing

**Database:**
- MongoDB Atlas

## 📡 API Endpoints

- `GET /api/biases` - Fetch all biases
- `POST /api/biases` - Create new bias
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `POST /api/quiz` - Submit quiz results

## ✨ Features

- ✅ Interactive bias library with search
- ✅ Personalized onboarding flow
- ✅ Self-assessment quiz
- ✅ User authentication
- ✅ MongoDB data persistence
- 🚧 AI reflection assistant (planned)
- 🚧 Challenge modes & leaderboard (planned)
- 🚧 Bias mastery map (planned)
