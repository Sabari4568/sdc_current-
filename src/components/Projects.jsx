import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import SectionBg from './SectionBg';
import SpotlightCard from './SpotlightCard';
import { projects } from '../data';
import './Projects.css';

// Project color themes for card backgrounds
const projectBgs = [
  'radial-gradient(ellipse at 80% 0%, rgba(41, 121, 255, 0.15) 0%, transparent 60%)',
  'radial-gradient(ellipse at 80% 0%, rgba(0, 180, 216, 0.15) 0%, transparent 60%)',
  'radial-gradient(ellipse at 80% 0%, rgba(94, 163, 255, 0.12) 0%, transparent 60%)',
  'radial-gradient(ellipse at 80% 0%, rgba(0, 212, 245, 0.12) 0%, transparent 60%)',
  'radial-gradient(ellipse at 80% 0%, rgba(41, 121, 255, 0.15) 0%, transparent 60%)',
  'radial-gradient(ellipse at 80% 0%, rgba(0, 180, 216, 0.15) 0%, transparent 60%)',
];

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      style={{ display: 'flex' }}
    >
      <SpotlightCard className="project-card" spotlightColor={project.color} style={{ width: '100%' }}>
      {/* Project "thumbnail" */}
      <div className="project-card__thumb" style={{ background: projectBgs[index % projectBgs.length] }}>
        <div className="project-card__thumb-inner">
          <Code2 size={40} color={project.color} opacity={0.5} />
          <span className="project-card__num">0{project.id}</span>
        </div>
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="project-card__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <a href={project.github} className="project-card__icon-btn" title="GitHub">
                            <GithubIcon size={20} />
              </a>
              <a href={project.demo} className="project-card__icon-btn" title="Live Demo">
                <ExternalLink size={20} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Tech stack */}
        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="project-card__tech-tag">{t}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="project-card__actions">
          <a href={project.github} className="project-card__btn project-card__btn--ghost">
            <GithubIcon size={14} /> GitHub
          </a>
          <a href={project.demo} className="project-card__btn project-card__btn--primary" style={{ '--c': project.color }}>
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>

      <div className="project-card__border-glow" style={{ '--c': project.color }} />
      </SpotlightCard>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeTech, setActiveTech] = useState('All');

  const techFilters = ['All', ...Array.from(new Set(projects.flatMap((p) => p.tech))).slice(0, 6)];
  const filteredProjects =
    activeTech === 'All' ? projects : projects.filter((p) => p.tech.includes(activeTech));

  return (
    <section id="projects" className="section-pad projects">
      <SectionBg variant="hex" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Our Work</span>
          <h2 className="section-title">
            Projects That
            <br />
            <span className="gradient-text">Make an Impact</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            From AI-powered tools to collaborative platforms — these are the products
            built by the passionate developers of SDC.
          </p>
        </motion.div>

        {/* Tech stack filter pills */}
        <div className="projects-filters" role="tablist" aria-label="Filter projects by technology">
          {techFilters.map((tech) => (
            <button
              key={tech}
              type="button"
              role="tab"
              aria-selected={activeTech === tech}
              className={`projects-filter-btn ${activeTech === tech ? 'projects-filter-btn--active' : ''}`}
              onClick={() => setActiveTech(tech)}
            >
              {tech}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
