import React from 'react';
import { ArrowRight, Mouse, Gamepad2, Keyboard, Headphones, ShoppingCart, Zap } from 'lucide-react';

const categories = [
  { name: 'Mice', icon: Mouse },
  { name: 'Controllers', icon: Gamepad2 },
  { name: 'Keyboards', icon: Keyboard },
  { name: 'Audio', icon: Headphones }
];

export default function ArcadeHome({ onBrowse, onSelectCategory, cartCount, subtotal, onViewCart }) {
  return (
    <div className="arcade-container">
      <section className="arcade-hero">
        <div>
          <div className="arcade-kicker">BUY → EARN → REDEEM</div>
          <h1 className="arcade-hero-title">
            <span style={{ color: '#f8fafc' }}>Gear up.</span><br />
            <span style={{ color: '#00e5ff' }}>Game on.</span>
          </h1>
          <p className="arcade-hero-sub">
            Upgrade your setup, earn Volts, and redeem 1,000 Volts for 10% off.
          </p>
          <button className="arcade-cyan-btn" onClick={onBrowse}>
            Browse catalog <ArrowRight size={15} />
          </button>
        </div>
        <div style={{ position: 'relative', width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle cx="110" cy="110" r="90" fill="none" stroke="rgba(167,139,250,0.45)" strokeWidth="1" />
            <circle cx="110" cy="110" r="62" fill="none" stroke="rgba(167,139,250,0.4)" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(167,139,250,0.25)" strokeWidth="1" />
            <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(167,139,250,0.25)" strokeWidth="1" />
          </svg>
          <Zap size={78} fill="#7c3aed" color="#a78bfa" style={{ position: 'absolute', opacity: 0.75 }} />
        </div>
      </section>

      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Shop by category</h2>
      <div className="arcade-cat-grid">
        {categories.map(({ name, icon: Icon }) => (
          <button key={name} className="arcade-cat-card" onClick={() => onSelectCategory(name)}>
            <Icon size={17} color="#00e5ff" /> {name}
          </button>
        ))}
      </div>

      <div className="arcade-cart-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ShoppingCart size={18} color="#22d3ee" />
          <div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Cart preview · {cartCount} items</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>${subtotal.toFixed(2)} <span style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8' }}>subtotal</span></div>
          </div>
        </div>
        <button className="arcade-purple-btn" onClick={onViewCart}>
          View cart <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
