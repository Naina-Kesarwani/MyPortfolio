import { useEffect, useState, useRef } from 'react';
import './Loader.css';

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showName, setShowName] = useState(false);
  const [showUnderline, setShowUnderline] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [subtitleText, setSubtitleText] = useState('');
  const [subtitleVisible, setSubtitleVisible] = useState(false);

  const subtitles = ['Builder', 'Web Developer', 'App Developer'];
  const fullName = 'NK';
  
  const nameStartedRef = useRef(false);

  useEffect(() => {
    // Terminal lines timing
    const terminalTiming = [
      { line: '> Initializing...', delay: 200 },
      { line: '> Loading portfolio...', delay: 600 },
      { line: '> Ready.', delay: 1000 },
    ];

    terminalTiming.forEach((item) => {
      setTimeout(() => {
        const el = document.getElementById(`term-${item.line.replace(/[^a-zA-Z]/g, '')}`);
        if (el) el.style.opacity = '1';
      }, item.delay);
    });

    // Letter-by-letter name animation
    let letterInterval = null;
    let subtitleInterval = null;
    let letterIndex = 0;
    const nameChars = fullName.split('');
    
    const nameContainer = document.getElementById('nameLetters');
    
    if (nameContainer) {
      nameContainer.innerHTML = '';
    }

    const startNameAnimation = () => {
      if (nameStartedRef.current) return;
      nameStartedRef.current = true;
      
      setShowName(true);
      
      letterInterval = setInterval(() => {
        if (letterIndex < nameChars.length && nameContainer) {
          const span = document.createElement('span');
          span.textContent = nameChars[letterIndex];
          span.className = 'letter-pop';
          span.style.animationDelay = '0s';
          nameContainer.appendChild(span);
          letterIndex++;
        } else {
          clearInterval(letterInterval);
          letterInterval = null;
          
          setTimeout(() => setShowUnderline(true), 400);
          
          // Start subtitle rotation after name is complete
          setTimeout(() => {
            setShowSubtitle(true);
            startSubtitleRotation();
          }, 600);
        }
      }, 120);
    };

    // Subtitle rotation - shows all three, stops on last
    let subIndex = 0;
    
    const startSubtitleRotation = () => {
      // Show first subtitle immediately
      setSubtitleText(subtitles[0]);
      setSubtitleVisible(true);
      subIndex = 0;
      
      subtitleInterval = setInterval(() => {
        // Check if we've shown all subtitles
        if (subIndex >= subtitles.length - 1) {
          // Last subtitle (App Developer) - keep it visible
          clearInterval(subtitleInterval);
          subtitleInterval = null;
          setSubtitleVisible(true);
          return;
        }
        
        // Fade out current
        setSubtitleVisible(false);
        
        setTimeout(() => {
          // Move to next subtitle
          subIndex = subIndex + 1;
          setSubtitleText(subtitles[subIndex]);
          
          // Fade in new subtitle
          setTimeout(() => {
            setSubtitleVisible(true);
          }, 50);
        }, 400);
      }, 1500);
    };

    const nameTimeout = setTimeout(startNameAnimation, 1300);

    // Progress bar animation
    let startTime = Date.now();
    const duration = 8000;
    let animationFrameId = null;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          setIsVisible(false);
          if (onLoadingComplete) onLoadingComplete();
        }, 400);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    // Cleanup
    return () => {
      clearTimeout(nameTimeout);
      if (letterInterval) clearInterval(letterInterval);
      if (subtitleInterval) clearInterval(subtitleInterval);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      nameStartedRef.current = false;
    };
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="loader-wrapper">
      <div className="loader-bg-glow"></div>
      <div className="loader-bg-particles"></div>
      <div className="loader-paper-bg"></div>
      <div className="loader-grid"></div>

      <div className="loader-content">
        {/* Terminal */}
        <div className="loader-terminal">
          <div className="term-line" id="term-Initializing">
            <span className="term-prompt">$</span>
            <span className="term-text">Initializing...</span>
          </div>
          <div className="term-line" id="term-Loadingportfolio">
            <span className="term-prompt">$</span>
            <span className="term-text">Loading portfolio...</span>
          </div>
          <div className="term-line" id="term-Ready">
            <span className="term-prompt">$</span>
            <span className="term-text term-ok">Ready.</span>
          </div>
        </div>

        {/* Name - Letter by letter */}
        <div className="name-draw-area">
          <div className="name-container">
            <div 
              id="nameLetters" 
              className="name-letters"
              style={{ opacity: showName ? 1 : 0 }}
            ></div>
            
            {/* Underline */}
            <div 
              className={`underline-wrapper ${showUnderline ? 'show' : ''}`}
            >
              <div className="underline-gold"></div>
            </div>

            {/* Subtitle - Rotating (NO CURSOR) */}
            <div 
              className={`subtitle-wrapper ${showSubtitle ? 'show' : ''}`}
            >
              <span 
                id="subtitleText" 
                className={`subtitle-text ${subtitleVisible ? 'subtitle-visible' : 'subtitle-hidden'}`}
              >
                {subtitleText}
              </span>
              {/* Cursor removed */}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="loader-progress-wrapper">
          <div className="loader-progress-track">
            <div
              className="loader-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="loader-progress-text">{Math.round(progress)}%</div>
        </div>
      </div>
    </div>
  );
};

export default Loader;