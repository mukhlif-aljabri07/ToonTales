import { useNavigate } from 'react-router-dom';
import './InteractiveStoriesSection.css';
import storyImage from '../../../assets/images/interactive.png'; // your AI image
import videoBg from '../../../assets/videos/videoplayback.mp4'; 

const InteractiveStorySection = () => {
  const navigate = useNavigate();

  return (
    <section className="interactive-story-section">
      {/* Video background */}

      {/* Overlay for contrast */}
      <div className="interactive-story-overlay">
        <div className="interactive-story-content">
          {/* LEFT: Text */}
          <div className="interactive-story-text">
            <h2>Experience Interactive Story</h2>
            <p> be the hero in an interactive story. Choose paths, make decisions, and watch the adventure unfold!</p>
            <button 
              className="interactive-storySection-btn"
              onClick={() => navigate('/interactive')}
            >
Try Now            </button>
          </div>

          {/* RIGHT: Image */}
          <div className="interactive-story-image">
            <img src={storyImage} alt="Interactive Story" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveStorySection;
