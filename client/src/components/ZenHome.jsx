import React from 'react';
import { ArrowRight, Mouse, Gamepad2, Keyboard, Headphones, ShoppingCart, Zap } from 'lucide-react';

const categories = [
  { name: 'Mice', icon: Mouse },
  { name: 'Controllers', icon: Gamepad2 },
  { name: 'Keyboards', icon: Keyboard },
  { name: 'Audio', icon: Headphones }
];

export default function ZenHome({ onBrowse, onSelectCategory, cartCount, subtotal, onViewCart }) {
  return (
    <div className="zen-container">
      <section className="zen-hero">
        <div>
          <div className="zen-kicker">GAMING ESSENTIALS</div>
          <h1 className="zen-hero-title">Good gear.<br />Less noise.</h1>
          <p className="zen-hero-sub">
            Mice, controllers, keyboards, and headsets for a gaming setup that works for you.
          </p>
          <button className="zen-primary-btn" onClick={onBrowse}>
            Browse catalog <ArrowRight size={16} />
          </button>
        </div>
        <div style={{ position: 'relative', width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.7 }}>
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle cx="110" cy="110" r="92" fill="none" stroke="#c4b5fd" strokeWidth="1" />
            <circle cx="110" cy="110" r="64" fill="none" stroke="#c4b5fd" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="10" y1="110" x2="210" y2="110" stroke="#ddd6fe" strokeWidth="1" />
            <line x1="110" y1="10" x2="110" y2="210" stroke="#ddd6fe" strokeWidth="1" />
          </svg>
          <Zap size={78} fill="#d8b4fe" color="#a78bfa" style={{ position: 'absolute', opacity: 0.65 }} />
        </div>
      </section>

      <h2 className="zen-section-title">Shop by category</h2>
      <div className="zen-cat-grid">
        {categories.map(({ name, icon: Icon }) => (
          <button key={name} className="zen-cat-card" onClick={() => onSelectCategory(name)}>
            <Icon size={18} color="#334155" /> {name}
          </button>
        ))}
      </div>

      <div className="zen-cart-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ShoppingCart size={18} color="#475569" />
          <div>
            <div style={{ fontSize: 12, color: '#64748b' }}>Cart preview · {cartCount} items</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>${subtotal.toFixed(2)} <span style={{ fontSize: 13, fontWeight: 500, color: '#64748b' }}>subtotal</span></div>
          </div>
        </div>
        <button className="zen-primary-btn" onClick={onViewCart}>
          View cart <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
