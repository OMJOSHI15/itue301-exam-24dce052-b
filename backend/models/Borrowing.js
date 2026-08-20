const mongoose = require('mongoose');

const STATUS_VALUES = ['borrowed', 'returned', 'overdue'];

// Task 5 — Borrowing Schema:
//   memberId     Reference to Member
//   bookId       Reference to Book
//   borrowDate   Required
//   returnDate   Required
//   status       Enum (borrowed | returned | overdue), default 'borrowed'
const borrowingSchema = new mongoose.Schema(
  {
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
      required: [true, 'memberId is required.'],
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'bookId is required.'],
    },
    borrowDate: { type: Date, required: [true, 'borrowDate is required.'] },
    returnDate: { type: Date, required: [true, 'returnDate is required.'] },
    status: {
      type: String,
      enum: {
        values: STATUS_VALUES,
        message: `status must be one of: ${STATUS_VALUES.join(', ')}`,
      },
      default: 'borrowed',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Borrowing', borrowingSchema);
module.exports.STATUS_VALUES = STATUS_VALUES;
