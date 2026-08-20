// Task 3: custom requestLogger middleware, applied globally.
// Required format: [METHOD] [PATH] [TIMESTAMP]
// Example:         [GET] /api/v1/borrowings [2026-08-20T10:15:20.000Z]
function requestLogger(req, res, next) {
  console.log(`[${req.method}] ${req.originalUrl} [${new Date().toISOString()}]`);
  next();
}

module.exports = requestLogger;
