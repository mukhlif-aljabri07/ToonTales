import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './InteractiveStory.css';

const InteractiveStory = ({ 
  storyData, 
  storyId, 
  backgroundVideo, 
  fallbackImage,
  assetsPath = "/assets",
  startNode = "A"
}) => {
  const [currentNode, setCurrentNode] = useState(startNode);
  const [history, setHistory] = useState([startNode]);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [resetTimestamp, setResetTimestamp] = useState(Date.now());
  const topRef = useRef(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // Scroll to top when node changes
  useEffect(() => {
    if (topRef.current) topRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [currentNode]);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setVideoError(false);
  };

  const handleVideoError = (e) => {
    console.error('Video loading error:', e);
    setVideoError(true);
    setVideoLoaded(false);
  };

  const handleChoice = (nextNode) => {
    setCurrentNode(nextNode);
    setHistory(prev => [...prev, nextNode]);
  };

  const resetStory = () => {
    setCurrentNode(startNode);
    setHistory([startNode]);
    setResetTimestamp(Date.now());
  };

  const currentStoryData = storyData[currentNode];
  const isEnding = !currentStoryData?.choices || currentStoryData.choices.length === 0;

  const getStoryData = (nodeId) => {
    return storyData[nodeId] || { title: 'Unknown Location', text: 'This path is under construction.' };
  };

  return (
    <div className="interactive-story-app" ref={topRef}>
      {/* Background Video */}
      <div className="interactive-story-background-video">
        {!videoError ? (
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            className="interactive-story-video-element"
            onLoadedData={handleVideoLoad}
            onCanPlayThrough={handleVideoLoad}
            onError={handleVideoError}
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        ) : (
          <img src={fallbackImage} alt="Story Background" className="interactive-story-fallback-image" />
        )}
        <div className="interactive-story-video-overlay"></div>
      </div>

      {/* Main Content */}
      <div className="interactive-story-main-content">
        {currentStoryData && (
          <div className="interactive-story-scene-wrapper">
            {/* Left Image */}
            <div className="interactive-story-image-container">
              <img 
                src={`${assetsPath}/${storyId}/${currentNode}.png?t=${resetTimestamp}`} 
                alt={currentStoryData.title} 
                className="interactive-story-image"
              />
            </div>

            {/* Right Text & Choices */}
            <div className="interactive-story-text-wrapper">
              <h1>{currentStoryData.title}</h1>
              <div className="interactive-story-text">{currentStoryData.text}</div>

              {!isEnding && currentStoryData.choices && (
                <div className="interactive-story-choices-grid">
                  {currentStoryData.choices.map((choice, index) => {
                    const nextStory = getStoryData(choice.next);
                    return (
                      <div 
                        key={index} 
                        className="interactive-story-choice-card"
                        onClick={() => handleChoice(choice.next)}
                      >
                        <div className="interactive-story-choice-image">
                          <img 
                            src={`${assetsPath}/${storyId}/${choice.next}.png?t=${resetTimestamp}`} 
                            alt={nextStory.title}
                          />
                        </div>
                        <div className="interactive-story-choice-info">
                          <h3>{nextStory.title}</h3>
                          <p>{choice.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Ending Buttons */}
              {isEnding && (
                <div className="interactive-story-ending-buttons">
                  <button onClick={resetStory} className="interactive-story-restart-btn">
                    Play Again
                  </button>
                  <button onClick={() => navigate('/interActive')} className="interactive-story-home-btn">
                    Choose Another Story
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveStory;
