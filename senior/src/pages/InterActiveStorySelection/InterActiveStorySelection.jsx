import React from 'react';
import StoryCard from '../../components/StoryCard/StoryCard';
import { stories } from '../../data/stories';
import './InterActiveStorySelection.css';

const InterActiveStorySelection = () => {
  return (
    <div className="story-selection-app">
      {/* Background Video for the whole page (optional) */}
      <div className="story-selection-background">
        <div className="story-selection-overlay"></div>
      </div>

      <div className="story-selection-content">
        <header className="story-selection-header">
          <h1>Choose Your Adventure</h1>
          <p>Select a story to begin your journey</p>
        </header>

        <div className="story-selection-grid">
          {Object.values(stories).map((story) => (
            <StoryCard
              key={story.id}
              storyId={story.id}
              title={story.title}
              description={story.description}
              backgroundVideo={story.backgroundVideo}
              coverImage={story.coverImage}
              assetsPath="/assets"
            />
          ))}
        </div>

        <footer className="story-selection-footer">
          <p>More exciting adventures coming soon!</p>
        </footer>
      </div>
    </div>
  );
};

export default InterActiveStorySelection;