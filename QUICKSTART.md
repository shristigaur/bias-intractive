# Quick Start Guide

## 🚀 Running the Application

### Start Backend
```bash
cd backend
node app.js
```
Backend URL: http://localhost:5001

### Start Frontend
```bash
npm run dev
```
Frontend URL: http://localhost:5173 (or 5174 if 5173 is busy)

## 📂 Project Structure

```
interactive-congnitive/
│
├── backend/                 ← All backend files here
│   ├── models/             ← Mongoose models (User, Bias, QuizResult)
│   ├── routes/             ← API routes (biases, users, quiz)
│   ├── app.js              ← Express server
│   ├── .env                ← MongoDB URI & secrets
│   └── package.json        ← Backend dependencies
│
├── src/                    ← Frontend React app
│   ├── components/         ← React components
│   ├── pages/              ← Page components
│   ├── services/           ← API client (axios)
│   └── App.jsx             ← Main app component
│
├── public/                 ← Static assets
├── package.json            ← Frontend dependencies
└── README.md               ← Full documentation
```

## ✅ Verification

Test backend:
```bash
curl http://localhost:5001/
curl http://localhost:5001/api/biases
```

Open frontend:
```
http://localhost:5173
```

## 🔧 Commands

**Backend:**
- `cd backend && node app.js` - Start server
- `cd backend && npm run dev` - Start with nodemon (auto-reload)

**Frontend:**
- `npm run dev` - Start dev server
- `npm run build` - Build for production

## 📊 Database

- **Host:** MongoDB Atlas
- **Database:** Chromamind
- **Collections:** biases, users, quizresults
- **Status:** Connected ✅
