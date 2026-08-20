require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const booksRouter = require('./routes/books');
const borrowingsRouter = require('./routes/borrowings');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5100;

// ---- global middleware ----
app.use(cors());
app.use(express.json());
app.use(requestLogger); // Task 3: [METHOD] [PATH] [TIMESTAMP] on every request

// ---- routes ----
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Library Book Management System API is running.',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'not connected',
    endpoints: ['GET /api/v1/books', 'GET /api/v1/borrowings', 'POST /api/v1/borrowings'],
  });
});

app.use('/api/v1/books', booksRouter);
app.use('/api/v1/borrowings', borrowingsRouter);

// ---- 404 for anything unmatched, then the global error handler last ----
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await connectDB(process.env.MONGO_URI);
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Library Book Management API listening on port ${PORT}`);
  });
}

if (require.main === module) {
  start();
}

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('\nMongoDB connection closed. Bye!');
  process.exit(0);
});

module.exports = app;
