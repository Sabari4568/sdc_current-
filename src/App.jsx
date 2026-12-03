import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhySDC from './components/WhySDC';
import About from './components/About';
import Projects from './components/Projects';
import Events from './components/Events';
import Team from './components/Team';
import Register from './components/Register';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

// ─── Seeded particles (stable across renders) ──────────────────────────────────
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  px: `${(i * 37 + 11) % 100}%`,
  py: `${(i * 53 + 7) % 100}%`,
  pd: `${((i * 1.3 + 2) % 4 + 2).toFixed(1)}s`,
  ps: `${((i * 0.9 + 2) % 3 + 2).toFixed(1)}s`,
  type: i % 3,   // 0 = dot, 1 = diamond, 2 = cross
}));

// ─── Clean Professional Loader ───────────────────────────────────────────────
function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress counter to 100% over 2 seconds
    const totalDuration = 2000;
    const intervalTime = 20;
    const increment = 100 / (totalDuration / intervalTime);

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        setTimeout(onDone, 300); // fade out delay
      }
      setProgress(currentProgress);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      <div className="loader__radial-glow" />

      <div className="loader__content">
        {/* Modern Logo Container with slowly rotating concentric circles */}
        <div className="loader__logo-wrapper">
          <motion.div
            className="loader__logo-ring"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          />
          <motion.div
            className="loader__logo-ring loader__logo-ring--reverse"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
          />
          <img
            src="/SDC-small.png"
            alt="SDC Logo"
            className="loader__brand-logo"
          />
        </div>

        {/* Clean text + progress */}
        <div className="loader__meta">
          <h2 className="loader__brand-title">SOFTWARE DEVELOPMENT CLUB</h2>
          <p className="loader__brand-subtitle">Karpagam College of Engineering</p>
          
          <div className="loader__progress-container">
            <div className="loader__progress-track">
              <div
                className="loader__progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="loader__progress-percentage">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Scroll to top ─────────────────────────────────────────────────────────────
function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll to top"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhySDC />
        <About />
        <Projects />
        <Events />
        <Team />
        <Register />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            {/* Catch-all — redirect unknown routes back to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      )}
    </BrowserRouter>
  );
}
