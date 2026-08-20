import { Link } from 'react-router-dom';
import { BookIcon, PersonIcon, SwapIcon } from '../components/NavBar';

// Tints match the warm brass/sage/wax-red theme instead of generic
// blue/green/orange — brass for the catalog, sage for members, wax-red
// for borrowing, echoing a library's leather-and-ledger palette.
const FEATURES = [
  {
    icon: BookIcon,
    tint: 'var(--accent)',
    title: 'Book catalog',
    text: 'Browse the full collection with title, author, category and live availability status.',
  },
  {
    icon: PersonIcon,
    tint: 'var(--success)',
    title: 'Members',
    text: 'Every borrowing is tied to a real member record, created automatically the first time they borrow.',
  },
  {
    icon: SwapIcon,
    tint: 'var(--danger)',
    title: 'Borrowing records',
    text: 'Submit a borrow request and it’s validated, stored, and returned with populated book and member details.',
  },
];

function HomePage() {
  return (
    <section className="page">
      <div className="hero glass">
        <h1>Library Book Management System</h1>
        <p className="page__intro">
          A small system for the college library to track its books, members and
          borrowing records.
        </p>
        <div className="home__actions">
          <Link to="/books" className="btn btn--primary">
            Browse Books
          </Link>
          <Link to="/borrow" className="btn btn--ghost">
            Borrow a Book
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="feature-card glass">
              <div className="feature-card__icon" style={{ background: feature.tint }}>
                <Icon />
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__text">{feature.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HomePage;
