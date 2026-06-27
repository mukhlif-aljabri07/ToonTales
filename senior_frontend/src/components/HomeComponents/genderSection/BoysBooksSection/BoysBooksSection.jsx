import { useNavigate } from 'react-router-dom';
import books from '../../../../data/books';
import BookCard from '../../../BookCard/BookCard';
import '../../../BooksGrid/BooksGrid.css';

const BoysBooksSection = () => {
  const navigate = useNavigate();

  const boyBooks = books
    .filter(book => book.gender === 'boy')
    .slice(0, 4);

  return (
    <section className="ww-books-section">
      <div className="ww-books-header">
        <h2>Books for Your Little Boy!</h2>

        <button
          className="ww-view-all"
          onClick={() => navigate('/books?gender=boy')}
        >
          View All →
        </button>
      </div>

      <div className="ww-books-grid">
        {boyBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
};

export default BoysBooksSection;
