import React, { useState, useEffect, useRef } from 'react';
import videoSrc from '../../assets/videos/logvid.mp4';
import './AuthForm.css';

const AuthForm = ({ type, onSwitch, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const videoRef = useRef(null);

  // Ensure video plays and loops correctly
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay prevented");
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    if (type === 'register' && formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      setLoading(false);
      return;
    }
    
    if (type === 'register' && !formData.fullName) {
      alert("Please enter your full name!");
      setLoading(false);
      return;
    }
    
    await onSubmit(formData);
    setLoading(false);
  };

  return (
    <div className="login-container-wrapper">
      {/* Video Background */}
      <div className="video-background">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="video-tag"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>

      <div className="login-container">
        <div className="login-form">
          <div className="form-header">
          </div>
          
          <h2>{type === 'login' ? 'ToonTales' : 'ToonTales'}</h2>
                      <div className="header-separator"></div>

          <form onSubmit={handleSubmit}>
            {type === 'register' && (
              <>
                <label htmlFor="fullName">Full Name*</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </>
            )}

            <label htmlFor="email">Email*</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
            />

            <label htmlFor="password">Password*</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input"
              minLength="3"
            />

            {type === 'register' && (
              <>
                <label htmlFor="confirmPassword">Confirm Password*</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="form-input"
                  minLength="3"
                />
              </>
            )}

            <button type="submit" disabled={loading}>
              {loading ? 'Please wait...' : (type === 'login' ? 'Login' : 'Create Account')}
            </button>

            <p className="register-link">
              {type === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button type="button" onClick={onSwitch} className="switch-link">
                {type === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;