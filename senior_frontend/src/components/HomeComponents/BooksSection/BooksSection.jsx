import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import { api } from "../../../api/client";
import BookCard from '../../BookCard/BookCard';
import '../../BooksGrid/BooksGrid.css';

const BooksSection = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  // ✅ Ensure max 8 books
  const displayedBooks = books.slice(0, 8);
  useEffect(() => {
    (async () => {
      const res = await api.get("/api/stories?limit=8");
      setBooks(res.data);
    })();
  }, []);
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
          <BookCard key={book.story_id} book={book} />
        ))}
      </div>

    </section>
  );
};

export default BooksSection;
