import React from 'react';
import { ArrowRight, Mouse, Gamepad2, Keyboard, Headphones, ShoppingCart, Zap } from 'lucide-react';

const categories = [
  { name: 'Mice', icon: Mouse },
  { name: 'Controllers', icon: Gamepad2 },
  { name: 'Keyboards', icon: Keyboard },
  { name: 'Audio', icon: Headphones }
];

export default function ArcadeHome({ onBrowse, onSelectCategory, cartCount = 0, subtotal = 0, onViewCart }) {
  return (
    <div className="arcade-container">
      <section className="arcade-hero">
        <div className="arcade-hero-content">
          <div className="arcade-kicker">BUY → EARN → REDEEM</div>
          <h1 className="arcade-hero-title">
            <span className="text-light">Gear up.</span><br />
            <span className="text-cyan">Game on.</span>
          </h1>
          <p className="arcade-hero-sub">
            Upgrade your setup, earn Volts, and redeem 1,000 Volts for 10% off.
          </p>
          <button className="arcade-cyan-btn" onClick={onBrowse}>
            Browse catalog <ArrowRight size={15} />
          </button>
        </div>

        <div className="hero-graphic arcade-graphic">
          <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true">
            <circle cx="110" cy="110" r="90" fill="none" stroke="rgba(167,139,250,0.45)" strokeWidth="1" />
            <circle cx="110" cy="110" r="62" fill="none" stroke="rgba(167,139,250,0.4)" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(167,139,250,0.25)" strokeWidth="1" />
            <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(167,139,250,0.25)" strokeWidth="1" />
          </svg>
          <Zap size={78} className="arcade-zap-icon" />
        </div>
      </section>

      <h2 className="arcade-section-title">Shop by category</h2>
      <div className="arcade-cat-grid">
        {categories.map(({ name, icon: Icon }) => (
          <button key={name} className="arcade-cat-card" onClick={() => onSelectCategory(name)}>
            <Icon size={17} className="arcade-cat-icon" />
            <span>{name}</span>
          </button>
        ))}
      </div>

      <div className="arcade-cart-bar">
        <div className="cart-preview-info">
          <ShoppingCart size={18} className="arcade-cart-icon" />
          <div>
            <div className="arcade-cart-meta">
              Cart preview · {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </div>
            <div className="arcade-cart-total">
              ${subtotal.toFixed(2)} <span className="arcade-cart-subtotal-label">subtotal</span>
            </div>
          </div>
        </div>
        <button className="arcade-purple-btn" onClick={onViewCart}>
          View cart <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}