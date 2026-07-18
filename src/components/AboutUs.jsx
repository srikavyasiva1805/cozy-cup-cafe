import React from 'react';
import { Flame, Leaf, Smile, Award } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        {/* Images Grid */}
        <div className="about-images">
          <div className="about-img-container about-img-main">
            <img 
              src="/cafe_hero_banner.png" 
              alt="Our cafe interior" 
              className="about-img"
            />
          </div>
          <div className="about-img-container about-img-sub">
            <img 
              src="/menu_coffee.png" 
              alt="Specialty latte art cup" 
              className="about-img"
            />
          </div>
          <div className="about-badge">
            <span className="about-badge-number">14+</span>
            <span className="about-badge-text">Years of Brew</span>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="about-content">
          <span className="hero-subtitle">Our Story</span>
          <h2 className="about-form-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            We Brew Passion & Craft Happiness
          </h2>
          <p className="about-accent">
            "Every morning starts with a fresh bean, a warm steam, and a greeting smile."
          </p>
          <p className="about-text">
            Established in 2012, Cozy Cup Cafe was born out of a simple love for excellent coffee 
            and community. We select only the finest single-origin organic beans, roasted in small 
            batches daily to ensure that every cup we serve delivers peak flavor profile and aroma.
          </p>
          <p className="about-text" style={{ marginBottom: '2.5rem' }}>
            Whether you're looking for a quiet space to read, a comfortable spot to catch up with 
            friends, or simply a quick cup of exceptional coffee, we offer a welcoming retreat.
          </p>

          <div className="about-features">
            <div className="about-feature">
              <div className="about-feature-icon">
                <Flame size={20} />
              </div>
              <div className="about-feature-content">
                <h4 className="about-feature-title">Artisanal Roasting</h4>
                <p className="about-feature-desc">Roasted in-house weekly to seal rich profiles.</p>
              </div>
            </div>

            <div className="about-feature">
              <div className="about-feature-icon">
                <Leaf size={20} />
              </div>
              <div className="about-feature-content">
                <h4 className="about-feature-title">100% Organic Beans</h4>
                <p className="about-feature-desc">Sustainably sourced from fair-trade farms.</p>
              </div>
            </div>

            <div className="about-feature">
              <div className="about-feature-icon">
                <Smile size={20} />
              </div>
              <div className="about-feature-content">
                <h4 className="about-feature-title">Cozy Ambience</h4>
                <p className="about-feature-desc">A comfortable layout with soft music and free Wi-Fi.</p>
              </div>
            </div>

            <div className="about-feature">
              <div className="about-feature-icon">
                <Award size={20} />
              </div>
              <div className="about-feature-content">
                <h4 className="about-feature-title">Expert Baristas</h4>
                <p className="about-feature-desc">Crafted with precision by certified professionals.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
