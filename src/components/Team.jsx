import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Mail, GraduationCap, Star, Zap, Code2, Shield,
  X, ExternalLink, ChevronRight, MapPin,
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import SectionBg from './SectionBg';
import { team } from '../data';
import './Team.css';

/* ─────────────────────────────────────────────────────────────────────────────
   AVATAR  – circle with initials, glossy shine, accent colour
─────────────────────────────────────────────────────────────────────────────── */
function Avatar({ initials, color, size = 'md' }) {
  return (
    <div className={`tc-av tc-av--${size}`} style={{ '--ac': color }}>
      <span className="tc-av__txt">{initials}</span>
      <div className="tc-av__shine" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MEMBER MODAL  – detailed overlay, same for all tiers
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

  const hasSocials = member.linkedin || member.github || member.email;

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
        style={{ '--ac': member.color }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* gradient accent bar */}
        <div className="tm-modal__bar" />

        {/* ambient bg glow */}
        <div className="tm-modal__glow" />

        {/* close button */}
        <button className="tm-modal__close" onClick={onClose} aria-label="Close">
          <X size={15} />
        </button>

        {/* tier label */}
        {tierLabel && <span className="tm-modal__tier">{tierLabel}</span>}

        {/* avatar */}
        <div className="tm-modal__avatar">
          <Avatar initials={member.initials} color={member.color} size="xl" />
        </div>

        {/* name + role */}
        <div className="tm-modal__identity">
          <h3 className="tm-modal__name">{member.name}</h3>
          <span className="tm-modal__role">{member.role}</span>
          {(member.department || member.year) && (
            <p className="tm-modal__dept">
              <MapPin size={12} style={{ opacity: 0.5 }} />
              {member.department || member.year}
            </p>
          )}
        </div>

        {/* bio */}
        {member.bio && (
          <div className="tm-modal__bio-wrap">
            <p className="tm-modal__bio">{member.bio}</p>
          </div>
        )}

        {/* socials */}
        {hasSocials && (
          <div className="tm-modal__socials">
            {member.linkedin && (
              <a href={member.linkedin} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
                <ExternalLink size={10} className="tm-modal__ext" />
              </a>
            )}
            {member.github && (
              <a href={member.github} className="tm-modal__link" target="_blank" rel="noopener noreferrer">
                <GithubIcon size={14} />
                <span>GitHub</span>
                <ExternalLink size={10} className="tm-modal__ext" />
              </a>
            )}
            {member.email && (
              <a href={`mailto:${member.email}`} className="tm-modal__link">
                <Mail size={14} />
                <span>Email</span>
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MEMBER CARD  – ONE unified card design for ALL members
   Size variant: 'lg' (faculty/student heads) | 'md' (everyone else)
─────────────────────────────────────────────────────────────────────────────── */
function MemberCard({ member, index, tierLabel, size = 'md', isActive = false }) {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true });
  const [open, setOpen] = useState(false);

  const hasSocials = member.linkedin || member.github || member.email;

  return (
    <>
      <motion.article
        ref={ref}
        className={`tc-card tc-card--${size}`}
        style={{ '--ac': member.color }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: (index % 8) * 0.07, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -5, transition: { duration: 0.18 } }}
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setOpen(true)}
        aria-label={`View profile: ${member.name}`}
      >
        {/* top accent bar */}
        <div className="tc-card__bar" />

        {/* avatar zone */}
        <div className="tc-card__av-zone">
          <Avatar initials={member.initials} color={member.color} size={size === 'lg' ? 'lg' : 'md'} />
          {isActive && <span className="tc-card__active" title="Active member" />}
        </div>

        {/* name + role */}
        <h3 className="tc-card__name">{member.name}</h3>
        <span className="tc-card__role">{member.role}</span>

        {/* dept / year */}
        {(member.department || member.year) && (
          <p className="tc-card__dept">{member.department || member.year}</p>
        )}

        {/* bio — shown only when there's content */}
        {member.bio && (
          <p className="tc-card__bio">{member.bio}</p>
        )}

        {/* social icon row */}
        {hasSocials && (
          <div className="tc-card__socials">
            {member.linkedin && (
              <span
                className="tc-card__soc"
                title="LinkedIn"
                onClick={(e) => e.stopPropagation()}
              >
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={13} />
                </a>
              </span>
            )}
            {member.github && (
              <span
                className="tc-card__soc"
                title="GitHub"
                onClick={(e) => e.stopPropagation()}
              >
                <a href={member.github} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={13} />
                </a>
              </span>
            )}
            {member.email && (
              <span
                className="tc-card__soc"
                title="Email"
                onClick={(e) => e.stopPropagation()}
              >
                <a href={`mailto:${member.email}`}>
                  <Mail size={13} />
                </a>
              </span>
            )}
          </div>
        )}

        {/* click hint */}
        <span className="tc-card__hint">
          View Profile <ChevronRight size={11} />
        </span>

        {/* hover glow */}
        <div className="tc-card__glow" />
      </motion.article>

      <AnimatePresence>
        {open && (
          <MemberModal
            member={member}
            tierLabel={tierLabel}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SECTION GROUP header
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
   TEAM SECTION
─────────────────────────────────────────────────────────────────────────────── */
export default function Team() {
  const [ref, inView] = useInView({ threshold: 0.04, triggerOnce: true });

  return (
    <section id="team" className="section-pad team">
      <SectionBg variant="particles" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* section header */}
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
            driving SDC forward — click any card to learn more.
          </p>
        </motion.div>

        {/* 1. Faculty Coordinators — large cards */}
        <Group
          title="Faculty Coordinators"
          desc="Academic mentors guiding our vision"
          icon={GraduationCap}
          iconColor="#5ea3ff"
        >
          <div className="tg__grid tg__grid--lg">
            {team.facultyCoordinators.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} tierLabel="Faculty Coordinator" size="lg" />
            ))}
          </div>
        </Group>

        {/* 2. Student Heads — large cards, active dot */}
        <Group
          title="Student Leadership"
          desc="Driving the club forward every day"
          icon={Star}
          iconColor="#00d4f5"
        >
          <div className="tg__grid tg__grid--lg">
            {team.studentHeads.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} tierLabel="Student Head" size="lg" isActive />
            ))}
          </div>
        </Group>

        {/* 3. President's Team */}
        <Group
          title="President's Team"
          desc="Supporting executive operations"
          icon={Shield}
          iconColor="#2979ff"
        >
          <div className="tg__grid tg__grid--md">
            {team.presidentTeam.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} tierLabel="President's Team" size="md" />
            ))}
          </div>
        </Group>

        {/* 4. Core Team */}
        <Group
          title="Core Team"
          desc="The operational backbone of SDC"
          icon={Zap}
          iconColor="#00d4f5"
        >
          <div className="tg__grid tg__grid--md">
            {team.coreTeam.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} tierLabel="Core Team" size="md" />
            ))}
          </div>
        </Group>

        {/* 5. Development Team */}
        <Group
          title="Development Team"
          desc="Building products & leading technical domains"
          icon={Code2}
          iconColor="#00b4d8"
        >
          <div className="tg__grid tg__grid--md">
            {team.devTeam.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} tierLabel="Dev Team" size="md" />
            ))}
          </div>
        </Group>
      </div>
    </section>
  );
}
