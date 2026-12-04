import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, ChevronRight } from 'lucide-react';
import { events } from '../data';
import DynIcon from './DynIcon';
import SectionBg from './SectionBg';
import SpotlightCard from './SpotlightCard';
import './Events.css';

function EventCard({ event, isPast, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      style={{ display: 'flex' }}
    >
      <SpotlightCard
        className={`event-card ${isPast ? 'event-card--past' : ''}`}
        spotlightColor={event.color}
        style={{ width: '100%' }}
      >
      <div className="event-card__header">
        {/* Rich icon instead of emoji */}
        <div className="event-card__icon" style={{ '--c': event.color }}>
          <DynIcon name={event.icon} size={22} color={event.color} strokeWidth={1.6} />
        </div>
        <div className="event-card__meta">
          <span className="event-card__type" style={{ '--c': event.color }}>{event.type}</span>
          <span className="event-card__date">
            <Calendar size={12} /> {event.date}
          </span>
        </div>
        {isPast && <span className="event-card__past-badge">Completed</span>}
      </div>
      <h3 className="event-card__title">{event.title}</h3>
      <p className="event-card__desc">{event.description}</p>
      {!isPast && event.registration && (
        <a href={event.registration} className="event-card__register">
          Register Now <ChevronRight size={14} />
        </a>
      )}
      <div className="event-card__glow" style={{ '--c': event.color }} />
      </SpotlightCard>
    </motion.div>
  );
}

export default function Events() {
  const [tab, setTab] = useState('upcoming');
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="events" className="section-pad events">
      <SectionBg variant="circuit" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Events</span>
          <h2 className="section-title">
            Where the Community
            <br />
            <span className="gradient-text">Comes Together</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            From hackathons to workshops — our events are designed to challenge,
            inspire, and connect every member of the SDC community.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="events-tabs">
          {['upcoming', 'past'].map((t) => (
            <button
              key={t}
              className={`events-tab ${tab === t ? 'events-tab--active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'upcoming' ? (
                <><DynIcon name="calendar" size={14} /> Upcoming Events</>
              ) : (
                <><DynIcon name="zap" size={14} /> Past Events</>
              )}
              {tab === t && (
                <motion.div
                  className="events-tab__indicator"
                  layoutId="tabIndicator"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Events grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="events-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {(tab === 'upcoming' ? events.upcoming : events.past).map((event, i) => (
              <EventCard
                key={event.id}
                event={event}
                isPast={tab === 'past'}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
