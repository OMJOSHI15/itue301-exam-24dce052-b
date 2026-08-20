// Task 5 demo script:
//   1. Connects to MongoDB and writes real Book / Member / Borrowing
//      documents — "at least one MongoDB operation that demonstrates
//      that the schema is working."
//   2. Then deliberately attempts two invalid writes and prints the
//      clean, structured error each one produces — "demonstrate at
//      least one validation failure ... missing required field ...
//      invalid borrowing status."
//
// Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Book = require('../models/Book');
const Member = require('../models/Member');
const Borrowing = require('../models/Borrowing');

async function run() {
  await connectDB(process.env.MONGO_URI);

  console.log('\n--- 1. Valid writes (schema working) ---');

  const book = await Book.findOneAndUpdate(
    { isbn: '978-0132350884' },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Software Engineering',
      isbn: '978-0132350884',
      available: true,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log('Book upserted:', book.title, book._id.toString());

  const member = await Member.findOneAndUpdate(
    { email: 'demo.student@charusat.edu.in' },
    {
      name: 'Demo Student',
      email: 'demo.student@charusat.edu.in',
      phone: '9999999999',
      department: 'Information Technology',
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log('Member upserted:', member.name, member._id.toString());

  const borrowing = await Borrowing.create({
    memberId: member._id,
    bookId: book._id,
    borrowDate: new Date(),
    returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });
  console.log('Borrowing created:', borrowing._id.toString(), '(status:', borrowing.status + ')');

  console.log('\n--- 2. Validation failure #1: missing required field (Book.title) ---');
  try {
    await Book.create({ author: 'No Title Author', category: 'Fiction' });
  } catch (err) {
    console.log('Rejected as expected. Structured error the API would return:');
    console.log(JSON.stringify({ error: Object.values(err.errors).map((e) => e.message).join(' ') }, null, 2));
  }

  console.log('\n--- 3. Validation failure #2: invalid borrowing status (enum) ---');
  try {
    await Borrowing.create({
      memberId: member._id,
      bookId: book._id,
      borrowDate: new Date(),
      returnDate: new Date(),
      status: 'lost', // not in ['borrowed', 'returned', 'overdue']
    });
  } catch (err) {
    console.log('Rejected as expected. Structured error the API would return:');
    console.log(JSON.stringify({ error: Object.values(err.errors).map((e) => e.message).join(' ') }, null, 2));
  }

  await mongoose.connection.close();
  console.log('\nDone. Connection closed.');
}

run().catch((err) => {
  console.error('Seed script failed:', err.message);
  process.exit(1);
});
