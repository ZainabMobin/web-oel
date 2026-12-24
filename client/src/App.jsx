import React, { useEffect, useState } from 'react';
import { Zap, ShoppingCart } from 'lucide-react';
import ZenHome from './components/ZenHome';
import ZenCatalog from './components/ZenCatalog';
import ZenCheckoutModal from './components/ZenCheckoutModal';
import ArcadeHome from './components/ArcadeHome';
import ArcadeCatalog from './components/ArcadeCatalog';
import ArcadeCheckoutModal from './components/ArcadeCheckoutModal';

const defaultProducts = [
  { _id: '1', name: 'Pulse Wireless Gaming Mouse', category: 'Mice', price: 85, stockStatus: 'In stock', voltsReward: 170, badge: 'HOT DEAL', badgeType: 'amber', imageType: 'mouse' },
  { _id: '2', name: 'Nova Wireless Controller', category: 'Controllers', price: 42, stockStatus: 'In stock', voltsReward: 85, badge: 'PLAYER PICK', badgeType: 'purple', imageType: 'controller' },
  { _id: '3', name: 'Shift 75 Mechanical Keyboard', category: 'Keyboards', price: 60, stockStatus: 'In stock', voltsReward: 120, badge: 'FLASH BONUS', badgeType: 'cyan', imageType: 'keyboard' },
  { _id: '4', name: 'Echo Wireless Gaming Headset', category: 'Audio', price: 110, stockStatus: 'Low stock', voltsReward: 220, badge: 'VOLT BOOST', badgeType: 'violet', imageType: 'headset' }
];

export default function App() {
  const [mode, setMode] = useState('zen'); // 'zen' | 'arcade'
  const [page, setPage] = useState('home'); // 'home' | 'catalog'
  const [products, setProducts] = useState(defaultProducts);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([
    { ...defaultProducts[0], qty: 1 },
    { ...defaultProducts[1], qty: 1 }
  ]);
  const [user, setUser] = useState({
    name: 'Demo Student',
    volts: 1250,
    badges: ['First Spark', 'Power Buyer', 'Discount Hunter']
  });
  const [useVolts, setUseVolts] = useState(true);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState('+220 Volts Earned!');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (data && data.length) setProducts(data); })
      .catch(() => {});
    fetch('/api/user')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (data && typeof data.volts === 'number') setUser(data); })
      .catch(() => {});
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = mode === 'arcade' && useVolts && user.volts >= 1000 ? +(subtotal * 0.10).toFixed(2) : 0;
  const total = +(subtotal - discount).toFixed(2);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i._id === product._id);
      if (exists) return prev.map((i) => (i._id === product._id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(`+${product.voltsReward} Volts Added!`);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i._id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((i) => i._id !== id));

  const handleCheckout = async () => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, useVolts: mode === 'arcade' && useVolts, mode })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setToast(`Order placed! +${data.order.earnedVolts} Volts`);
      }
    } catch {
      const earned = cart.reduce((s, i) => s + i.voltsReward * i.qty, 0) + (cartCount >= 2 ? 200 : 0);
      const spent = mode === 'arcade' && useVolts && user.volts >= 1000 ? 1000 : 0;
      setUser((prev) => ({ ...prev, volts: prev.volts - spent + earned }));
      setToast(`Order placed! +${earned} Volts`);
    }
    setCart([]);
    setCheckoutOpen(false);
  };

  const selectCategoryFromHome = (cat) => {
    setCategory(cat);
    setPage('catalog');
  };

  if (mode === 'zen') {
    return (
      <div className="zen-shell">
        <header className="zen-topbar">
          <div className="zen-brand" style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>
            <Zap size={20} fill="#0f172a" color="#0f172a" /> VoltFlow
          </div>
          <div className="zen-controls">
            <div className="zen-mode-toggle">
              <button className="zen-mode-btn active" onClick={() => setMode('zen')}>Zen</button>
              <button className="zen-mode-btn" onClick={() => setMode('arcade')}>Arcade</button>
            </div>
            <button className="zen-cart-pill" onClick={() => setCheckoutOpen(true)}>
              <ShoppingCart size={16} /> {cartCount}
            </button>
          </div>
        </header>

        <nav className="zen-subnav">
          <button className={`zen-tab ${page === 'home' ? 'active' : ''}`} onClick={() => setPage('home')}>Home</button>
          <button className={`zen-tab ${page === 'catalog' ? 'active' : ''}`} onClick={() => setPage('catalog')}>Catalog</button>
        </nav>

        {page === 'home' ? (
          <ZenHome
            onBrowse={() => setPage('catalog')}
            onSelectCategory={selectCategoryFromHome}
            cartCount={cartCount}
            subtotal={subtotal}
            onViewCart={() => setCheckoutOpen(true)}
          />
        ) : (
          <ZenCatalog
            products={filteredProducts}
            category={category}
            setCategory={setCategory}
            search={search}
            setSearch={setSearch}
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
            subtotal={subtotal}
            onViewCart={() => setCheckoutOpen(true)}
          />
        )}

        {checkoutOpen && (
          <ZenCheckoutModal
            cart={cart}
            onClose={() => setCheckoutOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemove}
            onCheckout={handleCheckout}
          />
        )}
      </div>
    );
  }

  return (
    <div className="arcade-shell">
      <header className="arcade-topbar">
        <div className="arcade-brand" style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>
          <div className="arcade-logo-box"><Zap size={18} fill="#0b0f19" /></div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.04em' }}>VOLTFLOW</div>
            <div style={{ fontSize: 10, color: '#00e5ff', fontWeight: 700, letterSpacing: '0.14em' }}>REWARDS</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="arcade-active-pill" onClick={() => setMode('zen')}>
            ● Arcade Active
          </button>
          <button className="arcade-cart-pill" onClick={() => setCheckoutOpen(true)}>
            <ShoppingCart size={16} /> {cartCount}
          </button>
        </div>
      </header>

      <nav className="arcade-subnav">
        <button className={`arcade-tab ${page === 'home' ? 'active' : ''}`} onClick={() => setPage('home')}>Home</button>
        <button className={`arcade-tab ${page === 'catalog' ? 'active' : ''}`} onClick={() => setPage('catalog')}>Catalog</button>
      </nav>

      {page === 'home' ? (
        <ArcadeHome
          onBrowse={() => setPage('catalog')}
          onSelectCategory={selectCategoryFromHome}
          cartCount={cartCount}
          subtotal={subtotal}
          onViewCart={() => setCheckoutOpen(true)}
        />
      ) : (
        <ArcadeCatalog
          products={filteredProducts}
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          onAddToCart={handleAddToCart}
          user={user}
          useVolts={useVolts}
          setUseVolts={setUseVolts}
          cartCount={cartCount}
          subtotal={subtotal}
          discount={discount}
          total={total}
          onViewCart={() => setCheckoutOpen(true)}
          toast={toast}
        />
      )}

      {checkoutOpen && (
        <ArcadeCheckoutModal
          cart={cart}
          user={user}
          useVolts={useVolts}
          setUseVolts={setUseVolts}
          onClose={() => setCheckoutOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}
