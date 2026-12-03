import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TeamMemberPhoto from './TeamMemberPhoto';
import './TeamCard.css';

export default function TeamCard({ member, index, tierLabel, onOpenProfile }) {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true });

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
        <TeamMemberPhoto member={member} />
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
