import React, { useState } from 'react';
import './GenerateStoryPageAI.css'; // Changed CSS file name
import videoBg from '../../assets/videos/logvid.mp4';
import { useNavigate } from 'react-router-dom';

const GenerateStoryPage = () => {
  const [prompt, setPrompt] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt) return;

    console.log('Prompt submitted:', prompt);
    navigate('/story-flip/:storyId', { state: { prompt } });
  };

  return (
    <div className="generate-story-page-container">
      <video 
        className="generate-story-page-video-bg" 
        src={videoBg} 
        autoPlay 
        muted 
        loop 
        playsInline 
      />
      
      <div className="generate-story-page-overlay">
        <h1>Create Your Story</h1>
        <p>Type a prompt for the AI to generate a magical storybook.</p>

        <form className="generate-story-page-form" onSubmit={handleSubmit}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your story prompt here..."
            required
          />
          <button type="submit">Generate Story</button>
        </form>
      </div>
    </div>
  );
};

export default GenerateStoryPage;