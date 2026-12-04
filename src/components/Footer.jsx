import { Heart, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from './BrandIcons';
import siteData from '../data/data.json';
import { scrollToId } from '../utils/scroll';
import './Footer.css';

const { contactInfo, socialLinks } = siteData;

const socialItems = [
  { icon: GithubIcon,    url: socialLinks.github,    label: 'GitHub' },
  { icon: InstagramIcon, url: socialLinks.instagram,  label: 'Instagram' },
  { icon: LinkedinIcon,  url: socialLinks.linkedin,   label: 'LinkedIn' },
  { icon: TwitterIcon,   url: socialLinks.twitter,    label: 'Twitter' },
].filter(s => s.url && s.url.trim() !== '');

const quickLinks = [
  { label: 'Why SDC',   href: '#why-sdc' },
  { label: 'About',     href: '#about' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Events',    href: '#events' },
  { label: 'Team',      href: '#team' },
  { label: 'Contact',   href: '#contact' },
];

export default function Footer({ onOpenRegister }) {
  const scrollTo = (href) => {
    scrollToId(href);
  };

  return (
    <footer className="footer">
      {/* Gradient top border */}
      <div className="footer__top-line" />

      <div className="container">
        {/* ── Top CTA strip ── */}
        {onOpenRegister && (
          <div className="footer__cta-strip">
            <div>
              <h3 className="footer__cta-title">Ready to build something impactful?</h3>
              <p className="footer__cta-sub">
                Join 200+ student developers, designers, and innovators at KCE.
              </p>
            </div>
            <button type="button" className="btn-primary footer__cta-btn" onClick={onOpenRegister}>
              Join SDC Now <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ── Main footer body ── */}
        <div className="footer__body">

          {/* Brand block */}
          <div className="footer__brand">
            <div className="footer__logo-wrap">
              <img src="/SDC-small.png" alt="SDC Logo" className="footer__logo" />
              <div>
                <div className="footer__brand-name">SDC</div>
                <div className="footer__brand-tagline">Software Development Club</div>
              </div>
            </div>
            <p className="footer__brand-desc">
              A community of passionate developers at<br />
              Karpagam College of Engineering, Coimbatore.
            </p>
            {/* Socials */}
            <div className="footer__socials">
              {socialItems.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  className="footer__social"
                  title={label}
                  aria-label={label}
                  target={url.startsWith('http') ? '_blank' : undefined}
                  rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className="footer__nav">
            <h4 className="footer__col-title">Navigation</h4>
            <div className="footer__nav-grid">
              {quickLinks.map(l => (
                <button key={l.href} className="footer__nav-link" onClick={() => scrollTo(l.href)}>
                  <span className="footer__nav-arrow">›</span>
                  {l.label}
                </button>
              ))}
              {onOpenRegister && (
                <button className="footer__nav-link" onClick={onOpenRegister}>
                  <span className="footer__nav-arrow">›</span>
                  Join SDC
                </button>
              )}
            </div>
          </div>

          {/* Contact info */}
          <div className="footer__contact">
            <h4 className="footer__col-title">Reach Us</h4>
            <div className="footer__contact-list">
              <a href={`mailto:${contactInfo.email}`} className="footer__contact-row">
                <Mail size={13} className="footer__contact-icon" />
                <span>{contactInfo.email}</span>
              </a>

              {contactInfo.phoneNumbers.map((num, i) => (
                <a key={i} href={`tel:${num.replace(/\s/g, '')}`} className="footer__contact-row">
                  <Phone size={13} className="footer__contact-icon" />
                  <span>{num}</span>
                </a>
              ))}

              <div className="footer__contact-row footer__contact-row--plain">
                <MapPin size={13} className="footer__contact-icon" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>{contactInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Software Development Club · KCE. All rights reserved.
          </p>
          <p className="footer__made">
            Made with <Heart size={11} fill="currentColor" className="footer__heart" /> by SDC Members
          </p>
        </div>
      </div>
    </footer>
  );
}
