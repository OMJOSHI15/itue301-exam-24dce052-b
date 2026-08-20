// Catches any request that didn't match a route above it, so unknown
// endpoints get a clean 404 JSON body instead of Express's default HTML page.
function notFound(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

module.exports = notFound;
