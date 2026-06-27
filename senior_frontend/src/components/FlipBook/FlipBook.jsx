  import React, { useState, useRef, useEffect } from 'react';
  import HTMLFlipBook from 'react-pageflip';
  import './FlipBook.css';
  import { useNavigate } from 'react-router-dom';

  const FlipBook = () => {
    const navigate = useNavigate();
    const bookRef = useRef(null);
    
    // URL paths to images in public/images folder
    const imageUrls = {
      page1: "/images/book_cover_6399_1747202534.jpg",
      page3: "/images/boy-fantasy-world_23-2151732314.avif", 
      page5: "/images/book_cover_6399_1747202534.jpg"
    };

    // Initialize with default settings to prevent undefined errors
    const defaultSettings = {
      cover: {
        pageColor: '#8B4513',
        textColor: '#FFFFFF',
        fontFamily: "'Comic Sans MS', 'Marker Felt', cursive",
        fontSize: '2.2em',
        lineHeight: '1.4'
      },
      page: {
        pageColor: '#f5e8c0',
        textColor: '#4E342E',
        fontFamily: "'Comic Sans MS', 'Marker Felt', cursive",
        fontSize: '1.4em',
        lineHeight: '1.6'
      }
    };

    const [settings, setSettings] = useState(defaultSettings);
    const [currentPage, setCurrentPage] = useState(0);

    const bookPages = [
      { 
        type: 'cover-front', 
        content: { title: 'Adventure Time', subtitle: 'A Wonderful Story', author: 'BY YOUR NAME' }
      },
      { 
        type: 'photo', 
        image: imageUrls.page1
      },
      { 
        type: 'text', 
        paragraphs: ["Once upon a time in a magical forest, a little bunny named Sparkle lived happily.", "Every day was a new adventure filled with joy and wonderful discoveries."]
      },
      { 
        type: 'photo', 
        image: imageUrls.page3
      },
      { 
        type: 'text', 
        paragraphs: ["Sparkle found a secret path that led to amazing places beyond imagination.", "The flowers whispered secrets and the trees told stories of old times."]
      },
      { 
        type: 'photo', 
        image: imageUrls.page5
      },
      { 
        type: 'text', 
        paragraphs: ["At the end of the journey, friends gathered for a celebration under the stars.", "They laughed and danced until the moon was high in the night sky."]
      },
      { 
        type: 'cover-back', 
        content: { title: 'The End', subtitle: 'What adventure will come next?', author: 'TO BE CONTINUED...' }
      },
    ];

    useEffect(() => {
      const loadSettings = () => {
        const saved = localStorage.getItem('bookSettings');
        if (saved) {
          try {
            const parsedSettings = JSON.parse(saved);
            // Ensure the loaded settings have the correct structure
            setSettings({
              cover: { ...defaultSettings.cover, ...parsedSettings.cover },
              page: { ...defaultSettings.page, ...parsedSettings.page }
            });
          } catch (error) {
            console.error('Error loading settings:', error);
            // If there's an error, use default settings
            setSettings(defaultSettings);
          }
        }
      };
      loadSettings();
    }, []);

    const handleHomeClick = () => {
      navigate('/');
    };

    const handlePageFlip = (e) => {
      setCurrentPage(e.data);
    };

    const renderPage = (page, index) => {
      if (page.type === 'cover-front') {
        return (
          <div key={index} className="page page-cover front-cover">
            <div className="page-content">
              <h3>{page.content.title}</h3>
              <p>{page.content.subtitle}</p>
              <div className="cover-design">{page.content.author}</div>
            </div>
          </div>
        );
      } else if (page.type === 'photo') {
        return (
          <div key={index} className="page photo-page">
            <div className="page-content">
              <img 
                src={page.image} 
                alt="Story illustration" 
                className="full-page-image"
              />
            </div>
          </div>
        );
      } else if (page.type === 'text') {
        return (
          <div key={index} className="page text-page">
            <div className="page-content">
              <div className="simple-text">
                {page.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>
        );
      } else if (page.type === 'cover-back') {
        return (
          <div key={index} className="page page-cover back-cover">
            <div className="page-content">
              <h3>{page.content.title}</h3>
              <p>{page.content.subtitle}</p>
              <div className="cover-design">{page.content.author}</div>
            </div>
          </div>
        );
      }
    };

    // Safe access to settings with fallbacks
    const coverSettings = settings?.cover || defaultSettings.cover;
    const pageSettings = settings?.page || defaultSettings.page;

    return (
      <div 
        className="flip-book-container"
        style={{
          '--cover-bg': coverSettings.pageColor,
          '--cover-text-color': coverSettings.textColor,
          '--cover-font-family': coverSettings.fontFamily,
          '--cover-font-size': coverSettings.fontSize,
          '--cover-line-height': coverSettings.lineHeight,
          '--page-bg': pageSettings.pageColor,
          '--text-color': pageSettings.textColor,
          '--font-family': pageSettings.fontFamily,
          '--font-size': pageSettings.fontSize,
          '--line-height': pageSettings.lineHeight,
          '--brand-primary': '#aad4db',
          '--brand-secondary': '#f09cb7', 
          '--brand-accent': '#ebcc4e',
          '--brand-dark': '#2c3e50',
          '--brand-light': '#f8f9fa'
        }}
      >
        {/* Wrapper div for proper centering */}
        <div className="book-wrapper">
          <HTMLFlipBook
            ref={bookRef}
            width={400}
            height={350}
            size="stretch"
            minWidth={350}
            maxWidth={600}
            minHeight={300}
            maxHeight={500}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            className="flip-book"
            flippingTime={800}
            startPage={0}
            onFlip={handlePageFlip}
          >
            {bookPages.map(renderPage)}
          </HTMLFlipBook>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${((currentPage + 1) / bookPages.length) * 100}%` }}></div>
        </div>
      </div>
    );
  };

  export default FlipBook;