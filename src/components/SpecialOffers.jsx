import React from 'react';
import { Percent, Coffee } from 'lucide-react';

export default function SpecialOffers() {
  return (
    <section id="offers" className="section-dark">
      <div className="section-inner">
        <span className="hero-subtitle" style={{ display: 'block', textAlign: 'center' }}>
          Limited Time Promotions
        </span>
        <h2 style={{ color: '#fff' }}>Our Seasonal Special Offers</h2>

        <div className="offers-grid">
          {/* Offer 1 */}
          <div className="offer-card offer-card-1">
            <div className="offer-content">
              <span className="offer-tag">Afternoon Delight</span>
              <h3 className="offer-title">Cozy Happy Hour</h3>
              <p className="offer-desc">
                Unwind in the afternoon. Enjoy 20% off on all espresso-based hot or cold 
                beverages from 2:00 PM to 5:00 PM, Monday through Thursday.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Percent size={18} style={{ color: 'var(--accent-gold)' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted-light)' }}>
                  Excludes bakery items. Cannot be combined with other offers.
                </span>
              </div>
              <div>
                <span className="offer-code">PROMO CODE: HAPPYHOUR</span>
              </div>
            </div>
          </div>

          {/* Offer 2 */}
          <div className="offer-card offer-card-2">
            <div className="offer-content">
              <span className="offer-tag">Breakfast Special</span>
              <h3 className="offer-title">The Perfect Match</h3>
              <p className="offer-desc">
                Kickstart your day. Get any specialty Latte paired with a freshly baked 
                French Butter Croissant for only $7.50, available daily until 11:00 AM.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Coffee size={18} />
                <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                  Available for dine-in or takeaway order.
                </span>
              </div>
              <div>
                <span className="offer-code">PROMO CODE: MORNINGCOMBO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
