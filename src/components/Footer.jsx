import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from './BrandIcons';
import './Footer.css';

const socialLinks = [
  { icon: GithubIcon,    url: '#', label: 'GitHub' },
  { icon: InstagramIcon, url: '#', label: 'Instagram' },
  { icon: LinkedinIcon,  url: '#', label: 'LinkedIn' },
  { icon: TwitterIcon,   url: '#', label: 'Twitter' },
];

// Reduced quick links — only the most essential destinations
const quickLinks = [
  { label: 'Projects',  href: '#projects' },
  { label: 'Events',    href: '#events' },
  { label: 'Team',      href: '#team' },
  { label: 'Register',  href: '#register' },
  { label: 'Contact',   href: '#contact' },
];

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Full-width gradient top accent line */}
      <div className="footer__glow-line" />

      <div className="container footer__inner">
        {/* ── Brand column ── */}
        <div className="footer__brand">
          <div className="footer__logo-row">
            <img src="/SDC.png" alt="SDC Logo" className="footer__logo" />
            <div>
              <div className="footer__brand-name">SDC</div>
              <div className="footer__brand-sub">Software Development Club</div>
            </div>
          </div>
          <p className="footer__brand-desc">
            A community of passionate developers at Karpagam College of Engineering.
            Building the future, one line of code at a time.
          </p>
          <div className="footer__socials">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <a key={label} href={url} className="footer__social" title={label} aria-label={label}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* ── Quick links column ── */}
        <div className="footer__links-col">
          <h4 className="footer__col-title">Quick Links</h4>
          <ul className="footer__links">
            {quickLinks.map(l => (
              <li key={l.href}>
                <button className="footer__link" onClick={() => scrollTo(l.href)}>
                  <span className="footer__link-arrow">›</span>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Contact column ── */}
        <div className="footer__links-col">
          <h4 className="footer__col-title">Contact</h4>
          <div className="footer__contact-list">
            <a href="mailto:sdc@kce.ac.in" className="footer__contact-item footer__contact-link">
              <Mail size={14} className="footer__contact-icon" />
              sdc@kce.ac.in
            </a>
            <a href="tel:+914224382001" className="footer__contact-item footer__contact-link">
              <Phone size={14} className="footer__contact-icon" />
              +91 422 438 2001
            </a>
            <p className="footer__contact-item">
              <MapPin size={14} className="footer__contact-icon" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Karpagam College of Engineering,<br />Coimbatore – 641 032</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Software Development Club · KCE. All rights reserved.
          </p>
          <p className="footer__made">
            Made with <Heart size={12} fill="currentColor" className="footer__heart" /> by SDC Members
          </p>
        </div>
      </div>
    </footer>
  );
}
