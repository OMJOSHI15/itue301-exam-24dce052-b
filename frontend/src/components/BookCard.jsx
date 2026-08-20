// Task 1: BookCard is a pure, reusable presentational component.
// Props: title, author, category, available — all four are displayed,
// and availability gets a visually distinct treatment (green "Available"
// pill vs. red "Not Available" pill) depending on its boolean value.
function BookCard({ title, author, category, available }) {
  return (
    <article className="book-card glass">
      <h3 className="book-card__title">{title}</h3>
      <p className="book-card__author">by {author}</p>
      <p className="book-card__category">{category}</p>
      <span className={`book-card__status book-card__status--${available ? 'available' : 'unavailable'}`}>
        {available ? 'Available' : 'Not Available'}
      </span>
    </article>
  );
}

export default BookCard;
