import books from '../../data/books';
import BookCard from '../../components/BookCard/BookCard';
import '../../components/BooksGrid/BooksGrid.css';

const AllBooks = () => {
  return (
    <section className="ww-books-section">
      <div className="ww-books-grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
};

export default AllBooks;
