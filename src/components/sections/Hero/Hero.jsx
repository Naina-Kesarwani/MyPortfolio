import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';
import sketchImage from '/sketch.png';
import RoadTripWidget from './RoadTripWidget';
import RightWidget from './RightWidget';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Hero = ({ onNavbarVisible }) => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const bgTextRef = useRef(null);
  const heroPanelRef = useRef(null);
  const navbarRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const bgText = bgTextRef.current;
    const heroPanel = heroPanelRef.current;
    const navbar = navbarRef.current;

    // Simple normal scrolling on phones
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    if (isMobile) {
      gsap.set(card, { clearProps: 'all' });
      gsap.set(bgText, { clearProps: 'all' });
      gsap.set(heroPanel, { clearProps: 'all' });
      gsap.set(navbar, { clearProps: 'all' });

      onNavbarVisible?.(true);

      return () => {
        onNavbarVisible?.(false);
      };
    }



    // Set initial states
    gsap.set(card, { scale: 0.6, opacity: 1 });
    gsap.set(heroPanel, { y: '100%', opacity: 0 });
    gsap.set(navbar, { y: -20, opacity: 0 });
    gsap.set(bgText, { opacity: 0.04 });

    // Main timeline for scroll-scrubbed transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=250%',
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Notify parent about navbar visibility
          const progress = self.progress;
          if (progress > 0.7) {
            onNavbarVisible(true);
          } else {
            onNavbarVisible(false);
          }
        }
      },
      defaults: { ease: 'power1.inOut' }
    });

    // 1. Card zooms from 0.6 to 0.95 (almost full screen)
    tl.to(card, {
      scale: 0.95,
      duration: 1,
      ease: 'power2.inOut'
    }, 0)
      // 2. Background text fades out as card zooms
      .to(bgText, {
        opacity: 0,
        duration: 0.8
      }, 0.2)
      // 3. Card fades out slightly as hero panel rises
      .to(card, {
        opacity: 0.3,
        duration: 0.5
      }, 0.7)
      // 4. Hero panel slides up from bottom
      .to(heroPanel, {
        y: '0%',
        opacity: 1,
        duration: 0.8
      }, 0.7)
      // 5. Navbar fades in with hero panel
      .to(navbar, {
        y: 0,
        opacity: 1,
        duration: 0.4
      }, 0.75);

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [onNavbarVisible]);

  return (
    <section id="home" className="hero-section" ref={sectionRef}>
      {/* ===== INTRO CARD SCENE ===== */}
      <div className="intro-scene">
        {/* Faint background text */}
        <div className="bg-name" ref={bgTextRef}>NAINA</div>

        {/* Profile Card */}
        <div className="profile-card" ref={cardRef}>


          <div className="card-content">
            {/* Sketch Image */}
            <div className="card-image">
              <img src={sketchImage} alt="Sketch of Naina Kesarwani" />
            </div>

            {/* Card Text */}
            <div className="card-text">
              <span className="card-hello">HELLO</span>
              <h1 className="card-name">I'M NAINA KESARWANI</h1>
              <p className="card-title">Web Developer • App Developer</p>
              <p className="card-desc">
                Creating polished web experiences and practical mobile applications.
              </p>
            </div>
          </div>

          {/* Scroll Hint */}
          <div className="scroll-hint">
            <span>Scroll down ↓</span>
          </div>
        </div>
      </div>

      {/* ===== HERO PANEL (rises from bottom) ===== */}
      <div className="hero-panel" ref={heroPanelRef}>
        {/* Navbar container */}
        <div className="hero-navbar-container" ref={navbarRef}>
          {/* Navbar will be rendered here via React Portal or prop */}
        </div>

        <div className="hero-panel-heading">
          <p>WELCOME TO MY WORLD</p>
          <h1>
            DESIGNING <span>DIGITAL</span> EXPERIENCES
          </h1>
        </div>



        {/* Main Hero Content - directly inside panel */}
        <div className="hero-main">
          {/* LEFT: Road Trip Widget */}
          <div className="hero-left">
            <RoadTripWidget />
          </div>

          {/* CENTER: Text + Image */}
          <div className="hero-center">


            <div className="hero-image">
              <img src={sketchImage} alt="Naina Kesarwani Sketch" />
            </div>
          </div>

          {/* RIGHT: Widget */}
          <div className="hero-right">
            <RightWidget />
          </div>
        </div>

        {/* Minimal Doodle Accents - only 2 stars */}
        <div className="doodle-accents">
          <span className="doodle-star star-1">✦</span>
          <span className="doodle-star star-2">✦</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;