import React from 'react';
import InteractiveStory from '../components/InteractiveStory/InteractiveStory';
import { stories } from '../data/stories';

const Story1 = () => {
  const storyConfig = stories.story1;
  
  return (
    <InteractiveStory
      storyData={storyConfig.storyData}
      storyId={storyConfig.id}
      backgroundVideo={storyConfig.backgroundVideo}
      fallbackImage={storyConfig.fallbackImage}
      assetsPath="/assets"
      startNode="1" // Add this - Story1 starts at node "1" instead of "A"
    />
  );
};

export default Story1;