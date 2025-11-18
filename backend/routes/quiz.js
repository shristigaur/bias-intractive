const express = require('express');
const router = express.Router();
const QuizResult = require('../models/QuizResult');

// POST /api/quiz - submit quiz results (simple)
router.post('/', async (req, res) => {
  try {
    const { userId, biasScores } = req.body;
    const q = new QuizResult({ userId, biasScores });
    await q.save();
    res.status(201).json(q);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
