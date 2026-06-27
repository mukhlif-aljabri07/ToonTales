import React, { useState, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './StoryFlipBook.css';
import { useParams } from 'react-router-dom';
import { FaPlay, FaPause, FaDownload } from 'react-icons/fa';

import squirrel1 from '../../assets/images/s.jpg';
import bunny from '../../assets/images/story/1.jpg';

const StoryFlipBook = () => {
  const { storyId } = useParams();
  const bookRef = useRef(null);
  const hiddenPdfRef = useRef(null);

  const story = {
    id: '1',
    title: 'Sammy the Brave Squirrel',
    pages: [
      { type: 'photo', image: squirrel1 },
      { type: 'text', paragraphs: ['In a magical forest lived a squirrel named Sammy.', 'Sammy loved adventures and helping friends.'] },
      { type: 'photo', image: bunny },
      { type: 'text', paragraphs: ['One day he met Benny the bunny.', 'Benny was lost and very scared.'] },
      { type: 'photo', image: bunny },
      { type: 'text', paragraphs: ['Sammy promised to help his new friend.', 'Together they began a brave journey.'] },
    ],
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentUtterance, setCurrentUtterance] = useState(null);

  const getReadableTextForSpread = () => {
    const left = story.pages[currentPage];
    const right = story.pages[currentPage + 1];
    let text = '';
    [left, right].forEach(page => {
      if (!page) return;
      if (page.type === 'text' && page.paragraphs) {
        text += page.paragraphs.join(' ') + ' ';
      }
    });
    return text.trim();
  };

  const speakText = (text) => {
    if (!text) return;
    speechSynthesis.cancel();
    setIsPlaying(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => setIsPlaying(false);
    setCurrentUtterance(utterance);
    speechSynthesis.speak(utterance);
  };

  const togglePlay = () => {
    if (isPlaying) {
      speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    const text = getReadableTextForSpread();
    speakText(text);
  };

  const handleFlip = (e) => {
    setCurrentPage(e.data);
    speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const nextPage = () => bookRef.current?.pageFlip().flipNext();
  const prevPage = () => bookRef.current?.pageFlip().flipPrev();

  const totalSpreads = Math.ceil(story.pages.length / 2);
  const currentSpread = Math.floor(currentPage / 2) + 1;
  const progressPercentage = Math.min((currentSpread / totalSpreads) * 100, 100);

  const renderPage = (page, index) => {
    if (page.type === 'photo') {
      return (
        <div key={index} className="page photo-page">
          <img src={page.image} className="full-page-image" alt="" />
        </div>
      );
    }
    return (
      <div key={index} className="page text-page">
        <div className="simple-text">
          {page.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    );
  };

  // ---------------- PDF EXPORT ----------------
  const downloadPDF = async () => {
    if (!hiddenPdfRef.current) return;

    const pdf = new jsPDF('portrait', 'pt', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < hiddenPdfRef.current.children.length; i++) {
      const pageElement = hiddenPdfRef.current.children[i];
      const canvas = await html2canvas(pageElement, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/jpeg', 1);

      // Add image full page
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);

      // Add a new page if not last
      if (i < hiddenPdfRef.current.children.length - 1) {
        pdf.addPage();
      }
    }

    pdf.save(`${story.title}.pdf`);
  };

  return (
    <div className="story-container">
      <div className="flip-book-container">
        <div className="book-wrapper">
          <HTMLFlipBook
            ref={bookRef}
            width={500}
            height={450}
            size="stretch"
            minWidth={450}
            maxWidth={600}
            minHeight={400}
            maxHeight={550}
            showCover={false}
            startPage={0}
            flippingTime={800}
            mobileScrollSupport
            onFlip={handleFlip}
            className="flip-book"
          >
            {story.pages.map(renderPage)}
          </HTMLFlipBook>
        </div>

        <div className="navigation-with-progress">
          <button onClick={prevPage} disabled={currentPage === 0}>◀</button>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progressPercentage}%` }} />
          </div>
          <button onClick={nextPage} disabled={currentPage >= story.pages.length - 2}>▶</button>
        </div>

        <div className="controls-container">
          <button className="control-btn read-btn" onClick={togglePlay}>
            {isPlaying ? <FaPause /> : <FaPlay />}
            <span>{isPlaying ? 'Pause' : 'Read Story'}</span>
          </button>

          <button className="control-btn download-btn" onClick={downloadPDF}>
            <FaDownload />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Hidden container for PDF generation */}
      <div style={{ position: 'absolute', left: '-9999px' }} ref={hiddenPdfRef}>
        {story.pages.map((page, index) => (
          <div key={index} style={{ width: '800px', height: '1000px', pageBreakAfter: 'always' }}>
            {renderPage(page, index)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryFlipBook;
