import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="page">
      <h1>Library Book Management System</h1>
      <p className="page__intro">
        A small system for the college library to track its books, members and
        borrowing records — built for ITUE301 Set B (Practicals 1–5).
      </p>
      <div className="home__actions">
        <Link to="/books" className="btn btn--primary">
          Browse Books
        </Link>
        <Link to="/borrow" className="btn btn--ghost">
          Borrow a Book
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
