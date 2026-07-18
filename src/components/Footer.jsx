import React, { useState } from 'react';
import { Coffee, ArrowRight, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-column">
          <a href="#home" className="logo-link" style={{ color: '#fff' }} onClick={(e) => handleScrollTo(e, 'home')}>
            <Coffee size={28} className="logo-icon" style={{ color: 'var(--accent-gold)' }} />
            Cozy<span>Cup</span>
          </a>
          <p className="footer-logo-desc">
            Serving fresh, organically-sourced, and expert-roasted specialty coffee and mouthwatering pastries in a warm environment.
          </p>
          <ul className="social-links">
            <li className="social-link">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </li>
            <li className="social-link">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </li>
            <li className="social-link">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li className="footer-link">
              <a href="#home" onClick={(e) => handleScrollTo(e, 'home')}>Home</a>
            </li>
            <li className="footer-link">
              <a href="#about" onClick={(e) => handleScrollTo(e, 'about')}>About Us</a>
            </li>
            <li className="footer-link">
              <a href="#menu" onClick={(e) => handleScrollTo(e, 'menu')}>Special Menu</a>
            </li>
            <li className="footer-link">
              <a href="#offers" onClick={(e) => handleScrollTo(e, 'offers')}>Offers</a>
            </li>
            <li className="footer-link">
              <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact/Services Column */}
        <div className="footer-column">
          <h3>Support</h3>
          <ul className="footer-links">
            <li className="footer-link"><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Reservation</a></li>
            <li className="footer-link"><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Private Events</a></li>
            <li className="footer-link"><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Catering</a></li>
            <li className="footer-link"><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Careers</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p className="footer-newsletter-text">
            Subscribe to receive updates on our seasonal single-origin releases and secret offers.
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder={subscribed ? "Subscribed!" : "Your email address"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
              disabled={subscribed}
            />
            <button 
              type="submit" 
              className="newsletter-btn"
              aria-label="Subscribe to newsletter"
              disabled={subscribed}
            >
              <ArrowRight size={18} />
            </button>
          </form>
          {subscribed && (
            <p style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Mail size={12} /> Successfully subscribed! Check your inbox.
            </p>
          )}
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Cozy Cup Cafe. All rights reserved.</p>
        <ul className="footer-bottom-links">
          <li><a href="#privacy">Privacy Policy</a></li>
          <li><a href="#terms">Terms of Service</a></li>
        </ul>
      </div>
    </footer>
  );
}
