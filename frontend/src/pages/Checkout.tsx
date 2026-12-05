import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { api } from '../api';
import { MoneyDisplay } from '../components/MoneyDisplay';

const FREE_THRESHOLD = 500_000;
const FLAT_FEE = 30_000;

interface FormState {
  name: string;
  phone: string;
  email: string;
  address: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.phone.trim()) errors.phone = 'Phone is required.';
  if (!form.email.trim()) errors.email = 'Email is required.';
  if (!form.address.trim()) errors.address = 'Address is required.';
  return errors;
}

export function Checkout() {
  const { items, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({ name: '', phone: '', email: '', address: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= FREE_THRESHOLD ? 0 : FLAT_FEE;
  const total = subtotal + shipping;

  if (items.length === 0) {
    navigate('/');
    return null;
  }

  function set(field: keyof FormState, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    setApiError('');
    try {
      const res = await api.createOrder({
        customer_name: form.name,
        customer_phone: form.phone,
        customer_email: form.email,
        customer_address: form.address,
        lines: items.map(i => ({ product_id: i.product_id, quantity: i.quantity })),
      });
      clear();
      navigate('/confirmation', { state: { order_id: res.order_id, total: res.total } });
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Failed to place order.');
      setSubmitting(false);
    }
  }

  const fieldStyle = {
    width: '100%', padding: '10px 12px', borderRadius: '8px',
    border: '1px solid #cdd8db', fontSize: '0.95rem', boxSizing: 'border-box' as const,
  };
  const errorStyle = { color: 'var(--color-raspberry)', fontSize: '0.82rem', marginTop: '4px' };

  return (
    <div style={{ maxWidth: '600px', margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-midnight)', marginBottom: '24px' }}>Checkout</h1>
      <div style={{ background: 'white', borderRadius: '12px', padding: '32px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '6px' }}>Full name</label>
            <input data-testid="checkout-name" style={fieldStyle} value={form.name} onChange={e => set('name', e.target.value)} />
            {errors.name && <p style={errorStyle}>{errors.name}</p>}
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '6px' }}>Phone number</label>
            <input data-testid="checkout-phone" style={fieldStyle} value={form.phone} onChange={e => set('phone', e.target.value)} />
            {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '6px' }}>Email</label>
            <input data-testid="checkout-email" type="email" style={fieldStyle} value={form.email} onChange={e => set('email', e.target.value)} />
            {errors.email && <p style={errorStyle}>{errors.email}</p>}
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '6px' }}>Delivery address</label>
            <textarea data-testid="checkout-address" rows={3} style={{ ...fieldStyle, resize: 'vertical' }} value={form.address} onChange={e => set('address', e.target.value)} />
            {errors.address && <p style={errorStyle}>{errors.address}</p>}
          </div>
          <div style={{ borderTop: '1px solid #f0f4f5', paddingTop: '16px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#607d8b' }}>
              <span>Subtotal</span><span><MoneyDisplay amount={subtotal} /></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#607d8b' }}>
              <span>Shipping</span><span>{shipping === 0 ? 'Free' : <MoneyDisplay amount={shipping} />}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--color-midnight)' }}>
              <span>Total</span><span data-testid="checkout-total"><MoneyDisplay amount={total} /></span>
            </div>
          </div>
          {apiError && <p style={{ ...errorStyle, marginBottom: '12px' }}>{apiError}</p>}
          <button
            data-testid="place-order-button"
            type="submit"
            disabled={submitting}
            style={{ width: '100%', background: 'var(--color-sea-green)', color: 'var(--color-midnight)', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '1rem', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer' }}
          >
            {submitting ? 'Placing order…' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}
