import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './StoryCard.css';

const StoryCard = ({ 
  storyId, 
  title, 
  description, 
  backgroundVideo, 
  coverImage,
  assetsPath = "/assets"
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setVideoError(false);
  };

  const handleVideoError = (e) => {
    console.error('Video loading error:', e);
    setVideoError(true);
    setVideoLoaded(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = (e) => {
    console.error('Image loading error for:', coverImageSrc);
    console.error('Image error details:', e);
    setImageError(true);
    setImageLoaded(false);
  };

  const handleCardClick = () => {
    navigate(`/${storyId}`);
  };

  // FIXED: Use the coverImage directly since it's already the full path from stories.js
  const coverImageSrc = coverImage;

  // Debug logs
  useEffect(() => {
    console.log(`StoryCard ${storyId}:`);
    console.log(' - Background video:', backgroundVideo);
    console.log(' - Cover image:', coverImageSrc);
  }, [storyId, backgroundVideo, coverImageSrc]);

  return (
    <div className="story-card" onClick={handleCardClick}>
      {/* Background Video */}
      <div className="story-card-background-video">
        {!videoError ? (
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            className="story-card-video-element"
            onLoadedData={handleVideoLoad}
            onCanPlayThrough={handleVideoLoad}
            onError={handleVideoError}
            style={{ opacity: videoLoaded ? 1 : 0 }}
          >
            <source src={backgroundVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="story-card-fallback-background"></div>
        )}
        <div className="story-card-video-overlay"></div>
      </div>

      {/* Content */}
      <div className="story-card-content">
        {/* Cover Image */}
        <div className="story-card-cover-container">
          {!imageError ? (
            <>
              <img 
                src={coverImageSrc} 
                alt={title}
                className="story-card-cover-image"
                onLoad={handleImageLoad}
                onError={handleImageError}
                style={{ opacity: imageLoaded ? 1 : 0 }}
              />
              {!imageLoaded && !imageError && (
                <div className="story-card-image-loading">
                  Loading cover...
                </div>
              )}
            </>
          ) : (
            <div className="story-card-cover-placeholder">
              <div className="story-card-placeholder-text">{title}</div>
              <div className="story-card-error-text">
                Cover image not found
              </div>
            </div>
          )}
        </div>

        {/* Story Info */}
        <div className="story-card-info">
          <h3 className="story-card-title">{title}</h3>
          <p className="story-card-description">{description}</p>
          <button className="story-card-button">Start Adventure</button>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;