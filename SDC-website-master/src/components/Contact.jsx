import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Phone, Send, Loader2 } from 'lucide-react';
import SectionBg from './SectionBg';
import { submitContactForm } from '../services/googleSheetsService';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (!form.name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!form.email.trim()) {
      setError('Email Address is required.');
      return;
    }
    if (!form.message.trim()) {
      setError('Message is required.');
      return;
    }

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
              <div className="contact-detail__icon"><Mail size={17} /></div>
              <div>
                <p className="contact-detail__label">Email</p>
                <a href="mailto:sdc@kce.ac.in" className="contact-detail__value">sdc@kce.ac.in</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><Phone size={17} /></div>
              <div>
                <p className="contact-detail__label">Phone</p>
                <a href="tel:+914224382001" className="contact-detail__value">+91 422 438 2001</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><MapPin size={17} /></div>
              <div>
                <p className="contact-detail__label">Location</p>
                <p className="contact-detail__value">
                  Karpagam College of Engineering,<br />
                  Coimbatore – 641 032, Tamil Nadu
                </p>
              </div>
            </div>

            {/* dev-flavoured decorative code block */}
            <div className="contact-code-deco">
              <div className="contact-code-deco__dot contact-code-deco__dot--r" />
              <div className="contact-code-deco__dot contact-code-deco__dot--y" />
              <div className="contact-code-deco__dot contact-code-deco__dot--g" />
              <pre className="contact-code-deco__code">{`const sdc = {
  email: "sdc@kce.ac.in",
  phone: "+91 422 438 2001",
  city:  "Coimbatore",
  motto: "Code. Build. Innovate."
};`}</pre>
            </div>
          </motion.div>

          {/* ── form column ── */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.55 }}
          >
            {sent ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="contact-success__icon">✉️</div>
                <h3>Message Sent!</h3>
                <p>Thanks, {form.name.split(' ')[0]}! We'll get back to you within 24 hours.</p>
                <button
                  className="btn-outline"
                  onClick={() => { setSent(false); setError(null); setForm({ name: '', email: '', subject: '', message: '' }); }}
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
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
                  <textarea
                    name="message" required
                    className="form-input contact-textarea"
                    value={form.message} onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={5}
                  />
                </div>

                {error && (
                  <div style={{ color: '#ff4d4d', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center' }}>
                    {error}
                  </div>
                )}

                <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                  {loading
                    ? <><Loader2 size={16} className="spin" /> Sending...</>
                    : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
