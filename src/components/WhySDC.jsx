import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { whySdcCards } from '../data';
import DynIcon from './DynIcon';
import SectionBg from './SectionBg';
import SpotlightCard from './SpotlightCard';
import './WhySDC.css';

function Card({ card, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      style={{ display: 'flex' }}
    >
      <SpotlightCard className="why-card" spotlightColor={card.color} style={{ width: '100%' }}>
        <div className="why-card__glow" style={{ '--card-color': card.color }} />

        {/* Rich icon instead of emoji */}
        <div className="why-card__icon" style={{ '--card-color': card.color }}>
          <DynIcon name={card.icon} size={26} color={card.color} strokeWidth={1.6} />
        </div>

        <h3 className="why-card__title">{card.title}</h3>
        <p className="why-card__desc">{card.description}</p>
        <div className="why-card__line" style={{ '--card-color': card.color }} />
      </SpotlightCard>
    </motion.div>
  );
}

export default function WhySDC() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="why-sdc" className="section-pad why-sdc">
      <SectionBg variant="blueprint" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Why Choose SDC</span>
          <h2 className="section-title">
            More Than a Club —<br />
            <span className="gradient-text">A Launchpad</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            SDC is where classroom knowledge transforms into real-world impact.
            Join a community that builds, learns, and grows together.
          </p>
        </motion.div>

        <div className="why-grid">
          {whySdcCards.map((card, i) => (
            <Card key={i} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
