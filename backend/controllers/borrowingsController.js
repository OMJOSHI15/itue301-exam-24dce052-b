const Book = require('../models/Book');
const Member = require('../models/Member');
const Borrowing = require('../models/Borrowing');

// GET /api/v1/borrowings
async function getAllBorrowings(req, res, next) {
  try {
    const borrowings = await Borrowing.find()
      .populate('memberId', 'name email department')
      .populate('bookId', 'title author isbn')
      .sort({ createdAt: -1 });
    res.status(200).json(borrowings);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/borrowings
//
// The BorrowPage form (Task 2) only collects plain text: member name and
// book title, not database ids. This controller is the bridge between
// that simple form and Task 5's referenced schema — it resolves the
// submitted book title to a real Book, finds-or-creates a Member by name,
// then creates a Borrowing that genuinely references both by ObjectId.
async function createBorrowing(req, res, next) {
  try {
    const { memberName, bookTitle, borrowDate, returnDate } = req.body;

    if (!memberName || !bookTitle || !borrowDate || !returnDate) {
      return res.status(400).json({
        error: 'memberName, bookTitle, borrowDate and returnDate are all required.',
      });
    }

    const book = await Book.findOne({ title: new RegExp(`^${escapeRegex(bookTitle)}$`, 'i') });
    if (!book) {
      return res.status(400).json({ error: `No book found with title "${bookTitle}".` });
    }

    let member = await Member.findOne({ name: new RegExp(`^${escapeRegex(memberName)}$`, 'i') });
    if (!member) {
      // Minimal auto-provisioned member — email/department aren't part of
      // the borrow form, so we generate a placeholder that satisfies the
      // schema's required+unique constraints without asking the user for
      // fields the exam paper's form doesn't include.
      member = await Member.create({
        name: memberName,
        email: `${slugify(memberName)}.${Date.now()}@library.local`,
        department: 'Unspecified',
      });
    }

    const borrowing = await Borrowing.create({
      memberId: member._id,
      bookId: book._id,
      borrowDate,
      returnDate,
    });

    const populated = await borrowing.populate([
      { path: 'memberId', select: 'name email department' },
      { path: 'bookId', select: 'title author isbn' },
    ]);

    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function slugify(value) {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

module.exports = { getAllBorrowings, createBorrowing };
