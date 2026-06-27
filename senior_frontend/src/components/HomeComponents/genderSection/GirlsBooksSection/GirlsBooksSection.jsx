import { useNavigate } from 'react-router-dom';
import books from '../../../../data/books';
import BookCard from '../../../BookCard/BookCard';
import '../../../BooksGrid/BooksGrid.css';

const GirlsBooksSection = () => {
  const navigate = useNavigate();

  const girlBooks = books
    .filter(book => book.gender === 'girl')
    .slice(0, 4);

  return (
    <section className="ww-books-section">
      <div className="ww-books-header">
        <h2>Books for Your Little Girl!</h2>

        <button
          className="ww-view-all"
          onClick={() => navigate('/books?gender=girl')}
        >
          View All →
        </button>
      </div>

      <div className="ww-books-grid">
        {girlBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
};

export default GirlsBooksSection;
