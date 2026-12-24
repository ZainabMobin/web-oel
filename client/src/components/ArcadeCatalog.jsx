import React from 'react';
import { Search, Zap, Shield, Target, Wallet, ShoppingCart, ArrowRight } from 'lucide-react';
import ProductArt from './ProductArt';

const categories = ['Mice', 'Controllers', 'Keyboards', 'Audio'];

export default function ArcadeCatalog({
  products,
  category,
  setCategory,
  search,
  setSearch,
  onAddToCart,
  user,
  useVolts,
  setUseVolts,
  cartCount,
  subtotal,
  discount,
  total,
  onViewCart,
  toast
}) {
  return (
    <div className="arcade-container">
      <div className="arcade-banner">
        <div>
          <div className="arcade-kicker">⚡ BUY → EARN → REDEEM</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginBottom: 4 }}>Gaming Gear Catalog</h1>
          <p style={{ fontSize: 13, color: '#cbd5e1' }}>
            Earn Volts on every purchase. Redeem 1,000 Volts for <strong style={{ color: '#00e5ff' }}>10% off</strong>.
          </p>
        </div>
        <Zap size={60} color="#7c3aed" style={{ opacity: 0.75 }} />
      </div>

      <div className="arcade-filter-bar">
        <div className="arcade-search">
          <Search size={16} color="#94a3b8" />
          <input
            type="text"
            placeholder="Search gaming gear..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`arcade-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(category === cat ? 'All' : cat)}
          >
            {cat}
          </button>
        ))}
        <div className="arcade-bonus-tag">⚡ BONUS: Buy 2+ · +200 Volts</div>
      </div>

      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>
        Gear Drops <span style={{ background: '#1e293b', padding: '2px 8px', borderRadius: 6, fontSize: 11, color: '#94a3b8', marginLeft: 6 }}>{products.length}</span>
      </div>

      <div className="arcade-catalog-layout">
        <div className="arcade-drops-grid">
          {products.map((p) => (
            <div key={p._id} className="arcade-card">
              <div className="arcade-card-img">
                <span className={`arcade-badge badge-${p.badgeType}`}>{p.badge}</span>
                <ProductArt type={p.imageType} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{p.stockStatus}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="arcade-price" style={{ fontWeight: 800, fontSize: 16 }}>${p.price.toFixed(2)}</span>
                <span className="arcade-volts-tag">⚡ +{p.voltsReward} VOLTS</span>
              </div>
              <button className="arcade-cyan-btn" onClick={() => onAddToCart(p)}>
                <Zap size={14} fill="#06131f" /> Add to Cart
              </button>
            </div>
          ))}
        </div>

        <aside className="arcade-side-panel">
          <div className="arcade-widget">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
              <Wallet size={14} color="#a78bfa" /> Your Volt Wallet
            </div>
            <div className="arcade-price" style={{ fontSize: 32, fontWeight: 800, color: '#00e5ff' }}>
              {user.volts.toLocaleString()}{' '}
              <span style={{ fontSize: 14, color: '#f8fafc', fontWeight: 600, fontFamily: 'var(--font-body)' }}>Volts</span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={useVolts}
                disabled={user.volts < 1000}
                onChange={(e) => setUseVolts(e.target.checked)}
                style={{ accentColor: '#00e5ff', width: 16, height: 16 }}
              />
              Use 1,000 Volts
            </label>
            <div style={{ fontSize: 12, color: '#22d3ee', fontWeight: 700, marginTop: 6 }}>
              Save <span className="arcade-price">${discount.toFixed(2)}</span>
            </div>
          </div>

          <div className="arcade-widget">
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Order Summary</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>
              <span>Original price</span><span className="arcade-price">${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#22d3ee', marginBottom: 10 }}>
              <span>Discount (10%)</span><span className="arcade-price">-${discount.toFixed(2)}</span>
            </div>
            <div style={{ borderTop: '1px solid #334155', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15 }}>
              <span>Total</span><span className="arcade-price">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="arcade-widget">
            <div style={{ fontWeight: 700, fontSize: 13 }}>Loyalty Badges</div>
            <div className="arcade-badges-row">
              <div className="arcade-badge-tile">
                <div style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid #f59e0b', padding: 8, borderRadius: 8 }}><Zap size={16} color="#fbbf24" /></div>
                <span>First Spark</span>
              </div>
              <div className="arcade-badge-tile">
                <div style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid #8b5cf6', padding: 8, borderRadius: 8 }}><Shield size={16} color="#c4b5fd" /></div>
                <span>Power Buyer</span>
              </div>
              <div className="arcade-badge-tile">
                <div style={{ background: 'rgba(0,229,255,0.12)', border: '1px solid #00e5ff', padding: 8, borderRadius: 8 }}><Target size={16} color="#22d3ee" /></div>
                <span>Discount Hunter</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="arcade-cart-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ShoppingCart size={18} color="#22d3ee" />
          <div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Cart preview · {cartCount} items</div>
            <div className="arcade-price" style={{ fontSize: 18, fontWeight: 800 }}>
              ${subtotal.toFixed(2)}{' '}
              <span style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8', fontFamily: 'var(--font-body)' }}>subtotal</span>
            </div>
          </div>
        </div>
        <button className="arcade-purple-btn" onClick={onViewCart}>
          View cart <ArrowRight size={15} />
        </button>
      </div>

      <div className="arcade-toast">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Zap size={18} color="#00e5ff" />
          <div>
            <div style={{ fontWeight: 700, color: '#f8fafc' }}>{toast || '+220 Volts Earned!'}</div>
            <div style={{ color: '#94a3b8', fontSize: 11 }}>10% off is available at checkout</div>
          </div>
        </div>
        <span style={{ border: '1px solid #334155', padding: '2px 7px', borderRadius: 5, fontSize: 10, color: '#94a3b8' }}>PREVIEW</span>
      </div>
    </div>
  );
}