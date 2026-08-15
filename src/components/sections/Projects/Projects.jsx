import React from 'react';
import './Projects.css';

// Import project screenshots
// Replace these with your actual screenshot imports when available
import riveyraWebsite from '/riveyraWebsite.png';
import riveyraDashboard from '/adminDashboard.png';
import kanbanApp from '/kanbanApp.png';
import zivoraApp from '/zivoraApp.png';

// Fallback sketch image if screenshots are not available
const sketchPlaceholder = '/sketch.png';

const Projects = () => {
  const projects = [
    {
      id: 1,
      number: '01',
      category: 'CLIENT PROJECT · MERN',
      title: 'Riveyra Business Website',
      description:
        'A responsive production-ready company website developed during my MERN internship.',
      image: riveyraWebsite || sketchPlaceholder,
      imageAlt:
        'Preview of the Riveyra Business Website interface showing services and blog sections',
      technologies: ['React', 'Vite', 'JavaScript', 'REST API'],
      features: [
        'Responsive business pages',
        'Dynamic services and blogs',
        'Career and inquiry forms'
      ],
      

      githubUrl: 'https://github.com/Naina-Kesarwani/internship/commit/11ed8e64a4ba6bf217f6f2c5c42ed381e39dfe57',
      liveUrl: 'https://riveyra-mernproject.vercel.app/',

      doodleType: 'website'
    },
    {
      id: 2,
      number: '02',
      category: 'ADMIN SYSTEM · FULL-STACK',
      title: 'Riveyra Admin Dashboard',
      description:
        'A secure dashboard for managing website content, blogs, services and business inquiries.',
      image: riveyraDashboard || sketchPlaceholder,
      imageAlt:
        'Preview of the Riveyra Admin Dashboard showing content management interface',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT'],
      features: [
        'Secure administrator login',
        'Complete CRUD operations',
        'Blog and inquiry management'
      ],
      

      githubUrl: 'https://github.com/Naina-Kesarwani/internship/commit/fad21a7a7eb51862b558b11c2473724d70473ae4',
      liveUrl: 'https://admin-dashboard-213ahyng8-naina-kesarwanis-projects.vercel.app/login',

      doodleType: 'dashboard'
    },
    {
      id: 3,
      number: '03',
      category: 'INTERNSHIP · PRODUCTIVITY',
      title: 'Kanban Task Manager',
      description:
        'An Angular productivity board with draggable tasks, customizable columns and persistent storage.',
      image: kanbanApp || sketchPlaceholder,
      imageAlt:
        'Preview of the Kanban Task Manager showing workflow columns with task cards',
      technologies: ['Angular 17', 'TypeScript', 'CSS', 'LocalStorage'],
      features: [
        'Custom workflow columns',
        'Drag-and-drop tasks',
        'Priorities and local persistence'
      ],
     

      githubUrl: 'https://github.com/Naina-Kesarwani/Kanban-Task-Manager',
      liveUrl: 'https://kanban-task-manager-p314-n21jnk0xr-naina-kesarwanis-projects.vercel.app/login',

      doodleType: 'kanban'
    },
    {
      id: 4,
      number: '04',
      category: 'MOBILE · E-COMMERCE',
      title: 'Zivora Shopping App',
      description:
        'A React Native shopping application with product customization and persistent cart management.',
      image: zivoraApp || sketchPlaceholder,
      imageAlt:
        'Preview of the Zivora Shopping App showing product catalogue with selection options',
      technologies: [
        'React Native',
        'Firebase',
        'JavaScript',
        'AsyncStorage'
      ],
      features: [
        'Product catalogue',
        'Size and colour selection',
        'Wishlist and persistent cart'
      ],
      

      githubUrl:
        'https://github.com/Naina-Kesarwani/zivora-react-native',
      liveUrl:
        'https://github.com/Naina-Kesarwani/zivora-react-native/releases/tag/v1.0.0',

      doodleType: 'mobile'
    }
  ];

  const getDoodleSVG = (type) => {
    switch (type) {
      case 'website':
        return (
          <svg className="project-card-doodle" viewBox="0 0 60 40" aria-hidden="true">
            <path d="M 8 28 L 18 20 L 15 30 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 18 20 L 25 12" stroke="#B8860B" strokeWidth="1.5" strokeDasharray="2,3" />
            <circle cx="45" cy="10" r="7" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <ellipse cx="45" cy="10" rx="4" ry="7" stroke="#B8860B" strokeWidth="1" fill="none" />
            <text x="50" y="28" fontSize="7" fill="#B8860B" opacity="0.4">✦</text>
          </svg>
        );
      case 'dashboard':
        return (
          <svg className="project-card-doodle" viewBox="0 0 60 40" aria-hidden="true">
            <rect x="6" y="20" width="10" height="8" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 8 20 L 8 16 Q 11 12 14 16 L 14 20" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <ellipse cx="48" cy="12" rx="8" ry="4" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 40 12 L 40 22 Q 48 25 56 22 L 56 12" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <circle cx="18" cy="32" r="2.5" stroke="#B8860B" strokeWidth="1" fill="none" />
            <circle cx="28" cy="32" r="2.5" stroke="#B8860B" strokeWidth="1" fill="none" />
          </svg>
        );
      case 'kanban':
        return (
          <svg className="project-card-doodle" viewBox="0 0 60 40" aria-hidden="true">
            <path d="M 8 22 L 13 28 L 20 16" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="38" y="12" width="14" height="14" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="42" y1="16" x2="48" y2="16" stroke="#B8860B" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="42" y1="19" x2="46" y2="19" stroke="#B8860B" strokeWidth="1" strokeDasharray="2,2" />
            <circle cx="10" cy="34" r="4" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <line x1="10" y1="34" x2="10" y2="31" stroke="#B8860B" strokeWidth="1.5" />
          </svg>
        );
      case 'mobile':
        return (
          <svg className="project-card-doodle" viewBox="0 0 60 40" aria-hidden="true">
            <path d="M 10 12 Q 10 6 16 6 Q 22 6 22 12 Q 22 6 28 6 Q 34 6 34 12 Q 34 22 22 28 Q 10 22 10 12 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 42 18 L 44 12 L 54 12 L 56 18 L 53 30 L 45 30 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 45 15 L 45 12 Q 49 9 51 12 L 51 15" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 34 22 Q 38 18 42 22" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeDasharray="2,2" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-intro">
          <span className="projects-eyebrow">SELECTED WORK</span>
          <h2 className="projects-heading">Ideas I turned into working products.</h2>
          <p className="projects-description">
            Four projects that reflect my journey through frontend, full-stack and mobile development.
          </p>
          <div className="projects-handwritten-accent">
            <span className="projects-handwritten-text">
              Designed, developed and debugged with care ✦
            </span>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              {/* Card Border Decoration */}
              <div className="project-card-border"></div>

              {/* Doodle Decorations */}
              <div className="project-card-doodles">
                {getDoodleSVG(project.doodleType)}
              </div>

              {/* Tape Decoration */}
              <div className="project-card-tape"></div>

              {/* Image Section */}
              <div className="project-card-image-wrapper">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-card-image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-card-image-overlay"></div>
              </div>

              {/* Content Section */}
              <div className="project-card-content">
                <div className="project-card-header">
                  <span className="project-card-number">{project.number}</span>
                  <span className="project-card-category">{project.category}</span>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-description">{project.description}</p>

                <div className="project-card-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="project-card-tech-tag">{tech}</span>
                  ))}
                </div>

                <ul className="project-card-features">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="project-card-feature">
                      <span className="project-card-feature-icon">✦</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="project-card-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-action project-card-action-github"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <span className="project-card-action-icon" aria-hidden="true">
                      ◉
                    </span>

                    GitHub
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-action project-card-action-live"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <span className="project-card-action-icon" aria-hidden="true">
                      ↗
                    </span>

                    {project.doodleType === 'mobile'
                      ? 'Download App'
                      : 'Live Demo'}
                  </a>
                </div>

                {/* <div className="project-card-annotation">
                  <span className="project-card-annotation-icon">✦</span>
                  <span>{project.annotation}</span>
                </div> */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;