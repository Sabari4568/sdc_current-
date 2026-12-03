import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2 } from 'lucide-react';
import SectionBg from './SectionBg';
import { submitContactForm } from '../services/googleSheetsService';
import siteData from '../data/data.json';
import './Contact.css';

const { contactInfo } = siteData;

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setError(null);
    setSent(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim()) { setError('Name is required.'); return; }
    if (!form.email.trim()) { setError('Email Address is required.'); return; }
    if (!form.message.trim()) { setError('Message is required.'); return; }
    setLoading(true);
    try {
      await submitContactForm(form);
      setSent(true);
    } catch (err) {
      console.error('Google Sheets Error:', err);
      setError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <SectionBg variant="circuit" />
      <div className="container contact__inner" style={{ position: 'relative', zIndex: 1 }}>
        {/* section header */}
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Get In Touch</span>
          <h2 className="section-title">
            Let's Start a <span className="gradient-text">Conversation</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Have questions about SDC? Want to collaborate or sponsor an event?
            We'd love to hear from you.
          </p>
        </motion.div>

        {/* two-column grid */}
        <div className="contact-grid">
          {/* ── info column ── */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.55 }}
          >
            <h3 className="contact-info__heading">Contact Information</h3>

            <div className="contact-detail">
              <div className="contact-detail__icon"><Mail size={16} /></div>
              <div>
                <p className="contact-detail__label">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="contact-detail__value">
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><Phone size={16} /></div>
              <div>
                <p className="contact-detail__label">Phone</p>
                {contactInfo.phoneNumbers.map((number, i) => (
                  <a key={i} href={`tel:${number.replace(/\s/g, '')}`} className="contact-detail__value contact-detail__phone">
                    {number}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><MapPin size={16} /></div>
              <div>
                <p className="contact-detail__label">Location</p>
                <p className="contact-detail__value">{contactInfo.address}</p>
              </div>
            </div>

            {/* Subtle decorative accent — compact */}
            <div className="contact-info__deco">
              <span className="contact-info__deco-dot" />
              <span className="contact-info__deco-line" />
              <span className="contact-info__deco-text">SDC · KCE · Coimbatore</span>
              <span className="contact-info__deco-line" />
              <span className="contact-info__deco-dot" />
            </div>
          </motion.div>

          {/* ── form column ── */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.55 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="contact-success__icon">
                    <CheckCircle2 size={48} strokeWidth={1.2} color="#00d4f5" />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thanks, <strong>{form.name.split(' ')[0]}</strong>! We'll get back to you within 24 hours.</p>
                  <button className="btn-outline" onClick={resetForm}>Send Another</button>
                </motion.div>
              ) : (
                <motion.form key="form" className="contact-form" onSubmit={handleSubmit} noValidate initial={{ opacity: 1 }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input type="text" name="name" required className="form-input"
                        value={form.name} onChange={handleChange} placeholder="Your name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" name="email" required className="form-input"
                        value={form.email} onChange={handleChange} placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input type="text" name="subject" className="form-input"
                      value={form.subject} onChange={handleChange} placeholder="What's this about?" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea name="message" required className="form-input contact-textarea"
                      value={form.message} onChange={handleChange}
                      placeholder="Write your message here..." rows={4} />
                  </div>
                  {error && <div className="contact-error">{error}</div>}
                  <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                    {loading ? <><Loader2 size={16} className="spin" /> Sending...</> : <><Send size={16} /> Send Message</>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
