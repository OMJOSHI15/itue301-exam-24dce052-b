// Task 4: central place for the backend base URL and every API call —
// avoids hardcoding the URL inconsistently across components.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5100';

async function handleResponse(res) {
  let body = null;
  try {
    body = await res.json();
  } catch {
    // no JSON body — fine for some responses
  }

  if (!res.ok) {
    const message = body?.error || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return body;
}

// GET /api/v1/books — used by BooksPage (Task 4)
export async function getBooks() {
  const res = await fetch(`${BASE_URL}/api/v1/books`);
  return handleResponse(res);
}

// GET /api/v1/borrowings
export async function getBorrowings() {
  const res = await fetch(`${BASE_URL}/api/v1/borrowings`);
  return handleResponse(res);
}

// POST /api/v1/borrowings — used by BorrowPage's submit handler
export async function createBorrowing(payload) {
  const res = await fetch(`${BASE_URL}/api/v1/borrowings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export { BASE_URL };
