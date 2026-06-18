import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { User, Mail, Phone, BookOpen, Code2, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import SectionBg from './SectionBg';
import './Register.css';

const interests = [
  'Web Development',
  'Mobile Apps',
  'AI / Machine Learning',
  'DevOps & Cloud',
  'UI/UX Design',
  'Open Source',
  'Competitive Programming',
  'Cybersecurity',
  'Blockchain',
  'Game Development',
];

export default function Register() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({
    name: '', email: '', phone: '', year: '', branch: '', interests: [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState({});

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleInterest = (interest) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="register" className="section-pad register">
      <SectionBg variant="code-rain" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">✦ Join Us</span>
          <h2 className="section-title">
            Become a Member of
            <br />
            <span className="gradient-text">SDC</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Take the first step into a community that will transform your technical journey.
            Fill in your details and we'll reach out to you shortly.
          </p>
        </motion.div>

        <motion.div
          className="register-wrapper"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Decorative side panel */}
          <div className="register-side">
            <div className="register-side__content">
              <img src="/SDC.png" alt="SDC" className="register-side__logo" />
              <h3 className="register-side__title">Join the Club</h3>
              <p className="register-side__desc">
                Be part of a community that codes, collaborates, and creates impact.
              </p>
              <ul className="register-side__perks">
                {[
                  'Access to exclusive workshops',
                  'Hackathon team invitations',
                  'Mentorship from seniors',
                  'Real project experience',
                  'Certificate of membership',
                ].map((p, i) => (
                  <li key={i} className="register-side__perk">
                    <CheckCircle2 size={15} color="#00b4d8" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="register-form-wrap">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="register-success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <div className="register-success__icon">
                    <Sparkles size={64} color="#00d4f5" strokeWidth={1.2} />
                  </div>
                  <h3>You're in!</h3>
                  <p>Welcome to the SDC family, {form.name.split(' ')[0]}! We'll reach out to you at <strong>{form.email}</strong> with the next steps.</p>
                  <button className="btn-primary" onClick={() => setSubmitted(false)}>
                    Register Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="register-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                >
                  <div className="form-row">
                    <div className={`form-group ${focused.name || form.name ? 'form-group--active' : ''}`}>
                      <label className="form-label">
                        <User size={14} /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="form-input"
                        value={form.name}
                        onChange={handleChange}
                        onFocus={() => setFocused(f => ({ ...f, name: true }))}
                        onBlur={() => setFocused(f => ({ ...f, name: false }))}
                        placeholder="e.g. Siddharth Rajan"
                      />
                    </div>
                    <div className={`form-group ${focused.email || form.email ? 'form-group--active' : ''}`}>
                      <label className="form-label">
                        <Mail size={14} /> Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="form-input"
                        value={form.email}
                        onChange={handleChange}
                        onFocus={() => setFocused(f => ({ ...f, email: true }))}
                        onBlur={() => setFocused(f => ({ ...f, email: false }))}
                        placeholder="you@kce.ac.in"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className={`form-group ${focused.phone || form.phone ? 'form-group--active' : ''}`}>
                      <label className="form-label">
                        <Phone size={14} /> Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="form-input"
                        value={form.phone}
                        onChange={handleChange}
                        onFocus={() => setFocused(f => ({ ...f, phone: true }))}
                        onBlur={() => setFocused(f => ({ ...f, phone: false }))}
                        placeholder="+91 9876543210"
                      />
                    </div>
                    <div className={`form-group ${focused.year || form.year ? 'form-group--active' : ''}`}>
                      <label className="form-label">
                        <BookOpen size={14} /> Year of Study
                      </label>
                      <select
                        name="year"
                        required
                        className="form-input form-select"
                        value={form.year}
                        onChange={handleChange}
                        onFocus={() => setFocused(f => ({ ...f, year: true }))}
                        onBlur={() => setFocused(f => ({ ...f, year: false }))}
                      >
                        <option value="">Select year</option>
                        <option value="1">1st Year</option>
                        <option value="2">2nd Year</option>
                        <option value="3">3rd Year</option>
                        <option value="4">4th Year</option>
                      </select>
                    </div>
                  </div>

                  <div className={`form-group ${focused.branch || form.branch ? 'form-group--active' : ''}`}>
                    <label className="form-label">
                      <BookOpen size={14} /> Department
                    </label>
                    <select
                      name="branch"
                      required
                      className="form-input form-select"
                      value={form.branch}
                      onChange={handleChange}
                      onFocus={() => setFocused(f => ({ ...f, branch: true }))}
                      onBlur={() => setFocused(f => ({ ...f, branch: false }))}
                    >
                      <option value="">Select department</option>
                      <option value="CSE">CSE – Computer Science &amp; Engineering</option>
                      <option value="CY">CY – Cyber Security</option>
                      <option value="AIDS">AIDS – AI &amp; Data Science</option>
                      <option value="EEE">EEE – Electrical &amp; Electronics</option>
                      <option value="ECE">ECE – Electronics &amp; Communication</option>
                      <option value="MECH">MECH – Mechanical Engineering</option>
                      <option value="VLSI">VLSI – VLSI Design</option>
                    </select>
                  </div>

                  {/* Interests */}
                  <div className="form-group">
                    <label className="form-label">
                      <Code2 size={14} /> Areas of Interest (select all that apply)
                    </label>
                    <div className="form-interests">
                      {interests.map(i => (
                        <button
                          key={i}
                          type="button"
                          className={`form-interest-btn ${form.interests.includes(i) ? 'form-interest-btn--active' : ''}`}
                          onClick={() => toggleInterest(i)}
                        >
                          {i}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="btn-primary register-submit" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={16} className="spin" /> Submitting...
                      </>
                    ) : (
                      <>Join SDC Now <Sparkles size={15} style={{display:'inline', marginLeft:2}}/></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
