const express = require('express');
const { getAllBooks } = require('../controllers/booksController');

const router = express.Router();

// GET /api/v1/books
router.get('/', getAllBooks);

module.exports = router;
