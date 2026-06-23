import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Globe, FileText, Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import './TeamModal.css';

function AvatarFallback({ name, initials, color }) {
  const displayInitials = initials || name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="tc-av tc-av--xl" style={{ '--ac': color || '#2979ff' }}>
      <span className="tc-av__txt">{displayInitials}</span>
      <div className="tc-av__shine" />
    </div>
  );
}

export default function TeamModal({ member, tierLabel, onClose }) {
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const hasSocials = member.linkedin || member.github || member.portfolio || member.resume || member.email;
  const isImageAvailable = member.image && member.image.trim() !== '';

  return (
    <motion.div
      className="tm-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="tm-modal"
        initial={{ opacity: 0, scale: 0.86, y: 36 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.86, y: 36 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ '--ac': member.color || '#2979ff' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tm-modal__bar" />
        <div className="tm-modal__glow" />

        <button className="tm-modal__close" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>

        {tierLabel && <span className="tm-modal__tier">{tierLabel}</span>}

        <div className="tm-modal__layout">
          <div className="tm-modal__avatar-pane">
            {isImageAvailable ? (
              <div className="tm-modal__img-wrapper">
                <img src={member.image} alt={member.name} className="tm-modal__img" />
              </div>
            ) : (
              <AvatarFallback name={member.name} initials={member.initials} color={member.color} />
            )}
          </div>

          <div className="tm-modal__content-pane">
            <h3 className="tm-modal__name">{member.name}</h3>
            <span className="tm-modal__role">{member.position}</span>
            <span className="tm-modal__year">{member.year}</span>

            {member.description && (
              <div className="tm-modal__bio-wrap">
                <p className="tm-modal__bio">{member.description}</p>
              </div>
            )}

            {hasSocials && (
              <div className="tm-modal__socials">
                {member.linkedin && member.linkedin !== '#' && (
                  <a href={member.linkedin} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon size={14} />
                    <span>LinkedIn</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {member.github && member.github !== '#' && (
                  <a href={member.github} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {member.portfolio && member.portfolio !== '#' && (
                  <a href={member.portfolio} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                    <Globe size={14} />
                    <span>Portfolio</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {member.resume && member.resume !== '#' && (
                  <a href={member.resume} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                    <FileText size={14} />
                    <span>Resume</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {member.email && member.email !== '#' && (
                  <a href={`mailto:${member.email}`} className="tm-modal__link">
                    <Mail size={14} />
                    <span>Email</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
