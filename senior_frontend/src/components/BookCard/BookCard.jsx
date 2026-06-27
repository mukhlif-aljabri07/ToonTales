import { useNavigate } from 'react-router-dom';
import './BookCard.css';

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  return (
    <div className="ww-card">
      <div className="ww-cover-wrapper" onClick={() => navigate(`/books/${book.story_id}`)}>
        <img src={book.cover} alt={book.title} className="ww-cover" />

        {book.discount && (
          <span className="ww-discount">{book.discount}</span>
        )}
      </div>

      <h3 className="ww-title">{book.title}</h3>
      <p className="ww-description">{book.shortDescription}</p>


      <button
        className="ww-button"
        onClick={() => navigate(`/books/${book.story_id}`)}
      >
        Personalise
      </button>
    </div>
  );
};

export default BookCard;
