const mongoose = require('mongoose');

// Task 5: "Connect MongoDB using a connection string stored in .env. For
// example: MONGO_URI=your_mongodb_connection_string" — no hardcoded
// connection string anywhere in the codebase.
async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not set. Copy .env.example to .env and fill it in.');
  }
  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
}

module.exports = connectDB;
