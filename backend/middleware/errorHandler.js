// Task 3 & Task 5: global error-handling middleware, registered last.
// Returns a structured JSON response instead of the raw error stack/object
// (this is also what turns a raw Mongoose ValidationError into the clean
// JSON error response Task 5 asks for).
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(err.stack || err.message);

  // Mongoose validation errors (missing required field, bad enum value, etc.)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(' ') });
  }

  // Mongoose duplicate-key error (unique isbn / email violated)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(400).json({ error: `That ${field} is already in use.` });
  }

  // Malformed ObjectId, etc.
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for "${err.path}".` });
  }

  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Something went wrong.' });
}

module.exports = errorHandler;
