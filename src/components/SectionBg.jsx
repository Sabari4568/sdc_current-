import { useEffect, useRef, useMemo } from 'react';
import './SectionBg.css';

/**
 * Reusable animated background for every section.
 * variant: 'dots' | 'grid' | 'grid-animated' | 'waves' | 'circuit'
 *        | 'particles' | 'code-rain' | 'hex' | 'binary' | 'blueprint'
 */
export default function SectionBg({ variant = 'dots', intensity = 'low' }) {
  const canvasRef   = useRef(null);
  const codeRainRef = useRef(null);

  /* ── particle network canvas ─────────────────────────────────────────── */
  useEffect(() => {
    if (variant !== 'particles') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = intensity === 'high' ? 60 : 35;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.35 + 0.05,
      color: Math.random() > 0.5 ? '#2979ff' : '#00b4d8',
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height)  p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle   = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle  = '#2979ff';
            ctx.globalAlpha  = (1 - dist / 120) * 0.12;
            ctx.lineWidth    = 0.6;
            ctx.stroke();
            ctx.globalAlpha  = 1;
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, [variant, intensity]);

  /* ── code-rain canvas (falling binary / hex characters) ─────────────── */
  useEffect(() => {
    if (variant !== 'code-rain') return;
    const canvas = codeRainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const chars = '01アイウエオabcdef{}[]()=>/*#@~;:'.split('');
    const fontSize = 13;
    let cols = 0;
    let drops = [];

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      cols  = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 26, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const alpha = 0.04 + Math.random() * 0.06;
        const isHead = Math.random() > 0.97;
        ctx.fillStyle = isHead
          ? `rgba(0, 212, 245, ${alpha * 3})`
          : `rgba(41, 121, 255, ${alpha})`;
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillText(char, i * fontSize, y * fontSize);
        drops[i] = y > canvas.height / fontSize + Math.random() * 10 ? 0 : y + 0.35;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, [variant]);

  /* ── floating code symbols (used by multiple CSS-only variants) ──────── */
  const codeSymbols = useMemo(() => [
    { text: '{ }',      delay: '0s',   dur: '7s',  left: '7%',  top: '14%' },
    { text: '</>',      delay: '1.2s', dur: '9s',  left: '80%', top: '9%'  },
    { text: '( )',      delay: '0.5s', dur: '8s',  left: '18%', top: '70%' },
    { text: '[ ]',      delay: '2s',   dur: '11s', left: '68%', top: '62%' },
    { text: '=>',       delay: '1.8s', dur: '6s',  left: '43%', top: '20%' },
    { text: '//',       delay: '0.3s', dur: '10s', left: '90%', top: '38%' },
    { text: '&&',       delay: '2.5s', dur: '8s',  left: '4%',  top: '48%' },
    { text: '01',       delay: '1s',   dur: '12s', left: '54%', top: '78%' },
    { text: 'fn()',     delay: '3s',   dur: '9s',  left: '28%', top: '32%' },
    { text: '0xff',     delay: '0.8s', dur: '7s',  left: '72%', top: '85%' },
    { text: '!=',       delay: '2.2s', dur: '8s',  left: '35%', top: '55%' },
    { text: '::',       delay: '1.5s', dur: '10s', left: '88%', top: '55%' },
    { text: 'npm',      delay: '3.5s', dur: '11s', left: '12%', top: '88%' },
    { text: 'git',      delay: '0.6s', dur: '9s',  left: '60%', top: '8%'  },
    { text: '////',     delay: '2.8s', dur: '13s', left: '50%', top: '42%' },
    { text: 'const',    delay: '4s',   dur: '10s', left: '22%', top: '5%'  },
  ], []);

  /* ── snippet strings for blueprint variant ───────────────────────────── */
  const codeLines = useMemo(() => [
    'const sdc = new Club();',
    'git commit -m "innovate"',
    'npm run build --prod',
    'function solve(input) {',
    '  return future.map(v => v);',
    '}',
    'import { dream } from "sdc";',
    '$ docker build -t sdc .',
    'SELECT * FROM projects;',
    'curl -X POST /api/ideas',
    '#!/usr/bin/env python3',
    'if (passion > 0) build();',
  ], []);

  return (
    <div className={`section-bg section-bg--${variant}`} aria-hidden="true">

      {/* ── particles canvas ── */}
      {variant === 'particles' && (
        <canvas ref={canvasRef} className="section-bg__canvas" />
      )}

      {/* ── code-rain canvas ── */}
      {variant === 'code-rain' && (
        <canvas ref={codeRainRef} className="section-bg__canvas" />
      )}

      {/* ── dot grid ── */}
      {variant === 'dots' && <div className="section-bg__dots" />}

      {/* ── static grid ── */}
      {variant === 'grid' && <div className="section-bg__grid" />}

      {/* ── animated grid + floating symbols ── */}
      {variant === 'grid-animated' && (
        <>
          <div className="section-bg__grid-animated" />
          {codeSymbols.slice(0, 10).map((s, i) => (
            <div
              key={i}
              className="section-bg__code-symbol"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}
            >
              {s.text}
            </div>
          ))}
        </>
      )}

      {/* ── blueprint: denser animated grid + code snippet lines ── */}
      {variant === 'blueprint' && (
        <>
          <div className="section-bg__blueprint-grid" />
          <div className="section-bg__blueprint-grid section-bg__blueprint-grid--fine" />
          {codeSymbols.map((s, i) => (
            <div
              key={i}
              className="section-bg__code-symbol"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}
            >
              {s.text}
            </div>
          ))}
          <div className="section-bg__code-lines">
            {codeLines.map((line, i) => (
              <div
                key={i}
                className="section-bg__code-line"
                style={{ '--cli': i, '--clc': codeLines.length }}
              >
                {line}
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── hex grid ── */}
      {variant === 'hex' && (
        <>
          <div className="section-bg__hex-grid" />
          {codeSymbols.slice(0, 8).map((s, i) => (
            <div
              key={i}
              className="section-bg__code-symbol section-bg__code-symbol--dim"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}
            >
              {s.text}
            </div>
          ))}
        </>
      )}

      {/* ── circuit SVG ── */}
      {variant === 'circuit' && (
        <>
          <svg className="section-bg__circuit" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
            {[80, 160, 240, 320, 400, 480, 540].map((y, i) => (
              <g key={`h${i}`} className="circuit-line" style={{ animationDelay: `${i * 0.3}s` }}>
                <line x1="0" y1={y} x2="1200" y2={y}
                  stroke="#2979ff" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="8 24" />
              </g>
            ))}
            {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100].map((x, i) => (
              <line key={`v${i}`} x1={x} y1="0" x2={x} y2="600"
                stroke="#00b4d8" strokeWidth="0.5" strokeOpacity="0.07" strokeDasharray="6 18" />
            ))}
            {/* L-shaped traces */}
            {[[200,80,400,80,400,240],[600,160,600,320,900,320],[100,400,300,400,300,540]].map(([x1,y1,mx,my,x2,y2], i) => (
              <polyline key={`t${i}`} points={`${x1},${y1} ${mx},${my} ${x2},${y2}`}
                stroke="#2979ff" strokeWidth="0.8" strokeOpacity="0.12"
                fill="none" strokeDasharray="4 12" />
            ))}
            {[[120,80],[240,160],[480,320],[720,80],[960,240],[1080,400],[300,480],[600,160],[850,320]].map(([cx, cy], i) => (
              <circle key={`n${i}`} cx={cx} cy={cy} r="3"
                fill="#2979ff" fillOpacity="0.25" className="circuit-node"
                style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
          </svg>
          {/* extra dim symbols over circuit */}
          {codeSymbols.slice(0, 6).map((s, i) => (
            <div
              key={i}
              className="section-bg__code-symbol section-bg__code-symbol--dim"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}
            >
              {s.text}
            </div>
          ))}
        </>
      )}

      {/* ── waves SVG ── */}
      {variant === 'waves' && (
        <svg className="section-bg__waves" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,160 C360,260 720,60 1440,160 L1440,320 L0,320 Z" fill="url(#wg1)" fillOpacity="0.04" />
          <path d="M0,200 C480,100 960,300 1440,200 L1440,320 L0,320 Z" fill="url(#wg2)" fillOpacity="0.03" />
          <defs>
            <linearGradient id="wg1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#2979ff" />
              <stop offset="100%" stopColor="#00b4d8" />
            </linearGradient>
            <linearGradient id="wg2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#00b4d8" />
              <stop offset="100%" stopColor="#2979ff" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* ── floating orbs — present on all variants ── */}
      <div className="section-bg__orb section-bg__orb--a" />
      <div className="section-bg__orb section-bg__orb--b" />
    </div>
  );
}
