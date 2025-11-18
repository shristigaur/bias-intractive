require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

const PORT = process.env.PORT || 4000;

// Connect to MongoDB
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cognitive_bias_explorer';
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Basic routes
app.get('/', (req, res) => res.json({ ok: true, msg: 'Cognitive Bias Explorer API' }));

// Mount API routers
app.use('/api/biases', require('./routes/biases'));
app.use('/api/users', require('./routes/users'));
app.use('/api/quiz', require('./routes/quiz'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
