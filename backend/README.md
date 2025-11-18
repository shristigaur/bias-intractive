# Cognitive Bias Explorer - Backend

This is a minimal Express + Mongoose scaffold used by the frontend.

Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install dependencies:

```bash
cd server
npm install
```

3. Start dev server:

```bash
npm run dev
```

Routes

- GET / -> health check
- GET /api/biases
- POST /api/biases
- POST /api/users/register
- POST /api/users/login
- POST /api/quiz

This is a starting point; expand models and add authentication middleware for production use.
