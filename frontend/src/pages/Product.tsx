import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, Product as ProductType } from '../api';
import { GradeBadge } from '../components/GradeBadge';
import { BatteryBar } from '../components/BatteryBar';
import { MoneyDisplay } from '../components/MoneyDisplay';
import { useCart } from '../CartContext';

const GRADE_MEANINGS: Record<string, string> = {
  A: 'Like new — minimal to no signs of use',
  B: 'Light wear — minor scratches, fully functional',
  C: 'Visible wear — noticeable marks, fully functional',
  Parts: 'For parts — not fully functional',
};

export function Product() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (id) api.getProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <div style={{ padding: '32px' }}>Loading…</div>;

  const soldOut = product.stock === 0;

  function handleAdd() {
    if (!product || soldOut) return;
    for (let i = 0; i < qty; i++) addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div style={{ maxWidth: '900px', margin: '32px auto', padding: '0 24px' }}>
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-midnight)', marginBottom: '16px', fontSize: '0.9rem' }}>
        ← Back
      </button>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', background: 'white', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
        <div style={{ flex: '0 0 auto', width: '320px' }}>
          {product.image ? (
            <img src={`/seed/${product.image}`} alt={product.name} style={{ width: '100%', borderRadius: '10px', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '240px', background: '#f0f4f5', borderRadius: '10px' }} />
          )}
        </div>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ marginBottom: '12px' }}><GradeBadge grade={product.grade} /></div>
          <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--color-midnight)' }}>
            {product.name}
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#607d8b', marginBottom: '8px' }}>
            {GRADE_MEANINGS[product.grade]}
          </p>
          {product.battery !== null && (
            <div style={{ marginBottom: '12px' }}>
              <BatteryBar battery={product.battery} />
            </div>
          )}
          <p style={{ fontSize: '0.9rem', color: '#546e7a', marginBottom: '16px' }}>{product.description}</p>
          <div style={{ marginBottom: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-midnight)' }}>
              <MoneyDisplay amount={product.price} />
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: soldOut ? 'var(--color-raspberry)' : '#607d8b', marginBottom: '20px', fontWeight: soldOut ? 700 : 400 }}>
            {soldOut ? 'Sold out' : `In stock: ${product.stock}`}
          </p>
          {!soldOut && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
              <label style={{ fontSize: '0.9rem' }}>Qty:</label>
              <input
                data-testid="quantity-input"
                type="number"
                min={1}
                max={product.stock}
                value={qty}
                onChange={e => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                style={{ width: '64px', padding: '6px', borderRadius: '6px', border: '1px solid #cdd8db', textAlign: 'center' }}
              />
            </div>
          )}
          <button
            data-testid="add-to-cart-button"
            disabled={soldOut}
            onClick={handleAdd}
            style={{
              background: soldOut ? '#ccc' : 'var(--color-sea-green)',
              color: 'var(--color-midnight)',
              border: 'none', borderRadius: '8px',
              padding: '12px 28px', fontSize: '0.95rem', fontWeight: 600,
              cursor: soldOut ? 'not-allowed' : 'pointer',
            }}
          >
            {added ? 'Added!' : soldOut ? 'Sold out' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
