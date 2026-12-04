import { useRef } from 'react';
import './SpotlightCard.css';

/**
 * Interactive SpotlightCard wrapper — tracks cursor position to cast a smooth
 * radial spotlight across the card surface and border.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(99, 102, 241, 0.22)',
  style = {},
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={{ '--spotlight-color': spotlightColor, ...style }}
      {...props}
    >
      <div className="spotlight-card__beam" aria-hidden="true" />
      {children}
    </Component>
  );
}

