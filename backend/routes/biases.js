const express = require('express');
const router = express.Router();
const Bias = require('../models/Bias');

// GET /api/biases - list biases
router.get('/', async (req, res) => {
  try {
    const biases = await Bias.find().limit(200).lean();
    res.json(biases);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch biases' });
  }
});

// GET /api/biases/:id
router.get('/:id', async (req, res) => {
  try {
    const b = await Bias.findById(req.params.id).lean();
    if (!b) return res.status(404).json({ error: 'Not found' });
    res.json(b);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bias' });
  }
});

// POST /api/biases - create (admin)
router.post('/', async (req, res) => {
  try {
    const b = new Bias(req.body);
    await b.save();
    res.status(201).json(b);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data', details: err.message });
  }
});

module.exports = router;
