import React from 'react';
import { Search, ShoppingCart, ArrowRight } from 'lucide-react';
import ProductArt from './ProductArt';

const categories = ['All', 'Mice', 'Controllers', 'Keyboards', 'Audio'];

export default function ZenCatalog({
  products,
  category,
  setCategory,
  search,
  setSearch,
  onAddToCart,
  cartCount,
  subtotal,
  onViewCart
}) {
  return (
    <div className="zen-container">
      <div className="zen-kicker">SHOP THE SETUP</div>
      <h1 style={{ fontSize: 34, fontWeight: 800, marginBottom: 6 }}>Gaming Gear Catalog</h1>
      <p style={{ color: '#475569', fontSize: 14, marginBottom: 18 }}>
        Everyday peripherals for PC and console play.
      </p>

      <div className="zen-search">
        <Search size={17} color="#94a3b8" />
        <input
          type="text"
          placeholder="Search gaming gear..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="zen-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`zen-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {products.map((p) => (
        <div key={p._id} className="zen-product-row">
          <div className="zen-product-left">
            <div className="zen-thumb">
              <ProductArt type={p.imageType} size="thumb" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
              <div style={{ fontSize: 12, marginTop: 4, color: p.stockStatus === 'Low stock' ? '#b45309' : '#15803d', fontWeight: 600 }}>
                ● {p.stockStatus}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div className="zen-price" style={{ fontWeight: 700, fontSize: 15 }}>${p.price.toFixed(2)}</div>
            <button className="zen-add-btn" onClick={() => onAddToCart(p)}>Add to Cart</button>
          </div>
        </div>
      ))}

      <div className="zen-cart-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ShoppingCart size={18} color="#475569" />
          <div>
            <div style={{ fontSize: 12, color: '#64748b' }}>Cart preview · {cartCount} items</div>
            <div className="zen-price" style={{ fontSize: 18, fontWeight: 700 }}>
              ${subtotal.toFixed(2)}{' '}
              <span style={{ fontSize: 13, fontWeight: 500, color: '#64748b', fontFamily: 'var(--font-body)' }}>subtotal</span>
            </div>
          </div>
        </div>
        <button className="zen-primary-btn" onClick={onViewCart}>
          View cart <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}