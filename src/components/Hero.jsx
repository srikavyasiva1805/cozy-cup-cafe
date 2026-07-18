import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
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
    <header id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Welcome to Cozy Cup Cafe</span>
          <h1 className="hero-title">
            Where Every Cup Tells a <span>Beautiful Story</span>
          </h1>
          <p className="hero-description">
            Experience the art of artisanal roasting. Crafted by coffee enthusiasts, 
            poured with passion, and served in a warm atmosphere designed for connection.
          </p>
          <div className="hero-buttons">
            <a 
              href="#menu" 
              className="btn btn-primary"
              onClick={(e) => handleScrollTo(e, 'menu')}
            >
              Explore Menu <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </a>
            <a 
              href="#about" 
              className="btn btn-secondary"
              onClick={(e) => handleScrollTo(e, 'about')}
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
      <div className="hero-background">
        <img 
          src="/cafe_hero_banner.png" 
          alt="Cozy modern coffee shop interior with warm lighting" 
          className="hero-img"
        />
      </div>
    </header>
  );
}
