import React, { useState } from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const MENU_ITEMS = [
  {
    id: 1,
    category: 'coffee',
    title: 'Cozy Vanilla Latte',
    price: '$4.95',
    desc: 'Creamy double shot espresso with velvety steamed milk, infused with house-made vanilla bean syrup.',
    image: '/menu_coffee.png',
    badge: 'Best Seller',
    rating: 4.9
  },
  {
    id: 2,
    category: 'coffee',
    title: 'Specialty Cold Brew',
    price: '$5.50',
    desc: 'Slow-steeped for 18 hours in cold filtered water, yielding a smooth, full-bodied coffee with low acidity.',
    image: '/menu_coffee.png',
    badge: 'Trending',
    rating: 4.9
  },
  {
    id: 3,
    category: 'coffee',
    title: 'Double Espresso Pull',
    price: '$3.25',
    desc: 'Bold, complex, and intense pull with a dense, golden-brown crema from single-origin beans.',
    image: '/menu_coffee.png',
    badge: '',
    rating: 4.8
  },
  {
    id: 4,
    category: 'tea',
    title: 'Blooming Jasmine Green',
    price: '$4.75',
    desc: 'Premium organic green tea leaves hand-tied around a jasmine flower that unfurls beautifully in water.',
    image: '/menu_tea.png',
    badge: 'New',
    rating: 4.7
  },
  {
    id: 5,
    category: 'tea',
    title: 'Classic Spiced Chai Latte',
    price: '$5.10',
    desc: 'A comforting blend of organic black tea, cinnamon, cardamom, ginger, and honey, steamed with milk.',
    image: '/menu_tea.png',
    badge: 'Popular',
    rating: 4.8
  },
  {
    id: 6,
    category: 'snacks',
    title: 'Classic Butter Croissant',
    price: '$3.95',
    desc: 'Warm, flaky, multi-layered French pastry baked fresh daily in-house using pure European butter.',
    image: '/menu_snack.png',
    badge: 'Fresh Daily',
    rating: 4.8
  },
  {
    id: 7,
    category: 'snacks',
    title: 'Avocado Sourdough Toast',
    price: '$7.95',
    desc: 'Toasted organic sourdough topped with crushed ripe avocado, heirloom cherry tomatoes, and microgreens.',
    image: '/menu_snack.png',
    badge: 'Healthy Choice',
    rating: 4.7
  },
  {
    id: 8,
    category: 'desserts',
    title: 'Double Chocolate Fudge Cake',
    price: '$6.50',
    desc: 'Decadent, rich chocolate sponge layered with thick dark fudge icing and topped with a fresh raspberry.',
    image: '/menu_dessert.png',
    badge: 'Best Seller',
    rating: 4.9
  },
  {
    id: 9,
    category: 'desserts',
    title: 'Raspberry French Macarons',
    price: '$5.25',
    desc: 'Four delicate, light-as-air almond flour cookies filled with sweet and tangy raspberry coulis.',
    image: '/menu_dessert.png',
    badge: 'Elegant',
    rating: 4.6
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'tea', label: 'Tea' },
    { id: 'snacks', label: 'Snacks' },
    { id: 'desserts', label: 'Desserts' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <section id="menu" className="menu-section">
      <span className="hero-subtitle" style={{ display: 'block', textAlign: 'center' }}>
        Freshly Prepared
      </span>
      <h2>Browse Our Delicious Menu</h2>

      {/* Floating Cart Indicator */}
      {cartCount > 0 && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: 'var(--accent-gold)',
          color: '#fff',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontWeight: '600',
          animation: 'fadeInUp 0.3s ease-out'
        }}>
          <ShoppingCart size={20} />
          <span>{cartCount} {cartCount === 1 ? 'item' : 'items'} ordered</span>
        </div>
      )}

      {/* Category Tabs */}
      <ul className="menu-tabs">
        {categories.map(cat => (
          <li key={cat.id}>
            <button
              onClick={() => setActiveCategory(cat.id)}
              className={`menu-tab ${activeCategory === cat.id ? 'menu-tab-active' : ''}`}
            >
              {cat.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Grid Menu Cards */}
      <div className="menu-grid">
        {filteredItems.map(item => (
          <article className="menu-card" key={item.id}>
            <div className="menu-card-img-wrapper">
              <img 
                src={item.image} 
                alt={item.title} 
                className="menu-card-img"
              />
              {item.badge && (
                <span className="menu-card-badge">{item.badge}</span>
              )}
            </div>

            <div className="menu-card-content">
              <div className="menu-card-header">
                <h3 className="menu-card-title">{item.title}</h3>
                <span className="menu-card-price">{item.price}</span>
              </div>
              <p className="menu-card-desc">{item.desc}</p>
              
              <div className="menu-card-footer">
                <div className="menu-card-rating">
                  <Star size={16} fill="currentColor" />
                  <span>{item.rating}</span>
                </div>
                <button 
                  className="menu-card-btn"
                  onClick={handleAddToCart}
                >
                  Order Now
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
