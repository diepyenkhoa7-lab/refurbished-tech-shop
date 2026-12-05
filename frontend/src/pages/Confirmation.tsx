import { useLocation, Link } from 'react-router-dom';
import { MoneyDisplay } from '../components/MoneyDisplay';

interface State { order_id: string; total: number; }

export function Confirmation() {
  const location = useLocation();
  const state = location.state as State | undefined;

  if (!state) {
    return (
      <div style={{ maxWidth: '600px', margin: '48px auto', padding: '0 24px', textAlign: 'center' }}>
        <p>No order found.</p>
        <Link to="/">Go home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '48px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✓</div>
        <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-midnight)', marginBottom: '8px' }}>Order placed!</h1>
        <p style={{ color: '#607d8b', marginBottom: '20px' }}>We'll contact you to arrange delivery.</p>
        <div style={{ background: '#f0f4f5', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.85rem', color: '#607d8b' }}>Order code</p>
          <p data-testid="order-code" style={{ margin: 0, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-midnight)' }}>
            {state.order_id}
          </p>
        </div>
        <p style={{ color: '#607d8b', marginBottom: '4px', fontSize: '0.9rem' }}>Total paid</p>
        <p data-testid="confirmation-total" style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-midnight)', marginBottom: '24px' }}>
          <MoneyDisplay amount={state.total} />
        </p>
        <Link to="/" style={{ color: 'var(--color-sea-green)', fontWeight: 600, textDecoration: 'none' }}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
