import React from 'react';
import { X, Minus, Plus } from 'lucide-react';

export default function ZenCheckoutModal({ cart, onClose, onUpdateQty, onRemove, onCheckout }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="zen-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>Zen checkout</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {cart.length === 0 ? (
          <p style={{ color: '#64748b', marginBottom: 20 }}>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item._id} style={{ padding: '14px 0', borderBottom: '1px solid #e2e8f0' }}>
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
                    <span className="checkout-price" style={{ fontSize: 13, color: '#64748b' }}>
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
                      border: '1px solid #fecaca',
                      background: '#fff',
                      color: '#dc2626',
                      borderRadius: 6,
                      cursor: 'pointer'
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            ))}

            <div style={{ margin: '18px 0', fontSize: 14 }}>
              <div style={{ color: '#475569', marginBottom: 4 }}>
                Subtotal: <strong className="checkout-price">${subtotal.toFixed(2)}</strong>
              </div>
              <div style={{ fontSize: 17, fontWeight: 800 }}>
                Total: <span className="checkout-price">${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button className="zen-primary-btn" style={{ width: '100%', justifyContent: 'center', padding: 14 }} onClick={onCheckout}>
              Place demo order
            </button>
          </>
        )}
      </div>
    </div>
  );
}