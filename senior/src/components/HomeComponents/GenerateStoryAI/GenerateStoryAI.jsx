import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GenerateStoryAI.css';
import videoBg from '../../../assets/videos/logvid.mp4';

const GenerateStoryHero = () => {
  const navigate = useNavigate();

  return (
    <section className="generate-story-hero-section">
      <video
        className="generate-story-hero-video-bg"
        src={videoBg}
        autoPlay
        muted
        loop
        playsInline
      ></video>

      <div className="generate-story-hero-overlay">
        <h1>Bring Your Story to Life</h1>
        <p>Write your prompt and watch our AI generate a magical storybook for your child.</p>
        <button className="generate-story-hero-button" onClick={() => navigate('/generate')}>
          Generate Story
        </button>
      </div>
    </section>
  );
};

export default GenerateStoryHero;