// Task 1: BookCard is a pure, reusable presentational component.
// Props: title, author, category, available — all four are displayed,
// and availability gets a visually distinct treatment (green "Available"
// pill vs. red "Not Available" pill) depending on its boolean value.
// Renders as a table row so BooksPage can lay the catalog out as a table.
function BookCard({ title, author, category, available }) {
  return (
    <tr className="book-row">
      <td className="book-row__title">{title}</td>
      <td className="book-row__author">{author}</td>
      <td className="book-row__category">{category}</td>
      <td>
        <span className={`book-card__status book-card__status--${available ? 'available' : 'unavailable'}`}>
          {available ? 'Available' : 'Not Available'}
        </span>
      </td>
    </tr>
  );
}

export default BookCard;
