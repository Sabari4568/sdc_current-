import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Mail, GraduationCap, Star, Zap, Code2, Shield,
  X, Globe, FileText, ChevronRight,
  Phone, Briefcase, Award, BookOpen, Cpu, User
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import SectionBg from './SectionBg';
import SpotlightCard from './SpotlightCard';
import TeamMemberPhoto from './TeamMemberPhoto';
import teamData from '../data/team.json';
import './Team.css';

function isValidLink(value) {
  return typeof value === 'string' && value.trim() !== '' && value.trim() !== '#';
}

function getMemberLinks(member) {
  const links = [];

  if (isValidLink(member.email)) {
    links.push({
      key: 'email',
      label: 'Email',
      href: `mailto:${member.email.trim()}`,
      external: false,
      Icon: Mail,
    });
  }

  if (Array.isArray(member.phone)) {
    member.phone.forEach((p, i) => {
      if (isValidLink(p)) {
        links.push({
          key: `phone-${i}`,
          label: p.trim(),
          href: `tel:${p.trim()}`,
          external: false,
          Icon: Phone,
        });
      }
    });
  } else if (isValidLink(member.phone)) {
    links.push({
      key: 'phone',
      label: 'Phone',
      href: `tel:${member.phone.trim()}`,
      external: false,
      Icon: Phone,
    });
  }

  if (isValidLink(member.linkedin)) {
    links.push({
      key: 'linkedin',
      label: 'LinkedIn',
      href: member.linkedin.trim(),
      external: true,
      Icon: LinkedinIcon,
    });
  }

  if (isValidLink(member.github)) {
    links.push({
      key: 'github',
      label: 'GitHub',
      href: member.github.trim(),
      external: true,
      Icon: GithubIcon,
    });
  }

  if (isValidLink(member.portfolio)) {
    links.push({
      key: 'portfolio',
      label: 'Portfolio',
      href: member.portfolio.trim(),
      external: true,
      Icon: Globe,
    });
  }

  if (isValidLink(member.resume)) {
    links.push({
      key: 'resume',
      label: 'Resume',
      href: member.resume.trim(),
      external: true,
      Icon: FileText,
    });
  }

  return links;
}

/* ─────────────────────────────────────────────────────────────────────────────
   PROFILE MODAL – two-column balanced landscape overlay
─────────────────────────────────────────────────────────────────────────────── */
function MemberModal({ member, tierLabel, onClose }) {
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const hasSkills = Array.isArray(member.skills) && member.skills.length > 0;
  const hasSpecializations = Array.isArray(member.specializations) && member.specializations.length > 0;
  const hasAchievements = Array.isArray(member.achievements) && member.achievements.length > 0;
  const hasProjects = Array.isArray(member.projects) && member.projects.length > 0;
  const hasResponsibilities = Array.isArray(member.responsibilities) && member.responsibilities.length > 0;
  const hasAcademicInfo = Boolean(member.department || member.year || member.cgpa);
  const socialLinks = getMemberLinks(member);
  const academicMeta = [member.year, member.department].filter(Boolean).join(' · ');

  return (
    <motion.div
      className="tm-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tm-modal-title"
    >
      <motion.div
        className="tm-modal"
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ '--ac': member.color || '#2979ff' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tm-modal__bar" />
        <div className="tm-modal__glow" />

        <button
          type="button"
          className="tm-modal__close"
          onClick={onClose}
          aria-label="Close profile"
        >
          <X size={16} />
        </button>

        <div className="tm-modal__body">
          {/* ── LEFT COLUMN: Profile Summary & Social Links ── */}
          <aside className="tm-modal__sidebar">
            {tierLabel && <span className="tm-modal__tier">{tierLabel}</span>}

            <div className="tm-modal__avatar-wrap">
              <TeamMemberPhoto member={member} className="tm-modal__photo" />
            </div>

            <div className="tm-modal__identity">
              <h3 id="tm-modal-title" className="tm-modal__name">{member.name}</h3>
              <span className="tm-modal__role-badge">{member.position}</span>
              {academicMeta && <p className="tm-modal__meta">{academicMeta}</p>}
            </div>

            {socialLinks.length > 0 && (
              <div className="tm-modal__socials-panel" aria-label="Profile links">
                {socialLinks.map(({ key, label, href, external, Icon }) => (
                  <a
                    key={key}
                    href={href}
                    className="tm-modal__contact-btn"
                    data-platform={key.startsWith('phone') ? 'phone' : key}
                    title={label}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            )}
          </aside>

          {/* ── RIGHT COLUMN: Structured Profile Details ── */}
          <div className="tm-modal__details">
            {member.description && (
              <section className="tm-modal__section">
                <div className="tm-modal__section-header">
                  <User size={14} />
                  <span>About</span>
                </div>
                <p className="tm-modal__bio">{member.description}</p>
              </section>
            )}

            {(hasAcademicInfo || hasSkills) && (
              <div className="tm-modal__info-grid">
                {hasAcademicInfo && (
                  <section className="tm-modal__info-card">
                    <div className="tm-modal__info-card-title">
                      <BookOpen size={13} />
                      <span>Academic Information</span>
                    </div>
                    <div className="tm-modal__info-rows">
                      {member.department && (
                        <div className="tm-modal__info-row">
                          <span className="tm-modal__info-label">Department</span>
                          <span className="tm-modal__info-value">{member.department}</span>
                        </div>
                      )}
                      {member.year && (
                        <div className="tm-modal__info-row">
                          <span className="tm-modal__info-label">Year</span>
                          <span className="tm-modal__info-value">{member.year}</span>
                        </div>
                      )}
                      {member.cgpa && (
                        <div className="tm-modal__info-row">
                          <span className="tm-modal__info-label">CGPA</span>
                          <span className="tm-modal__info-value">{member.cgpa}</span>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {hasSkills && (
                  <section className="tm-modal__info-card">
                    <div className="tm-modal__info-card-title">
                      <Cpu size={13} />
                      <span>Technical Skills</span>
                    </div>
                    <div className="tm-modal__tags">
                      {member.skills.map((skill, i) => (
                        <span key={i} className="tm-modal__tag">{skill}</span>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {hasSpecializations && (
              <section className="tm-modal__section">
                <div className="tm-modal__section-header">
                  <Star size={14} />
                  <span>Area of Specialization</span>
                </div>
                <div className="tm-modal__spec-list">
                  {member.specializations.map((spec, i) => (
                    <div key={i} className="tm-modal__spec-item">
                      <ChevronRight size={13} className="tm-modal__spec-arrow" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {hasResponsibilities && (
              <section className="tm-modal__section">
                <div className="tm-modal__section-header">
                  <Briefcase size={14} />
                  <span>Responsibilities</span>
                </div>
                <div className="tm-modal__spec-list">
                  {member.responsibilities.map((r, i) => (
                    <div key={i} className="tm-modal__spec-item">
                      <ChevronRight size={13} className="tm-modal__spec-arrow" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(hasAchievements || hasProjects) && (
              <div className="tm-modal__two-col">
                {hasAchievements && (
                  <section className="tm-modal__section">
                    <div className="tm-modal__section-header">
                      <Award size={14} />
                      <span>Achievements</span>
                    </div>
                    <ul className="tm-modal__list">
                      {member.achievements.map((a, i) => (
                        <li key={i} className="tm-modal__list-item">
                          <span className="tm-modal__list-dot" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {hasProjects && (
                  <section className="tm-modal__section">
                    <div className="tm-modal__section-header">
                      <Code2 size={14} />
                      <span>Projects</span>
                    </div>
                    <ul className="tm-modal__list">
                      {member.projects.map((p, i) => (
                        <li key={i} className="tm-modal__list-item">
                          <span className="tm-modal__list-dot" />
                          <span>{typeof p === 'string' ? p : p.name}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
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
   MEMBER CARD – photo, name, role, year/dept, dedicated socials + View Profile
─────────────────────────────────────────────────────────────────────────────── */
function MemberCard({ member, index, tierLabel, onOpenProfile }) {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true });
  const socialLinks = getMemberLinks(member);
  const academicMeta = [member.year, member.department].filter(Boolean).join(' · ');

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 8) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      style={{ display: 'flex' }}
    >
      <SpotlightCard
        className="tc-card"
        spotlightColor={member.color || '#6366f1'}
        style={{ '--ac': member.color || '#6366f1', width: '100%' }}
      >
        <div className="tc-card__bar" />

        <div className="tc-card__content">
          {/* 1. Profile Image */}
          <div className="tc-card__image-container">
            <TeamMemberPhoto member={member} />
          </div>

          {/* 2. Member Name */}
          <h3 className="tc-card__name">{member.name}</h3>

          {/* 3. Role Badge */}
          <span className="tc-card__role">{member.position}</span>

          {/* 4. Academic Year / Department */}
          <span className="tc-card__year">{academicMeta}</span>
        </div>

      {/* Bottom Action Area: Dedicated Socials + Separate View Profile Button */}
      <div className="tc-card__footer">
        {socialLinks.length > 0 && (
          <div className="tc-card__socials" aria-label={`${member.name} links`}>
                {socialLinks.map(({ key, label, href, external, Icon }) => (
                  <a
                    key={key}
                    href={href}
                    className="tc-card__social-btn"
                    data-platform={key.startsWith('phone') ? 'phone' : key}
                    title={label}
                    aria-label={`${member.name} ${label}`}
                    onClick={(e) => e.stopPropagation()}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon size={14} />
                  </a>
                ))}
          </div>
        )}

        <div className="tc-card__action">
          <button
            type="button"
            className="btn-view-profile"
            onClick={() => onOpenProfile(member, tierLabel)}
            aria-label={`View profile: ${member.name}`}
          >
            View Profile
          </button>
        </div>
      </div>

      <div className="tc-card__glow" />
      </SpotlightCard>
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
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45 }}
      >
        <div className="tg__line tg__line--left" />
        <div className="tg__header-center">
          <span className="tg__icon" style={{ '--ic': iconColor }}>
            <Icon size={16} strokeWidth={1.9} color={iconColor} />
          </span>
          <div>
            <h3 className="tg__title">{title}</h3>
            {desc && <p className="tg__desc">{desc}</p>}
          </div>
        </div>
        <div className="tg__line tg__line--right" />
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

  const openProfile = (member, tierLabel) => {
    setSelectedMember(member);
    setSelectedTierLabel(tierLabel);
  };

  const closeProfile = () => {
    setSelectedMember(null);
    setSelectedTierLabel('');
  };

  // Read team sections from team.json
  const faculty    = teamData.facultyCoordinators  || [];
  const leadership = teamData.studentLeadership    || [];
  const presidents = teamData.presidentsTeam       || [];
  const core       = teamData.coreTeam             || [];
  const development = teamData.developmentTeam     || [];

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
            <p>No team members found. Please check back later.</p>
          </div>
        ) : (
          <>
            {/* 1. Faculty Coordinators */}
            {faculty.length > 0 && (
              <Group
                title="Faculty Coordinators"
                desc="Academic mentors guiding our vision"
                icon={GraduationCap}
                iconColor="#38bdf8"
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
                iconColor="#fbbf24"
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
                iconColor="#a855f7"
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
                iconColor="#10b981"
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
                iconColor="#ec4899"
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
