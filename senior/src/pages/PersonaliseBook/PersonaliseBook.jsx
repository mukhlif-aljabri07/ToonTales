import { useState, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import books from '../../data/books';
import bookImage from '../../assets/images/example.jpg';
import './PersonaliseBook.css';

const PersonaliseBook = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const book = location.state?.book || books.find(b => b.slug === slug);

  const [childName, setChildName] = useState('');
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef();

  if (!book) return <p>Book not found</p>;

  const handlePhotoUpload = (file) => {
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e) => {
    handlePhotoUpload(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePhotoUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleContinue = () => {
    if (!childName || !photo) {
      alert('Please enter name and upload a photo');
      return;
    }

    navigate('/generated-story', {
      state: {
        book,
        personalization: {
          childName,
          photo: preview
        }
      }
    });
  };

  return (
    <div className="personalise-page">
      <h1>Personalise Your Book</h1>
      <p className="subtitle">{book.title}</p>

      <div className="personalise-layout">

        {/* LEFT: FORM */}
        <div className="personalise-form">
          <label>
            Child’s Name
            <input
              type="text"
              placeholder="Enter child name"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
            />
          </label>

          <label>
            Upload Child’s Photo
            <div
              className="drop-area"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current.click()}
            >
              {preview ? (
                <img src={preview} alt="Child preview" />
              ) : (
                <p>Drag & drop photo here or click to select</p>
              )}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          </label>

          <button className="continue-btn" onClick={handleContinue}>
            Continue
          </button>
        </div>

        {/* RIGHT: BOOK IMAGE */}
        <div className="personalise-photo">
          <img src={bookImage} alt="Book preview" />
        </div>
      </div>
    </div>
  );
};

export default PersonaliseBook;
