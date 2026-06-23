import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './TeamCard.css';

function AvatarFallback({ name, initials, color }) {
  const displayInitials = initials || name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="tc-av tc-av--lg" style={{ '--ac': color || '#2979ff' }}>
      <span className="tc-av__txt">{displayInitials}</span>
      <div className="tc-av__shine" />
    </div>
  );
}

export default function TeamCard({ member, index, tierLabel, onOpenProfile }) {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true });
  const isImageAvailable = member.image && member.image.trim() !== '';

  return (
    <motion.article
      ref={ref}
      className="tc-card"
      style={{ '--ac': member.color || '#2979ff' }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 8) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className="tc-card__bar" />

      <div className="tc-card__image-container">
        {isImageAvailable ? (
          <img src={member.image} alt={member.name} className="tc-card__img" />
        ) : (
          <AvatarFallback name={member.name} initials={member.initials} color={member.color} />
        )}
      </div>

      <h3 className="tc-card__name">{member.name}</h3>
      <span className="tc-card__role">{member.position}</span>
      <span className="tc-card__year">{member.year}</span>

      <button
        className="btn-view-profile"
        onClick={() => onOpenProfile(member, tierLabel)}
        aria-label={`View profile: ${member.name}`}
      >
        View Profile
      </button>

      <div className="tc-card__glow" />
    </motion.article>
  );
}
