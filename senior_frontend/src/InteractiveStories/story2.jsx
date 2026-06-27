import React from 'react';
import InteractiveStory from '../components/InteractiveStory/InteractiveStory';
import { stories } from '../data/stories';

const Story2 = () => {
  const storyConfig = stories.story2;
  
  return (
    <InteractiveStory
      storyData={storyConfig.storyData}
      storyId={storyConfig.id}
      backgroundVideo={storyConfig.backgroundVideo}
      fallbackImage={storyConfig.fallbackImage}
      assetsPath="/assets"
      startNode="A" // Explicitly set for consistency
    />
  );
};

export default Story2;