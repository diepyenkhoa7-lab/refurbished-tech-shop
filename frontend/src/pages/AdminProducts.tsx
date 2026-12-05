import { useState, useEffect } from 'react';
import { api, Product, ProductIn } from '../api';
import { GradeBadge } from '../components/GradeBadge';
import { MoneyDisplay } from '../components/MoneyDisplay';

const CATEGORIES = ['laptop', 'dien-thoai', 'may-tinh-bang', 'phu-kien'];
const GRADES = ['A', 'B', 'C', 'Parts'];

const EMPTY: ProductIn = {
  name: '', category: 'laptop', grade: 'A',
  battery: null, price: 0, stock: 0, description: '', image: null,
};

function ProductForm({ initial, onSave, onCancel }: {
  initial: ProductIn;
  onSave: (data: ProductIn) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<ProductIn>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function set<K extends keyof ProductIn>(k: K, v: ProductIn[K]) {
    setForm(f => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave(form);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Save failed.');
      setSaving(false);
    }
  }

  const needsBattery = form.category !== 'phu-kien';
  const field = { padding: '8px 10px', borderRadius: '6px', border: '1px solid #cdd8db', fontSize: '0.9rem', width: '100%', boxSizing: 'border-box' as const };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', maxWidth: '480px' }}>
      <input data-testid="form-name" placeholder="Name" required style={field} value={form.name} onChange={e => set('name', e.target.value)} />
      <select data-testid="form-category" style={field} value={form.category} onChange={e => set('category', e.target.value)}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select data-testid="form-grade" style={field} value={form.grade} onChange={e => set('grade', e.target.value)}>
        {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
      </select>
      {needsBattery && (
        <input data-testid="form-battery" placeholder="Battery %" type="number" min={0} max={100} style={field}
          value={form.battery ?? ''}
          onChange={e => set('battery', e.target.value === '' ? null : Number(e.target.value))} />
      )}
      <input data-testid="form-price" placeholder="Price (VND)" type="number" min={0} required style={field} value={form.price || ''} onChange={e => set('price', Number(e.target.value))} />
      <input data-testid="form-stock" placeholder="Stock" type="number" min={0} required style={field} value={form.stock || ''} onChange={e => set('stock', Number(e.target.value))} />
      <textarea data-testid="form-description" placeholder="Description" rows={3} style={{ ...field, resize: 'vertical' }} value={form.description ?? ''} onChange={e => set('description', e.target.value)} />
      <input data-testid="form-image" placeholder="Image path (e.g. images/photo.jpg)" style={field} value={form.image ?? ''} onChange={e => set('image', e.target.value || null)} />
      {error && <p style={{ color: 'var(--color-raspberry)', fontSize: '0.82rem', margin: 0 }}>{error}</p>}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button data-testid="form-save" type="submit" disabled={saving} style={{ background: 'var(--color-sea-green)', color: 'var(--color-midnight)', border: 'none', borderRadius: '6px', padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} style={{ background: '#f0f4f5', border: 'none', borderRadius: '6px', padding: '10px 20px', cursor: 'pointer' }}>Cancel</button>
      </div>
    </form>
  );
}

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);

  async function reload() {
    setProducts(await api.getProducts());
  }

  useEffect(() => { reload(); }, []);

  async function handleCreate(data: ProductIn) {
    await api.createProduct(data);
    setAdding(false);
    reload();
  }

  async function handleUpdate(data: ProductIn) {
    if (!editing) return;
    await api.updateProduct(editing.id, data);
    setEditing(null);
    reload();
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-midnight)', margin: 0 }}>Products</h1>
        {!adding && !editing && (
          <button data-testid="add-product-button" onClick={() => setAdding(true)} style={{ background: 'var(--color-sea-green)', color: 'var(--color-midnight)', border: 'none', borderRadius: '8px', padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
            + Add Product
          </button>
        )}
      </div>

      {adding && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: '1.1rem' }}>New Product</h2>
          <ProductForm initial={EMPTY} onSave={handleCreate} onCancel={() => setAdding(false)} />
        </div>
      )}

      {editing && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: '1.1rem' }}>Edit: {editing.name}</h2>
          <ProductForm
            initial={{ name: editing.name, category: editing.category, grade: editing.grade, battery: editing.battery, price: editing.price, stock: editing.stock, description: editing.description, image: editing.image }}
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ background: '#f0f4f5', textAlign: 'left' }}>
              {['Name', 'Category', 'Grade', 'Battery', 'Price', 'Stock', ''].map(h => (
                <th key={h} style={{ padding: '12px 16px', fontWeight: 600, color: '#546e7a' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} data-testid={`admin-product-row-${p.id}`} style={{ borderTop: i > 0 ? '1px solid #f0f4f5' : undefined }}>
                <td style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--color-midnight)' }}>{p.name}</td>
                <td style={{ padding: '12px 16px', color: '#607d8b' }}>{p.category}</td>
                <td style={{ padding: '12px 16px' }}><GradeBadge grade={p.grade} /></td>
                <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', color: '#607d8b' }}>{p.battery !== null ? `${p.battery}%` : '—'}</td>
                <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)' }}><MoneyDisplay amount={p.price} /></td>
                <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', color: p.stock === 0 ? 'var(--color-raspberry)' : 'inherit' }}>{p.stock}</td>
                <td style={{ padding: '12px 16px' }}>
                  <button data-testid={`edit-product-${p.id}`} onClick={() => { setAdding(false); setEditing(p); }} style={{ background: 'none', border: '1px solid #cdd8db', borderRadius: '6px', padding: '4px 12px', cursor: 'pointer', fontSize: '0.85rem' }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
