import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Mail, GraduationCap, Star, Zap, Code2, Shield,
  X, ExternalLink, Globe, FileText, ChevronRight
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import SectionBg from './SectionBg';
import { team } from '../data.js';
import './Team.css';

/* ─────────────────────────────────────────────────────────────────────────────
   AVATAR FALLBACK – circle with initials, glossy shine, accent colour
   Used when image is missing or invalid.
─────────────────────────────────────────────────────────────────────────────── */
function AvatarFallback({ name, initials, color, size = 'md' }) {
  const displayInitials = initials || name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`tc-av tc-av--${size}`} style={{ '--ac': color || '#2979ff' }}>
      <span className="tc-av__txt">{displayInitials}</span>
      <div className="tc-av__shine" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MEMBER MODAL – detailed overlay with bio and social links
─────────────────────────────────────────────────────────────────────────────── */
function MemberModal({ member, tierLabel, onClose }) {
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
              <AvatarFallback name={member.name} initials={member.initials} color={member.color} size="xl" />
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

/* ─────────────────────────────────────────────────────────────────────────────
   MEMBER CARD – Displays image/avatar, name, role, year, and View Profile action
─────────────────────────────────────────────────────────────────────────────── */
function MemberCard({ member, index, tierLabel, onOpenProfile }) {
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
          <AvatarFallback name={member.name} initials={member.initials} color={member.color} size="lg" />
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

/* ─────────────────────────────────────────────────────────────────────────────
   SECTION GROUP wrapper
─────────────────────────────────────────────────────────────────────────────── */
function Group({ title, desc, icon: Icon, iconColor, children }) {
  const [ref, inView] = useInView({ threshold: 0.04, triggerOnce: true });

  return (
    <div className="tg" ref={ref}>
      <motion.div
        className="tg__header"
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="tg__icon" style={{ '--ic': iconColor }}>
          <Icon size={16} strokeWidth={1.9} color={iconColor} />
        </span>
        <div>
          <h3 className="tg__title">{title}</h3>
          {desc && <p className="tg__desc">{desc}</p>}
        </div>
        <div className="tg__line" />
      </motion.div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   TEAM MAIN SECTION
─────────────────────────────────────────────────────────────────────────────── */
export default function Team() {
  const [ref, inView] = useInView({ threshold: 0.04, triggerOnce: true });
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedTierLabel, setSelectedTierLabel] = useState('');

  // Load team data dynamically from localStorage or fallback to default JSON
  const [teamData, setTeamData] = useState(() => {
    const saved = localStorage.getItem('sdc_team_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved team data, falling back to default JSON.', e);
      }
    }
    return team;
  });

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('sdc_team_data');
      if (saved) {
        try {
          setTeamData(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    };
    window.addEventListener('team-data-updated', handleUpdate);
    return () => window.removeEventListener('team-data-updated', handleUpdate);
  }, []);

  const openProfile = (member, tierLabel) => {
    setSelectedMember(member);
    setSelectedTierLabel(tierLabel);
  };

  const closeProfile = () => {
    setSelectedMember(null);
    setSelectedTierLabel('');
  };

  // Safe checks for arrays
  const faculty = teamData.facultyCoordinators || [];
  const leadership = teamData.studentLeadership || [];
  const presidents = teamData.presidentsTeam || [];
  const core = teamData.coreTeam || [];
  const development = teamData.developmentTeam || [];

  const isEmpty =
    faculty.length === 0 &&
    leadership.length === 0 &&
    presidents.length === 0 &&
    core.length === 0 &&
    development.length === 0;

  return (
    <section id="team" className="section-pad team">
      <SectionBg variant="blueprint" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Our Team</span>
          <h2 className="section-title">
            The People Behind <span className="gradient-text">SDC</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Meet the passionate developers, designers, and innovators
            driving SDC forward — click View Profile to learn more.
          </p>
        </motion.div>

        {isEmpty ? (
          <div className="team-empty-state">
            <p>No team members found. Check back later or add them in the admin panel.</p>
          </div>
        ) : (
          <>
            {/* 1. Faculty Coordinators */}
            {faculty.length > 0 && (
              <Group
                title="Faculty Coordinators"
                desc="Academic mentors guiding our vision"
                icon={GraduationCap}
                iconColor="#5ea3ff"
              >
                <div className="tg__grid tg__grid--lg">
                  {faculty.map((m, i) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      index={i}
                      tierLabel="Faculty Coordinator"
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              </Group>
            )}

            {/* 2. Student Leadership */}
            {leadership.length > 0 && (
              <Group
                title="Student Leadership"
                desc="Driving the club forward every day"
                icon={Star}
                iconColor="#00d4f5"
              >
                <div className="tg__grid tg__grid--lg">
                  {leadership.map((m, i) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      index={i}
                      tierLabel="Student Head"
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              </Group>
            )}

            {/* 3. President's Team */}
            {presidents.length > 0 && (
              <Group
                title="President's Team"
                desc="Supporting executive operations"
                icon={Shield}
                iconColor="#2979ff"
              >
                <div className="tg__grid tg__grid--md">
                  {presidents.map((m, i) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      index={i}
                      tierLabel="President's Team"
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              </Group>
            )}

            {/* 4. Core Team */}
            {core.length > 0 && (
              <Group
                title="Core Team"
                desc="The operational backbone of SDC"
                icon={Zap}
                iconColor="#00d4f5"
              >
                <div className="tg__grid tg__grid--md">
                  {core.map((m, i) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      index={i}
                      tierLabel="Core Team"
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              </Group>
            )}

            {/* 5. Development Team */}
            {development.length > 0 && (
              <Group
                title="Development Team"
                desc="Building products & leading technical domains"
                icon={Code2}
                iconColor="#00b4d8"
              >
                <div className="tg__grid tg__grid--md">
                  {development.map((m, i) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      index={i}
                      tierLabel="Dev Team"
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              </Group>
            )}
          </>
        )}
      </div>

      <AnimatePresence>
        {selectedMember && (
          <MemberModal
            member={selectedMember}
            tierLabel={selectedTierLabel}
            onClose={closeProfile}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
