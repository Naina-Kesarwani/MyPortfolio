import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Achievements.css';

// Import achievement documents
import classXIIMarksheet from '/classXIIMarksheet.png';
import bcaResult from '/bcaResult.png';
import debateCertificate from '/debateCertificate.png';
import internshipLetter from '/internshipLetter.png';
import Prerogative from '/prerogative.png';

const Achievements = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [modalAlt, setModalAlt] = useState('');
  const sectionRef = useRef(null);
  const journalRef = useRef(null);
  const observerRef = useRef(null);
  const modalRef = useRef(null);
  const lastFocusedElement = useRef(null);

  const achievements = [
    {
      id: 1,
      chapter: '01 / 04',
      category: 'ACADEMICS · CONSISTENCY',
      title: 'Building a strong academic foundation',
      description: 'My academic record reflects consistency, discipline and a growing interest in technology and artificial intelligence.',
      annotation: 'Consistency became my quiet superpower ✦',
      primaryAchievements: [
        { label: 'Class XII', value: '92%', icon: '🎓' },
        { label: 'BCA CGPA', value: '9.4', icon: '📚' }
      ],
      academicNote: 'From classroom learning to real-world problem solving—each subject built a layer of my development foundation.',
      details: [
        'Scored 92% in Class XII',
        'Achieved approximately 9.4 CGPA in BCA (IBM–Artificial Intelligence)',
        'Developed strong foundation in programming and analytical thinking'
      ],
      technologies: ['Mathematics', 'Statistics', 'Programming Logic', 'AI Fundamentals'],
      documentLabel: 'View Academic Records',
      documentImage: [classXIIMarksheet, bcaResult],
      documentAlt: 'Academic marksheets showing consistent performance',
      doodleTheme: 'academic',
      pageNote: 'The numbers tell a story of steady growth.'
    },
    {
      id: 2,
      chapter: '02 / 04',
      category: 'AWARD · COMMUNICATION',
      title: 'Independence Day Debate Winner',
      description: 'Recognized for confident public speaking, structured arguments and effective communication during an Independence Day debate competition.',
      annotation: 'Ideas become powerful when expressed with confidence.',
      primaryAchievements: [
        { label: 'Recognition', value: 'Winner', icon: '🏆' },
        { label: 'Event', value: 'Independence Day Debate', icon: '🎤' }
      ],
      academicNote: 'Debate taught me to structure thoughts, listen actively and present ideas with clarity and conviction.',
      details: [
        'Won the Independence Day debate competition',
        'Recognized for structured arguments and confident delivery',
        'Developed strong public speaking and persuasion skills'
      ],
      technologies: ['Public Speaking', 'Argumentation', 'Research', 'Communication'],
      documentLabel: 'View Certificate',
      documentImage: debateCertificate,
      documentAlt: 'Debate competition winner certificate',
      doodleTheme: 'debate',
      pageNote: 'Words, when chosen carefully, carry immense power.'
    },
    {
      id: 3,
      chapter: '03 / 04',
      category: 'INDUSTRY EXPERIENCE · MERN',
      title: 'MERN Stack and App Development Internship',
      description: 'Successfully completed a practical internship involving full-stack web development and app-development technologies.',
      annotation: 'From classroom concepts to a real client project.',
      primaryAchievements: [
        { label: 'Organization', value: 'Riveyra Infotech', icon: '🏢' },
        { label: 'Duration', value: '2 June – 3 Aug 2026', icon: '📅' }
      ],
      academicNote: 'Built production-ready applications, integrated APIs, and delivered real value to an actual client.',
      details: [
        'Developed a production-ready customer business website',
        'Created a secure admin dashboard',
        'Built and integrated REST APIs',
        'Worked with MongoDB, Express.js, React.js, React Native and Node.js'
      ],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'React Native', 'Node.js'],
      documentLabel: 'View Completion Letter',
      documentImage: internshipLetter,
      documentAlt: 'Riveyra Infotech internship completion letter',
      doodleTheme: 'internship',
      pageNote: 'Real client • Real requirements • Real learning'
    },
    {
      id: 4,
      chapter: '04 / 04',
      category: 'LEADERSHIP · COMMUNITY',
      title: 'Growing beyond the code',
      description: 'Contributed to communication, outreach and the coordination of technical, cultural and university activities.',
      annotation: 'Good work grows stronger when people build it together.',
      primaryAchievements: [
        { label: 'Role', value: 'Core Team Member', icon: '👥' },
        { label: 'Organization', value: 'Prerogative Pointers', icon: '🌟' }
      ],
      academicNote: 'Led outreach, coordinated events, and built connections that strengthened the student community.',
      details: [
        'Coordinated Linguistic Odyssey',
        'Helped organize an AI/ML workshop',
        'Coordinated the university farewell',
        'Supported public relations and student outreach activities'
      ],
      technologies: ['Event Management', 'Public Relations', 'Team Coordination', 'Communication'],
      documentLabel: 'View Community Certificate',
      documentImage: Prerogative,
      documentAlt: 'Prerogative Pointers community participation certificate',
      doodleTheme: 'leadership',
      pageNote: 'Connect • Coordinate • Communicate'

    }
  ];

  const getDoodleSVG = (theme) => {
    switch (theme) {
      case 'academic':
        return (
          <svg viewBox="0 0 200 160" className="archive-doodle-illustration">
            {/* Graduation cap */}
            <path d="M 100 30 L 40 60 L 100 85 L 160 60 L 100 30 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeDasharray="2,2" />
            <line x1="100" y1="85" x2="100" y2="105" stroke="#B8860B" strokeWidth="1.5" strokeDasharray="2,2" />
            <line x1="100" y1="105" x2="120" y2="105" stroke="#B8860B" strokeWidth="1.5" strokeDasharray="2,2" />

            {/* Book */}
            <rect x="60" y="110" width="80" height="25" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="100" y1="110" x2="100" y2="135" stroke="#B8860B" strokeWidth="1.5" />
            <path d="M 70 118 L 90 118 M 70 124 L 85 124" stroke="#B8860B" strokeWidth="1" strokeDasharray="1,2" />

            {/* Code brackets */}
            <text x="140" y="40" fontSize="20" fill="#B8860B" opacity="0.3">{'<'}</text>
            <text x="145" y="60" fontSize="20" fill="#B8860B" opacity="0.3">{'/>'}</text>

            {/* Star */}
            <text x="30" y="30" fontSize="16" fill="#B8860B" opacity="0.4">✦</text>
            <text x="160" y="90" fontSize="12" fill="#B8860B" opacity="0.3">★</text>

            {/* Graph */}
            <path d="M 20 140 L 40 130 L 60 135 L 80 120 L 100 125 L 120 115 L 140 118 L 160 110" stroke="#B8860B" strokeWidth="1.5" fill="none" />
          </svg>
        );
      case 'debate':
        return (
          <svg viewBox="0 0 200 160" className="archive-doodle-illustration">
            {/* Microphone */}
            <rect x="95" y="30" width="10" height="50" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <rect x="90" y="75" width="20" height="10" rx="5" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="100" y1="85" x2="100" y2="100" stroke="#B8860B" strokeWidth="1.5" />

            {/* Podium */}
            <rect x="70" y="100" width="60" height="35" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <text x="82" y="122" fontSize="8" fill="#B8860B" opacity="0.5">SPEAK</text>

            {/* Speech lines */}
            <path d="M 50 50 Q 55 45 60 50" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 45 60 Q 55 55 65 60" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 50 70 Q 60 65 70 70" stroke="#B8860B" strokeWidth="1.5" fill="none" />

            {/* Trophy */}
            <text x="150" y="50" fontSize="24" fill="#B8860B" opacity="0.3">🏆</text>

            {/* Stars */}
            <text x="30" y="40" fontSize="12" fill="#B8860B" opacity="0.4">✦</text>
            <text x="160" y="120" fontSize="12" fill="#B8860B" opacity="0.3">✦</text>
          </svg>
        );
      case 'internship':
        return (
          <svg viewBox="0 0 200 160" className="archive-doodle-illustration">
            {/* Server */}
            <rect x="30" y="50" width="40" height="60" rx="3" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <rect x="35" y="55" width="30" height="6" rx="1" stroke="#B8860B" strokeWidth="1" />
            <rect x="35" y="67" width="30" height="6" rx="1" stroke="#B8860B" strokeWidth="1" />
            <rect x="35" y="79" width="30" height="6" rx="1" stroke="#B8860B" strokeWidth="1" />
            <circle cx="35" cy="58" r="2" fill="#B8860B" opacity="0.3" />
            <circle cx="35" cy="70" r="2" fill="#B8860B" opacity="0.3" />
            <circle cx="35" cy="82" r="2" fill="#B8860B" opacity="0.3" />

            {/* Database */}
            <ellipse cx="110" cy="60" rx="25" ry="10" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 85 60 L 85 80 Q 110 90 135 80 L 135 60" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <ellipse cx="110" cy="80" rx="25" ry="10" stroke="#B8860B" strokeWidth="1.5" fill="none" />

            {/* Rocket */}
            <path d="M 160 140 L 170 120 L 180 140 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <text x="168" y="135" fontSize="8" fill="#B8860B" opacity="0.4">↑</text>

            {/* Checkmarks */}
            <text x="40" y="140" fontSize="14" fill="#B8860B" opacity="0.4">✓</text>
            <text x="55" y="140" fontSize="14" fill="#B8860B" opacity="0.4">✓</text>
            <text x="70" y="140" fontSize="14" fill="#B8860B" opacity="0.4">✓</text>
          </svg>
        );
      case 'leadership':
        return (
          <svg viewBox="0 0 200 160" className="archive-doodle-illustration">
            {/* Connected people */}
            <circle cx="70" cy="70" r="15" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <circle cx="130" cy="70" r="15" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <circle cx="100" cy="45" r="12" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="82" y1="70" x2="90" y2="55" stroke="#B8860B" strokeWidth="1.5" />
            <line x1="118" y1="70" x2="110" y2="55" stroke="#B8860B" strokeWidth="1.5" />
            <line x1="85" y1="70" x2="115" y2="70" stroke="#B8860B" strokeWidth="1.5" />

            {/* Calendar */}
            <rect x="150" y="30" width="30" height="25" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <rect x="152" y="33" width="26" height="6" rx="1" stroke="#B8860B" strokeWidth="1" />
            <text x="158" y="50" fontSize="8" fill="#B8860B" opacity="0.5">EVT</text>

            {/* Megaphone */}
            <path d="M 30 120 L 50 110 L 55 115 L 35 125 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 50 110 Q 65 100 70 105" stroke="#B8860B" strokeWidth="1.5" fill="none" />

            {/* Lightbulb */}
            <circle cx="140" cy="110" r="12" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="140" y1="122" x2="140" y2="128" stroke="#B8860B" strokeWidth="1.5" />
            <line x1="134" y1="128" x2="146" y2="128" stroke="#B8860B" strokeWidth="1.5" />
          </svg>
        );
      default:
        return null;
    }
  };

  const handleChapterChange = useCallback((index) => {
    if (isAnimating || index === activeChapter) return;
    setIsAnimating(true);
    setActiveChapter(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [activeChapter, isAnimating]);

  const handlePrevious = useCallback(() => {
    if (activeChapter > 0) {
      handleChapterChange(activeChapter - 1);
    }
  }, [activeChapter, handleChapterChange]);

  const handleNext = useCallback(() => {
    if (activeChapter < achievements.length - 1) {
      handleChapterChange(activeChapter + 1);
    }
  }, [activeChapter, handleChapterChange, achievements.length]);

  const openModal = (image, alt) => {
    if (!image) return;
    lastFocusedElement.current = document.activeElement;
    setModalImage(image);
    setModalAlt(alt);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      modalRef.current?.focus();
    }, 100);
  };

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setModalImage(null);
    setModalAlt('');
    document.body.style.overflow = '';
    if (lastFocusedElement.current) {
      lastFocusedElement.current.focus();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalOpen) {
        closeModal();
      }
      if (e.key === 'ArrowRight' && !modalOpen) {
        handleNext();
      }
      if (e.key === 'ArrowLeft' && !modalOpen) {
        handlePrevious();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, closeModal, handleNext, handlePrevious]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const visibleHeight = Math.min(viewportHeight, sectionBottom) - Math.max(0, sectionTop);
      const progress = Math.max(0, Math.min(1, visibleHeight / (viewportHeight * 0.8)));

      const totalChapters = achievements.length;
      const rawIndex = progress * totalChapters;
      const newIndex = Math.min(Math.floor(rawIndex), totalChapters - 1);

      if (newIndex !== activeChapter && !isAnimating) {
        setActiveChapter(newIndex);
      }
    };

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            window.addEventListener('scroll', handleScroll, { passive: true });
          } else {
            window.removeEventListener('scroll', handleScroll);
          }
        });
      },
      { threshold: [0, 0.1] }
    );

    observerRef.current.observe(section);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeChapter, isAnimating, achievements.length]);

  useEffect(() => {
    if (modalOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const handleTab = (e) => {
        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      modalRef.current.addEventListener('keydown', handleTab);
      return () => {
        modalRef.current?.removeEventListener('keydown', handleTab);
      };
    }
  }, [modalOpen]);

  return (
    <section id="achievements" className="achievements-section" ref={sectionRef}>
      <div className="achievements-intro">
        <span className="achievements-eyebrow">MILESTONES &amp; PROOF</span>
        <h2 className="achievements-heading">The pages behind my progress.</h2>
        <p className="achievements-description">
          Academic consistency, technical experience and meaningful responsibilities—documented one milestone at a time.
        </p>
        <div className="achievements-scroll-hint">
          <span className="achievements-handwritten">Open the archive and follow the journey ↓</span>
          <svg className="achievements-arrow" width="40" height="40" viewBox="0 0 40 40">
            <path d="M 10 15 L 20 28 L 30 15" stroke="#B8860B" strokeWidth="2" fill="none" strokeDasharray="2,2" />
            <path d="M 20 28 L 20 35" stroke="#B8860B" strokeWidth="2" strokeDasharray="2,2" />
          </svg>
        </div>
      </div>

      <div className="archive-container" ref={journalRef}>
        <div className={`archive-journal ${isAnimating ? 'archive-turning' : ''}`}>
          {/* Paper grain overlay */}
          <div className="archive-grain"></div>

          {/* Journal spine */}
          <div className="archive-spine"></div>

          {/* Left page */}
          <div className="archive-page archive-page-left">
            <div className="archive-dots"></div>

            <div className="archive-page-content">
              <div className="archive-chapter-number">{achievements[activeChapter].chapter}</div>

              <div className="archive-category">{achievements[activeChapter].category}</div>
              <h3 className="archive-title">{achievements[activeChapter].title}</h3>
              <p className="archive-description">{achievements[activeChapter].description}</p>

              <div className="archive-achievements-grid">
                {achievements[activeChapter].primaryAchievements.map((item, idx) => (
                  <div key={idx} className="archive-achievement-item">
                    <span className="archive-achievement-icon">{item.icon}</span>
                    <div>
                      <div className="archive-achievement-label">{item.label}</div>
                      <div className="archive-achievement-value">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="archive-note-section">
                <div className="archive-handwritten-label">A note from the archive</div>
                <p className="archive-note-text">{achievements[activeChapter].academicNote}</p>
              </div>

              <div className="archive-detail-list">
                {achievements[activeChapter].details.map((detail, idx) => (
                  <div key={idx} className="archive-detail-item">
                    <span className="archive-detail-icon">✦</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              <div className="archive-tech-stack">
                {achievements[activeChapter].technologies.map((tech, idx) => (
                  <span key={idx} className="archive-tech-tag">{tech}</span>
                ))}
              </div>

              <div className="archive-annotation">
                <span className="archive-annotation-icon">✦</span>
                <span>{achievements[activeChapter].annotation}</span>
              </div>
            </div>

            {/* Decorative doodle */}
            <div className="archive-doodle-left">
              {getDoodleSVG(achievements[activeChapter].doodleTheme)}
            </div>
          </div>

          {/* Right page */}
          <div className="archive-page archive-page-right">
            <div className="archive-dots"></div>

            <div className="archive-page-content">
              <div className="archive-page-note">{achievements[activeChapter].pageNote}</div>

              {achievements[activeChapter].documentImage ? (
                <div className="archive-document-preview">
                  <div className="archive-document-wrapper">
                    <img
                      src={
                        Array.isArray(achievements[activeChapter].documentImage)
                          ? achievements[activeChapter].documentImage[0]
                          : achievements[activeChapter].documentImage
                      }
                      alt={achievements[activeChapter].documentAlt}
                      className="archive-document-image"
                      loading="lazy"
                      decoding="async"
                    />
                    {/* Privacy overlay */}
                    <div className="archive-privacy-overlay">
                      <div className="archive-privacy-blur"></div>
                      <div className="archive-privacy-notice">
                        <span className="archive-privacy-icon">🔒</span>
                        <span>Protected preview</span>
                      </div>
                    </div>
                  </div>

                 
                </div>
              ) : (
                <div className="archive-no-document">
                  <div className="archive-illustration-full">
                    {getDoodleSVG(achievements[activeChapter].doodleTheme)}
                  </div>
                  <p className="archive-no-document-text">
                    Leadership is documented in actions, not just certificates.
                  </p>
                </div>
              )}

              <div className="archive-links">
                <button
                  className="archive-link archive-link-live"
                  onClick={() => openModal(
                    achievements[activeChapter].documentImage,
                    achievements[activeChapter].documentAlt
                  )}
                  disabled={!achievements[activeChapter].documentImage}
                  aria-label={`View ${achievements[activeChapter].documentLabel || 'achievement'}`}
                >
                  <span className="archive-link-icon">📖</span> Explore Achievement
                </button>
              </div>

              <div className="archive-signature">
                <span className="archive-signed">Naina's Archive</span>
              </div>
            </div>

            {/* Decorative doodle */}
            <div className="archive-doodle-right">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <path d="M 10 40 Q 30 25 50 40" stroke="#B8860B" strokeWidth="1" fill="none" strokeDasharray="2,2" />
                <path d="M 15 45 Q 30 32 45 45" stroke="#B8860B" strokeWidth="1" fill="none" strokeDasharray="2,2" />
                <text x="25" y="52" fontSize="10" fill="#B8860B" opacity="0.3">✦</text>
              </svg>
            </div>
          </div>

          {/* Archive tabs */}
          <div className="archive-tabs">
            {achievements.map((_, idx) => (
              <button
                key={idx}
                className={`archive-tab ${idx === activeChapter ? 'archive-tab-active' : ''}`}
                onClick={() => handleChapterChange(idx)}
                aria-label={`Go to achievement ${idx + 1}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>

          {/* Progress trail */}
          <div className="archive-progress">
            <div className="archive-progress-track">
              <div
                className="archive-progress-fill"
                style={{ width: `${((activeChapter + 1) / achievements.length) * 100}%` }}
              ></div>
            </div>
            <span className="archive-progress-label">
              {activeChapter + 1} / {achievements.length}
            </span>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="archive-nav">
          <button
            className="archive-nav-btn archive-nav-prev"
            onClick={handlePrevious}
            disabled={activeChapter === 0}
            aria-label="Previous achievement"
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M 15 18 L 9 12 L 15 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            className="archive-nav-btn archive-nav-next"
            onClick={handleNext}
            disabled={activeChapter === achievements.length - 1}
            aria-label="Next achievement"
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M 9 18 L 15 12 L 9 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Document Modal */}
      {modalOpen && (
        <div
          className="archive-modal-overlay"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label="Document viewer"
        >
          <div
            className="archive-modal"
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            tabIndex="-1"
          >
            <div className="archive-modal-header">
              <h2 className="archive-modal-title">Document Viewer</h2>
              <button
                className="archive-modal-close"
                onClick={closeModal}
                aria-label="Close document viewer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M 6 6 L 18 18 M 18 6 L 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="archive-modal-body">
              <div className="archive-modal-images">
  {(Array.isArray(modalImage) ? modalImage : [modalImage]).map(
    (image, index) => (
      <img
        key={`${image}-${index}`}
        src={image}
        alt={
          Array.isArray(modalImage)
            ? `${modalAlt || 'Achievement document'} ${index + 1}`
            : modalAlt || 'Achievement document'
        }
        className="archive-modal-image"
        loading="lazy"
        decoding="async"
      />
    )
  )}
</div>
              <p className="archive-modal-privacy">
                <span className="archive-privacy-icon">🔒</span>
                This document contains personal information and is displayed for verification purposes only.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;