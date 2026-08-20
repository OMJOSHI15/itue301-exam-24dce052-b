import { Link, useLocation } from 'react-router-dom';

// Minimal SF Symbols-style line icons — plain inline SVG, no icon
// dependency needed for three glyphs.
const iconProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function HomeIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9h12v-9" />
    </svg>
  );
}

export function BookIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17H7.5A2.5 2.5 0 0 0 5 21.5V4.5Z" />
      <path d="M19 19H7.5A2.5 2.5 0 0 0 5 21.5" />
    </svg>
  );
}

export function SwapIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m7 4 4 4-4 4" />
      <path d="M3 8h8" />
      <path d="m17 20-4-4 4-4" />
      <path d="M21 16h-8" />
    </svg>
  );
}

export function PersonIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5" />
    </svg>
  );
}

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
      <span className="navbar__dots" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </span>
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
