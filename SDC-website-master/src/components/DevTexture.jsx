import { useEffect, useRef } from 'react';
import './DevTexture.css';

/**
 * Professional floating particle layer — position: fixed, z-index: 2.
 * Floats ABOVE all section content at very low opacity so sections keep
 * their solid backgrounds. Content is fully readable. Particles are
 * noticeable only when you look for them — a hallmark of premium design.
 *
 * Technique: multi-frequency sine wandering (organic Lissajous paths),
 * smoothstep constellation edges, three depth layers, ambient glow orbs.
 */
export default function DevTexture() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let animId;
    let W = 0, H = 0;
    let t = 0;

    // ── Palette ───────────────────────────────────────────────────────────────
    const BLUE = { r: 41,  g: 121, b: 255 };
    const CYAN = { r: 0,   g: 212, b: 245 };

    const rgba = ({ r, g, b }, a) =>
      `rgba(${r},${g},${b},${Math.min(a, 1).toFixed(3)})`;

    // ── Particle factory ──────────────────────────────────────────────────────
    let particles = [];

    const makeParticle = () => {
      const depth = Math.random(); // 0 = far/dim, 1 = near/bright
      return {
        bx: Math.random() * W,
        by: Math.random() * H,
        // Two sine waves per axis — creates organic, never-repeating paths
        ax1: 30 + Math.random() * 80,
        ay1: 25 + Math.random() * 60,
        ax2: 12 + Math.random() * 30,
        ay2: 15 + Math.random() * 40,
        // Irrational frequency ratios → paths never exactly repeat
        fx1: 0.00015 + Math.random() * 0.00022,
        fy1: 0.00019 + Math.random() * 0.00018,
        fx2: 0.00038 + Math.random() * 0.00014,
        fy2: 0.00033 + Math.random() * 0.00016,
        px1: Math.random() * Math.PI * 2,
        py1: Math.random() * Math.PI * 2,
        px2: Math.random() * Math.PI * 2,
        py2: Math.random() * Math.PI * 2,
        depth,
        color: Math.random() > 0.4 ? BLUE : CYAN,
        // ── Key: very low max alpha so they float delicately above content ──
        baseR:     0.8 + depth * 2.0,
        baseAlpha: 0.06 + depth * 0.12,   // max ~0.18 — subtle but present
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.003 + Math.random() * 0.005,
        x: 0, y: 0,
      };
    };

    // ── Ambient orbs ──────────────────────────────────────────────────────────
    let orbs = [];
    const makeOrb = (i) => ({
      bx: [0.15, 0.55, 0.82][i] * W,
      by: [0.25, 0.7,  0.4 ][i] * H,
      r:  350 + Math.random() * 180,
      color: i === 1 ? CYAN : BLUE,
      driftAmp:  70 + Math.random() * 50,
      driftFreq: 0.00006 + Math.random() * 0.00005,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.028 + Math.random() * 0.018, // orbs very dim — colour wash only
    });

    // ── Init ──────────────────────────────────────────────────────────────────
    const init = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      // ~55 particles on a 1920×1080 screen, fewer on small screens
      const count = Math.min(60, Math.max(20, Math.floor(W * H / 18000)));
      particles = Array.from({ length: count }, makeParticle);
      orbs      = [0, 1, 2].map(makeOrb);
    };

    // ── Update particle position ───────────────────────────────────────────────
    const update = (p) => {
      p.x = p.bx
        + p.ax1 * Math.sin(t * p.fx1 + p.px1)
        + p.ax2 * Math.sin(t * p.fx2 + p.px2);
      p.y = p.by
        + p.ay1 * Math.sin(t * p.fy1 + p.py1)
        + p.ay2 * Math.sin(t * p.fy2 + p.py2);
      p.pulsePhase += p.pulseSpeed;
    };

    // ── Draw ──────────────────────────────────────────────────────────────────
    const draw = () => {
      t++;
      ctx.clearRect(0, 0, W, H);

      // ── 0. Ambient colour orbs ───────────────────────────────────────────
      orbs.forEach(o => {
        const ox = o.bx + o.driftAmp * Math.sin(t * o.driftFreq + o.driftPhase);
        const oy = o.by + o.driftAmp * Math.cos(t * o.driftFreq * 1.27 + o.driftPhase);
        const g  = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        g.addColorStop(0,   rgba(o.color, o.alpha));
        g.addColorStop(0.5, rgba(o.color, o.alpha * 0.35));
        g.addColorStop(1,   rgba(o.color, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── Update all positions ─────────────────────────────────────────────
      particles.forEach(update);

      // ── 2. Node glow halos ───────────────────────────────────────────────
      particles.forEach(p => {
        const pulse = 0.5 + 0.5 * Math.sin(p.pulsePhase);
        const r     = p.baseR * (0.8 + 0.6 * pulse);
        const a     = p.baseAlpha * (0.6 + 0.6 * pulse);
        const glowR = r * 10;

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        g.addColorStop(0,   rgba(p.color, a * 0.7));
        g.addColorStop(0.4, rgba(p.color, a * 0.15));
        g.addColorStop(1,   rgba(p.color, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── 3. Node dots ─────────────────────────────────────────────────────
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

    // ── Start ─────────────────────────────────────────────────────────────────
    init();
    const ro = new ResizeObserver(init);
    ro.observe(document.documentElement);
    requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="dev-texture" aria-hidden="true" />;
}
