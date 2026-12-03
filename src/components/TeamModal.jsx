import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Globe, FileText, Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import TeamMemberPhoto from './TeamMemberPhoto';
import './TeamModal.css';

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

  // Support alternative property names
  const github = member.github || member.githubUrl || '';
  const linkedin = member.linkedin || member.linkedinUrl || '';
  const portfolio = member.portfolio || member.portfolioUrl || '';
  const resume = member.resume || member.resumeUrl || '';
  const email = member.email || '';

  const hasSocials = github || linkedin || portfolio || resume || email;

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
            <TeamMemberPhoto member={member} />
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
                {linkedin && (
                  <a href={linkedin} className="tm-modal__link" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                    <LinkedinIcon size={14} />
                    <span>LinkedIn</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {github && (
                  <a href={github} className="tm-modal__link" target="_blank" rel="noopener noreferrer" title="GitHub">
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {portfolio && (
                  <a href={portfolio} className="tm-modal__link" target="_blank" rel="noopener noreferrer" title="Portfolio">
                    <Globe size={14} />
                    <span>Portfolio</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {resume && (
                  <a href={resume} className="tm-modal__link" target="_blank" rel="noopener noreferrer" title="Resume">
                    <FileText size={14} />
                    <span>Resume</span>
                    <ExternalLink size={10} className="tm-modal__ext" />
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="tm-modal__link" title="Email">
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
