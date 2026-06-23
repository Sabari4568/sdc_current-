import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

// ─── Premium Loader ───────────────────────────────────────────────────────────
function Loader({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [tagline, setTagline] = useState('');
  const fullTagline = 'SOFTWARE DEVELOPMENT CLUB';
  const intervalRef = useRef(null);

  useEffect(() => {
    // Phase 0 → 1 after 300ms (ring appears)
    const t1 = setTimeout(() => setPhase(1), 300);
    // Phase 1 → 2 after 900ms (start typewriter)
    const t2 = setTimeout(() => setPhase(2), 900);
    // Phase 2: typewriter tagline
    let idx = 0;
    const t3 = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        idx++;
        setTagline(fullTagline.slice(0, idx));
        if (idx >= fullTagline.length) {
          clearInterval(intervalRef.current);
          setPhase(3);
        }
      }, 45);
    }, 900);
    // Phase 3 → 4 (progress bar + complete) after ~2.1s
    const t4 = setTimeout(() => {
      setPhase(4);
    }, 2100);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Particle field */}
      <div className="loader__particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="loader__particle" style={{
            '--px': `${Math.random() * 100}%`,
            '--py': `${Math.random() * 100}%`,
            '--pd': `${(Math.random() * 4 + 2).toFixed(1)}s`,
            '--ps': `${(Math.random() * 3 + 2).toFixed(1)}s`,
          }} />
        ))}
      </div>

      <div className="loader__inner">
        {/* Logo + ring */}
        <motion.div
          className="loader__logo-wrap"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Outer glow halo */}
          <div className="loader__halo" />

          {/* Spinning SVG ring */}
          <svg className="loader__ring-svg" viewBox="0 0 140 140" fill="none">
            <circle cx="70" cy="70" r="62" stroke="rgba(94,163,255,0.08)" strokeWidth="2" />
            <circle
              cx="70" cy="70" r="62"
              stroke="url(#ringGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="80 310"
              className="loader__ring-arc"
            />
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1565d8" />
                <stop offset="1" stopColor="#00d4f5" />
              </linearGradient>
            </defs>
          </svg>

          {/* Counter-rotating inner ring */}
          <svg className="loader__ring-svg loader__ring-svg--inner" viewBox="0 0 140 140" fill="none">
            <circle
              cx="70" cy="70" r="52"
              stroke="url(#ringGrad2)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="30 296"
              className="loader__ring-arc-inner"
              opacity="0.5"
            />
            <defs>
              <linearGradient id="ringGrad2" x1="140" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00b4d8" />
                <stop offset="1" stopColor="#2979ff" />
              </linearGradient>
            </defs>
          </svg>

          {/* SDC Logo */}
          <img src="/SDC.png" alt="SDC" className="loader__logo" />
        </motion.div>

        {/* SDC brand name */}
        <motion.div
          className="loader__brand"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 12 }}
          transition={{ duration: 0.4 }}
        >
          <span className="loader__brand-name">SDC</span>
        </motion.div>

        {/* Typewriter tagline */}
        <motion.p
          className="loader__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {tagline}
          <span className="loader__cursor">|</span>
        </motion.p>

        {/* Progress bar */}
        <motion.div
          className="loader__bar-wrap"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 8 }}
          transition={{ duration: 0.3 }}
        >
          <div className="loader__bar">
            <motion.div
              className="loader__bar-fill"
              initial={{ width: 0 }}
              animate={{ width: phase >= 4 ? '100%' : '0%' }}
              transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
              onAnimationComplete={() => {
                if (phase >= 4) setTimeout(onDone, 200);
              }}
            />
          </div>
          <motion.span
            className="loader__bar-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 4 ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            Initializing...
          </motion.span>
        </motion.div>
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
          </Routes>
        </motion.div>
      )}
    </BrowserRouter>
  );
}
