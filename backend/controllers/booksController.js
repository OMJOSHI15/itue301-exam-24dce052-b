const Book = require('../models/Book');

// GET /api/v1/books — Task 3 + Task 4 (consumed by the React BooksPage).
// Real MongoDB-backed data (Task 5) rather than a throwaway in-memory
// array, so Task 3's endpoint and Task 5's schema are exercised together.
async function getAllBooks(req, res, next) {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllBooks };
