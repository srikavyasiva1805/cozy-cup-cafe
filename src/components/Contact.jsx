import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    // Simulate API request delay
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      // Clear success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="contact-section">
      <span className="hero-subtitle" style={{ display: 'block', textAlign: 'center' }}>
        Reach Out
      </span>
      <h2>Contact & Visit Us</h2>

      <div className="contact-grid">
        {/* Contact Form */}
        <div className="contact-form-container">
          <h3 className="contact-form-title">Send a Message</h3>
          <p className="contact-form-subtitle">
            We would love to hear from you. Fill out the form below and we will get back to you shortly.
          </p>

          {isSubmitted && (
            <div className="contact-success">
              <CheckCircle size={20} />
              <span>Thank you! Your message has been sent successfully.</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="John Doe"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                placeholder="john@example.com"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-control"
                placeholder="Feedback, reservation, catering, etc."
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-control"
                rows="5"
                placeholder="Type your message here..."
                required
                disabled={loading}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', gap: '0.5rem' }}
              disabled={loading}
            >
              {loading ? 'Sending...' : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact Details & Map */}
        <div className="contact-details">
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <MapPin size={22} />
              </div>
              <div className="contact-info-content">
                <h4>Our Location</h4>
                <p>123 Espresso Boulevard, Coffee District, NY 10001</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <Phone size={22} />
              </div>
              <div className="contact-info-content">
                <h4>Phone Number</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <Mail size={22} />
              </div>
              <div className="contact-info-content">
                <h4>Email Address</h4>
                <p>hello@cozycupcafe.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <Clock size={22} />
              </div>
              <div className="contact-info-content">
                <h4>Opening Hours</h4>
                <p>Mon - Fri: 7:00 AM - 7:00 PM</p>
                <p>Sat - Sun: 8:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

          {/* Interactive Map Mockup */}
          <div className="map-container">
            <div className="map-mockup">
              <MapPin size={36} fill="var(--accent-gold-alpha)" className="map-mockup-pin" />
              <h5>Find Us on Google Maps</h5>
              <p>123 Espresso Boulevard, Coffee District, NY</p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-secondary"
                style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
