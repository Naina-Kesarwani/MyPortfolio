import { useState } from 'react';
import Loader from './components/common/Loader';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import Experience from "./components/sections/Experience/Experience";
import Skills from "./components/sections/Skills/Skills";
import Projects from './components/sections/Projects/Projects';

import Achievements from './components/sections/Achievements/Achievements';
import Contact from "./components/sections/Contact/Contact";

import './App.css';

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(false);

  return (
    <>
      {!loadingComplete && <Loader onLoadingComplete={() => setLoadingComplete(true)} />}

      {loadingComplete && (
        <>
          {/* Navbar - rendered outside Hero but controlled by Hero */}
          <div
            className={`app-navbar ${isNavbarVisible ? 'navbar-visible' : 'navbar-hidden'}`}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 1000,
              transform: isNavbarVisible ? 'translateY(0)' : 'translateY(-100%)',
              opacity: isNavbarVisible ? 1 : 0,
              transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease'
            }}
          >
            <Navbar />
          </div>

          {/* Hero Section */}
          <Hero onNavbarVisible={setIsNavbarVisible} />

          <About />
          <Experience />
          <Skills />
          <Projects />
          <Achievements/>
          <Contact/>
        </>
      )}
    </>
  );
}

export default App;