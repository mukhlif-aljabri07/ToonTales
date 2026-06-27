import { useNavigate } from 'react-router-dom';
import './PersonalizeHeroSection.css';

import heroVideo from '../../../assets/videos/vidg.mp4';
import bookSample from '../../../assets/images/book_cover_cropped.webp';

const PersonalizeHeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className='All'>
    <section className="ww-personalize-hero">
      {/* Video background */}
      <video
        className="ww-personalize-video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay */}
      <div className="ww-personalize-overlay">
        <div className="ww-personalize-content">
          
          {/* LEFT */}
          <div className="ww-personalize-text">
            <h2>Your Child Is the Hero of the Story</h2>
            <p>
              Turn your child into the main character of a magical storybook.
              Add their photo to create a keepsake they’ll
              treasure forever.
            </p>

            <button
              className="ww-personalize-btn"
              onClick={() => navigate('/books')}
            >
              Personalize a Book
            </button>
          </div>

          {/* RIGHT */}
          <div className="ww-personalize-image">
            <img src={bookSample} alt="Personalized book preview" />
          </div>

        </div>
      </div>
    </section>
    </div>
  );
};

export default PersonalizeHeroSection;
