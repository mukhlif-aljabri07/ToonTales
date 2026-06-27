import { useParams } from 'react-router-dom';
import { useState } from 'react';
import books from '../../data/books';
import './BookDetails.css';
import { useNavigate } from 'react-router-dom';

const faqData = [
  {
    question: "I don't like my book, can I change it?",
    answer: "Yes, you can request a change within 7 days of receiving your book."
  },
  {
    question: "How do I place an order?",
    answer: "Select your desired book, personalise it, add to cart, and checkout."
  },
  {
    question: "Do you ship to my location?",
    answer: "We ship worldwide! Shipping options will be shown at checkout."
  },
  {
    question: "How long does shipping take?",
    answer: "Shipping usually takes 5-10 business days depending on your location."
  },
  {
    question: "Will I have to pay duties or extra fees?",
    answer: "Customs duties may apply for international orders, depending on your country."
  },
  {
    question: "What if I’m not happy with my order?",
    answer: "Contact our customer support and we will resolve your issue promptly."
  },
  {
    question: "Can I get a refund for my order?",
    answer: "Refunds are possible if the book is damaged or incorrect. Please contact support."
  },
  {
    question: "How can I reach customer support?",
    answer: "You can reach us via email at support@example.com or through our contact form."
  }
];

const BookDetails = () => {
  const { slug } = useParams();
  const book = books.find(b => b.slug === slug);
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(book?.gallery?.[0] || book?.cover);
  const [openFAQ, setOpenFAQ] = useState(null);

  if (!book) return <p>Book not found</p>;

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="book-details-container">
      <div className="book-details">
        {/* LEFT: IMAGES */}
        <div className="book-gallery">
          <div className="thumbnails">
            {book.gallery.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="preview"
                className={activeImage === img ? 'active' : ''}
                onClick={() => setActiveImage(img)}
              />
            ))}
          </div>

          <div className="main-image">
            <img src={activeImage} alt={book.title} />
          </div>
        </div>

        {/* RIGHT: CONTENT */}
        <div className="book-info">
          <h1>{book.title}</h1>
          <p className="description">{book.description}</p>
          <ul className="highlights">
            {book.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="book-meta">
            <span>Ideal for: <strong>{book.gender === 'boy' ? 'Boys' : 'Girls'}</strong></span>
            <span>Pages: <strong>{book.pages}</strong></span>
          </div>

          <div className="price">${book.price}</div>

          <button
            className="personalise-btn"
            onClick={() => navigate(`/books/${book.slug}/personalise`, { state: { book } })}
          >
            Personalise
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <p>Frequently Asked Questions</p>
        {faqData.map((item, index) => (
          <div key={index} className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{item.question}</span>
<span className={`faq-icon ${openFAQ === index ? 'open' : ''}`}></span>
            </div>
            {openFAQ === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookDetails;
