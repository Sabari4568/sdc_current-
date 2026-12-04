import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { scrollToId } from '../utils/scroll';
import './Hero.css';

// Particle canvas background
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let animId = null;
    let isVisible = true;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 768 ? 35 : 60;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '#2979ff' : '#00b4d8',
    }));

    const draw = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#2979ff';
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === null) {
          animId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    draw();

    return () => {
      observer.disconnect();
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" />;
}

// Floating code snippets
const codeSnippets = [
  { text: '{ }', x: '10%', y: '20%', delay: 0 },
  { text: '</>', x: '85%', y: '15%', delay: 0.5 },
  { text: '01', x: '5%', y: '70%', delay: 1 },
  { text: '( )', x: '90%', y: '65%', delay: 1.5 },
  { text: '#!', x: '75%', y: '85%', delay: 0.8 },
  { text: '[]', x: '20%', y: '85%', delay: 1.2 },
];

export default function Hero({ onOpenRegister }) {
  const scrollToNext = () => {
    scrollToId('why-sdc');
  };

  return (
    <section id="hero" className="hero">
      {/* Animated background */}
      <div className="hero__bg">
        <img src="/hero_bg.png" alt="" className="hero__bg-img" />
        <div className="hero__bg-overlay" />
      </div>

      <ParticleCanvas />

      {/* Floating code elements */}
      {codeSnippets.map((s, i) => (
        <motion.div
          key={i}
          className="hero__code-float"
          style={{ left: s.x, top: s.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay: s.delay + 1, duration: 0.6 }}
        >
          {s.text}
        </motion.div>
      ))}

      {/* Glow orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />

      {/* Content — modern wide 2-column split */}
      <div className="container hero__content">
        <div className="hero__left">
          {/* Badge */}
          <motion.div
            className="section-badge"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
          >
            <span className="glow-dot" style={{ width: 7, height: 7 }} />
            Karpagam College of Engineering
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
          >
            Software
            <br />
            <span className="gradient-text">Development Club</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            className="hero__typewriter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.45 }}
          >
            We&nbsp;
            <TypeAnimation
              sequence={[
                'Build Real Products.',
                2000,
                'Solve Real Problems.',
                2000,
                'Win Hackathons.',
                2000,
                'Ship Open Source.',
                2000,
                'Grow Together.',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="hero__typed"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            A community of passionate student developers, designers, and innovators at KCE.
            We learn by building, grow by collaborating, and thrive by sharing knowledge.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.45 }}
          >
            <button
              type="button"
              className="btn-primary hero__cta-btn"
              onClick={onOpenRegister}
            >
              Join SDC Now <ArrowRight size={16} />
            </button>
            <a
              href="#projects"
              className="btn-outline hero__cta-btn"
              onClick={e => { e.preventDefault(); scrollToId('projects'); }}
            >
              <GithubIcon size={16} /> Explore Projects
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            {[
              { value: '200+', label: 'Active Members' },
              { value: '30+', label: 'Projects Built' },
              { value: '15+', label: 'Hackathons Won' },
              { value: '50+', label: 'Workshops Held' },
            ].map((stat, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-value gradient-text">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Developer Showcase Card */}
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__showcase">
            <div className="hero__showcase-bar">
              <div className="hero__showcase-dots">
                <span className="hero__dot hero__dot--red" />
                <span className="hero__dot hero__dot--amber" />
                <span className="hero__dot hero__dot--green" />
              </div>
              <span className="hero__showcase-filename">sdc-kce.dev</span>
            </div>

            <div className="hero__showcase-body">
              <div className="hero__logo-wrap">
                <img src="/SDC-small.png" alt="SDC Logo" className="hero__logo" />
              </div>

              <pre className="hero__code-block">
                <code>
                  <span className="code-kw">const</span> <span className="code-var">sdc</span> = {'{\n'}
                  {'  '}campus: <span className="code-str">'Karpagam College of Engineering'</span>,{'\n'}
                  {'  '}mission: <span className="code-str">'Code · Collaborate · Ship'</span>,{'\n'}
                  {'  '}openFor2026: <span className="code-bool">true</span>{'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="hero__domains">
                {[
                  { label: 'Full-Stack', color: '#38bdf8' },
                  { label: 'AI / ML', color: '#a855f7' },
                  { label: 'Cloud & DevOps', color: '#10b981' },
                  { label: 'UI / UX', color: '#ec4899' },
                  { label: 'Cybersecurity', color: '#f59e0b' },
                  { label: 'Open Source', color: '#00d4f5' },
                ].map((d) => (
                  <span
                    key={d.label}
                    className="hero__domain-pill"
                    style={{ '--dc': d.color }}
                  >
                    {d.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        className="hero__scroll-cue"
        onClick={scrollToNext}
        aria-label="Scroll to Why SDC"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
}
