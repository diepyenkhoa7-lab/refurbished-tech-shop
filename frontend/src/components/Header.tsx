import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

export function Header() {
  const { totalItems } = useCart();
  return (
    <header style={{
      background: 'white', borderBottom: '1px solid #e5eaeb',
      padding: '0 24px', height: '56px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'var(--color-midnight)', fontWeight: 700, fontSize: '1.1rem' }}>
        Take Ownership
      </Link>
      <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Link to="/admin/products" style={{ color: 'var(--color-midnight)', textDecoration: 'none', fontSize: '0.9rem' }}>Admin</Link>
        <Link
          to="/cart"
          data-testid="cart-link"
          style={{
            color: 'var(--color-midnight)', textDecoration: 'none',
            fontWeight: 600, fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}
        >
          Cart
          {totalItems > 0 && (
            <span
              data-testid="cart-count"
              style={{
                background: 'var(--color-sea-green)', color: 'var(--color-midnight)',
                borderRadius: '50%', width: '20px', height: '20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700,
              }}
            >
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
