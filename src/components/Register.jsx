import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, BookOpen, Code2, CheckCircle2, Loader2, Sparkles, X } from 'lucide-react';
import { submitMembershipForm } from '../services/googleSheetsService';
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

export default function Register({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', year: '', branch: '', registerNumber: '', interests: [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState({});
  const [error, setError] = useState(null);

  // Close on Escape and lock body scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  // Auto-reset form 4 seconds after successful submission
  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setSubmitted(false);
      setError(null);
      setForm({ name: '', email: '', phone: '', year: '', branch: '', registerNumber: '', interests: [] });
    }, 4000);
    return () => clearTimeout(timer);
  }, [submitted]);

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
    console.log('handleSubmit() executed.');

    // Verify form values are not empty
    const isFormValid = form.name.trim() !== '' &&
      form.email.trim() !== '' &&
      form.phone.trim() !== '' &&
      form.year.trim() !== '' &&
      form.branch.trim() !== '' &&
      form.registerNumber.trim() !== '';

    console.log('Form values verification:', {
      name: form.name,
      email: form.email,
      phone: form.phone,
      year: form.year,
      branch: form.branch,
      registerNumber: form.registerNumber,
      isValidAndNotEmpty: isFormValid
    });

    if (!isFormValid) {
      console.error('Submission aborted: One or more required fields are empty.');
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError(null);

    // Print all submitted values before submit
    console.log('Submitting values to Google Sheets:', form);

    try {
      await submitMembershipForm(form);
      console.log('Google Sheets submission completed successfully.');
      setSubmitted(true);
    } catch (err) {
      console.error('Google Sheets submission failed:', err);
      setError(err.message || 'Form submission failed. Please check your network connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="register-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
        >
          <motion.div
            className="register-modal"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="register-modal__close"
              onClick={onClose}
              aria-label="Close registration form"
            >
              <X size={18} />
            </button>

            <div className="register-wrapper">
              {/* Decorative side panel */}
              <div className="register-side">
                <div className="register-side__content">
                  <img src="/SDC-small.png" alt="SDC" className="register-side__logo" />
                  <h3 id="register-modal-title" className="register-side__title">Join SDC</h3>
                  <p className="register-side__desc">
                    Be part of a community that codes, collaborates, and creates real-world impact.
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
                  <h3>Registration Successful!</h3>
                  <p>Welcome to the SDC Family, <strong>{form.name}</strong>!<br />We'll contact you through your registered email with the next steps.</p>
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
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th year">4th Year</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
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
                        <option value="CSE - Computer Science & Engineering">CSE – Computer Science &amp; Engineering</option>
                        <option value="CY - Cyber Security">CY – Cyber Security</option>
                        <option value="AIDS - AI & Data Science">AIDS – AI &amp; Data Science</option>
                        <option value="EEE - Electrical & Electronics">EEE – Electrical &amp; Electronics</option>
                        <option value="ECE - Electronics & Communication">ECE – Electronics &amp; Communication</option>
                        <option value="MECH - Mechanical Engineering">MECH – Mechanical Engineering</option>
                        <option value="VLSI - VLSI Design">VLSI – VLSI Design</option>
                      </select>
                    </div>

                    <div className={`form-group ${focused.registerNumber || form.registerNumber ? 'form-group--active' : ''}`}>
                      <label className="form-label">
                        <User size={14} /> Register Number
                      </label>
                      <input
                        type="text"
                        name="registerNumber"
                        required
                        className="form-input"
                        value={form.registerNumber}
                        onChange={handleChange}
                        onFocus={() => setFocused(f => ({ ...f, registerNumber: true }))}
                        onBlur={() => setFocused(f => ({ ...f, registerNumber: false }))}
                        placeholder="e.g. 71762110101"
                      />
                    </div>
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

                  {error && (
                    <div className="form-error" style={{ color: '#ff4d4d', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center' }}>
                      {error}
                    </div>
                  )}

                  <button type="submit" className="btn-primary register-submit" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={16} className="spin" /> Submitting...
                      </>
                    ) : (
                      <>Join SDC Now <Sparkles size={15} style={{ display: 'inline', marginLeft: 2 }} /></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
