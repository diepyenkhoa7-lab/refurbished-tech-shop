import { useState, useEffect } from 'react';
import { api, Order } from '../api';
import { MoneyDisplay } from '../components/MoneyDisplay';

const STATUS_COLORS: Record<string, string> = {
  New: 'var(--color-cerulean)',
  Shipping: 'var(--color-marigold)',
  Completed: 'var(--color-sea-green)',
  Cancelled: '#90a4ae',
};

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.getOrders().then(setOrders);
  }, []);

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-midnight)', marginBottom: '24px' }}>Orders</h1>
      <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        {orders.length === 0 ? (
          <p style={{ padding: '32px', color: '#607d8b', textAlign: 'center' }}>No orders yet.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: '#f0f4f5', textAlign: 'left' }}>
                {['Order Code', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', fontWeight: 600, color: '#546e7a' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={o.id} data-testid={`admin-order-row-${o.id}`} style={{ borderTop: i > 0 ? '1px solid #f0f4f5' : undefined }}>
                  <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{o.id}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontWeight: 500 }}>{o.customer_name}</span>
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#607d8b' }}>{o.customer_phone}</span>
                  </td>
                  <td style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)' }}><MoneyDisplay amount={o.total} /></td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      background: STATUS_COLORS[o.status] ?? '#ccc',
                      color: o.status === 'Shipping' ? 'var(--color-midnight)' : 'white',
                      padding: '3px 10px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 600,
                    }}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '0.82rem', color: '#607d8b' }}>
                    {o.created_at ? new Date(o.created_at).toLocaleDateString('vi-VN') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
