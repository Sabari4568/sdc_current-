import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Eye, Compass, Rocket, ListChecks } from 'lucide-react';
import { aboutContent } from '../data';
import SectionBg from './SectionBg';
import './About.css';

function InfoCard({ icon: Icon, label, content, color, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      className="about-card"
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="about-card__header">
        <div className="about-card__icon-wrap" style={{ '--c': color }}>
          <Icon size={20} strokeWidth={1.6} />
        </div>
        <span className="about-card__label">{label}</span>
      </div>
      <div className="about-card__content">{content}</div>
    </motion.div>
  );
}

function ListCard({ icon: Icon, label, items, color, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      className="about-card about-card--list"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="about-card__header">
        <div className="about-card__icon-wrap" style={{ '--c': color }}>
          <Icon size={20} strokeWidth={1.6} />
        </div>
        <span className="about-card__label">{label}</span>
      </div>
      <ul className="about-card__list">
        {items.map((item, i) => (
          <motion.li
            key={i}
            className="about-card__list-item"
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.1 + i * 0.07 + 0.3 }}
          >
            <span className="about-card__bullet" style={{ background: color }} />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="section-pad about">
      <SectionBg variant="blueprint" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ About Us</span>
          <h2 className="section-title">
            Who We Are &amp;
            <br />
            <span className="gradient-text">What We Stand For</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Mantra banner */}
        <motion.div
          className="about-mantra"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="about-mantra__quote about-mantra__quote--open">"</div>
          <p className="about-mantra__text">{aboutContent.mantra.replace(/^"|"$/g, '')}</p>
          <div className="about-mantra__quote about-mantra__quote--close">"</div>
          <div className="about-mantra__label">Our Mantra</div>
        </motion.div>

        {/* Cards grid */}
        <div className="about-grid">
          <InfoCard
            icon={Eye}
            label="Our Vision"
            content={aboutContent.vision}
            color="#2979ff"
            index={0}
          />
          <InfoCard
            icon={Compass}
            label="Our Mission"
            content={aboutContent.mission}
            color="#00b4d8"
            index={1}
          />
          <ListCard
            icon={Rocket}
            label="Short-Term Goals"
            items={aboutContent.shortTermGoals}
            color="#5ea3ff"
            index={2}
          />
          <ListCard
            icon={ListChecks}
            label="Objectives"
            items={aboutContent.objectives}
            color="#00d4f5"
            index={3}
          />
        </div>
      </div>
    </section>
  );
}
