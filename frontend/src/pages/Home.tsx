import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api, Product } from '../api';
import { GradeBadge } from '../components/GradeBadge';
import { MoneyDisplay } from '../components/MoneyDisplay';

const CATEGORIES = [
  { slug: '', label: 'All' },
  { slug: 'laptop', label: 'Laptop' },
  { slug: 'dien-thoai', label: 'Phone' },
  { slug: 'may-tinh-bang', label: 'Tablet' },
  { slug: 'phu-kien', label: 'Accessory' },
];

const GRADES = ['', 'A', 'B', 'C', 'Parts'];

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [grade, setGrade] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts().then(p => { setProducts(p); setLoading(false); });
  }, []);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || p.category === category;
    const matchGrade = !grade || p.grade === grade;
    return matchSearch && matchCat && matchGrade;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px', color: 'var(--color-midnight)' }}>
        Refurbished Devices
      </h1>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          data-testid="search-input"
          type="text"
          placeholder="Search by name…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '8px 12px', borderRadius: '8px', border: '1px solid #cdd8db',
            fontSize: '0.9rem', flex: '1', minWidth: '180px',
          }}
        />
        <select
          data-testid="category-filter"
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cdd8db', fontSize: '0.9rem' }}
        >
          {CATEGORIES.map(c => (
            <option key={c.slug} value={c.slug}>{c.label}</option>
          ))}
        </select>
        <select
          data-testid="grade-filter"
          value={grade}
          onChange={e => setGrade(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cdd8db', fontSize: '0.9rem' }}
        >
          {GRADES.map(g => (
            <option key={g} value={g}>{g || 'All Grades'}</option>
          ))}
        </select>
      </div>

      {loading && <p>Loading…</p>}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '20px',
      }}>
        {filtered.map(p => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            data-testid={`product-card-${p.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={{
              background: 'white', borderRadius: '12px', overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
              transition: 'box-shadow 0.2s',
            }}>
              {p.image ? (
                <img
                  src={`/seed/${p.image}`}
                  alt={p.name}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ width: '100%', height: '180px', background: '#f0f4f5' }} />
              )}
              <div style={{ padding: '16px' }}>
                <div style={{ marginBottom: '8px' }}>
                  <GradeBadge grade={p.grade} />
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-midnight)' }}>
                  {p.name}
                </h3>
                {p.battery !== null && (
                  <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: '#607d8b', fontFamily: 'var(--font-mono)' }}>
                    Battery: {p.battery}%
                  </p>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-midnight)' }}>
                    <MoneyDisplay amount={p.price} />
                  </strong>
                  {p.stock === 0 && (
                    <span data-testid="sold-out-label" style={{ fontSize: '0.78rem', color: 'var(--color-raspberry)', fontWeight: 600 }}>
                      Sold out
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
