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

  const handleContinue = async () => {
    if (!photo) {
      alert('Please upload a photo');
      return;
    }

    try {
      // 1️⃣ Upload child photo
      const formData = new FormData();
      formData.append('image', photo);
      const res = await api.post('/api/child-face', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const childFacePath = res.data.child_face_path; // full path in storage
      const publicUrl = res.data.public_url; // optional: preview

      // 2️⃣ Trigger face-swap
      await api.post(`/api/stories/${book.story_id}/face-swap`, {
        child_face_path: childFacePath
      });

      // 3️⃣ Navigate to story display
      navigate('/generated-story', { state: { book } });
    } catch (err) {
      console.error(err);
      alert('Error uploading photo or generating story.');
    }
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
