import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  FaGithub,
  FaLinkedin,
  FaSun,
  FaMoon,
  FaDownload,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { SiVercel } from 'react-icons/si';
import './Navbar.css';

const Navbar = ({ hideOnHero = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    // { href: '#certifications', label: 'Certifications' },
    { href: '#projects', label: 'Projects' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#contact', label: 'Contact' },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Naina-Kesarwani',
      icon: FaGithub,
      iconClass: 'github-icon'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/naina-kesarwani/',
      icon: FaLinkedin,
      iconClass: 'linkedin-icon'
    },
    {
      name: 'Vercel',
      url: 'https://vercel.com/naina-kesarwanis-projects',
      icon: SiVercel,
      iconClass: 'vercel-icon'
    },
  ];

  // Scroll spy - detect active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll('section[id]');
      let current = 'home';
      let minDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Check if section is in viewport
        if (rect.top <= 200 && rect.bottom >= 0) {
          const distance = Math.abs(rect.top);
          if (distance < minDistance) {
            minDistance = distance;
            current = section.id;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set active section on load
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  };

  // Close mobile menu on link click
  const handleLinkClick = (href) => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMenuOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Hide navbar if hideOnHero is true
  if (hideOnHero) return null;

  // Mobile Menu Portal Component
  const MobileMenuPortal = () => {
    if (!isMenuOpen) return null;

    return createPortal(
      <>
        {/* Overlay */}
        <div
          className="nav-mobile-overlay nav-mobile-open"
          onClick={toggleMenu}
        />

        {/* Mobile Navigation Panel */}
        <div className="nav-mobile nav-mobile-open" id="navMobile">
          <nav className="nav-mobile-inner" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link-mobile ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                <span className="nav-label">{link.label}</span>
              </a>
            ))}

            <div className="mobile-social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="mobile-social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <social.icon size={22} className={social.iconClass} />
                  <span>{social.name}</span>
                </a>
              ))}
              <a
                href="/resume.pdf"
                className="mobile-resume-btn"
                download
              >
                <FaDownload size={14} />
                <span>RESUME</span>
              </a>
            </div>
          </nav>
        </div>
      </>,
      document.body
    );
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                <span className="nav-label">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <div className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="social-icon-wrapper"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <social.icon size={32} className={`social-icon-svg ${social.iconClass}`} />
                  <span className="social-icon-name">{social.name}</span>
                </a>
              ))}
            </div>

            <a
              href="/resume.pdf"
              className="resume-btn"
              download
              aria-label="Download Resume"
            >
              <FaDownload size={14} className="resume-icon" />
              <span>RESUME</span>
            </a>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <FaTimes size={24} className="menu-icon" />
              ) : (
                <FaBars size={24} className="menu-icon" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Render mobile menu via portal */}
      <MobileMenuPortal />
    </>
  );
};

export default Navbar;