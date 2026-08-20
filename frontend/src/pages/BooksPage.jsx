import { useCallback, useEffect, useState } from 'react';
import { getBooks } from '../api';
import BookCard from '../components/BookCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

// Task 4: consumes GET /api/v1/books via useEffect on mount, maintaining
// exactly the three states the spec asks for: data, loading, error.
// Nothing here is hardcoded — every rendered value comes from the API.
function BooksPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const books = await getBooks();
      setData(books);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  return (
    <section className="page">
      <h1>Books</h1>

      {loading && <Spinner label="Loading books…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadBooks} />}

      {!loading && !error && (
        <>
          {data.length === 0 ? (
            <p className="page__empty">
              No books yet — run <code>npm run seed</code> in the backend to add sample data.
            </p>
          ) : (
            <div className="table-wrap glass">
              <table className="book-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((book) => (
                    <BookCard
                      key={book._id}
                      title={book.title}
                      author={book.author}
                      category={book.category}
                      available={book.available}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default BooksPage;
