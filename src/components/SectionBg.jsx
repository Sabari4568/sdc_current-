import { useEffect, useRef, useMemo } from 'react';
import './SectionBg.css';

/**
 * Per-section animated background.
 * Position: absolute inside its parent section — always behind section content.
 *
 * Every variant renders:
 *   • A CSS-based pattern (grid / dots / circuit / hex / blueprint)
 *   • A shared canvas with soft floating glow-dot particles (behind content)
 *
 * The canvas is `position: absolute, z-index: 0` inside the section.
 * Section content sits at `z-index: 1` — always above particles.
 */
export default function SectionBg({ variant = 'dots' }) {
  const canvasRef = useRef(null);

  /* ── Shared glow-dot canvas (runs on every variant) ──────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;   // the section element
    if (!parent) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animId;
    let W = 0, H = 0;
    let t = 0;

    const BLUE = { r: 41,  g: 121, b: 255 };
    const CYAN = { r: 0,   g: 212, b: 245 };
    const rgba = ({ r, g, b }, a) =>
      `rgba(${r},${g},${b},${Math.min(a, 1).toFixed(3)})`;

    let particles = [];

    const makeParticle = () => {
      const depth = Math.random();
      return {
        // anchor within this section
        bx: Math.random() * W,
        by: Math.random() * H,
        // multi-sine wander amplitudes
        ax1: 25 + Math.random() * 55,
        ay1: 20 + Math.random() * 45,
        ax2: 10 + Math.random() * 25,
        ay2: 12 + Math.random() * 28,
        // irrational frequency ratios → never repeats
        fx1: 0.00016 + Math.random() * 0.00022,
        fy1: 0.00020 + Math.random() * 0.00018,
        fx2: 0.00039 + Math.random() * 0.00013,
        fy2: 0.00034 + Math.random() * 0.00015,
        // phase offsets
        px1: Math.random() * Math.PI * 2,
        py1: Math.random() * Math.PI * 2,
        px2: Math.random() * Math.PI * 2,
        py2: Math.random() * Math.PI * 2,
        depth,
        color: Math.random() > 0.42 ? BLUE : CYAN,
        baseR:     0.7 + depth * 1.8,
        baseAlpha: 0.07 + depth * 0.13,   // max ~0.20 — visible but not distracting
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.003 + Math.random() * 0.005,
        x: 0, y: 0,
      };
    };

    const init = () => {
      W = canvas.width  = parent.offsetWidth;
      H = canvas.height = parent.offsetHeight;
      // Fewer particles per section vs a full-page canvas
      const count = Math.min(35, Math.max(10, Math.floor(W * H / 22000)));
      particles = Array.from({ length: count }, makeParticle);
    };

    const update = (p) => {
      p.x = p.bx
        + p.ax1 * Math.sin(t * p.fx1 + p.px1)
        + p.ax2 * Math.sin(t * p.fx2 + p.px2);
      p.y = p.by
        + p.ay1 * Math.sin(t * p.fy1 + p.py1)
        + p.ay2 * Math.sin(t * p.fy2 + p.py2);
      p.pulsePhase += p.pulseSpeed;
    };

    const draw = () => {
      t++;
      ctx.clearRect(0, 0, W, H);

      particles.forEach(update);

      // Glow halos
      particles.forEach(p => {
        const pulse = 0.5 + 0.5 * Math.sin(p.pulsePhase);
        const r     = p.baseR * (0.8 + 0.6 * pulse);
        const a     = p.baseAlpha * (0.55 + 0.55 * pulse);
        const glowR = r * 11;

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        g.addColorStop(0,   rgba(p.color, a * 0.65));
        g.addColorStop(0.4, rgba(p.color, a * 0.14));
        g.addColorStop(1,   rgba(p.color, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      });

      // Core dots
      particles.forEach(p => {
        const pulse = 0.5 + 0.5 * Math.sin(p.pulsePhase);
        const r     = p.baseR * (0.7 + 0.4 * pulse);
        const a     = p.baseAlpha * (0.8 + 0.3 * pulse);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.color, a);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    init();
    // Resize when section height changes (e.g. accordion open, content loaded)
    const ro = new ResizeObserver(init);
    ro.observe(parent);
    requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [variant]);

  /* ── Code symbols for blueprint / grid-animated variants ─────────────────── */
  const codeSymbols = useMemo(() => [
    { text: '{ }',   delay: '0s',   dur: '7s',  left: '7%',  top: '14%' },
    { text: '</>',   delay: '1.2s', dur: '9s',  left: '80%', top: '9%'  },
    { text: '( )',   delay: '0.5s', dur: '8s',  left: '18%', top: '70%' },
    { text: '[ ]',   delay: '2s',   dur: '11s', left: '68%', top: '62%' },
    { text: '=>',    delay: '1.8s', dur: '6s',  left: '43%', top: '20%' },
    { text: '//',    delay: '0.3s', dur: '10s', left: '90%', top: '38%' },
    { text: '&&',    delay: '2.5s', dur: '8s',  left: '4%',  top: '48%' },
    { text: '0x1',   delay: '1s',   dur: '12s', left: '54%', top: '78%' },
    { text: 'fn()',  delay: '3s',   dur: '9s',  left: '28%', top: '32%' },
    { text: 'async', delay: '0.8s', dur: '11s', left: '72%', top: '85%' },
  ], []);

  const codeLines = useMemo(() => [
    'const sdc = new Club();',
    'git commit -m "build"',
    'npm run dev --prod',
    'import { dream } from "sdc"',
    'if (passion > 0) build();',
  ], []);

  return (
    <div className={`section-bg section-bg--${variant}`} aria-hidden="true">

      {/* ── Shared glow-dot particle canvas (all variants) ── */}
      <canvas ref={canvasRef} className="section-bg__canvas" />

      {/* ── CSS pattern layers per variant ── */}

      {variant === 'dots' && <div className="section-bg__dots" />}

      {variant === 'grid' && <div className="section-bg__grid" />}

      {variant === 'grid-animated' && (
        <>
          <div className="section-bg__grid-animated" />
          {codeSymbols.slice(0, 6).map((s, i) => (
            <div key={i} className="section-bg__code-symbol"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}>
              {s.text}
            </div>
          ))}
        </>
      )}

      {variant === 'blueprint' && (
        <>
          <div className="section-bg__blueprint-grid" />
          <div className="section-bg__blueprint-grid section-bg__blueprint-grid--fine" />
          {codeSymbols.map((s, i) => (
            <div key={i} className="section-bg__code-symbol"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}>
              {s.text}
            </div>
          ))}
          <div className="section-bg__code-lines">
            {codeLines.map((line, i) => (
              <div key={i} className="section-bg__code-line" style={{ '--cli': i }}>
                {line}
              </div>
            ))}
          </div>
        </>
      )}

      {variant === 'hex' && (
        <>
          <div className="section-bg__hex-grid" />
          {codeSymbols.slice(0, 5).map((s, i) => (
            <div key={i} className="section-bg__code-symbol section-bg__code-symbol--dim"
              style={{ left: s.left, top: s.top, '--sd': s.delay, '--sdur': s.dur }}>
              {s.text}
            </div>
          ))}
        </>
      )}

      {variant === 'circuit' && (
        <svg className="section-bg__circuit" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
          {[80, 160, 240, 320, 400, 480, 540].map((y, i) => (
            <line key={`h${i}`} x1="0" y1={y} x2="1200" y2={y}
              stroke="#2979ff" strokeWidth="0.5" strokeOpacity="0.09"
              strokeDasharray="8 24" />
          ))}
          {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100].map((x, i) => (
            <line key={`v${i}`} x1={x} y1="0" x2={x} y2="600"
              stroke="#00b4d8" strokeWidth="0.5" strokeOpacity="0.06"
              strokeDasharray="6 18" />
          ))}
          {[[200,80,400,80,400,240],[600,160,600,320,900,320]].map(([x1,y1,mx,my,x2,y2], i) => (
            <polyline key={`t${i}`} points={`${x1},${y1} ${mx},${my} ${x2},${y2}`}
              stroke="#2979ff" strokeWidth="0.8" strokeOpacity="0.1"
              fill="none" strokeDasharray="4 12" />
          ))}
          {[[120,80],[480,320],[720,80],[960,240],[1080,400],[300,480]].map(([cx,cy], i) => (
            <circle key={`n${i}`} cx={cx} cy={cy} r="3"
              fill="#2979ff" fillOpacity="0.22" className="circuit-node"
              style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
        </svg>
      )}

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

      {/* ── Ambient orbs — present on all variants ── */}
      <div className="section-bg__orb section-bg__orb--a" />
      <div className="section-bg__orb section-bg__orb--b" />
    </div>
  );
}
