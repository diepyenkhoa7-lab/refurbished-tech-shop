import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { MoneyDisplay } from '../components/MoneyDisplay';

const FREE_THRESHOLD = 500_000;
const FLAT_FEE = 30_000;

export function Cart() {
  const { items, updateQty, removeItem } = useCart();
  const navigate = useNavigate();

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= FREE_THRESHOLD ? 0 : FLAT_FEE;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: '700px', margin: '48px auto', padding: '0 24px', textAlign: 'center' }}>
        <p style={{ color: '#607d8b', marginBottom: '16px' }}>Your cart is empty.</p>
        <Link to="/" style={{ color: 'var(--color-sea-green)', fontWeight: 600 }}>Browse devices</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '700px', margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-midnight)', marginBottom: '24px' }}>Cart</h1>
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        {items.map(item => (
          <div key={item.product_id} data-testid={`cart-item-${item.product_id}`} style={{ display: 'flex', gap: '16px', alignItems: 'center', paddingBottom: '16px', marginBottom: '16px', borderBottom: '1px solid #f0f4f5' }}>
            {item.image && (
              <img src={`/seed/${item.image}`} alt={item.name} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '6px' }} />
            )}
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-midnight)' }}>{item.name}</p>
              <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#607d8b', fontFamily: 'var(--font-mono)' }}>
                <MoneyDisplay amount={item.price} /> each
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button data-testid="qty-decrease" onClick={() => updateQty(item.product_id, item.quantity - 1)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #cdd8db', background: 'white', cursor: 'pointer', fontSize: '1rem' }}>−</button>
              <span data-testid="cart-item-qty" style={{ fontFamily: 'var(--font-mono)', minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
              <button data-testid="qty-increase" onClick={() => updateQty(item.product_id, item.quantity + 1)} disabled={item.quantity >= item.stock} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #cdd8db', background: 'white', cursor: item.quantity >= item.stock ? 'not-allowed' : 'pointer', fontSize: '1rem' }}>+</button>
            </div>
            <strong style={{ fontFamily: 'var(--font-mono)', minWidth: '80px', textAlign: 'right' }}>
              <MoneyDisplay amount={item.price * item.quantity} />
            </strong>
            <button data-testid="remove-item" onClick={() => removeItem(item.product_id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-raspberry)', fontSize: '1.1rem' }}>✕</button>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #e5eaeb', paddingTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#607d8b' }}>
            <span>Subtotal</span><span data-testid="cart-subtotal"><MoneyDisplay amount={subtotal} /></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#607d8b' }}>
            <span>Shipping</span>
            <span data-testid="cart-shipping">
              {shipping === 0 ? 'Free' : <MoneyDisplay amount={shipping} />}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-midnight)' }}>
            <span>Total</span><span data-testid="cart-total"><MoneyDisplay amount={total} /></span>
          </div>
        </div>
        <button
          data-testid="checkout-button"
          onClick={() => navigate('/checkout')}
          style={{ marginTop: '20px', width: '100%', background: 'var(--color-sea-green)', color: 'var(--color-midnight)', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
