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

  // Small varied catalog so the Books page has something real to render
  // (title/author/category/available all differ across rows).
  const CATALOG = [
    { title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Engineering', isbn: '978-0132350884', available: true },
    { title: 'The Pragmatic Programmer', author: 'David Thomas & Andrew Hunt', category: 'Software Engineering', isbn: '978-0135957059', available: true },
    { title: 'Introduction to Algorithms', author: 'Cormen, Leiserson, Rivest, Stein', category: 'Computer Science', isbn: '978-0262046305', available: false },
    { title: 'Design Patterns', author: 'Gang of Four', category: 'Software Engineering', isbn: '978-0201633610', available: true },
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', category: 'Web Development', isbn: '978-1593279509', available: true },
    { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', category: 'Web Development', isbn: '978-1091210099', available: false },
    { title: 'Database System Concepts', author: 'Silberschatz, Korth, Sudarshan', category: 'Databases', isbn: '978-0078022159', available: true },
    { title: 'Computer Networking', author: 'Kurose & Ross', category: 'Networking', isbn: '978-0136681557', available: true },
    { title: 'Sapiens', author: 'Yuval Noah Harari', category: 'Non-Fiction', isbn: '978-0062316097', available: false },
    { title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', isbn: '978-0735211292', available: true },
  ];

  const books = [];
  for (const entry of CATALOG) {
    const saved = await Book.findOneAndUpdate({ isbn: entry.isbn }, entry, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
    books.push(saved);
  }
  const book = books[0];
  console.log(`Books upserted: ${books.length} (e.g. "${book.title}", ${book._id.toString()})`);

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
