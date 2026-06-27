import { useNavigate } from 'react-router-dom';
import books from '../../../data/books';
import BookCard from '../../BookCard/BookCard';
import '../../BooksGrid/BooksGrid.css';

const BooksSection = () => {
  const navigate = useNavigate();

  // ✅ Ensure max 8 books
  const displayedBooks = books.slice(0, 8);

  return (
    <section className="ww-books-section">
      
      <div className="ww-books-header">
        <h2>Personalised Story Books</h2>

        <button
          className="ww-view-all"
          onClick={() => navigate('/books')}
        >
          View All →
        </button>
      </div>

      <div className="ww-books-grid">
        {displayedBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

    </section>
  );
};

export default BooksSection;
