// Experience.jsx
import React, { useEffect, useRef, useState } from 'react';
import './Experience.css';
import riveyraWebsite from '/riveyraWebsite.png';
import adminDashboard from '/adminDashboard.png';
import zivoraApp from '/zivoraApp.png';
import kanbanBoard from '/kanbanApp.png'; // Add your Kanban board screenshot here

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  const riveyraProjects = [
    {
      id: 1,
      title: 'Riveyra Website',
      image: riveyraWebsite,
      rotation: '-3deg',
      translateY: '0px',
      tags: ['React', 'Node.js', 'MongoDB'],
    },
    {
      id: 2,
      title: 'Admin Dashboard',
      image: adminDashboard,
      rotation: '2deg',
      translateY: '-20px',
      tags: ['React', 'Express.js', 'REST API'],
    },
    {
      id: 3,
      title: 'Zivora App',
      image: zivoraApp,
      rotation: '-1.5deg',
      translateY: '-10px',
      tags: ['React Native', 'Node.js', 'MongoDB'],
    },
  ];

  const riveyraTags = ['React', 'Node.js', 'MongoDB', 'Express.js', 'React Native', 'REST APIs'];
  const infosysTags = ['Angular 17', 'TypeScript', 'HTML', 'CSS', 'LocalStorage'];

  return (
    <section 
      id="experience" 
      className={`experience-section ${isVisible ? 'is-visible' : ''}`}
      ref={sectionRef}
    >
      <div className="experience-container">
        {/* Header */}
        <div className="experience-header">
          <p className="experience-label">INTERNSHIP EXPERIENCE</p>
          <h2 className="experience-title">
            Built, learned <span className="ampersand">&amp;</span> shipped.
          </h2>
        </div>

        {/* Journey Line */}
        <div className="journey-line"></div>

        {/* Experience 1 - Infosys (First) */}
        <div className="experience-chapter experience-chapter-1">
          <div className="chapter-marker">
            <span className="marker-number">01</span>
            <div className="marker-dot"></div>
          </div>

          <div className="experience-grid">
            {/* Left - Description */}
            <div className="experience-left">
              <div className="experience-card">
                <div className="experience-company">
                  <h3>Angular Web Development Intern</h3>
                  <p className="company-name">Infosys Springboard</p>
                  <p className="company-dates">Jun 2025</p>
                </div>
                <div className="experience-description">
                  <p>
                    Built a responsive Kanban board with drag-and-drop, task creation/editing/deletion, 
                    priority management, and LocalStorage persistence.
                  </p>
                </div>
                <div className="experience-tags">
                  {infosysTags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="experience-doodle-icon">◈</div>
              </div>
            </div>

            {/* Right - Infosys Polaroid Card with Image */}
            <div className="experience-right">
              <div className="polaroid-grid">
                <div 
                  className="polaroid-card infosys-polaroid"
                  style={{
                    transform: 'rotate(1.5deg) translateY(0px)',
                  }}
                >
                  <div className="polaroid-image-wrapper">
                    <img src={kanbanBoard} alt="Kanban Task Manager" />
                    <div className="polaroid-tape"></div>
                  </div>
                  <div className="polaroid-caption">
                    <p>Kanban Task Manager</p>
                  </div>
                  <div className="polaroid-tags">
                    {infosysTags.slice(0, 3).map((tag) => (
                      <span key={tag} className="polaroid-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Doodle decorations around the card */}
                  <div className="infosys-doodle infosys-doodle-1">✧</div>
                  <div className="infosys-doodle infosys-doodle-2">⌘</div>
                  <div className="infosys-doodle infosys-doodle-3">◈</div>
                  <div className="infosys-doodle infosys-doodle-4">🏆</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Journey Connector Between Experiences */}
        <div className="journey-connector">
          <svg viewBox="0 0 100 60" preserveAspectRatio="none">
            <path d="M 50 0 Q 50 30, 50 60" />
            <circle cx="50" cy="30" r="4" />
            <circle cx="50" cy="60" r="6" fill="#b8860b" />
          </svg>
          <span className="connector-label">⟡ journey continues</span>
        </div>

        {/* Experience 2 - Riveyra (Second) */}
        <div className="experience-chapter experience-chapter-2">
          <div className="chapter-marker">
            <span className="marker-number">02</span>
            <div className="marker-dot"></div>
          </div>

          <div className="experience-grid">
            {/* Left - Description */}
            <div className="experience-left">
              <div className="experience-card">
                <div className="experience-company">
                  <h3>MERN Stack &amp; App Development Trainee</h3>
                  <p className="company-name">Riveyra Infotech Pvt. Ltd.</p>
                  <p className="company-dates">02 Jun 2026 – 03 Aug 2026</p>
                </div>
                <div className="experience-description">
                  <p>
                    Worked on MERN and React Native web/mobile projects, REST APIs, 
                    database integration, and testing.
                  </p>
                </div>
                <div className="experience-tags">
                  {riveyraTags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="experience-doodle-icon">✦</div>
              </div>
            </div>

            {/* Right - Polaroid Cards */}
            <div className="experience-right">
              <div className="polaroid-grid">
                {riveyraProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className="polaroid-card"
                    style={{
                      transform: `rotate(${project.rotation}) translateY(${project.translateY})`,
                      '--delay': `${0.6 + index * 0.15}s`
                    }}
                  >
                    <div className="polaroid-image-wrapper">
                      <img src={project.image} alt={project.title} />
                      <div className="polaroid-tape"></div>
                    </div>
                    <div className="polaroid-caption">
                      <p>{project.title}</p>
                    </div>
                    <div className="polaroid-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="polaroid-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.id < riveyraProjects.length && (
                      <div className={`polaroid-connector connector-${project.id}`}>
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                          <path d="M 0 20 Q 25 5, 50 20 T 100 20" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative doodles */}
        <div className="doodle-decoration doodle-1">✧</div>
        <div className="doodle-decoration doodle-2">◈</div>
        <div className="doodle-decoration doodle-3">✎</div>
        <div className="doodle-decoration doodle-4">⌘</div>
      </div>
    </section>
  );
};

export default Experience;