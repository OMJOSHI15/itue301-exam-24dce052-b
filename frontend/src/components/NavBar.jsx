import { Link, useLocation } from 'react-router-dom';

// Task 2: "Create a navigation component containing links to all three
// routes. Navigation must be performed using React Router links without
// a full-page reload."
const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/books', label: 'Books' },
  { path: '/borrow', label: 'Borrow' },
];

function NavBar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <span className="navbar__brand">📚 Library</span>
      <div className="navbar__links">
        {LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`navbar__link${location.pathname === link.path ? ' navbar__link--active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
