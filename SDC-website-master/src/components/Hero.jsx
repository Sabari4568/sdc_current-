import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import './Hero.css';

// Particle canvas background
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '#2979ff' : '#00b4d8',
    }));

    const draw = () => {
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
    draw();

    return () => {
      cancelAnimationFrame(animId);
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

export default function Hero() {
  const scrollToNext = () => {
    document.getElementById('why-sdc')?.scrollIntoView({ behavior: 'smooth' });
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

      {/* Content */}
      <div className="container hero__content">
        {/* Logo */}
        <motion.div
          className="hero__logo-wrap"
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <img src="/SDC.png" alt="SDC Logo" className="hero__logo" />
        </motion.div>

        {/* Badge */}
        <motion.div
          className="section-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <span className="glow-dot" style={{ width: 7, height: 7 }} />
          Karpagam College of Engineering
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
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
          transition={{ delay: 0.8, duration: 0.5 }}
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          A community of passionate student developers, designers, and innovators at KCE.
          We learn by building, grow by collaborating, and thrive by sharing knowledge.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <a
            href="#register"
            className="btn-primary hero__cta-btn"
            onClick={e => { e.preventDefault(); document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Join SDC Now <ArrowRight size={16} />
          </a>
          <a
            href="#projects"
            className="btn-outline hero__cta-btn"
            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            <GithubIcon size={16} /> Explore Projects
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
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

      {/* Scroll cue */}
      <motion.button
        className="hero__scroll-cue"
        onClick={scrollToNext}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
}
