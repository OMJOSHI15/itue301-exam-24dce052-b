const express = require('express');
const { getAllBorrowings, createBorrowing } = require('../controllers/borrowingsController');

const router = express.Router();

// GET  /api/v1/borrowings
// POST /api/v1/borrowings
router.get('/', getAllBorrowings);
router.post('/', createBorrowing);

module.exports = router;
