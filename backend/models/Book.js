const mongoose = require('mongoose');

// Task 5 — Book Schema, exactly as specified in the paper:
//   title       String, required
//   author      String, required
//   category    String, required
//   isbn        String, unique
//   available   Boolean, default true
const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Book title is required.'], trim: true },
    author: { type: String, required: [true, 'Author is required.'], trim: true },
    category: { type: String, required: [true, 'Category is required.'], trim: true },
    isbn: { type: String, unique: true, sparse: true, trim: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
