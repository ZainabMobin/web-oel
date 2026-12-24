import React from 'react';
import { X, Minus, Plus } from 'lucide-react';

export default function ArcadeCheckoutModal({
  cart,
  user,
  useVolts,
  setUseVolts,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout
}) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const canRedeem = useVolts && user.volts >= 1000;
  const discount = canRedeem ? subtotal * 0.10 : 0;
  const total = subtotal - discount;
  const earnedVolts = cart.reduce((s, i) => s + i.voltsReward * i.qty, 0) + (totalQty >= 2 ? 200 : 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="arcade-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>Arcade checkout</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {cart.length === 0 ? (
          <p style={{ color: '#94a3b8', marginBottom: 20 }}>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item._id} style={{ padding: '14px 0', borderBottom: '1px solid #1e293b' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
                  <span>{item.name}</span>
                  <span className="checkout-price">${(item.price * item.qty).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="qty-box">
                      <Minus size={14} style={{ cursor: 'pointer' }} onClick={() => onUpdateQty(item._id, -1)} />
                      <span>{item.qty}</span>
                      <Plus size={14} style={{ cursor: 'pointer' }} onClick={() => onUpdateQty(item._id, 1)} />
                    </div>
                    <span className="checkout-price" style={{ fontSize: 13, color: '#94a3b8' }}>
                      ${item.price.toFixed(2)} <span style={{ fontFamily: 'var(--font-body)' }}>each</span>
                    </span>
                  </div>
                  <button
                    onClick={() => onRemove(item._id)}
                    aria-label="Remove item"
                    style={{
                      width: 32,
                      height: 32,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                      border: '1px solid rgba(244,63,94,0.45)',
                      background: 'rgba(244,63,94,0.1)',
                      color: '#fb7185',
                      borderRadius: 6,
                      cursor: 'pointer'
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            ))}

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              margin: '16px 0',
              padding: '12px 14px',
              background: '#17153b',
              border: '1px solid #6d28d9',
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={useVolts}
                disabled={user.volts < 1000}
                onChange={(e) => setUseVolts(e.target.checked)}
                style={{ accentColor: '#00e5ff', width: 16, height: 16 }}
              />
              Use 1,000 Volts for 10% off
            </label>

            <div style={{ fontSize: 13, marginBottom: 18, lineHeight: 1.7 }}>
              <div style={{ color: '#cbd5e1' }}>Subtotal: <strong className="checkout-price">${subtotal.toFixed(2)}</strong></div>
              <div style={{ color: '#cbd5e1' }}>Discount: <strong className="checkout-price">-${discount.toFixed(2)}</strong></div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>Total: <span className="checkout-price">${total.toFixed(2)}</span></div>
              <div style={{ color: '#00e5ff', fontWeight: 700, marginTop: 6 }}>
                You'll earn {earnedVolts} Volts on this demo order.
              </div>
            </div>

            <button className="arcade-cyan-btn" style={{ width: '100%', padding: 14, fontSize: 14 }} onClick={onCheckout}>
              Place demo order
            </button>
          </>
        )}
      </div>
    </div>
  );
}